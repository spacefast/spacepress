import '__i18n__';
var lQ=Object.create;var m0=Object.defineProperty;var cQ=Object.getOwnPropertyDescriptor;var dQ=Object.getOwnPropertyNames;var pQ=Object.getPrototypeOf,uQ=Object.prototype.hasOwnProperty;var p=(e,t)=>()=>(e&&(t=e(e=0)),t);var xt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Wt=(e,t)=>{for(var n in t)m0(e,n,{get:t[n],enumerable:!0})},fQ=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of dQ(t))!uQ.call(e,r)&&r!==n&&m0(e,r,{get:()=>t[r],enumerable:!(o=cQ(t,r))||o.enumerable});return e};var c=(e,t,n)=>(n=e!=null?lQ(pQ(e)):{},fQ(t||!e||!e.__esModule?m0(n,"default",{value:e,enumerable:!0}):n,e));var vr=xt((zme,cI)=>{"use strict";cI.exports=window.ReactDOM});var pI=xt(g0=>{"use strict";var dI=vr();g0.createRoot=dI.createRoot,g0.hydrateRoot=dI.hydrateRoot;var Ume});var ao=xt(($me,uI)=>{"use strict";uI.exports=window.wp.apiFetch});var wt=xt((Gme,fI)=>{"use strict";fI.exports=window.wp.coreData});var Te=xt((qme,mI)=>{"use strict";mI.exports=window.wp.data});var h0=xt((Yme,gI)=>{"use strict";gI.exports=window.wp.url});function Jg(e){return e!=="attachment"&&!e.startsWith("wp_")}var b0=p(()=>{"use strict"});var H=xt((Jme,wI)=>{"use strict";wI.exports=window.React});var nd=xt((Qme,vI)=>{"use strict";vI.exports=window.wp.theme});var Ia=xt((ege,SI)=>{"use strict";SI.exports=window.wp.hooks});function Ns(e){return x0.add(e),()=>{x0.delete(e)}}function kI(e){return y0.add(e),()=>{y0.delete(e)}}function rd(e){let t=e.key===Ms?{tab:od,...Mi}:{tab:od,away:!0,versions:Mi.versions};e.awareness.setLocalState({...e.awareness.getLocalState(),editorState:{selection:e.key===Ms?e.selection:eh,spacepress:t}})}function mQ({objectType:e,objectId:t,ydoc:n,awareness:o,flushLocalUpdates:r,Y:i}){let s=/^postType\/(.+)$/.exec(e)?.[1];if(!s||t===null||!o)return;let a=`${s}/${t}`;if(Ma.get(a)?.doc===n)return Ma.get(a);let d={key:a,Y:i,doc:n,awareness:o,flush:r??(()=>{}),selection:eh,changes:0,leave:()=>{}},l=o.setLocalStateField.bind(o);return o.setLocalStateField=(u,f)=>{if(u!=="editorState")return l(u,f);a===Ms&&(d.selection=f?.selection??eh,rd(d))},o.on("change",xu),n.on("afterTransaction",({origin:u,changed:f})=>{if(f.size&&d.changes++,u instanceof i.UndoManager&&f.size)for(let m of y0)m(a)}),Ma.set(a,d),rd(d),xu(),d}function S0(e){if(e===Ms)return;let t=Wo(Ms);Ms=e,Mi={versions:Mi.versions};for(let n of[t,Wo(e)])n&&(n.selection=eh,rd(n));xu()}function _0(e){Mi={...Mi,...e};let t=Wo(Ms);t&&rd(t)}function k0(){Mi={...Mi,versions:Date.now()};for(let e of Ma.values())rd(e)}function RI(){Mi={...Mi,notes:Date.now()};let e=Wo(Ms);e&&rd(e)}async function CI(){let e=()=>Array.from(Ma.values()).reduce((n,o)=>(o.flush(),n+o.changes),0),t=performance.now()+4e3;for(let n=e();performance.now()<t;){await new Promise(r=>setTimeout(r,30));let o=e();if(o===n)return!0;n=o}return!1}function EI(e){let t=Ma.get(e);if(!t)return;let{Y:n,doc:o}=t;t.flush();let r=new n.Doc;n.applyUpdateV2(r,n.encodeStateAsUpdateV2(o));let i=n.encodeStateAsUpdateV2(r);r.destroy();let s="";for(let a=0;a<i.length;a+=8192)s+=String.fromCharCode(...i.subarray(a,a+8192));return JSON.stringify({document:btoa(s),updateId:Math.floor(Math.random()*1e9)})}function TI(e){let t=Array.from(Wo(Ms)?.awareness.getStates().values()??[]).flatMap(({editorState:n})=>n?.spacepress?.tab??[]);for(let n of t)w0.set(n,n===od||e.includes(n)?0:(w0.get(n)??0)+1);xu()}function th(e){yu.has(e)||(yu.add(e),PI.has(e)||Ma.get(e)?.leave(),xu())}function Na(e,t){let n=Wo(e);return n?Array.from(n.awareness.getStates()).flatMap(([o,r])=>{let i=r.collaboratorInfo,s=r.editorState?.spacepress;return o===n.awareness.clientID||!i?.name||s?.away||s&&(w0.get(s.tab)??0)>1||i.id!==null&&i.id===t?[]:[{client:o,info:i,shared:s,selection:r.editorState?.selection}]}):[]}var _I,v0,eh,Ma,x0,y0,Ms,Mi,od,wu,Cn,Wo,xu,w0,yu,PI,R0,Qg,Sr=p(()=>{"use strict";_I=c(ao(),1),v0=c(Ia(),1),eh={type:"none"},Ma=new Map,x0=new Set,y0=new Set,Ms=null,Mi={},od=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>(e%36).toString(36)).join(""),wu=()=>!!window.__experimentalEnableRealTimeCollaboration,Cn=e=>{let t=window._wpCollaborationDisabledPostTypes;return wu()&&!(Array.isArray(t)&&t.includes(e))},Wo=e=>e===null?void 0:Ma.get(e),xu=()=>{for(let e of x0)e()};(0,v0.addFilter)("sync.providers","spacepress/together",e=>e.map(t=>n=>{let o=mQ(n),r=t(n);return o&&r.then(i=>{o.leave=()=>i.destroy(),yu.has(o.key)&&o.leave()}),r}),100);(0,v0.addFilter)("sync.pollingProvider.maxClientsPerRoom","spacepress/together",(e,t)=>t.includes(":")?e:Math.max(e,50));w0=new Map;yu=new Set,PI=new Set,R0=e=>yu.has(e);Qg=e=>/^postType\/(page):(\d+)$/.exec(e)?.slice(1).join("/");_I.default.use((e,t)=>{let n=e.path?.startsWith("/wp-sync/v1/updates")?e.data?.rooms:void 0;if(!n)return t(e);for(let{room:i}of n){let s=Qg(i);s&&PI.add(s)}let o=({room:i})=>!yu.has(Qg(i)??""),r=async i=>{if(!i.length)return{rooms:[]};try{return await t({...e,data:{rooms:i}})}catch(s){let{status:a,rooms:d}=s?.data??{},l=(d??i.map(({room:u})=>u)).map(Qg);if(a!==403||!l.some(Boolean))throw s;for(let u of l)u&&th(u);if(!l.every(Boolean))throw s;return r(i.filter(o))}};return(async()=>{let i=await r(n.filter(o)),s=i.rooms.some(({room:a,awareness:d})=>Qg(a)&&Object.keys(d).length>1);return{...i,rooms:n.map(({room:a,client_id:d,after:l,awareness:u})=>{let f=i.rooms.find(m=>m.room===a)??{room:a,end_cursor:l,awareness:{[d]:u},updates:[],should_compact:!1,total_updates:0};return s&&Object.keys(f.awareness).length<2?{...f,awareness:{...f.awareness,0:null}}:f})}})()})});function II(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=II(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function gQ(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=II(e))&&(o&&(o+=" "),o+=t);return o}var ee,Ne=p(()=>{"use strict";ee=gQ});var Pe=xt((oge,MI)=>{"use strict";MI.exports=window.wp.i18n});function ft(e,t){let n=AI.useRef(NI);return n.current===NI&&(n.current=e(t)),n}var AI,NI,$n=p(()=>{"use strict";"use client";AI=c(H(),1),NI={}});function Ro(e,t,n,o){let r=ft(LI).current;return hQ(r,e,t,n,o)&&DI(r,[e,t,n,o]),r.callback}function OI(e){let t=ft(LI).current;return bQ(t,e)&&DI(t,e),t.callback}function LI(){return{callback:null,cleanup:null,refs:[]}}function hQ(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function bQ(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function DI(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Hl=p(()=>{"use strict";$n()});function id(e){return xQ>=e}var VI,xQ,nh=p(()=>{"use strict";VI=c(H(),1),xQ=parseInt(VI.version,10)});function C0(e){if(!BI.isValidElement(e))return null;let t=e,n=t.props;return(id(19)?n?.ref:t.ref)??null}var BI,HI=p(()=>{"use strict";BI=c(H(),1);nh()});function vu(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var E0=p(()=>{"use strict"});function Je(){}var _r,Qe,$t=p(()=>{"use strict";_r=Object.freeze([]),Qe=Object.freeze({})});function FI(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var jI=p(()=>{"use strict"});function zI(e,t){return typeof e=="function"?e(t):e}var UI=p(()=>{"use strict"});function WI(e,t){return typeof e=="function"?e(t):e}var $I=p(()=>{"use strict"});function kt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return oh(t);let i=oh(e);return t&&(i=Su(i,t)),n&&(i=Su(i,n)),o&&(i=Su(i,o)),r&&(i=Su(i,r)),i}function qI(e){if(e.length===0)return GI;if(e.length===1)return oh(e[0]);let t=oh(e[0]);for(let n=1;n<e.length;n+=1)t=Su(t,e[n]);return t}function oh(e){return KI(e)?{...e(GI)}:yQ(e)}function Su(e,t){return KI(t)?t(e):wQ(e,t)}function yQ(e){let t={...e};for(let n in t){let o=t[n];YI(n,o)&&(t[n]=XI(o))}return t}function wQ(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=vu(e.style,o);break}case"className":{e[n]=T0(e.className,o);break}default:YI(n,o)?e[n]=vQ(e[n],o):e[n]=o}}return e}function YI(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function KI(e){return typeof e=="function"}function vQ(e,t){return t?e?(...n)=>{let o=n[0];if(ZI(o)){let i=o;_u(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:XI(t):e}function XI(e){return e&&((...t)=>{let n=t[0];return ZI(n)&&_u(n),e(...t)})}function _u(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function T0(e,t){return t?e?t+" "+e:t:e}function ZI(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var GI,JI=p(()=>{"use strict";E0();GI={}});var Aa=p(()=>{"use strict";JI()});function ve(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=RQ(o));let r=SQ(t,n,o);if(n.enabled===!1)return null;let i=n.state??Qe;return CQ(e,o,r,i)}function SQ(e,t,n){let{className:o,style:r}=e,{state:i=Qe,ref:s,props:a,stateAttributesMapping:d,enabled:l=!0}=t,u=l?zI(o,i):void 0,f=l?WI(r,i):void 0,m=l?FI(i,d):Qe,g=l&&a?_Q(a):void 0,h=l?vu(m,g)??{}:Qe;return typeof document<"u"&&(l?Array.isArray(s)?h.ref=OI([h.ref,C0(n),...s]):h.ref=Ro(h.ref,C0(n),s):Ro(null,null)),l?(u!==void 0&&(h.className=T0(h.className,u)),f!==void 0&&(h.style=vu(h.style,f)),h):Qe}function _Q(e){return Array.isArray(e)?qI(e):kt(void 0,e)}function RQ(e){if(e?.$$typeof!==kQ)return e;let t=Oa.Children.toArray(e)[0];return Oa.isValidElement(t)?t:e}function CQ(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=kt(n,t.props);return r.ref=n.ref,Oa.cloneElement(t,r)}return EQ(e,n)}function EQ(e,t){return e==="button"?(0,P0.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,P0.createElement)("img",{alt:"",...t,key:t.key}):Oa.createElement(e,t)}var Oa,P0,kQ,Ye=p(()=>{"use strict";Oa=c(H(),1);Hl();HI();E0();$t();jI();UI();$I();Aa();P0=c(H(),1);kQ=Symbol.for("react.lazy")});function TQ(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var PQ,ot,hn=p(()=>{"use strict";PQ=TQ("https://base-ui.com/production-error","Base UI"),ot=PQ});var E=xt((Pge,QI)=>{"use strict";QI.exports=window.ReactJSXRuntime});var IQ,ku,I0=p(()=>{"use strict";IQ=c(H(),1),ku={...IQ}});function oe(e){let t=ft(NQ).current;return t.next=e,MQ(t.effect),t.trampoline}function NQ(){let e={next:void 0,callback:AQ,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function AQ(){}var M0,MQ,dt=p(()=>{"use strict";"use client";I0();$n();M0=ku.useInsertionEffect,MQ=M0&&M0!==ku.useLayoutEffect?M0:e=>e()});var e4,OQ,K,Fe=p(()=>{"use strict";"use client";e4=c(H(),1),OQ=()=>{},K=typeof document<"u"?e4.useLayoutEffect:OQ});function sd(e){t4.useEffect(e,_r)}var t4,rh=p(()=>{"use strict";"use client";t4=c(H(),1);$t()});function lo(){let e=ft(kr.create).current;return sd(e.disposeEffect),e}var ih,Hge,N0,sh,kr,Ni=p(()=>{"use strict";"use client";$n();rh();ih=null,Hge=globalThis.requestAnimationFrame,N0=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},sh=new N0,kr=class e{static create(){return new e}static request(t){return sh.request(t)}static cancel(t){return sh.cancel(t)}currentId=ih;request(t){this.cancel(),this.currentId=sh.request(()=>{this.currentId=ih,t()})}cancel=()=>{this.currentId!==ih&&(sh.cancel(this.currentId),this.currentId=ih)};disposeEffect=()=>this.cancel}});function ni(e){return e==null?e:"current"in e?e.current:e}var A0=p(()=>{"use strict"});function O0(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var n4=p(()=>{"use strict"});var ze={};Wt(ze,{endingStyle:()=>Ru,startingStyle:()=>Fl});var Fl,Ru,ah=p(()=>{"use strict";Fl="data-starting-style",Ru="data-ending-style"});function LQ(e){if(!lh){let t=[];lh=t,queueMicrotask(()=>{lh=null,L0.flushSync(()=>{for(let n of t)n()})})}lh.push(e)}function ad(e,t=!1,n=!1){let o=lo();return oe((r,i=null)=>{o.cancel();let s=ni(e);if(s==null)return;let a=s,d=()=>{if(!n){L0.flushSync(r);return}LQ(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function l(){Promise.all(O0(a).map(u=>u.finished.then(Je))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(O0(a).some(f=>f.pending||f.playState!=="finished")){l();return}d()})}if(t){let u=Fl;if(!a.hasAttribute(u)){o.request(l);return}let f=new MutationObserver(()=>{a.hasAttribute(u)||(f.disconnect(),l())});f.observe(a,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}o.request(l)})}var L0,lh,ch=p(()=>{"use strict";"use client";L0=c(vr(),1);Ni();dt();$t();A0();n4();ah();lh=null});function Co(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=oe(i),a=ad(o,n,r);o4.useEffect(()=>{if(!t)return;let d=new AbortController;return a(s,d.signal),()=>{d.abort()}},[t,n,s,a])}var o4,La=p(()=>{"use strict";"use client";o4=c(H(),1);dt();ch()});var DQ,VQ,Eo,sn=p(()=>{"use strict";ah();DQ={[Fl]:""},VQ={[Ru]:""},Eo={transitionStatus(e){return e==="starting"?DQ:e==="ending"?VQ:null}}});function Ai(e,t=!1,n=!1,o=!1){let[r,i]=D0.useState(e&&t?"idle":void 0),[s,a]=D0.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),K(()=>{if(!e&&s&&r!=="ending"&&n){let d=kr.request(()=>{i("ending")});return()=>{kr.cancel(d)}}},[e,s,r,n]),K(()=>{if(!e||t||r===void 0)return;let d=kr.request(()=>{i(void 0)});return()=>{kr.cancel(d)}},[t,e,r]),K(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=kr.request(()=>{i("idle")});return()=>{kr.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var D0,ld=p(()=>{"use strict";"use client";D0=c(H(),1);Fe();Ni()});var cd=p(()=>{"use strict";$t()});function Rt(){let e=ft(co.create).current;return sd(e.disposeEffect),e}var Cu,co,Gn=p(()=>{"use strict";"use client";$n();rh();Cu=0,co=class e{static create(){return new e}currentId=Cu;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Cu,n()},t)}isStarted(){return this.currentId!==Cu}clear=()=>{this.currentId!==Cu&&(clearTimeout(this.currentId),this.currentId=Cu)};disposeEffect=()=>this.clear}});var r4=p(()=>{"use strict"});var lhe,che,i4=p(()=>{"use strict";sn();lhe=ze.startingStyle,che=ze.endingStyle});var s4=p(()=>{"use strict";r4();i4()});var Me=xt((phe,a4)=>{"use strict";a4.exports=window.wp.element});function B0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jQ(document)),e.__wpStyleRuntime}function FQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${V0}]`))if(n.getAttribute(V0)===t)return!0;return!1}function l4(e,t,n){if(!e.head)return;let o=B0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(FQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(V0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function jQ(e){let t=B0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)l4(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function zQ(e,t){let n=B0();n.styles.set(e,t);for(let o of n.documents.keys())l4(o,e,t)}var V0,qn,As=p(()=>{"use strict";V0="data-wp-hash";typeof process>"u",zQ("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");qn={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function F0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&WQ(document)),e.__wpStyleRuntime}function UQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${H0}]`))if(n.getAttribute(H0)===t)return!0;return!1}function c4(e,t,n){if(!e.head)return;let o=F0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(UQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(H0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function WQ(e){let t=F0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)c4(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function $Q(e,t){let n=F0();n.styles.set(e,t);for(let o of n.documents.keys())c4(o,e,t)}var H0,bn,Oi=p(()=>{"use strict";H0="data-wp-hash";typeof process>"u",$Q("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');bn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function zl({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=jl.useRef(e!==void 0),[i,s]=jl.useState(()=>t),a=r&&e!==void 0?e:i,d=jl.useCallback(l=>{r||s(l)},[]);return[a,d]}var jl,dh=p(()=>{"use strict";"use client";jl=c(H(),1)});function d4(){return ph.useContext(j0)}var ph,j0,z0=p(()=>{"use strict";"use client";ph=c(H(),1),j0=ph.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function uh(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=oe(r),[,s]=Os.useState(0),a=ft(qQ).current,d=ft(GQ).current,l=Os.useRef(0),u=Os.useRef(!0),f=Os.useRef(null),m=Os.useRef(null),g=oe(()=>{u.current||(u.current=!0,s(S=>S+1))}),h=oe((S,R)=>{d.set(S,R),g()}),y=oe(S=>{d.delete(S),g()}),b=oe(S=>{let R=new Map;return n.current.length=0,o&&(o.current.length=0),S.forEach(C=>{R.set(C.element,{...C.registration.metadata??{},index:C.index}),n.current[C.index]=C.element,o&&(o.current[C.index]=C.registration.label!==void 0?C.registration.label:C.registration.textRef?.current?.textContent??C.element.textContent)}),l.current=n.current.length,R});function x(S){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||S.length<2)return;let R=new MutationObserver(I=>{if(!XQ(I))return;let P=null;for(let L of S)if(L.isConnected){if(P&&u4(P,L)>0){R.disconnect(),g();return}P=L}});m.current=R;let C=new Set;for(let I=1;I<S.length;I+=1){let P=KQ(S[I-1],S[I]);P&&C.add(P)}C.forEach(I=>R.observe(I,{childList:!0}))}let w=oe(()=>{let[S,R]=YQ(d),C=b(S),I=f.current,P=!I||I.length!==S.length||S.some((L,k)=>{let M=I[k];return L.index!==M.index||L.element!==M.element||L.registration.index!==M.registration.index||L.registration.metadata!==M.registration.metadata});x(R),f.current=S,u.current=!1,P&&(a.forEach(L=>L(C)),i(C))});K(()=>(!u.current&&f.current&&b(f.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),K(()=>{u.current&&w()}),K(()=>()=>{m.current?.disconnect(),u.current=!0},[]);let _=oe(S=>(a.add(S),()=>{a.delete(S)})),v=Os.useMemo(()=>({register:h,unregister:y,subscribeMapChange:_,nextIndexRef:l}),[h,y,_,l]);return(0,p4.jsx)(j0.Provider,{value:v,children:t})}function GQ(){return new Map}function qQ(){return new Set}function YQ(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,d={index:a??-1,element:s,registration:i};a===null?o.push(d):a>=0&&(t.add(a),n.push(d))});let r=0;return o.sort((i,s)=>u4(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function KQ(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function XQ(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function u4(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Os,p4,U0=p(()=>{"use strict";"use client";Os=c(H(),1);$n();dt();Fe();z0();p4=c(E(),1)});function mh(){let[,e]=fh.useState({});return fh.useCallback(()=>{e({})},[])}var fh,W0=p(()=>{"use strict";"use client";fh=c(H(),1)});function ZQ(e,t="mui"){let n=gh.useRef(void 0),o=mh(),r=e??n.current;return gh.useEffect(()=>{n.current==null&&(f4+=1,n.current=`${t}-${f4}`,e==null&&o())},[e,t,o]),r}function Da(e,t){if(m4!==void 0){let n=m4();return e??(t?`${t}-${n}`:n)}return ZQ(e,t)}var gh,f4,m4,Eu=p(()=>{"use strict";"use client";gh=c(H(),1);I0();W0();f4=0;m4=ku.useId});function Mt(e){return Da(e,"base-ui")}var To=p(()=>{"use strict";"use client";Eu()});function Re(e,t,n,o){let r=!1,i=!1,s=o??Qe;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var Dt=p(()=>{"use strict";$t()});var xe={};Wt(xe,{cancelOpen:()=>Cee,chipRemovePress:()=>aee,clearPress:()=>see,closePress:()=>ree,closeWatcher:()=>xee,decrementPress:()=>dee,disabled:()=>Tee,drag:()=>See,escapeKey:()=>bee,focusOut:()=>hee,imperativeAction:()=>Mee,incrementPress:()=>cee,initial:()=>Iee,inputBlur:()=>fee,inputChange:()=>pee,inputClear:()=>uee,inputPaste:()=>mee,inputPress:()=>gee,itemPress:()=>oee,keyboard:()=>wee,linkPress:()=>iee,listNavigation:()=>yee,missing:()=>Pee,none:()=>JQ,outsidePress:()=>nee,pointer:()=>vee,popupClose:()=>Ree,scrub:()=>kee,siblingOpen:()=>Eee,swipe:()=>Nee,trackPress:()=>lee,triggerFocus:()=>tee,triggerHover:()=>eee,triggerPress:()=>QQ,wheel:()=>_ee,windowResize:()=>Aee});var JQ,QQ,eee,tee,nee,oee,ree,iee,see,aee,lee,cee,dee,pee,uee,fee,mee,gee,hee,bee,xee,yee,wee,vee,See,_ee,kee,Ree,Cee,Eee,Tee,Pee,Iee,Mee,Nee,Aee,g4=p(()=>{"use strict";JQ="none",QQ="trigger-press",eee="trigger-hover",tee="trigger-focus",nee="outside-press",oee="item-press",ree="close-press",iee="link-press",see="clear-press",aee="chip-remove-press",lee="track-press",cee="increment-press",dee="decrement-press",pee="input-change",uee="input-clear",fee="input-blur",mee="input-paste",gee="input-press",hee="focus-out",bee="escape-key",xee="close-watcher",yee="list-navigation",wee="keyboard",vee="pointer",See="drag",_ee="wheel",kee="scrub",Ree="popup-close",Cee="cancel-open",Eee="sibling-open",Tee="disabled",Pee="missing",Iee="initial",Mee="imperative-action",Nee="swipe",Aee="window-resize"});var Vt=p(()=>{"use strict";g4()});function h4(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:a,subscribeMapChange:d,nextIndexRef:l}=d4(),u=Ul.useRef(-1),[f,m]=Ul.useState(i==null&&t?()=>{if(u.current===-1){let b=l.current;l.current+=1,u.current=b}return u.current}:-1),g=i??f,h=Ul.useRef(null),y=Ul.useCallback(b=>{let x=h.current;x&&a(x),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,a,o,n,r]);return K(()=>{if(i==null)return d(b=>{let x=h.current?b.get(h.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:y,index:g}}var Ul,b4=p(()=>{"use strict";"use client";Ul=c(H(),1);Fe();z0()});var Ohe,Lhe,x4=p(()=>{"use strict";sn();Ohe=ze.startingStyle,Lhe=ze.endingStyle});var y4=p(()=>{"use strict"});var w4=p(()=>{"use strict"});function hh(){return typeof window<"u"}function an(e){return bh(e)?(e.nodeName||"").toLowerCase():"#document"}function nt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Di(e){var t;return(t=(bh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function bh(e){return hh()?e instanceof Node||e instanceof nt(e).Node:!1}function je(e){return hh()?e instanceof Element||e instanceof nt(e).Element:!1}function Ke(e){return hh()?e instanceof HTMLElement||e instanceof nt(e).HTMLElement:!1}function $o(e){return!hh()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof nt(e).ShadowRoot}function $l(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=xn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function v4(e){return/^(table|td|th)$/.test(an(e))}function Tu(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function xh(e){let t=je(e)?xn(e):e;return Wl(t.transform)||Wl(t.translate)||Wl(t.scale)||Wl(t.rotate)||Wl(t.perspective)||!yh()&&(Wl(t.backdropFilter)||Wl(t.filter))||Vee.test(t.willChange||"")||Bee.test(t.contain||"")}function S4(e){let t=Li(e);for(;Ke(t)&&!Vi(t);){if(xh(t))return t;if(Tu(t))return null;t=Li(t)}return null}function yh(){return $0==null&&($0=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),$0}function Vi(e){return/^(html|body|#document)$/.test(an(e))}function xn(e){return nt(e).getComputedStyle(e)}function Pu(e){return je(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Li(e){if(an(e)==="html")return e;let t=e.assignedSlot||e.parentNode||$o(e)&&e.host||Di(e);return $o(t)?t.host:t}function _4(e){let t=Li(e);return Vi(t)?(e.ownerDocument||e).body:Ke(t)&&$l(t)?t:_4(t)}function Va(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=_4(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=nt(r);if(i){let a=wh(s);return t.concat(s,s.visualViewport||[],$l(r)?r:[],a&&n?Va(a):[])}else return t.concat(r,Va(r,[],n))}function wh(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var Vee,Bee,Wl,$0,Nt=p(()=>{"use strict";Vee=/transform|translate|scale|rotate|perspective|filter/,Bee=/paint|layout|strict|content/,Wl=e=>!!e&&e!=="none"});function k4(e=!1){let t=vh.useContext(G0);if(t===void 0&&!e)throw new Error(ot(16));return t}var vh,G0,q0=p(()=>{"use strict";"use client";hn();vh=c(H(),1),G0=vh.createContext(void 0)});function C4(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:R4.useMemo(()=>{let l={onKeyDown(u){n&&t&&u.key!=="Tab"&&u.preventDefault()}};return o||(l.tabIndex=r,!i&&n&&(l.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(l["aria-disabled"]=n),i&&(!t||a)&&(l.disabled=n),l},[o,n,t,s,a,i,r])}}var R4,E4=p(()=>{"use strict";"use client";R4=c(H(),1)});function Le(e){return e?.ownerDocument||document}var yn=p(()=>{"use strict";Nt()});function dd(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(nt(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var Y0=p(()=>{"use strict";yn()});function Go(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=pd.useRef(null),a=k4(!0),d=i??a!==void 0,{props:l}=C4({focusableWhenDisabled:n,disabled:t,composite:d,tabIndex:o,isNativeButton:r}),u=pd.useCallback(()=>{let g=s.current;K0(g)&&d&&t&&l.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,l.disabled,d]);K(u,[u]);let f=pd.useCallback((g={})=>{let{onClick:h,onMouseDown:y,onKeyUp:b,onKeyDown:x,onPointerDown:w,..._}=g;return kt({onClick(v){if(t){v.preventDefault();return}h?.(v)},onMouseDown(v){t||y?.(v)},onKeyDown(v){if(t||(_u(v),x?.(v),v.baseUIHandlerPrevented))return;let S=v.target===v.currentTarget,R=v.currentTarget,C=K0(R),I=!r&&Hee(R),P=S&&(r?C:!I),L=v.key==="Enter",k=v.key===" ",M=R.getAttribute("role"),N=M?.startsWith("menuitem")||M==="option"||M==="gridcell";if(S&&d&&k){if(v.defaultPrevented&&N)return;v.preventDefault(),(!r||C)&&(v.preventBaseUIHandler(),dd(R,v));return}if(!P||r||!k&&!L){S&&I&&k&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),L&&(v.preventBaseUIHandler(),dd(R,v)))},onKeyUp(v){if(!t){if(_u(v),b?.(v),v.target===v.currentTarget&&r&&d&&K0(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),dd(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}w?.(v)}},r?{type:"button"}:{role:"button"},l,_)},[t,l,d,r]),m=oe(g=>{s.current=g,u()});return{getButtonProps:f,buttonRef:m}}function K0(e){return Ke(e)&&e.tagName==="BUTTON"}function Hee(e){return Ke(e)&&e.tagName==="A"&&!!e.href}var pd,Sh=p(()=>{"use strict";"use client";pd=c(H(),1);Nt();dt();Fe();Aa();q0();E4();Y0()});var Iu=p(()=>{"use strict";Sh()});function Ve(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var Bi=p(()=>{"use strict"});function vt(e){let t=ft(Fee,e).current;return t.next=e,K(t.effect),t}function Fee(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Ba=p(()=>{"use strict";"use client";Fe();$n()});var T4=p(()=>{"use strict"});var P4=p(()=>{"use strict"});var I4=p(()=>{"use strict"});var M4=p(()=>{"use strict"});var N4=p(()=>{"use strict"});var ibe,sbe,A4=p(()=>{"use strict";sn();ibe=ze.startingStyle,sbe=ze.endingStyle});var O4=p(()=>{"use strict";P4();I4();w4();M4();N4();T4();A4()});function qee(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var Yee,Kee,L4,Gl,ql,_h=p(()=>{"use strict";({userAgent:Yee,platform:Kee,maxTouchPoints:L4}=qee()),Gl=Yee.toLowerCase(),ql=Kee.toLowerCase()});var J0={};Wt(J0,{android:()=>V4,apple:()=>Z0,ios:()=>X0,linux:()=>Zee,mac:()=>B4,windows:()=>Xee});var X0,D4,V4,B4,Xee,Zee,Z0,Q0=p(()=>{"use strict";_h();X0=/^i(os$|p)/.test(ql)||ql==="macintel"&&L4>1,D4="android",V4=ql===D4||Gl.includes(D4),B4=!X0&&ql.startsWith("mac"),Xee=ql.startsWith("win"),Zee=!V4&&/^(linux|chrome os)/.test(ql),Z0=B4||X0});var tS={};Wt(tS,{blink:()=>Qee,gecko:()=>Jee,webkit:()=>eS});var eS,Jee,Qee,H4=p(()=>{"use strict";_h();eS=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Jee=!eS&&Gl.includes("firefox"),Qee=!eS&&Gl.includes("chrom")});var nS={};Wt(nS,{voiceOver:()=>ete});var ete,F4=p(()=>{"use strict";Q0();ete=Z0});var oS={};Wt(oS,{jsdom:()=>tte});var tte,j4=p(()=>{"use strict";_h();tte=/jsdom|happydom/.test(Gl)});var rS={};Wt(rS,{iOS:()=>nte});var nte,z4=p(()=>{"use strict";nte="@supports (-webkit-touch-callout: none)"});var St={};Wt(St,{engine:()=>tS,env:()=>oS,mediaQuery:()=>rS,os:()=>J0,screenReader:()=>nS});var U4=p(()=>{"use strict";Q0();H4();F4();j4();z4()});var Rr=p(()=>{"use strict";U4()});function kh(e,t){return $l(e)?e:t}function q4(e,t,n){return/hidden|clip/.test(e.getComputedStyle(kh(t,n)).overflowY)}function ote(e){if(typeof document>"u")return!1;let t=Le(e);return nt(t).innerWidth-t.documentElement.clientWidth>0}function rte(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Le(e),o=n.documentElement,r=n.body,i=kh(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let l=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,d===l}function ite(e){let t=Le(e),n=t.documentElement,o=t.body,r=kh(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function ste(e){let t=Le(e),n=t.documentElement,o=t.body,r=nt(n),i=0,s=0,a=!1,d=kr.create();if(St.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function l(){let g=r.getComputedStyle(n),h=r.getComputedStyle(o),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,W4={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},G4=n.style.scrollBehavior,$4={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let w=n.scrollHeight>n.clientHeight,_=n.scrollWidth>n.clientWidth,v=g.overflowY==="scroll"||h.overflowY==="scroll",S=g.overflowX==="scroll"||h.overflowX==="scroll",R=Math.max(0,r.innerWidth-o.clientWidth),C=Math.max(0,r.innerHeight-o.clientHeight),I=parseFloat(h.marginTop)+parseFloat(h.marginBottom),P=parseFloat(h.marginLeft)+parseFloat(h.marginRight),L=kh(n,o);if(a=rte(e),a){n.style.scrollbarGutter=x,L.style.overflowY="hidden",L.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(w||v)&&(n.style.overflowY="scroll"),(_||S)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:I||C?`calc(100dvh - ${I+C}px)`:"100dvh",width:P||R?`calc(100vw - ${P+R}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function u(){Object.assign(n.style,W4),Object.assign(o.style,$4),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=G4)}function f(){u(),d.request(l)}l();let m=Ve(r,"resize",f);return()=>{d.cancel(),u(),typeof r.removeEventListener=="function"&&m()}}function Rh(e=!0,t=null){K(()=>{if(e)return ate.acquire(t)},[e,t])}var W4,$4,G4,iS,ate,sS=p(()=>{"use strict";"use client";Nt();Bi();Rr();yn();Fe();Gn();Ni();W4={},$4={},G4="";iS=class{lockCount=0;restore=null;timeoutLock=co.create();timeoutUnlock=co.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Le(t),o=n.documentElement,r=n.body,i=nt(o);if(q4(i,o,r)){let a=new i.MutationObserver(()=>{q4(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};a.observe(o,d),a.observe(r,d),this.restore=()=>a.disconnect();return}let s=St.os.ios||!ote(t);this.restore=s?ite(t):ste(t)}},ate=new iS});function Po(e){e.preventDefault(),e.stopPropagation()}function Y4(e){return"nativeEvent"in e}function Hi(e){return e.pointerType===""&&e.isTrusted?!0:St.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function ud(e){return St.env.jsdom?!1:!St.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(St.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function qo(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function K4(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Cr=p(()=>{"use strict";Rr()});function wn(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function _e(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&$o(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function oi(e,t){let n=e;for(;n;){if(je(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??($o(n)?n.host:null)}return null}function mt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var X4=p(()=>{"use strict";Nt()});var Mu,aS,Nu,Au,lS,Ch,Eh=p(()=>{"use strict";Mu="data-base-ui-focusable",aS="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Nu="ArrowLeft",Au="ArrowRight",lS="ArrowUp",Ch="ArrowDown"});var j={};Wt(j,{align:()=>pte,anchorHidden:()=>pS,closed:()=>dS,endingStyle:()=>cte,open:()=>cS,side:()=>dte,startingStyle:()=>lte});var cS,dS,lte,cte,pS,dte,pte,Z4=p(()=>{"use strict";ah();cS="data-open",dS="data-closed",lte=Fl,cte=Ru,pS="data-anchor-hidden",dte="data-side",pte="data-align"});var We={};Wt(We,{popupOpen:()=>Th,pressed:()=>uS});var Th,uS,J4=p(()=>{"use strict";Th="data-popup-open",uS="data-pressed"});var ute,fte,mte,gte,hte,fd,Q4,ri,md,Ce=p(()=>{"use strict";sn();Z4();J4();ute={[Th]:""},fte={[Th]:"",[uS]:""},mte={[cS]:""},gte={[dS]:""},hte={[pS]:""},fd={open(e){return e?ute:null}},Q4={open(e){return e?fte:null}},ri={open(e){return e?mte:gte},anchorHidden(e){return e?hte:null}},md={...ri,...Eo}});var Ibe,Ou,Ph=p(()=>{"use strict";Ce();Ibe=We.popupOpen,Ou="data-trigger-disabled"});function Ha(e,t){if(!je(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Ou);for(let[,o]of t.entries())if(_e(o,n))return!o.hasAttribute(Ou);return!1}function Ih(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function eM(e){return e.matches("html,body")}function Ls(e){return Ke(e)&&e.matches(aS)}function mS(e){return oi(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${aS}`)!=null}function Lu(e){return e?e.getAttribute("role")==="combobox"&&Ls(e):!1}function tM(e){if(!e||St.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Yl(e){return e?e.hasAttribute(Mu)?e:e.querySelector(`[${Mu}]`)||e:null}var po=p(()=>{"use strict";Nt();Rr();X4();Eh();Ph()});function bte(e,t){return t!=null&&!qo(t)?0:typeof e=="function"?e():e}function ii(e,t,n){let o=bte(e,n);return typeof o=="number"?o:o?.[t]}function gS(e){return typeof e=="function"?e():e}function Mh(e,t){return t||e==="click"||e==="mousedown"}function nM(e){return e?.includes("mouse")&&e!=="mousedown"}var Du=p(()=>{"use strict";Cr();po()});function xte(e,t){e.current=t.current}function hS(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=uo.useRef(n),i=uo.useRef(n),s=uo.useRef(null),a=uo.useRef(null),d=Rt();return K(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:ii(r.current,"open"),close:ii(n,"close")}},[n,s,r,i]),(0,oM.jsx)(rM.Provider,{value:uo.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:d}),[o,d]),children:t})}function bS(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=uo.useContext(rM),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:d,currentContextRef:l,hasProvider:u,timeout:f}=r,[m,g]=uo.useState(!1),h=uo.useRef(n);return K(()=>{h.current=n},[n]),K(()=>{function y(){l.current?.setIsInstantPhase(!1),i.current=null,l.current=null,s.current=d.current,f.clear()}if(i.current&&!n&&i.current===o){if(g(!1),a){let b=o;return f.start(a,()=>{e.select("open")||i.current&&i.current!==b||y()}),()=>{(h.current||i.current!==b)&&f.clear()}}y()}},[n,o,i,s,a,d,l,f,e]),K(()=>{if(!n)return;let y=l.current,b=i.current;f.clear(),l.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=o,s.current={open:0,close:ii(d.current,"close")},b!==null&&b!==o?(g(!0),y?.setIsInstantPhase(!0),y?.onOpenChange(!1,Re(xe.none))):(g(!1),y?.setIsInstantPhase(!1))},[n,o,e,i,s,d,l,f]),K(()=>()=>{if(i.current===o){if(l.current=null,!h.current)return;i.current=null,xte(s,d),f.clear()}},[l,i,s,o,d,f]),uo.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:m}),[i,u,s,m])}var uo,oM,rM,iM=p(()=>{"use strict";"use client";uo=c(H(),1);Gn();Fe();Du();Dt();Vt();oM=c(E(),1),rM=uo.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new co,currentIdRef:{current:null},currentContextRef:{current:null}})});function Yn(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var Kl=p(()=>{"use strict"});var sM,gd,Nh,Ah=p(()=>{"use strict";sM={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},gd={...sM,position:"fixed",margin:0,top:0,left:0},Nh={...sM,position:"absolute"}});var Oh,aM,hd,xS=p(()=>{"use strict";"use client";Oh=c(H(),1);Fe();Rr();Ah();aM=c(E(),1),hd=Oh.forwardRef(function(t,n){let[o,r]=Oh.useState();return K(()=>{St.screenReader.voiceOver&&St.engine.webkit&&r("button")},[]),(0,aM.jsx)("span",{...t,ref:n,style:gd,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function Dh(e,t,n){return si(e,Fa(t,n))}function ji(e,t){return typeof e=="function"?e(t):e}function Vn(e){return e.split("-")[0]}function Yo(e){return e.split("-")[1]}function Vh(e){return e==="x"?"y":"x"}function Hu(e){return e==="y"?"height":"width"}function Io(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Fu(e){return Vh(Io(e))}function dM(e,t,n){n===void 0&&(n=!1);let o=Yo(e),r=Fu(e),i=Hu(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Vu(s)),[s,Vu(s)]}function pM(e){let t=Vu(e);return[Lh(e),t,Lh(t)]}function Lh(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function Ste(e,t,n){switch(e){case"top":case"bottom":return n?t?cM:lM:t?lM:cM;case"left":case"right":return t?wte:vte;default:return[]}}function uM(e,t,n,o){let r=Yo(e),i=Ste(Vn(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Lh)))),i}function Vu(e){let t=Vn(e);return yte[t]+e.slice(t.length)}function _te(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Bh(e){return typeof e!="number"?_te(e):{top:e,right:e,bottom:e,left:e}}function Ds(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var Fa,si,ja,Bu,Fi,yte,lM,cM,wte,vte,Vs=p(()=>{"use strict";Fa=Math.min,si=Math.max,ja=Math.round,Bu=Math.floor,Fi=e=>({x:e,y:e}),yte={left:"right",right:"left",bottom:"top",top:"bottom"};lM=["left","right"],cM=["right","left"],wte=["top","bottom"],vte=["bottom","top"]});function Bs(e,t){return t<0||t>=e.length}function Xl(e,t){return za(e.current,{disabledIndices:t})}function bd(e,t){return za(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function fM(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:a,maxIndex:d}=n,l=()=>za(e,{startingIndex:t,decrement:o,disabledIndices:s}),u,f=!1;if(!r)u=o?Math.max(a,l()):Math.min(d,l());else if(o?t<=a:t>=d){let m=o?-1:e.length;i&&t!==m?u=-1:(u=o?d:a,f=!0)}else u=l();return{index:Bs(e,u)?-1:u,wrapped:f}}function za(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&Hs(e,i,o));return i}function Hs(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!Zl(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function kte(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Zl(e,t=e?xn(e):null){return!e||!e.isConnected||!t||kte(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var xd=p(()=>{"use strict";Nt()});function Cte(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return $o(n)?n.host:null}function wS(e){for(let t of Array.from(e.children))if(an(t)==="summary")return t;return null}function Ete(e,t){let n=wS(t);return!!n&&(e===n||_e(n,e))}function mM(e){let t=e?an(e):"";return e!=null&&e.matches(Rte)&&(t!=="summary"||e.parentElement!=null&&an(e.parentElement)==="details"&&wS(e.parentElement)===e)&&(t!=="details"||wS(e)==null)&&(t!=="input"||e.type!=="hidden")}function gM(e){if(!mM(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=Cte(t)){let n=t!==e,o=an(t)==="slot";if(t.hasAttribute("inert")||n&&an(t)==="details"&&!t.open&&!Ete(e,t)||t.hasAttribute("hidden")||!o&&!Tte(t,n))return!1}return!0}function Tte(e,t){let n=xn(e);return t?n.display!=="none":Zl(e,n)}function hM(e){let t=e.tabIndex;if(t<0){let n=an(e);if(n==="details"||n==="audio"||n==="video"||Ke(e)&&e.isContentEditable)return 0}return t}function yS(e){if(an(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function Pte(e,t){let n=yS(e);if(!n)return!0;let o=t.find(r=>{let i=yS(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=yS(r);return i?.name===n.name&&i.form===n.form})===n}function bM(e){if(Ke(e)&&an(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Ke(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function xM(e,t){bM(e).forEach(n=>{mM(n)&&t.push(n),xM(n,t)})}function yM(e,t,n){bM(e).forEach(o=>{Ke(o)&&o.matches(t)&&n.push(o),yM(o,t,n)})}function Hh(e){return gM(e)&&hM(e)>=0}function vS(e){let t=[];return xM(e,t),t.filter(gM)}function ju(e){let t=vS(e);return t.filter(n=>hM(n)>=0&&Pte(n,t))}function wM(e,t){let n=ju(e),o=n.length;if(o===0)return;let r=wn(Le(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Fh(e){return wM(Le(e).body,1)||e}function jh(e){return wM(Le(e).body,-1)||e}function Jl(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!_e(n,o)}function vM(e){ju(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function SS(e){let t=[];yM(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var Rte,zh=p(()=>{"use strict";Nt();yn();po();xd();Rte='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Er(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...Er(e,r.id,n)])}function _S(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var yd=p(()=>{"use strict"});function zi(e){return`data-base-ui-${e}`}var zu=p(()=>{"use strict"});function wd(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Uh);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),Je;let s=requestAnimationFrame(i);return Uh=s,()=>{Uh===s&&(cancelAnimationFrame(s),Uh=0)}}var Uh,kS=p(()=>{"use strict";$t();Uh=0});function CM(e){return e?$o(e)?e.host:CM(e.parentNode):null}function Ite(e,t,n,{mark:o=!0}){let r=_M(t,e),i=o?RM(t,kM(r),new Set(r)):[],s=[],a=[];if(n){let d=_M(t,Array.from(t.querySelectorAll("[aria-live]"))),l=r.concat(d);RM(t,kM(l),new Set(l)).forEach(f=>{let m=f.getAttribute("aria-hidden"),g=m!==null&&m!=="false",h=(Uu.get(f)||0)+1;Uu.set(f,h),s.push(f),h===1&&g&&Wh.add(f),g||f.setAttribute("aria-hidden","true")})}return o&&i.forEach(d=>{let l=(Wu.get(d)||0)+1;Wu.set(d,l),a.push(d),l===1&&d.setAttribute(SM,"")}),RS+=1,()=>{s.forEach(d=>{let l=(Uu.get(d)||0)-1;Uu.set(d,l),l||(Wh.has(d)||d.removeAttribute("aria-hidden"),Wh.delete(d))}),o&&a.forEach(d=>{let l=(Wu.get(d)||0)-1;Wu.set(d,l),l||d.removeAttribute(SM)}),RS-=1,RS||(Uu=new WeakMap,Wh=new WeakSet,Wu=new WeakMap)}}function CS(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Le(e[0]).body;return Ite(e,r,n,{mark:o})}var SM,Uu,Wh,Wu,RS,_M,kM,RM,EM=p(()=>{"use strict";Nt();yn();SM="data-base-ui-inert",Uu=new WeakMap,Wh=new WeakSet,Wu=new WeakMap,RS=0;_M=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=CM(n);return e.contains(o)?o:null}).filter(n=>n!=null),kM=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},RM=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{an(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var TM,$h,Mte,Nte,uxe,fxe,PM,IM,MM,Ql=p(()=>{"use strict";TM={style:{transition:"none"}},$h="data-base-ui-click-trigger",Mte="data-base-ui-swipe-ignore",Nte="data-swipe-ignore",uxe=`[${Mte}]`,fxe=`[${Nte}]`,PM={fallbackAxisSide:"none"},IM={fallbackAxisSide:"end"},MM={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Gh(e={}){let{ref:t,container:n,componentProps:o=Qe,elementProps:r}=e,i=Da(),a=TS()?.portalNode,[d,l]=Bt.useState(null),[u,f]=Bt.useState(null),m=oe(b=>{b!==null&&f(b)}),g=Bt.useRef(null);K(()=>{if(n===null){g.current&&(g.current=null,f(null),l(null));return}let b=(n&&(bh(n)?n:n.current))??a??document.body;if(b==null){g.current&&(g.current=null,f(null),l(null));return}g.current!==b&&(g.current=b,f(null),l(b))},[n,a]);let h=ve("div",o,{ref:[t,m],props:[{id:i,[Ate]:""},r]}),y=d&&h?ES.createPortal(h,d):null;return{node:u,nodeId:Bt.isValidElement(h)?h.props.id:void 0,subtree:y}}var Bt,ES,ec,NM,TS,Ate,$u,qh=p(()=>{"use strict";"use client";Bt=c(H(),1),ES=c(vr(),1);Nt();Bi();Kl();Eu();Fe();dt();$t();xS();zh();Dt();Vt();zu();Ye();Ql();ec=c(E(),1),NM=Bt.createContext(null),TS=()=>Bt.useContext(NM),Ate=zi("portal");$u=Bt.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:d,...l}=t,{node:u,nodeId:f,subtree:m}=Gh({container:a,ref:n,componentProps:t,elementProps:l}),g=Bt.useRef(null),h=Bt.useRef(null),y=Bt.useRef(null),b=Bt.useRef(null),[x,w]=Bt.useState(null),_=Bt.useRef(!1),v=x?.modal,S=x?.open,R=!!x&&!x.modal&&x.open&&!!u;Bt.useEffect(()=>{if(!u||v)return;function I(P){u&&P.relatedTarget&&Jl(P)&&(P.type==="focusin"?_.current&&(SS(u),_.current=!1):(vM(u),_.current=!0))}return Yn(Ve(u,"focusin",I,!0),Ve(u,"focusout",I,!0))},[u,v]),K(()=>{!u||S!==!0||!_.current||(SS(u),_.current=!1)},[S,u]);let C=Bt.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:h,beforeInsideRef:y,afterInsideRef:b,portalNode:u,setFocusManagerState:w}),[u]);return(0,ec.jsxs)(Bt.Fragment,{children:[m,(0,ec.jsxs)(NM.Provider,{value:C,children:[R&&u&&(0,ec.jsx)(hd,{"data-type":"outside",ref:g,onFocus:I=>{if(Jl(I,u))y.current?.focus();else{let P=x?x.domReference:null;jh(P)?.focus()}}}),R&&u&&(0,ec.jsx)("span",{role:d,"aria-owns":f,style:MM}),u&&ES.createPortal(s,u),R&&u&&(0,ec.jsx)(hd,{"data-type":"outside",ref:h,onFocus:I=>{if(Jl(I,u))b.current?.focus();else{let P=x?x.domReference:null;Fh(P)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,Re(xe.focusOut,I.nativeEvent))}}})]})]})})});function AM(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var OM=p(()=>{"use strict"});var tc,Ote,Lte,Dte,Ua,Tr,Fs=p(()=>{"use strict";"use client";tc=c(H(),1),Ote=c(E(),1),Lte=tc.createContext(null),Dte=tc.createContext(null),Ua=()=>tc.useContext(Lte)?.id||null,Tr=e=>{let t=tc.useContext(Dte);return e??t}});function Vte(e,t){let n=nt(mt(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Hi(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function PS(){Wa=Wa.filter(e=>e.deref()?.isConnected)}function DM(e){PS(),e&&an(e)!=="body"&&(Wa.push(new WeakRef(e)),Wa.length>LM&&(Wa=Wa.slice(-LM)))}function VM(){return PS(),Wa[Wa.length-1]?.deref()}function Bte(e){return e?Hh(e)?e:ju(e)[0]||e:null}function BM(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=vS(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Hh(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function qu(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:d=!0,closeOnFocusOut:l=!0,openInteractionType:u="",nextFocusableElement:f,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:h,getInsideElements:y}=e,b=t.useState("open"),x=t.useState("domReferenceElement"),w=t.useState("floatingElement"),{events:_,dataRef:v}=t.context,S=oe(()=>v.current.floatingContext?.nodeId),R=r===!1,C=Lu(x)&&R,I=vt(r),P=vt(i),L=vt(s),k=vt(u),M=vt(b),N=Tr(h),O=TS(),T=Bn.useRef(!1),A=Bn.useRef(!1),F=Bn.useRef(!1),D=Bn.useRef(null),B=Bn.useRef(""),V=Bn.useRef(""),$=Bn.useRef(null),U=Bn.useRef(null),q=Ro($,g,O?.beforeInsideRef),z=Ro(U,O?.afterInsideRef),W=Rt(),X=Rt(),Q=lo(),he=O!=null,te=Yl(w),ye=oe((ie=te)=>ie?ju(ie):[]),ke=oe(()=>y?.().filter(ie=>ie!=null)??[]);Bn.useEffect(()=>{if(o||!d)return;function ie(de){de.key==="Tab"&&_e(te,wn(Le(te)))&&ye().length===0&&!C&&Po(de)}let ue=Le(te);return Ve(ue,"keydown",ie)},[o,te,d,C,ye]),Bn.useEffect(()=>{if(o||!b)return;let ie=Le(te);function ue(){F.current=!1}function de(fe){let Z=mt(fe),we=ke(),J=_e(w,Z)||_e(x,Z)||_e(O?.portalNode,Z)||we.some(pe=>pe===Z||_e(pe,Z));F.current=!J,V.current=fe.pointerType||"keyboard",oi(Z,`[${$h}]`)&&(A.current=!0,X.start(0,()=>{A.current=!1}))}function Y(){V.current="keyboard"}return Yn(Ve(ie,"pointerdown",de,!0),Ve(ie,"pointerup",ue,!0),Ve(ie,"pointercancel",ue,!0),Ve(ie,"keydown",Y,!0),ue)},[o,w,x,te,b,O,X,ke]),Bn.useEffect(()=>{if(o||!l)return;let ie=Le(te);function ue(){A.current=!0,X.start(0,()=>{A.current=!1})}function de(we){let J=mt(we);Hh(J)&&(D.current=J)}function Y(we){let J=we.relatedTarget,pe=we.currentTarget,Ae=mt(we);d&&J==null&&Ae!=null&&_e(w,Ae)&&DM(Ae),queueMicrotask(()=>{let Ue=S(),G=t.context.triggerElements,re=ke(),se=J?.hasAttribute(zi("focus-guard"))&&[$.current,U.current,O?.beforeInsideRef.current,O?.afterInsideRef.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,ni(m),ni(f)].includes(J),ne=!(_e(x,J)||_e(w,J)||_e(J,w)||_e(O?.portalNode,J)||re.some(ge=>ge===J||_e(ge,J))||G.hasMatchingElement(ge=>_e(ge,J))||se||N&&(Er(N.nodesRef.current,Ue).find(ge=>_e(ge.context?.elements.floating,J)||_e(ge.context?.elements.domReference,J))||_S(N.nodesRef.current,Ue).find(ge=>[ge.context?.elements.floating,Yl(ge.context?.elements.floating)].includes(J)||ge.context?.elements.domReference===J)));if(pe===x&&te&&BM(te),a&&pe!==x&&!Zl(Ae)&&wn(ie)===ie.body){if(Ke(te)&&(te.focus(),a==="popup")){Q.request(()=>{te.focus()});return}let ge=ye(),Ze=D.current,ut=(Ze&&ge.includes(Ze)?Ze:null)||ge[ge.length-1]||te;Ke(ut)&&ut.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(C||!d)&&J&&ne&&!A.current&&(C||J!==VM())&&(T.current=!0,t.setOpen(!1,Re(xe.focusOut,we)))})}function fe(){F.current||(v.current.insideReactTree=!0,W.start(0,()=>{v.current.insideReactTree=!1}))}let Z=Ke(x)?x:null;if(!(!w&&!Z))return Yn(Z&&Ve(Z,"focusout",Y),Z&&Ve(Z,"pointerdown",ue),w&&Ve(w,"focusin",de),w&&Ve(w,"focusout",Y),w&&O&&Ve(w,"focusout",fe,!0))},[o,x,w,te,d,N,O,t,l,a,ye,C,S,v,W,X,Q,f,m,ke]),Bn.useEffect(()=>{if(o||!w||!b)return;let ie=Array.from(O?.portalNode?.querySelectorAll(`[${zi("portal")}]`)||[]),de=(N?_S(N.nodesRef.current,S()):[]).find(pe=>Lu(pe.context?.elements.domReference||null))?.context?.elements.domReference,fe=[...[w,...ie,$.current,U.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,...ke()],de,ni(m),ni(f),C?x:null].filter(pe=>pe!=null),Z=CS(fe,{ariaHidden:d||C,mark:!1}),we=[w,...ie].filter(pe=>pe!=null),J=CS(we);return()=>{J(),Z()}},[b,o,x,w,d,O,C,N,S,f,m,ke]),K(()=>{if(!b||o||!Ke(te))return;B.current="",V.current="";let ie=Le(te),ue=wn(ie);queueMicrotask(()=>{let de=I.current,Y=typeof de=="function"?de(k.current||""):de;if(Y===void 0||Y===!1||_e(te,ue))return;let Z=null,we=()=>(Z==null&&(Z=ye(te)),Z[0]||te),J;Y===!0||Y===null?J=we():J=ni(Y),J=J||we();let pe=_e(te,wn(ie)),Ae=v.current.openEvent,Ue=Ae?.type==="mousedown"&&Hi(Ae);wd(J,{sync:Ue,preventScroll:J===te,shouldFocus(){if(!M.current)return!1;if(pe)return!0;let G=wn(ie);return!(G!==J&&_e(te,G))}})})},[o,b,te,ye,I,k,M,v]);let le=Bn.useRef(null);K(()=>{if(o||!te){le.current=null;return}le.current&&(le.current.cancelled=!0,le.current=null);let ie=Le(te),ue=wn(ie),de=k.current==null;DM(ue);function Y(Z){if(Z.open||(B.current=Vte(Z.nativeEvent,V.current)),(Z.reason===xe.focusOut&&Z.triggerElement?.hasAttribute(zi("focus-guard"))||Z.reason===xe.triggerHover&&Z.nativeEvent.type==="mouseleave")&&(T.current=!0),Z.reason===xe.outsidePress)if(Z.nested)T.current=!1;else if(Hi(Z.nativeEvent)||ud(Z.nativeEvent))T.current=!1;else{let we=!1;Le(te).createElement("div").focus({get preventScroll(){return we=!0,!1}}),we?T.current=!1:T.current=!0}}_.on("openchange",Y);function fe(Z){let we=P.current,J=typeof we=="function"?we(Z):we;if(J===void 0||J===!1)return null;J===null&&(J=!0);let pe=x?.isConnected?x:null,Ae=ue?.isConnected&&an(ue)!=="body"?ue:null,Ue=de?Ae||pe:pe||Ae;return Ue||(Ue=VM()||null),typeof J=="boolean"?Ue:ni(J)||Ue||null}return()=>{_.off("openchange",Y);let Z=wn(ie),we=ke(),J=_e(w,Z)||we.some(re=>re===Z||_e(re,Z))||N&&Er(N.nodesRef.current,S(),!1).some(re=>_e(re.context?.elements.floating,Z)),pe=P.current,Ae=B.current,Ue=fe(Ae),G={cancelled:!1};le.current=G,queueMicrotask(()=>{le.current===G&&(le.current=null);let re=Bte(Ue),se=L.current??typeof pe!="boolean";if(!G.cancelled&&pe&&!T.current&&Ke(re)&&(!(!se&&re!==Z&&Z!==ie.body)||J)){let ne={preventScroll:!0};Ae==="keyboard"&&(ne.focusVisible=!0),re.focus(ne)}T.current=!1})}},[o,w,te,P,L,k,_,N,x,S,ke]),K(()=>{if(!St.engine.webkit||b||!w)return;let ie=wn(Le(w));!Ke(ie)||!Ls(ie)||_e(w,ie)&&ie.blur()},[b,w]),K(()=>{if(!(o||!O))return O.setFocusManagerState({modal:d,closeOnFocusOut:l,open:b,onOpenChange:t.setOpen,domReference:x}),()=>{O.setFocusManagerState(null)}},[o,O,d,b,t,l,x]),K(()=>{if(!(o||!te))return BM(te),()=>{queueMicrotask(PS)}},[o,te]);let Se=!o&&(d?!C:!0)&&(he||d);return(0,Gu.jsxs)(Bn.Fragment,{children:[Se&&(0,Gu.jsx)(hd,{"data-type":"inside",ref:q,onFocus:ie=>{if(d){let ue=ye();wd(ue[ue.length-1])}else O?.portalNode&&(T.current=!1,Jl(ie,O.portalNode)?Fh(x)?.focus():ni(m??O.beforeOutsideRef)?.focus())}}),n,Se&&(0,Gu.jsx)(hd,{"data-type":"inside",ref:z,onFocus:ie=>{d?wd(ye()[0]):O?.portalNode&&(l&&(T.current=!0),Jl(ie,O.portalNode)?jh(x)?.focus():ni(f??O.afterOutsideRef)?.focus())}})]})}var Bn,Gu,LM,Wa,HM=p(()=>{"use strict";"use client";Bn=c(H(),1);Nt();Bi();Kl();Hl();Ba();dt();Fe();Gn();Rr();Ni();yn();xS();po();Cr();zh();yd();xd();Dt();Vt();zu();kS();EM();qh();Fs();Ql();A0();Gu=c(E(),1);LM=20,Wa=[]});function Ku(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:d=xe.triggerPress}=t,l=e.context.dataRef,u=Yu.useRef(void 0),f=lo(),m=Rt(),g=Yu.useMemo(()=>{function h(b,x,w,_){let v=Re(d,x,w);b&&_==="touch"&&a>0?m.start(a,()=>{e.setOpen(!0,v)}):e.setOpen(b,v)}function y(b,x,w){let _=l.current.openEvent,v=e.select("domReferenceElement")!==x;return b&&v||!b||!r?!0:_&&(typeof s=="function"?s():s)?!w(_.type):!1}return{onPointerDown(b){u.current=qo(b.pointerType,!0)&&ud(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let x=u.current,w=b.nativeEvent,_=e.select("open");if(b.button!==0||o==="click"||qo(x,!0)&&i)return;let v=y(_,b.currentTarget,I=>I==="click"||I==="mousedown"),S=mt(w),R=Ls(S);if(R||x==="virtual"){h(v,w,R?S:b.currentTarget,x);return}let C=b.currentTarget;f.request(()=>{h(v,w,C,x)})},onClick(b){if(o==="mousedown-only")return;let x=u.current;if(o==="mousedown"&&x){u.current=void 0;return}if(qo(x,!0)&&i)return;let w=e.select("open"),_=y(w,b.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");h(_,b.nativeEvent,b.currentTarget,x)},onKeyDown(){u.current=void 0}}},[l,o,i,d,e,s,r,f,m,a]);return Yu.useMemo(()=>n?{reference:g}:Qe,[n,g])}var Yu,FM=p(()=>{"use strict";"use client";Yu=c(H(),1);Ni();Gn();$t();po();Cr();Dt();Vt()});function Hte(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",l=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,f=i.x,m=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),f-=n||0,m-=o||0,(!r||d)&&(f=s&&t.x!=null?t.x:f,m=a&&t.y!=null?t.y:m),r=!0,{width:l,height:u,x:f,y:m,top:m,right:f+l,bottom:m+u,left:f}}}}function jM(e){return e!=null&&e.clientX!=null}function IS(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,d=Mo.useRef(!1),l=Mo.useRef(null),[u,f]=Mo.useState(),[m,g]=Mo.useState([]),h=oe(_=>{e.set("positionReference",_)}),y=oe((_,v,S)=>{d.current||a.current.openEvent&&!jM(a.current.openEvent)||e.set("positionReference",Hte(S??s,{x:_,y:v,axis:o,dataRef:a,pointerType:u}))}),b=oe(_=>{r?l.current||(y(_.clientX,_.clientY,_.currentTarget),g([])):y(_.clientX,_.clientY,_.currentTarget)}),x=qo(u)?i:r;Mo.useEffect(()=>{if(!n){h(s);return}if(!x)return;function _(){l.current?.(),l.current=null}let v=nt(i);function S(R){let C=mt(R);_e(i,C)?_():y(R.clientX,R.clientY)}return!a.current.openEvent||jM(a.current.openEvent)?l.current=Ve(v,"mousemove",S):h(s),_},[x,n,i,a,s,e,y,h,m]),Mo.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Mo.useEffect(()=>{n&&!i&&(d.current=!1)},[n,i]),Mo.useEffect(()=>{!n&&r&&(d.current=!0)},[n,r]);let w=Mo.useMemo(()=>{function _(v){f(v.pointerType)}return{onPointerDown:_,onPointerEnter:_,onMouseMove:b,onMouseEnter:b}},[b]);return Mo.useMemo(()=>n?{reference:w,trigger:w}:{},[n,w])}var Mo,zM=p(()=>{"use strict";"use client";Mo=c(H(),1);Bi();dt();Nt();po();Cr()});function Fte(){return!1}function jte(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function nc(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=Fte,bubbles:a,externalTree:d}=t,l=e.useState("open"),u=e.useState("floatingElement"),{dataRef:f,events:m}=e.context,g=Tr(d),h=oe(typeof r=="function"?r:()=>!1),y=typeof r=="function"?h:r,b=y!==!1,x=oe(()=>i),{escapeKey:w,outsidePress:_}=jte(a),v=Kn.useRef(!1),S=Kn.useRef(!1),R=Kn.useRef(!1),C=Kn.useRef(!1),I=Kn.useRef(!1),P=Kn.useRef(""),L=Kn.useRef(null),k=Rt(),M=Rt(),N=Rt(),O=oe(()=>{M.clear(),f.current.insideReactTree=!1}),T=oe(z=>{let W=f.current.floatingContext?.nodeId;return(g?Er(g.nodesRef.current,W):[]).some(Q=>Q.context?.open&&!Q.context.dataRef.current[z])}),A=oe(z=>Ih(z,e.select("floatingElement"))||Ih(z,e.select("domReferenceElement"))),F=oe(z=>{s()&&e.setOpen(!1,Re(xe.triggerPress,z.nativeEvent))}),D=oe(z=>{if(!l||!n||!o||z.key!=="Escape")return;let W=Y4(z)?z.nativeEvent:z;if(I.current||W.isComposing||!w&&T("__escapeKeyBubbles"))return;let X=Re(xe.escapeKey,W);e.setOpen(!1,X),X.isCanceled||z.preventDefault(),!w&&!X.isPropagationAllowed&&z.stopPropagation()}),B=oe(()=>{f.current.insideReactTree=!0,M.start(0,O)}),V=oe(z=>{if(!l||!n||z.button!==0)return;let W=mt(z.nativeEvent);_e(e.select("floatingElement"),W)&&(v.current||(v.current=!0,S.current=!1))}),$=oe(z=>{!l||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&v.current&&(S.current=!0)});Kn.useEffect(()=>{function z(W){W.open||(C.current=!1)}return m.on("openchange",z),()=>{m.off("openchange",z)}},[m]),Kn.useEffect(()=>O,[O]),Kn.useEffect(()=>{if(!l||!n)return l||(C.current=!1,I.current=!1,P.current="",L.current=null),O;f.current.__escapeKeyBubbles=w,f.current.__outsidePressBubbles=_;let z=new co,W=Le(u);function X(){N.clear(),I.current=!0}function Q(){I.current=!0,N.start(St.engine.webkit?5:0,()=>{I.current=!1})}function he(){R.current=!0,z.start(0,()=>{R.current=!1})}function te(){v.current=!1,S.current=!1}function ye(){let G=P.current,re=G==="pen"||!G?"mouse":G,se=x(),ne=typeof se=="function"?se():se;return typeof ne=="string"?ne:ne[re]}function ke(G){let re=ye();return re==="intentional"&&G.type!=="click"||re==="sloppy"&&G.type==="click"}function le(G){let re=f.current.floatingContext?.nodeId,se=g&&Er(g.nodesRef.current,re).some(ne=>Ih(G,ne.context?.elements.floating));return A(G)||se}function Se(G){if(ke(G)){G.type!=="click"&&!A(G)&&(z.clear(),R.current=!1),O();return}if(f.current.insideReactTree){O();return}let re=mt(G),se=`[${zi("inert")}]`,ne=je(re)?re.getRootNode():null,ge=Array.from(($o(ne)?ne:Le(e.select("floatingElement"))).querySelectorAll(se)),Ze=e.context.triggerElements;if(re&&(Ze.hasElement(re)||Ze.hasMatchingElement(tt=>_e(tt,re))))return;let ut=je(re)?re:null;for(;ut&&!Vi(ut);){let tt=Li(ut);if(Vi(tt)||!je(tt))break;ut=tt}if(!(ge.length&&je(re)&&!eM(re)&&!_e(re,e.select("floatingElement"))&&ge.every(tt=>!_e(ut,tt)))){if(Ke(re)&&!("touches"in G)){let tt=Vi(re),bt=xn(re),cn=/auto|scroll/,zo=tt||cn.test(bt.overflowX),So=tt||cn.test(bt.overflowY),dn=zo&&re.clientWidth>0&&re.scrollWidth>re.clientWidth,io=So&&re.clientHeight>0&&re.scrollHeight>re.clientHeight,ct=bt.direction==="rtl",so=io&&(ct?G.offsetX<=re.offsetWidth-re.clientWidth:G.offsetX>re.clientWidth),Yt=dn&&G.offsetY>re.clientHeight;if(so||Yt)return}if(!le(G)){if(ye()==="intentional"){if(G.detail!==0&&!Hi(G)&&!C.current)return;if(R.current){z.clear(),R.current=!1;return}}typeof y=="function"&&!y(G)||T("__outsidePressBubbles")||(e.setOpen(!1,Re(xe.outsidePress,G)),O())}}}function ie(G){ye()!=="sloppy"||G.pointerType==="touch"||!e.select("open")||!n||A(G)||Se(G)}function ue(G){if(ye()!=="sloppy"||!e.select("open")||!n||A(G))return;let re=G.touches[0];re&&(L.current={startTime:Date.now(),startX:re.clientX,startY:re.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},k.start(1e3,()=>{L.current&&(L.current.dismissOnTouchEnd=!1,L.current.dismissOnMouseDown=!1)}))}function de(G,re){let se=mt(G);if(!se)return;let ne=Ve(se,G.type,()=>{re(G),ne()})}function Y(G){P.current="touch",de(G,ue)}function fe(G){k.clear(),G.type==="pointerdown"&&(G.button===0&&(C.current=!0),P.current=G.pointerType),!(G.type==="mousedown"&&L.current&&!L.current.dismissOnMouseDown)&&de(G,re=>{re.type==="pointerdown"?ie(re):Se(re)})}function Z(G){if(G.type==="pointercancel"&&(C.current=!1),!v.current)return;let re=S.current;if(te(),ye()==="intentional"){if(G.type==="pointercancel"){re&&he();return}if(!le(G)){if(re){he();return}typeof y=="function"&&!y(G)||(z.clear(),R.current=!0,O())}}}function we(G){if(ye()!=="sloppy"||!L.current||A(G))return;let re=G.touches[0];if(!re)return;let se=Math.abs(re.clientX-L.current.startX),ne=Math.abs(re.clientY-L.current.startY),ge=Math.sqrt(se*se+ne*ne);ge>5&&(L.current.dismissOnTouchEnd=!0),ge>10&&(Se(G),k.clear(),L.current=null)}function J(G){de(G,we)}function pe(G){ye()!=="sloppy"||!L.current||A(G)||(L.current.dismissOnTouchEnd&&Se(G),k.clear(),L.current=null)}function Ae(G){de(G,pe)}let Ue=Yn(o&&Yn(Ve(W,"keydown",D),Ve(W,"compositionstart",X),Ve(W,"compositionend",Q)),b&&Yn(Ve(W,"click",fe,!0),Ve(W,"pointerdown",fe,!0),Ve(W,"pointerup",Z,!0),Ve(W,"pointercancel",Z,!0),Ve(W,"mousedown",fe,!0),Ve(W,"mouseup",Z,!0),Ve(W,"touchstart",Y,{capture:!0,passive:!0}),Ve(W,"touchmove",J,{capture:!0,passive:!0}),Ve(W,"touchend",Ae,{capture:!0,passive:!0})));return()=>{Ue(),z.clear(),te(),R.current=!1}},[f,u,o,b,y,l,n,w,_,D,O,x,T,A,g,e,k,N]);let U=Kn.useMemo(()=>({onKeyDown:D,onPointerDown:F,onClick:F}),[D,F]),q=Kn.useMemo(()=>({onKeyDown:D,onPointerDown:$,onMouseDown:$,onClickCapture:B,onMouseDownCapture(z){B(),V(z)},onPointerDownCapture(z){B(),V(z)},onMouseUpCapture:B,onTouchEndCapture:B,onTouchMoveCapture:B}),[D,B,V,$]);return Kn.useMemo(()=>n?{reference:U,floating:q,trigger:U}:{},[n,U,q])}var Kn,UM=p(()=>{"use strict";"use client";Kn=c(H(),1);Bi();Kl();yn();dt();Gn();Nt();Rr();Fs();Dt();Vt();zu();po();Cr();yd()});var WM=p(()=>{"use strict"});var vd,Yh=p(()=>{"use strict";hn();Dt();Vt();vd=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(ot(99,this.componentName,t,this.componentName));n.setOpen(!0,Re(xe.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,Re(xe.imperativeAction))}}});function $M(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),d=t.useState("activeTriggerElement"),l=t.useState(n?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",r),K(()=>{let f={open:a,floatingId:r,referenceElement:d,floatingElement:l};je(d)&&(f.domReferenceElement=d),o.state.positionReference===o.state.referenceElement&&(f.positionReference=d),o.update(f)},[a,r,d,l,o]),o.context.onOpenChange=u,o.context.nested=i,o}var GM=p(()=>{"use strict";"use client";Fe();Nt()});function Kh(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=oe(r),{mounted:d,setMounted:l,transitionStatus:u}=Ai(t,!1,!1,s),f=t?!1:o;K(()=>{t&&a(!1)},[t,a]);let m=MS.useRef(d),g=MS.useRef(!1),h=mh(),y=()=>{m.current=!1,l(!1),i()};K(()=>{m.current=d,g.current&&(g.current=!1,!t&&d&&y())});let b=oe(()=>{if(m.current){if(t){g.current=!0,h();return}y()}});return Co({enabled:d&&!t&&!f,open:t,ref:n,onComplete(){t||b()}}),{mounted:d,transitionStatus:u,preventUnmountingOnClose:f,forceUnmount:b}}var MS,NS=p(()=>{"use strict";"use client";MS=c(H(),1);dt();Fe();W0();ld();La()});function KM(e){return t=>t==="touch"?e.current:!0}function Xh(e,t=!1){let n=Da(),o=Ua()!=null,r=ft(()=>e(n,o)).current;return $M({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function Zh({handle:e,store:t}){return K(()=>e.attachStore(t),[e,t]),null}function qM(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function zte(e,t){let n=AS.useRef(null);return oe(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),qM(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),qM(t))})}function OS(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function LS(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function XM(e,t,n,o={}){let r=n.reason,i=r===xe.triggerHover,s=t&&r===xe.triggerFocus,a=!t&&(r===xe.triggerPress||r===xe.escapeKey),d=LS(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let l=()=>{let u=OS(e.state,t,n.trigger,d()),f={...o.extraState,...u};s?f.instantType="focus":a?f.instantType="dismiss":i&&(f.instantType=void 0),e.update(f)};i?YM.flushSync(l):l()}function Jh(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=zte(e,n),s=oe(d=>{let l=n.select("open"),u=n.select("activeTriggerId");if(u===e){let f={activeTriggerElement:d,...l?o:null};n.update(f);return}if(u==null&&l&&!n.state.openedWithoutTrigger){let f={activeTriggerId:e??null,activeTriggerElement:d,...o};n.update(f)}}),a=oe(d=>{i(d),d&&s(d)});return K(()=>(a(t.current),()=>a(null)),[a,t,n,e]),K(()=>{if(r){let d={activeTriggerElement:t.current,...o};n.update(d)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function Qh(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=AS.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");K(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,l={};e.state.triggerCount!==d&&(l.triggerCount=d);let u=e.select("activeTriggerId"),f=null;if(u){let m=e.context.triggerElements.getById(u);if(m)o.current=u,m!==e.state.activeTriggerElement&&(l.activeTriggerElement=m);else{for(let[g,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){l.activeTriggerId=g,l.activeTriggerElement=h,o.current=g;break}l.activeTriggerId===void 0&&(o.current===u?f=u:o.current=null)}}else o.current=null;if(!f&&!u&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,h]=m.value;l.activeTriggerId=g,l.activeTriggerElement=h,o.current=g}}(l.triggerCount!==void 0||l.activeTriggerId!==void 0||l.activeTriggerElement!==void 0)&&e.update(l),f&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===f&&!e.context.triggerElements.getById(f)){let m=Re(xe.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function eb(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=Kh({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return ft(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function tb(e,t){e.useSyncedValues(t),K(()=>()=>{e.update({activeTriggerProps:Qe,inactiveTriggerProps:Qe,popupProps:Qe})},[e])}function ZM(e,t){K(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),K(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var AS,YM,Sd,DS=p(()=>{"use strict";"use client";AS=c(H(),1),YM=c(vr(),1);$t();Eu();dt();Fe();$n();Eh();Fs();GM();NS();Dt();Vt();Sd={tabIndex:-1,[Mu]:""}});var Ui,JM=p(()=>{"use strict";Ui=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var QM=p(()=>{"use strict"});function Xu(){return{s:$te,v:void 0,o:null,p:null}}function Gte(e){return e instanceof tN?e.deref():e}function qte(e,t={}){let n=Xu(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,a=0,d,l=0,u=!1;function f(){a>=r&&(s=n,n=Xu(),a=0)}function m(){let g=n,{length:h}=arguments;for(let x=0,w=h;x<w;x++){let _=arguments[x];if(typeof _=="function"||typeof _=="object"&&_!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let S=v.get(_);S===void 0?(g=Xu(),v.set(_,g)):g=S}else{let v=g.p;v===null&&(g.p=v=new Map);let S=v.get(_);S===void 0?(g=Xu(),v.set(_,g),a++):g=S}}if(g.s===nb)return g.v;if(s!==null){let x=s;for(let w=0,_=h;w<_;w++){let v=arguments[w],S;if(typeof v=="function"||typeof v=="object"&&v!==null){let R=x.o;S=R!==null?R.get(v):void 0}else{let R=x.p;S=R!==null?R.get(v):void 0}if(S===void 0){x=null;break}x=S}if(x!==null&&x.s===nb){let w=g;return w.s=nb,w.v=x.v,f(),x.v}}let y=g,b=e.apply(null,arguments);if(l++,o){let x=Gte(d);x!=null&&o(x,b)&&(b=x,l!==0&&l--),d=typeof b=="object"&&b!==null||typeof b=="function"?new tN(b):b}return y.s=nb,y.v=b,i&&f(),b}return m.clearCache=()=>{n=Xu(),s=null,a=0,m.resetResultsCount()},m.resultsCount=()=>l,m.resetResultsCount=()=>{l=0},m}function Yte(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function Kte(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function Xte(e){let t=Array.isArray(e[0])?e[0]:e;return Kte(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function nN(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,a,d={},l=r.pop();typeof l=="object"&&(d=l,l=r.pop()),Yte(l,`createSelector expects an output function after the inputs, but received: [${typeof l}]`);let u={...n,...d},{memoize:f,memoizeOptions:m=[],argsMemoize:g=qte,argsMemoizeOptions:h=[]}=u,y=eN(m),b=eN(h),x=Xte(r),w=f(function(){return i++,l.apply(null,arguments)},...y),_=!0,v=g(function(){s++;let{length:R}=x,C=new Array(R);for(let I=0;I<R;I++)C[I]=x[I].apply(null,arguments);return a=w.apply(null,C),a},...b);return Object.assign(v,{resultFunc:l,memoizedResultFunc:w,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>a,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:f,argsMemoize:g})};return Object.assign(o,{withTypes:()=>o}),o}function Zte(e){let t;return{get(n){return t&&e(t.key,n)?t.value:VS},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function Jte(e,t){let n=[];function o(a){let d=n.findIndex(l=>t(l.key,a));if(d>-1){let l=n[d];return d>0&&(n.splice(d,1),n.unshift(l)),l.value}return VS}function r(a,d){n.unshift({key:a,value:d}),n.length>e&&n.pop()}function i(a,d){let l=n,{length:u}=l;for(let f=0;f<u;f++){let m=l[f];if(d(m.value,a))return m}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function ene(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function BS(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=Qte,maxSize:r=1,resultEqualityCheck:i}=n,s=ene(o),a=0,d=r<=1?Zte(s):Jte(r,s);function l(){let u=d.get(arguments);if(u===VS){if(u=e.apply(null,arguments),a++,i){let f=d.findMatchingEntry(u,i);f&&(u=f.value,a!==0&&a--)}d.put(arguments,u)}return u}return l.clearCache=()=>{d.clear(),l.resetResultsCount()},l.resultsCount=()=>a,l.resetResultsCount=()=>{a=0},l}var Ute,Wte,tN,$te,nb,VS,eN,Qte,HS=p(()=>{"use strict";Ute=class{constructor(e){this.value=e}deref(){return this.value}},Wte=()=>typeof WeakRef>"u"?Ute:WeakRef,tN=Wte(),$te=0,nb=1;VS=Symbol("NOT_FOUND");eN=e=>Array.isArray(e)?e:[e];Qte=(e,t)=>e===t});var oN=p(()=>{"use strict";HS()});var rN,tne,nne,gwe,iN=p(()=>{"use strict";hn();HS();oN();rN={maxSize:1,equalityCheck:Object.is},tne=nN({memoize:BS,memoizeOptions:rN}),nne=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...rN,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],a=o.length===1?[f=>f,s]:o,d=a.length-1,l=s.length===0?0:s.length-d;if(l<0||l>3)throw new Error(ot(2));return(f,m,g,h)=>{let y=f.__cacheKey__;y||(y={id:i},f.__cacheKey__=y,i+=1);let b=r.get(y);if(!b){let x=a,w=[void 0,void 0,void 0];switch(l){case 0:break;case 1:{x=[...a.slice(0,-1),()=>w[0],s];break}case 2:{x=[...a.slice(0,-1),()=>w[0],()=>w[1],s];break}default:{x=[...a.slice(0,-1),()=>w[0],()=>w[1],()=>w[2],s];break}}n&&(x=[...x,n]),b=tne(...x),b.selectorArgs=w,r.set(y,b)}switch(l){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=g;case 1:b.selectorArgs[0]=m;case 0:default:}switch(l){case 0:return b(f);case 1:return b(f,m);case 2:return b(f,m,g);default:return b(f,m,g,h)}}}},gwe=nne()});var aN=xt(sN=>{"use strict";var _d=H();function one(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var rne=typeof Object.is=="function"?Object.is:one,ine=_d.useState,sne=_d.useEffect,ane=_d.useLayoutEffect,lne=_d.useDebugValue;function cne(e,t){var n=t(),o=ine({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return ane(function(){r.value=n,r.getSnapshot=t,FS(r)&&i({inst:r})},[e,n,t]),sne(function(){return FS(r)&&i({inst:r}),e(function(){FS(r)&&i({inst:r})})},[e]),lne(n),n}function FS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!rne(e,n)}catch{return!0}}function dne(e,t){return t()}var pne=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?dne:cne;sN.useSyncExternalStore=_d.useSyncExternalStore!==void 0?_d.useSyncExternalStore:pne});var Zu=xt((xwe,lN)=>{"use strict";lN.exports=aN()});var dN=xt(cN=>{"use strict";var ob=H(),une=Zu();function fne(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var mne=typeof Object.is=="function"?Object.is:fne,gne=une.useSyncExternalStore,hne=ob.useRef,bne=ob.useEffect,xne=ob.useMemo,yne=ob.useDebugValue;cN.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=hne(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=xne(function(){function d(g){if(!l){if(l=!0,u=g,g=o(g),r!==void 0&&s.hasValue){var h=s.value;if(r(h,g))return f=h}return f=g}if(h=f,mne(u,g))return h;var y=o(g);return r!==void 0&&r(h,y)?(u=g,h):(u=g,f=y)}var l=!1,u,f,m=n===void 0?null:n;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,n,o,r]);var a=gne(e,i[0],i[1]);return bne(function(){s.hasValue=!0,s.value=a},[a]),yne(a),a}});var uN=xt((wwe,pN)=>{"use strict";pN.exports=dN()});function mN(){return zS}function gN(e){jS.push(e)}function Ju(e){let t=(n,o)=>{let r=ft(wne).current,i;try{zS=r;for(let s of jS)s.before(r);i=e(n,o);for(let s of jS)s.after(r);r.didInitialize=!0}finally{zS=void 0}return i};return t.displayName=e.displayName||e.name,t}function rb(e){return fN.forwardRef(Ju(e))}function wne(){return{didInitialize:!1}}var fN,jS,zS,kd=p(()=>{"use strict";fN=c(H(),1);$n();jS=[]});function ib(e,t,n,o,r){return Sne(e,t,n,o,r)}function _ne(e,t,n,o,r){let i=hN.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,US.useSyncExternalStore)(e.subscribe,i,i)}function kne(e,t,n,o,r){let i=mN();if(!i)return _ne(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function Rne(e,t,n,o,r){return(0,bN.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var hN,US,bN,vne,Sne,sb=p(()=>{"use strict";hN=c(H(),1),US=c(Zu(),1),bN=c(uN(),1);nh();kd();vne=id(19),Sne=vne?kne:Rne;gN({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,US.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var ab,WS=p(()=>{"use strict";sb();ab=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return ib(this,t,n,o,r)}}});var oc,Pr,xN=p(()=>{"use strict";"use client";oc=c(H(),1);WS();sb();dt();Fe();$t();Pr=class extends ab{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){oc.useDebugValue(t);let o=this;K(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;K(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);K(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){oc.useDebugValue(t);let o=this,r=n!==void 0;K(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return oc.useDebugValue(t),ib(this,this.selectors[t],n,o,r)}useContextCallback(t,n){oc.useDebugValue(t);let o=oe(n??Je);this.context[t]=o}useStateSetter(t){let n=oc.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}}});var lb,Cne,Ene,yN,wN=p(()=>{"use strict";"use client";lb=c(H(),1),Cne=c(vr(),1),Ene=c(Zu(),1),yN=c(E(),1)});var Rd=p(()=>{"use strict";QM();iN();sb();WS();xN();wN()});var js=p(()=>{"use strict";po();yd();Cr();xd();zh()});var Tne,Cd,$S=p(()=>{"use strict";Rd();OM();js();Tne={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Cd=class extends Pr{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:AM(),nested:o,triggerElements:i},Tne),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&K4(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function db(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Cd({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Qe,inactiveTriggerProps:Qe,popupProps:Qe}}function SN(e,t){return t!==void 0&&cb(e)&&Qu(e)===t}function Pne(e,t){return SN(e,t)?!0:t!==void 0&&cb(e)&&Qu(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Qu,cb,vN,pb,_N=p(()=>{"use strict";$t();$S();Qu=e=>e.triggerIdProp??e.activeTriggerId,cb=e=>e.openProp??e.open,vN=e=>(e.popupElement?.id??e.floatingId)||void 0;pb={open:cb,mounted:e=>e.mounted,transitionStatus:e=>cb(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Qu,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:vN,isTriggerActive:(e,t)=>t!==void 0&&Qu(e)===t,isOpenedByTrigger:(e,t)=>SN(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Qu(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>Pne(e,t)?vN(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function ub(e){let t=GS.useCallback(o=>e===void 0?Je:e.subscribeStore(o),[e]),n=GS.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,kN.useSyncExternalStore)(t,n,()=>e?.serverStore)}var GS,kN,RN=p(()=>{"use strict";"use client";GS=c(H(),1),kN=c(Zu(),1);$t()});var Ir=p(()=>{"use strict";WM();Yh();DS();JM();_N();RN()});function qS(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Da(),i=Ua()!=null,s=ft(()=>new Cd({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new Ui,floatingId:r,syncOnly:!1,nested:i})).current;return K(()=>{let a={open:t,floatingId:r};o.reference!==void 0&&(a.referenceElement=o.reference,a.domReferenceElement=je(o.reference)?o.reference:null),o.floating!==void 0&&(a.floatingElement=o.floating),s.update(a)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var CN=p(()=>{"use strict";"use client";Nt();Eu();Fe();$n();Ir();Fs();$S()});function KS(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Wi.useRef(!1),a=Wi.useRef(null),d=Wi.useRef(!0),l=Rt();Wi.useEffect(()=>{let f=e.select("domReferenceElement");if(!n)return;let m=nt(f);function g(){let b=e.select("domReferenceElement");!e.select("open")&&Ke(b)&&b===wn(Le(b))&&(s.current=!0,a.current=b)}function h(){d.current=!0}function y(){d.current=!1}return Yn(Ve(m,"blur",g),YS&&Ve(m,"keydown",h,!0),YS&&Ve(m,"pointerdown",y,!0))},[e,n]),Wi.useEffect(()=>{if(!n)return;function f(m){if(m.reason===xe.triggerPress||m.reason===xe.escapeKey){let g=e.select("domReferenceElement");je(g)&&(a.current=g,s.current=!0)}}return r.on("openchange",f),()=>{r.off("openchange",f)}},[r,n,e]);let u=Wi.useMemo(()=>{function f(){s.current=!1,a.current=null}return{onMouseLeave(){f()},onFocus(m){let g=m.currentTarget;if(s.current){if(a.current===g)return;f()}let h=mt(m.nativeEvent);if(je(h)){if(YS&&!m.relatedTarget){if(!d.current&&!Ls(h))return}else if(!tM(h))return}let y=Ha(m.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:x}=m;if(e.select("open")&&y||!o){e.setOpen(!0,Re(xe.triggerFocus,b,x));return}l.start(o,()=>{s.current||e.setOpen(!0,Re(xe.triggerFocus,b,x))})},onBlur(m){f();let g=m.relatedTarget,h=m.nativeEvent,y=je(g)&&g.hasAttribute(zi("focus-guard"))&&g.getAttribute("data-type")==="outside";l.start(0,()=>{let b=e.select("domReferenceElement"),x=wn(Le(b));!g&&x===b||_e(i.current.floatingContext?.refs.floating.current,x)||_e(b,x)||y||Ha(g??x,e.context.triggerElements)||e.setOpen(!1,Re(xe.triggerFocus,h))})}}},[i,o,e,l]);return Wi.useMemo(()=>n?{reference:u,trigger:u}:{},[n,u])}var Wi,YS,EN=p(()=>{"use strict";"use client";Wi=c(H(),1);Bi();Rr();Kl();yn();Gn();Nt();zu();po();Dt();Vt();YS=St.os.mac&&St.engine.webkit});function Ed(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&fb.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),fb.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function mb(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=fb.get(n);i&&i!==e&&Ed(i),Ed(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,fb.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Td(e){let t=e.context.dataRef.current,n=ft(()=>t.hoverInteractionState??XS.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),sd(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var XS,fb,gb=p(()=>{"use strict";"use client";rh();$n();Gn();js();XS=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new co;restTimeout=new co;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},fb=new WeakMap});function JS(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:d}=e.context,l=Tr(),u=Ua(),f=Td(e),m=Rt(),g=oe(()=>Mh(d.current.openEvent?.type,f.interactedInside)),h=oe(()=>nM(d.current.openEvent?.type)),y=oe(()=>{Ed(f)});K(()=>{i||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,y())},[i,f,y]),ZS.useEffect(()=>y,[y]),K(()=>{if(n&&i&&f.handleCloseOptions?.blockPointerEvents&&h()&&je(a)&&s){let b=a,x=s,w=Le(s),_=l?.nodesRef.current.find(C=>C.id===u)?.context?.elements.floating;_&&(_.style.pointerEvents="");let v=f.pointerEventsScopeElement!==x?f.pointerEventsScopeElement:null,S=_!==x?_:null,R=f.handleCloseOptions?.getScope?.()??v??S??oi(b,"[data-rootownerid]")??w.body;return mb(f,{scopeElement:R,referenceElement:b,floatingElement:x}),()=>{y()}}},[n,i,a,s,f,h,l,u,y]),ZS.useEffect(()=>{if(!n)return;function b(){return!!(l&&u&&Er(l.nodesRef.current,u).length>0)}function x(C){let I=ii(o,"close",f.pointerType),P=()=>{e.setOpen(!1,Re(xe.triggerHover,C)),l?.events.emit("floating.closed",C)};I?f.openChangeTimeout.start(I,P):(f.openChangeTimeout.clear(),P())}function w(C){let I=mt(C);if(!mS(I)){f.interactedInside=!1;return}f.interactedInside=oi(I,"[aria-haspopup]")!=null}function _(){f.openChangeTimeout.clear(),m.clear(),l?.events.off("floating.closed",S),y()}function v(C){if(b()&&l){l.events.on("floating.closed",S);return}if(Ha(C.relatedTarget,e.context.triggerElements))return;let I=d.current.floatingContext?.nodeId??r,P=C.relatedTarget;if(!(l&&I&&je(P)&&Er(l.nodesRef.current,I,!1).some(k=>_e(k.context?.elements.floating,P)))){if(f.handler){f.handler(C);return}y(),h()&&!g()&&x(C)}}function S(C){!l||!u||b()||m.start(0,()=>{l.events.off("floating.closed",S),e.setOpen(!1,Re(xe.triggerHover,C)),l.events.emit("floating.closed",C)})}let R=s;return Yn(R&&Ve(R,"mouseenter",_),R&&Ve(R,"mouseleave",v),R&&Ve(R,"pointerdown",w,!0),()=>{l?.events.off("floating.closed",S)})},[n,s,e,d,o,r,h,g,y,f,l,u,m])}var ZS,TN=p(()=>{"use strict";"use client";ZS=c(H(),1);Bi();Kl();Fe();yn();dt();Gn();Nt();Dt();Vt();Fs();po();yd();gb();Du()});function QS(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:d=Ine,externalTree:l,isActiveTrigger:u=!0,getHandleCloseContext:f,isClosing:m,shouldOpen:g,guardStaleOpen:h=!1}=t,{dataRef:y,events:b}=e.context,x=Tr(l),w=Td(e),_=$a.useRef(!1),v=vt(r),S=vt(o),R=vt(s),C=vt(n),I=vt(g),P=vt(m),L=oe(()=>Mh(y.current.openEvent?.type,w.interactedInside)),k=oe(()=>I.current?.()!==!1),M=oe((T,A,F)=>{let D=e.context.triggerElements;if(D.hasElement(A))return!T||!_e(T,A);if(!je(F))return!1;let B=F;return D.hasMatchingElement(V=>_e(V,B))&&(!T||!_e(T,B))}),N=oe(()=>{if(!w.handler)return;Le(e.select("domReferenceElement")).removeEventListener("mousemove",w.handler),w.handler=void 0}),O=oe(()=>{Ed(w)});return u&&(w.handleCloseOptions=r?.__options),$a.useEffect(()=>N,[N]),$a.useEffect(()=>{if(!n)return;function T(A){A.open?_.current=!1:(_.current=A.reason===xe.triggerHover,N(),w.openChangeTimeout.clear(),w.restTimeout.clear(),w.blockMouseMove=!0,w.restTimeoutPending=!1)}return b.on("openchange",T),()=>{b.off("openchange",T)}},[n,b,w,N]),$a.useEffect(()=>{if(!n)return;function T($,U=!0){let q=ii(S.current,"close",w.pointerType);q?w.openChangeTimeout.start(q,()=>{e.setOpen(!1,Re(xe.triggerHover,$)),x?.events.emit("floating.closed",$)}):U&&(w.openChangeTimeout.clear(),e.setOpen(!1,Re(xe.triggerHover,$)),x?.events.emit("floating.closed",$))}let A=d.current??(u?e.select("domReferenceElement"):null);if(!je(A))return;function F($){if(w.openChangeTimeout.clear(),w.blockMouseMove=!1,i&&!qo(w.pointerType))return;let U=gS(R.current),q=ii(S.current,"open",w.pointerType),z=mt($),W=$.currentTarget??null,X=e.select("domReferenceElement"),Q=W;if(je(z)&&!e.context.triggerElements.hasElement(z)){for(let de of e.context.triggerElements.elements())if(_e(de,z)){Q=de;break}}je(W)&&je(X)&&!e.context.triggerElements.hasElement(W)&&_e(W,X)&&(Q=X);let he=Q==null?!1:M(X,Q,z),te=e.select("open"),ye=P.current?.()??e.select("transitionStatus")==="ending",ke=!te&&ye&&_.current,le=!he&&je(Q)&&je(X)&&_e(X,Q)&&ke,Se=U>0&&!q,ie=he&&(te||ke)||le,ue=!te||he;if(ie){k()&&e.setOpen(!0,Re(xe.triggerHover,$,Q));return}Se||(q?w.openChangeTimeout.start(q,()=>{ue&&k()&&e.setOpen(!0,Re(xe.triggerHover,$,Q))}):ue&&k()&&e.setOpen(!0,Re(xe.triggerHover,$,Q)))}function D($){if(L()){O();return}N();let U=e.select("domReferenceElement"),q=Le(U);w.restTimeout.clear(),w.restTimeoutPending=!1;let z=y.current.floatingContext??f?.();if(Ha($.relatedTarget,e.context.triggerElements))return;if(v.current&&z){e.select("open")||w.openChangeTimeout.clear();let X=d.current;w.handler=v.current({...z,tree:x,x:$.clientX,y:$.clientY,onClose(){O(),N(),C.current&&!L()&&X===e.select("domReferenceElement")&&T($,!0)}}),q.addEventListener("mousemove",w.handler),w.handler($);return}(w.pointerType==="touch"?!_e(e.select("floatingElement"),$.relatedTarget):!0)&&T($)}function B($){_e(A,$.relatedTarget)||(w.openChangeTimeout.clear(),w.restTimeout.clear(),w.restTimeoutPending=!1)}let V=h?Ve(A,"mouseout",B):void 0;return a?Yn(Ve(A,"mousemove",F,{once:!0}),Ve(A,"mouseenter",F),Ve(A,"mouseleave",D),V):Yn(Ve(A,"mouseenter",F),Ve(A,"mouseleave",D),V)},[N,O,y,S,e,n,v,w,u,M,L,i,a,R,d,x,C,f,P,k,h]),$a.useMemo(()=>{if(!n)return;function T(A){w.pointerType=A.pointerType}return{onPointerDown:T,onPointerEnter:T,onMouseMove(A){let{nativeEvent:F}=A,D=A.currentTarget,B=e.select("domReferenceElement"),V=e.select("open"),$=M(B,D,A.target);if(i&&!qo(w.pointerType))return;if(V&&$&&w.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let W=w.handleCloseOptions?.getScope?.()??D.ownerDocument.body;mb(w,{scopeElement:W,referenceElement:D,floatingElement:z})}}let U=gS(R.current);if(V&&!$||U===0||!$&&w.restTimeoutPending&&A.movementX**2+A.movementY**2<2)return;w.restTimeout.clear();function q(){if(w.restTimeoutPending=!1,L())return;let z=e.select("open");!w.blockMouseMove&&(!z||$)&&k()&&e.setOpen(!0,Re(xe.triggerHover,F,D))}w.pointerType==="touch"?PN.flushSync(()=>{q()}):$&&V?q():(w.restTimeoutPending=!0,w.restTimeout.start(U,q))}}},[n,w,L,M,i,e,R,k])}var $a,PN,Ine,IN=p(()=>{"use strict";"use client";$a=c(H(),1),PN=c(vr(),1);Bi();Kl();yn();dt();Ba();Nt();Dt();Vt();Fs();po();Cr();gb();Du();Ine={current:null}});function MN(e){return St.engine.webkit&&e.movementX===0&&e.movementY===0}function bb(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function hb(e,t){return bb(t,e===lS||e===Ch,e===Nu||e===Au)}function e_(e,t,n){return bb(t,e===Ch,n?e===Nu:e===Au)||e==="Enter"||e===" "||e===""}function Mne(e,t,n){return bb(t,n?e===Nu:e===Au,e===Ch)}function Nne(e,t,n,o){let r=n?e===Au:e===Nu,i=e===lS;return t==="both"||t==="horizontal"&&o?e==="Escape":bb(t,r,i)}function t_(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:a=!1,loopFocus:d=!1,nested:l=!1,rtl:u=!1,virtual:f=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:h=!0,disabledIndices:y=void 0,orientation:b="vertical",triggerOrientation:x=b,parentOrientation:w,id:_,resetOnPointerLeave:v=!0,externalTree:S,nestedReturnFocusRef:R,grid:C}=t,I=C!=null,P=e.useState("open"),L=e.useState("floatingElement"),k=e.useState("domReferenceElement"),M=e.context.dataRef,N=Yl(L),O=Lu(k),T=vt(N),A=Ua(),F=Tr(S),D=Hn.useRef(m),B=Hn.useRef(s??-1),V=Hn.useRef(null),$=Hn.useRef(!0),U=oe(G=>{r(B.current===-1?null:B.current,G)}),q=Hn.useRef(!!L),z=Hn.useRef(P),W=Hn.useRef(!1),X=Hn.useRef(!1),Q=Hn.useRef(null),he=vt(y),te=vt(P),ye=vt(s),ke=vt(v),le=lo(),Se=lo(),ie=oe(()=>{le.cancel();function G(ge){f||(Q.current=wd(ge,{sync:W.current,preventScroll:!0}))}let re=n.current[B.current],se=X.current;re&&G(re),(W.current?ge=>ge():ge=>le.request(ge))(()=>{let ge=n.current[B.current]||re;if(!ge)return;re||G(ge),we&&(se||!$.current)&&ge.scrollIntoView?.({block:"nearest",inline:"nearest"})})});K(()=>{M.current.orientation=b},[M,b]),K(()=>{P||(V.current=null),(!P||m!=="auto")&&(D.current=m)},[P,m]),K(()=>{i&&(P&&L?(B.current=s??-1,D.current&&s!=null&&(X.current=!0,U())):q.current&&(B.current=-1,U()))},[i,P,L,s,U]),K(()=>{if(i){if(!P){W.current=!1;return}if(L)if(o==null){if(W.current=!1,ye.current!=null)return;if(q.current&&(B.current=-1,ie()),(!z.current||!q.current)&&D.current&&(V.current!=null||D.current===!0&&V.current==null)){let G=0,re=()=>{n.current[0]==null?(G<2&&(G?ne=>Se.request(ne):queueMicrotask)(re),G+=1):(B.current=V.current==null||e_(V.current,x,u)||l?Xl(n):bd(n),V.current=null,U())};re()}}else Bs(n.current,o)||(B.current=o,ie(),X.current=!1)}},[i,P,L,o,ye,l,n,x,u,U,ie,Se]),K(()=>{if(!i||L||!F||f||!q.current)return;let G=F.nodesRef.current,re=G.find(ge=>ge.id===A)?.context?.elements.floating,se=wn(Le(k??re??null)),ne=G.some(ge=>ge.context&&_e(ge.context.elements.floating,se));re&&!ne&&$.current&&re.focus({preventScroll:!0})},[i,L,k,F,A,f]),K(()=>{z.current=P,q.current=!!L});let ue=o!=null,de=oe(G=>{if(!te.current)return;let re=n.current.indexOf(G.currentTarget);re!==-1&&(B.current!==re||o!==re)&&(B.current=re,U(G))}),Y=oe(()=>w??F?.nodesRef.current.find(G=>G.id===A)?.context?.dataRef?.current.orientation),fe=oe(()=>Xl(n,he.current)),Z=oe(G=>{if($.current=!1,W.current=!0,G.which===229||!te.current&&G.currentTarget===T.current)return;if(l&&Nne(G.key,b,u,I)){hb(G.key,Y())||Po(G),e.setOpen(!1,Re(xe.listNavigation,G.nativeEvent));let ge=R?.current??k;Ke(ge)&&ge.focus();return}o!=null&&o!==B.current&&!Bs(n.current,o)&&(B.current=o);let re=B.current,se=Xl(n,y),ne=bd(n,y);if(O||(G.key==="Home"&&(Po(G),B.current=se,U(G)),G.key==="End"&&(Po(G),B.current=ne,U(G))),C!=null){let ge=C(G,B.current,n,b,d,u,y,se,ne);if(ge!=null&&ge!==B.current&&(B.current=ge,U(G)),b==="both")return}if(hb(G.key,b)){Po(G);let ge=wn(G.currentTarget.ownerDocument);if(P&&!f&&_e(G.currentTarget,ge)&&!n.current.some(tt=>tt!=null&&_e(tt,ge))){B.current=e_(G.key,b,u)?se:ne,U(G),o===B.current&&ie();return}let{index:Ze,wrapped:ut}=fM(n.current,re,{decrement:!e_(G.key,b,u),loopFocus:d,allowEscape:a,disabledIndices:y,minIndex:se,maxIndex:ne});ut&&(W.current=!1),B.current=Ze,U(G)}}),we=Hn.useMemo(()=>({onFocus(re){W.current=!0,de(re)},onClick({currentTarget:re}){f||re.focus({preventScroll:!0})},onMouseMove(re){MN(re)||(W.current=!0,X.current=!1,g&&de(re))},onPointerLeave(re){if(!te.current||!$.current||re.pointerType==="touch")return;W.current=!0;let se=re.relatedTarget;if(!(!g||n.current.includes(se))&&ke.current&&(Q.current?.(),Q.current=null,B.current=-1,U(re),!f)){let ne=T.current,ge=wn(Le(ne));ne&&_e(ne,ge)&&ne.focus({preventScroll:!0})}}}),[de,te,T,g,n,U,ke,f]),J=Hn.useMemo(()=>f&&P&&ue&&{"aria-activedescendant":`${_}-${o}`},[f,P,ue,_,o]),pe=Hn.useMemo(()=>({...O?{}:J,onKeyDown(G){if(G.key==="Tab"&&G.shiftKey&&P&&!f){let re=mt(G.nativeEvent);if(re&&!_e(T.current,re))return;Po(G);let se=Re(xe.focusOut,G.nativeEvent);e.setOpen(!1,se);let ne=R?.current??k;!se.isCanceled&&Ke(ne)&&ne.focus();return}Z(G)},onPointerMove(G){MN(G)||($.current=!0)}}),[J,Z,T,O,e,P,f,k,R]),Ae=Hn.useMemo(()=>{function G(ne){e.setOpen(!0,Re(xe.listNavigation,ne.nativeEvent,ne.currentTarget))}function re(ne){m==="auto"&&Hi(ne.nativeEvent)&&(D.current=!f)}function se(ne){D.current=m,m==="auto"&&ud(ne.nativeEvent)&&(D.current=!0)}return{onKeyDown(ne){let ge=e.select("open");$.current=!1;let Ze=ne.key.startsWith("Arrow"),ut=Mne(ne.key,Y(),u),tt=hb(ne.key,ge?b:x),bt=(l?ut:tt)||ne.key==="Enter"||ne.key.trim()==="";if(f&&ge&&(!l||Ls(ne.currentTarget)))return Z(ne);if(!(!ge&&!h&&Ze)){if(bt){let cn=hb(ne.key,Y());V.current=l&&cn?null:ne.key}if(l){ut&&(Po(ne),ge?(B.current=fe(),U(ne),f&&T.current?.focus()):G(ne));return}tt&&(ye.current!=null&&(B.current=ye.current),Po(ne),!ge&&h?G(ne):Z(ne),ge&&U(ne))}},onFocus(ne){ne.target===ne.currentTarget&&e.select("open")&&!f&&(B.current=-1,U(ne))},onPointerDown:se,onPointerEnter:se,onMouseDown:re,onClick:re}},[Z,m,fe,l,U,e,h,b,x,Y,u,ye,f,T]),Ue=Hn.useMemo(()=>({...J,...Ae}),[J,Ae]);return Hn.useMemo(()=>i?{reference:Ue,floating:pe,item:we,trigger:Ae}:{},[i,Ue,pe,Ae,we])}var Hn,NN=p(()=>{"use strict";"use client";Hn=c(H(),1);Ni();Fe();yn();dt();Ba();Rr();Nt();Dt();Vt();Fs();xd();Eh();po();kS();Cr()});function n_(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:a,enabled:d=!0,resetMs:l=750,selectedIndex:u=null}=t,f=oe(a),m=e.useState("open"),g=Rt(),h=rc.useRef(""),y=rc.useRef(u??r??-1),b=rc.useRef(null),x=oe(v=>{function S(O){return o?.current[O]}function R(O){let T=S(O);return T&&!Zl(T)||T?.matches(":disabled")?!1:s==null||!Hs(_r,O,s)}function C(O,T,A=0){if(O.length===0)return-1;let F=(A%O.length+O.length)%O.length,D=T.toLowerCase();for(let B=0;B<O.length;B+=1){let V=(F+B)%O.length;if(!(!O[V]?.toLowerCase().startsWith(D)||!R(V)))return V}return-1}let I=n.current;if(h.current.length>0&&v.key===" "&&(Po(v),f?.(!0)),h.current.length>0&&h.current[0]!==" "&&C(I,h.current)===-1&&v.key!==" "&&f?.(!1),I==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;m&&v.key!==" "&&(Po(v),f?.(!0));let P=h.current==="";P&&(y.current=u??r??-1),I.every((O,T)=>O&&R(T)?O[0]?.toLowerCase()!==O[1]?.toLowerCase():!0)&&h.current===v.key&&(h.current="",y.current=b.current),h.current+=v.key,g.start(l,()=>{h.current="",y.current=b.current,f?.(!1)});let M=((P?u??r??-1:y.current)??0)+1,N=C(I,h.current,M);N!==-1?(i?.(N,v),b.current=N):v.key!==" "&&(h.current="",f?.(!1))}),w=oe(v=>{let S=v.relatedTarget,R=e.select("domReferenceElement"),C=e.select("floatingElement");_e(R,S)||_e(C,S)||(g.clear(),h.current="",y.current=b.current,f?.(!1))});K(()=>{!m&&u!==null||(g.clear(),b.current=null,h.current!==""&&(h.current="",f?.(!1)))},[m,u,g,f]);let _=rc.useMemo(()=>({onKeyDown:x,onBlur:w}),[x,w]);return rc.useMemo(()=>d?{reference:_,floating:_}:{},[d,_])}var rc,AN=p(()=>{"use strict";"use client";rc=c(H(),1);Fe();dt();Gn();$t();xd();po();Cr()});function xb(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function yb(e,t,n,o,r,i,s,a,d,l){let u=!1;return xb(e,t,n,o,r,i)&&(u=!u),xb(e,t,r,i,s,a)&&(u=!u),xb(e,t,s,a,d,l)&&(u=!u),xb(e,t,d,l,n,o)&&(u=!u),u}function One(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function wb(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),d=Math.min(o,i),l=Math.max(o,i);return e>=s&&e<=a&&t>=d&&t<=l}function o_(e={}){let{blockPointerEvents:t=!1}=e,n=new co,o=({x:r,y:i,placement:s,elements:a,onClose:d,nodeId:l,tree:u})=>{let f=s?.split("-")[0],m=!1,g=null,h=null,y=typeof performance<"u"?performance.now():0;function b(w,_){let v=performance.now(),S=v-y;if(g===null||h===null||S===0)return g=w,h=_,y=v,!1;let R=w-g,C=_-h,I=R*R+C*C,P=S*S*Ane;return g=w,h=_,y=v,I<P}function x(){n.clear(),d()}return function(_){n.clear();let v=a.domReference,S=a.floating;if(!v||!S||f==null||r==null||i==null)return;let{clientX:R,clientY:C}=_,I=mt(_),P=_.type==="mouseleave",L=_e(S,I),k=_e(v,I);if(L&&(m=!0,!P))return;if(k&&(m=!1,!P)){m=!0;return}if(P&&je(_.relatedTarget)&&_e(S,_.relatedTarget))return;function M(){return!!(u&&Er(u.nodesRef.current,l).length>0)}function N(){M()||x()}if(M())return;let O=v.getBoundingClientRect(),T=S.getBoundingClientRect(),A=r>T.right-T.width/2,F=i>T.bottom-T.height/2,D=T.width>O.width,B=T.height>O.height,V=(D?O:T).left,$=(D?O:T).right,U=(B?O:T).top,q=(B?O:T).bottom;if(f==="top"&&i>=O.bottom-1||f==="bottom"&&i<=O.top+1||f==="left"&&r>=O.right-1||f==="right"&&r<=O.left+1){N();return}let z=!1;switch(f){case"top":z=wb(R,C,V,O.top+1,$,T.bottom-1);break;case"bottom":z=wb(R,C,V,T.top+1,$,O.bottom-1);break;case"left":z=wb(R,C,T.right-1,q,O.left+1,U);break;case"right":z=wb(R,C,O.right-1,q,T.left+1,U);break;default:}if(z)return;if(m&&!One(R,C,O)){N();return}if(!P&&b(R,C)){N();return}let W=!1;switch(f){case"top":{let X=D?Et/2:Et*4,Q=D||A?r+X:r-X,he=D?r-X:A?r+X:r-X,te=i+Et+1,ye=A||D?T.bottom-Et:T.top,ke=A?D?T.bottom-Et:T.top:T.bottom-Et;W=yb(R,C,Q,te,he,te,T.left,ye,T.right,ke);break}case"bottom":{let X=D?Et/2:Et*4,Q=D||A?r+X:r-X,he=D?r-X:A?r+X:r-X,te=i-Et,ye=A||D?T.top+Et:T.bottom,ke=A?D?T.top+Et:T.bottom:T.top+Et;W=yb(R,C,Q,te,he,te,T.left,ye,T.right,ke);break}case"left":{let X=B?Et/2:Et*4,Q=B||F?i+X:i-X,he=B?i-X:F?i+X:i-X,te=r+Et+1,ye=F||B?T.right-Et:T.left,ke=F?B?T.right-Et:T.left:T.right-Et;W=yb(R,C,ye,T.top,ke,T.bottom,te,Q,te,he);break}case"right":{let X=B?Et/2:Et*4,Q=B||F?i+X:i-X,he=B?i-X:F?i+X:i-X,te=r-Et,ye=F||B?T.left+Et:T.right,ke=F?B?T.left+Et:T.right:T.left+Et;W=yb(R,C,te,Q,te,he,ye,T.top,ke,T.bottom);break}default:}W?m||n.start(40,N):N()}};return o.__options={...e,blockPointerEvents:t},o}var ON,Ane,Et,LN=p(()=>{"use strict";Nt();Gn();po();yd();ON=.1,Ane=ON*ON,Et=.5});function DN(e,t,n){let{reference:o,floating:r}=e,i=Io(t),s=Fu(t),a=Hu(s),d=Vn(t),l=i==="y",u=o.x+o.width/2-r.width/2,f=o.y+o.height/2-r.height/2,m=o[a]/2-r[a]/2,g;switch(d){case"top":g={x:u,y:o.y-r.height};break;case"bottom":g={x:u,y:o.y+o.height};break;case"right":g={x:o.x+o.width,y:f};break;case"left":g={x:o.x-r.width,y:f};break;default:g={x:o.x,y:o.y}}let h=Yo(t);return h&&(g[s]+=m*(h==="end"?1:-1)*(n&&l?-1:1)),g}async function VN(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:d}=e,{boundary:l="clippingAncestors",rootBoundary:u="viewport",elementContext:f="floating",altBoundary:m=!1,padding:g=0}=ji(t,e),h=Bh(g),b=a[m?f==="floating"?"reference":"floating":f],x=Ds(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:l,rootBoundary:u,strategy:d})),w=f==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},S=Ds(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:w,offsetParent:_,strategy:d}):w);return{top:(x.top-S.top+h.top)/v.y,bottom:(S.bottom-x.bottom+h.bottom)/v.y,left:(x.left-S.left+h.left)/v.x,right:(S.right-x.right+h.right)/v.x}}async function Dne(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=Vn(n),a=Yo(n),d=Io(n)==="y",l=FN.has(s)?-1:1,u=i&&d?-1:1,f=ji(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:h}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return a&&typeof h=="number"&&(g=a==="end"?h*-1:h),d?{x:g*u,y:m*l}:{x:m*l,y:g*u}}var Lne,BN,HN,FN,jN,zN,UN,WN,$N=p(()=>{"use strict";Vs();Vs();Lne=50,BN=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:VN},d=await(s.isRTL==null?void 0:s.isRTL(t)),l=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:u,y:f}=DN(l,o,d),m=o,g=0,h={};for(let y=0;y<i.length;y++){let b=i[y];if(!b)continue;let{name:x,fn:w}=b,{x:_,y:v,data:S,reset:R}=await w({x:u,y:f,initialPlacement:o,placement:m,strategy:r,middlewareData:h,rects:l,platform:a,elements:{reference:e,floating:t}});u=_??u,f=v??f,h[x]={...h[x],...S},R&&g<Lne&&(g++,typeof R=="object"&&(R.placement&&(m=R.placement),R.rects&&(l=R.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):R.rects),{x:u,y:f}=DN(l,m,d)),y=-1)}return{x:u,y:f,placement:m,strategy:r,middlewareData:h}},HN=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:d,elements:l}=t,{mainAxis:u=!0,crossAxis:f=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:y=!0,...b}=ji(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let x=Vn(r),w=Io(a),_=Vn(a)===a,v=await(d.isRTL==null?void 0:d.isRTL(l.floating)),S=m||(_||!y?[Vu(a)]:pM(a)),R=h!=="none";!m&&R&&S.push(...uM(a,y,h,v));let C=[a,...S],I=await d.detectOverflow(t,b),P=[],L=((o=i.flip)==null?void 0:o.overflows)||[];if(u&&P.push(I[x]),f){let O=dM(r,s,v);P.push(I[O[0]],I[O[1]])}if(L=[...L,{placement:r,overflows:P}],!P.every(O=>O<=0)){var k,M;let O=(((k=i.flip)==null?void 0:k.index)||0)+1,T=C[O];if(T&&(!(f==="alignment"?w!==Io(T):!1)||L.every(D=>Io(D.placement)===w?D.overflows[0]>0:!0)))return{data:{index:O,overflows:L},reset:{placement:T}};let A=(M=L.filter(F=>F.overflows[0]<=0).sort((F,D)=>F.overflows[1]-D.overflows[1])[0])==null?void 0:M.placement;if(!A)switch(g){case"bestFit":{var N;let F=(N=L.filter(D=>{if(R){let B=Io(D.placement);return B===w||B==="y"}return!0}).map(D=>[D.placement,D.overflows.filter(B=>B>0).reduce((B,V)=>B+V,0)]).sort((D,B)=>D[1]-B[1])[0])==null?void 0:N[0];F&&(A=F);break}case"initialPlacement":A=a;break}if(r!==A)return{reset:{placement:A}}}return{}}}},FN=new Set(["left","top"]);jN=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,d=await Dne(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},zN=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:d={fn:w=>{let{x:_,y:v}=w;return{x:_,y:v}}},...l}=ji(e,t),u={x:n,y:o},f=await i.detectOverflow(t,l),m=Io(r),g=Vh(m),h=u[g],y=u[m],b=(w,_)=>Dh(_+f[w==="y"?"top":"left"],_,_-f[w==="y"?"bottom":"right"]);s&&(h=b(g,h)),a&&(y=b(m,y));let x=d.fn({...t,[g]:h,[m]:y});return{...x,data:{x:x.x-n,y:x.y-o,enabled:{[g]:s,[m]:a}}}}}},UN=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:d}=t,{offset:l=0,mainAxis:u=!0,crossAxis:f=!0}=ji(e,t),m={x:r,y:i},g=Io(s),h=Vh(g),y=m[h],b=m[g],x=ji(l,t),w=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(n=x.mainAxis)!=null?n:0,crossAxis:(o=x.crossAxis)!=null?o:0};if(u){let S=h==="y"?"height":"width",R=a.reference[h]-a.floating[S]+w.mainAxis,C=a.reference[h]+a.reference[S]-w.mainAxis;y<R?y=R:y>C&&(y=C)}if(f){var _,v;let S=h==="y"?"width":"height",R=FN.has(Vn(s)),C=a.reference[g]-a.floating[S]+(R&&((_=d.offset)==null?void 0:_[g])||0)+(R?0:w.crossAxis),I=a.reference[g]+a.reference[S]+(R?0:((v=d.offset)==null?void 0:v[g])||0)-(R?w.crossAxis:0);b<C?b=C:b>I&&(b=I)}return{[h]:y,[g]:b}}}},WN=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=ji(e,t),d=await r.detectOverflow(t,a),l=Vn(n),u=Yo(n),f=Io(n)==="y",{width:m,height:g}=o.floating,h,y;l==="top"||l==="bottom"?(h=l,y=u===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(y=l,h=u==="end"?"top":"bottom");let b=g-d.top-d.bottom,x=m-d.left-d.right,w=Fa(g-d[h],b),_=Fa(m-d[y],x),v=t.middlewareData.shift,S=!v,R=w,C=_;v!=null&&v.enabled.x&&(C=x),v!=null&&v.enabled.y&&(R=b),S&&!u&&(f?C=m-2*si(d.left,d.right):R=g-2*si(d.top,d.bottom)),await s({...t,availableWidth:C,availableHeight:R});let I=await r.getDimensions(i.floating);return m!==I.width||g!==I.height?{reset:{rects:!0}}:{}}}}});function YN(e){let t=xn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ke(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=ja(n)!==i||ja(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function i_(e){return je(e)?e:e.contextElement}function Pd(e){let t=i_(e);if(!Ke(t))return Fi(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=YN(t),s=(i?ja(n.width):n.width)/o,a=(i?ja(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}function KN(e){let t=nt(e);return!yh()||!t.visualViewport?Vne:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Bne(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===nt(e)}function ic(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=i_(e),s=Fi(1);t&&(o?je(o)&&(s=Pd(o)):s=Pd(e));let a=Bne(i,n,o)?KN(i):Fi(0),d=(r.left+a.x)/s.x,l=(r.top+a.y)/s.y,u=r.width/s.x,f=r.height/s.y;if(i&&o){let m=nt(i),g=je(o)?nt(o):o,h=m,y=wh(h);for(;y&&g!==h;){let b=Pd(y),x=y.getBoundingClientRect(),w=xn(y),_=x.left+(y.clientLeft+parseFloat(w.paddingLeft))*b.x,v=x.top+(y.clientTop+parseFloat(w.paddingTop))*b.y;d*=b.x,l*=b.y,u*=b.x,f*=b.y,d+=_,l+=v,h=nt(y),y=wh(h)}}return Ds({width:u,height:f,x:d,y:l})}function vb(e,t){let n=Pu(e).scrollLeft;return t?t.left+n:ic(Di(e)).left+n}function XN(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-vb(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function Hne(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=Di(o),a=t?Tu(t.floating):!1;if(o===s||a&&i)return n;let d={scrollLeft:0,scrollTop:0},l=Fi(1),u=Fi(0),f=Ke(o);if((f||!i)&&((an(o)!=="body"||$l(s))&&(d=Pu(o)),f)){let g=ic(o);l=Pd(o),u.x=g.x+o.clientLeft,u.y=g.y+o.clientTop}let m=s&&!f&&!i?XN(s,d):Fi(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-d.scrollLeft*l.x+u.x+m.x,y:n.y*l.y-d.scrollTop*l.y+u.y+m.y}}function Fne(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function jne(e){let t=Pu(e),n=e.ownerDocument.body,o=si(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=si(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+vb(e),s=-t.scrollTop;return xn(n).direction==="rtl"&&(i+=si(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function Une(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=nt(e),i=Di(e),s=r.visualViewport,a=i.clientWidth,d=i.clientHeight,l=0,u=0;if(s){let m=!yh()||t==="fixed";o?m||(l=-s.offsetLeft,u=-s.offsetTop):(a=s.width,d=s.height,m&&(l=s.offsetLeft,u=s.offsetTop))}if(vb(i)<=0){let m=i.ownerDocument,g=m.body,h=getComputedStyle(g),y=m.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-g.clientWidth-y),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;x<=zne&&(a-=x)}return{width:a,height:d,x:l,y:u}}function Wne(e,t){let n=ic(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=Pd(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,d=r*i.x,l=o*i.y;return{width:s,height:a,x:d,y:l}}function GN(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=Une(e,n,t);else if(t==="document")o=jne(Di(e));else if(je(t))o=Wne(t,n);else{let r=KN(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Ds(o)}function $ne(e,t){let n=t.get(e);if(n)return n;let o=Va(e,[],!1).filter(a=>je(a)&&an(a)!=="body"),r=null,i=xn(e).position==="fixed",s=i?Li(e):e;for(;je(s)&&!Vi(s);){let a=xn(s),d=xh(s),l=r?r.position:i?"fixed":"";!d&&(l==="fixed"||l==="absolute"&&a.position==="static")?o=o.filter(f=>f!==s):r=a,s=Li(s)}return t.set(e,o),o}function Gne(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Tu(t)?[]:$ne(t,this._c):[].concat(n),o],a=GN(t,s[0],r),d=a.top,l=a.right,u=a.bottom,f=a.left;for(let m=1;m<s.length;m++){let g=GN(t,s[m],r);d=si(g.top,d),l=Fa(g.right,l),u=Fa(g.bottom,u),f=si(g.left,f)}return{width:l-f,height:u-d,x:f,y:d}}function qne(e){let{width:t,height:n}=YN(e);return{width:t,height:n}}function Yne(e,t,n){let o=Ke(t),r=Di(t),i=n==="fixed",s=ic(e,!0,i,t),a={scrollLeft:0,scrollTop:0},d=Fi(0);if((o||!i)&&((an(t)!=="body"||$l(r))&&(a=Pu(t)),o)){let m=ic(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!o&&r&&(d.x=vb(r));let l=r&&!o&&!i?XN(r,a):Fi(0),u=s.left+a.scrollLeft-d.x-l.x,f=s.top+a.scrollTop-d.y-l.y;return{x:u,y:f,width:s.width,height:s.height}}function r_(e){return xn(e).position==="static"}function qN(e,t){if(!Ke(e)||xn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Di(e)===n&&(n=n.ownerDocument.body),n}function ZN(e,t){let n=nt(e);if(Tu(e))return n;if(!Ke(e)){let r=Li(e);for(;r&&!Vi(r);){if(je(r)&&!r_(r))return r;r=Li(r)}return n}let o=qN(e,t);for(;o&&v4(o)&&r_(o);)o=qN(o,t);return o&&Vi(o)&&r_(o)&&!xh(o)?n:o||S4(e)||n}function Xne(e){return xn(e).direction==="rtl"}function JN(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Zne(e,t,n){let o=null,r,i=Di(e);function s(){var u;clearTimeout(r),(u=o)==null||u.disconnect(),o=null}function a(u,f){u===void 0&&(u=!1),f===void 0&&(f=1),s();let m=e.getBoundingClientRect(),{left:g,top:h,width:y,height:b}=m;if(u||t(),!y||!b)return;let x=Bu(h),w=Bu(i.clientWidth-(g+y)),_=Bu(i.clientHeight-(h+b)),v=Bu(g),R={rootMargin:-x+"px "+-w+"px "+-_+"px "+-v+"px",threshold:si(0,Fa(1,f))||1},C=!0;function I(P){let L=P[0].intersectionRatio;if(!JN(m,e.getBoundingClientRect()))return a();if(L!==f){if(!C)return a();L?a(!1,L):r=setTimeout(()=>{a(!1,1e-7)},1e3)}C=!1}try{o=new IntersectionObserver(I,{...R,root:i.ownerDocument})}catch{o=new IntersectionObserver(I,R)}o.observe(e)}let d=nt(e),l=()=>a(n);return d.addEventListener("resize",l),a(!0),()=>{d.removeEventListener("resize",l),s()}}function tf(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,l=i_(e),u=r||i?[...l?Va(l):[],...t?Va(t):[]]:[];u.forEach(x=>{r&&x.addEventListener("scroll",n),i&&x.addEventListener("resize",n)});let f=l&&a?Zne(l,n,i):null,m=-1,g=null;s&&(g=new ResizeObserver(x=>{let[w]=x;w&&w.target===l&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var _;(_=g)==null||_.observe(t)})),n()}),l&&!d&&g.observe(l),t&&g.observe(t));let h,y=d?ic(e):null;d&&b();function b(){let x=ic(e);y&&!JN(y,x)&&n(),y=x,h=requestAnimationFrame(b)}return n(),()=>{var x;u.forEach(w=>{r&&w.removeEventListener("scroll",n),i&&w.removeEventListener("resize",n)}),f?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(h)}}var Vne,zne,Kne,ef,QN,eA,tA,nA,oA,Sb,s_=p(()=>{"use strict";$N();Vs();Nt();Vne=Fi(0);zne=25;Kne=async function(e){let t=this.getOffsetParent||ZN,n=this.getDimensions,o=await n(e.floating);return{reference:Yne(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};ef={convertOffsetParentRelativeRectToViewportRelativeRect:Hne,getDocumentElement:Di,getClippingRect:Gne,getOffsetParent:ZN,getElementRects:Kne,getClientRects:Fne,getDimensions:qne,getScale:Pd,isElement:je,isRTL:Xne};QN=jN,eA=zN,tA=HN,nA=WN,oA=UN,Sb=(e,t,n)=>{let o=new Map,r=n??{},i={...ef,...r.platform,_c:o};return BN(e,t,{...r,platform:i})}});function kb(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!kb(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!kb(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function aA(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function rA(e,t){let n=aA(e);return Math.round(t*n)/n}function a_(e){let t=un.useRef(e);return _b(()=>{t.current=e}),t}function lA(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:d,open:l}=e,[u,f]=un.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=un.useState(o);kb(m,o)||g(o);let[h,y]=un.useState(null),[b,x]=un.useState(null),w=un.useCallback(D=>{D!==R.current&&(R.current=D,y(D))},[]),_=un.useCallback(D=>{D!==C.current&&(C.current=D,x(D))},[]),v=i||h,S=s||b,R=un.useRef(null),C=un.useRef(null),I=un.useRef(u),P=d!=null,L=a_(d),k=a_(r),M=a_(l),N=un.useCallback(()=>{if(!R.current||!C.current)return;let D={placement:t,strategy:n,middleware:m};k.current&&(D.platform=k.current),Sb(R.current,C.current,D).then(B=>{let V={...B,isPositioned:M.current!==!1};O.current&&!kb(I.current,V)&&(I.current=V,sA.flushSync(()=>{f(V)}))})},[m,t,n,k,M]);_b(()=>{l===!1&&I.current.isPositioned&&(I.current.isPositioned=!1,f(D=>({...D,isPositioned:!1})))},[l]);let O=un.useRef(!1);_b(()=>(O.current=!0,()=>{O.current=!1}),[]),_b(()=>{if(v&&(R.current=v),S&&(C.current=S),v&&S){if(L.current)return L.current(v,S,N);N()}},[v,S,N,L,P]);let T=un.useMemo(()=>({reference:R,floating:C,setReference:w,setFloating:_}),[w,_]),A=un.useMemo(()=>({reference:v,floating:S}),[v,S]),F=un.useMemo(()=>{let D={position:n,left:0,top:0};if(!A.floating)return D;let B=rA(A.floating,u.x),V=rA(A.floating,u.y);return a?{...D,transform:"translate("+B+"px, "+V+"px)",...aA(A.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:B,top:V}},[n,a,A.floating,u.x,u.y]);return un.useMemo(()=>({...u,update:N,refs:T,elements:A,floatingStyles:F}),[u,N,T,A,F])}var un,iA,sA,Qne,eoe,_b,l_,c_,d_,p_,u_,f_=p(()=>{"use strict";s_();s_();un=c(H(),1),iA=c(H(),1),sA=c(vr(),1),Qne=typeof document<"u",eoe=function(){},_b=Qne?iA.useLayoutEffect:eoe;l_=(e,t)=>{let n=QN(e);return{name:n.name,fn:n.fn,options:[e,t]}},c_=(e,t)=>{let n=eA(e);return{name:n.name,fn:n.fn,options:[e,t]}},d_=(e,t)=>({fn:oA(e).fn,options:[e,t]}),p_=(e,t)=>{let n=tA(e);return{name:n.name,fn:n.fn,options:[e,t]}},u_=(e,t)=>{let n=nA(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var Ko=p(()=>{"use strict";iM();HM();qh();FM();zM();UM();CN();EN();TN();IN();NN();AN();LN();f_()});function cA({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),d=e.useState("floatingRootContext"),[l,u]=m_.useState(0),[f,m]=m_.useState(0),g=l===0,h=nc(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(y){if(!e.context.outsidePressEnabledRef.current||"button"in y&&y.button!==0)return!1;if("touches"in y){if(y.type==="touchend"){if(y.changedTouches.length!==1||y.touches.length!==0)return!1}else if(y.touches.length!==1)return!1}let b=mt(y);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,w=e.context.backdropRef.current;return x||w?x===b||w===b||_e(b,a)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return Rh(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(y,b)=>{!e.select("open")&&!e.select("mounted")||(u(y),m(b))}),K(()=>{!o&&!r&&(u(0),m(0))},[o,r]),K(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(l+1,f+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,l,f,t]),tb(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:l,nestedOpenDrawerCount:f}),null}var m_,dA=p(()=>{"use strict";"use client";m_=c(H(),1);Fe();sS();Ko();js();Ir()});function En(e){let t=Rb.useContext(g_);if(!e&&t===void 0)throw new Error(ot(27));return t}var Rb,g_,$i=p(()=>{"use strict";"use client";hn();Rb=c(H(),1),g_=Rb.createContext(void 0)});var Id,h_=p(()=>{"use strict";Rd();Id=class extends Pr{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function uA(){let e=new Ui;return new Id(Object.freeze(fA(void 0,e)),Object.freeze(mA(e)),pA)}function fA(e,t,n,o=!1){return{...db(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function mA(e){return{popupRef:Cb.createRef(),backdropRef:Cb.createRef(),internalBackdropRef:Cb.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Cb,pA,Eb,b_=p(()=>{"use strict";Cb=c(H(),1);Rd();h_();Ir();pA={...pb,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Eb=class extends Pr{constructor(t,n,o){let r=new Ui,i=fA(t,r,n,o);super(i,mA(r),pA)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(OS(this.state,t,n.trigger)))}}});function hA(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:d=!0,actionsRef:l,handle:u,triggerId:f,defaultTriggerId:m=null}=t,g=e==="drawer",h=e==="alert-dialog",y=h?!0:d,b=h||a,x=h?"alertdialog":"dialog",w=En(!0),_=w!=null,v={modal:y,disablePointerDismissal:b,nested:_,role:x},S=Xh((k,M)=>new Eb({open:r,openProp:o,activeTriggerId:m,triggerIdProp:f,...v},k,M),!0);S.useControlledProp("openProp",o),S.useControlledProp("triggerIdProp",f),S.useSyncedValues(v),S.useContextCallback("onOpenChange",i),S.useContextCallback("onOpenChangeComplete",s);let R=S.useState("open"),C=S.useState("mounted"),I=S.useState("payload");ZM(S,R),Qh(S);let{forceUnmount:P}=eb(R,S);gA.useImperativeHandle(l,()=>({unmount:P,close:()=>S.setOpen(!1,Re(xe.imperativeAction))}),[P,S]);let L=R||C||u!=null;return(0,nf.jsxs)(g_.Provider,{value:S,children:[u&&(0,nf.jsx)(Zh,{handle:u,store:S}),L&&(0,nf.jsx)(cA,{store:S,parentContext:w?.context,isDrawer:g}),typeof n=="function"?n({payload:I}):n]})}var gA,nf,bA=p(()=>{"use strict";"use client";gA=c(H(),1);dA();$i();b_();Dt();Vt();Ir();nf=c(E(),1)});var xA,yA,wA=p(()=>{"use strict";"use client";xA=c(H(),1);$i();Ye();Ce();yA=xA.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,d=En(),l=d.useState("open"),u=d.useState("nested"),f=d.useState("mounted"),m=d.useState("transitionStatus");return ve("div",t,{state:{open:l,transitionStatus:m},ref:[d.context.backdropRef,n],stateAttributesMapping:md,props:[{role:"presentation",hidden:!f,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!u})})});var vA,SA,_A=p(()=>{"use strict";"use client";vA=c(H(),1);$i();Ye();Iu();Dt();Vt();SA=vA.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...d}=t,l=En(),u=l.useState("open"),{getButtonProps:f,buttonRef:m}=Go({disabled:s,native:a}),g={disabled:s};function h(y){u&&l.setOpen(!1,Re(xe.closePress,y.nativeEvent))}return ve("button",t,{state:g,ref:[n,m],props:[{onClick:h},d,f]})})});var kA,RA,CA=p(()=>{"use strict";"use client";kA=c(H(),1);$i();Ye();To();RA=kA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=En(),l=Mt(s);return d.useSyncedValueWithCleanup("descriptionElementId",l),ve("p",t,{ref:n,props:[{id:l},a]})})});function Pb(){let e=Tb.useContext(x_);if(e===void 0)throw new Error(ot(26));return e}var Tb,x_,Ib=p(()=>{"use strict";"use client";hn();Tb=c(H(),1),x_=Tb.createContext(void 0)});function toe(e){return Ke(e)&&e.tagName==="INPUT"}function w_(e){return!!(toe(e)&&e.selectionStart!=null||Ke(e)&&e.tagName==="TEXTAREA")}function v_(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let d=EA(e,t,"left"),l=Mb(e),u=Mb(t);n==="ltr"&&(d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-l.scrollPaddingRight?r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+l.scrollPaddingRight:d-u.scrollMarginLeft<e.scrollLeft+l.scrollPaddingLeft&&(r=d-u.scrollMarginLeft-l.scrollPaddingLeft)),n==="rtl"&&(d-u.scrollMarginLeft<e.scrollLeft+l.scrollPaddingLeft?r=d-u.scrollMarginLeft-l.scrollPaddingLeft:d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-l.scrollPaddingRight&&(r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+l.scrollPaddingRight))}if(a&&o!=="horizontal"){let d=EA(e,t,"top"),l=Mb(e),u=Mb(t);d-u.scrollMarginTop<e.scrollTop+l.scrollPaddingTop?i=d-u.scrollMarginTop-l.scrollPaddingTop:d+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-l.scrollPaddingBottom&&(i=d+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+l.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function EA(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function Mb(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Nb,Ab,Ob,Lb,Db,Vb,Md,y_,TA,of=p(()=>{"use strict";Nt();js();Nb="ArrowUp",Ab="ArrowDown",Ob="ArrowLeft",Lb="ArrowRight",Db="Home",Vb="End",Md=new Set([Nb,Ab,Ob,Lb,Db,Vb]),y_="Shift",TA=[y_,"Control","Alt","Meta"]});var PA,Bb=p(()=>{"use strict";PA="--nested-dialogs"});var dSe,pSe,uSe,fSe,IA,Hb=p(()=>{"use strict";Ce();dSe=j.open,pSe=j.closed,uSe=j.startingStyle,fSe=j.endingStyle,IA="data-nested-dialog-open"});var Fb,k_=p(()=>{"use strict";sn();Ce();Hb();Fb={...ri,...Eo,nestedDialogOpen(e){return e?{[IA]:""}:null}}});var MA,NA,AA,OA=p(()=>{"use strict";"use client";MA=c(H(),1);Ko();$i();Ye();Ib();La();of();Ir();Bb();k_();NA=c(E(),1),AA=MA.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...d}=t,l=En(),u=l.useState("descriptionElementId"),f=l.useState("disablePointerDismissal"),m=l.useState("floatingRootContext"),g=l.useState("popupProps"),h=l.useState("modal"),y=l.useState("mounted"),b=l.useState("nested"),x=l.useState("nestedOpenDialogCount"),w=l.useState("open"),_=l.useState("openMethod"),v=l.useState("titleElementId"),S=l.useState("transitionStatus"),R=l.useState("role"),C=m.useState("floatingId");Pb(),Co({open:w,ref:l.context.popupRef,onComplete(){w&&l.context.onOpenChangeComplete?.(!0)}});let I=a===void 0?KM(l.context.popupRef):a,P=x>0,L=l.useStateSetter("popupElement"),M=ve("div",t,{state:{open:w,nested:b,transitionStatus:S,nestedDialogOpen:P},props:[g,{id:C,"aria-labelledby":v,"aria-describedby":u,role:R,...Sd,hidden:!y,onKeyDown(N){Md.has(N.key)&&N.stopPropagation()},style:{[PA]:x}},d],ref:[n,l.context.popupRef,L],stateAttributesMapping:Fb});return(0,NA.jsx)(qu,{context:m,openInteractionType:_,disabled:!y,closeOnFocusOut:!f,initialFocus:I,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:M})})});function Nd(e){return id(19)?e:e?"true":void 0}var jb=p(()=>{"use strict";nh()});var LA,DA,zb,R_=p(()=>{"use strict";LA=c(H(),1),DA=c(E(),1),zb=LA.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,DA.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var VA,rf,BA,HA=p(()=>{"use strict";"use client";VA=c(H(),1);jb();Ko();$i();Ib();R_();rf=c(E(),1),BA=VA.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=En(),s=i.useState("mounted"),a=i.useState("modal"),d=i.useState("open");return s||o?(0,rf.jsx)(x_.Provider,{value:o,children:(0,rf.jsxs)($u,{ref:n,...r,children:[s&&a===!0&&(0,rf.jsx)(zb,{ref:i.context.internalBackdropRef,inert:Nd(!d)}),t.children]})}):null})});var FA,jA,zA=p(()=>{"use strict";"use client";FA=c(H(),1);$i();Ye();To();jA=FA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=En(),l=Mt(s);return d.useSyncedValueWithCleanup("titleElementId",l),ve("h2",t,{ref:n,props:[{id:l},a]})})});function UA(e){let t=sf.useRef(""),n=sf.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:sf.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var sf,WA=p(()=>{"use strict";"use client";sf=c(H(),1)});function Gi(e,t){let n=$A.useRef(e),o=oe(t);K(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var $A,Ad=p(()=>{"use strict";"use client";$A=c(H(),1);Fe();dt()});function C_(e,t){let n=oe((i,s)=>{(typeof e=="function"?e():e)||t(s||(St.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=UA(n);return af.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function GA(e){let[t,n]=af.useState(null),o=C_(e,n);return Gi(e,r=>{r&&!e&&n(null)}),af.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var af,E_=p(()=>{"use strict";"use client";af=c(H(),1);dt();WA();Rr();Ad()});var qA,YA,KA=p(()=>{"use strict";"use client";hn();qA=c(H(),1);kd();$i();Sh();Ye();Ce();Ql();Ir();To();Ko();E_();YA=rb(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:d,payload:l,handle:u,...f}=t,m=En(!0),h=ub(u)??m;if(!h)throw new Error(ot(79));let y=Mt(d),b=h.useState("floatingRootContext"),x=h.useState("isOpenedByTrigger",y),w=h.useState("triggerPopupId",y),_=qA.useRef(null),{registerTrigger:v,isMountedByThisTrigger:S}=Jh(y,_,h,{payload:l}),{getButtonProps:R,buttonRef:C}=Go({disabled:s,native:a}),I=Ku(b),P=C_(()=>h.select("open"),M=>{h.set("openMethod",M)}),L={disabled:s,open:x},k=h.useState("triggerProps",S);return ve("button",t,{state:L,ref:[C,n,v,_],props:[I.reference,k,P,{[$h]:"",id:y,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":w},f,R],stateAttributesMapping:fd})})});var XA,ZA,JA=p(()=>{"use strict";"use client";XA=c(H(),1);Ye();$i();Ib();k_();ZA=XA.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Pb(),l=En(),u=l.useState("open"),f=l.useState("nested"),m=l.useState("transitionStatus"),g=l.useState("nestedOpenDialogCount"),h=l.useState("mounted"),y=l.useStateSetter("viewportElement"),b=g>0;return ve("div",t,{enabled:d||h,state:{open:u,nested:f,transitionStatus:m,nestedDialogOpen:b},ref:[n,y],stateAttributesMapping:Fb,props:[{role:"presentation",hidden:!h,style:{pointerEvents:u?void 0:"none"},children:s},a]})})});function QA(){return new lf}var lf,e6=p(()=>{"use strict";b_();Dt();Vt();Yh();lf=class extends vd{constructor(){super(uA(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,Re(xe.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var t6=p(()=>{"use strict"});var b_e,x_e,y_e,w_e,T_=p(()=>{"use strict";Ce();b_e=j.open,x_e=j.closed,y_e=j.startingStyle,w_e=j.endingStyle});var Ub=p(()=>{"use strict"});var S_e,o6=p(()=>{"use strict";Ce();S_e=We.popupOpen});var k_e,R_e,C_e,E_e,I_=p(()=>{"use strict";Ce();k_e=j.open,R_e=j.closed,C_e=j.startingStyle,E_e=j.endingStyle});var i6=p(()=>{"use strict";t6();T_();Ub();Bb();Hb();o6();I_()});function a6(e){let t=s6.useRef(!0);t.current&&(t.current=!1,e())}var s6,l6=p(()=>{"use strict";"use client";s6=c(H(),1)});function c6(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var d6=p(()=>{"use strict"});function zs(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function p6(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!c6(e,t,(o,r)=>zs(o,r,n)):e!==t}function M_(e,t,n){return e?e.some(o=>o===void 0?!1:zs(t,o,n)):!1}function cf(e,t,n){return e?e.findIndex(o=>o===void 0?!1:zs(o,t,n)):-1}function roe(e,t){if(t!==N_)return o=>M_(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function A_(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(roe(t,n)):cf(e,t,n);return r===-1?null:r}function u6(e,t,n,o,r,i){return M_(o,t,r)?i!=null&&e>i&&M_(o,n[i],r)?i:e:e===i?A_(n,o,r,!0):i}function f6(e,t,n){return e.filter(o=>!zs(t,o,n))}var N_,df=p(()=>{"use strict";d6();N_=(e,t)=>Object.is(e,t)});function Wb(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var m6=p(()=>{"use strict"});function ioe(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function b6(e){return ioe(e?.[0])}function soe(e){return b6(e)?e.flatMap(t=>t.items):e}function x6(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(b6(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function O_(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Wb(e)}function Ga(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Wb(e.value):Wb(e)}function L_(e,t,n){function o(){return O_(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=soe(t);if(e==null||typeof e!="object"){let s=i.find(a=>a.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(a=>a&&a.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function y6(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,h6.jsx)(g6.Fragment,{children:L_(r,t,n)},i)),o),[])}var g6,h6,$b=p(()=>{"use strict";"use client";g6=c(H(),1);m6();h6=c(E(),1)});var w6,v6,D_=p(()=>{"use strict";w6="data-valid",v6="data-invalid"});var sc,aoe,_6,fn,Xo=p(()=>{"use strict";D_();sc={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},aoe={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},_6={disabled:!1,...aoe},fn={valid(e){return e===null?null:e?{[w6]:""}:{[v6]:""}}}});function At(e=!0){let t=Gb.useContext(V_);if(t.setValidityData===Je&&!e)throw new Error(ot(28));return t}var Gb,loe,V_,fo=p(()=>{"use strict";"use client";hn();Gb=c(H(),1);$t();cd();Xo();loe={invalid:void 0,name:void 0,validityData:{state:sc,errors:[],error:"",value:"",initialValue:null},setValidityData:Je,disabled:void 0,setTouched:Je,setDirty:Je,setFilled:Je,setFocused:Je,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:_6,registerFieldControl:Je,validation:{getValidationProps:(e,t=Qe)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Je,getInputControl:()=>null,commit:async()=>{},change:Je}},V_=Gb.createContext(loe)});function qa(e,t,n,o,r=!0,i){let{registerFieldControl:s}=At(),a=ft(()=>Symbol());K(()=>{let d=a.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,a,n]),K(()=>{let d=a.current;return()=>{s(d,void 0)}},[s,a])}var pf=p(()=>{"use strict";"use client";Fe();$n();fo()});function Xn(){return qb.useContext(coe)}var qb,coe,Us=p(()=>{"use strict";"use client";qb=c(H(),1);cd();coe=qb.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Je,validationMode:"onSubmit",submitCountRef:{current:0}})});function Xt(){return Yb.useContext(B_)}var Yb,B_,Mr=p(()=>{"use strict";"use client";Yb=c(H(),1);cd();B_=Yb.createContext({controlId:void 0,registerControlId:Je,resetControlId:Je,labelId:void 0,setLabelId:Je,messageIds:[],setMessageIds:Je,getDescriptionProps:e=>e})});function Ya(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Xt(),s=Mt(),a=ft(()=>Symbol()),d=H_.useRef(!1),l=H_.useRef(!1),u=oe(()=>{!d.current||r===Je||(d.current=!1,r(a.current,void 0))});return K(()=>{if(!n||r===Je){u();return}let f;if(t!==void 0)l.current=!0,f=t;else if(l.current)f=s;else{i();return}if(f===void 0){u();return}d.current=!0,r(a.current,f)},[t,n,r,i,s,a,u]),K(()=>u,[u]),(n?o:void 0)??t??s}var H_,uf=p(()=>{"use strict";"use client";H_=c(H(),1);Fe();dt();$n();cd();To();Mr()});function qi(){return Kb.useContext(F_)?.direction??"ltr"}var Kb,F_,Od=p(()=>{"use strict";"use client";Kb=c(H(),1),F_=Kb.createContext(void 0)});var ike,ske,j_=p(()=>{"use strict";Ce();ike=We.popupOpen,ske=We.pressed});function Ld(e,t,n){let{setFocused:o,focusOwnerRef:r}=At(),i=oe(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return K(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Xb=p(()=>{"use strict";"use client";Fe();dt();fo()});function R6(e,t){let n=doe(t);return e.clientX>=n.left-Zb&&e.clientX<=n.right+Zb&&e.clientY>=n.top-Zb&&e.clientY<=n.bottom+Zb}function doe(e){let t=e.getBoundingClientRect(),n=nt(e);if(St.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,a=parseFloat(o.height)||0,d=parseFloat(r.width)||0,l=parseFloat(r.height)||0,u=Math.max(t.width,s,d),f=Math.max(t.height,a,l),m=u-t.width,g=f-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var Zb,C6=p(()=>{"use strict";yn();Rr();Zb=5});function E6(e){return e==null?void 0:`${e}-label`}function T6(e,t){return e??t}var z_=p(()=>{"use strict";"use client"});function P6(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),d=o.useState("floatingId"),[l,u]=Nr.useState(null),f=Nr.useRef(null),m=Tr(n),g=Nr.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=lA({...e,elements:{...g,...l&&{reference:l}}}),y=Nr.useCallback(_=>{let v=je(_)?{getBoundingClientRect:()=>_.getBoundingClientRect(),getClientRects:()=>_.getClientRects(),contextElement:_}:_;u(v),h.refs.setReference(v)},[h.refs]),b=Nr.useMemo(()=>({...h.refs,setPositionReference:y,domReference:f}),[h.refs,y]),x=Nr.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),w=Nr.useMemo(()=>({...h,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:d,refs:b,elements:x,nodeId:t,rootStore:o}),[h,b,x,t,o,a,d]);return K(()=>{s&&(f.current=s)},[s]),K(()=>{o.context.dataRef.current.floatingContext=w;let _=m?.nodesRef.current.find(v=>v.id===t);_&&(_.context=w)}),Nr.useMemo(()=>({...h,context:w,refs:b,elements:x,rootStore:o}),[h,b,x,w,o])}var Nr,I6=p(()=>{"use strict";"use client";Nr=c(H(),1);Fe();f_();Nt();Fs()});var poe,M6,N6=p(()=>{"use strict";Vs();poe=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:d}=t,{element:l,padding:u=0}=ji(e,t)||{};if(l==null)return{};let f=Bh(u),m={x:n,y:o},g=Fu(r),h=Hu(g),y=await s.getDimensions(l),b=g==="y",x=b?"top":"left",w=b?"bottom":"right",_=b?"clientHeight":"clientWidth",v=i.reference[h]+i.reference[g]-m[g]-i.floating[h],S=m[g]-i.reference[g],R=a.floating[_]||i.floating[h],C=v/2-S/2,I=R/2-y[h]/2-1,P=Math.min(f[x],I),L=Math.min(f[w],I),k=P,M=R-y[h]-L,N=R/2-y[h]/2+C,O=Dh(k,N,M),T=!d.arrow&&Yo(r)!=null&&N!==O&&i.reference[h]/2-(N<k?P:L)-y[h]/2<0,A=T?N<k?N-k:N-M:0;return{[g]:m[g]+A,data:{[g]:O,centerOffset:N-O-A,...T&&{alignmentOffset:A}},reset:T}}}),M6=(e,t)=>{let{name:n,fn:o}=poe(e);return{name:n,fn:o,options:[e,t]}}});var A6,O6=p(()=>{"use strict";A6={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Dd,U_=p(()=>{"use strict";Dd={sideX:"left",sideY:"top"}});var Jb,Qb,L6,D6,V6,B6,H6,W_=p(()=>{"use strict";Jb="--available-width",Qb="--available-height",L6="--anchor-width",D6="--anchor-height",V6="--transform-origin",B6="--positioner-width",H6="--positioner-height"});function $6(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function U6(e,t,n){let{rects:o,placement:r}=e;return{side:$6(t,Vn(r),n),align:Yo(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function ex(e){return uoe(e,P6)}function uoe(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:d,collisionPadding:l=5,sticky:u=!1,arrowPadding:f=5,disableAnchorTracking:m=!1,inline:g,keepMounted:h=!1,floatingRootContext:y,mounted:b,collisionAvoidance:x,shift:w,nodeId:_,adaptiveOrigin:v,lazyFlip:S=!1,externalTree:R}=e,C=x.side||"flip",I=x.align||"flip",P=x.fallbackAxisSide||"end",L=w?.crossAxis??!1,k=w?.rootBoundary,M=typeof n=="function"?n:void 0,N=oe(M),O=M?N:n,T=vt(n),A=vt(b),D=qi()==="rtl",[B,V]=Zo.useState(null);!b&&B!==null&&V(null);let $=S==="placement",U=B?Vn(B):null,q=B&&$?Yo(B)||"center":null,z=U||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":D?"left":"right","inline-start":D?"right":"left"}[r],W=q||s,X=W==="center"?z:`${z}-${W}`,Q=l;typeof Q=="number"?Q={top:Q,right:Q,bottom:Q,left:Q}:Q&&(Q={top:Q.top||0,right:Q.right||0,bottom:Q.bottom||0,left:Q.left||0});let he=1,te=r==="bottom"?he:0,ye=r==="top"?he:0,ke=r==="right"?he:0,le=r==="left"?he:0,Se={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:Q},ie=Zo.useRef(null),ue=vt(i),de=vt(a),Y=typeof i!="function"?i:0,fe=typeof a!="function"?a:0,Z=[];g&&Z.push(g),Z.push(l_(st=>{let rn=U6(st,r,D),pn=typeof ue.current=="function"?ue.current(rn):ue.current,Ut=typeof de.current=="function"?de.current(rn):de.current;return{mainAxis:pn,crossAxis:Ut,alignmentAxis:Ut}},[Y,fe,D,r]));let we=I==="none"&&C!=="shift",J=!we&&(u||L||C==="shift"),pe=C==="none"?null:p_({...Se,padding:{top:Q.top+he+te,right:Q.right+he+le,bottom:Q.bottom+he+ye,left:Q.left+he+ke},mainAxis:!L&&C==="flip",crossAxis:I==="flip"?"alignment":!1,fallbackAxisSideDirection:P}),Ae=we?null:c_({...Se,rootBoundary:k,mainAxis:I!=="none",crossAxis:J,limiter:u||L?void 0:d_(st=>{if(!ie.current)return{};let{width:rn,height:pn}=ie.current.getBoundingClientRect(),Ut=Io(Vn(st.placement)),Wn=Ut==="y"?rn:pn,Dn=Ut==="y"?Q.left+Q.right:Q.top+Q.bottom;return{offset:Wn/2+Dn/2}})},[Se,u,L,k,Q,I]);C==="shift"||I==="shift"||W==="center"?Z.push(Ae,pe):Z.push(pe,Ae),Z.push(u_({...Se,apply({elements:{floating:st},availableWidth:rn,availableHeight:pn,rects:Ut}){if(!A.current)return;let Wn=st.style;Wn.setProperty(j6,`${rn}px`),Wn.setProperty(z6,`${pn}px`);let Dn=nt(st).devicePixelRatio||1,{x:Ti,y:qe,width:_t,height:Pt}=Ut.reference,ko=(Math.round((Ti+_t)*Dn)-Math.round(Ti*Dn))/Dn,Uo=(Math.round((qe+Pt)*Dn)-Math.round(qe*Dn))/Dn;Wn.setProperty(L6,`${ko}px`),Wn.setProperty(D6,`${Uo}px`)}}),M6(st=>({element:ie.current||Le(st.elements.floating).createElement("div"),padding:ie.current?f:0}),[f]),{name:"transformOrigin",fn(st){let{elements:{floating:rn},middlewareData:pn,placement:Ut,platform:Wn,rects:Dn,y:Ti}=st,qe=Vn(Ut),_t=Yo(Ut),Pt=Io(qe)==="y",ko=ie.current,Uo=typeof i=="function"?i(U6(st,r,D)):i,Pi;if(!ko&&_t&&Math.abs(Pt?pn.shift?.x||0:pn.shift?.y||0)<=1)Pi=_t==="start"===(Pt&&Wn.isRTL?.(rn)===!0)?"100%":"0%";else{let yr=Pt?pn.arrow?.x||0:pn.arrow?.y||0,td=Pt?ko?.clientWidth||0:ko?.clientHeight||0;Pi=`${yr+td/2}px`}let Is=qe==="top"||qe==="left"?`calc(100% + ${Uo}px)`:`${-Uo}px`;return J&&Pt&&Math.abs(pn.shift?.y||0)>Uo&&(Is=`${Dn.reference.y+Dn.reference.height/2-Ti}px`),rn.style.setProperty(V6,Pt?`${Pi} ${Is}`:`${Is} ${Pi}`),{}}},A6,v),K(()=>{!b&&y&&y.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,y]);let Ue=Zo.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:G,elements:re,x:se,y:ne,middlewareData:ge,update:Ze,placement:ut,context:tt,isPositioned:bt,floatingStyles:cn}=t({rootContext:y,open:h?b:void 0,placement:X,middleware:Z,strategy:o,whileElementsMounted:h?void 0:(...st)=>tf(...st,Ue),nodeId:_,externalTree:R}),{sideX:zo,sideY:So}=ge.adaptiveOrigin||Dd,dn=bt?o:"fixed",io=Zo.useMemo(()=>{let st;return bt?v?st={position:dn,[zo]:se,[So]:ne}:st={...cn,position:dn}:st={position:dn,top:0,left:0},st[j6]="100vw",st[z6]="100vh",bt||(st.opacity=0),st},[v,dn,zo,se,So,ne,cn,bt]),ct=Zo.useRef(null);K(()=>{if(!b)return;let st=T.current,rn=typeof st=="function"?st():st,Ut=(W6(rn)?rn.current:rn)||null||null;Ut!==ct.current&&(G.setPositionReference(Ut),ct.current=Ut)},[b,G,O,T]),Zo.useEffect(()=>{if(!b)return;let st=T.current;typeof st!="function"&&W6(st)&&st.current!==ct.current&&(G.setPositionReference(st.current),ct.current=st.current)},[b,G,O,T]),Zo.useEffect(()=>{if(h&&b&&re.reference&&re.floating)return tf(re.reference,re.floating,Ze,Ue)},[h,b,re,Ze,Ue]);let so=Vn(ut),Yt=$6(r,so,D),_o=Yo(ut)||"center",hr=!!ge.hide?.referenceHidden;K(()=>{S&&b&&bt&&(so!==z||$&&_o!==W)&&V(ut)},[S,$,b,bt,ut,so,_o,z,W]);let br=Zo.useMemo(()=>({position:"absolute",top:ge.arrow?.y,left:ge.arrow?.x}),[ge.arrow]),xr=ge.arrow?.centerOffset!==0;return Zo.useMemo(()=>({positionerStyles:io,arrowStyles:br,arrowRef:ie,arrowUncentered:xr,side:Yt,align:_o,physicalSide:so,anchorHidden:hr,refs:G,context:tt,isPositioned:bt,update:Ze}),[io,br,ie,xr,Yt,_o,so,hr,G,tt,bt,Ze])}function W6(e){return e!=null&&"current"in e}var Zo,j6,z6,$_=p(()=>{"use strict";"use client";Zo=c(H(),1);Vs();yn();Fe();Ba();dt();Ko();I6();Od();N6();O6();U_();W_();j6=Jb,z6=Qb});function Vd(e){return e==="starting"?TM:Qe}var tx=p(()=>{"use strict";$t();Ql()});function nx(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let d={...n};return a&&(d.pointerEvents="none"),ve("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Vd(o),r],stateAttributesMapping:ri})}var G_=p(()=>{"use strict";"use client";Ce();Ye();tx()});function q6(e,t,n,o){let[r,i]=G6.useState(!1);K(()=>{if(!e||!t||n==null){i(!1);return}let s=Le(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-foe)},[e,t,n]),Rh(e&&(!t||r),o)}var G6,foe,Y6=p(()=>{"use strict";"use client";G6=c(H(),1);yn();sS();Fe();foe=20});var K6,X6,Z6=p(()=>{"use strict";"use client";K6=c(H(),1);Ye();X6=K6.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...a}=t;return ve("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},a]})})});var J6=p(()=>{"use strict"});var Xke,Zke,Q6=p(()=>{"use strict";Ce();Xke=We.popupOpen,Zke=We.pressed});var e8=p(()=>{"use strict"});var Qke,eRe,tRe,q_=p(()=>{"use strict";Ce();Qke=We.popupOpen,eRe=j.startingStyle,tRe=j.endingStyle});var t8=p(()=>{"use strict";q_()});var rRe,iRe,sRe,aRe,Y_=p(()=>{"use strict";Ce();rRe=j.open,iRe=j.closed,sRe=j.startingStyle,aRe=j.endingStyle});var K_=p(()=>{"use strict"});var cRe,dRe,pRe,uRe,fRe,X_=p(()=>{"use strict";Ce();cRe=j.open,dRe=j.closed,pRe=j.anchorHidden,uRe=j.side,fRe=j.align});var gRe,hRe,bRe,xRe,yRe,wRe,vRe,Z_=p(()=>{"use strict";Ce();gRe=j.open,hRe=j.closed,bRe=j.startingStyle,xRe=j.endingStyle,yRe=j.side,wRe=j.align,vRe=j.anchorHidden});var _Re,kRe,RRe,CRe,J_=p(()=>{"use strict";Ce();_Re=j.open,kRe=j.closed,RRe=j.side,CRe=j.align});var a8=p(()=>{"use strict"});var l8=p(()=>{"use strict"});var Ka=p(()=>{"use strict"});var c8=p(()=>{"use strict";J6();Q6();j_();e8();t8();Y_();K_();X_();Z_();J_();l8();Ka()});var d8,Q_,p8=p(()=>{"use strict";"use client";d8=c(H(),1);Sh();Ye();Q_=d8.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:d,...l}=t,{getButtonProps:u,buttonRef:f}=Go({disabled:i,focusableWhenDisabled:s,native:a});return ve("button",t,{state:{disabled:i},ref:[n,f],props:[l,u]})})});var u8=p(()=>{"use strict"});var ek=p(()=>{"use strict";p8();u8()});var f8=p(()=>{"use strict"});function rx(){return ox.useContext(tk)}var ox,tk,ix=p(()=>{"use strict";"use client";ox=c(H(),1),tk=ox.createContext({disabled:!1})});function g8(e,t,n,o=!0,r,i){let[s,a]=m8.useState(),d=Mt(r?`${r}-label`:void 0),l=!!i?.trim(),f=e??(l?void 0:t)??s;return K(()=>{let m=e||t||l||!o?void 0:_oe(n.current,d);s!==m&&a(m)}),f}function _oe(e,t){let n=koe(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function koe(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var m8,h8=p(()=>{"use strict";"use client";m8=c(H(),1);Fe();To()});var b8=p(()=>{"use strict"});var BRe,HRe,x8=p(()=>{"use strict";sn();BRe=ze.startingStyle,HRe=ze.endingStyle});var y8=p(()=>{"use strict";b8();f8();x8()});function lc(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var sx=p(()=>{"use strict"});function rk(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function w8(e,t){let n=null;for(let o of e.keys())if(rk(o,t)){if(!o.validity.valid)return o;n??=o}return n}function v8(e){return{...sc,valid:!e,customError:e}}function ok(e){return e&&e.validationMessage?[e.validationMessage]:[]}function S8(e){let{elementRef:t,formRef:n}=Xn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:d,state:l,shouldValidateOnChange:u,validationMode:f,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:h}=Xt(),y=Rt(),b=Ws.useRef(null),x=ft(()=>new Map).current,w=Ws.useRef(0),_=Ws.useRef(null),v=Ws.useCallback((P,L)=>(x.set(P,L),()=>{x.delete(P)}),[x]),S=oe(()=>{let P=w8(x,t.current);return P&&x.get(P)?.controlRef.current||null}),R=oe(async(P,L=!1)=>{w.current+=1;let k=w.current;function M(z,W=a){let X=m.current??g;if(X==null)return;let Q=n.current.fields.get(X);if(!Q)return;let he=lc(z,W);n.current.fields.set(X,{...Q,validityData:he})}function N(z,W){let X=z.valid===!1?W:[];return{value:P,state:z,error:X[0]??"",errors:X,initialValue:i.initialValue}}function O(z,W){let X=z.validity.customError?z.validationMessage:"",Q=W.replace(/\r\n?/g,`
`);z.setCustomValidity(Q),_.current=[z,Q,X]}function T(){let z=_.current;_.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function A(z,W,X){let Q=N(z,W);M(Q,X),o(Q)}function F(z){let W=nk.reduce((Q,he)=>(Q[he]=z.validity[he],Q),{}),X=!1;for(let Q of nk)if(Q!=="valid"){if(Q==="valueMissing"&&W[Q])X=!0;else if(W[Q])return W}return X&&!d.current&&(W.valid=!0,W.valueMissing=!1),W}function D(){return x.size>0?w8(x,t.current):b.current}let B=D();function V(){return B=D(),B?.willValidate?F(B):v8(!1)}if(L){if(l.valid!==!1||!B)return;if(!B.validity.valueMissing){T();let z=D(),W=z?.validity.customError?ok(z):[];A(v8(W.length>0),W,!1);return}for(let z of nk)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&B.validity[z])return}y.clear(),T();let $=V(),U=ok(B),q=u();if(U.length===0||q){let z=Array.from(n.current.fields.values()).reduce((Q,he)=>(he.name&&(Q[he.name]=he.getValue()),Q),{}),W=r(P,z),X;if(typeof W=="object"&&W!==null&&"then"in W){if($.valid===!1?A($,U):(f==="onSubmit"||!i.state.customError)&&($.valid=null,A($,U)),X=await W,k!==w.current)return;$=V()}else X=W;U=X?[].concat(X).filter(Boolean):[],U.length>0?($.valid=!1,$.customError=!0,B?.willValidate&&O(B,U.join(`
`))):U=ok(B)}A($,U)}),C=oe((P,L=!1)=>{if(y.clear(),w.current+=1,L)return;let k=u();k&&P!==""&&s?y.start(s,()=>{R(P)}):R(P,!k)}),I=Ws.useCallback((P,L={})=>kt(h(L),l.valid===!1&&!l.disabled&&!P?{"aria-invalid":!0}:Qe),[h,l.disabled,l.valid]);return Ws.useMemo(()=>({getValidationProps:I,inputRef:b,registeredInputs:x,registerInput:v,getInputControl:S,commit:R,change:C}),[I,x,v,S,R,C])}var Ws,nk,ik=p(()=>{"use strict";"use client";Ws=c(H(),1);$t();Gn();dt();$n();Mr();Aa();Xo();Us();sx();nk=Object.keys(sc)});var _8=p(()=>{"use strict"});var k8=p(()=>{"use strict";_8()});var R8=p(()=>{"use strict"});var C8=p(()=>{"use strict"});var eCe,tCe,E8=p(()=>{"use strict";sn();eCe=ze.startingStyle,tCe=ze.endingStyle});var T8=p(()=>{"use strict";C8();E8();y4();R8();x4()});function P8(e,t){let n=Mt(e);return K(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var I8=p(()=>{"use strict";"use client";Fe();To()});function ax(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:a}=Xt(),d=oe(g=>{a(g),r?.(g)}),l=P8(t,d),u=s??n;function f(g){if(i){i(g,u);return}if(!u)return;let h=Moe(g.currentTarget,u);Ke(h)&&Noe(h)}function m(g){let h=mt(g.nativeEvent);oi(h,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!o&&f(g))}return o?{id:l,htmlFor:u,onMouseDown:m}:{id:l,onClick:m,onPointerDown(g){g.preventDefault()}}}function Moe(e,t){let n=e.getRootNode();for(;$o(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Le(e).getElementById(t)}function Noe(e){e.focus({focusVisible:!0})}var sk=p(()=>{"use strict";"use client";Nt();yn();dt();js();I8();Mr()});var Bd,M8,N8=p(()=>{"use strict";"use client";Bd=c(H(),1);ld();La();Ye();sn();M8=Bd.memo(Bd.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:a,...d}=t,l=Bd.useRef(null),{transitionStatus:u,setMounted:f}=Ai(a),g=ve("span",t,{ref:[n,l],state:{selected:a,transitionStatus:u},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:Eo});return Co({batch:!0,enabled:!a,open:a,ref:l,onComplete(){a||f(!1)}}),g}))});var A8=p(()=>{"use strict"});var O8=p(()=>{"use strict"});var yCe,wCe,L8=p(()=>{"use strict";Ce();yCe=We.popupOpen,wCe=We.pressed});var SCe,_Ce,D8=p(()=>{"use strict";sn();SCe=ze.startingStyle,_Ce=ze.endingStyle});var V8=p(()=>{"use strict";A8();j_();O8();L8();Y_();K_();X_();Z_();J_();a8();D8();q_();Ka()});var ak=p(()=>{"use strict"});function H8(e){let t=lx.useContext(Voe);if(t===void 0&&!e)throw new Error(ot(69));return t}var lx,Voe,F8=p(()=>{"use strict";"use client";hn();lx=c(H(),1),Voe=lx.createContext(void 0)});function cx(e){let[t,n]=j8.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var j8,lk=p(()=>{"use strict";"use client";j8=c(H(),1)});function ck(e){let t=xn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ke(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(ja(n)!==i||ja(o)!==s)&&(n=i,o=s),{width:n,height:o}}var z8=p(()=>{"use strict";Vs();Nt()});var ff,mf,dk=p(()=>{"use strict";ff="--popup-width",mf="--popup-height"});function $8(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:d}=e,l=ad(t,!0),u=lo(),f=ux.useRef(null),m=oe(i),g=oe(s),h=ux.useMemo(()=>Boe(a,d),[a,d]);K(()=>{if(!r){f.current=null;return}if(!t||!n)return;let y=W8(t,h);pk(t,"auto");let b=px(t,"position","static"),x=px(t,"transform","none"),w=px(t,"scale","1"),_=W8(n,{[Jb]:"max-content",[Qb]:"max-content"});function v(){b(),x(),_(),w()}if(m?.(),f.current===null){dx(n,"max-content");let I=ck(t);return f.current=I,dx(n,I),v(),g?.(null,I),y}dx(n,"max-content");let S=f.current,R=ck(t);f.current=R,pk(t,S),v(),g?.(S,R),dx(n,R);let C=new AbortController;return u.request(()=>{pk(t,R),l(()=>{t.style.setProperty(ff,"auto"),t.style.setProperty(mf,"auto")},C.signal)}),()=>{C.abort(),u.cancel(),y()}},[o,t,n,l,u,r,m,g,h])}function Boe(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?Qe:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function px(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function W8(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(px(e,o,r));return n.length?()=>{n.forEach(o=>o())}:Je}function pk(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(ff,n),e.style.setProperty(mf,o)}function dx(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(B6,n),e.style.setProperty(H6,o)}var ux,G8=p(()=>{"use strict";"use client";ux=c(H(),1);Ni();Fe();dt();$t();ch();z8();dk();W_()});var q8,Y8,fx,K8=p(()=>{"use strict";"use client";q8=c(H(),1);Od();Y8=c(E(),1),fx=function(t){let{direction:n="ltr"}=t,o=q8.useMemo(()=>({direction:n}),[n]);return(0,Y8.jsx)(F_.Provider,{value:o,children:t.children})}});var X8=p(()=>{"use strict";K8();Od()});var mx=p(()=>{"use strict";X8()});var Z8,J8=p(()=>{"use strict";yn();Vs();U_();Z8={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,d=nt(r),l=d.getComputedStyle(r);if(!(l.transitionDuration!=="0s"&&l.transitionDuration!==""))return{x:t,y:n,data:Dd};let f=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(f===d){let w=Le(r);m={width:w.documentElement.clientWidth,height:w.documentElement.clientHeight}}else await i.isElement?.(f)&&(m=await i.getDimensions(f));let g=Vn(a),h=t,y=n;g==="left"&&(h=m.width-(t+o.width)),g==="top"&&(y=m.height-(n+o.height));let b=g==="left"?"right":Dd.sideX,x=g==="top"?"bottom":Dd.sideY;return{x:h,y,data:{sideX:b,sideY:x}}}}});var Q8,eO=p(()=>{"use strict";Q8="data-activation-direction"});function rO(e){let{store:t,side:n,children:o}=e,r=qi(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),d=t.useState("payload"),l=t.useState("mounted"),u=t.useState("popupElement"),f=t.useState("positionerElement"),m=cx(a?i:null),g=zoe(s,d),h=Fn.useRef(null),[y,b]=Fn.useState(null),[x,w]=Fn.useState(null),_=Fn.useRef(null),v=Fn.useRef(null),S=ad(_,!0),R=lo(),C=Fn.useRef(null),[I,P]=Fn.useState(null),[L,k]=Fn.useState(!1);K(()=>(t.set("adaptiveOrigin",Z8),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let M=oe(()=>{_.current?.style.setProperty("animation","none"),_.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),N=oe(B=>{_.current?.style.removeProperty("animation"),_.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),B&&P(B)}),O=oe(()=>{C.current?.abort();let B=new AbortController;C.current=B,S(()=>{b(null),P(null),h.current=null},B.signal)}),T=Fn.useRef(null);K(()=>{(!a||!l)&&(T.current=null)},[a,l]),K(()=>{if(a&&i&&m&&i!==m&&T.current!==i&&h.current){b(h.current),k(!0);let B=joe(m,i);w(B),T.current=i}},[a,i,m]),K(()=>{y!=null&&(C.current?.abort(),k(!0),R.request(()=>{nO.flushSync(()=>{k(!1)}),O()}))},[g,y,O,R]),K(()=>{let B=_.current;if(!B)return;let V=Le(B).createElement("div");for(let $ of Array.from(B.childNodes))V.appendChild($.cloneNode(!0));h.current=V});let A=y!=null,F;A?F=(0,Hd.jsxs)(Fn.Fragment,{children:[(0,Hd.jsx)("div",{"data-previous":!0,inert:Nd(!0),ref:v,style:{...I?{[ff]:`${I.width}px`,[mf]:`${I.height}px`}:null,position:"absolute"},"data-ending-style":L?void 0:""},"previous"),(0,Hd.jsx)("div",{"data-current":!0,ref:_,"data-starting-style":L?"":void 0,children:o},g)]}):F=(0,Hd.jsx)("div",{"data-current":!0,ref:_,children:o},g),K(()=>{let B=v.current;!B||!y||B.replaceChildren(...Array.from(y.childNodes))},[y]),$8({popupElement:u,positionerElement:f,mounted:l,content:d,onMeasureLayout:M,onMeasureLayoutComplete:N,side:n,direction:r});let D={activationDirection:Foe(x),transitioning:A};return{children:F,state:D}}function Foe(e){if(e)return`${tO(e.horizontal,5,"right","left")} ${tO(e.vertical,5,"down","up")}`}function tO(e,t,n,o){return e>t?n:e<-t?o:""}function joe(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function zoe(e,t){let[n,o]=Fn.useState(0),r=Fn.useRef(e),i=Fn.useRef(t),s=Fn.useRef(!1);return K(()=>{let a=r.current,d=i.current,l=e!==a,u=t!==d;l?(o(f=>f+1),s.current=!u):s.current&&u&&(o(f=>f+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Fn,nO,Hd,oO,iO=p(()=>{"use strict";"use client";Fn=c(H(),1),nO=c(vr(),1);jb();Ni();lk();Fe();dt();yn();ch();G8();mx();J8();dk();eO();Hd=c(E(),1),oO={activationDirection:e=>e?{[Q8]:e}:null}});function gx(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var uk=p(()=>{"use strict"});var sO=p(()=>{"use strict"});var l5e,c5e,d5e,p5e,fk=p(()=>{"use strict";Ce();l5e=j.open,c5e=j.closed,d5e=j.side,p5e=j.align});var f5e,m5e,g5e,h5e,mk=p(()=>{"use strict";Ce();f5e=j.open,m5e=j.closed,g5e=j.startingStyle,h5e=j.endingStyle});var x5e,y5e,gk=p(()=>{"use strict";sn();x5e=ze.startingStyle,y5e=ze.endingStyle});var hk=p(()=>{"use strict"});var bk=p(()=>{"use strict"});var v5e,S5e,_5e,k5e,R5e,C5e,xk=p(()=>{"use strict";Ce();v5e=j.open,S5e=j.closed,_5e=j.startingStyle,k5e=j.endingStyle,R5e=j.side,C5e=j.align});var yk=p(()=>{"use strict"});var T5e,P5e,I5e,M5e,N5e,wk=p(()=>{"use strict";Ce();T5e=j.open,P5e=j.closed,I5e=j.anchorHidden,M5e=j.side,N5e=j.align});var vk=p(()=>{"use strict"});var O5e,L5e,Sk=p(()=>{"use strict";sn();O5e=ze.startingStyle,L5e=ze.endingStyle});var V5e,B5e,bO=p(()=>{"use strict";Ce();V5e=We.popupOpen,B5e=We.pressed});var xO=p(()=>{"use strict"});var yO=p(()=>{"use strict"});var F5e,_k=p(()=>{"use strict";Ce();F5e=We.popupOpen});var vO=p(()=>{"use strict"});var SO=p(()=>{"use strict"});var _O=p(()=>{"use strict";sO();fk();mk();ak();gk();hk();bk();xk();yk();wk();vk();Sk();bO();xO();yO();Ka();_k();vO();SO()});var kO=p(()=>{"use strict"});var U5e,W5e,RO=p(()=>{"use strict";Ce();U5e=We.popupOpen,W5e=We.pressed});var CO=p(()=>{"use strict";kO();RO();mk();yk();wk();xk();fk();hk();ak();gk();bk();vk();Sk();_k();Ka()});function EO(){return hx.useContext(Zoe)??Joe}var hx,Zoe,Joe,TO=p(()=>{"use strict";"use client";hx=c(H(),1),Zoe=hx.createContext(void 0),Joe={disableStyleElements:!1}});var PO=p(()=>{"use strict"});var IO,MO=p(()=>{"use strict";"use client";kd();bA();IO=Ju(function(t){return hA("dialog",t)})});var Zn={};Wt(Zn,{Backdrop:()=>yA,Close:()=>SA,Description:()=>RA,Handle:()=>lf,Popup:()=>AA,Portal:()=>BA,Root:()=>IO,Title:()=>jA,Trigger:()=>YA,Viewport:()=>ZA,createHandle:()=>QA});var NO=p(()=>{"use strict";wA();_A();CA();OA();HA();MO();JA();zA();KA();e6()});var lEe,kk=p(()=>{"use strict";Ce();lEe=We.popupOpen});var Xa=p(()=>{"use strict";NO();T_();Ub();Bb();Hb();I_();kk()});var OO=p(()=>{"use strict"});var LO=p(()=>{"use strict"});var pEe,uEe,fEe,mEe,DO=p(()=>{"use strict";Ce();pEe=j.open,uEe=j.closed,fEe=j.startingStyle,mEe=j.endingStyle});function cc(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var Rk=p(()=>{"use strict"});var bEe,xEe,VO=p(()=>{"use strict";Ce();bEe=j.open,xEe=j.closed});var BO=p(()=>{"use strict"});var HO=p(()=>{"use strict"});var wEe,vEe,SEe,_Ee,FO=p(()=>{"use strict";Ce();wEe=j.open,vEe=j.closed,SEe=j.startingStyle,_Ee=j.endingStyle});var REe,CEe,EEe,TEe,jO=p(()=>{"use strict";Ce();REe=j.open,CEe=j.closed,EEe=j.startingStyle,TEe=j.endingStyle});var zO=p(()=>{"use strict";HO();LO();FO();OO();DO();VO();BO();jO();kk();Ub()});function xx(e=!1){let t=bx.useContext(are);if(!t&&!e)throw new Error(ot(86));return t}var bx,are,Ck=p(()=>{"use strict";"use client";hn();bx=c(H(),1),are=bx.createContext(void 0)});var Za,UO,yx,WO=p(()=>{"use strict";"use client";Za=c(H(),1);dt();$n();To();Mr();UO=c(E(),1),yx=function(t){let n=Mt(),[o,r]=Za.useState(n),[i,s]=Za.useState(),[a,d]=Za.useState([]),l=o===void 0?n:o,u=ft(()=>new Map),{messageIds:f}=Xt(),m=oe((b,x)=>{let w=u.current;x===void 0?w.delete(b):w.set(b,x),r(_=>{if(w.size===0)return _;let v;for(let S of w.values()){if(S===_)return _;v===void 0&&(v=S)}return v})}),g=oe(()=>{u.current.size===0&&r(n)}),h=Za.useCallback(b=>{let x=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return x.push(...f,...a),{...b,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[f,a]),y=Za.useMemo(()=>({controlId:l,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:a,setMessageIds:d,getDescriptionProps:h}),[l,m,g,i,s,a,d,h]);return(0,UO.jsx)(B_.Provider,{value:y,children:t.children})}});var Ek=p(()=>{"use strict";WO()});function $O(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:d,validityData:l}=e,{formRef:u}=Xn(),f=wx.useRef(null),m=wx.useRef(null),g=wx.useRef(!1),h=oe(()=>{let S=m.current;if(S)return S.getValue?S.getValue():S.value});function y(S){return S.value===void 0?h():S.value}let b=oe(()=>{let S=m.current;if(r.current=!0,!S){n(l.value);return}n(y(S))});function x(){let S=m.current;!S||!S.id||u.current.fields.set(S.id,{getValue:h,name:i??S.name,controlRef:S.controlRef,validityData:lc(l,o),validate:b})}function w(S=m.current?.id){S&&u.current.fields.delete(S)}function _(S){if(g.current)return;g.current=!0;let R=y(S);d(C=>C.initialValue===R?C:{...C,initialValue:R})}K(()=>{let S=m.current;!S||!S.id||(s(i?void 0:S.name),u.current.fields.set(S.id,{getValue:h,name:i??S.name,controlRef:S.controlRef,validityData:lc(l,o),validate:b}))},[u,h,o,i,s,b,l]),K(()=>{let S=u.current.fields;return()=>{let R=m.current?.id;R&&S.delete(R)}},[u]);let v=oe((S,R)=>{if(!R){f.current===S&&(f.current=null,t(void 0,!0),w(),m.current=null,s(void 0),a.current=void 0);return}let C=m.current?.id,I=f.current;I&&I!==S&&t(void 0,!0),f.current=S,m.current=R,i||s(R.name),a.current=R.id,C&&C!==R.id&&w(C),_(R),x()});return[b,v]}var wx,GO=p(()=>{"use strict";"use client";wx=c(H(),1);Fe();dt();sx();Us()});var vn,vx,lre,qO,YO=p(()=>{"use strict";"use client";vn=c(H(),1);Fe();dt();fo();Xo();Ck();Us();Ek();Ye();ik();GO();vx=c(E(),1),lre=vn.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Xn(),{render:s,className:a,validate:d,validationDebounceTime:l=0,validationMode:u=r,name:f,disabled:m=!1,invalid:g,dirty:h,touched:y,actionsRef:b,style:x,...w}=t,_=xx(!0)?.disabled,v=oe(d||(()=>null)),S=_||m,[R,C]=vn.useState(!1),[I,P]=vn.useState(!1),[L,k]=vn.useState(!1),[M,N]=vn.useState(!1),O=vn.useRef(void 0),T=h??I,A=y??R,F=vn.useRef(T),D=vn.useRef(void 0),[B,V]=vn.useState(),$=f??B;K(()=>{h!==void 0&&(F.current=h)},[h]);let U=oe(Y=>{h===void 0&&(Y&&(F.current=!0),P(Y))}),q=oe(Y=>{y===void 0&&C(Y)}),z=oe(()=>u==="onChange"||u==="onSubmit"&&i.current>0),W=$&&Object.hasOwn(o,$)?o[$]:null,X=!!(Array.isArray(W)?W.length:W),Q=g===!0||X,[he,te]=vn.useState({state:sc,error:"",errors:[],value:null,initialValue:null}),ye=!Q&&(S?null:he.state.valid),ke=vn.useMemo(()=>({disabled:S,touched:A,dirty:T,valid:ye,filled:L,focused:M}),[S,A,T,ye,L,M]),le=S8({setValidityData:te,validate:v,validityData:he,validationDebounceTime:l,invalid:Q,markedDirtyRef:F,state:ke,shouldValidateOnChange:z,validationMode:u,registeredFieldIdRef:D}),[Se,ie]=$O({change:le.change,commit:le.commit,invalid:Q,markedDirtyRef:F,name:f,setRegisteredFieldName:V,registeredFieldIdRef:D,setValidityData:te,validityData:he});vn.useImperativeHandle(b,()=>({validate:Se}),[Se]);let ue=vn.useMemo(()=>({invalid:Q,name:$,validityData:he,setValidityData:te,disabled:S,setTouched:q,setDirty:U,setFilled:k,setFocused:N,focusOwnerRef:O,validationMode:u,shouldValidateOnChange:z,state:ke,registerFieldControl:ie,validation:le}),[Q,$,he,S,q,U,k,N,u,z,ke,ie,le]),de=ve("div",t,{ref:n,state:ke,props:w,stateAttributesMapping:fn});return(0,vx.jsx)(V_.Provider,{value:ue,children:de})}),qO=vn.forwardRef(function(t,n){return(0,vx.jsx)(yx,{children:(0,vx.jsx)(lre,{...t,ref:n})})})});var gf,KO,XO=p(()=>{"use strict";"use client";gf=c(H(),1);fo();Xo();Ye();Mr();sk();ix();KO=gf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:a=!0,...d}=t,l=At(!1),u=rx(),{labelId:f}=Xt(),m={...l.state,disabled:l.disabled||u.disabled},g=gf.useRef(null),h=ax({id:f??s,native:a});return ve("label",t,{ref:[n,g],state:m,props:[h,d],stateAttributesMapping:fn})})});var dc,Tk,cre,ZO,JO=p(()=>{"use strict";"use client";dc=c(H(),1);Fe();fo();Mr();Xo();Us();Ye();To();La();sn();ld();Tk=c(E(),1),cre={...fn,...Eo},ZO=dc.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:a,...d}=t,l=Mt(r),{validityData:u,state:f,name:m}=At(!1),{setMessageIds:g}=Xt(),{errors:h}=Xn(),y=m&&Object.hasOwn(h,m)?h[m]:null,b=!!(Array.isArray(y)?y.length:y),x=typeof s=="string",w=!1;s===!0?w=!0:f.disabled?w=!1:x?w=!!u.state[s]:w=b||u.state.valid===!1;let{mounted:_,transitionStatus:v,setMounted:S}=Ai(w);K(()=>{if(!(!w||!l))return g(A=>A.concat(l)),()=>{g(A=>A.filter(F=>F!==l))}},[w,l,g]);let R=dc.useRef(null),[C,I]=dc.useState(null),[P,L]=dc.useState(null),k=u.error;!x&&b?k=y:u.errors.length>1&&(k=u.errors);let M=k;Array.isArray(k)&&(M=k.length>1?(0,Tk.jsx)("ul",{children:k.map(A=>(0,Tk.jsx)("li",{children:A},A))}):k[0]);let N=Array.isArray(k)?JSON.stringify(k):k;w&&N!==P&&(L(N),I(M)),Co({open:w,ref:R,onComplete(){w||S(!1)}});let O={...f,transitionStatus:v},T=ve("div",t,{ref:[n,R],state:O,props:[{id:l,children:w?M:C},d],stateAttributesMapping:cre,enabled:_});return _?T:null})});var QO,e7,t7=p(()=>{"use strict";"use client";QO=c(H(),1);Fe();fo();Mr();Xo();To();Ye();ix();e7=QO.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...a}=t,d=Mt(r),l=At(!1),u=rx(),{setMessageIds:f}=Xt(),m={...l.state,disabled:l.disabled||u.disabled};return K(()=>{if(d)return f(h=>h.concat(d)),()=>{f(h=>h.filter(y=>y!==d))}},[d,f]),ve("p",t,{ref:n,state:m,props:[{id:d},a],stateAttributesMapping:fn})})});var Sx,n7,o7=p(()=>{"use strict";"use client";Sx=c(H(),1);Fe();dt();Gn();fo();Xb();pf();Us();Mr();uf();Xo();Ye();Ad();Dt();Vt();n7=Sx.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:a,disabled:d=!1,onValueChange:l,defaultValue:u,autoFocus:f=!1,style:m,...g}=t,{state:h,name:y,disabled:b,setTouched:x,setDirty:w,validityData:_,setFilled:v,validationMode:S,validation:R}=At(),{clearErrors:C,elementRef:I,submitCountRef:P}=Xn(),L=b||d,k=y??s,M={...h,disabled:L},{labelId:N}=Xt(),O=Ya({id:i}),T=a!==void 0,A=a==null?void 0:String(a),F=oe(()=>R.inputRef.current?.value);qa(R.inputRef,O,A,F,!L,s),K(()=>{let U=A??R.inputRef.current?.value;U!==void 0&&v(U!=="")},[A,u,R.inputRef,v]),Gi(A,()=>{A!==void 0&&(C(k),w(A!==(_.initialValue??"")),R.change(A))});let D=Sx.useRef(null),B=Ld(L,D),V=Rt();return ve("input",t,{ref:[n,D],state:M,props:[{id:O,disabled:L,name:k,ref:R.inputRef,"aria-labelledby":N,autoFocus:f,...T?{value:a}:{defaultValue:u},onChange(U){let q=U.currentTarget.value,z=Re(xe.none,U.nativeEvent);l?.(q,z),!T&&(w(q!==(_.initialValue??"")),v(q!==""),!U.nativeEvent.defaultPrevented&&!z.isCanceled&&(C(k),R.change(q)))},onFocus(){B(!0)},onBlur(U){if(x(!0),B(!1),S==="onBlur"){let q=U.currentTarget.value;R.commit(q),T&&queueMicrotask(()=>{let z=R.inputRef.current?.value;z!==void 0&&z!==q&&z!==(_.initialValue??"")&&R.commit(z)})}},onKeyDown(U){if(U.currentTarget.tagName==="INPUT"&&U.key==="Enter"){x(!0);let q=U.currentTarget.value,z=U.currentTarget.form;if(z&&z===I.current&&!U.defaultPrevented){let W=U.currentTarget,X=P.current;V.start(0,()=>{P.current===X&&R.commit(W.value)})}else R.commit(q)}}},g,U=>R.getValidationProps(L,U)],stateAttributesMapping:fn})})});var hf,r7,i7,s7=p(()=>{"use strict";"use client";hf=c(H(),1);fo();sx();ld();r7=c(E(),1),i7=function(t){let{children:n}=t,{validityData:o,invalid:r}=At(!1),i=hf.useMemo(()=>lc(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:a}=Ai(s),d=hf.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,r7.jsx)(hf.Fragment,{children:n(d)})}});var _x,Pk,a7,l7=p(()=>{"use strict";"use client";_x=c(H(),1);fo();Xo();Ye();ix();Ek();Pk=c(E(),1),a7=_x.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...a}=t,{state:d,disabled:l}=At(!1),u=l||s,f={...d,disabled:u},m=_x.useMemo(()=>({disabled:u}),[u]),g=ve("div",t,{ref:n,state:f,props:a,stateAttributesMapping:fn});return(0,Pk.jsx)(yx,{children:(0,Pk.jsx)(tk.Provider,{value:m,children:g})})})});var Zt={};Wt(Zt,{Control:()=>n7,Description:()=>e7,Error:()=>ZO,Item:()=>a7,Label:()=>KO,Root:()=>qO,Validity:()=>i7});var c7=p(()=>{"use strict";YO();XO();JO();t7();o7();s7();l7()});var d7=p(()=>{"use strict"});var p7=p(()=>{"use strict"});var sTe,aTe,u7=p(()=>{"use strict";sn();sTe=ze.startingStyle,aTe=ze.endingStyle});var f7=p(()=>{"use strict"});var m7=p(()=>{"use strict"});var Ar=p(()=>{"use strict";c7();d7();p7();u7();f7();D_();m7()});var g7=p(()=>{"use strict"});var h7=p(()=>{"use strict"});var b7=p(()=>{"use strict";g7();h7()});var x7=p(()=>{"use strict"});var y7,w7,bf,v7=p(()=>{"use strict";"use client";y7=c(H(),1);Ar();w7=c(E(),1),bf=y7.forwardRef(function(t,n){return(0,w7.jsx)(Zt.Control,{ref:n,...t})})});var S7=p(()=>{"use strict"});var kx=p(()=>{"use strict";v7();S7()});var Ik,_7=p(()=>{"use strict";Ik="data-composite-item-active"});function k7(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:d,enableHomeAndEndKeys:l=!1,stopEventPropagation:u,disabledIndices:f,modifierKeys:m=_r}=e,[g,h]=pc.useState(0),y=o!=null,b=pc.useRef(null),x=Ro(b,d),w=pc.useRef([]),_=pc.useRef(!1),v=pc.useRef(null),S=s??g,R=oe((k,M=!1)=>{if(v.current=w.current[k]??null,(a??h)(k),M){let N=w.current[k];v_(b.current,N,i,n)}}),C=oe(k=>{if(k.size===0)return;if(_.current){let T=w.current,A=T.indexOf(v.current);if(A===-1){let F=T[S];!F||Hs(T,S,f)?R(xre(T,f)):v.current=F}else A!==S&&R(A);return}_.current=!0;let M=Array.from(k.keys()),N=M.find(T=>T?.hasAttribute(Ik))??null,O=N?k.get(N)?.index??-1:-1;if(O!==-1)R(O);else if(Hs(M,S,f)){let T=za(M,{disabledIndices:f});Bs(M,T)||R(T)}v_(b.current,N,i,n)});K(()=>{if(f==null||s!=null||!_.current)return;let k=w.current;if(Hs(k,S,f)){let M=za(k,{disabledIndices:f});Bs(k,M)||R(M)}},[f,s,S,w,R]);let I=oe((k,M,N)=>r?r(k,M,N,w):N),P=oe(k=>{let M=k.key===Db||k.key===Vb;if(!Md.has(k.key)||!l&&M||yre(k,m)||!b.current)return;let O=i==="rtl",T=O?Ob:Lb,A=O?Lb:Ob,F=n==="vertical"?Ab:T,D=n==="vertical"?Nb:A,B=mt(k.nativeEvent);if(B!=null&&w_(B)&&!gx(B)){let W=B.selectionStart,X=B.selectionEnd,Q=B.value;if(W==null||k.shiftKey||W!==X||k.key!==D&&W<Q.length||k.key!==F&&W>0)return}let V=S,$=Xl(w,f),U=bd(w,f);o!=null&&(V=o({disabledIndices:f,elementsRef:w,event:k,highlightedIndex:S,loopFocus:t,maxIndex:U,minIndex:$,onLoop:I,orientation:n,rtl:O}));let q=n!=="vertical"&&k.key===T||n!=="horizontal"&&k.key===Ab,z=n!=="vertical"&&k.key===A||n!=="horizontal"&&k.key===Nb;l&&(k.key===Db?V=$:k.key===Vb&&(V=U)),V===S&&(q||z)&&(t&&V===U&&q?(V=$,r&&(V=r(k,S,V,w))):t&&V===$&&z?(V=U,r&&(V=r(k,S,V,w))):V=za(w.current,{startingIndex:V,decrement:z,disabledIndices:f})),V!==S&&!Bs(w.current,V)&&(u&&k.stopPropagation(),(y||M||q||z)&&k.preventDefault(),R(V,!0),queueMicrotask(()=>{w.current[V]?.focus()}))});return{props:{ref:x,onFocus(k){let M=b.current,N=mt(k.nativeEvent);!M||N==null||!w_(N)||N.setSelectionRange(0,N.value.length)},onKeyDown:P},highlightedIndex:S,onHighlightedIndexChange:R,elementsRef:w,onMapChange:C,relayKeyboardEvent:P}}function xre(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||Hs(e,o,t))){if(r.hasAttribute(Ik))return o;n===-1&&(n=o)}}return Math.max(n,0)}function yre(e,t){for(let n of TA)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var pc,R7=p(()=>{"use strict";"use client";pc=c(H(),1);uk();dt();Hl();Fe();$t();of();_7();js()});function E7(e){let{render:t,className:n,style:o,refs:r=_r,props:i=_r,state:s=Qe,stateAttributesMapping:a,highlightedIndex:d,onHighlightedIndexChange:l,orientation:u,grid:f,loopFocus:m,onLoop:g,enableHomeAndEndKeys:h,onMapChange:y,stopEventPropagation:b=!0,rootRef:x,disabledIndices:w,modifierKeys:_,highlightItemOnHover:v=!1,tag:S="div",...R}=e,C=qi(),{props:I,highlightedIndex:P,onHighlightedIndexChange:L,elementsRef:k,onMapChange:M,relayKeyboardEvent:N}=k7({grid:f,loopFocus:m,onLoop:g,orientation:u,highlightedIndex:d,onHighlightedIndexChange:l,rootRef:x,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:C,disabledIndices:w,modifierKeys:_}),O=ve(S,e,{state:s,ref:r,props:[I,...i,R],stateAttributesMapping:a}),T=C7.useMemo(()=>({highlightedIndex:P,onHighlightedIndexChange:L,highlightItemOnHover:v,relayKeyboardEvent:N}),[P,L,v,N]);return(0,Mk.jsx)(G0.Provider,{value:T,children:(0,Mk.jsx)(uh,{elementsRef:k,onMapChange:A=>{y?.(A),M(A)},children:O})})}var C7,Mk,T7=p(()=>{"use strict";"use client";C7=c(H(),1);$t();U0();R7();q0();Ye();Od();Mk=c(E(),1)});var P7=p(()=>{"use strict"});var I7=p(()=>{"use strict";P7()});var M7=p(()=>{"use strict"});var N7=p(()=>{"use strict";M7()});var A7=p(()=>{"use strict"});var O7=p(()=>{"use strict"});var LTe,DTe,VTe,BTe,L7=p(()=>{"use strict";Ce();LTe=j.open,DTe=j.closed,VTe=j.startingStyle,BTe=j.endingStyle});var D7=p(()=>{"use strict"});var FTe,jTe,V7=p(()=>{"use strict";Ce();FTe=We.popupOpen,jTe=We.pressed});var UTe,WTe,$Te,GTe,qTe,B7=p(()=>{"use strict";Ce();UTe=j.open,WTe=j.closed,$Te=j.anchorHidden,GTe=j.side,qTe=j.align});var KTe,XTe,ZTe,JTe,H7=p(()=>{"use strict";Ce();KTe=j.open,XTe=j.closed,ZTe=j.startingStyle,JTe=j.endingStyle});var ePe,tPe,nPe,oPe,rPe,iPe,sPe,F7=p(()=>{"use strict";Ce();ePe=j.open,tPe=j.closed,nPe=j.startingStyle,oPe=j.endingStyle,rPe=j.anchorHidden,iPe=j.side,sPe=j.align});var lPe,cPe,dPe,pPe,j7=p(()=>{"use strict";Ce();lPe=j.open,cPe=j.closed,dPe=j.side,pPe=j.align});var z7=p(()=>{"use strict"});var fPe,U7=p(()=>{"use strict";Ce();fPe=We.popupOpen});var W7=p(()=>{"use strict";D7();L7();V7();A7();B7();H7();O7();F7();j7();z7();U7()});var $7=p(()=>{"use strict"});var G7=p(()=>{"use strict"});var q7=p(()=>{"use strict"});var Y7=p(()=>{"use strict"});var K7=p(()=>{"use strict"});var X7=p(()=>{"use strict"});var Z7=p(()=>{"use strict"});var J7=p(()=>{"use strict"});var Q7=p(()=>{"use strict";$7();G7();q7();Y7();K7();X7();Z7();J7()});var eL=p(()=>{"use strict"});var tL=p(()=>{"use strict"});var nL=p(()=>{"use strict"});var oL=p(()=>{"use strict";eL();tL();nL();Ka()});var rL=p(()=>{"use strict"});var xPe,yPe,iL=p(()=>{"use strict";Ce();xPe=We.popupOpen,yPe=We.pressed});var sL=p(()=>{"use strict"});var vPe,SPe,_Pe,kPe,RPe,aL=p(()=>{"use strict";Ce();vPe=j.open,SPe=j.closed,_Pe=j.anchorHidden,kPe=j.side,RPe=j.align});var lL=p(()=>{"use strict"});var EPe,TPe,PPe,IPe,MPe,NPe,cL=p(()=>{"use strict";Ce();EPe=j.open,TPe=j.closed,PPe=j.startingStyle,IPe=j.endingStyle,MPe=j.side,NPe=j.align});var OPe,LPe,DPe,VPe,dL=p(()=>{"use strict";Ce();OPe=j.open,LPe=j.closed,DPe=j.side,VPe=j.align});var HPe,FPe,jPe,zPe,pL=p(()=>{"use strict";Ce();HPe=j.open,FPe=j.closed,jPe=j.startingStyle,zPe=j.endingStyle});var uL=p(()=>{"use strict"});var fL=p(()=>{"use strict"});var mL=p(()=>{"use strict";rL();iL();sL();aL();lL();cL();dL();pL();uL();fL()});var Rx,gL,hL,bL,xL=p(()=>{"use strict";"use client";Rx=c(H(),1),gL=c(vr(),1);qh();hL=c(E(),1),bL=Rx.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...d}=t,{node:l,subtree:u}=Gh({container:r,ref:n,componentProps:t,elementProps:d});return!u&&!l?null:(0,hL.jsxs)(Rx.Fragment,{children:[u,l&&gL.createPortal(o,l)]})})});var yL=p(()=>{"use strict"});var qPe,wL=p(()=>{"use strict";Ce();qPe=We.popupOpen});var vL=p(()=>{"use strict"});var KPe,XPe,ZPe,JPe,QPe,SL=p(()=>{"use strict";Ce();KPe=j.open,XPe=j.closed,ZPe=j.anchorHidden,JPe=j.side,QPe=j.align});var tIe,nIe,oIe,rIe,iIe,sIe,_L=p(()=>{"use strict";Ce();tIe=j.open,nIe=j.closed,oIe=j.startingStyle,rIe=j.endingStyle,iIe=j.side,sIe=j.align});var lIe,cIe,dIe,pIe,kL=p(()=>{"use strict";Ce();lIe=j.open,cIe=j.closed,dIe=j.side,pIe=j.align});var fIe,mIe,gIe,hIe,RL=p(()=>{"use strict";Ce();fIe=j.open,mIe=j.closed,gIe=j.startingStyle,hIe=j.endingStyle});var CL=p(()=>{"use strict"});var EL=p(()=>{"use strict"});var TL=p(()=>{"use strict";yL();wL();vL();SL();_L();kL();RL();CL();EL()});var PL=p(()=>{"use strict"});var IL=p(()=>{"use strict"});var ML=p(()=>{"use strict"});var NL=p(()=>{"use strict"});var AL=p(()=>{"use strict"});var OL=p(()=>{"use strict"});var LL=p(()=>{"use strict";IL();PL();ML();NL();AL();OL()});var DL=p(()=>{"use strict"});var Nk,VL,BL=p(()=>{"use strict";"use client";Nk=c(H(),1),VL=Nk.createContext(void 0)});var HL=p(()=>{"use strict"});var vIe,SIe,FL=p(()=>{"use strict";sn();vIe=ze.startingStyle,SIe=ze.endingStyle});var jL=p(()=>{"use strict";HL();DL();FL()});var ai,Ak,xie,Ok,zL=p(()=>{"use strict";"use client";ai=c(H(),1);dh();Fe();Hl();dt();To();js();of();T7();fo();pf();Xo();ik();Ck();Us();Mr();Ad();BL();Ak=c(E(),1),xie=[y_],Ok=ai.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:a,onValueChange:d,value:l,defaultValue:u,form:f,name:m,inputRef:g,id:h,style:y,...b}=t,{setTouched:x,setFocused:w,validationMode:_,name:v,disabled:S,state:R,validation:C,setDirty:I,setFilled:P,validityData:L}=At(),{labelId:k}=Xt(),{clearErrors:M,elementRef:N}=Xn(),O=xx(!0),T=S||i,A=v??m,F=Mt(h),[D,B]=zl({controlled:l,default:u,name:"RadioGroup",state:"value"}),[V,$]=ai.useState(!1),U=oe((de,Y)=>{d?.(de,Y),!Y.isCanceled&&B(de)}),q=C.getInputControl,z=ai.useMemo(()=>({get current(){return q()}}),[q]),W=ai.useRef(null),X=ai.useRef(null),Q=Ro(W,g),he=ai.useRef(Q),te=oe(de=>{W.current===de&&he.current===Q||(he.current=Q,Q?.(de))});K(()=>{te(W.current)},[Q,te]);let ye=oe(de=>{if(de){if(!de.disabled){X.current||(X.current=de);let Y=W.current;(de.checked||Y==null||Y.disabled)&&te(de)}return()=>{X.current===de&&(X.current=null),W.current===de&&te(null)}}}),ke=oe(()=>{let de=N.current;if(!de)return D??null;for(let Y of C.registeredInputs.keys())if(Y.checked&&rk(Y,de))return D??null;return null});qa(z,F,D??null,ke,!T,m),Gi(D,()=>{M(A),I(D!==L.initialValue),P(D!=null),C.change(D);let de=X.current;D==null&&de&&!de.disabled&&te(de)});let le=k??O?.legendId,Se={...R,disabled:T??!1,required:a??!1,readOnly:s??!1},ie=ai.useMemo(()=>({checkedValue:D,disabled:T,form:f,validation:C,name:A,readOnly:s,registerInputRef:ye,required:a,setCheckedValue:U,setTouched:$,touched:V}),[D,T,f,C,A,s,ye,a,U,$,V]),ue={id:h,role:"radiogroup","aria-required":a||void 0,"aria-disabled":T||void 0,"aria-readonly":s||void 0,"aria-labelledby":le,onBlur(de){_e(de.currentTarget,de.relatedTarget)||($(!1),x(!0),w(!1),_==="onBlur"&&C.commit(D))},onKeyDownCapture(de){de.key.startsWith("Arrow")&&$(!0)}};return(0,Ak.jsx)(VL.Provider,{value:ie,children:(0,Ak.jsx)(E7,{render:o,className:r,style:y,state:Se,props:[ue,b,de=>C.getValidationProps(T??!1,de)],refs:[n],stateAttributesMapping:fn,enableHomeAndEndKeys:!1,modifierKeys:xie})})})});var UL=p(()=>{"use strict"});var Lk=p(()=>{"use strict";zL();UL()});var WL,Cx,xf,Dk=p(()=>{"use strict";WL=c(E(),1),Cx="base-ui-disable-scrollbar",xf={className:Cx,getElement(e){return(0,WL.jsx)("style",{nonce:e,href:Cx,precedence:"base-ui:low",children:`.${Cx}{scrollbar-width:none}.${Cx}::-webkit-scrollbar{display:none}`})}}});var $L=p(()=>{"use strict"});var GL=p(()=>{"use strict"});var qL=p(()=>{"use strict"});function Fd(e,t){return Math.max(0,e-t)}function jd(e,t){if(t<=0)return 0;let n=cc(e,0,t),o=n,r=t-n,i=o<=Jo,s=r<=Jo;return i&&s?o<=r?0:t:i?0:s?t:n}var Jo,Ex=p(()=>{"use strict";Rk();Jo=1});var YL=p(()=>{"use strict"});var KL=p(()=>{"use strict"});var XL=p(()=>{"use strict"});var ZL=p(()=>{"use strict"});var JL=p(()=>{"use strict"});var QL=p(()=>{"use strict"});var e9=p(()=>{"use strict";XL();GL();$L();YL();ZL();KL();qL();JL();QL()});function Ot(){let e=zd.useContext(Vk);if(e===void 0)throw new Error(ot(60));return e}function Tx(){let e=zd.useContext(Bk);if(e===void 0)throw new Error(ot(61));return e}var zd,Vk,Bk,mo=p(()=>{"use strict";"use client";hn();zd=c(H(),1),Vk=zd.createContext(void 0),Bk=zd.createContext(void 0)});var t9,n9=p(()=>{"use strict";df();$b();t9={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:Ga(t,o)!==""},hasNullItemLabel:(e,t)=>t?x6(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>zs(t,r,n)):zs(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function o9(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:a,name:d,form:l,autoComplete:u,disabled:f=!1,readOnly:m=!1,required:g=!1,modal:h=!0,actionsRef:y,inputRef:b,onOpenChangeComplete:x,items:w,multiple:_=!1,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:R=N_,highlightItemOnHover:C=!0,children:I}=e,{clearErrors:P}=Xn(),{setDirty:L,setTouched:k,setFocused:M,validityData:N,setFilled:O,name:T,disabled:A,validation:F,validationMode:D}=At(),B=Ya({id:t}),V=A||f,$=T??d,[U,q]=zl({controlled:n,default:_?o??_r:o,name:"Select",state:"value"}),[z,W]=zl({controlled:i,default:s,name:"Select",state:"open"}),X=Ht.useRef([]),Q=Ht.useRef([]),he=Ht.useRef(null),te=Ht.useRef(null),ye=Ht.useRef(0),ke=Ht.useRef(null),le=Ht.useRef([]),Se=Ht.useRef(!1),ie=Ht.useRef(null),ue=Ht.useRef(null),de=Ht.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Y=Ht.useRef(!1),fe=Ht.useRef(U),{openMethod:Z,triggerProps:we}=GA(z),J=ft(()=>new Pr({id:B,labelId:void 0,modal:h,multiple:_,disabled:V,readOnly:m,required:g,highlightItemOnHover:C,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:R,value:U,open:z,mounted:z,transitionStatus:void 0,items:w,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Qe,triggerProps:Qe,itemRoot:{props:Qe,multiple:_,disabled:V,readOnly:m,isItemEqualToValue:R},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Je,setOpen:Je,handleScrollArrowVisibility:Je,onOpenChangeComplete:Je,listRef:X,popupRef:he,scrollHandlerRef:te,scrollArrowsMountedCountRef:ye,valueRef:ke,valuesRef:le,labelsRef:Q,typingRef:Se,selectionRef:de,firstItemTextRef:ie,selectedItemTextRef:ue,alignItemWithTriggerActiveRef:Y,initialValueRef:fe},t9)).current,[pe,Ae]=Ht.useState(!1),{mounted:Ue,transitionStatus:G,forceUnmount:re}=Kh({open:z,ref:he,preventUnmountOnClose:pe,setPreventUnmountOnClose:Ae,onUnmount(){J.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),se=J.useState("activeIndex"),ne=J.useState("selectedIndex"),ge=J.useState("triggerElement"),Ze=J.useState("positionerElement"),ut=cx(Z),tt=Z??ut,bt=Ht.useMemo(()=>_?"":Ga(U,S),[_,U,S]),cn=Ht.useMemo(()=>_&&Array.isArray(U)?U.map(qe=>Ga(qe,S)):Ga(U,S),[_,U,S]),zo=vt(ge),So=oe(()=>cn);qa(zo,B,U,So,!V,d);let dn=_?Array.isArray(U)&&U.length>0:U!=null&&bt!=="";K(()=>{O(dn)},[dn,O]),K(function(){let _t=A_(le.current,U,R,_);_t===null&&(ue.current=null),!z&&J.set("selectedIndex",_t)},[_,z,U,R,J]),Gi(U,()=>{P($),L(p6(U,N.initialValue,R)),F.change(U)});let io=oe((qe,_t)=>{let Pt=_t,ko=LS(Pt);a?.(qe,Pt),!_t.isCanceled&&(qe||Ae(ko()),W(qe),!qe&&(_t.reason===xe.focusOut||_t.reason===xe.outsidePress)&&(k(!0),M(!1),D==="onBlur"&&F.commit(U)))});Ht.useImperativeHandle(y,()=>({unmount:re,close:()=>{J.state.open&&io(!1,Re(xe.imperativeAction))}}),[re,io,J]);let ct=oe((qe,_t)=>{r?.(qe,_t),!_t.isCanceled&&q(qe)}),so=oe(qe=>{let _t=Fd(qe.scrollHeight,qe.clientHeight),Pt=jd(qe.scrollTop,_t),ko=Pt>0,Uo=Pt<_t;J.set("scrollUpArrowVisible",ko),J.set("scrollDownArrowVisible",Uo)}),Yt=qS({open:z,onOpenChange:io,elements:{reference:ge,floating:Ze}}),_o=Ku(Yt,{enabled:!V,event:"mousedown"}),hr=nc(Yt),br=t_(Yt,{enabled:!V,listRef:X,activeIndex:se,selectedIndex:ne,disabledIndices:_r,onNavigate(qe){qe===null&&!z||J.set("activeIndex",qe)},focusItemOnHover:C}),xr=n_(Yt,{enabled:!V&&(z||!m&&!_),listRef:Q,activeIndex:se,selectedIndex:ne,disabledIndices:qe=>gx(X.current[qe]),onMatch(qe){z?J.set("activeIndex",qe):ct(le.current[qe],Re(xe.none))},onTyping(qe){Se.current=qe}}),st=Ht.useMemo(()=>kt(xr.reference,br.reference,hr.reference,_o.reference,we),[_o.reference,xr.reference,br.reference,hr.reference,we]),rn=Ht.useMemo(()=>kt(Sd,xr.floating,br.floating,hr.floating),[xr.floating,br.floating,hr.floating]),pn=br.item??Qe,Ut=Ht.useMemo(()=>({props:pn,multiple:_,disabled:V,readOnly:m,isItemEqualToValue:R}),[pn,_,V,m,R]);J.useContextCallback("setValue",ct),J.useContextCallback("setOpen",io),J.useContextCallback("handleScrollArrowVisibility",so),J.useContextCallback("onOpenChangeComplete",x),a6(()=>{J.update({popupProps:rn,triggerProps:st,itemRoot:Ut})}),J.useSyncedValues({id:B,modal:h,multiple:_,disabled:V,readOnly:m,required:g,highlightItemOnHover:C,value:U,open:z,mounted:Ue,transitionStatus:G,popupProps:rn,triggerProps:st,itemRoot:Ut,items:w,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:R,openMethod:tt});let Wn=Ro(b,F.inputRef),Dn=_?void 0:$,Ti=Ht.useMemo(()=>!_||!Array.isArray(U)||!$?null:U.map(qe=>{let _t=Ga(qe,S);return(0,Ud.jsx)("input",{type:"hidden",form:l,name:$,value:_t,disabled:V},_t)}),[_,U,l,$,S,V]);return(0,Ud.jsxs)(Vk.Provider,{value:J,children:[(0,Ud.jsx)(Bk.Provider,{value:Yt,children:I}),(0,Ud.jsx)("input",{...F.getValidationProps(V,{onFocus(){J.state.triggerElement?.focus({focusVisible:!0})},onChange(qe){if(qe.nativeEvent.defaultPrevented||V||m)return;let _t=qe.currentTarget.value,Pt=Re(xe.none,qe.nativeEvent);function ko(){if(_)return;let Uo=_t.toLowerCase(),Pi=le.current.findIndex(yr=>Ga(yr,S).toLowerCase()===Uo||O_(yr,v).toLowerCase()===Uo);Pi===-1&&(Pi=le.current.findIndex((yr,td)=>{let hu=Q.current[td];return hu!=null&&hu.toLowerCase()===Uo}));let Is=le.current[Pi];Is!=null&&ct(Is,Pt)}J.set("forceMount",!0),queueMicrotask(ko)}}),id:B&&Dn==null?`${B}-hidden-input`:void 0,form:l,name:Dn,autoComplete:u,value:bt,disabled:V,required:g&&!(_&&dn),readOnly:m,ref:Wn,style:$?Nh:gd,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Ti]})}var Ht,Ud,r9=p(()=>{"use strict";"use client";Ht=c(H(),1);Ah();Hl();$n();l6();lk();uk();dh();Fe();dt();Ba();Rd();$t();Ko();mo();fo();pf();uf();NS();n9();Dt();Vt();DS();Us();$b();df();Ad();E_();Ex();Ir();Aa();cd();Ud=c(E(),1)});var i9,s9,a9=p(()=>{"use strict";"use client";i9=c(H(),1);Ye();fo();Xo();sk();z_();mo();s9=i9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=s;delete a.id;let d=At(),l=Ot(),u=l.useState("triggerElement"),f=l.useState("id"),m=E6(f),g=ax({id:m,fallbackControlId:u?.id??f,setLabelId(h){let y=typeof h=="function"?h(l.state.labelId):h;l.set("labelId",y)}});return ve("div",t,{ref:n,state:d.state,props:[g,s],stateAttributesMapping:fn})})});var H4e,F4e,l9,Hk=p(()=>{"use strict";Ce();H4e=We.popupOpen,F4e=We.pressed,l9="data-popup-side"});var Wd,Pie,Iie,d9,p9=p(()=>{"use strict";"use client";Wd=c(H(),1);yn();Gn();Ba();mo();fo();Xb();Mr();Ce();Xo();Ye();C6();js();Aa();Iu();Dt();Vt();uf();z_();Hk();Pie=400,Iie={...Q4,...fn,popupSide:e=>e?{[l9]:e}:null,value:()=>null},d9=Wd.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:a=!0,style:d,...l}=t,{setTouched:u,validationMode:f,validation:m,state:g,disabled:h}=At(),{labelId:y}=Xt(),b=Ot(),x=b.useState("readOnly"),w=b.useState("required"),_=b.useState("disabled"),v=h||_||s,S=b.useState("open"),R=b.useState("mounted"),C=b.useState("value"),I=b.useState("triggerProps"),P=b.useState("positionerElement"),L=b.useState("listElement"),k=b.useState("popupSide"),M=b.useState("id"),N=b.useState("labelId"),O=b.useState("hasSelectedValue"),T=R&&P?k:null,A=i??M,F=T6(y,N);Ya({id:i});let D=vt(P),B=Wd.useRef(null),V=Ld(v,B),{getButtonProps:$,buttonRef:U}=Go({disabled:v,native:a}),q=b.useStateSetter("triggerElement"),z=Rt(),W=Rt(),X=Rt();Wd.useEffect(()=>{if(S)return X.start(Pie,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{X.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},W.clear()},[S,b,W,X]);let Q=kt(I,{id:A,role:"combobox","aria-expanded":S,"aria-haspopup":"listbox","aria-controls":S?L?.id??Yl(P)?.id:void 0,"aria-labelledby":F,"aria-readonly":x||void 0,"aria-required":w||void 0,tabIndex:v?-1:0,onFocus(ye){V(!0),S&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,Re(xe.none,ye.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(ye){_e(P,ye.relatedTarget)||(u(!0),V(!1),f==="onBlur"&&m.commit(C))},onMouseDown(ye){if(S)return;let ke=Le(ye.currentTarget);function le(Se){if(!B.current)return;let ie=Se.target;_e(B.current,ie)||_e(D.current,ie)||R6(Se,B.current)||b.context.setOpen(!1,Re(xe.cancelOpen,Se))}W.start(0,()=>{ke.addEventListener("mouseup",le,{once:!0})})}},l,$),he=m.getValidationProps(v,Q);he.role="combobox";let te={...g,open:S,disabled:v,value:C,readOnly:x,popupSide:T,placeholder:!O};return ve("button",t,{ref:[n,B,U,q],state:te,stateAttributesMapping:Iie,props:he})})});var u9,Mie,f9,m9=p(()=>{"use strict";"use client";u9=c(H(),1);Ye();mo();$b();Mie={value:()=>null},f9=u9.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:a,...d}=t,l=Ot(),u=l.useState("value"),f=l.useState("items"),m=l.useState("itemToStringLabel"),g=l.useState("hasSelectedValue"),h=!g&&s!=null&&i==null,y=l.useState("hasNullItemLabel",h),b={value:u,placeholder:!g},x=null;return typeof i=="function"?x=i(u):i!=null?x=i:h&&!y?x=s:Array.isArray(u)?x=y6(u,f,m):x=L_(u,f,m),ve("span",t,{state:b,ref:[n,l.context.valueRef],props:[{children:x},d],stateAttributesMapping:Mie})})});var g9,h9,b9=p(()=>{"use strict";"use client";g9=c(H(),1);Ye();mo();Ce();h9=g9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l={open:Ot().useState("open")};return ve("span",t,{state:l,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:fd})})});var x9,y9,w9,v9=p(()=>{"use strict";"use client";x9=c(H(),1);Ko();mo();y9=c(E(),1),w9=x9.forwardRef(function(t,n){let o=Ot(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,y9.jsx)($u,{ref:n,...t}):null})});var S9,Nie,_9,k9=p(()=>{"use strict";"use client";S9=c(H(),1);mo();Ce();sn();Ye();Nie={...ri,...Eo},_9=S9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Ot(),d=a.useState("open"),l=a.useState("mounted"),u=a.useState("transitionStatus");return ve("div",t,{state:{open:d,transitionStatus:u},ref:n,props:[{role:"presentation",hidden:!l,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:Nie})})});function Ja(){let e=Px.useContext(Fk);if(!e)throw new Error(ot(59));return e}var Px,Fk,$d=p(()=>{"use strict";"use client";hn();Px=c(H(),1),Fk=Px.createContext(void 0)});function Gd(e,t){e&&Object.assign(e.style,t)}var Ix,Mx=p(()=>{"use strict";Ix={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var Or,yf,Aie,R9,C9=p(()=>{"use strict";"use client";Or=c(H(),1);jb();Fe();dt();mo();U0();$_();$d();R_();Ql();Mx();Dt();Vt();df();G_();Y6();yf=c(E(),1),Aie={position:"fixed"},R9=Or.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:a,align:d,sideOffset:l,alignOffset:u,collisionBoundary:f="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:h,disableAnchorTracking:y,alignItemWithTrigger:b=!0,collisionAvoidance:x=PM,style:w,..._}=t,v=Ot(),S=Tx(),R=v.useState("open"),C=v.useState("mounted"),I=v.useState("modal"),P=v.useState("value"),L=v.useState("openMethod"),k=v.useState("positionerElement"),M=v.useState("triggerElement"),N=v.useState("isItemEqualToValue"),O=v.useState("transitionStatus"),T=Or.useRef(null),A=Or.useRef(null),[F,D]=Or.useState(b),B=C&&F&&L!=="touch";!C&&F!==b&&D(b),Or.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>B),q6((B||I)&&R,L==="touch",k,M);let V=ex({anchor:o,floatingRootContext:S,positionMethod:s,mounted:C,side:a,sideOffset:l,align:d,alignOffset:u,arrowPadding:g,collisionBoundary:f,collisionPadding:m,sticky:h,disableAnchorTracking:y??B,collisionAvoidance:x,keepMounted:!0}),$=B?"none":V.side,U=B?Aie:V.positionerStyles,q={open:R,side:$,align:V.align,anchorHidden:V.anchorHidden};K(()=>{v.set("popupSide",V.side)},[v,V.side]);let z=v.useStateSetter("positionerElement"),W=nx(t,q,{styles:U,transitionStatus:O,props:_,refs:[n,z],hidden:!C,inert:!R}),X=Or.useRef(0),Q=oe(te=>{if(v.context.valuesRef.current.length===0)return;let ye=X.current;X.current=te.size;let ke=Re(xe.none);if(ye!==0&&!v.state.multiple&&P!==null&&cf(v.context.valuesRef.current,P,N)===-1){let Se=v.context.initialValueRef.current,ue=Se!=null&&cf(v.context.valuesRef.current,Se,N)!==-1?Se:null;v.context.setValue(ue,ke),ue===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(ye!==0&&v.state.multiple&&Array.isArray(P)){let le=P.filter(Se=>cf(v.context.valuesRef.current,Se,N)!==-1);le.length!==P.length&&(v.context.setValue(le,ke),le.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(R&&B){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let le={height:""};Gd(k,le),Gd(v.context.popupRef.current,le)}}),he=Or.useMemo(()=>({...V,side:$,alignItemWithTriggerActive:B,setControlledAlignItemWithTrigger:D,scrollUpArrowRef:T,scrollDownArrowRef:A}),[V,$,B,D]);return(0,yf.jsx)(uh,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:Q,children:(0,yf.jsxs)(Fk.Provider,{value:he,children:[C&&I&&(0,yf.jsx)(zb,{inert:Nd(!R),cutout:M}),W]})})})});var jk,zk=p(()=>{"use strict";jk="--transform-origin"});function T9(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Nx(e){return Fd(e.scrollHeight,e.clientHeight)}function P9(e){return ef.getScale(e)}function wf(e,t,n){return e/n[t]}function Ax(e,t){return Ds({x:wf(e.x,"x",t),y:wf(e.y,"y",t),width:wf(e.width,"x",t),height:wf(e.height,"y",t)})}function Lie(e){let{style:t}=e,n={};for(let[o,r]of I9)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of I9){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var Lr,Ox,Oie,M9,I9,N9=p(()=>{"use strict";"use client";Lr=c(H(),1);Vs();Bi();Rr();dt();yn();Fe();Ni();Rk();Ko();mo();Ce();$d();Dk();sn();La();Ye();Mx();Dt();Vt();F8();of();tx();Ex();TO();Od();zk();Ox=c(E(),1),Oie={...ri,...Eo},M9=Lr.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...a}=t,d=Ot(),l=d.useState("multiple"),u=d.useState("readOnly"),f=d.useState("highlightItemOnHover"),m=Tx(),{side:g,align:h,alignItemWithTriggerActive:y,isPositioned:b,setControlledAlignItemWithTrigger:x}=Ja(),w=H8(!0)!=null,_=qi(),{nonce:v,disableStyleElements:S}=EO(),R=d.useState("id"),C=d.useState("open"),I=d.useState("openMethod"),P=d.useState("mounted"),L=d.useState("popupProps"),k=d.useState("transitionStatus"),M=d.useState("triggerElement"),N=d.useState("positionerElement"),O=d.useState("listElement"),T=Lr.useRef(!1),A=Lr.useRef(!1),F=Lr.useRef({}),D=lo(),B=oe(q=>{if(!N||!d.context.popupRef.current||!A.current)return;let z=N.style.top==="0px",W=N.style.bottom==="0px";if(T.current||!y||!z&&!W){d.context.handleScrollArrowVisibility(q);return}let X=P9(N),Q=wf(N.getBoundingClientRect().height,"y",X),he=Le(N),te=nt(N),ye=te.getComputedStyle(N),ke=parseFloat(ye.marginTop),le=parseFloat(ye.marginBottom),Se=T9(te.getComputedStyle(d.context.popupRef.current)),ie=Math.min(he.documentElement.clientHeight-ke-le,Se),ue=q.scrollTop,de=Nx(q),Y=null,fe=pe=>{N.style.height=`${pe}px`},Z=z?de-ue:ue,we=Math.min(Q+Z,ie);if(Z<=Jo){let pe=cc(Z,0,ie-Q);pe>0&&fe(Q+pe),q.scrollTop=z?de:0,ie-(Q+pe)<=Jo&&(T.current=!0),d.context.handleScrollArrowVisibility(q);return}if(ie-we>Jo)Y=z?1/0:0;else if(W&&ue<de){let pe=Q+Z-ie;Y=ue-(Z-pe)}let J=Math.ceil(we);if(J!==0&&fe(J),Y!=null){let pe=cc(Y,0,Nx(q));Math.abs(q.scrollTop-pe)>Jo&&(q.scrollTop=pe)}J>=ie-Jo&&(T.current=!0),d.context.handleScrollArrowVisibility(q)});Lr.useImperativeHandle(d.context.scrollHandlerRef,()=>B,[B]),Co({open:C,ref:d.context.popupRef,onComplete(){C&&d.context.onOpenChangeComplete(!0)}});let V={open:C,transitionStatus:k,side:g,align:h};K(()=>{!N||!d.context.popupRef.current||Object.keys(F.current).length||(F.current={top:N.style.top||"0",left:N.style.left||"0",right:N.style.right,height:N.style.height,bottom:N.style.bottom,minHeight:N.style.minHeight,maxHeight:N.style.maxHeight,marginTop:N.style.marginTop,marginBottom:N.style.marginBottom})},[d,N]),K(()=>{C||y||(A.current=!1,T.current=!1,Gd(N,F.current))},[C,y,N]),K(()=>{let q=d.context.popupRef.current;if(!C||!M||!N||!q||y&&!b||d.state.transitionStatus==="ending")return;if(A.current=!0,q.style.removeProperty(jk),!y){D.request(()=>d.context.handleScrollArrowVisibility(O||q));return}let z=Lie(q);try{let W=d.context.selectedItemTextRef.current;W?.isConnected||(W=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let X=d.context.valueRef.current,Q=nt(N),he=Q.getComputedStyle(N),te=Q.getComputedStyle(q),ye=Le(M),ke=P9(M),le=Ax(M.getBoundingClientRect(),ke),Se=Ax(N.getBoundingClientRect(),ke),ie=le.height,ue=O||q,de=ue.scrollHeight,Y=parseFloat(te.borderBottomWidth),fe=parseFloat(he.marginTop)||10,Z=parseFloat(he.marginBottom)||10,we=parseFloat(he.minHeight)||100,J=T9(te),pe=5,Ae=5,Ue=20,G=ye.documentElement.clientHeight-fe-Z,re=ye.documentElement.clientWidth,se=G-le.bottom+ie,ne,ge=_==="rtl"?le.right-Se.width:le.left,Ze=0;if(W&&X){let Yt=Ax(X.getBoundingClientRect(),ke);ne=Ax(W.getBoundingClientRect(),ke),ge=Se.left+(_==="rtl"?Yt.right-ne.right:Yt.left-ne.left);let _o=Yt.top-le.top+Yt.height/2;Ze=ne.top-Se.top+ne.height/2-_o}let ut=se+Ze+Z+Y,tt=Math.min(G,ut),bt=G-fe-Z,cn=ut-tt,zo=re-Ae;N.style.left=`${cc(ge,pe,zo-Se.width)}px`,N.style.height=`${tt}px`,N.style.maxHeight="none",N.style.marginTop=`${fe}px`,N.style.marginBottom=`${Z}px`,q.style.height="100%";let So=Nx(ue),dn=cn>=So-Jo;dn&&(tt=Math.min(G,Se.height)-(cn-So));let io=le.top<Ue||le.bottom>G-Ue||Math.ceil(tt)+Jo<Math.min(de,we),ct=(Q.visualViewport?.scale??1)!==1&&St.engine.webkit;if(io||ct){Gd(N,F.current),x(!1);return}let so=Math.max(we,tt);if(dn){let Yt=Math.max(0,G-ut);N.style.top=Se.height>=bt?"0":`${Yt}px`,N.style.height=`${tt}px`,ue.scrollTop=Nx(ue)}else N.style.bottom="0",ue.scrollTop=cn;if(ne){let Yt=Se.top,_o=Se.height,hr=ne.top+ne.height/2,br=cc(_o>0?(hr-Yt)/_o*100:50,0,100);q.style.setProperty(jk,`50% ${br}%`)}(so===G||tt>=J)&&(T.current=!0),d.context.handleScrollArrowVisibility(ue),f&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{z()}},[d,C,N,M,y,x,D,O,f,_,b]),Lr.useEffect(()=>{if(!y||!N||!C)return;let q=nt(N);function z(W){d.context.setOpen(!1,Re(xe.windowResize,W))}return Ve(q,"resize",z)},[d,y,N,C]);let $={...O?{role:"presentation"}:{role:"listbox","aria-multiselectable":l||void 0,"aria-readonly":u||void 0,id:`${R}-list`},onKeyDown(q){w&&Md.has(q.key)&&q.stopPropagation()},onScroll(q){O||B(q.currentTarget)},...y&&{style:O?{height:"100%"}:Ix},className:!O&&y?xf.className:void 0},U=ve("div",t,{ref:[n,d.context.popupRef],state:V,stateAttributesMapping:Oie,props:[L,$,Vd(k),a]});return(0,Ox.jsxs)(Lr.Fragment,{children:[!S&&xf.getElement(v),(0,Ox.jsx)(qu,{context:m,modal:!1,disabled:!P,openInteractionType:I,returnFocus:s,restoreFocus:!0,children:U})]})});I9=[["transform","none"],["scale","1"],["translate","0 0"]]});var A9,O9,L9=p(()=>{"use strict";"use client";A9=c(H(),1);mo();$d();Ye();Dk();Mx();O9=A9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Ot(),d=a.useState("multiple"),l=a.useState("readOnly"),{alignItemWithTriggerActive:u}=Ja(),f=a.useState("hasScrollArrows"),m=a.useState("openMethod"),h={id:`${a.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":l||void 0,onScroll(b){a.context.scrollHandlerRef.current?.(b.currentTarget)},...u&&{style:Ix},className:f&&m!=="touch"?xf.className:void 0},y=a.useStateSetter("listElement");return ve("div",t,{ref:[n,y],props:[h,s]})})});function Dx(){let e=Lx.useContext(Uk);if(!e)throw new Error(ot(57));return e}var Lx,Uk,Vx=p(()=>{"use strict";"use client";hn();Lx=c(H(),1),Uk=Lx.createContext(void 0)});var li,D9,V9,B9=p(()=>{"use strict";"use client";li=c(H(),1);Fe();mo();b4();Ye();Vx();Iu();Dt();Vt();df();Cr();D9=c(E(),1),V9=li.memo(li.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:a,disabled:d=!1,nativeButton:l=!1,...u}=t,f=li.useRef(null),m=h4({guess:!0,label:a,textRef:f}),g=Ot(),{props:h,multiple:y,disabled:b,readOnly:x,isItemEqualToValue:w}=g.useState("itemRoot"),_=b||d,v=g.useState("isActive",m.index),S=g.useState("open"),R=g.useState("isSelected",s),C=g.useState("isSelectedByFocus",m.index),I=m.index,P=li.useRef(null);K(()=>{let V=g.context.valuesRef.current;return V[I]=s,()=>{delete V[I]}},[I,s,g]),K(()=>{let V=g.state.value,$=g.state.selectedIndex,U=$,q;y&&Array.isArray(V)?(U=u6(I,s,g.context.valuesRef.current,V,w,$),q=U===I,I===$&&!q&&(g.context.selectedItemTextRef.current=null)):(q=V!==void 0&&zs(s,V,w),q&&(U=I)),g.set("selectedIndex",U),q&&f.current&&(g.context.selectedItemTextRef.current=f.current)},[I,y,w,g,s]);let L=li.useRef("mouse"),k=li.useRef(!1),{getButtonProps:M,buttonRef:N}=Go({disabled:_,focusableWhenDisabled:!0,native:l,composite:!0}),O={disabled:_,selected:R,highlighted:v};function T(V){if(b||x)return;let $=g.state.value;if(y){let U=Array.isArray($)?$:[],q=R?f6(U,s,w):[...U,s];g.context.setValue(q,Re(xe.itemPress,V))}else g.context.setValue(s,Re(xe.itemPress,V)),g.context.setOpen(!1,Re(xe.itemPress,V))}function A(){g.context.selectionRef.current.dragY=0}let F={role:"option","aria-selected":R,tabIndex:S&&v?0:-1,onKeyDown(V){g.set("activeIndex",I),V.key===" "&&g.context.typingRef.current&&V.preventDefault()},onClick(V){let $=L.current!=="touch",U=V.nativeEvent.pointerType,q=$&&Hi(V.nativeEvent)&&(U!==void 0||v),z=$&&!q&&!k.current;k.current=!1,!(_||z)&&T(V.nativeEvent)},onPointerEnter(V){L.current=V.pointerType},onPointerMove(V){if(V.pointerType==="mouse"&&V.buttons===1){let $=g.context.selectionRef.current;$.dragY+=V.movementY,$.dragY**2>=64&&($.allowUnselectedMouseUp=!0)}},onPointerDown(V){L.current=V.pointerType,k.current=!0,A()},onMouseUp(){if(A(),_||L.current==="touch"||k.current)return;let V=!g.context.selectionRef.current.allowSelectedMouseUp&&R,$=!g.context.selectionRef.current.allowUnselectedMouseUp&&!R;V||$||(k.current=!0,P.current?.click(),k.current=!1)}},D=ve("div",t,{ref:[N,n,m.ref,P],state:O,props:[h,F,u,M]}),B=li.useMemo(()=>({selected:R,index:I,textRef:f,selectedByFocus:C}),[R,I,f,C]);return(0,D9.jsx)(Uk.Provider,{value:B,children:D})}))});var H9,F9,j9,z9=p(()=>{"use strict";"use client";H9=c(H(),1);Vx();N8();F9=c(E(),1),j9=H9.forwardRef(function(t,n){let{selected:o}=Dx();return t.keepMounted||o?(0,F9.jsx)(M8,{...t,selected:o,ref:n}):null})});var qd,U9,W9=p(()=>{"use strict";"use client";qd=c(H(),1);mo();Vx();Ye();U9=qd.memo(qd.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=Dx(),s=Ot(),{render:a,className:d,style:l,...u}=t,f=qd.useCallback(g=>{g&&(o===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,o,i]);return ve("div",t,{ref:[f,n,r],props:u})}))});var $9,G9,q9=p(()=>{"use strict";"use client";$9=c(H(),1);$d();mo();Ce();Ye();G9=$9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Ot(),{side:d,align:l,arrowRef:u,arrowStyles:f,arrowUncentered:m,alignItemWithTriggerActive:g}=Ja(),y={open:a.useState("open"),side:d,align:l,uncentered:m},b=ve("div",t,{state:y,ref:[u,n],props:[{style:f,"aria-hidden":!0},s],stateAttributesMapping:md});return g?null:b})});function Die(e,t,n,o,r,i){if(t){let u=0,f=n+r-Jo;for(let h=0;h<e.length;h+=1){let y=e[h];if(y&&y.offsetTop>=f){u=h;break}}let m=Math.max(0,u-1),g=e[m];return m<u&&g?jd(g.offsetTop-r,i):0}let s=e.length-1,a=n+o-r+Jo;for(let u=0;u<e.length;u+=1){let f=e[u];if(f&&f.offsetTop+f.offsetHeight>a){s=Math.max(0,u-1);break}}let d=Math.min(e.length-1,s+1),l=e[d];return d>s&&l?jd(l.offsetTop+l.offsetHeight-o+r,i):i}var Y9,Bx,Wk=p(()=>{"use strict";"use client";Y9=c(H(),1);Gn();Fe();mo();$d();ld();La();Ye();sn();Ex();Bx=Y9.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:a,...d}=t,l=s==="up",u=Ot(),{side:f,scrollDownArrowRef:m,scrollUpArrowRef:g}=Ja(),h=l?"scrollUpArrowVisible":"scrollDownArrowVisible",y=u.useState(h),b=u.useState("openMethod"),x=y&&b!=="touch",w=Rt(),_=l?g:m,{mounted:v,transitionStatus:S,setMounted:R}=Ai(x);K(()=>(u.context.scrollArrowsMountedCountRef.current+=1,u.set("hasScrollArrows",!0),()=>{u.context.scrollArrowsMountedCountRef.current=Math.max(0,u.context.scrollArrowsMountedCountRef.current-1),u.context.scrollArrowsMountedCountRef.current===0&&u.set("hasScrollArrows",!1)}),[u]),Co({open:x,ref:_,onComplete(){x||R(!1)}});let P=ve("div",t,{ref:[n,_],state:{direction:s,visible:x,side:f,transitionStatus:S},props:[{"aria-hidden":!0,children:l?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(k){if(k.movementX===0&&k.movementY===0||w.isStarted())return;u.set("activeIndex",null);function M(){let N=u.state.listElement??u.context.popupRef.current;if(!N)return;u.set("activeIndex",null),u.context.handleScrollArrowVisibility(N);let O=Fd(N.scrollHeight,N.clientHeight),T=jd(N.scrollTop,O),A=T===(l?0:O),F=u.context.listRef.current;if(T!==N.scrollTop&&(N.scrollTop=T),A){w.clear();return}if(F.length>0){let D=_.current?.offsetHeight||0;N.scrollTop=Die(F,l,T,N.clientHeight,D,O)}w.start(40,M)}w.start(40,M)},onMouseLeave(){w.clear()}},d],stateAttributesMapping:Eo});return v||a?P:null})});var K9,X9,Z9,J9=p(()=>{"use strict";"use client";K9=c(H(),1);Wk();X9=c(E(),1),Z9=K9.forwardRef(function(t,n){return(0,X9.jsx)(Bx,{...t,ref:n,direction:"down"})})});var Q9,eD,tD,nD=p(()=>{"use strict";"use client";Q9=c(H(),1);Wk();eD=c(E(),1),tD=Q9.forwardRef(function(t,n){return(0,eD.jsx)(Bx,{...t,ref:n,direction:"up"})})});function oD(){let e=Hx.useContext($k);if(e===void 0)throw new Error(ot(56));return e}var Hx,$k,Gk=p(()=>{"use strict";"use client";hn();Hx=c(H(),1),$k=Hx.createContext(void 0)});var Yd,rD,iD,sD=p(()=>{"use strict";"use client";Yd=c(H(),1);Gk();Ye();rD=c(E(),1),iD=Yd.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[a,d]=Yd.useState(),l=Yd.useMemo(()=>({labelId:a,setLabelId:d}),[a,d]),u=ve("div",t,{ref:n,props:[{role:"group","aria-labelledby":a},s]});return(0,rD.jsx)($k.Provider,{value:l,children:u})})});var aD,lD,cD=p(()=>{"use strict";"use client";aD=c(H(),1);Fe();To();Gk();Ye();lD=aD.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,{setLabelId:d}=oD(),l=Mt(s);return K(()=>(d(l),()=>{d(f=>f===l?void 0:f)}),[l,d]),ve("div",t,{ref:n,props:[{id:l,"aria-hidden":!0},a]})})});var dD,pD=p(()=>{"use strict";"use client";Z6();dD=X6});var rt={};Wt(rt,{Arrow:()=>G9,Backdrop:()=>_9,Group:()=>iD,GroupLabel:()=>lD,Icon:()=>h9,Item:()=>V9,ItemIndicator:()=>j9,ItemText:()=>U9,Label:()=>s9,List:()=>O9,Popup:()=>M9,Portal:()=>w9,Positioner:()=>R9,Root:()=>o9,ScrollDownArrow:()=>Z9,ScrollUpArrow:()=>tD,Separator:()=>dD,Trigger:()=>d9,Value:()=>f9});var uD=p(()=>{"use strict";r9();a9();p9();m9();b9();v9();k9();C9();N9();L9();B9();z9();W9();q9();J9();nD();sD();cD();pD()});var fD=p(()=>{"use strict"});var DAe,mD=p(()=>{"use strict";Ce();DAe=We.popupOpen});var BAe,HAe,FAe,jAe,gD=p(()=>{"use strict";Ce();BAe=j.open,HAe=j.closed,FAe=j.startingStyle,jAe=j.endingStyle});var UAe,WAe,$Ae,GAe,qAe,hD=p(()=>{"use strict";Ce();UAe=j.open,WAe=j.closed,$Ae=j.anchorHidden,GAe=j.side,qAe=j.align});var KAe,XAe,ZAe,JAe,QAe,e6e,bD=p(()=>{"use strict";Ce();KAe=j.open,XAe=j.closed,ZAe=j.startingStyle,JAe=j.endingStyle,QAe=j.side,e6e=j.align});var xD=p(()=>{"use strict"});var n6e,o6e,yD=p(()=>{"use strict";sn();n6e=ze.startingStyle,o6e=ze.endingStyle});var i6e,s6e,a6e,l6e,wD=p(()=>{"use strict";Ce();i6e=j.open,s6e=j.closed,a6e=j.side,l6e=j.align});var d6e,p6e,u6e,vD=p(()=>{"use strict";Ce();d6e=j.startingStyle,p6e=j.endingStyle,u6e=j.side});var m6e,g6e,h6e,SD=p(()=>{"use strict";Ce();m6e=j.startingStyle,g6e=j.endingStyle,h6e=j.side});var Jn=p(()=>{"use strict";uD();Hk();fD();mD();gD();zk();hD();bD();xD();yD();wD();vD();SD();Ka()});var _D=p(()=>{"use strict";Ka()});var kD=p(()=>{"use strict"});var RD=p(()=>{"use strict"});var CD=p(()=>{"use strict"});var ED=p(()=>{"use strict"});var TD=p(()=>{"use strict"});var PD=p(()=>{"use strict"});var ID=p(()=>{"use strict"});var MD=p(()=>{"use strict";RD();CD();ED();TD();PD();kD();ID()});function ND(){let e=Fx.useContext(qk);if(e===void 0)throw new Error(ot(63));return e}var Fx,qk,Yk=p(()=>{"use strict";"use client";hn();Fx=c(H(),1),qk=Fx.createContext(void 0)});var AD,OD,Kk=p(()=>{"use strict";AD="data-checked",OD="data-unchecked"});var jx,Xk=p(()=>{"use strict";Xo();Kk();jx={...fn,checked(e){return e?{[AD]:""}:{[OD]:""}}}});var uc,vf,DD,VD=p(()=>{"use strict";"use client";uc=c(H(),1);dh();Hl();Fe();Ah();$t();Ye();To();Iu();Yk();Xk();Y0();fo();Xb();pf();Us();Mr();h8();uf();Dt();Vt();Ad();vf=c(E(),1),DD=uc.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:a,id:d,inputRef:l,name:u,nativeButton:f=!1,onCheckedChange:m,readOnly:g=!1,required:h=!1,disabled:y=!1,render:b,uncheckedValue:x,value:w,style:_,...v}=t,{clearErrors:S}=Xn(),{state:R,setTouched:C,setDirty:I,validityData:P,setFilled:L,validationMode:k,disabled:M,name:N,validation:O}=At(),{labelId:T}=Xt(),A=M||y,F=N??u,D=uc.useRef(null),B=Ro(D,l,O.inputRef),V=uc.useRef(null),$=Ld(A,V),U=Mt(),q=Ya({id:d}),z=f?void 0:q,[W,X]=zl({controlled:o,default:!!i,name:"Switch",state:"checked"});qa(V,U,W,void 0,!A,u),K(()=>{L(W)},[W,L]),Gi(W,()=>{S(F),I(W!==P.initialValue),O.change(W)});let{getButtonProps:Q,buttonRef:he}=Go({disabled:A,native:f}),te=g8(s,T,D,!f,z,v["aria-label"]),ye={id:f?q:U,role:"switch","aria-checked":W,"aria-readonly":g||void 0,"aria-required":h||void 0,"aria-labelledby":te,onFocus(){$(!0)},onBlur(){let ie=D.current;!ie||A||(C(!0),$(!1),k==="onBlur"&&O.commit(ie.checked))},onClick(ie){if(g||A)return;ie.preventDefault();let ue=D.current;ue&&dd(ue,ie)}},ke={...O.getValidationProps(A),checked:W,disabled:A,form:a,id:z,name:F,required:h,style:F?Nh:gd,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:B,onChange(ie){if(ie.nativeEvent.defaultPrevented)return;if(g){ie.preventDefault();return}let ue=ie.currentTarget.checked,de=Re(xe.none,ie.nativeEvent);m?.(ue,de),!de.isCanceled&&X(ue)},onClick(ie){ie.stopPropagation()},onFocus(){V.current?.focus()},...w!==void 0?{value:w}:Qe},le=uc.useMemo(()=>({...R,checked:W,disabled:A,readOnly:g,required:h}),[R,W,A,g,h]),Se=ve("span",t,{state:le,ref:[n,V,he],props:[ye,v,Q,ie=>O.getValidationProps(A,ie)],stateAttributesMapping:jx});return(0,vf.jsxs)(qk.Provider,{value:le,children:[Se,!W&&F&&x!==void 0&&(0,vf.jsx)("input",{type:"hidden",form:a,name:F,value:x,disabled:A}),(0,vf.jsx)("input",{...ke,suppressHydrationWarning:!0})]})})});var BD,HD,FD=p(()=>{"use strict";"use client";BD=c(H(),1);Yk();Ye();Xk();HD=BD.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=ND();return ve("span",t,{state:a,ref:n,stateAttributesMapping:jx,props:s})})});var Sf={};Wt(Sf,{Root:()=>DD,Thumb:()=>HD});var jD=p(()=>{"use strict";VD();FD()});var zD=p(()=>{"use strict"});var Zk=p(()=>{"use strict";jD();Kk();zD()});var UD=p(()=>{"use strict"});var WD=p(()=>{"use strict"});var e8e,t8e,$D=p(()=>{"use strict";sn();e8e=ze.startingStyle,t8e=ze.endingStyle});var GD=p(()=>{"use strict"});var qD=p(()=>{"use strict"});var YD=p(()=>{"use strict"});var KD=p(()=>{"use strict"});var XD=p(()=>{"use strict";GD();UD();qD();WD();YD();$D();KD()});var ZD=p(()=>{"use strict"});var JD=p(()=>{"use strict"});var r8e,i8e,QD=p(()=>{"use strict";sn();r8e=ze.startingStyle,i8e=ze.endingStyle});var e3=p(()=>{"use strict"});var t3=p(()=>{"use strict"});var n3=p(()=>{"use strict"});var o3=p(()=>{"use strict"});var r3=p(()=>{"use strict"});var i3=p(()=>{"use strict"});var s3=p(()=>{"use strict"});var a3=p(()=>{"use strict"});var a8e,l8e,c8e,l3=p(()=>{"use strict";Ce();a8e=j.anchorHidden,l8e=j.side,c8e=j.align});var p8e,u8e,c3=p(()=>{"use strict";Ce();p8e=j.side,u8e=j.align});var d3=p(()=>{"use strict";e3();ZD();t3();JD();QD();n3();o3();r3();i3();s3();a3();l3();c3()});var p3=p(()=>{"use strict"});var u3=p(()=>{"use strict";p3()});var f3=p(()=>{"use strict"});var m3=p(()=>{"use strict";f3()});var g3=p(()=>{"use strict"});var h3=p(()=>{"use strict"});var b3=p(()=>{"use strict"});var x3=p(()=>{"use strict"});var y3=p(()=>{"use strict"});var w3=p(()=>{"use strict"});var v3=p(()=>{"use strict"});var S3=p(()=>{"use strict";g3();h3();b3();x3();y3();w3();v3()});function Dr(e){let t=zx.useContext(Jk);if(t===void 0&&!e)throw new Error(ot(72));return t}var zx,Jk,Qa=p(()=>{"use strict";"use client";hn();zx=c(H(),1),Jk=zx.createContext(void 0)});function R3(){let e=new Ui,t=new Id(Object.freeze(C3(void 0,e)),Object.freeze(E3(e)),k3);return Object.assign(t,{setOpen:Je,cancelPendingOpen:Je})}function C3(e,t,n,o=!1){return{...db(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function E3(e){return{popupRef:_3.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var _3,k3,Ux,Qk=p(()=>{"use strict";_3=c(H(),1);Rd();$t();Dt();Vt();h_();Ir();k3={...pb,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Ux=class extends Pr{constructor(t,n,o){let r=new Ui;super(C3(t,r,n,o),E3(r),k3)}setOpen=(t,n)=>{XM(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,Re(xe.triggerPress,t))}}});function Ise({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=nc(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=IS(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=Kd.useMemo(()=>kt(i.reference,r.reference),[i.reference,r.reference]);return tb(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Qe}),null}var Kd,_f,T3,P3=p(()=>{"use strict";"use client";Kd=c(H(),1);kd();$t();Fe();Qa();Ko();Dt();Ir();Aa();Qk();Vt();_f=c(E(),1),T3=Ju(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:d,onOpenChangeComplete:l,handle:u,triggerId:f,defaultTriggerId:m=null,children:g}=t,h=Xh((k,M)=>new Ux({open:o,openProp:r,activeTriggerId:m,triggerIdProp:f},k,M));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",f),h.useContextCallback("onOpenChange",d),h.useContextCallback("onOpenChangeComplete",l);let y=h.useState("open"),b=!n&&y,x=h.useState("activeTriggerId"),w=h.useState("mounted"),_=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),Qh(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:S}=eb(b,h),R=h.useState("isInstantPhase"),C=h.useState("instantType"),I=h.useState("lastOpenChangeReason"),P=Kd.useRef(null);K(()=>{y&&n&&h.setOpen(!1,Re(xe.disabled))},[y,n,h]),K(()=>{S==="ending"&&I===xe.none||S!=="ending"&&R?(C!=="delay"&&(P.current=C),h.set("instantType","delay")):P.current!==null&&(h.set("instantType",P.current),P.current=null)},[S,R,I,C,h]),K(()=>{b&&x==null&&h.set("payload",void 0)},[h,x,b]),Kd.useImperativeHandle(a,()=>({unmount:v,close:()=>h.setOpen(!1,Re(xe.imperativeAction))}),[v,h]);let L=b||w||!n&&s!=="none";return(0,_f.jsxs)(Jk.Provider,{value:h,children:[u&&(0,_f.jsx)(Zh,{handle:u,store:h}),L&&(0,_f.jsx)(Ise,{store:h,disabled:n,trackCursorAxis:s}),typeof g=="function"?g({payload:_}):g]})})});function I3(){return Wx.useContext(eR)}var Wx,eR,tR=p(()=>{"use strict";"use client";Wx=c(H(),1),eR=Wx.createContext(void 0)});function N3(e){let t=mt(e);return je(t)?t:null}var $x,M3,A3,O3=p(()=>{"use strict";"use client";hn();$x=c(H(),1);Nt();kd();Gn();Ba();Qa();Ce();Ye();Ir();To();tR();Ko();po();Cr();Dt();Vt();gb();Du();Ph();M3="data-base-ui-tooltip-trigger";A3=rb(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:d,delay:l,closeOnClick:u=!0,closeDelay:f,id:m,...g}=t,h=Dr(!0),b=ub(s)??h;if(!b)throw new Error(ot(82));let x=Mt(m),w=b.useState("isTriggerActive",x),_=b.useState("isOpenedByTrigger",x),v=b.useState("floatingRootContext"),S=$x.useRef(null),R=f??0,{registerTrigger:C,isMountedByThisTrigger:I}=Jh(x,S,b,{payload:a,closeOnClick:u,closeDelay:R}),P=I3(),{activeIdRef:L,delayRef:k,isInstantPhase:M,hasProvider:N}=bS(v,{open:_}),O=Td(v);b.useSyncedValue("isInstantPhase",M);let T=b.useState("disabled"),A=d??T,F=vt(A),D=b.useState("trackCursorAxis"),B=b.useState("disableHoverablePopup"),V=$x.useRef(!1),$=Rt(),U=$x.useRef(void 0);function q(){return N&&L.current!=null?0:l??P??600}function z(le){let Se=S.current;if(!Se||!le)return!1;let ie=oi(le,`[${M3}]`);return ie!==null&&ie!==Se&&_e(Se,ie)}function W(le){let Se=z(le);return V.current=Se,Se&&(O.openChangeTimeout.clear(),O.restTimeout.clear(),O.restTimeoutPending=!1,$.clear()),Se}let X=QS(v,{enabled:!A,mouseOnly:!0,move:!1,handleClose:!B&&D!=="both"?o_():null,restMs:q,delay(){return f==null&&N?{close:ii(k.current,"close")}:{close:R}},triggerElementRef:S,isActiveTrigger:w,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!V.current}}),Q=KS(v,{enabled:!A}).reference,he=le=>{let Se=V.current,ie=N3(le),ue=W(ie),de=S.current,Y=de&&ie&&_e(de,ie);if(ue&&b.select("open")&&b.select("lastOpenChangeReason")===xe.triggerHover){b.setOpen(!1,Re(xe.triggerHover,le));return}if(Se&&!ue&&Y&&!F.current&&!b.select("open")&&de&&qo(U.current)){let fe=()=>{!V.current&&!F.current&&!b.select("open")&&b.setOpen(!0,Re(xe.triggerHover,le,de))},Z=q();Z===0?($.clear(),fe()):$.start(Z,fe)}},te=b.useState("appliedTriggerProps",I||D!=="none");return ve("button",t,{state:{open:_},ref:[n,C,S],props:[X,Q,te,{onMouseOver(le){he(le.nativeEvent)},onFocus(le){z(N3(le.nativeEvent))&&le.preventBaseUIHandler()},onMouseLeave(){V.current=!1,$.clear(),U.current=void 0},onPointerEnter(le){U.current=le.pointerType},onPointerDown(le){U.current=le.pointerType,b.set("closeOnClick",u),u&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},onClick(le){u&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},id:x,[Ou]:A?"":void 0,[M3]:A?void 0:""},g],stateAttributesMapping:fd})})});function L3(){let e=Gx.useContext(nR);if(e===void 0)throw new Error(ot(70));return e}var Gx,nR,oR=p(()=>{"use strict";"use client";hn();Gx=c(H(),1),nR=Gx.createContext(void 0)});var D3,rR,V3,B3=p(()=>{"use strict";"use client";D3=c(H(),1);Qa();oR();xL();rR=c(E(),1),V3=D3.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Dr().useState("mounted")||o?(0,rR.jsx)(nR.Provider,{value:o,children:(0,rR.jsx)(bL,{ref:n,...r})}):null})});function Xd(){let e=qx.useContext(iR);if(e===void 0)throw new Error(ot(71));return e}var qx,iR,kf=p(()=>{"use strict";"use client";hn();qx=c(H(),1),iR=qx.createContext(void 0)});var Yx,H3,F3,j3=p(()=>{"use strict";"use client";Yx=c(H(),1);Qa();kf();$_();oR();Ql();G_();H3=c(E(),1),F3=Yx.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:d="center",sideOffset:l=0,alignOffset:u=0,collisionBoundary:f="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:h=!1,disableAnchorTracking:y=!1,collisionAvoidance:b=IM,style:x,...w}=t,_=Dr(),v=L3(),S=_.useState("open"),R=_.useState("mounted"),C=_.useState("trackCursorAxis"),I=_.useState("disableHoverablePopup"),P=_.useState("floatingRootContext"),L=_.useState("instantType"),k=_.useState("transitionStatus"),M=_.useState("adaptiveOrigin"),N=ex({anchor:i,positionMethod:s,floatingRootContext:P,mounted:R,side:a,sideOffset:l,align:d,alignOffset:u,collisionBoundary:f,collisionPadding:m,sticky:h,arrowPadding:g,disableAnchorTracking:y,keepMounted:v,collisionAvoidance:b,adaptiveOrigin:M}),O=Yx.useMemo(()=>({open:S,side:N.side,align:N.align,anchorHidden:N.anchorHidden,instant:C!=="none"?"tracking-cursor":L}),[S,N.side,N.align,N.anchorHidden,C,L]),T=nx(t,O,{styles:N.positionerStyles,transitionStatus:k,props:w,refs:[n,_.useStateSetter("positionerElement")],hidden:!R,inert:!S||C==="both"||I});return(0,H3.jsx)(iR.Provider,{value:N,children:T})})});var z3,U3,W3=p(()=>{"use strict";"use client";z3=c(H(),1);Qa();kf();Ce();La();Ye();tx();Ko();Ir();U3=z3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Dr(),{side:d,align:l}=Xd(),u=a.useState("open"),f=a.useState("instantType"),m=a.useState("transitionStatus"),g=a.useState("popupProps"),h=a.useState("floatingRootContext"),y=a.useState("disabled"),b=a.useState("closeDelay");Co({open:u,ref:a.context.popupRef,onComplete(){u&&a.context.onOpenChangeComplete?.(!0)}}),JS(h,{enabled:!y,closeDelay:b});let x=a.useStateSetter("popupElement");return ve("div",t,{state:{open:u,side:d,align:l,instant:f,transitionStatus:m},ref:[n,a.context.popupRef,x],props:[Sd,g,Vd(m),s],stateAttributesMapping:md})})});var $3,G3,q3=p(()=>{"use strict";"use client";$3=c(H(),1);kf();Ce();Ye();Qa();G3=$3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Dr(),{arrowRef:d,side:l,align:u,arrowUncentered:f,arrowStyles:m}=Xd(),g=a.useState("open"),h=a.useState("instantType");return ve("div",t,{state:{open:g,side:l,align:u,uncentered:f,instant:h},ref:[n,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:ri})})});var Y3,sR,K3,X3=p(()=>{"use strict";"use client";Y3=c(H(),1);Ko();tR();sR=c(E(),1),K3=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=Y3.useMemo(()=>({open:n,close:o}),[n,o]);return(0,sR.jsx)(eR.Provider,{value:n,children:(0,sR.jsx)(hS,{delay:i,timeoutMs:r,children:t.children})})}});var Z3,J3,Q3=p(()=>{"use strict";"use client";Z3=c(H(),1);Qa();kf();Ye();iO();J3=Z3.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Dr(),l=Xd(),u=d.useState("instantType"),{children:f,state:m}=rO({store:d,side:l.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:u};return ve("div",t,{state:g,ref:n,props:[a,{children:f}],stateAttributesMapping:oO})})});function eV(){return new Rf}var Rf,tV=p(()=>{"use strict";Qk();Yh();Rf=class extends vd{constructor(){super(R3(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Jt={};Wt(Jt,{Arrow:()=>G3,Handle:()=>Rf,Popup:()=>U3,Portal:()=>V3,Positioner:()=>F3,Provider:()=>K3,Root:()=>T3,Trigger:()=>A3,Viewport:()=>J3,createHandle:()=>eV});var nV=p(()=>{"use strict";P3();O3();B3();j3();W3();q3();X3();Q3();tV()});var oV=p(()=>{"use strict"});var e7e,t7e,n7e,o7e,r7e,rV=p(()=>{"use strict";Ce();e7e=j.open,t7e=j.closed,n7e=j.anchorHidden,o7e=j.side,r7e=j.align});var s7e,a7e,l7e,c7e,d7e,p7e,iV=p(()=>{"use strict";Ce();s7e=j.open,a7e=j.closed,l7e=j.startingStyle,c7e=j.endingStyle,d7e=j.side,p7e=j.align});var f7e,m7e,g7e,h7e,sV=p(()=>{"use strict";Ce();f7e=j.open,m7e=j.closed,g7e=j.side,h7e=j.align});var aV=p(()=>{"use strict"});var lV=p(()=>{"use strict"});var ci=p(()=>{"use strict";nV();Ph();oV();rV();iV();sV();aV();lV()});function Qn(e){return ve(e.defaultTagName??"div",e,e)}var cV=p(()=>{"use strict";Ye()});var dV=p(()=>{"use strict";cV()});var Yi=p(()=>{"use strict";O4();i6();c8();s4();ek();y8();k8();T8();V8();CO();PO();Xa();mx();zO();Ar();b7();x7();kx();_O();I7();Aa();N7();W7();Q7();oL();mL();TL();LL();jL();Lk();e9();Jn();_D();MD();Zk();XD();d3();u3();m3();S3();ci();dV();});var Qo=xt((pLe,pV)=>{"use strict";pV.exports=window.wp.compose});function lR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Bse(document)),e.__wpStyleRuntime}function Vse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${aR}]`))if(n.getAttribute(aR)===t)return!0;return!1}function uV(e,t,n){if(!e.head)return;let o=lR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Vse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(aR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Bse(e){let t=lR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)uV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Hse(e,t){let n=lR();n.styles.set(e,t);for(let o of n.documents.keys())uV(o,e,t)}var aR,cR,fV=p(()=>{"use strict";aR="data-wp-hash";typeof process>"u",Hse("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");cR={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var mV,dR,pR,gV=p(()=>{"use strict";Ne();mV=c(Me(),1);fV();dR=c(E(),1),pR=(0,mV.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,dR.jsx)("svg",{className:ee(cR.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,dR.jsx)("path",{className:cR.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var uR=p(()=>{"use strict";gV()});function mR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jse(document)),e.__wpStyleRuntime}function Fse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${fR}]`))if(n.getAttribute(fR)===t)return!0;return!1}function hV(e,t,n){if(!e.head)return;let o=mR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Fse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(fR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function jse(e){let t=mR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)hV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function zse(e,t){let n=mR();n.styles.set(e,t);for(let o of n.documents.keys())hV(o,e,t)}var fR,No,Kx=p(()=>{"use strict";fR="data-wp-hash";typeof process>"u",zse("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');No={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function hR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Wse(document)),e.__wpStyleRuntime}function Use(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${gR}]`))if(n.getAttribute(gR)===t)return!0;return!1}function bV(e,t,n){if(!e.head)return;let o=hR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Use(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(gR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Wse(e){let t=hR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)bV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function $se(e,t){let n=hR();n.styles.set(e,t);for(let o of n.documents.keys())bV(o,e,t)}var gR,el,Cf=p(()=>{"use strict";gR="data-wp-hash";typeof process>"u",$se("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");el={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as Gse}from"@wordpress/a11y";var Xx,xV,Zx,yV,wV=p(()=>{"use strict";ek();Ne();Xx=c(Me(),1),xV=c(Pe(),1);uR();Kx();As();Cf();Oi();Zx=c(E(),1),yV=(0,Xx.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:d=(0,xV.__)("Loading"),children:l,...u},f){let m=ee(bn.button,qn["box-sizing"],el["outset-ring--focus-except-active"],n!=="unstyled"&&No.button,No[`is-${t}`],No[`is-${n}`],No[`is-${o}`],a&&No["is-loading"],r);return(0,Xx.useEffect)(()=>{a&&d&&Gse(d)},[a,d]),(0,Zx.jsxs)(Q_,{ref:f,className:m,focusableWhenDisabled:i,disabled:s??a,...u,children:[l,a&&n!=="unstyled"&&(0,Zx.jsx)(pR,{className:No.spinner})]})})});var ae=xt((PLe,vV)=>{"use strict";vV.exports=window.wp.primitives});var SV,_V,kV,pt,RV=p(()=>{"use strict";SV=c(Me(),1),_V=c(ae(),1),kV=c(E(),1),pt=(0,SV.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,kV.jsx)(_V.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var tl=p(()=>{"use strict";RV()});var CV,EV,Ef,bR=p(()=>{"use strict";Ne();CV=c(Me(),1);tl();Kx();EV=c(E(),1),Ef=(0,CV.forwardRef)(function({className:t,icon:n,...o},r){return(0,EV.jsx)(pt,{ref:r,icon:n,className:ee(No.icon,t),size:24,...o})})});var eo,xR=p(()=>{"use strict";wV();bR();Ef.displayName="Button.Icon";eo=Object.assign(yV,{Icon:Ef})});var Jx,yR,wR,TV=p(()=>{"use strict";Jx=c(ae(),1),yR=c(E(),1),wR=(0,yR.jsx)(Jx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yR.jsx)(Jx.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var Qx,vR,SR,PV=p(()=>{"use strict";Qx=c(ae(),1),vR=c(E(),1),SR=(0,vR.jsx)(Qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vR.jsx)(Qx.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var ey,_R,kR,IV=p(()=>{"use strict";ey=c(ae(),1),_R=c(E(),1),kR=(0,_R.jsx)(ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_R.jsx)(ey.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var ty,RR,Tf,MV=p(()=>{"use strict";ty=c(ae(),1),RR=c(E(),1),Tf=(0,RR.jsx)(ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RR.jsx)(ty.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var ny,CR,Ki,NV=p(()=>{"use strict";ny=c(ae(),1),CR=c(E(),1),Ki=(0,CR.jsx)(ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CR.jsx)(ny.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var oy,ER,Xi,AV=p(()=>{"use strict";oy=c(ae(),1),ER=c(E(),1),Xi=(0,ER.jsx)(oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ER.jsx)(oy.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var ry,TR,PR,OV=p(()=>{"use strict";ry=c(ae(),1),TR=c(E(),1),PR=(0,TR.jsx)(ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TR.jsx)(ry.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var iy,IR,Vr,LV=p(()=>{"use strict";iy=c(ae(),1),IR=c(E(),1),Vr=(0,IR.jsx)(iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IR.jsx)(iy.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var sy,MR,NR,DV=p(()=>{"use strict";sy=c(ae(),1),MR=c(E(),1),NR=(0,MR.jsx)(sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MR.jsx)(sy.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Pf,If,Mf,VV=p(()=>{"use strict";Pf=c(ae(),1),If=c(E(),1),Mf=(0,If.jsxs)(Pf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,If.jsx)(Pf.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,If.jsx)(Pf.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var ay,AR,OR,BV=p(()=>{"use strict";ay=c(ae(),1),AR=c(E(),1),OR=(0,AR.jsx)(ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AR.jsx)(ay.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var ly,LR,nl,HV=p(()=>{"use strict";ly=c(ae(),1),LR=c(E(),1),nl=(0,LR.jsx)(ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LR.jsx)(ly.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var cy,DR,VR,FV=p(()=>{"use strict";cy=c(ae(),1),DR=c(E(),1),VR=(0,DR.jsx)(cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DR.jsx)(cy.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var Nf,Af,BR,jV=p(()=>{"use strict";Nf=c(ae(),1),Af=c(E(),1),BR=(0,Af.jsxs)(Nf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Af.jsx)(Nf.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Af.jsx)(Nf.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var fc,mc,dy,zV=p(()=>{"use strict";fc=c(ae(),1),mc=c(E(),1),dy=(0,mc.jsxs)(fc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,mc.jsx)(fc.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,mc.jsx)(fc.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,mc.jsx)(fc.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,mc.jsx)(fc.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var py,HR,FR,UV=p(()=>{"use strict";py=c(ae(),1),HR=c(E(),1),FR=(0,HR.jsx)(py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HR.jsx)(py.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var uy,jR,ol,WV=p(()=>{"use strict";uy=c(ae(),1),jR=c(E(),1),ol=(0,jR.jsx)(uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jR.jsx)(uy.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var fy,zR,Of,$V=p(()=>{"use strict";fy=c(ae(),1),zR=c(E(),1),Of=(0,zR.jsx)(fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zR.jsx)(fy.Path,{d:"M7 12L10 15L17 8"})})});var my,UR,WR,GV=p(()=>{"use strict";my=c(ae(),1),UR=c(E(),1),WR=(0,UR.jsx)(my.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UR.jsx)(my.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var gy,$R,er,qV=p(()=>{"use strict";gy=c(ae(),1),$R=c(E(),1),er=(0,$R.jsx)(gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$R.jsx)(gy.Path,{d:"M7 11L12 15L17 11"})})});var hy,GR,qR,YV=p(()=>{"use strict";hy=c(ae(),1),GR=c(E(),1),qR=(0,GR.jsx)(hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GR.jsx)(hy.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var by,YR,gc,KV=p(()=>{"use strict";by=c(ae(),1),YR=c(E(),1),gc=(0,YR.jsx)(by.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YR.jsx)(by.Path,{d:"M14 6.5L9 12L14 17.5"})})});var xy,KR,XR,XV=p(()=>{"use strict";xy=c(ae(),1),KR=c(E(),1),XR=(0,KR.jsx)(xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KR.jsx)(xy.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var yy,ZR,Lf,ZV=p(()=>{"use strict";yy=c(ae(),1),ZR=c(E(),1),Lf=(0,ZR.jsx)(yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZR.jsx)(yy.Path,{d:"M10 6.5L15 12L10 17.5"})})});var wy,JR,$s,JV=p(()=>{"use strict";wy=c(ae(),1),JR=c(E(),1),$s=(0,JR.jsx)(wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JR.jsx)(wy.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var vy,QR,eC,QV=p(()=>{"use strict";vy=c(ae(),1),QR=c(E(),1),eC=(0,QR.jsx)(vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QR.jsx)(vy.Path,{d:"M5 19L19 5M19 19L5 5"})})});var Sy,tC,nC,eB=p(()=>{"use strict";Sy=c(ae(),1),tC=c(E(),1),nC=(0,tC.jsx)(Sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tC.jsx)(Sy.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var _y,oC,ky,tB=p(()=>{"use strict";_y=c(ae(),1),oC=c(E(),1),ky=(0,oC.jsx)(_y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,oC.jsx)(_y.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var Zd,Jd,rC,nB=p(()=>{"use strict";Zd=c(ae(),1),Jd=c(E(),1),rC=(0,Jd.jsxs)(Zd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Jd.jsx)(Zd.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,Jd.jsx)(Zd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,Jd.jsx)(Zd.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var Ry,iC,Gs,oB=p(()=>{"use strict";Ry=c(ae(),1),iC=c(E(),1),Gs=(0,iC.jsx)(Ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,iC.jsx)(Ry.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Cy,sC,aC,rB=p(()=>{"use strict";Cy=c(ae(),1),sC=c(E(),1),aC=(0,sC.jsx)(Cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sC.jsx)(Cy.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})})});var Df,Vf,qs,iB=p(()=>{"use strict";Df=c(ae(),1),Vf=c(E(),1),qs=(0,Vf.jsxs)(Df.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Vf.jsx)(Df.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Vf.jsx)(Df.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var go,ho,lC,sB=p(()=>{"use strict";go=c(ae(),1),ho=c(E(),1),lC=(0,ho.jsxs)(go.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ho.jsx)(go.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,ho.jsx)(go.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,ho.jsx)(go.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,ho.jsx)(go.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,ho.jsx)(go.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,ho.jsx)(go.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var Ey,cC,dC,aB=p(()=>{"use strict";Ey=c(ae(),1),cC=c(E(),1),dC=(0,cC.jsx)(Ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,cC.jsx)(Ey.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var Ty,pC,Py,lB=p(()=>{"use strict";Ty=c(ae(),1),pC=c(E(),1),Py=(0,pC.jsx)(Ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pC.jsx)(Ty.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Iy,uC,fC,cB=p(()=>{"use strict";Iy=c(ae(),1),uC=c(E(),1),fC=(0,uC.jsx)(Iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uC.jsx)(Iy.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var My,mC,Zi,dB=p(()=>{"use strict";My=c(ae(),1),mC=c(E(),1),Zi=(0,mC.jsx)(My.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mC.jsx)(My.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Bf,Hf,Ny,pB=p(()=>{"use strict";Bf=c(ae(),1),Hf=c(E(),1),Ny=(0,Hf.jsxs)(Bf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hf.jsx)(Bf.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Hf.jsx)(Bf.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Ff,jf,gC,uB=p(()=>{"use strict";Ff=c(ae(),1),jf=c(E(),1),gC=(0,jf.jsxs)(Ff.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,jf.jsx)(Ff.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,jf.jsx)(Ff.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var zf,Uf,hC,fB=p(()=>{"use strict";zf=c(ae(),1),Uf=c(E(),1),hC=(0,Uf.jsxs)(zf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Uf.jsx)(zf.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,Uf.jsx)(zf.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var Ay,bC,xC,mB=p(()=>{"use strict";Ay=c(ae(),1),bC=c(E(),1),xC=(0,bC.jsx)(Ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bC.jsx)(Ay.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Oy,yC,Ys,gB=p(()=>{"use strict";Oy=c(ae(),1),yC=c(E(),1),Ys=(0,yC.jsx)(Oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yC.jsx)(Oy.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Ly,wC,Qd,hB=p(()=>{"use strict";Ly=c(ae(),1),wC=c(E(),1),Qd=(0,wC.jsx)(Ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wC.jsx)(Ly.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Wf,$f,vC,bB=p(()=>{"use strict";Wf=c(ae(),1),$f=c(E(),1),vC=(0,$f.jsxs)(Wf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,$f.jsx)(Wf.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,$f.jsx)(Wf.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Gf,qf,Yf,xB=p(()=>{"use strict";Gf=c(ae(),1),qf=c(E(),1),Yf=(0,qf.jsxs)(Gf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qf.jsx)(Gf.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,qf.jsx)(Gf.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Dy,SC,Ji,yB=p(()=>{"use strict";Dy=c(ae(),1),SC=c(E(),1),Ji=(0,SC.jsx)(Dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,SC.jsx)(Dy.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Vy,_C,Ks,wB=p(()=>{"use strict";Vy=c(ae(),1),_C=c(E(),1),Ks=(0,_C.jsx)(Vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_C.jsx)(Vy.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var By,kC,RC,vB=p(()=>{"use strict";By=c(ae(),1),kC=c(E(),1),RC=(0,kC.jsx)(By.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kC.jsx)(By.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Hy,CC,EC,SB=p(()=>{"use strict";Hy=c(ae(),1),CC=c(E(),1),EC=(0,CC.jsx)(Hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CC.jsx)(Hy.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Fy,TC,PC,_B=p(()=>{"use strict";Fy=c(ae(),1),TC=c(E(),1),PC=(0,TC.jsx)(Fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TC.jsx)(Fy.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var jy,IC,MC,kB=p(()=>{"use strict";jy=c(ae(),1),IC=c(E(),1),MC=(0,IC.jsx)(jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IC.jsx)(jy.Path,{d:"M5 12H19"})})});var zy,NC,Kf,RB=p(()=>{"use strict";zy=c(ae(),1),NC=c(E(),1),Kf=(0,NC.jsx)(zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NC.jsx)(zy.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var Uy,AC,Wy,CB=p(()=>{"use strict";Uy=c(ae(),1),AC=c(E(),1),Wy=(0,AC.jsx)(Uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AC.jsx)(Uy.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var $y,OC,LC,EB=p(()=>{"use strict";$y=c(ae(),1),OC=c(E(),1),LC=(0,OC.jsx)($y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OC.jsx)($y.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Xf,Zf,Gy,TB=p(()=>{"use strict";Xf=c(ae(),1),Zf=c(E(),1),Gy=(0,Zf.jsxs)(Xf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zf.jsx)(Xf.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Zf.jsx)(Xf.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var qy,DC,VC,PB=p(()=>{"use strict";qy=c(ae(),1),DC=c(E(),1),VC=(0,DC.jsx)(qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DC.jsx)(qy.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Yy,BC,HC,IB=p(()=>{"use strict";Yy=c(ae(),1),BC=c(E(),1),HC=(0,BC.jsx)(Yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BC.jsx)(Yy.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var Xs,Zs,FC,MB=p(()=>{"use strict";Xs=c(ae(),1),Zs=c(E(),1),FC=(0,Zs.jsxs)(Xs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zs.jsx)(Xs.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,Zs.jsx)(Xs.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,Zs.jsx)(Xs.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,Zs.jsx)(Xs.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,Zs.jsx)(Xs.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,Zs.jsx)(Xs.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var Ky,jC,Xy,NB=p(()=>{"use strict";Ky=c(ae(),1),jC=c(E(),1),Xy=(0,jC.jsx)(Ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jC.jsx)(Ky.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Jf,Qf,Zy,AB=p(()=>{"use strict";Jf=c(ae(),1),Qf=c(E(),1),Zy=(0,Qf.jsxs)(Jf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qf.jsx)(Jf.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Qf.jsx)(Jf.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Jy,zC,rl,OB=p(()=>{"use strict";Jy=c(ae(),1),zC=c(E(),1),rl=(0,zC.jsx)(Jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zC.jsx)(Jy.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var em,tm,nm,LB=p(()=>{"use strict";em=c(ae(),1),tm=c(E(),1),nm=(0,tm.jsxs)(em.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tm.jsx)(em.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,tm.jsx)(em.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var om,rm,Qy,DB=p(()=>{"use strict";om=c(ae(),1),rm=c(E(),1),Qy=(0,rm.jsxs)(om.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rm.jsx)(om.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,rm.jsx)(om.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var im,sm,ep,VB=p(()=>{"use strict";im=c(ae(),1),sm=c(E(),1),ep=(0,sm.jsxs)(im.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sm.jsx)(im.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,sm.jsx)(im.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var ew,UC,il,BB=p(()=>{"use strict";ew=c(ae(),1),UC=c(E(),1),il=(0,UC.jsx)(ew.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UC.jsx)(ew.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var tw,WC,$C,HB=p(()=>{"use strict";tw=c(ae(),1),WC=c(E(),1),$C=(0,WC.jsx)(tw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WC.jsx)(tw.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var nw,GC,tp,FB=p(()=>{"use strict";nw=c(ae(),1),GC=c(E(),1),tp=(0,GC.jsx)(nw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GC.jsx)(nw.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var ow,qC,np,jB=p(()=>{"use strict";ow=c(ae(),1),qC=c(E(),1),np=(0,qC.jsx)(ow.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qC.jsx)(ow.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var am,lm,YC,zB=p(()=>{"use strict";am=c(ae(),1),lm=c(E(),1),YC=(0,lm.jsxs)(am.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,lm.jsx)(am.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,lm.jsx)(am.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var rw,KC,hc,UB=p(()=>{"use strict";rw=c(ae(),1),KC=c(E(),1),hc=(0,KC.jsx)(rw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KC.jsx)(rw.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var iw,XC,sw,WB=p(()=>{"use strict";iw=c(ae(),1),XC=c(E(),1),sw=(0,XC.jsx)(iw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XC.jsx)(iw.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var aw,ZC,op,$B=p(()=>{"use strict";aw=c(ae(),1),ZC=c(E(),1),op=(0,ZC.jsx)(aw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZC.jsx)(aw.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var lw,JC,cw,GB=p(()=>{"use strict";lw=c(ae(),1),JC=c(E(),1),cw=(0,JC.jsx)(lw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JC.jsx)(lw.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var dw,QC,e5,qB=p(()=>{"use strict";dw=c(ae(),1),QC=c(E(),1),e5=(0,QC.jsx)(dw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QC.jsx)(dw.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var pw,t5,bc,YB=p(()=>{"use strict";pw=c(ae(),1),t5=c(E(),1),bc=(0,t5.jsx)(pw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t5.jsx)(pw.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var rp,cm,n5,KB=p(()=>{"use strict";rp=c(ae(),1),cm=c(E(),1),n5=(0,cm.jsxs)(rp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cm.jsx)(rp.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,cm.jsx)(rp.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var uw,o5,tr,XB=p(()=>{"use strict";uw=c(ae(),1),o5=c(E(),1),tr=(0,o5.jsx)(uw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o5.jsx)(uw.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var fw,r5,i5,ZB=p(()=>{"use strict";fw=c(ae(),1),r5=c(E(),1),i5=(0,r5.jsx)(fw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r5.jsx)(fw.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var mw,s5,ip,JB=p(()=>{"use strict";mw=c(ae(),1),s5=c(E(),1),ip=(0,s5.jsx)(mw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s5.jsx)(mw.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var gw,a5,l5,QB=p(()=>{"use strict";gw=c(ae(),1),a5=c(E(),1),l5=(0,a5.jsx)(gw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a5.jsx)(gw.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var hw,c5,sp,eH=p(()=>{"use strict";hw=c(ae(),1),c5=c(E(),1),sp=(0,c5.jsx)(hw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c5.jsx)(hw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var bw,d5,p5,tH=p(()=>{"use strict";bw=c(ae(),1),d5=c(E(),1),p5=(0,d5.jsx)(bw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d5.jsx)(bw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var xw,u5,xc,nH=p(()=>{"use strict";xw=c(ae(),1),u5=c(E(),1),xc=(0,u5.jsx)(xw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u5.jsx)(xw.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var dm,pm,ap,oH=p(()=>{"use strict";dm=c(ae(),1),pm=c(E(),1),ap=(0,pm.jsxs)(dm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pm.jsx)(dm.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,pm.jsx)(dm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var um,fm,yw,rH=p(()=>{"use strict";um=c(ae(),1),fm=c(E(),1),yw=(0,fm.jsxs)(um.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,fm.jsx)(um.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,fm.jsx)(um.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var ww,f5,mm,iH=p(()=>{"use strict";ww=c(ae(),1),f5=c(E(),1),mm=(0,f5.jsx)(ww.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f5.jsx)(ww.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var gm,hm,m5,sH=p(()=>{"use strict";gm=c(ae(),1),hm=c(E(),1),m5=(0,hm.jsxs)(gm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,hm.jsx)(gm.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,hm.jsx)(gm.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var bm,xm,vw,aH=p(()=>{"use strict";bm=c(ae(),1),xm=c(E(),1),vw=(0,xm.jsxs)(bm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,xm.jsx)(bm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,xm.jsx)(bm.Path,{d:"M15 15L11.75 12.25V8"})]})});var Sw,g5,sl,lH=p(()=>{"use strict";Sw=c(ae(),1),g5=c(E(),1),sl=(0,g5.jsx)(Sw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g5.jsx)(Sw.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var _w,h5,yc,cH=p(()=>{"use strict";_w=c(ae(),1),h5=c(E(),1),yc=(0,h5.jsx)(_w.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h5.jsx)(_w.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var ym,wm,b5,dH=p(()=>{"use strict";ym=c(ae(),1),wm=c(E(),1),b5=(0,wm.jsxs)(ym.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,wm.jsx)(ym.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,wm.jsx)(ym.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var kw,x5,y5,pH=p(()=>{"use strict";kw=c(ae(),1),x5=c(E(),1),y5=(0,x5.jsx)(kw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x5.jsx)(kw.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var Rw,w5,v5,uH=p(()=>{"use strict";Rw=c(ae(),1),w5=c(E(),1),v5=(0,w5.jsx)(Rw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w5.jsx)(Rw.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var lp,cp,dp,fH=p(()=>{"use strict";lp=c(ae(),1),cp=c(E(),1),dp=(0,cp.jsxs)(lp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cp.jsx)(lp.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,cp.jsx)(lp.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,cp.jsx)(lp.Path,{d:"M5 19.25H12"})]})});var Cw,S5,vm,mH=p(()=>{"use strict";Cw=c(ae(),1),S5=c(E(),1),vm=(0,S5.jsx)(Cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,S5.jsx)(Cw.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var gH=p(()=>{"use strict";TV();PV();IV();MV();NV();AV();OV();LV();DV();VV();BV();HV();FV();jV();zV();UV();WV();$V();GV();qV();YV();KV();XV();ZV();JV();QV();eB();tB();nB();oB();rB();iB();sB();aB();lB();cB();dB();pB();uB();fB();mB();gB();hB();bB();xB();yB();wB();vB();SB();_B();kB();RB();CB();EB();TB();PB();IB();MB();NB();AB();OB();LB();DB();VB();BB();HB();FB();jB();zB();UB();WB();$B();GB();qB();YB();KB();XB();ZB();JB();QB();eH();tH();nH();oH();rH();iH();sH();aH();lH();cH();dH();pH();uH();fH();mH()});var $e=p(()=>{"use strict";gH()});function k5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Yse(document)),e.__wpStyleRuntime}function qse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${_5}]`))if(n.getAttribute(_5)===t)return!0;return!1}function hH(e,t,n){if(!e.head)return;let o=k5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(qse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Yse(e){let t=k5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)hH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Kse(e,t){let n=k5();n.styles.set(e,t);for(let o of n.documents.keys())hH(o,e,t)}var _5,bH,xH=p(()=>{"use strict";_5="data-wp-hash";typeof process>"u",Kse("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");bH={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var yH,wc,wH=p(()=>{"use strict";Yi();yH=c(Me(),1);xH();wc=(0,yH.forwardRef)(function({render:t,...n},o){return Qn({render:t,ref:o,props:kt({className:bH["visually-hidden"]},n,{"data-visually-hidden":""})})})});var Sm=p(()=>{"use strict";wH()});function vH({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,_m.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var _m,Tw,Ew,SH,_H,kH=p(()=>{"use strict";_m=c(Me(),1),Tw=c(Pe(),1);Sm();Ew=c(E(),1);SH=(0,_m.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,Ew.jsx)(wc,{id:t,"aria-hidden":"true",render:(0,Ew.jsx)("span",{ref:o}),children:(0,Tw.sprintf)((0,Tw.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),_H=(0,_m.forwardRef)(function({className:t,shortcut:n},o){return(0,Ew.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function RH(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=nr.Children.toArray(e),s=(0,nr.isValidElement)(r)&&r.type===t,a=i.filter(d=>(0,nr.isValidElement)(d)&&d.type===n);if(Xse&&(!s||a.length!==i.length))throw new Error(o);return{descriptionIds:a.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function R5(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,nr.useId)(),s=(0,nr.useId)(),{descriptionIds:a,hasLabel:d,labelId:l}=RH(e,t),u=d?l??i:void 0,f=a.map((x,w)=>x??`${s}-${w}`),m=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...f])).join(" "),g=0,{Label:h,Description:y,descriptionValidationToken:b}=t;return{contentChildren:nr.Children.map(e,x=>{if(!(0,nr.isValidElement)(x))return x;if(x.type===h)return x.props.id===u?x:(0,nr.cloneElement)(x,{id:u});if(x.type!==y)return x;let w=f[g++];return!b&&x.props.id===w?x:(0,nr.cloneElement)(x,{id:w,...b&&{validationToken:b}})}),resolvedLabelId:u,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:u)}}}var nr,Xse,CH=p(()=>{"use strict";nr=c(Me(),1),Xse=!1});var EH=p(()=>{"use strict";CH()});function E5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Jse(document)),e.__wpStyleRuntime}function Zse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${C5}]`))if(n.getAttribute(C5)===t)return!0;return!1}function TH(e,t,n){if(!e.head)return;let o=E5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Zse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(C5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Jse(e){let t=E5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)TH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Qse(e,t){let n=E5();n.styles.set(e,t);for(let o of n.documents.keys())TH(o,e,t)}var C5,T5,PH=p(()=>{"use strict";C5="data-wp-hash";typeof process>"u",Qse("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');T5={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var IH,Js,MH=p(()=>{"use strict";Yi();Ne();IH=c(Me(),1);PH();Oi();Js=(0,IH.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return Qn({render:n,defaultTagName:"span",ref:i,props:kt(r,{className:ee(T5.text,bn.heading,bn.p,T5[t],o)})})})});var pp=p(()=>{"use strict";MH()});function up(e,t,n){return(0,NH.cloneElement)(e??t,{children:n})}var NH,P5=p(()=>{"use strict";NH=c(Me(),1)});function M5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&tae(document)),e.__wpStyleRuntime}function eae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${I5}]`))if(n.getAttribute(I5)===t)return!0;return!1}function AH(e,t,n){if(!e.head)return;let o=M5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(eae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(I5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function tae(e){let t=M5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)AH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function nae(e,t){let n=M5();n.styles.set(e,t);for(let o of n.documents.keys())AH(o,e,t)}var I5,Ct,Qi=p(()=>{"use strict";I5="data-wp-hash";typeof process>"u",nae("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');Ct={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function OH(e="anchor"){switch(e){case"available":return Ct["is-width-available"];case"content":return Ct["is-width-content"];case"lg":return Ct["is-width-lg"];case"md":return Ct["is-width-md"];case"sm":return Ct["is-width-sm"];case"anchor":return Ct["is-width-anchor"];default:return!1}}var LH=p(()=>{"use strict";Qi()});function A5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&rae(document)),e.__wpStyleRuntime}function oae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${N5}]`))if(n.getAttribute(N5)===t)return!0;return!1}function DH(e,t,n){if(!e.head)return;let o=A5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(oae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function rae(e){let t=A5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)DH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function iae(e,t){let n=A5();n.styles.set(e,t);for(let o of n.documents.keys())DH(o,e,t)}var N5,O5,VH=p(()=>{"use strict";N5="data-wp-hash";typeof process>"u",iae("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");O5={slot:"_9e7887c25dedb459__slot"}});function sae(){return typeof document>"u"?null:document}function aae(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function L5(e){return e.setAttribute("aria-hidden","false"),e}function lae(e){let t=e.createElement("div");return t.setAttribute(BH,""),O5.slot&&t.classList.add(O5.slot),e.body.appendChild(t),t}function Pw(){if(typeof window>"u"||!aae()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=sae();if(!e||!e.body)return;if(es&&es.ownerDocument===e&&es.isConnected)return L5(es);let t=e.querySelector(`[${BH}]`);return t instanceof HTMLDivElement?(es=L5(t),es):(es?.isConnected&&es.remove(),es=L5(lae(e)),es)}var BH,es,D5=p(()=>{"use strict";VH();BH="data-wp-compat-overlay-slot";es=null});var HH,FH=p(()=>{"use strict";HH={align:"start",sideOffset:8,collisionPadding:12}});function Iw({children:e}){return(0,zH.jsx)(fx,{direction:(0,jH.isRTL)()?"rtl":"ltr",children:e})}var jH,zH,V5=p(()=>{"use strict";mx();jH=c(Pe(),1),zH=c(E(),1)});function UH({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,fp.useRef)(null),i=e??r,[s,a]=(0,fp.useState)(t??!1),d=o??s;return(0,fp.useEffect)(()=>{if(!d)return;function l(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",l),()=>window.removeEventListener("blur",l)},[d,i]),{actionsRef:i,onOpenChange(l,u){n?.(l,u),u.isCanceled||a(l)}}}var fp,WH=p(()=>{"use strict";fp=c(Me(),1)});var $H,GH,qH,YH=p(()=>{"use strict";ci();$H=c(Me(),1);D5();GH=c(E(),1),qH=(0,$H.forwardRef)(function({container:t,...n},o){return(0,GH.jsx)(Jt.Portal,{container:t===void 0?Pw():t,...n,ref:o})})});function H5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dae(document)),e.__wpStyleRuntime}function cae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${B5}]`))if(n.getAttribute(B5)===t)return!0;return!1}function KH(e,t,n){if(!e.head)return;let o=H5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(cae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function dae(e){let t=H5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)KH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function pae(e,t){let n=H5();n.styles.set(e,t);for(let o of n.documents.keys())KH(o,e,t)}var B5,Mw,F5=p(()=>{"use strict";B5="data-wp-hash";typeof process>"u",pae("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');Mw={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var XH,ZH,JH,QH=p(()=>{"use strict";Ne();ci();XH=c(Me(),1);As();F5();ZH=c(E(),1),JH=(0,XH.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,ZH.jsx)(Jt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:ee(qn["box-sizing"],Mw.positioner,n)})})});var eF,Nw,j5,tF=p(()=>{"use strict";Ne();ci();eF=c(Me(),1);YH();QH();P5();F5();Nw=c(E(),1),j5=(0,eF.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,Nw.jsx)(Jt.Popup,{ref:s,className:ee(Mw.popup,r),...i,children:o}),d=up(n,(0,Nw.jsx)(JH,{}),a);return up(t,(0,Nw.jsx)(qH,{}),d)})});var nF,oF,z5,rF=p(()=>{"use strict";ci();nF=c(Me(),1),oF=c(E(),1),z5=(0,nF.forwardRef)(function(t,n){return(0,oF.jsx)(Jt.Trigger,{ref:n,...t})})});function W5(e){return(0,U5.jsx)(Iw,{children:(0,U5.jsx)(Jt.Root,{...e})})}var U5,iF=p(()=>{"use strict";ci();V5();U5=c(E(),1)});var sF=p(()=>{"use strict";tF();rF();iF()});function G5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mae(document)),e.__wpStyleRuntime}function fae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${$5}]`))if(n.getAttribute($5)===t)return!0;return!1}function aF(e,t,n){if(!e.head)return;let o=G5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(fae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute($5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function mae(e){let t=G5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)aF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function gae(e,t){let n=G5();n.styles.set(e,t);for(let o of n.documents.keys())aF(o,e,t)}var $5,vc,lF=p(()=>{"use strict";$5="data-wp-hash";typeof process>"u",gae("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');vc={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var cF,dF,Sc,km,pF=p(()=>{"use strict";Yi();Ne();cF=c(Me(),1),dF=c(Pe(),1);As();Cf();lF();Oi();Sc=c(E(),1),km=(0,cF.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...d},l){let u=r||/^_blank$/i.test(i??"");return Qn({render:s,defaultTagName:"a",ref:l,props:kt(d,{className:ee(bn.a,qn["box-sizing"],el["outset-ring--focus-except-active"],n!=="unstyled"&&vc.link,n!=="unstyled"&&u&&vc["link-with-icon"],n!=="unstyled"&&vc[`is-${o}`],n==="unstyled"&&vc["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,Sc.jsxs)(Sc.Fragment,{children:[u&&n!=="unstyled"?(0,Sc.jsx)("span",{className:vc["link-contents"],children:t}):t,u&&(0,Sc.jsx)("span",{className:vc["link-icon"],role:"img","aria-label":(0,dF.__)("(opens in a new tab)")})]})})})})});var q5=p(()=>{"use strict";pF()});function K5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bae(document)),e.__wpStyleRuntime}function hae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Y5}]`))if(n.getAttribute(Y5)===t)return!0;return!1}function uF(e,t,n){if(!e.head)return;let o=K5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(hae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Y5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function bae(e){let t=K5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)uF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function xae(e,t){let n=K5();n.styles.set(e,t);for(let o of n.documents.keys())uF(o,e,t)}var Y5,fF,mF=p(()=>{"use strict";Y5="data-wp-hash";typeof process>"u",xae("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");fF={stack:"_8e8e79c1a2eec43b__stack"}});var gF,yae,Br,hF=p(()=>{"use strict";Yi();gF=c(Me(),1);mF();yae={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Br=(0,gF.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},d){let l={gap:n&&yae[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return Qn({render:s,ref:d,props:kt(a,{style:l,className:fF.stack})})})});var Aw=p(()=>{"use strict";hF()});function Z5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vae(document)),e.__wpStyleRuntime}function wae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${X5}]`))if(n.getAttribute(X5)===t)return!0;return!1}function bF(e,t,n){if(!e.head)return;let o=Z5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(wae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(X5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function vae(e){let t=Z5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)bF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Sae(e,t){let n=Z5();n.styles.set(e,t);for(let o of n.documents.keys())bF(o,e,t)}var X5,J5,xF=p(()=>{"use strict";X5="data-wp-hash";typeof process>"u",Sae("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");J5={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var yF,Hr,it,wF=p(()=>{"use strict";Ne();yF=c(Me(),1);xR();tl();sF();kH();xF();Hr=c(E(),1),it=(0,yF.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:d,positioner:l,"aria-describedby":u,"aria-keyshortcuts":f,...m},g){let h=ee(J5["icon-button"],n),{descriptionId:y,targetProps:b}=vH({"aria-describedby":u,"aria-keyshortcuts":f,shortcut:d});return(0,Hr.jsxs)(W5,{children:[(0,Hr.jsxs)(z5,{ref:g,...b,disabled:r&&!i,render:(0,Hr.jsx)(eo,{...m,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,Hr.jsx)(pt,{icon:s,size:24,className:J5.icon}),d&&y&&(0,Hr.jsx)(SH,{descriptionId:y,shortcut:d})]}),(0,Hr.jsxs)(j5,{positioner:l,children:[t,d&&(0,Hr.jsxs)(Hr.Fragment,{children:[" ",(0,Hr.jsx)(_H,{shortcut:d})]})]})]})})});var Q5=p(()=>{"use strict";wF()});function tE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kae(document)),e.__wpStyleRuntime}function _ae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${eE}]`))if(n.getAttribute(eE)===t)return!0;return!1}function vF(e,t,n){if(!e.head)return;let o=tE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_ae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(eE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function kae(e){let t=tE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)vF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Rae(e,t){let n=tE();n.styles.set(e,t);for(let o of n.documents.keys())vF(o,e,t)}var eE,SF,_F=p(()=>{"use strict";eE="data-wp-hash";typeof process>"u",Rae("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");SF={"button-link":"_536f317cc24e88ad__button-link"}});var kF,RF,CF,EF=p(()=>{"use strict";Ne();kF=c(Me(),1);q5();Kx();_F();RF=c(E(),1),CF=(0,kF.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,RF.jsx)(km,{ref:a,variant:"unstyled",className:ee(SF["button-link"],n!=="unstyled"&&No.button,No[`is-${t}`],No[`is-${n}`],No[`is-${o}`],r),...s,children:i})})});var TF,PF,nE,IF=p(()=>{"use strict";TF=c(Me(),1);bR();PF=c(E(),1),nE=(0,TF.forwardRef)(function(t,n){return(0,PF.jsx)(Ef,{ref:n,...t})})});var JBe,MF=p(()=>{"use strict";EF();IF();nE.displayName="ButtonLink.Icon";JBe=Object.assign(CF,{Icon:nE})});function rE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Eae(document)),e.__wpStyleRuntime}function Cae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${oE}]`))if(n.getAttribute(oE)===t)return!0;return!1}function NF(e,t,n){if(!e.head)return;let o=rE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Cae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(oE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Eae(e){let t=rE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)NF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Tae(e,t){let n=rE();n.styles.set(e,t);for(let o of n.documents.keys())NF(o,e,t)}var oE,mp,AF=p(()=>{"use strict";oE="data-wp-hash";typeof process>"u",Tae("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');mp={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var OF,_c,iE,LF=p(()=>{"use strict";Ne();OF=c(Me(),1);$e();AF();pp();tl();Oi();_c=c(E(),1),iE=(0,OF.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},a){let d=(0,_c.jsxs)(Js,{ref:a,className:ee(mp.badge,mp[`is-${t}-intent`],n),...s,render:r?(0,_c.jsx)(r.popover.Trigger,{className:ee(mp["infotip-trigger"],bn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,_c.jsx)("span",{className:mp.label,children:o}),r&&(0,_c.jsx)(pt,{icon:Yf,size:16,"aria-hidden":"true",className:mp["infotip-icon"]})]});return r?(0,_c.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var DF=p(()=>{"use strict";LF()});var VF=p(()=>{"use strict"});function aE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Iae(document)),e.__wpStyleRuntime}function Pae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${sE}]`))if(n.getAttribute(sE)===t)return!0;return!1}function BF(e,t,n){if(!e.head)return;let o=aE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Pae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(sE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Iae(e){let t=aE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)BF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Mae(e,t){let n=aE();n.styles.set(e,t);for(let o of n.documents.keys())BF(o,e,t)}var sE,lE,HF=p(()=>{"use strict";sE="data-wp-hash";typeof process>"u",Mae("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");lE={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function dE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Aae(document)),e.__wpStyleRuntime}function Nae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${cE}]`))if(n.getAttribute(cE)===t)return!0;return!1}function FF(e,t,n){if(!e.head)return;let o=dE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Nae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(cE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Aae(e){let t=dE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)FF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Oae(e,t){let n=dE();n.styles.set(e,t);for(let o of n.documents.keys())FF(o,e,t)}var cE,ts,pE=p(()=>{"use strict";cE="data-wp-hash";typeof process>"u",Oae("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');ts={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Rm,Cm,jF,zF=p(()=>{"use strict";Ne();Rm=c(Me(),1);Oi();As();pE();Cm=c(E(),1),jF=(0,Rm.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},l){return(0,Cm.jsxs)("div",{ref:l,className:ee(bn.div,qn["box-sizing"],ts["input-layout"],ts[`is-size-${r}`],o&&ts["is-disabled"],i&&ts["is-borderless"],t),...d,children:[Rm.Children.count(s)>0&&(0,Cm.jsx)("div",{className:ts["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,Rm.Children.count(a)>0&&(0,Cm.jsx)("div",{className:ts["slot-wrapper"],"data-slot-type":"suffix",children:a})]})})});var UF,WF,uE,$F=p(()=>{"use strict";Ne();UF=c(Me(),1);pE();WF=c(E(),1),uE=(0,UF.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,WF.jsx)("div",{ref:r,className:ee(ts["input-layout-slot"],ts[`is-padding-${t}`],n),...o})});uE.displayName="InputLayout.Slot"});var di,gp=p(()=>{"use strict";zF();$F();di=Object.assign(jF,{Slot:uE})});function GF(e){return e==null?"":String(e)}function qF(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,a=s&&n===void 0,d=(0,hp.useRef)(null),[l,u]=(0,hp.useState)(()=>GF(o));(0,hp.useEffect)(()=>{let g=d.current;if(!a||!g)return;u(g.value);let h=b=>{b.target===g.form&&setTimeout(()=>u(g.value))},{ownerDocument:y}=g;return y.addEventListener("reset",h),()=>y.removeEventListener("reset",h)},[a]);let f=(g,h)=>{a&&u(g),i?.(g,h)},m=a?l:GF(n);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:f}}var hp,YF=p(()=>{"use strict";hp=c(Me(),1)});var KF,XF,fE,al,ZF=p(()=>{"use strict";kx();Ne();KF=c(Qo(),1),XF=c(Me(),1);Oi();Cf();HF();gp();YF();fE=c(E(),1),al=(0,XF.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:a,...d},l){let{ref:u,...f}=qF({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:a}),m=(0,KF.useMergeRefs)([l,u]);return(0,fE.jsx)(di,{className:ee(lE.layout,el["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:d.disabled,prefix:o,suffix:r,children:(0,fE.jsx)(bf,{ref:m,className:ee(bn.input,lE.input),...f,...d})})})});var Ow=p(()=>{"use strict";ZF()});function gE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dae(document)),e.__wpStyleRuntime}function Lae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${mE}]`))if(n.getAttribute(mE)===t)return!0;return!1}function JF(e,t,n){if(!e.head)return;let o=gE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Lae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(mE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Dae(e){let t=gE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)JF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Vae(e,t){let n=gE();n.styles.set(e,t);for(let o of n.documents.keys())JF(o,e,t)}var mE,QF,ej=p(()=>{"use strict";mE="data-wp-hash";typeof process>"u",Vae("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");QF={"search-icon":"c77daded24059704__search-icon"}});function bE(){return(0,hE.jsx)(di.Slot,{padding:"minimal",children:(0,hE.jsx)(pt,{icon:bc,className:QF["search-icon"]})})}var hE,tj=p(()=>{"use strict";$e();tl();gp();ej();hE=c(E(),1)});var nj=p(()=>{"use strict";tj()});function yE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Hae(document)),e.__wpStyleRuntime}function Bae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${xE}]`))if(n.getAttribute(xE)===t)return!0;return!1}function oj(e,t,n){if(!e.head)return;let o=yE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Bae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(xE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Hae(e){let t=yE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)oj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Fae(e,t){let n=yE();n.styles.set(e,t);for(let o of n.documents.keys())oj(o,e,t)}var xE,kc,rj=p(()=>{"use strict";xE="data-wp-hash";typeof process>"u",Fae("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");kc={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var ij,wE,jae,sj,aj=p(()=>{"use strict";Ne();Ar();ij=c(Me(),1);As();Aw();wE=c(E(),1),jae=e=>(0,wE.jsx)(Br,{...e,direction:"column",gap:"sm"}),sj=(0,ij.forwardRef)(function({className:t,render:n=jae,...o},r){return(0,wE.jsx)(Zt.Root,{ref:r,className:ee(qn["box-sizing"],t),render:n,...o})})});var lj,cj,dj,pj=p(()=>{"use strict";Ar();lj=c(Me(),1),cj=c(E(),1),dj=(0,lj.forwardRef)(function(t,n){return(0,cj.jsx)(Zt.Item,{ref:n,...t})})});function SE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Uae(document)),e.__wpStyleRuntime}function zae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${vE}]`))if(n.getAttribute(vE)===t)return!0;return!1}function uj(e,t,n){if(!e.head)return;let o=SE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(zae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(vE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Uae(e){let t=SE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)uj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Wae(e,t){let n=SE();n.styles.set(e,t);for(let o of n.documents.keys())uj(o,e,t)}var vE,ns,Em=p(()=>{"use strict";vE="data-wp-hash";typeof process>"u",Wae("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');ns={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var fj,_E,mj,gj=p(()=>{"use strict";Ne();Ar();fj=c(Me(),1);Em();Sm();_E=c(E(),1),mj=(0,fj.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,_E.jsx)(Zt.Label,{ref:i,className:ee(ns.label,o&&ns[`is-${o}`],t),...r});return n?(0,_E.jsx)(wc,{render:s}):s})});var hj,bj,xj,yj=p(()=>{"use strict";Ne();Ar();hj=c(Me(),1);Oi();Em();bj=c(E(),1),xj=(0,hj.forwardRef)(function({className:t,...n},o){return(0,bj.jsx)(Zt.Description,{ref:o,className:ee(bn.p,ns.description,t),...n})})});var wj,vj,ll,Sj,_j=p(()=>{"use strict";Ne();Ar();wj=c(Me(),1),vj=c(Pe(),1);Em();Sm();ll=c(E(),1),Sj=(0,wj.forwardRef)(function({className:t,...n},o){return(0,ll.jsxs)(ll.Fragment,{children:[(0,ll.jsx)(wc,{render:(0,ll.jsx)(Zt.Description,{}),children:(0,vj.__)("More details follow the field.")}),(0,ll.jsx)("div",{ref:o,className:ee(ns.description,t),...n})]})})});var kj,Rj,Cj,Ej=p(()=>{"use strict";Ar();kj=c(Me(),1),Rj=c(E(),1),Cj=(0,kj.forwardRef)(function(t,n){return(0,Rj.jsx)(Zt.Control,{ref:n,...t})})});var Tj,kE,Pj=p(()=>{"use strict";Yi();Ne();Tj=c(Me(),1);Em();kE=(0,Tj.forwardRef)(function({className:t,render:n,variant:o,...r},i){return Qn({defaultTagName:"span",render:n,ref:i,props:kt(r,{className:ee(ns.label,o&&ns[`is-${o}`],t)})})});kE.displayName="Field.VisualLabel"});var Qt={};Wt(Qt,{Control:()=>Cj,Description:()=>xj,Details:()=>Sj,Item:()=>dj,Label:()=>mj,Root:()=>sj,VisualLabel:()=>kE});var Ij=p(()=>{"use strict";aj();pj();gj();yj();_j();Ej();Pj()});var Mj,Nj,Tm,RE=p(()=>{"use strict";Jn();Ne();Mj=c(Me(),1);Qi();Nj=c(E(),1),Tm=(0,Mj.forwardRef)(function({className:t,children:n,...o},r){return(0,Nj.jsx)(rt.Group,{className:ee(Ct.group,t),ref:r,...o,children:n})})});var Aj,CE,Pm,EE=p(()=>{"use strict";Jn();Ne();Aj=c(Me(),1);pp();Qi();CE=c(E(),1),Pm=(0,Aj.forwardRef)(function({className:t,children:n,...o},r){return(0,CE.jsx)(Js,{variant:"heading-sm",className:ee(Ct["group-label"],t),render:(0,CE.jsx)(rt.GroupLabel,{ref:r,...o}),children:n})})});var Oj,Lj,Dj,Rc,Lw=p(()=>{"use strict";Ne();Oj=c(Me(),1);pp();Qi();Lj=c(E(),1),Dj=Symbol(),Rc=(0,Oj.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,Lj.jsx)(Js,{ref:n,variant:"body-sm",className:ee(Ct["item-description"],o),...i})})});var Vj,TE,Cc,Dw=p(()=>{"use strict";Jn();Ne();Vj=c(Me(),1);pp();Qi();TE=c(E(),1),Cc=(0,Vj.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,TE.jsx)(Js,{ref:i,variant:"body-md",render:(0,TE.jsx)(rt.ItemText,{render:o}),className:ee(Ct["item-label"],n),...r,children:t})})});var Bj,bp,$ae,Hj,Fj=p(()=>{"use strict";Jn();Ne();Bj=c(Me(),1);$e();EH();Oi();Qi();As();tl();Lw();Dw();bp=c(E(),1),$ae={Label:Cc,Description:Rc,descriptionValidationToken:Dj,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},Hj=(0,Bj.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":a,...d},l){let{contentChildren:u,itemAriaProps:f}=R5(r,$ae,{"aria-describedby":i,"aria-label":s,"aria-labelledby":a});return(0,bp.jsxs)(rt.Item,{className:ee(bn.div,qn["box-sizing"],Ct.item,o==="small"&&Ct["is-size-small"],t),value:n,ref:l,...f,...d,children:[(0,bp.jsx)("span",{className:Ct["item-icon"],children:(0,bp.jsx)(pt,{icon:Of,className:Ct["item-indicator-icon"],size:20})}),(0,bp.jsx)("div",{className:Ct["item-text"],children:u})]})})});var jj,zj,Vw,PE=p(()=>{"use strict";Jn();jj=c(Me(),1);D5();zj=c(E(),1),Vw=(0,jj.forwardRef)(function({container:t,...n},o){return(0,zj.jsx)(rt.Portal,{container:t===void 0?Pw():t,...n,ref:o})})});function ME(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&qae(document)),e.__wpStyleRuntime}function Gae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${IE}]`))if(n.getAttribute(IE)===t)return!0;return!1}function Uj(e,t,n){if(!e.head)return;let o=ME(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Gae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(IE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function qae(e){let t=ME();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Uj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Yae(e,t){let n=ME();n.styles.set(e,t);for(let o of n.documents.keys())Uj(o,e,t)}var IE,Bw,NE=p(()=>{"use strict";IE="data-wp-hash";typeof process>"u",Yae("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Bw={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var Wj,$j,Hw,AE=p(()=>{"use strict";Ne();Jn();Wj=c(Me(),1);As();Qi();NE();FH();$j=c(E(),1),Hw=(0,Wj.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,$j.jsx)(rt.Positioner,{...HH,...o,alignItemWithTrigger:n,ref:r,className:ee(qn["box-sizing"],Bw.positioner,n&&Ct["is-align-item-with-trigger"],t)})})});var Gj,Im,qj,Yj=p(()=>{"use strict";Jn();Ne();Gj=c(Me(),1);PE();AE();P5();Qi();LH();NE();Im=c(E(),1),qj=(0,Gj.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},a){let d=(0,Im.jsx)(rt.Popup,{ref:a,className:ee(Ct.popup,OH(r),t),...s,children:(0,Im.jsx)(rt.List,{className:ee(Ct["list-chrome"],Ct["list-scroller"],Bw.list),children:i})}),l=up(o,(0,Im.jsx)(Hw,{}),d);return up(n,(0,Im.jsx)(Vw,{}),l)})});function Kj(e){let t=UH(e);return(0,OE.jsx)(Iw,{children:(0,OE.jsx)(rt.Root,{...e,...t})})}var OE,Xj=p(()=>{"use strict";Jn();V5();WH();OE=c(E(),1)});var Zj,Jj,Fw,LE=p(()=>{"use strict";Jn();Ne();Zj=c(Me(),1);Qi();Jj=c(E(),1),Fw=(0,Zj.forwardRef)(function({className:t,orientation:n,...o},r){return(0,Jj.jsx)(rt.Separator,{ref:r,className:ee(Ct.separator,t),...o})})});var Qj,ez,xp,tz,nz=p(()=>{"use strict";Jn();Ne();Qj=c(Me(),1);$e();ez=c(Pe(),1);Cf();rj();gp();tl();xp=c(E(),1),tz=(0,Qj.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,ez.__)("Select"),...s},a){return(0,xp.jsx)(di,{className:ee(el["outset-ring--focus-within-except-active"],kc["trigger-wrapper"],o==="minimal"&&kc["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,xp.jsxs)(rt.Trigger,{...s,className:ee(kc.trigger,o==="minimal"&&kc["is-minimal"]),"data-can-disable-input-layout":!0,ref:a,children:[(0,xp.jsx)(rt.Value,{placeholder:i,className:kc["trigger-value"],children:r}),(0,xp.jsx)(pt,{className:kc["trigger-caret"],icon:er,size:18})]})})})});var pi={};Wt(pi,{Group:()=>Tm,GroupLabel:()=>Pm,Item:()=>Hj,ItemDescription:()=>Rc,ItemLabel:()=>Cc,Popup:()=>qj,Portal:()=>Vw,Positioner:()=>Hw,Root:()=>Kj,Separator:()=>Fw,Trigger:()=>tz});var oz=p(()=>{"use strict";RE();EE();Fj();Lw();Dw();Yj();PE();AE();Xj();LE();nz()});function VE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Xae(document)),e.__wpStyleRuntime}function Kae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${DE}]`))if(n.getAttribute(DE)===t)return!0;return!1}function rz(e,t,n){if(!e.head)return;let o=VE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Kae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(DE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Xae(e){let t=VE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)rz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Zae(e,t){let n=VE();n.styles.set(e,t);for(let o of n.documents.keys())rz(o,e,t)}var DE,BE,iz=p(()=>{"use strict";DE="data-wp-hash";typeof process>"u",Zae("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");BE={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function Jae(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var zw,yp,jw,Mm,Nm,sz=p(()=>{"use strict";Ne();zw=c(Qo(),1),yp=c(Me(),1),jw=c(Pe(),1);$e();Q5();Ow();gp();nj();iz();Mm=c(E(),1);Nm=(0,yp.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,jw.__)("Search"),autoComplete:r="off",...i},s){let a=(0,yp.useRef)(null),d=(0,zw.useMergeRefs)([a,s]),[l,u]=(0,yp.useState)(!1);(0,zw.useIsomorphicLayoutEffect)(()=>{u(!!a.current?.labels?.length)});let f=()=>{let m=a.current;m&&(m.focus(),Jae(m))};return(0,Mm.jsx)(al,{ref:d,type:"search",className:ee(BE["search-input"],t),"aria-label":n??(l?void 0:(0,jw.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,Mm.jsx)(bE,{}),suffix:(0,Mm.jsx)(di.Slot,{padding:"minimal",className:BE["clear-slot"],children:(0,Mm.jsx)(it,{icon:$s,label:(0,jw.__)("Clear search"),onClick:f,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var az=p(()=>{"use strict";sz()});function FE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ele(document)),e.__wpStyleRuntime}function Qae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${HE}]`))if(n.getAttribute(HE)===t)return!0;return!1}function lz(e,t,n){if(!e.head)return;let o=FE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Qae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(HE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ele(e){let t=FE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)lz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function tle(e,t){let n=FE();n.styles.set(e,t);for(let o of n.documents.keys())lz(o,e,t)}var HE,cl,cz=p(()=>{"use strict";HE="data-wp-hash";typeof process>"u",tle("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');cl={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var dz,Ec,Qs,nle,ole,Uw,pz=p(()=>{"use strict";Zk();Ne();dz=c(Me(),1),Ec=c(ae(),1);As();cz();Qs=c(E(),1),nle=(0,Qs.jsx)(Ec.SVG,{className:ee(cl.label,cl["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qs.jsx)(Ec.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),ole=(0,Qs.jsx)(Ec.SVG,{className:ee(cl.label,cl["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qs.jsx)(Ec.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Uw=(0,dz.forwardRef)(function({className:t,...n},o){return(0,Qs.jsxs)(Sf.Root,{ref:o,className:ee(qn["box-sizing"],cl.root,t),...n,children:[(0,Qs.jsxs)("span",{className:cl.labels,children:[nle,ole]}),(0,Qs.jsx)(Sf.Thumb,{className:cl.thumb})]})})});var uz=p(()=>{"use strict";pz()});function zE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ile(document)),e.__wpStyleRuntime}function rle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${jE}]`))if(n.getAttribute(jE)===t)return!0;return!1}function fz(e,t,n){if(!e.head)return;let o=zE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(rle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(jE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ile(e){let t=zE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)fz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function sle(e,t){let n=zE();n.styles.set(e,t);for(let o of n.documents.keys())fz(o,e,t)}var jE,UE,mz=p(()=>{"use strict";jE="data-wp-hash";typeof process>"u",sle("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");UE={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var $E,WE,ale,Ww,gz=p(()=>{"use strict";Yi();Ne();$E=c(Me(),1);mz();Ow();Oi();WE=c(E(),1),ale=(0,$E.forwardRef)(function({render:t,...n},o){return Qn({render:t,defaultTagName:"textarea",ref:o,props:n})}),Ww=(0,$E.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...l},u){return(0,WE.jsx)(al,{ref:u,className:ee(UE.wrapper,t),style:a,render:(0,WE.jsx)(ale,{className:ee(bn.textarea,UE.textarea),rows:s,...l,render:i}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var hz=p(()=>{"use strict";gz()});var dl=p(()=>{"use strict";Ij();Ow();gp();oz();az();uz();hz()});var bz=p(()=>{"use strict"});function qE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&cle(document)),e.__wpStyleRuntime}function lle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${GE}]`))if(n.getAttribute(GE)===t)return!0;return!1}function xz(e,t,n){if(!e.head)return;let o=qE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(lle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(GE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function cle(e){let t=qE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)xz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function dle(e,t){let n=qE();n.styles.set(e,t);for(let o of n.documents.keys())xz(o,e,t)}var GE,yz,wz=p(()=>{"use strict";GE="data-wp-hash";typeof process>"u",dle("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");yz={root:"df5861c8fb684609__root"}});var vz,Tc,Am,Sz=p(()=>{"use strict";Ne();vz=c(Me(),1);dl();wz();Tc=c(E(),1),Am=(0,vz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Tc.jsxs)(Qt.Root,{className:ee(yz.root,t),children:[(0,Tc.jsx)(Qt.Label,{hideFromVision:i,children:n}),(0,Tc.jsx)(al,{ref:a,...s}),o&&(0,Tc.jsx)(Qt.Description,{children:o}),r&&(0,Tc.jsx)(Qt.Details,{children:r})]})})});var _z=p(()=>{"use strict";Sz()});var kz=p(()=>{"use strict"});var Rz,Cz,Om,YE=p(()=>{"use strict";Rz=c(Me(),1);dl();Cz=c(E(),1),Om=(0,Rz.forwardRef)(function(t,n){return(0,Cz.jsx)(pi.Item,{ref:n,...t})})});var Ez,Tz,Lm,KE=p(()=>{"use strict";Ez=c(Me(),1);dl();Tz=c(E(),1),Lm=(0,Ez.forwardRef)(function(t,n){return(0,Tz.jsx)(pi.Trigger,{ref:n,...t})})});var Pz,Fr,ple,Iz,Mz=p(()=>{"use strict";Yi();Pz=c(Me(),1);dl();YE();KE();Fr=c(E(),1),ple=(0,Fr.jsx)(Lm,{}),Iz=(0,Pz.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:a,placeholder:d,popupWidth:l="content",size:u="default",trigger:f,...m},g){let h=Qn({render:f??ple,ref:g,props:{placeholder:d,size:u}});return(0,Fr.jsxs)(Qt.Root,{className:t,children:[(0,Fr.jsx)(Qt.Label,{hideFromVision:a,children:r}),(0,Fr.jsxs)(pi.Root,{items:o,...m,children:[h,(0,Fr.jsx)(pi.Popup,{width:l,children:n!==void 0?n:o?.map(y=>(0,Fr.jsxs)(Om,{value:y,label:y.label,disabled:y.disabled,children:[(0,Fr.jsx)(pi.ItemLabel,{children:y.label}),y.description?(0,Fr.jsx)(pi.ItemDescription,{children:y.description}):null]},y.value??"null"))})]}),i&&(0,Fr.jsx)(Qt.Description,{children:i}),s&&(0,Fr.jsx)(Qt.Details,{children:s})]})})});var Nz,Az=p(()=>{"use strict";Mz();RE();EE();Lw();Dw();LE();YE();KE();Lm.displayName="SelectControl.Trigger";Tm.displayName="SelectControl.Group";Pm.displayName="SelectControl.GroupLabel";Om.displayName="SelectControl.Item";Cc.displayName="SelectControl.ItemLabel";Rc.displayName="SelectControl.ItemDescription";Nz=Object.assign(Iz,{Trigger:Lm,Group:Tm,GroupLabel:Pm,Item:Om,ItemLabel:Cc,ItemDescription:Rc,Separator:Fw})});function ZE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fle(document)),e.__wpStyleRuntime}function ule(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${XE}]`))if(n.getAttribute(XE)===t)return!0;return!1}function Oz(e,t,n){if(!e.head)return;let o=ZE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(ule(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(XE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function fle(e){let t=ZE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Oz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function mle(e,t){let n=ZE();n.styles.set(e,t);for(let o of n.documents.keys())Oz(o,e,t)}var XE,Dm,Lz=p(()=>{"use strict";XE="data-wp-hash";typeof process>"u",mle("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Dm={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var $w,jr,gle,hle,JE,Dz=p(()=>{"use strict";Ne();$w=c(Me(),1);dl();Aw();Lz();jr=c(E(),1),gle=(0,jr.jsx)(Br,{gap:"sm",align:"start"}),hle=({isStack:e,...t})=>e?(0,jr.jsx)(Br,{direction:"column",gap:"xs",...t}):(0,jr.jsx)($w.Fragment,{...t}),JE=(0,$w.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...a},d){let l=!!n||!!o;return(0,jr.jsxs)(Qt.Root,{name:s,className:ee(Dm.root,i),render:gle,children:[(0,jr.jsx)("div",{className:Dm["switch-wrapper"],children:(0,jr.jsx)(Uw,{ref:d,className:Dm.switch,...a})}),(0,jr.jsxs)(hle,{isStack:l,children:[(0,jr.jsx)(Qt.Label,{variant:"plain",hideFromVision:r,className:Dm.label,children:t}),n&&(0,jr.jsx)(Qt.Description,{children:n}),o&&(0,jr.jsx)(Qt.Details,{children:o})]})]})})});var Vz=p(()=>{"use strict";Dz()});var Bz,Pc,QE,Hz=p(()=>{"use strict";Bz=c(Me(),1);dl();Pc=c(E(),1),QE=(0,Bz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Pc.jsxs)(Qt.Root,{className:t,children:[(0,Pc.jsx)(Qt.Label,{hideFromVision:i,children:n}),(0,Pc.jsx)(Ww,{ref:a,...s}),o&&(0,Pc.jsx)(Qt.Description,{children:o}),r&&(0,Pc.jsx)(Qt.Details,{children:r})]})})});var Fz=p(()=>{"use strict";Hz()});var jz=p(()=>{"use strict"});var zz=p(()=>{"use strict"});var Uz=p(()=>{"use strict";jz();zz()});var Wz=p(()=>{"use strict";dl();bz();_z();kz();Az();Vz();Fz();Uz()});var $z=p(()=>{"use strict"});var Kt=p(()=>{"use strict";DF();xR();MF();VF();Wz();tl();Q5();q5();$z();uR();Aw();pp();Sm()});var et=xt((zUe,Gz)=>{"use strict";Gz.exports=window.wp.components});var Gw=xt((UUe,qz)=>{"use strict";qz.exports=window.wp.commands});var bo=xt((WUe,Yz)=>{"use strict";Yz.exports=window.wp.notices});var e2=xt(($Ue,Kz)=>{"use strict";Kz.exports=window.wp.plugins});var Xz,wp,qw=p(()=>{"use strict";Xz=c(H(),1),wp=(0,Xz.createContext)({})});function Jz({title:e,...t}){let n=(0,Zz.useMemo)(()=>({title:e}),[e]);return(0,t2.jsx)(Zn.Root,{...t,children:(0,t2.jsx)(wp.Provider,{value:n,children:t.children})})}var Zz,t2,Qz=p(()=>{"use strict";Xa();Zz=c(H(),1);qw();t2=c(E(),1)});var eU,nU,tU,oU=p(()=>{"use strict";eU=c(H(),1);Xa();nU=c(E(),1),tU=(0,eU.forwardRef)(function(t,n){return(0,nU.jsx)(Zn.Trigger,{ref:n,...t})})});var os,Vm=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}os={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Yw,Bm,rU,iU=p(()=>{"use strict";Yw=c(H(),1);Ne();Xa();Vm();qw();Bm=c(E(),1),rU=(0,Yw.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,Yw.useContext)(wp);return(0,Bm.jsxs)(Zn.Portal,{children:[(0,Bm.jsx)(Zn.Backdrop,{className:os.backdrop}),(0,Bm.jsx)(Zn.Popup,{ref:i,className:ee(os.popup,t,n&&os[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var sU,lU,aU,cU=p(()=>{"use strict";sU=c(H(),1);Ne();Vm();lU=c(E(),1),aU=(0,sU.forwardRef)(function({className:t,...n},o){return(0,lU.jsx)("div",{ref:o,className:ee(os.header,t),...n})})});var Kw,pU,dU,uU=p(()=>{"use strict";Kw=c(H(),1);Xa();Vm();qw();pU=c(E(),1),dU=(0,Kw.forwardRef)(function(t,n){let{title:o}=(0,Kw.useContext)(wp);return(0,pU.jsx)(Zn.Title,{ref:n,className:os.heading,...t,children:o})})});var fU,mU,n2,gU,hU=p(()=>{"use strict";fU=c(H(),1);Xa();$e();mU=c(Pe(),1);Kt();n2=c(E(),1),gU=(0,fU.forwardRef)(function(t,n){return(0,n2.jsx)(Zn.Close,{ref:n,render:(0,n2.jsx)(it,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:eC,label:(0,mU.__)("Close","wpds")})})})});var bU,o2,xU,yU=p(()=>{"use strict";bU=c(H(),1);Xa();Kt();o2=c(E(),1),xU=(0,bU.forwardRef)(function({render:t,...n},o){return(0,o2.jsx)(Zn.Close,{ref:o,render:(0,o2.jsx)(eo,{render:t}),...n})})});var wU,SU,vU,_U=p(()=>{"use strict";wU=c(H(),1);Ne();Vm();SU=c(E(),1),vU=(0,wU.forwardRef)(function({className:t,children:n,...o},r){return(0,SU.jsx)("div",{ref:r,className:ee(os.footer,t),...o,children:n})})});var ea={};Wt(ea,{Action:()=>xU,CloseIcon:()=>gU,Footer:()=>vU,Header:()=>aU,Heading:()=>dU,Popup:()=>rU,Root:()=>Jz,Trigger:()=>tU});var kU=p(()=>{"use strict";Qz();oU();iU();cU();uU();hU();yU();_U()});var RU=p(()=>{"use strict"});var rs,vp=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}rs={"box-sizing":"kgxacW-box-sizing"}});var Xw,r2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Xw={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var CU=p(()=>{"use strict"});var ta,i2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ta={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var EU,TU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}EU={input:"d-Zr1W-input"}});var na,s2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}na={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function IU(){return(0,Zw.useContext)(PU)}function a2({type:e,children:t}){return t==null?null:(0,MU.jsx)(PU.Provider,{value:e,children:t})}var Zw,MU,PU,l2=p(()=>{"use strict";Zw=c(H(),1),MU=c(E(),1),PU=(0,Zw.createContext)(null)});var NU,Hm,AU,OU=p(()=>{"use strict";Ne();NU=c(H(),1);vp();s2();l2();Hm=c(E(),1),AU=(0,NU.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},l){return(0,Hm.jsxs)("div",{ref:l,className:ee(rs["box-sizing"],na["input-layout"],na[`is-size-${r}`],o&&na["is-disabled"],i&&na["is-borderless"],t),...d,children:[(0,Hm.jsx)(a2,{type:"prefix",children:s}),n,(0,Hm.jsx)(a2,{type:"suffix",children:a})]})})});var LU,DU,c2,VU=p(()=>{"use strict";Ne();LU=c(H(),1);s2();l2();DU=c(E(),1),c2=(0,LU.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=IU(),a=t??s;if(!a)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,DU.jsx)("div",{ref:i,className:ee(na["input-layout-slot"],na[`is-${a}`],n!=="default"&&na[`is-padding-${n}`],o),...r})});c2.displayName="InputLayout.Slot"});var Jw,Qw=p(()=>{"use strict";OU();VU();Jw=Object.assign(AU,{Slot:c2})});var BU,d2,p2,HU=p(()=>{"use strict";kx();Ne();BU=c(H(),1);r2();TU();Qw();d2=c(E(),1),p2=(0,BU.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},a){return(0,d2.jsx)(Jw,{className:ee(Xw["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,d2.jsx)(bf,{ref:a,className:EU.input,...s})})})});var u2=p(()=>{"use strict";HU()});var FU,jU=p(()=>{"use strict";FU=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var pl,zU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}pl={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var UU=p(()=>{"use strict"});var ev,WU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ev={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var $U,yle,xo,GU=p(()=>{"use strict";$U=c(H(),1);Yi();Ne();WU();yle=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,xo=(0,$U.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...a},d){let l=ee(ev.stack,ev[`is-direction-${t}`],ev[`is-${i}`]),u={"--wp-ui-stack-gap":yle(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return Qn({render:s,ref:d,props:kt({style:u,className:l},a)})})});var f2=p(()=>{"use strict";GU()});var qU,m2,wle,YU,KU=p(()=>{"use strict";Ne();Ar();qU=c(H(),1);vp();f2();m2=c(E(),1),wle=e=>(0,m2.jsx)(xo,{...e,direction:"column",gap:2}),YU=(0,qU.forwardRef)(function({className:t,render:n=wle,...o},r){return(0,m2.jsx)(Zt.Root,{ref:r,className:ee(rs["box-sizing"],t),render:n,...o})})});var Fm,g2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Fm={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var XU,JU,ZU,QU=p(()=>{"use strict";Ne();Ar();XU=c(H(),1);g2();JU=c(E(),1),ZU=(0,XU.forwardRef)(function({className:t,variant:n,...o},r){return(0,JU.jsx)(Zt.Label,{ref:r,className:ee(Fm.label,n&&Fm[`is-${n}`],t),...o})})});var eW,nW,tW,oW=p(()=>{"use strict";Ne();Ar();eW=c(H(),1);g2();nW=c(E(),1),tW=(0,eW.forwardRef)(function({className:t,...n},o){return(0,nW.jsx)(Zt.Description,{ref:o,className:ee(Fm.description,t),...n})})});var rW=p(()=>{"use strict"});var iW=p(()=>{"use strict"});var sW=p(()=>{"use strict"});var aW,lW,E$e,cW=p(()=>{"use strict";Lk();aW=c(H(),1),lW=c(E(),1),E$e=(0,aW.forwardRef)(function(t,n){return(0,lW.jsx)(Ok,{ref:n,...t})})});var dW,jm,pW,uW=p(()=>{"use strict";Jn();Ne();dW=c(H(),1);$e();Kt();i2();vp();jm=c(E(),1),pW=(0,dW.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,jm.jsxs)(rt.Item,{className:ee(rs["box-sizing"],ta.item,ta["is-default"],ta[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,jm.jsx)(pt,{icon:Of,className:ee(ta["item-indicator-icon"]),size:o==="small"?20:24}),(0,jm.jsx)(rt.ItemText,{children:r})]})})});var fW,mW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}fW={positioner:"wLaC4W-positioner"}});var gW,hW,Ic,bW,xW=p(()=>{"use strict";Jn();Ne();gW=c(H(),1),hW=c(nd(),1);i2();vp();mW();jU();Ic=c(E(),1),bW=(0,gW.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,Ic.jsx)(rt.Portal,{children:(0,Ic.jsx)(rt.Positioner,{...FU,alignItemWithTrigger:!1,style:o,className:ee(rs["box-sizing"],fW.positioner,t),children:(0,Ic.jsx)(hW.ThemeProvider,{children:(0,Ic.jsx)(rt.Popup,{ref:i,className:ta.popup,...r,children:(0,Ic.jsx)(rt.List,{className:ta.list,children:(0,Ic.jsx)("div",{className:ta["list-scrollable-container"],children:n})})})})})})})});function yW(e){return(0,wW.jsx)(rt.Root,{...e})}var wW,vW=p(()=>{"use strict";Jn();wW=c(E(),1)});var SW,Sp,_W,kW=p(()=>{"use strict";Jn();Ne();SW=c(H(),1);$e();Kt();r2();zU();Qw();Sp=c(E(),1),_W=(0,SW.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,Sp.jsx)(Jw,{className:ee(Xw["outset-ring--focus-within-except-active"],pl["trigger-wrapper"],o==="minimal"&&pl["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,Sp.jsxs)(rt.Trigger,{...i,className:ee(pl.trigger,o==="minimal"&&pl["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,Sp.jsx)(rt.Value,{className:a=>ee(pl["trigger-value"],a.value===""&&pl["is-placeholder"]),children:r}),(0,Sp.jsx)(pt,{className:pl["trigger-caret"],icon:er,size:18})]})})})});var ul={};Wt(ul,{Item:()=>pW,Popup:()=>bW,Root:()=>yW,Trigger:()=>_W});var RW=p(()=>{"use strict";uW();xW();vW();kW()});var h2,CW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}h2={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var tv,b2,_le,cGe,EW=p(()=>{"use strict";Ne();tv=c(H(),1);Yi();CW();u2();b2=c(E(),1),_le=(e,t)=>function(o){return typeof e=="function"?e(kt(o,t)):(0,tv.cloneElement)(e,kt(o,t))},cGe=(0,tv.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...l},u){return(0,b2.jsx)(p2,{className:ee(h2.wrapper,t),style:a,render:_le(i||(f=>(0,b2.jsx)("textarea",{...f})),{className:h2.textarea,ref:u,rows:s,...l}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var nv=p(()=>{"use strict";CU();UU();rW();iW();u2();Qw();sW();cW();RW();EW()});var TW=p(()=>{"use strict"});function PW({className:e,label:t,description:n,children:o}){return(0,zm.jsxs)(YU,{className:e,children:[(0,zm.jsx)(ZU,{children:t}),o,n&&(0,zm.jsx)(tW,{children:n})]})}var zm,IW=p(()=>{"use strict";KU();QU();oW();zm=c(E(),1)});var MW=p(()=>{"use strict"});var NW=p(()=>{"use strict"});var ov,x2,AW,y2=p(()=>{"use strict";ov=c(H(),1),x2=(0,ov.createContext)(void 0),AW=()=>(0,ov.useContext)(x2)});var OW,LW,Um,w2=p(()=>{"use strict";OW=c(H(),1);nv();y2();LW=c(E(),1),Um=(0,OW.forwardRef)(function({size:t,...n},o){let r=AW(),i=t??r;return(0,LW.jsx)(ul.Item,{size:i,ref:o,...n})})});var DW,fl,VW,BW=p(()=>{"use strict";DW=c(H(),1);nv();IW();y2();w2();fl=c(E(),1),VW=(0,DW.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:a,...d},l){return(0,fl.jsx)(PW,{className:t,label:r,description:i,children:(0,fl.jsxs)(ul.Root,{items:o,inputRef:l,...d,children:[(0,fl.jsx)(ul.Trigger,{size:s,children:a}),(0,fl.jsx)(ul.Popup,{children:(0,fl.jsx)(x2.Provider,{value:s,children:n||o?.map(u=>(0,fl.jsx)(Um,{value:u.value,label:u.label,disabled:u.disabled,children:u.label},u.value))})})]})})})});var DGe,HW=p(()=>{"use strict";BW();w2();Um.displayName="SelectControl.Item";DGe=Object.assign(VW,{Item:Um})});var FW=p(()=>{"use strict"});var jW=p(()=>{"use strict";nv();TW();MW();NW();HW();FW()});var zW=p(()=>{"use strict"});var v2,UW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}v2={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var WW,$W,Wm,GW,qW=p(()=>{"use strict";WW=c(H(),1);Ne();ci();$W=c(nd(),1);vp();UW();Wm=c(E(),1),GW=(0,WW.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...a},d){return(0,Wm.jsx)(Jt.Portal,{children:(0,Wm.jsx)(Jt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:ee(rs["box-sizing"],i,v2.positioner),children:(0,Wm.jsx)($W.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Wm.jsx)(Jt.Popup,{ref:d,className:v2.popup,...a,children:r})})})})})});var YW,XW,KW,ZW=p(()=>{"use strict";YW=c(H(),1);ci();XW=c(E(),1),KW=(0,YW.forwardRef)(function({children:t,...n},o){return(0,XW.jsx)(Jt.Trigger,{ref:o,...n,children:t})})});function JW(e){return(0,QW.jsx)(Jt.Root,{...e})}var QW,e$=p(()=>{"use strict";ci();QW=c(E(),1)});function t$({children:e,...t}){return(0,n$.jsx)(Jt.Provider,{...t,children:e})}var n$,o$=p(()=>{"use strict";ci();n$=c(E(),1)});var Mc={};Wt(Mc,{Popup:()=>GW,Provider:()=>t$,Root:()=>JW,Trigger:()=>KW});var r$=p(()=>{"use strict";qW();ZW();e$();o$()});var ml=p(()=>{"use strict";kU();RU();jW();f2();zW();r$()});function Rle(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function Cle(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Ele(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function Tle(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function Ple(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function Ile(e=i$,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...i$,...t.context}}return e}function Mle(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function Nle(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Ale(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var s$,i$,a$,l$=p(()=>{"use strict";s$=c(Te(),1);i$={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};a$=(0,s$.combineReducers)({routes:Rle,menuItems:Cle,metaMenuItems:Ele,dashboardWidgetTypes:Tle,dashboardDefaultLayout:Ple,dashboardContext:Ile,nudges:Mle,dashboardNotices:Nle,modals:Ale})});var S2={};Wt(S2,{registerDashboardNotice:()=>Wle,registerMenuItem:()=>Dle,registerModal:()=>Yle,registerRoute:()=>Ole,registerSiteHubHelpMenuItem:()=>Vle,setDashboardContext:()=>zle,setDashboardDefaultLayout:()=>qle,setDashboardWidgetTypes:()=>jle,setNudges:()=>Ule,unregisterDashboardNotice:()=>$le,unregisterMenuItem:()=>Hle,unregisterModal:()=>Kle,unregisterRoute:()=>Lle,unregisterSiteHubHelpMenuItem:()=>Ble,updateDashboardNotice:()=>Gle,updateMenuItem:()=>Fle});function Ole(e){return{type:"REGISTER_ROUTE",route:e}}function Lle(e){return{type:"UNREGISTER_ROUTE",path:e}}function Dle(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function Vle(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function Ble(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function Hle(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function Fle(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function jle(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function zle(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function Ule(e){return{type:"SET_NUDGES",nudges:e}}function Wle(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function $le(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function Gle(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function qle(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function Yle(e){return{type:"REGISTER_MODAL",modal:e}}function Kle(e){return{type:"UNREGISTER_MODAL",id:e}}var c$=p(()=>{"use strict"});function d$(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var p$=p(()=>{"use strict"});var _2={};Wt(_2,{getCurrentNudge:()=>nce,getDashboardContext:()=>Qle,getDashboardDefaultLayout:()=>ece,getDashboardNotices:()=>ace,getDashboardWidgetTypes:()=>Jle,getMenuItems:()=>Zle,getMetaMenuItems:()=>ice,getModals:()=>lce,getNudgeByType:()=>oce,getNudges:()=>tce,getRoutes:()=>Xle,getSettingsRoute:()=>sce});function Xle(e){return e.routes}function Zle(e){return e.menuItems}function Jle(e){return e.dashboardWidgetTypes}function Qle(e){return e.dashboardContext}function ece(e){return e.dashboardDefaultLayout}function tce(e){return e.nudges}function nce(e){return e.nudges[0]??null}function oce(e,t){return e.nudges?.find(o=>o.type===t)??null}function sce(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function ace(e){return e.dashboardNotices}function lce(e){return e.modals}var u$,rce,ice,f$=p(()=>{"use strict";u$=c(Te(),1);p$();rce=[],ice=(0,u$.createSelector)((e,t)=>d$(e.metaMenuItems).find(({id:r})=>r===t)?.children??rce,e=>[e.metaMenuItems])});var rv,cce,dce,Oe,to=p(()=>{"use strict";rv=c(Te(),1);l$();c$();f$();cce="spacepress-admin",dce={reducer:a$,actions:S2,selectors:_2},Oe=(0,rv.createReduxStore)(cce,dce);(0,rv.register)(Oe)});var uv=xt((dYe,D$)=>{"use strict";D$.exports=window.wp.htmlEntities});var B$=xt((pYe,V$)=>{"use strict";V$.exports=window.wp.keycodes});function I2(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(H$);for(let o of Object.values(H$)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function M2(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function F$(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function ra(e,t,n=4.5){let o=F$(M2(e,t)),r=F$(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function j$(e){let t=I2();if(!t){e();return}let n=!1;for(let f of["primary","destructive"]){let m=t[f+"-fg"],g=t[f];((g[3]??1)<1||!ra(m,g)||!ra(m,t[f+"-hover"]))&&(e(f,f+"-foreground"),f==="destructive"&&(n=!0))}let o=n?I2():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=f=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let h=M2(f[m],g);return!ra(f.fg,h)||!ra(f["muted-fg"],h)})),s=i(o),a=f=>r.every(m=>ra(f["muted-fg"],m)),d=r.every(f=>(f[3]??1)===1&&ra(o.fg,f)&&ra(o.ring,f,3));if(d&&(s.length||!a(o))){e("muted-foreground",...s);let f=I2();d=!!f&&a(f)&&!i(f).length}let l=f=>r.every(m=>{let g=o[f+"-text"];return ra(g,m)&&ra(g,M2(o[f+"-soft"],m))}),u=!l("destructive");u&&e("destructive-text","destructive-soft"),(!d||!l("warning")||u&&!l("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var H$,z$=p(()=>{"use strict";H$={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as Rce,setHostThemeColorSettings as Cce}from"@spacepress-admin/admin-toolkit";function ui(){return bl}function Cp(e){return`${e.pathname}${e.search}${e.hash}`}function W$(e){return e==="light"||e==="dark"?e:void 0}function Tce(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function $$(e,t){A2=e,Cce(e?Rce[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;N2.delete(i)&&n.style.removeProperty(i)};for(let r of U$){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;Tce(s)?(n.style.setProperty(i,s),N2.add(i)):o(r)}N2.size&&j$((...r)=>{for(let i of r.length?r:U$)o(i)})}function O2(){let e=new URLSearchParams;return bl&&(e.set("embed","1"),A2&&e.set("theme",A2)),e}function q$(e){if(!bl)return e;let t=new URL(e,window.location.origin);for(let[n,o]of O2())t.searchParams.set(n,o);return Cp(t)}function L2(e){let t=new URL(e,window.location.origin);for(let n of Ece)t.searchParams.delete(n);return Cp(t)}function D2(e){window.parent!==window&&window.parent.postMessage(e,"*")}function Y$(e){bl&&(D2({type:G$?"spacepress:route":"spacepress:ready",route:e}),G$=!0)}function K$(e){bl&&D2({type:"spacepress:title",title:e})}function X$(e){bl&&D2({type:"spacepress:dirty",dirty:e})}function Z$(e){bl=e.embed===!0,bl&&(document.documentElement.classList.add("is-embedded"),$$(W$(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=W$(o);i&&$$(i,r)}))}var Ece,U$,bl,A2,N2,G$,ia=p(()=>{"use strict";z$();Ece=["embed","theme"],U$=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],bl=!1,N2=new Set;G$=!1});function Q$(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function Pce(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function eG(e){let t=Q$();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=Pce(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}J$=t}function Ac(){return J$??Q$()}var J$,Ep=p(()=>{"use strict"});function B2(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function oG(e){try{return decodeURIComponent(e)}catch{return e}}function Nce(e,t){let n=B2(oG(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function Ace(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Ac();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function rG(e){return Ace().some(t=>Nce(e,t))}function H2(e){return e&&typeof e=="object"?e:{}}function qm(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>Ice||!t.startsWith("/")||t.startsWith("//")||tG.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(Mce.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return nG.test(n)||nG.test(o)||tG.test(o)||rG(B2(o))?null:t}function Oce(e){let t=new URLSearchParams(e),n=qm(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return qm(r.searchParams.get("return"))}catch{return null}return null}function Lce(){return qm(H2(window.history.state)[V2])}function fv(e,t=Tp){return t?{...H2(e),[V2]:t}:e}function Dce(e=Tp){if(e)try{let t=window.history.state;if(H2(t)[V2]===e)return;window.history.replaceState(fv(t,e),"")}catch{}}function iG(e={}){if(ui()){Tp=null;return}let t=qm(e.return_path)??Oce(window.location.search);if(t){Tp=t,Dce(t);return}Tp=Lce()}function xl(){return Tp}function F2(e,t){let n=e??"/",o=qm(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=B2(oG(i.pathname));return rG(s)?n:i.href}catch{return n}}function j2(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Cp(t)):e}var V2,Ice,tG,Mce,nG,Tp,Ym=p(()=>{"use strict";ia();Ep();V2="spAdminReturnPath",Ice=1024,tG=/[\\\x00-\x20\x7f]/,Mce=/%(?![0-9a-fA-F]{2})/,nG=/(?:^|\/)\.\.(?:\/|$)/,Tp=null});function sde(e){return K2.add(e),()=>K2.delete(e)}function Mp(){return(0,RG.useSyncExternalStore)(sde,()=>Sl)}function Dc(e){Sl&&window.parent.postMessage({type:"spacepress:navigate",action:e},Sl.origin)}function X2(e){Sl&&window.parent.postMessage({type:"spacepress:editor",active:e},Sl.origin)}function CG(e){if(!ui()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){Sl={origin:n.origin,compact:o.compact};for(let r of K2)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&Sl?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),Sl=void 0}}var RG,Sl,K2,wv=p(()=>{"use strict";RG=c(H(),1);ia();K2=new Set});function yde(e){return iT.add(e),()=>iT.delete(e)}function AG(){return(0,NG.useSyncExternalStore)(yde,()=>rT)}function aT(e){rT={...rT,...e};for(let t of iT)t()}function OG(...e){for(let t of e)Op.add(t)}function DG(e,t){if(!Op.has(e)||!Op.has(t))return!1;for(let n of sT)n();return!0}function Cv(e){return sT.add(e),()=>{sT.delete(e)}}function VG(e){return kv=e,()=>{kv===e&&(kv=void 0)}}function BG(){_l.clear(),Op.clear(),mi.clear(),Xm.clear(),aT({canvas:!1})}function FG(e,t){Xm.get(e)?.edits!==t&&Xm.delete(e)}function cT(e,t,n,o){let r=window.spReactBlocks?.[t]?.renderHtml;if(!r||!n||typeof n!="object"||Array.isArray(n))return;let i=e.createElement("template");try{i.innerHTML=r({...n},o)}catch{return}for(let s of i.content.querySelectorAll("script"))s.remove();if(i.content.childElementCount||i.content.textContent?.trim())return i.content}function jG(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=l=>Array.from(l.querySelectorAll('link[rel="stylesheet"], style')),a=s(i);s(r).forEach(({sheet:l},u)=>{l?.disabled&&a[u].remove()});for(let l of i.querySelectorAll(wde))l.remove();for(let l of vde)for(let u of i.querySelectorAll("."+l))u.classList.remove(l);for(let l of i.querySelectorAll("[data-block]")){let u=o(l.getAttribute("data-block")??""),f=l.querySelector(":scope > .sp-react-island-canvas"),m=l.getAttribute("data-type");if(f&&m&&!f.querySelector("sp-slot, [data-block]")){let b=cT(r,m,u,!1);b&&f.replaceChildren(b)}let g=typeof u?.url=="string"?u.url:void 0,h=g&&l.querySelector(".wp-block-button__link");if(!h)continue;let y=r.createElement("a");for(let{name:b,value:x}of Array.from(h.attributes))y.setAttribute(b,x);y.setAttribute("href",g),y.append(...Array.from(h.childNodes)),h.replaceWith(y)}for(let l of i.querySelectorAll("mark.wp-note"))l.replaceWith(...Array.from(l.childNodes));for(let l of i.querySelectorAll("a[data-sp-href]"))l.setAttribute("href",l.getAttribute("data-sp-href")??"");for(let l of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let u of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])l.removeAttribute(u);for(let l of i.querySelectorAll("*")){l.hasAttribute("data-sp-edit-record-title")&&l.removeAttribute("title");for(let{name:u}of Array.from(l.attributes))(u==="contenteditable"||u==="inert"||u==="data-studio-chosen"||u==="data-studio-noted"||u==="draggable"||u==="tabindex"||u==="role"&&l.getAttribute(u)==="textbox"||u==="data-sp-collection"||u==="data-sp-record"||u.startsWith("data-sp-edit")||u.startsWith("on"))&&l.removeAttribute(u)}i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let d=r.createElement("style");d.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(d),Xm.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var NG,as,rT,iT,Op,sT,Rv,LG,kv,lT,mi,_l,Xm,HG,wde,vde,gi=p(()=>{"use strict";NG=c(H(),1),as=(e,t)=>`${e}/${t}`,rT={canvas:!1},iT=new Set;Op=new Set,sT=new Set;Rv=()=>Op.size>1,LG=e=>Op.has(e);lT=()=>kv;mi=new Map,_l=new Map;Xm=new Map,HG=e=>Xm.get(e)?.html;wde="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder], .collaborators-overlay-full",vde=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing","is-collaborator-selected"]});var $r=xt((NKe,WG)=>{"use strict";WG.exports=window.wp.editor});var GG=xt((AKe,$G)=>{"use strict";$G.exports=window.wp.mediaUtils});var qG=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as Tde,viewToQuery as Pde}from"@spacepress-admin/admin-toolkit";function Ide(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function Ode({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,Ev.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:a}){let[d,l]=(0,or.useState)(e),u=(0,Tv.useRegistry)(),{record:f,hasResolved:m}=(0,Fc.useEntityRecord)("root","postType",t),g=(0,Tv.useSelect)(L=>L(Fc.store).canUser("create",{kind:"postType",name:t}),[t]),[h,y]=(0,or.useState)();(0,or.useEffect)(()=>{if(m&&!h){let L=f?.default_view??YG;y({...L,type:"pickerGrid",layout:{}})}},[f?.default_view,m,h]);let b=(0,or.useMemo)(()=>h?Pde(h,t):{},[t,h]),x=(0,or.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:w,fields:_}=s({postType:t}),{records:v,totalItems:S,totalPages:R,hasResolved:C}=Nde("postType",t,x,{enabled:m&&!!h}),I=(0,or.useMemo)(()=>[{id:"select",label:(0,Ev.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let L={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},M=await u.resolveSelect(Fc.store).getEntityRecords("postType",t,L),N=r?M:M?.[0];N&&o(N)},supportsBulk:!!r}],[r,o,u,d,t,n]),P=(0,or.useCallback)(L=>{m&&y(L)},[y,m]);return(0,kl.jsxs)(kl.Fragment,{children:[g&&f&&"import_handler"in f&&(0,kl.jsx)(KG.DropZone,{onFilesDrop:L=>{let k=L,M=n?.media_type;if(M){let N=Array.isArray(M)?M:M.split(",");k=L.filter(O=>N.some(T=>O.type===T||O.type.startsWith(T.replace("*",""))))}k.length>0&&typeof f.import_handler=="string"&&import(f.import_handler).then(N=>{Ide(N)&&N.default(u,k)}).catch(N=>{console.error("Error loading import handler:",N)})},label:(0,Ev.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,kl.jsx)(a,{data:v??[],fields:_,view:h??YG,actions:I,defaultLayouts:{pickerGrid:{}},onChangeView:P,isLoading:!m||!C||w,paginationInfo:{totalItems:S??0,totalPages:R??0},selection:d,onChangeSelection:l,getItemId:Ade,itemListLabel:i})]})}var or,Fc,Ev,KG,Tv,kl,Mde,Nde,Ade,YG,Lde,XG,ZG=p(()=>{"use strict";or=c(H(),1),Fc=c(wt(),1),Ev=c(Pe(),1),KG=c(et(),1),Tv=c(Te(),1);qG();kl=c(E(),1);Mde=Tde(Fc.privateApis),Nde=Mde.useEntityRecordsWithPermissions,Ade=e=>e.id.toString(),YG={type:"pickerGrid",page:1,search:""};Lde=(0,or.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,kl.jsx)(Ode,{...o,usePostFields:e,DataViewsPicker:t})}}}),XG=Lde});var JG=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function uT({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,Pv.useState)(!1),a=(0,oq.useRegistry)(),d=(0,Pv.useMemo)(()=>r?Array.isArray(r)?r.map(l=>l.toString()):[r.toString()]:[],[r]);return(0,cs.jsxs)(cs.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,cs.jsx)(Lp.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Zm.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,cs.jsx)(Lp.FormFileUpload,{accept:n?n.map(l=>`${l}/*`).join(","):"*",onChange:l=>{let u=l.target.files;if(u){let f=Array.from(u);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(a,f)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,Zm.__)("Failed to load media uploader.","spacepress-admin");a.dispatch(rq.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:l})=>(0,cs.jsx)(Lp.Button,{icon:v5,onClick:l,children:(0,Zm.__)("Upload","spacepress-admin")})}),children:(0,cs.jsx)(eq.Suspense,{fallback:null,children:(0,cs.jsx)(XG,{currentSelection:d,onSelect:l=>{t(Array.isArray(l)?l.map(QG):QG(l)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,Zm.__)("Media list","spacepress-admin")})})})]})}var eq,tq,Lp,Pv,nq,Zm,oq,rq,cs,Dde,QG,Iv=p(()=>{"use strict";eq=c(H(),1),tq=c(Ia(),1),Lp=c(et(),1),Pv=c(Me(),1),nq=c(GG(),1),Zm=c(Pe(),1);$e();oq=c(Te(),1),rq=c(bo(),1);ZG();JG();cs=c(E(),1),Dde=e=>({...(0,nq.transformAttachment)(e),type:e.media_type}),QG=e=>Dde(e);(0,tq.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>uT,10)});import{useEntityValidity as Vde}from"@spacepress-admin/admin-toolkit";import{useParams as iq}from"@wordpress/route";function Bde(){let e=iq({from:"/collections/$collection/$slug",shouldThrow:!1}),t=iq({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Dp.useSelect)(i=>{let s=i(Jm.store),a=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:a,postType:d,creating:!!a&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,jc.jsx)(ds.Suspense,{fallback:null,children:(0,jc.jsx)(Fde,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function Hde({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:a,Loading:d,allowed:l,bootstrap:u,collectionSpec:f,defaults:m,fromNative:g,toNative:h,useLoad:y,object:b,map:x}=r,[w]=(0,ds.useState)(()=>new i),{setIsEntityValid:_}=Vde(),{lockPostSaving:v,unlockPostSaving:S,lockPostAutosaving:R,unlockPostAutosaving:C}=(0,Dp.useDispatch)(Jm.store),I=y(()=>f(e),[e]),{base:P,edited:L,pending:k}=(0,Dp.useSelect)(D=>{let B=D(fT.store);return{base:B.getEntityRecord("postType",t,n),edited:B.getEditedEntityRecord("postType",t,n),pending:B.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:M}=(0,Dp.useDispatch)(fT.store),{record:N,values:O,omit:T}=(0,ds.useMemo)(()=>{let D=P&&L&&{...L,meta:{...x(b(P).meta??{}),...x(b(L).meta??{})}},B=I.kind==="ready"&&D?g(I.value,D):void 0;if(!o&&I.kind==="ready"&&B){let{role:$}=u(),U=m(I.value.columns,z=>l(z.create,$)),q=g(I.value,k??{});for(let[z,W]of Object.entries(U))B[z]==null&&!(z in q)&&(B[z]=W)}let V=I.kind==="ready"?[I.value.primaryKey,I.value.title??"",I.value.content??"",I.value.slug??"","status","publishedAt"]:[];return{record:D,values:B,omit:V}},[I,P,L,k,o,l,u,m,g,x,b]),A=a(I.kind==="ready"&&O?{fields:I.value.columns,values:O,objects:w,omit:T,editing:o}:void 0),F=A.valid;return(0,ds.useEffect)(()=>{let D=`spacepress-fields:${e}/${n}`;return _(F),F||(v(D),R(D)),()=>{S(D),C(D),_(!0)}},[F,e,n,_,v,S,R,C]),N?(0,jc.jsx)(Jm.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:I.kind!=="ready"?(0,jc.jsx)(d,{state:I}):(0,jc.jsx)(s,{fields:I.value.columns,editing:o,values:O??{},objects:w,jsonDrafts:A,omit:T,onChange:(D,B)=>{let V=h(I.value,{[D]:B});M("postType",t,n,{...V,...V.meta?{meta:{...x(b(k??{}).meta??{}),...b(V.meta??{})}}:{}})}})}):null}var ds,sq,Jm,Dp,fT,jc,Fde,aq=p(()=>{"use strict";ds=c(H(),1),sq=c(e2(),1),Jm=c($r(),1),Dp=c(Te(),1),fT=c(wt(),1),jc=c(E(),1);Fde=(0,ds.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,jc.jsx)(Hde,{...n,collection:o,schemaMod:e})}}});(0,sq.registerPlugin)("spacepress-admin-content-fields",{render:Bde})});import{unlock as jde}from"@spacepress-admin/admin-toolkit";var lq,cq=p(()=>{"use strict";lq=c(Ia(),1);(0,lq.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=jde(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});import{unlock as pq}from"@spacepress-admin/admin-toolkit";function gq({postId:e,current:t}){let n=(0,Vp.useSelect)(r=>{let i=r(Mv.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=pq((0,Vp.useDispatch)(Mv.store));return(0,yo.jsx)(Ao.DropdownMenu,{icon:nC,label:(0,Pn.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,yo.jsx)(Ao.MenuGroup,{label:(0,Pn.sprintf)((0,Pn.__)("Current build %s","spacepress-admin"),t),children:(0,yo.jsx)(xq,{path:zde(e),infoOf:mq,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function hq(){return(0,Vp.useSelect)(t=>{let{getCurrentRevision:n}=pq(t(Mv.store));return n()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,yo.jsx)(Ao.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,Pn.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function bq({id:e,name:t}){let{createInfoNotice:n}=(0,Vp.useDispatch)(fq.store),o=i=>!dq(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(dq(i))),n((0,Pn.sprintf)((0,Pn.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,yo.jsx)(Ao.DropdownMenu,{icon:NR,label:(0,Pn.sprintf)((0,Pn.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,yo.jsx)(Ao.MenuGroup,{label:(0,Pn.__)("Bring back text from","spacepress-admin"),children:(0,yo.jsx)(xq,{path:Ude(e),isDisabled:o,infoOf:s=>s.textGone?(0,Pn.__)("Its text is no longer stored","spacepress-admin"):o(s)?(0,Pn.__)("Made for earlier code","spacepress-admin"):s.versionId?mq(s):void 0,onChoose:s=>{i(),r(s)}})})})}function xq({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,Qm.useState)(null),[s,a]=(0,Qm.useState)(!1);return(0,Qm.useEffect)(()=>{let d=new AbortController;return(0,uq.default)({path:e,signal:d.signal}).then(l=>{d.signal.aborted||(Array.isArray(l)?i(l):a(!0))}).catch(()=>{d.signal.aborted||a(!0)}),()=>d.abort()},[e]),s?(0,yo.jsx)(Ao.MenuItem,{disabled:!0,children:(0,Pn.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,yo.jsx)(yo.Fragment,{children:r.map(d=>(0,yo.jsx)(Ao.MenuItem,{disabled:n(d),info:t(d),onClick:()=>o(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,yo.jsx)(Ao.MenuItem,{disabled:!0,children:(0,Pn.__)("No saved revisions yet.","spacepress-admin")}):(0,yo.jsx)(Ao.Spinner,{})}var Qm,uq,Ao,Vp,Mv,Pn,fq,yo,mq,zde,Ude,dq,Nv=p(()=>{"use strict";Qm=c(H(),1),uq=c(ao(),1),Ao=c(et(),1),Vp=c(Te(),1),Mv=c($r(),1),Pn=c(Pe(),1);$e();fq=c(bo(),1),yo=c(E(),1),mq=({versionId:e})=>e?(0,Pn.sprintf)((0,Pn.__)("Build %s","spacepress-admin"),e):(0,Pn.__)("Build unknown","spacepress-admin"),zde=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",Ude=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",dq=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var aa=p(()=>{"use strict"});var $de,tXe,Rl=p(()=>{"use strict";aa();$de=new Map([["published","publish"],["scheduled","future"]]),tXe=new Map([...$de].map(([e,t])=>[t,e]))});var vq,Gde,Cl=p(()=>{"use strict";vq=c(E(),1),Gde=c(H(),1)});var Sq,Bp,sXe,zc=p(()=>{"use strict";Sq=c(E(),1),Bp=c(H(),1);Rl();Cl();sXe=(0,Bp.createContext)(null)});function Sn(e,t="default",n){return{...qde[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var qde,hi=p(()=>{"use strict";qde={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var _q,kq,dXe,hT=p(()=>{"use strict";_q=c(E(),1),kq=c(H(),1);hi();dXe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var xT,la,wXe,yT=p(()=>{"use strict";xT=c(E(),1),la=c(H(),1);hi();Rl();aa();zc();hT();Cl();wXe=(0,la.createContext)(null)});function Lv(e,t){return t?t.kind==="text"?ps(e).trim()?[ps(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>Lv(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>Lv(e[n],o)):[]:[]}function Dv(e,t,n,o){let r=e.map(s=>({title:s.some(a=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[a]?.label??"")),alt:s.every(a=>t[a]?.kind==="media"||/ alt$/i.test(t[a]?.label??"")),text:s.flatMap(a=>Lv(n[a],t[a])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r.find(s=>!s.alt)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i&&!s.alt&&s.text!==i?.text)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function Jde({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,a=Array.isArray(n)?n:[],d=t.item??{kind:"text"},l=f=>{let m=a.slice();f(m),r(e,m)},u=(f,m)=>l(g=>g.splice(m,0,...g.splice(f,1)));return(0,Ee.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Ee.jsx)("legend",{children:t.label}),a.map((f,m)=>{let g=`${e}.${m}`,h=`${t.label??"Item"} ${m+1}`,y=s===g||s?.startsWith(g+".");return(0,Ee.jsxs)("div",{className:"sp-ui-content-item","data-active":y||void 0,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Ee.jsx)("span",{children:m+1}),(0,Ee.jsx)(it,{...Sn("ghost","compact"),icon:Vr,label:`Move ${h} up`,disabled:m===0,onClick:()=>u(m,m-1)}),(0,Ee.jsx)(it,{...Sn("ghost","compact"),icon:Ki,label:`Move ${h} down`,disabled:m===a.length-1,onClick:()=>u(m,m+1)}),(0,Ee.jsx)(it,{...Sn("ghost","compact"),icon:qs,label:`Duplicate ${h}`,onClick:()=>l(b=>b.splice(m+1,0,structuredClone(f)))}),(0,Ee.jsx)(it,{...Sn("ghost","compact"),icon:yc,label:`Remove ${h}`,disabled:a.length<=(t.minItems??0),onClick:()=>l(b=>b.splice(m,1))})]}),(0,Ee.jsx)(vT,{...o,path:g,field:{...d,label:d.label||h},value:f,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,Ee.jsxs)(eo,{...Sn("secondary","compact"),onClick:()=>l(f=>f.push(i(d))),children:[(0,Ee.jsx)(eo.Icon,{icon:hc})," Add"]})]})}function wT(e){if(!e.trim())return;let t=Number(e);return Number.isFinite(t)?t:void 0}function vT({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:a,activePath:d}=i,l=t.label||e,u={label:l,onFocus:()=>i.onFocusField?.(e),hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Ee.jsx)(Jde,{...i,path:e,field:t,value:n});case"object":return(0,Ee.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":l,children:Object.entries(t.fields??{}).map(([f,m])=>(0,Ee.jsx)(vT,{...i,path:`${e}.${f}`,field:{...m,label:m.label||f},value:n?.[f],required:t.required?.includes(f)},f))});case"boolean":return(0,Ee.jsx)(JE,{onFocus:u.onFocus,label:l,checked:!!n,onCheckedChange:f=>s(e,f)});case"choice":{let f=(t.options??[]).map(h=>({label:h,value:h})),m=o?f:[{label:"Not set",value:null},...f],g=ps(n)||(o?t.options?.[0]:null)||null;return(0,Ee.jsx)(Nz,{...u,items:m,value:m.find(h=>h.value===g)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,Ee.jsxs)("div",{className:"sp-ui-content-media",children:[a({value:ps(n),label:l,onSelect:f=>s(e,f)}),(0,Ee.jsx)(Am,{...u,label:`${l} address`,value:ps(n),onValueChange:f=>s(e,f)})]});case"number":return(0,Ee.jsx)(Am,{...u,type:"number",value:ps(n),onValueChange:f=>s(e,wT(f))});case"url":return(0,Ee.jsx)(Am,{...u,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:ps(n),onValueChange:f=>s(e,f)});default:return(0,Ee.jsx)(QE,{...u,rows:1,value:ps(n),onValueChange:f=>s(e,f),onKeyDown:f=>{f.key==="Enter"&&!f.nativeEvent.isComposing&&f.preventDefault()}})}}function Qde({keys:e,label:t,values:n,onChange:o,activePath:r,onFocusField:i}){let s=(0,no.useId)();return(0,Ee.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Ee.jsx)("span",{id:s,className:"sp-ui-content-label",children:t}),(0,Ee.jsx)(di,{role:"group","aria-labelledby":s,children:(0,Ee.jsx)("span",{className:"sp-ui-content-parts",children:e.map((a,d)=>(0,Ee.jsx)("textarea",{rows:1,onFocus:()=>i?.(a),value:ps(n[a]),"data-active":r===a||void 0,"aria-label":`${t}, part ${d+1} of ${e.length}`,onChange:l=>o(a,l.target.value),onKeyDown:l=>{l.key==="Enter"&&!l.nativeEvent.isComposing&&l.preventDefault()}},a))})})]})}function epe({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(a=>t[a]?.kind==="text"&&!/ alt$/i.test(t[a]?.label??"")),s=i.length>1;return(0,Ee.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Ee.jsx)(Qde,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(a=>t[a]&&!(s&&i.includes(a))).map(a=>(0,Ee.jsx)(vT,{...r,path:a,field:t[a],value:n[a],required:o?.includes(a)},a))]})}function tpe(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,a=n.at(-1);a&&a.shared?.id===s?.id&&a.shared?.name===s?.name?r?a.lines.at(-1).push(i):a.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function npe({shared:e,actions:t,children:n}){let o=(0,no.useId)(),{where:r,pages:i}=e.all??e;return(0,Ee.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,Ee.jsx)(pt,{icon:yw,size:20}),(0,Ee.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,Ee.jsxs)("details",{children:[(0,Ee.jsx)("summary",{children:r}),(0,Ee.jsx)("ul",{children:i.map(s=>(0,Ee.jsx)("li",{children:s},s))})]}):(0,Ee.jsx)("p",{children:r})]}),n]})}function Vv({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onFocusField:a,onReveal:d,createItem:l,renderMedia:u,renderShared:f}){let m=(0,no.useMemo)(()=>{let T=(t??[]).map(D=>D.map(B=>B.filter(V=>e[V])).filter(B=>B.length)).filter(D=>D.length),A=new Set(T.flat(2)),F=Object.keys(e).filter(D=>!A.has(D)).map(D=>[D]);return F.length?[...T,F]:T},[e,t]),[g,h]=(0,no.useState)(null),[y,b]=(0,no.useState)(""),[x,w]=(0,no.useState)(null),_=(0,no.useRef)(null),v=(0,no.useRef)(null),S=m.length<2,R=S?0:g;(0,no.useEffect)(()=>{i?.path===null&&h(null);let T=i?.path;if(!T)return;let A=m.findIndex(F=>F.flat().includes(Zde(T)));A>=0&&h(A)},[i,m]),(0,no.useEffect)(()=>{let T=i&&_.current?.querySelector("[data-active]");T&&!T.contains(T.ownerDocument.activeElement)&&T.scrollIntoView?.({block:a?"center":"nearest"})},[i,R]),(0,no.useEffect)(()=>{v.current&&(_.current?.querySelector(v.current)?.focus(),v.current=null)},[R]);let C=r?.map(T=>(0,Ee.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",T," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},T));if(!m.length)return C?.length?(0,Ee.jsx)("div",{className:"sp-ui-content",children:C}):null;let I={onChange:s,onFocusField:a,createItem:l,renderMedia:u,activePath:i?.path??void 0},P=(0,Ee.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function L(T){h(T),d?.(m[T].flat())}if(R===null||!m[R]){let T=y.trim().toLowerCase(),A=m.map((F,D)=>({index:D,shared:F.flat().every(B=>e[B]?.shared)&&F.flat().some(B=>!e[B].shared.alone),...Dv(F,e,o,D)})).filter(F=>F.search.includes(T));return(0,Ee.jsxs)("div",{ref:_,className:"sp-ui-content",children:[C,P,m.length>8&&(0,Ee.jsx)(Nm,{"aria-label":"Search page content",placeholder:"Search",value:y,onValueChange:b}),(0,Ee.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:A.map(F=>(0,Ee.jsx)("li",{children:(0,Ee.jsxs)("button",{type:"button","data-section":F.index,onClick:()=>{v.current="h2",L(F.index)},children:[(0,Ee.jsx)("span",{children:F.title}),F.shared&&(0,Ee.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,Ee.jsx)(pt,{icon:yw,size:20})}),F.summary&&(0,Ee.jsx)("small",{children:F.summary})]})},F.index))}),!A.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let k=m[R],M=S&&a&&k.length>8,N=M&&x?k.filter(([T])=>x.keys.has(T)):k;function O(T){let A=T.trim().toLowerCase(),F=k.filter(D=>D.some(B=>[e[B]?.label??B,...Lv(o[B],e[B]),ps(o[B])].some(V=>V.toLowerCase().includes(A))));w(T?{term:T,keys:new Set(F.map(([D])=>D))}:null),_.current?.scrollIntoView?.({block:"start"})}return(0,Ee.jsxs)("div",{ref:_,className:"sp-ui-content",children:[C,P,M&&(0,Ee.jsx)("div",{className:"sp-ui-content-search",children:(0,Ee.jsx)(Nm,{"aria-label":"Find a field",placeholder:"Find a field or text",value:x?.term??"",onValueChange:O})}),!N.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching fields."}),!S&&(0,Ee.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Ee.jsx)(it,{...Sn("ghost","compact"),icon:gc,label:"All sections",onClick:()=>{v.current=`[data-section="${R}"]`,h(null)}}),(0,Ee.jsx)("h2",{tabIndex:-1,children:Dv(N,e,o,R).title}),(0,Ee.jsx)(it,{...Sn("ghost","compact"),icon:Vr,label:"Previous section",disabled:R===0,onClick:()=>L(R-1)}),(0,Ee.jsx)(it,{...Sn("ghost","compact"),icon:Ki,label:"Next section",disabled:R===m.length-1,onClick:()=>L(R+1)})]}),(0,Ee.jsx)("div",{className:"sp-ui-content-fields",children:tpe(N,e).map(T=>{let A=T.lines.map(F=>(0,Ee.jsx)(epe,{...I,keys:F,fields:e,values:o,required:n},F[0]));return T.shared?(0,Ee.jsx)(npe,{shared:T.shared,actions:f?.(T.shared),children:A},T.lines[0][0]):A})},R)]})}var Ee,no,Zde,ps,Cq=p(()=>{"use strict";Ee=c(E(),1);Kt();$e();no=c(H(),1);hi();Zde=e=>e.split(".")[0],ps=e=>typeof e=="string"||typeof e=="number"?String(e):""});var ST,ng,Bv=p(()=>{"use strict";ST=c(E(),1),ng=c(H(),1);hi();Rl();aa();hT();yT();zc();Cl()});var _T=p(()=>{"use strict";aa()});var kT,og,ZXe,Pq=p(()=>{"use strict";kT=c(E(),1),og=c(H(),1);hi();_T();Rl();aa();zc();Cl();ZXe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var RT,upe,CT=p(()=>{"use strict";RT=c(E(),1),upe=c(H(),1);Rl();aa();Bv();hi();_T();zc();Cl()});var ET,Hv,Iq=p(()=>{"use strict";ET=c(E(),1),Hv=c(H(),1);hi();Rl();aa();Bv();CT();zc();Cl()});var Mq,Nq=p(()=>{"use strict";Mq=c(E(),1);hi();Cl()});var Aq,Oq=p(()=>{"use strict";Aq=c(E(),1);hi()});var TT=p(()=>{"use strict";aa();Rl();zc();hi();yT();Cq();Bv();Pq();Iq();CT();Nq();Oq()});var tn=xt((FZe,Lq)=>{"use strict";Lq.exports=window.wp.blockEditor});var Fv,fpe,PT,ln,Gr=p(()=>{"use strict";Fv=c(H(),1),fpe={on:!1,available:!1,body:null,data:!1,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:null,setWhole:()=>{},notesRoom:null},PT=(0,Fv.createContext)(fpe),ln=()=>(0,Fv.useContext)(PT)});function Wv(e,t,n){if(!t.url)return t.alt||n.alt;if(ca(t.url)===ca(n.url))return t.alt;let o=Fq.get(ca(t.url));return t.alt&&t.alt===o?n.alt:(jv(e,t.alt===n.alt?void 0:{url:n.url,alt:t.alt,suggestion:n.alt}),t.alt)}function jq({at:e,url:t,alt:n,describe:o}){let r=(0,bi.useSyncExternalStore)(s=>(MT.add(s),()=>MT.delete(s)),()=>IT.get(e));if(!r||r.url!==t||r.alt!==n)return null;let{suggestion:i}=r;return(0,ht.jsxs)("div",{className:"studio-ask",role:"group","aria-label":(0,nn.__)("Description of the new picture","spacepress-admin"),children:[(0,ht.jsx)("p",{role:"status",children:n?(0,nn.sprintf)((0,nn.__)("\u201C%s\u201D was written for the picture before this one.","spacepress-admin"),n):(0,nn.__)("The picture before this one had no description, as decoration has none.","spacepress-admin")}),(0,ht.jsxs)("div",{children:[i&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{jv(e),o(i)},children:(0,nn.sprintf)((0,nn.__)("Use \u201C%s\u201D","spacepress-admin"),i)}),n&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{jv(e),o("")},children:(0,nn.__)("Clear it","spacepress-admin")}),(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>jv(e),children:n?(0,nn.__)("Keep it","spacepress-admin"):(0,nn.__)("Leave it empty","spacepress-admin")})]})]})}function Dq(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function gpe(e){let[t,n]=(0,bi.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>Dq(r.contentDocument,window.location.origin))),[o]=(0,bi.useState)(e);return(0,bi.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,mpe).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?Dq(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function $v({value:e,of:t,choose:n,back:o}){let r=gpe(ln().links),[i,s]=(0,bi.useState)(!1),{createErrorNotice:a}=(0,Uv.useDispatch)(Hq.store),{library:d,upload:l}=(0,Uv.useSelect)(g=>({library:g(Vq.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:g(Bq.store).getSettings().mediaUpload}),[]);(0,bi.useEffect)(()=>{for(let g of d??[])Fq.set(ca(g.source_url),g.alt_text??"")},[d]);let u=(0,bi.useMemo)(()=>{let g=new Map;for(let h of d??[])g.set(ca(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...r.map(h=>[ca(h.url),g.get(ca(h.url))??h]),...g]).values())},[r,d]),f=e&&ca(e);function m(g){!g?.length||!l||(s(!0),l({allowedTypes:["image"],filesList:g,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(s(!1),n({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{s(!1),a((typeof h=="string"?h:h.message)||(0,nn.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,ht.jsxs)("div",{className:"studio-pictures",children:[(0,ht.jsxs)("header",{children:[(0,ht.jsx)("button",{type:"button",className:"studio-tool","aria-label":(0,nn.__)("Back","spacepress-admin"),onClick:o,children:(0,ht.jsx)(zv.Icon,{icon:Xi,size:18})}),(0,ht.jsx)("h2",{children:(0,nn.__)("Pictures","spacepress-admin")}),l&&(0,ht.jsx)(zv.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:i,onChange:g=>m(g.currentTarget.files),children:i?(0,nn.__)("Uploading","spacepress-admin"):(0,nn.__)("Upload","spacepress-admin")})]}),t&&(0,ht.jsx)(jq,{...t,url:e}),(0,ht.jsx)("ul",{children:u.map(({thumb:g,...h})=>(0,ht.jsx)("li",{children:(0,ht.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":ca(h.url)===f,onClick:()=>n(h),children:(0,ht.jsx)("img",{src:g,alt:"",loading:"lazy"})})},h.url))}),!u.length&&d!==null&&(0,ht.jsx)("p",{className:"studio-hint",children:(0,nn.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function rg({at:e,url:t,alt:n,replace:o,remove:r,describe:i}){return(0,ht.jsxs)(ht.Fragment,{children:[t&&(0,ht.jsx)("div",{className:"studio-picture",children:(0,ht.jsx)("img",{src:t,alt:""})}),(0,ht.jsxs)("div",{className:"studio-pair",children:[(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:o,children:t?(0,nn.__)("Replace","spacepress-admin"):(0,nn.__)("Choose picture","spacepress-admin")}),t&&r&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:r,children:(0,nn.__)("Remove","spacepress-admin")})]}),e&&i&&(0,ht.jsx)(jq,{at:e,url:t,alt:n??"",describe:i}),t&&i&&(0,ht.jsxs)("label",{className:"studio-row",children:[(0,ht.jsx)("span",{children:(0,nn.__)("Describe","spacepress-admin")}),(0,ht.jsx)("input",{type:"text",value:n??"",placeholder:(0,nn.__)("What it shows","spacepress-admin"),onChange:s=>i(s.target.value)})]})]})}var bi,zv,Vq,Uv,Bq,nn,Hq,ht,IT,MT,jv,Fq,ca,mpe,NT=p(()=>{"use strict";bi=c(H(),1),zv=c(et(),1),Vq=c(wt(),1),Uv=c(Te(),1),Bq=c(tn(),1),nn=c(Pe(),1);$e();Hq=c(bo(),1);Gr();ht=c(E(),1),IT=new Map,MT=new Set,jv=(e,t)=>{t?IT.set(e,t):IT.delete(e);for(let n of MT)n()},Fq=new Map,ca=e=>URL.canParse(e,window.location.origin)?new URL(e,window.location.origin).pathname:e;mpe=12});function Hp({label:e,className:t,children:n}){return(0,Oo.jsx)("div",{role:"group","aria-label":e,className:ee("studio-pill",t),children:n})}function da({label:e,value:t,options:n,onChange:o,className:r}){return(0,Oo.jsx)("div",{role:"group","aria-label":e,className:ee("studio-segments",r),children:n.map(i=>(0,Oo.jsx)("button",{type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var zq,Gv,Oo,Uq,Wq,$q,gt,us=p(()=>{"use strict";zq=c(H(),1);Ne();Gv=c(et(),1),Oo=c(E(),1),Uq=(0,Oo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Oo.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),Wq=(0,Oo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Oo.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),$q=(0,Oo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Oo.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),gt=(0,zq.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...a},d){return(0,Oo.jsx)(Gv.Tooltip,{text:n,delay:500,children:(0,Oo.jsxs)("button",{ref:d,type:"button",...a,className:ee("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,Oo.jsx)(Gv.Icon,{icon:t,size:o}),s]})})})});function Gq({fields:e,values:t,sections:n,inline:o},r){let i=o.alt?.(e,r);if(i)return i;let s=n?.flat().find(u=>u.includes(r))?.filter(u=>e[u]?.kind==="text"&&/ alt$/i.test(e[u].label??""))??[];if(s.length===1)return s[0];let a=r.split(".").slice(0,-1).join("."),d=a?o.field(e,a)?.fields:e,l=Object.entries(d??{}).filter(([u,f])=>f.kind==="text"&&/^(alt|description|describe)$/i.test(u)&&typeof o.get(t,[a,u].filter(Boolean).join("."))!="object");return l.length===1?[a,l[0][0]].filter(Boolean).join("."):null}function qq({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,wo.__)("On","spacepress-admin"),a=(0,wo.__)("Off","spacepress-admin"),d=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:a}]:(t.options??[]).map(f=>({value:f,label:f})),l=t.kind==="boolean"?n?"true":"":String(n||d[0]?.value),u=f=>o(t.kind==="boolean"?!!f:f);return(0,Ge.jsxs)("div",{className:"studio-row",children:[(0,Ge.jsx)("span",{"aria-hidden":"true",children:r}),(0,Ge.jsx)("div",{children:d.length<=3?(0,Ge.jsx)(da,{label:r,value:l,onChange:u,options:d.map(f=>({...f,content:f.label}))}):(0,Ge.jsx)("select",{"aria-label":r,value:l,onChange:f=>u(f.target.value),children:d.map(f=>(0,Ge.jsx)("option",{value:f.value,children:f.label},f.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,Ge.jsxs)("label",{className:"studio-row is-tall",children:[(0,Ge.jsx)("span",{children:r}),(0,Ge.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,Ge.jsxs)("label",{className:"studio-row",children:[(0,Ge.jsx)("span",{children:r}),(0,Ge.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?wT(s.target.value):s.target.value)})]})}function hpe({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,Ge.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,Ge.jsxs)("header",{children:[(0,Ge.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,Ge.jsxs)("details",{children:[(0,Ge.jsx)("summary",{children:n}),(0,Ge.jsx)("ul",{children:o.map(r=>(0,Ge.jsx)("li",{children:r},r))})]}):(0,Ge.jsx)("p",{children:n})]})}function bpe({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(u=>/^\d+$/.test(u));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),{inline:s}=t,a=s.get(t.values,r);if(!Array.isArray(a)||!(i in a))return null;let d=s.field(t.fields,r)?.minItems??0,l=u=>t.onChange(r,u);return(0,Ge.jsxs)("div",{className:"studio-row",children:[(0,Ge.jsx)("span",{"aria-hidden":"true",children:(0,wo.sprintf)((0,wo.__)("Item %1$d of %2$d","spacepress-admin"),i+1,a.length)}),(0,Ge.jsxs)("div",{role:"group","aria-label":(0,wo.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,Ge.jsx)(gt,{icon:Vr,label:(0,wo.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>l(s.move(a,i,-1))}),(0,Ge.jsx)(gt,{icon:Ki,label:(0,wo.__)("Move item down","spacepress-admin"),disabled:i===a.length-1,onClick:()=>l(s.move(a,i,1))}),(0,Ge.jsx)(gt,{icon:qs,label:(0,wo.__)("Duplicate item","spacepress-admin"),onClick:()=>l(s.add(a,structuredClone(a[i]),i))}),(0,Ge.jsx)(gt,{icon:yc,label:(0,wo.__)("Remove item","spacepress-admin"),disabled:a.length<=d,onClick:()=>l(s.remove(a,i))})]})]})}function Xq(e){let{body:t,inline:n,active:o,fields:r,values:i,onChange:s,...a}=e,{data:d,setField:l,whole:u,setWhole:f}=ln(),m=(0,Kq.useRegistry)(),g=u==="all"?null:o,[h,y]=(0,pa.useState)(null),[b,x]=(0,pa.useState)(!1),w=(0,pa.useRef)(o);(0,pa.useEffect)(()=>{w.current!==o&&(y(null),x(!1),f(null)),w.current=o},[o,f]);let _=g?.path??null,v=_?n.field(r,_):void 0,S=v&&v.kind!=="list"&&v.kind!=="object"?v:void 0,R=S&&u!=="section"?S.label??null:null,C=(e.sections?.length??0)>1?e.sections.findIndex(D=>D.flat().includes(_?.split(".")[0]??"")):-1,I=C<0?void 0:Dv(e.sections[C],r,i,C).title;(0,pa.useEffect)(()=>(l(R===null?null:{label:R,section:I}),()=>l(null)),[l,R,I]),(0,pa.useEffect)(()=>{if(!_||!t)return;let D=CSS.escape(_),B=m.select(Yq.store).getSelectedBlockClientId();if(!B)return;let V=`[data-block="${CSS.escape(B)}"]`,$=()=>{let q=t.querySelectorAll(`${V} :is([data-sp-edit-media="${D}"], [data-sp-edit="${D}"], [data-sp-edit-url="${D}"])`),z=q.length===1?q[0]:null;z&&!z.hasAttribute("data-studio-chosen")&&z.setAttribute("data-studio-chosen","")};$();let U=new MutationObserver($);return U.observe(t,{childList:!0,subtree:!0}),()=>{U.disconnect();for(let q of t.querySelectorAll("[data-studio-chosen]"))q.removeAttribute("data-studio-chosen")}},[_,t,m]);let P=D=>window.location.search+D,L=D=>String(n.get(i,D)??""),k=h&&Gq(e,h.path);if(h)return(0,Ge.jsx)($v,{value:L(h.path)||h.value,back:()=>y(null),of:k?{at:P(h.path),alt:L(k),describe:D=>s(k,D)}:void 0,choose:({url:D,alt:B})=>{let V=k&&Wv(P(h.path),{url:L(h.path),alt:L(k)},{url:D,alt:B});if(!k||V===L(k))return h.choose(D);let $=h.path.split(".").slice(0,-1).join("."),U=q=>q.split(".").at(-1);if($)return s($,{...n.get(i,$),[U(h.path)]:D,[U(k)]:V});m.batch(()=>{s(h.path,D),s(k,V)})}});let M=(D,B,V)=>y({path:V,choose:B,value:D}),N=(0,Ge.jsx)(Vv,{...a,onFocusField:d?a.onFocusField:void 0,onReveal:d?void 0:a.onReveal,active:g,fields:r,values:i,onChange:s,renderMedia:({value:D,label:B,onSelect:V})=>(0,Ge.jsx)(rg,{url:D||void 0,replace:()=>M(D,V,B)})}),O=Object.entries(r).filter(([D,B])=>(B.kind==="choice"||B.kind==="boolean")&&D!==_),T=Object.keys(r).length-(S?1:O.length);if(d||u==="section"&&S||!S&&(g?.path===null||(e.sections?.length??0)>1))return N;let A=_&&S?.kind==="media"?Gq(e,_):null,F=_&&S?.kind==="media"?String(n.get(i,_)??""):"";return(0,Ge.jsxs)(Ge.Fragment,{children:[e.held?.length?(0,Ge.jsx)("p",{className:"studio-hint",children:(0,wo.sprintf)((0,wo.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,_&&S&&(S.kind==="media"?(0,Ge.jsx)(rg,{at:P(_),url:F||void 0,alt:A?String(n.get(i,A)??""):void 0,replace:()=>M(F,D=>s(_,D),_),remove:()=>s(_,""),describe:A?D=>s(A,D):void 0}):(0,Ge.jsx)(qq,{path:_,field:S,value:n.get(i,_),change:D=>s(_,D)})),_&&(0,Ge.jsx)(bpe,{path:_,props:e}),S?.shared&&!S.shared.alone&&(0,Ge.jsx)(hpe,{shared:S.shared,children:e.renderShared?.(S.shared)}),!S&&O.map(([D,B])=>(0,Ge.jsx)(qq,{path:D,field:B,value:i[D],change:V=>s(D,V)},D)),T>0&&(0,Ge.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":b,onClick:()=>x(!b),children:b?(0,wo.__)("Hide other fields","spacepress-admin"):(0,wo.__)("All fields of this section","spacepress-admin")}),b&&N]})}var pa,Yq,Kq,wo,Ge,Zq=p(()=>{"use strict";pa=c(H(),1);TT();Yq=c(tn(),1),Kq=c(Te(),1),wo=c(Pe(),1);$e();Gr();NT();us();Ge=c(E(),1)});function wpe(e){let{on:t,body:n}=ln(),o={...e,renderMedia:xpe,renderShared:ype};return t&&window.spInline?(0,rr.jsx)(Xq,{...o,inline:window.spInline,body:n}):(0,rr.jsx)(Vv,{...o})}var Yv,AT,qv,Jq,Qq,rr,xpe,ype,eY=p(()=>{"use strict";TT();Yv=c(tn(),1),AT=c(Ia(),1),qv=c(Pe(),1),Jq=c(Te(),1),Qq=c($r(),1);Kt();Nv();Zq();Gr();rr=c(E(),1),xpe=({value:e,onSelect:t})=>(0,rr.jsxs)(rr.Fragment,{children:[e&&(0,rr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,rr.jsx)(Yv.MediaUploadCheck,{children:(0,rr.jsx)(Yv.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,rr.jsx)(eo,{...Sn("secondary","compact"),onClick:n,children:e?(0,qv.__)("Replace image","spacepress-admin"):(0,qv.__)("Choose image","spacepress-admin")})})})]}),ype=({id:e,name:t})=>e?(0,rr.jsx)(bq,{id:e,name:t},e):null;(0,AT.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,Jq.select)(Qq.store).getCurrentPostType()==="sp_tsx_page"?(0,qv.__)("Content","spacepress-admin"):e);(0,AT.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,rr.jsx)(wpe,{...t}))});function tY(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function vpe(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),tY(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),tY(r,i),o.append(i)}return o}function Kv(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function iY(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return vpe(e,n);if(!rY.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let a=Kv(n.getAttribute("src"));if(!a&&!n.hasAttribute("data-sp-image-field"))return null;a?r.setAttribute("src",a):r.hidden=!0;for(let d of["alt","width","height"]){let l=n.getAttribute(d);l&&r.setAttribute(d,l)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let a of Array.from(n.childNodes)){let d=iY(e,a);d&&r.append(d)}return r}function sY(e){return Array.from(e.attributes).filter(({name:t})=>Spe.test(t))}function nY(e,t,n=!0){let o=new Set,r=new Map;for(let d of t)for(let{name:l,value:u}of sY(d))l==="class"?d.classList.forEach(f=>o.add(f)):l.startsWith("data-")&&!e.hasAttribute(l)&&r.set(l,u);let i=Array.from(o).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,l)=>e.setAttribute(l,d)),n&&(e.dataset.spNested="");let a=new MutationObserver(s);return a.observe(e,{attributeFilter:["class"]}),()=>{a.disconnect(),e.classList.remove(...i),r.forEach((d,l)=>e.removeAttribute(l)),delete e.dataset.spNested}}function OT(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function oY(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let a=e.querySelector(t);a&&(r?.(),o=a,r=n(a))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function LT(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:a=0,focusNode:d,focusOffset:l=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,a,d,l)}function _pe(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function kpe(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),a=new Set;for(let l=r[0].parentElement;l;l=l.parentElement)a.add(l);function d(l,u){for(let f of Array.from(l.childNodes))if(f===r[0])u.append(s);else if(a.has(f)){let m=f,g=e.createElement(rY.has(m.localName)?m.localName:"div");for(let{name:h,value:y}of sY(m))g.setAttribute(h,y);u.append(g),d(m,g)}else if(!n){let m=iY(e,f);m&&u.append(m)}}return d(o.content,i),{root:i,page:s}}function Rpe(e,t,n,o){let r=e.ownerDocument,i=kpe(r,t,n);if(!i)return;let{root:s,page:a}=i,d=[a],l=s.querySelectorAll("h1[data-sp-title]"),u=l.length===1?l[0]:null,f=r.createElement("div");f.hidden=!0,u?u.replaceWith(f):a.before(f),d.push(f);let m=OT(f,s),g=OT(a,s),h=[];if(o)for(let v of s.querySelectorAll("[data-sp-image-field]")){let S=v.dataset.spImageField;if(!S||!Object.hasOwn(o.fields,S))continue;let R=r.createElement("span");R.style.display="contents",v.replaceWith(R),h.push({target:R,field:S,kind:o.fields[S],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(R)}let y=new Set([s]);for(let v of d){y.add(v);for(let S of OT(v,s))y.add(S)}for(let v of y)if(!d.includes(v))for(let S of Array.from(v.children))y.has(S)||S.setAttribute("inert",""),S!==a&&S.setAttribute(S.contains(a)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,x=_pe(e,b);function w(v,S,R){return oY(e,v,C=>{let I=r.createComment("");C.before(I),b.set(C,I),S===a?LT(C,a,null):LT(C,S.parentNode,S);let P=nY(C,R.slice(-1));return()=>{P(),b.delete(C),e.contains(C)&&LT(C,e,I),I.remove()}})}let _=[w(".is-root-container",a,g),w(".editor-visual-editor__post-title-wrapper",f,m)];return u&&_.push(oY(e,".editor-visual-editor__post-title-wrapper > h1",v=>nY(v,[u],!1))),o&&o.mount(h),()=>{_.forEach(v=>v()),x(),s.remove()}}function Tpe(e){let t=[];for(let{sheet:n}of e.querySelectorAll(Epe))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function Xv(e,t,n,o=!1,r){let i=DT(e,n);return i?.render(t,o,r),i?.dispose}function DT(e,t){let n=e.ownerDocument;if(n===document)return;let o=n.defaultView?.frameElement,r=o instanceof HTMLIFrameElement?o.style:void 0,i=r?.backgroundColor;r&&!i&&(r.backgroundColor="Canvas");let s,a=t.length,d;function l(v,S=!1,R){d=()=>{s?.(),s=v?Rpe(e,v,S,R):void 0},f()}let u=!1;function f(){a||u||(d?.(),d=void 0)}function m(){a--,f()}function g(v){u=v.type==="compositionstart",u||setTimeout(f)}n.addEventListener("compositionstart",g),n.addEventListener("compositionend",g);let h=n.createElement("style");h.textContent=Cpe+`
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
	`,t.length>0&&(h.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(h);let y,b=t.map(v=>{let S=n.createElement("link");return S.rel="stylesheet",S.href=v,S.onload=()=>{y??=Tpe(n),m()},S.onerror=m,n.head.append(S),S}),x=t.length>0&&!e.classList.contains("spacepress-app");x&&e.classList.add("spacepress-app");function w(){n.removeEventListener("compositionstart",g),n.removeEventListener("compositionend",g),d=void 0,s?.(),h.remove(),r&&!i&&(r.backgroundColor=""),y?.(),x&&e.classList.remove("spacepress-app");for(let v of b)v.onload=v.onerror=null,v.remove()}function _(v,S){return v===e&&S.length===t.length&&S.every((R,C)=>R===t[C])}return{matches:_,render:l,dispose:w}}function Zv(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let a=new MutationObserver(d);function d(){let l=s?.querySelector("body.editor-styles-wrapper");l&&(a.disconnect(),o=n(l))}o=()=>a.disconnect(),a.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var rY,Spe,Cpe,Epe,Jv=p(()=>{"use strict";rY=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));Spe=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;Cpe=`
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
`,Epe=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function BT(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function ig(e){return BT(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function Ppe(e){return BT(e)?ig({...ig(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function lY({postType:e,postId:t,slot:n,interact:o}){let r=(0,n1.useRegistry)(),{field:i,kind:s,target:a,original:d}=n,{value:l,attachment:u,writable:f,loaded:m}=(0,n1.useSelect)(b=>{let x=b(Qv.store),w=x.getEntityRecord("postType",e,t),_=x.getEntityRecordEdits("postType",e,t)?.meta,v=w&&"meta"in w&&BT(w.meta)?w.meta:void 0,S=_&&Object.hasOwn(_,i)?_[i]:v?.[i],R=s==="media"&&typeof S=="number"&&S>0?x.getEntityRecord("postType","attachment",S):null;return{loaded:!!v,value:S,attachment:R,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?Ppe(u):ig(l):ig(d),h=Kv(g.src),y=h&&(0,t1.jsx)("img",{className:d.className,src:h,alt:g.alt??"",width:g.width,height:g.height});return!f||o?(0,VT.createPortal)(y,a):(0,t1.jsx)(uT,{allowedTypes:["image"],render:({open:b})=>(0,VT.createPortal)((0,t1.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,e1.__)("Replace image","spacepress-admin"):(0,e1.__)("Add image","spacepress-admin"),children:y||(0,e1.__)("Add image","spacepress-admin")}),a),onSelect:b=>{let x=Array.isArray(b)?b[0]:b;if(!x||x.media_type!=="image"||!Kv(x.url))return;let w=r.select(aY.store),_=r.select(Qv.store);if(!a.isConnected||w.getCurrentPostType()!==e||String(w.getCurrentPostId())!==t||_.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=_.getEntityRecordEdits("postType",e,t)?.meta,{width:S,height:R}=ig(x.media_details),C=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof S=="number"&&{width:S},...typeof R=="number"&&{height:R}};r.dispatch(Qv.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:C}})}})}var VT,n1,Qv,aY,e1,t1,cY=p(()=>{"use strict";VT=c(Me(),1),n1=c(Te(),1),Qv=c(wt(),1),aY=c($r(),1),e1=c(Pe(),1);Iv();Jv();t1=c(E(),1)});import{speak as pY}from"@wordpress/a11y";function HT(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function sg(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(l=>l&&e.areInnerBlocksControlled(l)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!HT(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let a=e.getBlockIndex(n),d=i>a?i-1:i;return d===a?null:{root:r,marker:i,index:d}}function Ipe({target:e,source:t,position:n,finish:o}){let r=(0,qr.useSelect)(fs.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:a,selectBlock:d}=(0,qr.useDispatch)(fs.store),{setIsInserterOpened:l}=(0,qr.useDispatch)(o1.store),u=(0,qr.useSelect)(y=>sg(y(fs.store),e,t,n),[e,t,n]);if(!u)return null;function f(){let y=sg(r,e,t,n);y&&(o(),t?(a([t],r.getBlockRootClientId(t),y.root,y.index),d(t),pY((0,In.__)("Block moved.","spacepress-admin"))):l({rootClientId:y.root,insertionIndex:y.index}))}let m=()=>void s(u.root,u.marker),g=()=>void i(),h={before:t?(0,In.__)("Move before","spacepress-admin"):(0,In.__)("Insert before","spacepress-admin"),inside:t?(0,In.__)("Move inside","spacepress-admin"):(0,In.__)("Insert inside","spacepress-admin"),after:t?(0,In.__)("Move after","spacepress-admin"):(0,In.__)("Insert after","spacepress-admin")};return(0,jn.jsx)(xi.MenuItem,{icon:{before:Vr,inside:vC,after:Ki}[n],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:f,children:h[n]})}function dY({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,qr.useDispatch)(fs.store),i=(0,qr.useSelect)(d=>d(fs.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,Fp.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let a=()=>void o(e,!1);return(0,jn.jsxs)(xi.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:a,onMouseEnter:s,onMouseLeave:a,children:[t===void 0?(0,In.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,jn.jsx)(fs.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function uY(){let[e,t]=(0,Fp.useState)(null),[n,o]=(0,Fp.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,qr.useDispatch)(fs.store),{setIsListViewOpened:s,setIsInserterOpened:a}=(0,qr.useDispatch)(o1.store),d=(0,qr.useSelect)(x=>x(o1.store).isInserterOpened(),[]),{target:l,parent:u,children:f,canMove:m,validSource:g}=(0,qr.useSelect)(x=>{let w=x(fs.store),_=w.getSelectedBlockClientId(),v=R=>w.getBlockEditingMode(R)!=="disabled",S=_&&v(_)?_:null;return{target:S,parent:S&&w.getBlockParents(S,!0).find(v),children:S&&n&&!w.areInnerBlocksControlled(S)?w.getBlockOrder(S):null,canMove:n&&S&&HT(w,S),validSource:!e||HT(w,e)}},[e,n]);(0,Fp.useEffect)(()=>{g?e&&l&&l!==e&&o(!0):t(null)},[e,l,g]);function h(){i(),o(!1)}function y(){t(null),h()}function b(x){h(),r(x)}return(0,jn.jsx)(xi.DropdownMenu,{label:e?(0,In.__)("Place block","spacepress-admin"):(0,In.__)("Block placement","spacepress-admin"),text:e?(0,In.__)("Place","spacepress-admin"):void 0,icon:Xy,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:x=>{if(!x)return h();d&&a(!1),o(!0)},children:()=>(0,jn.jsxs)(jn.Fragment,{children:[l&&l!==e&&(0,jn.jsxs)(xi.MenuGroup,{children:[["before","inside","after"].map(x=>(0,jn.jsx)(Ipe,{target:l,source:e,position:x,finish:y},x)),!e&&m&&(0,jn.jsx)(xi.MenuItem,{icon:Xy,info:(0,In.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(l),pY((0,In.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,In.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,jn.jsx)(xi.MenuItem,{onClick:()=>{y(),r(e)},children:(0,In.__)("Cancel move","spacepress-admin")}),(0,jn.jsxs)(xi.MenuGroup,{label:(0,In.__)("Select","spacepress-admin"),children:[u&&(0,jn.jsx)(dY,{id:u,choose:b}),f?.map((x,w)=>(0,jn.jsx)(dY,{id:x,index:w,choose:b},x)),(0,jn.jsx)(xi.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,In.__)("Open List View","spacepress-admin")})]})]})})}var Fp,fs,xi,qr,o1,In,jn,FT=p(()=>{"use strict";Fp=c(H(),1),fs=c(tn(),1),xi=c(et(),1),qr=c(Te(),1),o1=c($r(),1),In=c(Pe(),1);$e();jn=c(E(),1)});var yi=xt((pJe,fY)=>{"use strict";fY.exports=window.wp.blocks});function Mpe(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(a=>i.intersectsNode(a)))return r.closest("[data-block]")?.getAttribute("data-block")}function mY({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,jp.useState)(null),[s,a]=(0,jp.useState)(null),d=(0,zp.useSelect)(r1.store),{selectBlock:l,duplicateBlocks:u,mergeBlocks:f}=(0,zp.useDispatch)(r1.store),{setIsListViewOpened:m}=(0,zp.useDispatch)(jT.store),{order:g,current:h,multiple:y,canDuplicate:b,listOpen:x}=(0,zp.useSelect)(v=>{let S=v(r1.store),R=S.getBlockOrder(),C=S.getSelectedBlockClientId(),P=[C&&S.getBlockHierarchyRootClientId(C),s,R[n??0],R[0]].find(k=>k!=null&&R.includes(k)),L=P&&S.getBlockName(P);return{order:R,current:P,multiple:S.hasMultiSelection(),canDuplicate:L&&S.getBlockEditingMode(P)==="default"&&(0,i1.hasBlockSupport)(L,"multiple",!0)&&S.canInsertBlockType(L,""),listOpen:v(jT.store).isListViewOpened()}},[s,n]),w=(r??t)&&!y;if((0,jp.useLayoutEffect)(()=>{h&&a(h)},[h]),(0,jp.useLayoutEffect)(()=>{if(!w||!h)return;let v=e.ownerDocument,S=v.createElement("style"),R='[data-block="'+CSS.escape(h)+'"]';S.textContent=`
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
			`),v.head.append(S),e.dataset.spFocus=t?"deck":"section";let C=I=>{if(I.defaultPrevented||I.isComposing||I.key!=="Backspace"&&I.key!=="Delete")return;let P=I.key==="Backspace",L=P?-1:1;if(!d.getAdjacentBlockClientId(h,L))return;let k=Mpe(v,P);if(!k||k!==h&&d.getBlockRootClientId(k)!==h)return;let M=k!==h&&d.getAdjacentBlockClientId(k,L);if(M&&P)return;I.preventDefault();let N=d.getBlockName(k);M&&N&&d.canRemoveBlock(k)&&d.canRemoveBlock(M)&&(0,i1.getBlockType)(N)?.merge&&f(k,M)};return e.addEventListener("keydown",C,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",C,!0),S.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+R)?.scrollIntoView({block:"center"})}},[e,h,w,t,d,f]),!h||g.length<2&&!w&&!t)return null;let _=g.indexOf(h);return(0,Yr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Yr.jsx)(it,{variant:"minimal",tone:"neutral",icon:xC,label:t?(0,ms.__)("Focus slide","spacepress-admin"):(0,ms.__)("Focus section","spacepress-admin"),"aria-pressed":w,disabled:y,onClick:()=>i(!w)}),w&&(0,Yr.jsxs)(Yr.Fragment,{children:[(0,Yr.jsx)(it,{variant:"minimal",tone:"neutral",icon:gc,label:t?(0,ms.__)("Previous slide","spacepress-admin"):(0,ms.__)("Previous section","spacepress-admin"),disabled:_===0,onClick:()=>void l(g[_-1],null)}),(0,Yr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,ms.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,Yr.jsxs)("span",{"aria-live":"polite",children:[_+1," / ",g.length]})}),(0,Yr.jsx)(it,{variant:"minimal",tone:"neutral",icon:Lf,label:t?(0,ms.__)("Next slide","spacepress-admin"):(0,ms.__)("Next section","spacepress-admin"),disabled:_===g.length-1,onClick:()=>void l(g[_+1],null)}),o&&b&&(0,Yr.jsx)(it,{variant:"minimal",tone:"neutral",icon:YC,label:t?(0,ms.__)("Duplicate slide","spacepress-admin"):(0,ms.__)("Duplicate section","spacepress-admin"),onClick:()=>void u([h])})]})]})}var jp,r1,i1,zp,jT,ms,Yr,gY=p(()=>{"use strict";jp=c(H(),1),r1=c(tn(),1),i1=c(yi(),1),zp=c(Te(),1),jT=c($r(),1),ms=c(Pe(),1);$e();Kt();Yr=c(E(),1)});var ag=xt((gJe,hY)=>{"use strict";hY.exports=window.wp.preferences});function l1(e){return(0,a1.useSelect)(t=>!!t(zT.store).get(Wp,e),[e])}function yY(e,t,n,o){let[r,i]=(0,fa.useState)("design"),[s,a]=(0,fa.useState)(!1);(0,fa.useLayoutEffect)(()=>{i("design"),a(!1)},[t,n,o]);let d=t==="sp_tsx_page",l=d?"content":s?"interact":r;function u(m){m!=="interact"&&i(m),a(m==="interact")}(0,fa.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=l;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,o,l,d]),(0,fa.useLayoutEffect)(()=>{if(!e||o)return;let m=e.ownerDocument.createElement("style");return m.textContent=Npe,e.ownerDocument.head.append(m),()=>m.remove()},[e,o]);let f=l1("markFields");return(0,fa.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",f&&l==="content")},[e,o,f,l]),{mode:l,fixed:d,choose:u,exit:()=>a(!1)}}function wY({mode:e,choose:t}){let n={content:{icon:b5,title:(0,ua.__)("Content","spacepress-admin"),info:(0,ua.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:nl,title:(0,ua.__)("Design","spacepress-admin"),info:(0,ua.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:tp,title:(0,ua.__)("Interact","spacepress-admin"),info:(0,ua.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,Up.jsx)(El.DropdownMenu,{label:(0,ua.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:er,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,Up.jsx)(El.MenuGroup,{children:["content","design","interact"].map(r=>(0,Up.jsx)(El.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function vY({body:e,exit:t}){return(0,fa.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let a=s.target;(s.type==="submit"||a?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,Up.jsx)("div",{className:"spacepress-interact-exit",children:(0,Up.jsx)(El.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ua.__)("Back to editing","spacepress-admin")})})}var fa,El,ua,a1,zT,Up,Wp,Uc,bY,xY,s1,Npe,UT=p(()=>{"use strict";fa=c(H(),1),El=c(et(),1),ua=c(Pe(),1);$e();a1=c(Te(),1),zT=c(ag(),1),Up=c(E(),1),Wp="spacepress-admin";(0,a1.dispatch)(zT.store).setDefaults(Wp,{markFields:!0,pageStyles:!0});Uc=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",bY="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",xY="[data-sp-shared][data-sp-shared]",s1=":not(:focus-visible, :hover, [data-sp-revealed])",Npe=`
	${Uc} [data-sp-edit] { cursor: text }
	${Uc} :is([data-sp-edit], [data-sp-edit-media], ${bY}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${Uc} :is([data-sp-edit], [data-sp-edit-media])${s1},
	body[data-sp-mark-fields] ${Uc} ${bY}${s1} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${Uc} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${s1} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${Uc} ${xY}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${Uc} ${xY}${s1} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function WT(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function RY(e,t){return t.isValid&&WT(e,t.clientId)&&(0,Lo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>RY(e,n))}function SY(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>WT(e,i)))return{};let o=new Set(t.filter(i=>(0,Lo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,Lo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&RY(e,s)&&e.getBlockParents(i).every(a=>WT(e,a))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function _Y(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,Lo.createBlock)(e,o)}function CY(e){let[t,n]=(0,Wc.useState)(!1),[o]=(0,Wc.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(it,{variant:"minimal",tone:"neutral",icon:Qd,label:(0,ma.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,_n.jsx)(Ape,{names:o,...e,close:()=>n(!1)})]}):null}function Ape({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,Wc.useState)(""),[s,a]=(0,Wc.useState)(),d=(0,lg.useSelect)($p.store),{insertBlocks:l}=(0,lg.useDispatch)($p.store),u=(0,lg.useSelect)(b=>SY(b($p.store),e),[e]),f=Object.entries(u).flatMap(([b,x])=>{let w=(0,Lo.getBlockType)(b);if(!w)return[];let _=x&&(Lo.getBlockLabel??Lo.__experimentalGetBlockLabel)(w,x.attributes,"list-view"),v=w.title;return[v,_].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:v,label:_,block:x}]:[]}),m=f.find(b=>b.name===s)??f[0],g=(0,Wc.useMemo)(()=>m&&_Y(m.name,m.block),[m?.name,m?.block]),h=(0,kY.useRefEffect)(b=>Zv(b,".block-editor-block-preview__content iframe",x=>Xv(x,t,n,!0)),[t,n]);function y(){let b=SY(d,e);if(!m||!Object.hasOwn(b,m.name))return;let{index:x,rootClientId:w}=d.getBlockInsertionPoint(),_=_Y(m.name,b[m.name]);o(),l([(0,Lo.cloneSanitizedBlock)(_)],x,w,!0,null)}return(0,_n.jsx)(Gp.Modal,{title:(0,ma.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,_n.jsxs)("div",{className:"spacepress-components",children:[(0,_n.jsxs)("div",{className:"spacepress-components__browse",children:[(0,_n.jsx)(Gp.SearchControl,{label:(0,ma.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,_n.jsx)("div",{className:"spacepress-components__list",children:f.map(({name:b,title:x,label:w})=>(0,_n.jsxs)("button",{type:"button","aria-pressed":m.name===b,onClick:()=>a(b),children:[x,w&&w!==x&&(0,_n.jsx)("span",{children:w})]},b))})]}),g?(0,_n.jsxs)("div",{className:"spacepress-components__detail",children:[(0,_n.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,_n.jsx)($p.BlockPreview,{blocks:g},m.name)}),(0,_n.jsx)(Gp.Button,{variant:"primary",onClick:y,children:(0,ma.sprintf)((0,ma.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,_n.jsx)("p",{role:"status",children:r?(0,ma.__)("No matching components.","spacepress-admin"):(0,ma.__)("No components can be inserted here.","spacepress-admin")})]})})}var Wc,$p,Lo,kY,Gp,lg,ma,_n,EY=p(()=>{"use strict";Wc=c(H(),1),$p=c(tn(),1),Lo=c(yi(),1),kY=c(Qo(),1);Jv();Gp=c(et(),1),lg=c(Te(),1),ma=c(Pe(),1);$e();Kt();_n=c(E(),1)});import{errorMessage as Ope}from"@spacepress-admin/admin-toolkit";function PY({postId:e,postType:t}){let[n,o]=(0,$c.useState)(!1);return t!=="page"?null:(0,Mn.jsxs)(Mn.Fragment,{children:[(0,Mn.jsx)(it,{variant:"minimal",tone:"neutral",icon:qs,label:(0,Kr.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,Mn.jsx)(Lpe,{postId:e,close:()=>o(!1)},e)]})}function Lpe({postId:e,close:t}){let[n,o]=(0,$c.useState)(""),[r,i]=(0,$c.useState)(""),[s,a]=(0,$c.useState)(!1),[d,l]=(0,$c.useState)(""),[u,f]=(0,$c.useState)("");async function m(){if(!(s||!n.trim())){a(!0),l("");try{let g=await(0,TY.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});f(g.edit)}catch(g){l(Ope(g,(0,Kr.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{a(!1)}}}return(0,Mn.jsx)(gs.Modal,{title:u?(0,Kr.__)("Draft created","spacepress-admin"):(0,Kr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:u?(0,Mn.jsxs)(Mn.Fragment,{children:[(0,Mn.jsx)("p",{children:(0,Kr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Mn.jsx)(gs.Button,{variant:"primary",href:u,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Kr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Mn.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,Mn.jsx)("p",{children:(0,Kr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Mn.jsx)(gs.Notice,{status:"error",isDismissible:!1,children:d}),(0,Mn.jsx)(gs.TextControl,{label:(0,Kr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,Mn.jsx)(gs.TextControl,{label:(0,Kr.__)("Slug","spacepress-admin"),disabled:s,help:(0,Kr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Mn.jsx)(gs.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,Kr.__)("Create draft","spacepress-admin")})]})})}var $c,TY,gs,Kr,Mn,IY=p(()=>{"use strict";$c=c(H(),1),TY=c(ao(),1),gs=c(et(),1);$e();Kr=c(Pe(),1);Kt();Mn=c(E(),1)});import{SiteIconBackButton as Dpe}from"@spacepress-admin/admin-toolkit";function GT(){if(ui()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(xl()??"/")}function NY({postType:e}){let t=Mp();return(0,MY.useSelect)(o=>!!o(Oe).getDashboardContext().inplace,[])?(0,c1.jsx)(gt,{icon:Xi,label:(0,$T.__)("Back to page","spacepress-admin"),onClick:GT}):t?t.compact?(0,c1.jsx)(gt,{icon:Xi,label:(0,$T.__)("Go back","spacepress-admin"),onClick:()=>Dc("admin")}):null:(0,c1.jsx)(Dpe,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!Rv()})}var MY,$T,c1,qT=p(()=>{"use strict";MY=c(Te(),1),$T=c(Pe(),1);$e();ia();wv();Ym();to();gi();us();c1=c(E(),1)});import{unlock as VY}from"@spacepress-admin/admin-toolkit";function FY(e,t,n,o){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let l of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(l)||l.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;a(),n?.(d),d.scrollIntoView({block:"center"})}}function s(){a(),o?.()}function a(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),a}function OY(e,t){return FY(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function jY(e,t,n){let o=(0,hs.useSelect)(A=>A(Oe).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,Nn.useState)(null),[a,d]=(0,Nn.useState)(null),l=l1("pageStyles"),[u,f]=(0,Nn.useState)(null),m=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:h}=(0,hs.useSelect)(A=>{let F=m&&A(BY.store).getEntityRecord("postType",e,t);return{status:F&&"status"in F?F.status:void 0,slug:F&&"slug"in F?F.slug:void 0}},[m,e,t]),y=m&&u?.postId===t&&u.postType===e?u:null,b=(0,Nn.useMemo)(()=>y?.styles.length?y.styles:r?.styles??Hpe,[y,r]);(0,Nn.useEffect)(()=>{if(!m)return;let A=new AbortController;return(0,LY.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:A.signal}).then(F=>{A.signal.aborted||f(F)}).catch(()=>{A.signal.aborted||f({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>A.abort()},[t,e,m,g,h]);let x=(0,Nn.useRef)(null),w=(0,hs.useSelect)(A=>{if(r?.block==null||x.current===r)return null;let F=A(wi.store);return F.getCurrentPostType()!==e||String(F.getCurrentPostId())!==t?null:A(d1.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:_}=(0,hs.useDispatch)(d1.store),v=(0,hs.useSelect)(A=>{let F=A(d1.store);return!n&&e==="sp_tsx_page"&&!F.hasSelectedBlock()?F.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:S}=(0,hs.useDispatch)(Vpe),{on:R}=ln(),C=(0,Nn.useRef)(null);(0,Nn.useEffect)(()=>{!v||C.current===t||(C.current=t,_(v,null),!R&&window.matchMedia("(min-width: 782px)").matches&&S("core","edit-post/block"))},[v,t,_,S,R]);let[I,P]=(0,Nn.useState)([]),L=(0,Nn.useRef)(void 0);(0,Nn.useLayoutEffect)(()=>{if(P([]),!i||!l||!y&&!r){L.current?.dispose(),L.current=void 0;return}L.current?.matches(i,b)||(L.current?.dispose(),L.current=DT(i,b)),L.current?.render(y?.layout,!1,y?.imageFields?{fields:y.imageFields,mount:P}:void 0)},[i,r,y,l,b]);let k=(0,Nn.useRef)(null),M=(0,Nn.useRef)(null),N=(0,qp.useRefEffect)(A=>()=>{L.current?.dispose(),L.current=void 0;let D=Array.from(A.querySelectorAll(".is-root-container > [data-block]")).findIndex(B=>B.matches(".is-selected, .has-child-selected"));M.current=D<0?null:D},[]),O=(0,qp.useRefEffect)(A=>{if(!(!y&&!r))return Zv(A,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',F=>{let D=l?Xv(F,y?.layout,b):void 0,B=M.current??r?.block??null;k.current=B;let V=B===null?void 0:OY(F,B);return()=>{V?.(),D?.()}})},[l,r,y,b]),T=(0,qp.useRefEffect)(A=>{let F=k.current;if(F!=null)return k.current=null,OY(A,F);if(r?.block==null||x.current===r)return;let D=()=>{x.current=r};return FY(A,()=>y&&w?A.querySelector('[data-block="'+w+'"]'):null,B=>{B.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),D(),w&&_(w,null)},D)},[r,y,w,_]);return{page:r,site:y,pageStyles:b,images:I,body:i,setBody:s,deck:a===r,styleRef:N,focusRef:T,revisionsRef:O}}function zY({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let a=ln(),d=(0,qp.useViewportMatch)("medium"),l=(0,hs.useSelect)(g=>VY(g(wi.store)).isRevisionsMode(),[]),u=l1("pageStyles"),{toggle:f}=(0,hs.useDispatch)(HY.store),m=!!t?.layout||n.length>0;return(0,Gt.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,Tl.__)("Page editing","spacepress-admin"),children:[e?(0,Gt.jsx)(it,{variant:"minimal",tone:"neutral",icon:Xi,label:(0,Tl.__)("Back to page","spacepress-admin"),onClick:GT}):s,a.available&&!l&&(d?(0,Gt.jsx)(DY.Button,{size:"compact",onClick:a.showStudio,children:(0,Tl.__)("Back to Space Canvas","spacepress-admin")}):(0,Gt.jsx)(it,{variant:"minimal",tone:"neutral",icon:$s,label:(0,Tl.__)("Back to Space Canvas","spacepress-admin"),onClick:a.showStudio})),o&&!i.fixed&&(0,Gt.jsx)(wY,{...i}),!d&&!l&&(0,Gt.jsxs)(Gt.Fragment,{children:[(0,Gt.jsx)(wi.EditorHistoryUndo,{size:"compact"}),(0,Gt.jsx)(wi.EditorHistoryRedo,{size:"compact"})]}),(0,Gt.jsxs)(Bpe,{children:[i.mode==="content"&&(0,Gt.jsx)(AY,{scope:Wp,name:"markFields",label:(0,Tl.__)("Mark editable text","spacepress-admin")}),m&&(0,Gt.jsx)(AY,{scope:Wp,name:"pageStyles",label:(0,Tl.__)("Use page styles","spacepress-admin")})]}),l&&m&&(0,Gt.jsx)(it,{variant:"minimal",tone:"neutral",icon:ap,label:(0,Tl.__)("Use page styles","spacepress-admin"),"aria-pressed":u,onClick:()=>void f(Wp,"pageStyles")}),e&&o&&!i.fixed&&(0,Gt.jsx)(mY,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Gt.jsxs)(Gt.Fragment,{children:[o&&(0,Gt.jsx)(CY,{layout:t?.layout,styles:n}),(0,Gt.jsx)(uY,{})]}),t?.canCopyPage&&(0,Gt.jsx)(PY,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Gt.jsx)(gq,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Gt.jsx)(wi.PostLastRevision,{})]})}var Nn,LY,DY,wi,d1,hs,BY,qp,Tl,HY,Gt,Vpe,AY,Bpe,Hpe,UY=p(()=>{"use strict";Nn=c(H(),1),LY=c(ao(),1);Jv();FT();gY();UT();EY();Nv();IY();qT();Gr();DY=c(et(),1);Kt();$e();wi=c($r(),1),d1=c(tn(),1),hs=c(Te(),1),BY=c(wt(),1),qp=c(Qo(),1),Tl=c(Pe(),1),HY=c(ag(),1);to();Gt=c(E(),1),{interfaceStore:Vpe,MoreMenuPreferenceItem:AY,ViewMoreMenuGroup:Bpe}=VY(wi.privateApis);Hpe=[]});var $Y=xt((KJe,WY)=>{"use strict";WY.exports=function e(t,n){if(t===n)return!0;if(t&&n&&typeof t=="object"&&typeof n=="object"){if(t.constructor!==n.constructor)return!1;var o,r,i;if(Array.isArray(t)){if(o=t.length,o!=n.length)return!1;for(r=o;r--!==0;)if(!e(t[r],n[r]))return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(i=Object.keys(t),o=i.length,o!==Object.keys(n).length)return!1;for(r=o;r--!==0;)if(!Object.prototype.hasOwnProperty.call(n,i[r]))return!1;for(r=o;r--!==0;){var s=i[r];if(!e(t[s],n[s]))return!1}return!0}return t!==t&&n!==n}});function Gc(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?ga.get(zn(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>Gc("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;n.document&&t.meta&&typeof t.meta=="object"&&p1 in t.meta&&(o.meta={...t.meta,[p1]:n.document});for(let[i,s]of Object.entries(n.params))if(YY.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let a=i==="content"?qc(String(s),r):s;o[i]={...t[i],raw:a,rendered:a}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function jpe(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>YY.includes(i)||i.startsWith("c_"))?ga.set(zn(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):ga.delete(zn(e,t.id))}function g1(e,t){ga.clear();let n=e.select(Yp.store);for(let o of t){if(!o.params||o.stale)continue;let r=ir(o);ga.set(zn(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(Yp.store).receiveEntityRecords("postType",r,[Gc(r,i)])}}function dg(e){let t=cg();if(ga.clear(),!e)return;let n=e.select(Yp.store);for(let o of t){let r=ir(o);n.hasEntityRecord("postType",r,o.id)&&(0,u1.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(Yp.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(Yp.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var u1,f1,Yp,Kp,m1,Fpe,qY,p1,YY,ga,zn,cg,ir,qc,GY,YT,KY,h1=p(()=>{"use strict";u1=c(ao(),1),f1=c(yi(),1),Yp=c(wt(),1),Kp={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},m1=Object.fromEntries(Object.entries(Kp).map(([e,t])=>[t,e])),Fpe=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,qY=/"_rev":"(?:[^"\\]|\\.)*"/,p1="_crdt_document",YY=["title","content","excerpt"],ga=new Map,zn=(e,t)=>e+"/"+t,cg=()=>Array.from(ga.values()),ir=e=>m1[e.rest],qc=(e,t)=>typeof t=="string"?e.replace(qY,()=>'"_rev":'+JSON.stringify(t)):e;GY=e=>(0,f1.serialize)((0,f1.parse)(e.replace(qY,'"_rev":""'))),YT=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||GY(e)===GY(t));u1.default.use((e,t)=>{let n=ga.size&&!e.bare?Fpe.exec(e.path??""):null;if(!n)return t(e);let o=m1[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async a=>{if(!(a instanceof Response))return Array.isArray(a)?a.map(u=>Gc(o,u)):Gc(o,a);let d=await a.clone().json(),l=Array.isArray(d)?d.map(u=>Gc(o,u)):Gc(o,d);return new Response(JSON.stringify(l),{status:a.status,headers:a.headers})});let i=e.data??{},s=n[2]?ga.get(zn(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if(YT(i.content,s.params?.content)){let{content:a,...d}=i;i=d,e={...e,data:i}}return t(e).then(a=>!a||typeof a!="object"||a instanceof Response?a:(jpe(o,s,i,a),Gc(o,a)))});KY=({rest:e,id:t})=>(0,u1.default)({path:`/wp/v2/${e}/${t}?context=edit`,bare:!0})});function Upe(e,t){let n=ZY.get(e);if(n?.content===t)return n.text;let o=eK((0,pg.__unstableSerializeAndClean)((0,pg.parse)(t)));return ZY.set(e,{content:t,text:o}),o}function Yc(e,t,n,o,r){let i=e.select(b1.store).getEditedEntityRecord("postType",t,n);return r&&i&&i.blocks?(0,pg.__unstableSerializeAndClean)(i.blocks):typeof o=="function"?o(i):o}function x1(e,t,n){let o=e.select(b1.store),r=o.getEntityRecord("postType",t,n),i=o.getEntityRecordNonTransientEdits("postType",t,n);if(!r||!Object.keys(i).length||o.isSavingEntityRecord("postType",t,n))return;let s=`${t}/${n}`,{blocks:a}=o.getEditedEntityRecord("postType",t,n),d=[r,a,...Object.values(i)],l=JY.get(s);if(l&&l.length===d.length&&l.every((f,m)=>f===d[m]))return;JY.set(s,d);let u=Object.entries(i).filter(([f,m])=>{let g=zpe(r[f]);if(f!=="content")return(0,QY.default)(XY(g),XY(m));let h=Yc(e,t,n,m,!0);return typeof g=="string"&&typeof h=="string"&&eK(h)===Upe(s,g)});u.length&&e.dispatch(b1.store).receiveEntityRecords("postType",t,[r],void 0,!1,Object.fromEntries(u))}var pg,b1,QY,zpe,XY,eK,ZY,JY,ug=p(()=>{"use strict";pg=c(yi(),1),b1=c(wt(),1),QY=c($Y(),1);h1();zpe=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,XY=e=>{if(!e||typeof e!="object")return e;let{[p1]:t,...n}=e;return n},eK=e=>qc(e.replace(/,?"metadata":\{"noteId":\[[\d,]*\]\}/g,""),""),ZY=new Map;JY=new Map});import{useNavigate as Wpe}from"@wordpress/route";import{errorMessage as $pe}from"@spacepress-admin/admin-toolkit";function rK({close:e}){let t=(0,Kc.useRegistry)(),n=Wpe(),{createSuccessNotice:o}=(0,Kc.useDispatch)(oK.store),{clearEntityRecordEdits:r}=(0,Kc.useDispatch)(v1.store),i=(0,Kc.useSelect)(y=>y(v1.store).__experimentalGetDirtyEntityRecords(),[]),s=i.flatMap(({kind:y,name:b,key:x,title:w})=>y==="postType"&&x!==void 0&&Object.hasOwn(tK,b)?[{name:b,key:x,title:w||(0,sr.__)("(no title)","spacepress-admin")}]:[]),a=i.length-s.length,[d,l]=(0,y1.useState)(""),[u,f]=(0,y1.useState)(!1),[m,g]=(0,y1.useState)("");async function h(){if(!(u||!s.length)){f(!0),g("");try{let y=t.select(v1.store),{id:b}=await(0,w1.default)({path:nK,method:"POST",data:{title:d.trim()}});for(let{name:x,key:w}of s){let _=y.getEntityRecordNonTransientEdits("postType",x,w),v="content"in _?{..._,content:Yc(t,x,w,_.content,Cn(x))}:_;await(0,w1.default)({path:`/wp/v2/${tK[x]}/${w}`,method:"POST",data:{...v,sp_review:b}})}if(await(0,w1.default)({path:`${nK}/${b}/seal`,method:"POST",data:{count:s.length}}),t.batch(()=>{for(let{name:x,key:w}of s)Cn(x)||(mi.delete(x+"/"+w),r("postType",x,w))}),e(),s.some(({name:x})=>Cn(x))){o((0,sr.__)("Shared for review. The pages stay open here with your changes.","spacepress-admin"),{type:"snackbar"});return}await new Promise(x=>setTimeout(x)),await n({to:"/reviews/"+b})}catch(y){g($pe(y,(0,sr.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,vi.jsx)(Pl.Modal,{title:(0,sr.__)("Share for review","spacepress-admin"),onRequestClose:()=>{u||e()},isDismissible:!u,children:(0,vi.jsxs)("form",{className:"spacepress-share-review",onSubmit:y=>{y.preventDefault(),h()},children:[(0,vi.jsx)("p",{children:(0,sr.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,vi.jsx)("ul",{children:s.map(y=>(0,vi.jsx)("li",{children:y.title},y.name+y.key))}),a>0&&(0,vi.jsx)("p",{children:(0,sr.sprintf)((0,sr._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",a,"spacepress-admin"),a)}),m&&(0,vi.jsx)(Pl.Notice,{status:"error",isDismissible:!1,children:m}),(0,vi.jsx)(Pl.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,sr.__)("Name","spacepress-admin"),value:d,onChange:l,placeholder:(0,sr.__)("June programme","spacepress-admin"),disabled:u}),(0,vi.jsx)(Pl.Button,{type:"submit",variant:"primary",isBusy:u,disabled:u||!s.length,children:(0,sr.__)("Share","spacepress-admin")})]})})}var y1,w1,Pl,v1,Kc,sr,oK,vi,tK,nK,iK=p(()=>{"use strict";y1=c(H(),1),w1=c(ao(),1),Pl=c(et(),1),v1=c(wt(),1),Kc=c(Te(),1),sr=c(Pe(),1),oK=c(bo(),1);Sr();ug();gi();vi=c(E(),1),tK={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},nK="/spacepress-admin/v1/reviews"});import{unlock as Gpe}from"@spacepress-admin/admin-toolkit";function dK(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function sK(e){let t=String(e.id);return{key:as("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,lK.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,cK.__)("(no title)","spacepress-admin"),path:dK(e.link,e.status),saved:e.modified_gmt??""}}function pK({postType:e,postId:t},n,o){let r=n&&Il(e),i=(0,Xp.useRegistry)(),[s,a]=(0,ar.useState)(1),[d,l]=(0,ar.useState)(""),u=as(e,t),[{react:f,unused:m},g]=(0,ar.useState)({react:[],unused:[]}),{records:h,more:y,loading:b}=(0,Xp.useSelect)(C=>{let I=[];if(!r)return{records:I,more:!1,loading:!1};let P=C(fg.store),L=T=>["postType","page",T],k=KT,M=!1;for(let T=1;T<=s;T++)k={...KT,page:T,...m.length&&{exclude:m},...d&&{search:d}},I.push(...P.getEntityRecords(...L(k))??[]),M||=!P.hasFinishedResolution("getEntityRecords",L(k));let N=new Set(I.map(({id:T})=>T));for(let T of[u,...o]){let A=T.startsWith("page/")?Number(T.slice(5)):0,F=A&&!N.has(A)&&P.getEntityRecord("postType","page",A);F&&I.push(F)}let O=Gpe(P).getEntityRecordsPermissions("postType","page",I.map(({id:T})=>T));return{records:I.filter((T,A)=>O[A]?.update),more:(P.getEntityRecordsTotalPages(...L(k))??1)>s,loading:M}},[r,s,d,u,o,m]),[x,w]=(0,ar.useState)(0);(0,ar.useEffect)(()=>{if(!r)return;let C=new AbortController;return(0,XT.default)({path:"/spacepress-admin/v1/pages",signal:C.signal}).then(({react:I,unused:P})=>g({react:I,unused:P}),()=>{}),()=>C.abort()},[r,x]);let _=(0,Xp.useSelect)(C=>{let I=Il(e)&&C(fg.store).getEntityRecord("postType",e,t);return I&&"modified_gmt"in I?String(I.modified_gmt):""},[e,t]),v=(0,ar.useMemo)(()=>{let C=[];for(let I of h)m.includes(I.id)||C.push(sK(I));for(let{path:I,title:P,id:L,link:k}of f)C.push({key:L===null?"route:"+I:as(S1,L),postType:S1,id:L===null?null:String(L),title:P,link:k,path:dK(k,"publish"),status:"publish",saved:""});return C.map(I=>I.key===u&&_?{...I,saved:_}:I).sort(Ype)},[h,f,m,u,_]),S=(0,ar.useCallback)(async C=>{if(C.id!==null)return{postType:C.postType,postId:C.id};let I=f.find(({link:L})=>L===C.link)?.path,P=await(0,XT.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:I}});return w(L=>L+1),{postType:P.postType,postId:String(P.id)}},[f]),R=(0,ar.useCallback)(async C=>{let I=M=>M.path!==null&&mg(M.path)===mg(C),P=v.find(I),L=C.split("/").filter(Boolean).pop();return P||!L?P:(await i.resolveSelect(fg.store).getEntityRecords("postType","page",{...KT,slug:L}))?.map(sK).find(I)},[v,i]);return{pages:v,resolve:S,find:R,loading:b,more:y,loadMore:()=>a(C=>C+1),search:(0,aK.useDebounce)(C=>{l(C),a(1)},250)}}function uK(){let e=(0,Xp.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(fg.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?as(S1,s):as(r,i))}return Array.from(n).sort().join("|")},[]);return(0,ar.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var ar,XT,fg,Xp,aK,lK,cK,S1,Il,qpe,KT,mg,Ype,_1=p(()=>{"use strict";ar=c(H(),1),XT=c(ao(),1),fg=c(wt(),1),Xp=c(Te(),1),aK=c(Qo(),1),lK=c(uv(),1),cK=c(Pe(),1);gi();S1="sp_tsx_page",Il=e=>e==="page"||e===S1,qpe=50,KT={per_page:qpe,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};mg=e=>e.replace(/\/*$/,"/"),Ype=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as Kpe}from"@wordpress/route";import{errorMessage as Xpe,useRouter as Zpe}from"@spacepress-admin/admin-toolkit";function Jpe(e,t,n){let o=(0,Xc.useRegistry)(),r=(0,lr.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,lr.useEffect)(()=>{if(!e)return;let i=o.select(gg.store),s=(l,u)=>Object.keys({...l,...u}).every(f=>l[f]===u[f]||typeof l[f]=="function"&&typeof u[f]=="string"),a=({name:l,id:u})=>{let{selection:f,...m}=i.getEntityRecordEdits("postType",l,u)??{};return{edits:m,saved:i.getRawEntityRecord("postType",l,u)}};for(let l of mi.values())Object.assign(l,a(l.record));let d=()=>{for(let{kind:l,name:u,key:f}of i.__experimentalGetDirtyEntityRecords()){if(l!=="postType"||f===void 0||Cn(u)||mi.has(u+"/"+f))continue;let m={name:u,id:f},g=a(m);mi.set(u+"/"+f,{record:m,...g,base:fK(g.saved)})}for(let l of mi.values()){let{edits:u,saved:f}=l,m=a(l.record),g=i.isSavingEntityRecord("postType",l.record.name,l.record.id);if(Object.assign(l,m),(g||!i.hasEditsForEntityRecord("postType",l.record.name,l.record.id))&&(l.base=fK(m.saved)),!(s(u,m.edits)||f!==m.saved||g)&&!r.current.isShown(l.record))return r.current.onStep(l.record)}};return d(),o.subscribe(d,gg.store)},[e,o])}function bK(e,t,n,o,r){let{postType:i,postId:s}=e,a=!o&&Il(i),d=uK(),l=pK(e,a,d),{pages:u,resolve:f}=l,[m,g]=(0,lr.useState)(null),h=(0,Xc.useRegistry)(),y=Zpe(),b=Kpe(),{createErrorNotice:x,createInfoNotice:w}=(0,Xc.useDispatch)(hK.store),_=as(i,s),v=(0,lr.useCallback)(async k=>{let M=r(k.postType,k.postId);OG(y.state.location.pathname,y.buildLocation({to:M}).pathname),await b({to:M,viewTransition:!1})},[r,b,y]),S=(0,lr.useCallback)(async k=>{if(k.key!==_){g(k.key);try{await v(await f(k))}catch(M){x(Xpe(M,(0,hg.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{g(null)}}},[_,v,f,x]),R=(0,lr.useCallback)(()=>{let k=h.select(gg.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return FG(_,k);let M=h.select(gK.store);jG(_,t,k,N=>M.getBlockAttributes(N))},[t,_,i,s,n,h]);(0,lr.useEffect)(()=>a?Cv(R):void 0,[a,R]);let C=({name:k,id:M})=>{if(k!=="sp_tsx_text")return Il(k)?{postType:k,postId:String(M)}:null;let N=window.spComponentText?.page?.(Number(M));return N?{postType:"sp_tsx_page",postId:String(N)}:null},I=(0,Xc.useSelect)(k=>{let M=a&&k(gg.store).getEntityRecord("postType",i,s);return M&&typeof M=="object"&&"tsxShared"in M&&Array.isArray(M.tsxShared)?M.tsxShared:void 0},[a,i,s]),P=k=>{let M=u.find(N=>N.key===as(k.postType,k.postId))?.title;v(k).then(()=>{M&&w((0,hg.sprintf)((0,hg.__)("Showing the change on %s","spacepress-admin"),M),{type:"snackbar",id:"sp-undo-page"})})},L=(0,lr.useRef)(P);return L.current=P,(0,lr.useEffect)(()=>a?kI(k=>{let[M,N]=k.split("/");k!==_&&Il(M)&&L.current({postType:M,postId:N})}):void 0,[a,_]),Jpe(a,k=>{if(k.name==="sp_tsx_text"&&I?.some(({id:N})=>N===Number(k.id)))return!0;let M=C(k);return!M||as(M.postType,M.postId)===_},k=>{let M=C(k);M&&P(M)}),{...l,enabled:a,unsaved:d,key:_,opening:m,open:S,capture:R}}var lr,mK,gK,gg,Xc,hg,hK,fK,xK=p(()=>{"use strict";lr=c(H(),1),mK=c(ao(),1),gK=c(tn(),1),gg=c(wt(),1),Xc=c(Te(),1),hg=c(Pe(),1),hK=c(bo(),1);Sr();_1();gi();fK=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0;mK.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!Cn("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&mi.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});function SK(e){let t=e;for(;t.children.length===1;)t=t.children[0];let n=Array.from(t.children).filter(vK);return n.length>1&&n.every(o=>o.localName===n[0].localName&&!o.matches(xg)&&yg(o))?n:[]}function ZT(e,t){let n=SK(e);if(n.length)return n.flatMap((r,i)=>ZT(r,`${t}.${i}`));let o=Xr((yg(e)??e.querySelector("[data-sp-edit]")??e).textContent);return o?[{key:t,name:o,element:e}]:[]}function _K(e){if(e?.matches(".sp-react-island-canvas")){let o=Array.from(e.querySelectorAll(xg)).filter(r=>{let i=r.getBoundingClientRect();return i.height>0&&i.bottom>0&&i.right>0});if(o.length)return o.map((r,i)=>({key:"heading"+i,element:r,name:r.innerText.replace(/\s+/g," ").trim()})).filter(r=>r.name)}for(;e?.children.length===1&&!e.children[0].matches(xg);)e=e.children[0];let t=Array.from(e?.children??[]).filter(vK),n=t.filter(yg);return e&&SK(e).length?ZT(e,"drawn"):(n.length?n:t).flatMap((o,r)=>ZT(o,"drawn"+r))}function tue(e){let t=e;for(;t.innerBlocks.length===1;)t=t.innerBlocks[0];let n=t.innerBlocks;return n.length>1&&n.every(o=>o.name===n[0].name&&o.name!=="core/heading"&&JT(o))?n:[]}function QT(e,t){let{attributes:n,clientId:o,name:r}=e,i=Object.entries(n).find(([f,m])=>eue.test(f)&&typeof m=="string"&&Xr(m))?.[1],s=f=>[{key:o,clientId:o,name:f}];if(i)return s(Xr(i));let a=tue(e);if(a.length)return a.flatMap(f=>QT(f,t));let d=Xr(JT(e)?.attributes.content)||kK(e);if(d)return s(d);let l=r.startsWith("core/")?null:t(o),u=l&&yg(l);return s(Xr(u?.textContent)||Xr(n.alt)||bs(r,!0))}var yK,bg,Qpe,bs,Xr,xg,eue,yg,wK,vK,JT,kK,wg=p(()=>{"use strict";yK=c(yi(),1),bg=c(Pe(),1),Qpe={"core/paragraph":()=>(0,bg.__)("Text","spacepress-admin"),"core/image":()=>(0,bg.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,bg.__)("Buttons","spacepress-admin")},bs=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,bg.__)("Section","spacepress-admin"):Qpe[e]?.()??(0,yK.getBlockType)(e)?.title??e,Xr=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},xg="h1, h2, h3, h4",eue=/^(title|heading|headline|name)$/i,yg=e=>e.matches(xg)?e:e.querySelector(xg),wK=e=>{let t=yg(e)??(e.matches("[data-rich-text], [data-sp-edit]")?e:e.querySelector("[data-rich-text], [data-sp-edit]")),n=Xr(t?.textContent);return n.length>48?n.slice(0,47)+"\u2026":n},vK=e=>e.getBoundingClientRect().height>0;JT=e=>e.name==="core/heading"&&Xr(e.attributes.content)?e:e.innerBlocks.reduce((t,n)=>t??JT(n),void 0),kK=e=>Xr(e.attributes.content??e.attributes.text)||e.innerBlocks.reduce((t,n)=>t||kK(n),"")});function EK(){let e=window.visualViewport;return e&&e.scale<1.01?Math.min(window.innerHeight,e.offsetTop+e.height):window.innerHeight}function k1(e,t,n){let o=e.parentElement,r=e.getBoundingClientRect(),i=n?ha(tP,o):[];return i.push(...[...ha(".studio-zoom",o),...ha(nue)].filter(s=>s.left<t.right+Zp&&s.right>t.left-Zp)),{top:Math.max(r.top,...ha(".studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div",o).map(({bottom:s})=>s))+Zp,bottom:Math.min(r.bottom,EK(),...i.map(({top:s})=>s))-Zp,left:Math.max(r.left,...(n?[]:ha(".studio-outline",o)).map(({right:s})=>s))+Zp,right:Math.min(r.right,...(n?[]:ha(tP,o)).map(({left:s})=>s))-Zp}}function eP(e,t,n,o,r){if(t-e>o-n){if(r[0]===e&&e<o-60&&t>n+60)return 0;[e,t]=r}return e<n?e-n:t>o?Math.min(t-o,e-n):0}function TK({on:e,stage:t,body:n,narrow:o,makeRoom:r}){let i=(0,CK.useSelect)(m=>m(RK.store).getSelectedBlockClientId(),[]),s=(0,Si.useRef)({clientId:i,narrow:o,makeRoom:r});s.current={clientId:i,narrow:o,makeRoom:r};let a=(0,Si.useRef)({mode:"block",point:{x:0,y:0},pressed:-1/0,down:!1,browsing:!1,follow:0,quiet:0,timer:0}),d=(0,Si.useCallback)(()=>{let m=a.current,{clientId:g,narrow:h}=s.current,y=n?.ownerDocument.defaultView?.frameElement,b=g&&n?.querySelector(`[data-block="${g}"]`),x=b&&(b.querySelector("[data-studio-chosen]")??b);if(!n||!t||!y||!x||m.down||t.hasAttribute("inert")||t.parentElement?.hasAttribute("data-dragging"))return;let w=y.getBoundingClientRect(),_=w.width/(y.offsetWidth||1),v=({left:D,right:B,top:V,bottom:$})=>({left:w.left+D*_,right:w.left+B*_,top:w.top+V*_,bottom:w.top+$*_}),S=v(x.getBoundingClientRect()),R=oue(n,b),{x:C,y:I}=m.point,P=R?v(R):m.mode==="pointer"?v({left:C-2,right:C+2,top:I-12,bottom:I+12}):null,L=ha(".studio-block-tools",t),k={left:Math.min(S.left,...L.map(({left:D})=>D)),right:S.right,top:Math.min(S.top,...L.filter(({bottom:D})=>D<=S.top+2).map(({top:D})=>D)),bottom:S.bottom},M=k1(t,k,h);if(M.bottom-M.top<24)return;let N=m.mode==="field"&&(S.top<M.top||S.bottom>M.bottom)?S.top-M.top-Math.max(0,(M.bottom-M.top-(S.bottom-S.top))/2):m.mode==="pointer"&&P?eP(P.top,P.bottom,M.top,M.bottom,[P.top,P.bottom]):eP(k.top,k.bottom,M.top,M.bottom,P?[P.top,P.bottom]:[k.top,k.top+M.bottom-M.top]),O=k.right-k.left>M.right-M.left?S:k,T=m.mode==="pointer"&&P?P:O,A=eP(T.left,T.right,M.left,M.right,P?[P.left,P.right]:[T.left,T.left+M.right-M.left]);if(A>1&&s.current.makeRoom()&&(A=0),Math.abs(N)<1&&Math.abs(A)<1)return;let F=m.mode==="caret"||h||window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({top:N,left:A,behavior:F?"instant":"smooth"})},[n,t]),l=(0,Si.useCallback)((m,g)=>{let h=a.current;performance.now()<h.quiet||(h.mode=m,clearTimeout(h.timer),h.timer=window.setTimeout(d,g))},[d]);return(0,Si.useEffect)(()=>{let m=a.current;m.browsing=!1,m.follow=performance.now()+1500,!(!e||!i||m.down||performance.now()-m.pressed<Jp)&&l("block",Jp)},[e,i,l]),(0,Si.useEffect)(()=>{if(!e||!n||!t)return;let m=n.ownerDocument,g=a.current,h=()=>{g.down=!1,g.browsing=!0,g.follow=0,clearTimeout(g.timer)},y=S=>{S.target instanceof Element&&S.target.closest(".studio-drag")&&h()},b=S=>{Object.assign(g,{down:!0,browsing:!1,pressed:performance.now(),point:{x:S.clientX,y:S.clientY},follow:0}),clearTimeout(g.timer)},x=()=>{g.down&&(g.down=!1,l("pointer",Jp))},w=()=>{g.browsing=!1,g.follow=performance.now()+1500,g.pressed=-1/0},_=()=>{g.down||performance.now()>g.follow||performance.now()-g.pressed<Jp||l("caret",0)},v=()=>{w(),_()};window.addEventListener("pointerdown",y,!0),m.addEventListener("pointerdown",b,!0);for(let S of[m,window])S.addEventListener("pointerup",x,!0),S.addEventListener("pointercancel",h,!0);return m.addEventListener("keydown",w,!0),m.addEventListener("input",v,!0),m.addEventListener("selectionchange",_),m.addEventListener("touchmove",h,{passive:!0}),t.addEventListener("touchmove",h,{passive:!0}),m.addEventListener("wheel",h,{passive:!0}),t.addEventListener("wheel",h,{passive:!0}),()=>{clearTimeout(g.timer),window.removeEventListener("pointerdown",y,!0),m.removeEventListener("pointerdown",b,!0);for(let S of[m,window])S.removeEventListener("pointerup",x,!0),S.removeEventListener("pointercancel",h,!0);m.removeEventListener("keydown",w,!0),m.removeEventListener("input",v,!0),m.removeEventListener("selectionchange",_),m.removeEventListener("touchmove",h),t.removeEventListener("touchmove",h),m.removeEventListener("wheel",h),t.removeEventListener("wheel",h)}},[e,n,t,l]),(0,Si.useEffect)(()=>{let m=t?.parentElement;if(!e||!t||!m)return;let g=document.documentElement,h=a.current,y=()=>{let{narrow:S}=s.current,R=S?ha(tP,m)[0]:void 0,C=ha(".studio-zoom",m)[0],I=Math.max(0,window.innerHeight-EK());if(m.toggleAttribute("data-keyboard",I>80),g.style.setProperty("--studio-keyboard",I+"px"),g.style.setProperty("--studio-below",Math.round(I+(R?.height??(S&&C?C.height+10:0)))+"px"),h.down||h.browsing)return;let P=performance.now()-h.pressed<2*Jp,L=document.activeElement===n?.ownerDocument.defaultView?.frameElement;l(P&&!S?"pointer":L&&!P?"caret":"block",P?Jp:30)},b=new ResizeObserver(y),x=()=>{b.disconnect();for(let S of m.querySelectorAll(":scope > .studio-inspector, :scope > .studio-notes, :scope > .studio-zoom, :scope > .studio-header"))b.observe(S)},w=new MutationObserver(x);w.observe(m,{childList:!0}),x();let _=document.querySelector(".spacepress-admin-notices__snackbar"),v=new MutationObserver(()=>{document.activeElement===n?.ownerDocument.defaultView?.frameElement&&y()});return _&&v.observe(_,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",y),window.visualViewport?.addEventListener("scroll",y),()=>{b.disconnect(),w.disconnect(),v.disconnect(),window.visualViewport?.removeEventListener("resize",y),window.visualViewport?.removeEventListener("scroll",y),g.style.removeProperty("--studio-keyboard"),g.style.removeProperty("--studio-below")}},[e,t,n,l]),{hush:(0,Si.useCallback)(()=>{a.current.quiet=performance.now()+900,clearTimeout(a.current.timer)},[]),revealField:()=>{n?.querySelector("[data-studio-chosen]")&&(Object.assign(a.current,{quiet:0,browsing:!1,pressed:-1/0}),l("field",0))}}}function oue(e,t){let n=e.ownerDocument,o=n.getSelection();if(document.activeElement!==n.defaultView?.frameElement||!o?.focusNode||!t.contains(o.focusNode))return null;let r=n.createRange();r.setStart(o.focusNode,o.focusOffset);let i=r.getClientRects()[0];if(i)return{left:i.left,right:i.right,top:i.top,bottom:i.bottom};let a=(o.focusNode instanceof n.defaultView.Element?o.focusNode:o.focusNode.parentElement)?.getBoundingClientRect();return a?{left:a.left,right:a.left+2,top:a.top,bottom:Math.min(a.bottom,a.top+40)}:null}var Si,RK,CK,Zp,Jp,tP,nue,ha,nP=p(()=>{"use strict";Si=c(H(),1),RK=c(tn(),1),CK=c(Te(),1),Zp=8,Jp=340,tP=".studio-inspector, .studio-notes",nue=".spacepress-admin-notices__snackbar .components-snackbar",ha=(e,t=document)=>Array.from(t.querySelectorAll(e),n=>n.getBoundingClientRect()).filter(({height:n})=>n>0)});import{speak as oP}from"@wordpress/a11y";function PK(e,t,n){let o=e.getBlockName(n)??"",i=(e.getBlockRootClientId(n)??"")===""&&(o==="core/group"||Object.hasOwn(window.spContentBlocks??{},o)),s=l=>{let u=t.querySelector(`[data-block="${l}"]`)?.getBoundingClientRect();return u?.width&&u.height?u:null},a=[],d=l=>{let u=e.getBlockOrder(l),f=e.getBlockListSettings(l)?.orientation==="horizontal",m=u.indexOf(n);if(l&&!u.length){let g=s(l),h=g&&sg(e,l,n,"inside");h&&a.push({to:h,beside:l,position:"inside",line:{x:g.left,y:g.top+g.height/2,width:g.width,height:0}})}u.forEach((g,h)=>{let y=s(g),b=x=>{if(!y)return;let w=m>=0&&(h===m||(x==="before"?h===m+1:h===m-1)),_=w?null:sg(e,g,n,x);if(!w&&!_)return;let v=x==="after";a.push({to:_,beside:g,position:x,line:f?{x:v?y.right+4:y.left-4,y:y.top,width:0,height:y.height}:{x:y.left,y:Math.max(2,v?y.bottom+6:y.top-6),width:y.width,height:0}})};(h!==m+1||m<0)&&b("before"),g!==n&&!i&&d(g),h===u.length-1&&h!==m&&b("after")})};return d(""),a}function rue(e,t,n,o){let r=a=>a?t.querySelector(`[data-block="${a}"]`)?.getBoundingClientRect():void 0,i=r(e.getPreviousBlockClientId(n)),s=r(e.getNextBlockClientId(n));return!!i&&o<i.bottom-Math.min(40,i.height/2)||!!s&&o>s.top+Math.min(40,s.height/2)}function iue(e,t,n){let o=null,r=1/0;for(let i of e){let{line:s}=i,a=Math.max(s.x-t,0,t-s.x-s.width),d=Math.max(s.y-n,0,n-s.y-s.height),l=s.width?a*3+d:a+d*3;l<r&&(r=l,o=i)}return o}function MK({body:e,index:t,clientId:n,label:o}){let r=(0,R1.useSelect)(iP.store),{startDraggingBlocks:i,stopDraggingBlocks:s,moveBlocksToPosition:a,selectBlock:d}=(0,R1.useDispatch)(iP.store),[l,u]=(0,Zr.useState)(null),[f,m]=(0,Zr.useState)(null),g=(0,Zr.useRef)(null),h=(0,Zr.useRef)(null),y=(0,Zr.useRef)(null),b=(0,Zr.useRef)(null),x=e.ownerDocument.defaultView?.frameElement,w=k=>{b.current=k,m(k)},_=k=>{let M=k?b.current?.to:null;y.current=null,s(),u(null),w(null),M&&(a([n],r.getBlockRootClientId(n)??"",M.root,M.index),d(n,null),oP((0,_i.__)("Block moved.","spacepress-admin")))},v=(0,Zr.useRef)(_);v.current=_,(0,Zr.useEffect)(()=>{if(!l)return;let k=document.querySelector(".studio");k?.setAttribute("data-dragging",l);let M=O=>{O.key==="Escape"&&(O.preventDefault(),O.stopImmediatePropagation(),v.current(!1),oP((0,_i.__)("The block stays where it was.","spacepress-admin")))},N=e.ownerDocument;return window.addEventListener("keydown",M,!0),N.addEventListener("keydown",M,!0),()=>{k?.removeAttribute("data-dragging"),window.removeEventListener("keydown",M,!0),N.removeEventListener("keydown",M,!0)}},[l,e]),(0,Zr.useEffect)(()=>{let k=document.querySelector(".studio-stage");if(l!=="pointer"||!k||!x)return;let M=!!k.closest("[data-narrow]"),N=[],O=-1/0,T=!M,A=requestAnimationFrame(function F(D){let B=y.current;if(!B)return;let V=x.getBoundingClientRect(),$=V.width/(x.offsetWidth||1);D-O>300&&(N=PK(r,e,n),O=D);let U=(B.y-V.top)/$,q=iue(rue(r,e,n,U)?N.filter(({to:he})=>he):N,(B.x-V.left)/$,U);if((q?.beside!==b.current?.beside||q?.position!==b.current?.position||q?.line.y!==b.current?.line.y||q?.line.x!==b.current?.line.x)&&w(q),g.current){let{offsetWidth:he,offsetHeight:te}=g.current;g.current.style.transform=`translate(${Math.max(0,Math.min(B.x,window.innerWidth-he-28))}px, ${Math.min(B.y,window.innerHeight-te-28)}px)`}let{top:z,bottom:W}=k1(k,{left:B.x,right:B.x},M),X=Math.min(90,(W-z)/6);(B.from.y<W-X||B.y<W-X)&&(T=!0);let Q=B.y<z+X?B.y-z-X:T&&B.y>W-X?B.y-W+X:0;Q&&k.scrollBy(0,Math.max(-14,Math.min(14,Q/4))),A=requestAnimationFrame(F)});return()=>cancelAnimationFrame(A)},[l,e,r,n,x]);function S(k){if(k.button!==0||!k.isPrimary)return;k.currentTarget.setPointerCapture(k.pointerId);let M={x:k.clientX,y:k.clientY};y.current={id:k.pointerId,...M,from:M}}function R(k){let M=y.current;M?.id===k.pointerId&&(Object.assign(M,{x:k.clientX,y:k.clientY}),!(l||Math.hypot(M.x-M.from.x,M.y-M.from.y)<4)&&(u("pointer"),i([n])))}function C(k,M){y.current?.id===k.pointerId&&(l?_(M):y.current=null)}function I(k){if(l==="pointer")return;let M={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[k.key];if(k.key==="Enter"||k.key===" "){if(k.preventDefault(),l)return _(!0)}else if(!M||!l)return;k.preventDefault(),k.stopPropagation();let N=PK(r,e,n),O=b.current?N.findIndex(({beside:A,position:F})=>A===b.current.beside&&F===b.current.position):N.findIndex(({to:A})=>!A),T=N[Math.min(N.length-1,Math.max(0,O+(M??0)))];T&&(u("keys"),w(T),L(T),oP(T.to?P(T):(0,_i.__)("Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.","spacepress-admin"),"assertive"))}function P({beside:k,position:M}){let N=e.querySelector(`[data-block="${k}"]`),O=N&&wK(N)||bs(r.getBlockName(k),!r.getBlockRootClientId(k));return(0,_i.sprintf)({before:(0,_i.__)("Before \u201C%s\u201D","spacepress-admin"),inside:(0,_i.__)("Inside \u201C%s\u201D","spacepress-admin"),after:(0,_i.__)("After \u201C%s\u201D","spacepress-admin")}[M],O)}function L({line:k}){let M=document.querySelector(".studio-stage");if(!M||!x)return;let N=x.getBoundingClientRect(),O=N.width/(x.offsetWidth||1),{top:T,bottom:A}=k1(M,{left:N.left,right:N.right},!!M.closest("[data-narrow]")),F=N.top+k.y*O;(F<T+20||F>A-20)&&M.scrollBy({top:F-(T+A)/2,behavior:"instant"})}return(0,xs.jsxs)(xs.Fragment,{children:[(0,xs.jsx)("button",{ref:h,type:"button",className:"studio-drag","aria-label":(0,_i.__)("Drag to move","spacepress-admin"),"aria-description":(0,_i.__)("Or press Enter, choose a place with the arrow keys and press Enter again.","spacepress-admin"),"aria-pressed":l==="keys"||void 0,onPointerDown:S,onPointerMove:R,onPointerUp:k=>C(k,!0),onPointerCancel:k=>C(k,!1),onKeyDown:I,onBlur:()=>{l==="keys"&&_(!1)},children:(0,xs.jsx)(IK.Icon,{icon:lC,size:16})}),l==="pointer"&&(0,rP.createPortal)((0,xs.jsxs)("div",{ref:g,className:"studio-chip",children:[o,f?.to&&(0,xs.jsx)("small",{children:P(f)})]}),document.querySelector(".studio")??document.body),l&&f?.to&&(0,rP.createPortal)((0,xs.jsx)("div",{className:"studio-drop","data-upright":f.line.height>0||void 0,style:sP(t,f.line)}),document.querySelector(".studio-row-of-pages")??document.body)]})}var Zr,rP,iP,IK,R1,_i,xs,sP,NK=p(()=>{"use strict";Zr=c(H(),1),rP=c(vr(),1),iP=c(tn(),1),IK=c(et(),1),R1=c(Te(),1),_i=c(Pe(),1);$e();FT();wg();nP();xs=c(E(),1),sP=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height})});function aue(e,t,n){let[o,r]=(0,C1.useState)(null),i=(0,Qp.useSelect)(s=>t?s(vg.store).getBlocks():null,[t]);return(0,C1.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let a=()=>{let{left:u,top:f,width:m,height:g}=s.getBoundingClientRect();r(h=>h&&h.x===u&&h.y===f&&h.width===m&&h.height===g?h:{x:u,y:f,width:m,height:g})};a();let d=setTimeout(a,260),l=new(e.ownerDocument.defaultView??window).ResizeObserver(a);return l.observe(s),()=>{clearTimeout(d),l.disconnect()}},[e,t,n,i]),o}function lue(e,t){let n=e.ownerDocument,o=performance.now()+5e3,r=!1,i=0,s=()=>{i=3};window.addEventListener("pointerdown",s,{capture:!0,once:!0}),n.addEventListener("pointerdown",s,{capture:!0,once:!0});let a=()=>{let d=e.querySelector(`[data-block="${t}"]`),l=d?.isContentEditable?d:d?.querySelector('[contenteditable="true"]');l&&!r&&(r=!0,o=performance.now()+1200),l&&document.activeElement===n.defaultView?.frameElement&&l.contains(n.getSelection()?.anchorNode??null)?i++:l&&i<3&&(i=0,n.defaultView?.focus(),l.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(l,0,l,0)),i<3&&performance.now()<o?requestAnimationFrame(a):(window.removeEventListener("pointerdown",s,!0),n.removeEventListener("pointerdown",s,!0))};requestAnimationFrame(a)}function cue({body:e,clientId:t,close:n}){let o=(0,Qp.useSelect)(vg.store),{insertBlock:r}=(0,Qp.useDispatch)(vg.store),i=o.getBlockRootClientId(t)??"",s=l=>!!(0,ba.getBlockType)(l)&&o.canInsertBlockType(l==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":l,i),a=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function d(l){n();let u=window.spContentBlocks?.[l],f=l==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,ba.createBlock)("core/buttons",{},[(0,ba.createBlock)("core/button")]):l==="core/group"?(0,ba.createBlock)(l,{layout:{type:"default"}},[(0,ba.createBlock)("core/heading"),(0,ba.createBlock)("core/paragraph")]):(0,ba.createBlock)(l,u&&window.spInline?.empty({...u,kind:"object"}));r(f,o.getBlockIndex(t)+1,i,!0,0),lue(e,f.innerBlocks[0]?.clientId??f.clientId)}return(0,cr.jsxs)(Jr.NavigableMenu,{role:"menu","aria-label":(0,ys.__)("Add below","spacepress-admin"),children:[(0,cr.jsx)(Jr.MenuGroup,{children:sue.filter(({name:l,top:u})=>s(l)&&(!u||!i)).map(({name:l,label:u,icon:f})=>(0,cr.jsx)(Jr.MenuItem,{icon:f,iconPosition:"left",onClick:()=>d(l),children:u()},l))}),a.length>0&&(0,cr.jsx)(Jr.MenuGroup,{label:(0,ys.__)("Sections of this Space","spacepress-admin"),children:a.map(l=>(0,cr.jsx)(Jr.MenuItem,{onClick:()=>d(l),children:bs(l)},l))})]})}function E1({body:e,index:t,height:n,docked:o=!1}){let{clientId:r,root:i,name:s,movable:a,addable:d}=(0,Qp.useSelect)(f=>{let m=f(vg.store),g=m.getSelectedBlockClientId(),h=!!g&&m.getBlockEditingMode(g)==="default",y=g?m.getBlockRootClientId(g):null;return{clientId:g,root:y,name:g?m.getBlockName(g):null,movable:h&&m.canMoveBlock(g),addable:h&&m.hasInserterItems(y??void 0)}},[]),l=aue(e,o?null:r,n);if(!r||!o&&!l||!a&&!d)return null;let u=bs(s,i==="");return(0,cr.jsxs)("div",{role:"toolbar","aria-label":u,className:"studio-block-tools",style:l?sP(t,l):void 0,children:[d&&(0,cr.jsx)(Jr.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:f,onToggle:m})=>(0,cr.jsx)("button",{type:"button","aria-label":(0,ys.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":f,onClick:m,children:(0,cr.jsx)(Jr.Icon,{icon:hc,size:16})}),renderContent:({onClose:f})=>(0,cr.jsx)(cue,{body:e,clientId:r,close:f})}),a&&(0,cr.jsx)(MK,{body:e,index:t,clientId:r,label:u},r)]})}var C1,vg,ba,Jr,Qp,ys,cr,sue,aP=p(()=>{"use strict";C1=c(H(),1),vg=c(tn(),1),ba=c(yi(),1),Jr=c(et(),1),Qp=c(Te(),1),ys=c(Pe(),1);$e();NK();wg();us();cr=c(E(),1),sue=[{name:"core/heading",label:()=>(0,ys.__)("Heading","spacepress-admin"),icon:Wq,top:!1},{name:"core/paragraph",label:()=>(0,ys.__)("Text","spacepress-admin"),icon:$q,top:!1},{name:"core/button",label:()=>(0,ys.__)("Button","spacepress-admin"),icon:VR,top:!1},{name:"core/image",label:()=>(0,ys.__)("Picture","spacepress-admin"),icon:Ks,top:!1},{name:"core/group",label:()=>(0,ys.__)("Section","spacepress-admin"),icon:l5,top:!0},{name:"core/icon",label:()=>(0,ys.__)("Icon","spacepress-admin"),icon:sp,top:!1}]});import{unlock as due}from"@spacepress-admin/admin-toolkit";function LK({on:e,postType:t,postId:n,onVersions:o}){let r=e&&wu(),i=`${t}/${n}`,s=(0,dP.useSelect)(R=>R(cP.store).getCurrentUser()?.id,[]),a=(0,dP.useSelect)(R=>r?pP(R(cP.store),t,n):void 0,[r,t,n]),[d,l]=(0,An.useState)([]),[u,f]=(0,An.useState)([]),[m,g]=(0,An.useState)(()=>!R0(i));(0,An.useEffect)(()=>{let R=()=>g(!R0(i));return R(),Ns(R)},[i]);let h=(0,An.useRef)({onVersions:o,busy:!1});h.current.onVersions=o,h.current.busy=d.length>0||u.length>0,(0,An.useEffect)(()=>(S0(r&&m?i:null),()=>S0(null)),[r,m,i]);let y=(0,An.useRef)(null),b=(0,An.useRef)(()=>{});(0,An.useEffect)(()=>{if(!r||!Number(n))return l([]);let R=0,C=!0,I=(M,N=!1)=>(0,lP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:od,post:M},keepalive:N}),P=async()=>{clearTimeout(R);let M=h.current.busy?OK:pue;try{let{allowed:N,people:O,versions:T}=await I(Number(n));if(!C)return;N||th(i),l(O),TI(O.map(({tab:A})=>A)),O.length&&(M=OK),y.current!==null&&y.current!==T&&h.current.onVersions(),y.current=T}catch(N){if(!C)return;let O=uue(N);if(O===404)return;(O===401||O===403)&&th(i),l([])}document.visibilityState==="visible"&&(R=window.setTimeout(()=>void P(),M))},L=()=>{document.visibilityState==="visible"&&P()},k=()=>void I(0,!0).catch(()=>{});return b.current=L,P(),document.addEventListener("visibilitychange",L),window.addEventListener("pagehide",k),()=>{C=!1,clearTimeout(R),document.removeEventListener("visibilitychange",L),window.removeEventListener("pagehide",k)}},[r,n,i]),(0,An.useEffect)(()=>r?()=>void(0,lP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:od,post:0}}).catch(()=>{}):void 0,[r]);let x=r&&m&&a==="connected",w=(0,An.useRef)(new Map),_=(0,An.useCallback)(()=>{let R=x?Na(i,s):[],C=!1;for(let{client:P,shared:L}of R)C||=w.current.has(P)&&w.current.get(P)!==L?.versions,w.current.set(P,L?.versions);C&&h.current.onVersions();let I=new Map;for(let{client:P,info:L}of R){let k=L.id??P;I.set(k,{user:k,name:L.name,avatar:L.avatar_urls?.["48"]??"",color:T1(k),page:i,here:!0})}f(P=>{let L=Array.from(I.values());return JSON.stringify(P)===JSON.stringify(L)?P:L})},[x,i,s]);(0,An.useEffect)(()=>(_(),Ns(_)),[_]);let v=u.length>0;(0,An.useEffect)(()=>{v&&b.current()},[v]);let S=[...u];if(r&&m)for(let{user:R,name:C,avatar:I,page:P}of d)R!==s&&!S.some(L=>L.user===R)&&S.push({user:R,name:C,avatar:I,color:T1(R),page:P,here:!1});return{enabled:r,access:m,connection:a,people:S,page:i}}var An,lP,cP,dP,AK,T1,eu,pue,OK,pP,uue,Sg=p(()=>{"use strict";An=c(H(),1),lP=c(ao(),1),cP=c(wt(),1),dP=c(Te(),1);Sr();AK=["#6F42C1","#D94145","#FBBF24","#FF35EE","#879F11","#0F766E","#00CFFF"],T1=e=>AK[e%AK.length],eu=e=>["#FBBF24","#00CFFF"].includes(e)?"#16161b":"#fff",pue=12e3,OK=5e3,pP=(e,t,n)=>due(e).getEntitySyncConnectionStatus?.("postType",t,n)?.status,uue=e=>e?.data?.status});function VK({person:e,size:t=22}){let[n,o]=(0,DK.useState)(!1);return(0,oo.jsx)("span",{className:"studio-face",title:e.name,style:{"--size":t+"px","--person":e.color,"--person-ink":eu(e.color)},children:e.avatar&&!n?(0,oo.jsx)("img",{src:e.avatar,alt:"",onError:()=>o(!0)}):Array.from(e.name)[0]?.toUpperCase()})}function P1({people:e,page:t}){let n=e.filter(o=>o.page===t);return n.length?(0,oo.jsxs)("span",{className:"studio-faces",role:"img","aria-label":(0,On.sprintf)((0,On.__)("Here now: %s","spacepress-admin"),n.map(({name:o})=>o).join(", ")),children:[n.slice(0,3).map(o=>(0,oo.jsx)(VK,{person:o,size:16},o.user)),n.length>3&&(0,oo.jsxs)("small",{children:["+",n.length-3]})]}):null}function BK({people:e,pages:t,following:n,go:o,follow:r}){if(!e.length)return null;let i=s=>t.find(a=>a.key===s.page)?.title??(0,On.__)("Another page","spacepress-admin");return(0,oo.jsx)(xa.Dropdown,{popoverProps:{placement:"bottom-end",offset:6,className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,oo.jsxs)("button",{type:"button",className:"studio-people","aria-haspopup":"true","aria-expanded":s,onClick:a,"aria-label":(0,On.sprintf)((0,On._n)("%1$d other person is editing: %2$s","%1$d other people are editing: %2$s",e.length,"spacepress-admin"),e.length,e.map(({name:d})=>d).join(", ")),children:[e.slice(0,3).map(d=>(0,oo.jsx)(VK,{person:d},d.user)),e.length>3&&(0,oo.jsxs)("small",{children:["+",e.length-3]})]}),renderContent:({onClose:s})=>(0,oo.jsxs)(xa.NavigableMenu,{role:"menu","aria-label":(0,On.__)("People editing","spacepress-admin"),children:[e.map(a=>(0,oo.jsxs)(xa.MenuGroup,{label:(0,On.sprintf)((0,On.__)("%1$s \xB7 %2$s","spacepress-admin"),a.name,i(a)),children:[(0,oo.jsx)(xa.MenuItem,{onClick:()=>{s(),o(a)},children:(0,On.sprintf)((0,On.__)("Go to %s","spacepress-admin"),a.name)}),(0,oo.jsx)(xa.MenuItem,{onClick:()=>{s(),r(n===a.user?null:a)},children:n===a.user?(0,On.sprintf)((0,On.__)("Stop following %s","spacepress-admin"),a.name):(0,On.sprintf)((0,On.__)("Follow %s","spacepress-admin"),a.name)})]},a.user)),(0,oo.jsx)("p",{className:"studio-hint",children:(0,On.__)("They can edit these pages too, and see your changes as you type.","spacepress-admin")})]})})}var DK,xa,On,oo,I1=p(()=>{"use strict";DK=c(H(),1),xa=c(et(),1),On=c(Pe(),1);Sg();oo=c(E(),1)});function M1(){return(0,jK.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,FK.__)("Unsaved changes","spacepress-admin")})}function fue(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function HK(e){let t=new Map(Object.entries(window.spContentBlocks??{}).map(([n,o])=>[o.reactIsland,n]));for(let n of e.querySelectorAll("[data-sp-react-island][data-sp-props]:not([data-sp-ssr])")){let o=t.get(n.dataset.spReactIsland);if(!o||!n.isConnected)continue;let r=n.querySelector(":scope > sp-slot");if(Array.from(n.childNodes).some(a=>a!==r&&(a.nodeType===Node.ELEMENT_NODE||a.textContent?.trim())))continue;let i;try{i=JSON.parse(n.dataset.spProps??"")}catch{continue}let s=cT(e,o,i,!!r);if(s){if(r){let a=s.querySelector("sp-slot[data-sp-children]");if(!a&&(r.childElementCount||r.textContent?.trim()))continue;a?.replaceWith(r)}n.replaceChildren(s),n.setAttribute("data-sp-ssr","1")}}}function N1({page:e,copy:t,editorBody:n,onLoad:o,...r}){let i=t&&"html"in t,s=(0,_g.useRef)(null);return(0,_g.useEffect)(()=>{let a=s.current;if(!a||!n)return;let d=n.ownerDocument.documentElement,l=[],u=()=>{let f=a.contentDocument;f?.body?.classList.contains("spacepress-app")&&(d.classList.remove(...l),l=Array.from(f.documentElement.classList).filter(m=>!d.classList.contains(m)),d.classList.add(...l))};return u(),a.addEventListener("load",u),()=>{a.removeEventListener("load",u),d.classList.remove(...l)}},[n,e.saved,i,t&&"version"in t?t.version:null]),(0,_g.useEffect)(()=>{if(i)return;let a=()=>{let d=s.current?.contentDocument;d?.readyState==="complete"&&HK(d)};return window.addEventListener("sp:react-block-ready",a),()=>window.removeEventListener("sp:react-block-ready",a)},[i]),(0,zK.createElement)("iframe",{...r,ref:s,key:i?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...i?{srcDoc:t.html}:{src:fue(e,t)},onLoad:a=>{let d=a.currentTarget;!i&&d.contentDocument&&HK(d.contentDocument),o?.(d)}})}var _g,FK,jK,zK,A1=p(()=>{"use strict";_g=c(H(),1),FK=c(Pe(),1);gi();jK=c(E(),1),zK=c(H(),1)});function hue(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let a=i.getPropertyValue(s);if(!a.includes("vh"))continue;let d=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,a,d)),i.setProperty(s,a.replace(gue,(l,u)=>Number(u)*O1/100+"px"),d)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function bue(e){let t=e.contentDocument?.documentElement;if(!t)return O1;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(mue,Math.max(120,Math.ceil(o)))}function uP(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,hue(n,i),t(bue(e))},a=()=>{r||=requestAnimationFrame(s)},d=new o.ResizeObserver(a);d.observe(n.body);let l=new WeakSet,u=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))l.has(h)||(l.add(h),d.observe(h))},f=new MutationObserver(u);f.observe(n.body,{childList:!0,subtree:!0}),u();let m=new MutationObserver(a);m.observe(n.head,{childList:!0});let g=h=>{(h.target.localName==="link"||h.target.localName==="img")&&a()};return n.addEventListener("load",g,!0),s(),()=>{cancelAnimationFrame(r),d.disconnect(),m.disconnect(),f.disconnect(),n.removeEventListener("load",g,!0);for(let h of i.reverse())h()}}function UK(e,t,n,o){let[r,i]=(0,kg.useState)(null),[s,a]=(0,kg.useState)(null);return(0,kg.useEffect)(()=>{let d=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!d)return;let l=e.ownerDocument,u=l.createElement("style");u.dataset.studio="",u.textContent=xue,l.head.append(u);let f=uP(d,b=>i(x=>x?.page===t&&x.height===b?x:{page:t,height:b})),m=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),g=()=>{h.disconnect(),clearTimeout(y),a(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{m()&&g()}),y=setTimeout(g,6e3);return m()?g():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(y),f(),u.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var kg,O1,mue,gue,ws,xue,fP=p(()=>{"use strict";kg=c(H(),1),O1=640,mue=2e4,gue=/(-?\d*\.?\d+)[sld]?vh\b/g;ws="var(--studio-line, 1.5px)",xue=`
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
	.is-root-container [data-sp-record] { cursor: pointer; }
	.is-root-container [data-sp-record]:is(:hover, :focus-visible) { outline: 2px solid var(--wp-admin-theme-color, #3858e9); outline-offset: 3px; }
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
`});function wue({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,$K.useDispatch)(GK.store),r=e.path===null?"":e.link,i=(0,WK.useCopyToClipboard)(r,()=>void o((0,ro.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,Ft.jsxs)("div",{className:"studio-board__tools",children:[(0,Ft.jsx)(gt,{icon:tp,size:16,label:(0,ro.sprintf)((0,ro.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,Ft.jsx)(gt,{ref:i,icon:Kf,size:16,label:(0,ro.sprintf)((0,ro.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,Ft.jsx)(vs.DropdownMenu,{icon:FC,label:(0,ro.sprintf)((0,ro.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,Ft.jsxs)(vs.MenuGroup,{children:[r&&(0,Ft.jsx)(vs.MenuItem,{icon:Zi,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,ro.__)("Open live page","spacepress-admin")}),(0,Ft.jsx)(vs.MenuItem,{icon:tp,iconPosition:"left",onClick:()=>{s(),t()},children:(0,ro.__)("Preview","spacepress-admin")}),n&&(0,Ft.jsx)(vs.MenuItem,{icon:tr,iconPosition:"left",onClick:()=>{s(),n()},children:(0,ro.__)("Page settings","spacepress-admin")})]})})]})}function vue({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:a,unsaved:d,people:l,onHeight:u,open:f,preview:m,openTools:g}){let{body:h}=ln(),[y,b]=(0,Ml.useState)(O1),x=(0,Ml.useRef)(void 0);(0,Ml.useEffect)(()=>()=>x.current?.(),[]);let w=s??y;return(0,Ml.useEffect)(()=>u(e.key,w),[u,e.key,w]),(0,Ft.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:yue(t,w),"aria-label":e.title,children:[(0,Ft.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,Ft.jsx)(vs.Icon,{icon:Ji,size:15}),(0,Ft.jsx)("span",{className:"studio-board__name",title:e.title,children:!a&&e.path&&!o?e.path:e.title}),d&&(0,Ft.jsx)(M1,{}),(0,Ft.jsx)(P1,{people:l,page:e.key}),e.path===null&&(0,Ft.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,ro.__)("Scheduled","spacepress-admin"):(0,ro.__)("Draft","spacepress-admin")}),a&&(0,Ft.jsx)(wue,{page:e,preview:m,openTools:i?g:void 0})]}),(0,Ft.jsxs)("div",{className:"studio-board__sheet",children:[(0,Ft.jsx)(N1,{page:e,copy:n,editorBody:i?h:null,inert:"true","aria-hidden":!0,style:{width:r,height:y},onLoad:_=>{x.current?.(),x.current=uP(_,b)}}),(!i||!a)&&(0,Ft.jsx)("button",{type:"button",onClick:_=>{let v=_.currentTarget.getBoundingClientRect();f(_.detail?(_.clientY-v.top)/v.height*w:0)},"aria-label":(0,ro.sprintf)((0,ro.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function qK({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:a,people:d,onHeight:l,open:u,preview:f,openTools:m}){let{pages:g,key:h,unsaved:y}=e,b=(0,Ml.useRef)(new Map),x=w=>((!i||w.key!==h||!b.current.has(w.key))&&b.current.set(w.key,a(w)),b.current.get(w.key)??null);return(0,Ft.jsx)(Ft.Fragment,{children:g.map((w,_)=>(o||w.key===h)&&(0,Ft.jsx)(vue,{page:w,index:o?_:0,copy:x(w),home:w.path!==null&&w.path===t,width:r,active:w.key===h,editorHeight:w.key===h?s:void 0,editable:n.editable,unsaved:y.has(w.key),people:d,onHeight:l,open:v=>u(w,_,v),preview:()=>f(w),openTools:m},w.key))})}var Ml,vs,WK,$K,ro,GK,Ft,yue,YK=p(()=>{"use strict";Ml=c(H(),1),vs=c(et(),1),WK=c(Qo(),1),$K=c(Te(),1),ro=c(Pe(),1);$e();GK=c(bo(),1);I1();Gr();A1();fP();us();Ft=c(E(),1),yue=(e,t)=>({"--i":e,"--h":t})});import{errorMessage as Sue}from"@spacepress-admin/admin-toolkit";function XK({versions:e,close:t}){let[n]=(0,Rg.useState)(e.draft),[o,r]=(0,Rg.useState)(()=>e.versions.find(({id:u})=>u===n?.id)?.chat??[]),[i,s]=(0,Rg.useState)(!1),[a,d]=(0,Rg.useState)("");if(!n)return null;async function l(){s(!0),d("");try{await(0,KK.default)({path:`/spacepress-admin/v1/reviews/${n.id}/chat`,method:"POST",data:{pages:o}}),await e.reload(),t()}catch(u){d(Sue(u,(0,ya.__)("The pages could not be chosen. Try again.","spacepress-admin"))),s(!1)}}return(0,wa.jsxs)(va.Modal,{title:(0,ya.sprintf)((0,ya.__)("Choose pages of Version %d for a chat","spacepress-admin"),n.number),className:"studio-chat",onRequestClose:t,children:[(0,wa.jsx)("p",{children:(0,ya.__)("The review card in your own chat will have these pages selected. The chat gets their text only when you press \u201CTell the chat\u201D there. Editor notes, names of others and changes after this version are never included.","spacepress-admin")}),a&&(0,wa.jsx)(va.Notice,{status:"error",isDismissible:!1,children:a}),n.items.map(({id:u,title:f})=>(0,wa.jsx)(va.CheckboxControl,{__nextHasNoMarginBottom:!0,label:f||(0,ya.__)("(no title)","spacepress-admin"),checked:o.includes(u),disabled:i,onChange:m=>r(m?[...o,u]:o.filter(g=>g!==u))},u)),(0,wa.jsxs)("footer",{children:[(0,wa.jsx)(va.Button,{variant:"tertiary",onClick:t,children:(0,ya.__)("Cancel","spacepress-admin")}),(0,wa.jsx)(va.Button,{variant:"primary",isBusy:i,disabled:i,onClick:()=>void l(),children:(0,ya.__)("Use these pages","spacepress-admin")})]})]})}var Rg,KK,va,ya,wa,ZK=p(()=>{"use strict";Rg=c(H(),1),KK=c(ao(),1),va=c(et(),1),ya=c(Pe(),1),wa=c(E(),1)});import{unlock as _ue}from"@spacepress-admin/admin-toolkit";function kue(){let e=(0,tX.useSelect)(n=>n(L1.store).getSelectedBlockClientIds().join(" "),[]);if(!e||!JK)return null;let t=e.split(" ");return(0,Tt.jsx)("div",{className:"studio-add-note",role:"presentation",onMouseDown:n=>n.preventDefault(),children:(0,Tt.jsx)(JK.Slot,{fillProps:{clientId:t[0],clientIds:t,onClose:()=>{}}})})}function nX({notes:e}){return e.supported?(0,Tt.jsx)(gt,{icon:aC,className:"studio-notes-button",pressed:e.open,onClick:()=>e.setOpen(!e.open),label:e.waiting?(0,qt.sprintf)((0,qt._n)("Notes, %d open","Notes, %d open",e.waiting,"spacepress-admin"),e.waiting):(0,qt.__)("Notes","spacepress-admin"),children:e.waiting>0&&(0,Tt.jsx)("small",{children:e.waiting})}):null}function oX({notes:e,comments:t,room:n}){let[o,r]=(0,QK.useState)("notes");return e.open?(0,Tt.jsxs)("aside",{className:"studio-panel studio-notes","aria-label":(0,qt.__)("Notes and comments","spacepress-admin"),children:[(0,Tt.jsxs)("header",{children:[t?(0,Tt.jsx)(da,{label:(0,qt.__)("Show","spacepress-admin"),value:o,onChange:r,options:[{value:"notes",label:(0,qt.__)("Editor notes","spacepress-admin"),content:(0,qt.__)("Editor notes","spacepress-admin")},{value:"comments",label:(0,qt.__)("Page comments","spacepress-admin"),content:(0,qt.__)("Page comments","spacepress-admin")}]}):(0,Tt.jsx)("strong",{children:(0,qt.__)("Editor notes","spacepress-admin")}),(0,Tt.jsx)(gt,{icon:$s,label:(0,qt.__)("Close notes","spacepress-admin"),onClick:()=>e.setOpen(!1)})]}),o==="comments"&&t?(0,Tt.jsxs)("div",{className:"studio-notes__comments",children:[(0,Tt.jsx)("p",{children:(0,qt.__)("Page comments are about the published page. Everyone with access to its comments can read them. Editor notes are never copied there.","spacepress-admin")}),(0,Tt.jsxs)("a",{className:"studio-action",href:t,target:"_blank",rel:"noopener noreferrer",children:[(0,Tt.jsx)(eX.Icon,{icon:Zi,size:16}),(0,qt.__)("Open page comments","spacepress-admin")]})]}):(0,Tt.jsxs)(Tt.Fragment,{children:[(0,Tt.jsx)("p",{className:"studio-hint",children:(0,qt.__)("Only people who can edit this page see these.","spacepress-admin")}),e.place==="lost"&&(0,Tt.jsxs)("div",{className:"studio-ask",role:"status",children:[(0,Tt.jsxs)("p",{children:[(0,qt.__)("Needs a new location. What this note was about is no longer on the page.","spacepress-admin"),e.label?` \u201C${e.label}\u201D`:""]}),(0,Tt.jsx)("div",{children:(0,Tt.jsx)("button",{type:"button",className:"studio-action",disabled:!e.reattach,onClick:()=>void e.reattach?.(),children:e.reattach?(0,qt.__)("Attach to what is selected","spacepress-admin"):(0,qt.__)("Select something on the page","spacepress-admin")})})]}),e.react&&e.place==="here"&&e.label&&(0,Tt.jsx)("p",{className:"studio-hint",children:(0,qt.sprintf)((0,qt.__)("About: %s","spacepress-admin"),e.label)}),e.react&&e.place==="page"&&(0,Tt.jsx)("p",{className:"studio-hint",children:(0,qt.__)("About the whole page.","spacepress-admin")}),(0,Tt.jsx)(kue,{}),!e.total&&(0,Tt.jsx)("p",{className:"studio-hint",children:(0,qt.__)("No notes yet. Select a block or some words, then add one.","spacepress-admin")}),(0,Tt.jsx)("div",{ref:n,className:"studio-notes__room"})]})]}):null}var QK,L1,eX,tX,qt,Tt,JK,mP=p(()=>{"use strict";QK=c(H(),1),L1=c(tn(),1),eX=c(et(),1),tX=c(Te(),1),qt=c(Pe(),1);$e();us();Tt=c(E(),1),{NoteIconSlotFill:JK}=_ue(L1.privateApis)});function tu(e,t){let n=CSS.escape(t);return e.querySelector(`[data-sp-edit="${n}"], [data-sp-edit-media="${n}"], [data-sp-edit-url="${n}"]`)}function Rue(e,{doc:t,Y:n},o){let r=e.select(hP.store),i=r.getBlockName(o),s=t.getMap("document").get("blocks"),a=[...r.getBlockParents(o),o].map(d=>r.getBlockIndex(d));for(let[d,l]of a.entries()){let u=s&&l<s.length?s.get(l):void 0;if(!s||!u)return null;if(d===a.length-1)return i&&u.get("name")===i?{block:n.createRelativePositionFromTypeIndex(s,l),name:i}:null;s=u.get("innerBlocks")}return null}function sX(e,t,n,o){let{Y:r,doc:i}=t,s=r.createAbsolutePositionFromRelativePosition(n,i);if(!s)return null;let a=s.type,d=s.index;if(!(a instanceof r.Array)||!("length"in a)||a.length>0&&!gP(a.get(0))){let m=s.type;for(;m&&!(gP(m)&&m.parent instanceof r.Array);)m=m.parent;if(!m)return null;a=m.parent,d=rX(a,m)}let l=[];for(;;){if(d<0||d>=a.length)return null;l.unshift(d);let m=a.parent;if(!m||!gP(m))break;a=m.parent,d=rX(a,m)}let u=e.select(hP.store),f="";for(let m of l){let g=u.getBlockOrder(f)[m];if(!g)return null;f=g}return o&&u.getBlockName(f)!==o?null:f}function rX(e,t){for(let n=0;n<e.length;n++)if(e.get(n)===t)return n;return-1}function bP(e,t,n,o,r){let i=n?.closest("[data-block]"),s=i?.dataset.block&&Rue(e,t,i.dataset.block);if(!i||!s)return null;let a=n.closest(Cg),d=a&&i.contains(a)?a:null,l=(d??i).getBoundingClientRect();return{...s,...d&&{field:Eg(d)},x:iX(o,l.left,l.width),y:iX(r,l.top,l.height)}}function V1(e,t,n,{block:o,name:r,field:i}){let s=sX(e,t,o,r),a=s&&Tg(n,s);return a?i===void 0?a:tu(a,i):null}function Pg(e,t,n){let o=n?.cursorPosition?.relativePosition??n?.cursorStartPosition?.relativePosition??n?.blockPosition;return o?sX(e,t,o):n?.startEndpoint?Pg(e,t,n.startEndpoint):null}function wP(e,{field:t,words:n,length:o}){if(!t)return null;let r=tu(e,t),i=xP(t);if(!i||!n||D1(r)===n)return r;let[,s,,a=""]=i,d=yP(e,s),l=Array.from({length:d},(u,f)=>tu(e,`${s}.${f}${a}`)).filter(u=>D1(u)===n);return l.length?l.length===1?l[0]:null:o===d?r:null}var hP,Cg,Eg,Tg,gP,iX,D1,xP,yP,Ig=p(()=>{"use strict";hP=c(tn(),1),Cg="[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]",Eg=e=>e.getAttribute("data-sp-edit")??e.getAttribute("data-sp-edit-media")??e.getAttribute("data-sp-edit-url")??"";Tg=(e,t)=>e.querySelector(`[data-block="${CSS.escape(t)}"]`);gP=e=>!!e&&typeof e=="object"&&"get"in e&&"parent"in e&&!("insert"in e)&&typeof e.get("name")=="string"&&e.get("innerBlocks")!==void 0;iX=(e,t,n)=>n>0?Math.round(Math.min(1,Math.max(0,(e-t)/n))*1e3)/1e3:0;D1=e=>(e?.textContent??e?.getAttribute("alt")??"").replace(/\s+/g," ").trim().slice(0,200),xP=e=>/^(.*)\.(\d+)(\..*)?$/.exec(e),yP=(e,t)=>new Set(Array.from(e.querySelectorAll("[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]"),n=>Eg(n)).filter(n=>n.startsWith(t+".")).map(n=>n.slice(t.length+1).split(".")[0])).size});function lX(e,t,n,o){let i=e-n,s=(t+24*i)*o,a=Math.exp(-24*o);return[n+(i+s)*a,(t-24*s)*a]}function Iue(e,t,n){let o=e.createRange();for(let r=t.top;r<=t.bottom;r+=n)for(let i=t.left;i<=t.right;i+=n){let s=e.caretPositionFromPoint?.(i,r),a=s?void 0:e.caretRangeFromPoint?.(i,r),d=s?.offsetNode??a?.startContainer,l=s?.offset??a?.startOffset??0;if(d?.nodeType===Node.TEXT_NODE){o.setStart(d,Math.max(0,l-1)),o.setEnd(d,Math.min(d.textContent?.length??0,l+1));for(let u of o.getClientRects())if(i>=u.left&&i<=u.right&&r>=u.top&&r<=u.bottom)return!0}}return!1}function dX({page:e,body:t,stage:n,me:o}){let r=(0,B1.useRef)(null),i=(0,cX.useRegistry)();return(0,B1.useEffect)(()=>{let s=r.current,a=t.ownerDocument.defaultView?.frameElement;if(!s||!a)return;let d=new Map,l=window.matchMedia("(prefers-reduced-motion: reduce)"),u=0,f=0,m=(x,w)=>{let _=nu("studio-pointer",s);_.innerHTML=`<svg width="18" height="20" viewBox="0 0 18 20"><path d="${Cue}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" /></svg>`;let v=nu("studio-pointer__name",_),S=nu("studio-beside",s),R=nu("studio-face",S),C=nu("studio-beside__name",S),I=nu("studio-their-field",s);v.textContent=C.textContent=S.title=x,R.textContent=Array.from(x)[0]?.toUpperCase()??"";for(let P of[_,S,I])P.style.setProperty("--person",w),P.style.setProperty("--person-ink",eu(w));return{pointer:_,flag:v,badge:S,label:C,field:I,x:0,y:0,vx:0,vy:0,shown:!1,moved:0,anchor:"",side:null,block:null,since:0}},g=x=>{for(let w of[x.pointer,x.badge,x.field])w.remove()};function h(x){u=0;let w=Wo(e),_=w?Na(e,o):[];for(let[T,A]of d)_.some(F=>F.client===T)||(g(A),d.delete(T));if(!w||!_.length)return;let v=Math.min(.05,f?(x-f)/1e3:.016);f=x;let S=s.getBoundingClientRect(),R=a.getBoundingClientRect(),C=R.width/(a.offsetWidth||1),I=n.getBoundingClientRect(),P=Array.from(n.parentElement?.querySelectorAll(".studio-inspector, .studio-notes")??[],T=>T.getBoundingClientRect()).filter(T=>T.width&&T.top<I.top+200),L=Array.from(n.querySelectorAll(".studio-board"),T=>T.getBoundingClientRect()).filter(T=>T.left>R.right),k=Math.min(I.right,...[...P,...L].map(T=>T.left)),M=k-R.right,N=T=>{let F=(T&&V1(i,w,t,T))?.getBoundingClientRect();return F&&F.width?{left:R.left+F.left*C,top:R.top+F.top*C,width:F.width*C,height:F.height*C}:null},O=new Map;for(let{client:T,info:A,shared:F,selection:D}of _){let B=T1(A.id??T),V=d.get(T);V||d.set(T,V=m(A.name,B));let $=N(F?.pointer);if($&&F?.pointer){let X=$.left+$.width*F.pointer.x-S.left,Q=$.top+$.height*F.pointer.y-S.top,he=JSON.stringify(F.pointer);if(he!==V.anchor){V.anchor=he,V.moved=x;let ye=V.flag.offsetWidth;V.side=Eue.find(([ke,le,Se])=>{let ie=X+S.left+(ke.endsWith("left")?le-ye:le),ue=Q+S.top+Se;if(ie<I.left||ie+ye>k||ue<I.top)return!1;let de=(J,pe)=>[(J-R.left)/C,(pe-R.top)/C],[Y,fe]=de(ie,ue),[Z,we]=de(ie+ye,ue+20);return!Iue(t.ownerDocument,{left:Y,top:fe,right:Z,bottom:we},5/C)})?.[0]??null,V.pointer.dataset.side=V.side??""}!V.shown||l.matches?Object.assign(V,{x:X,y:Q,vx:0,vy:0,shown:!0}):([V.x,V.vx]=lX(V.x,V.vx,X,v),[V.y,V.vy]=lX(V.y,V.vy,Q,v));let te=V.y<I.top-S.top||V.y>I.bottom-S.top||V.x>I.right-S.left||V.x<0;V.pointer.hidden=te,V.pointer.style.transform=`translate(${V.x}px, ${V.y}px)`,V.pointer.dataset.kind=F.touch?"touch":"mouse",V.pointer.toggleAttribute("data-named",V.side!==null&&x-V.moved<aX),V.pointer.toggleAttribute("data-resting",x-V.moved>Tue)}else V.pointer.hidden=!0,V.shown=!1;let U=N(F?.focus);V.field.hidden=!U,U&&Object.assign(V.field.style,{transform:`translate(${U.left-S.left-4}px, ${U.top-S.top-4}px)`,width:U.width+8+"px",height:U.height+8+"px"});let q=Pg(i,w,D),z=q?Tg(t,q)?.getBoundingClientRect():void 0,W=U??(z&&{left:0,top:R.top+z.top*C,width:0,height:z.height*C});if(q!==V.block&&(V.block=q,V.since=x),V.badge.hidden=!W,W){let X=Math.max(I.top+50,Math.min(W.top,I.bottom-30)),Q=W.top+W.height<I.top+50||W.top>I.bottom-20,he=Math.round(W.top),te=O.get(he)??0;O.set(he,te+1),V.badge.hidden=Q,V.badge.dataset.kind=M>=vP?"face":"bar",V.badge.toggleAttribute("data-named",M>=Pue&&x-V.since<aX),V.badge.style.transform=M>=vP?`translate(${R.right-S.left+5}px, ${X-S.top+te*24}px)`:`translate(${(M>=6?R.right+2+te*4:Math.max(I.left,R.left-5-te*4))-S.left}px, ${W.top-S.top}px)`,V.badge.style.height=M>=vP?"":W.height+"px"}}u=requestAnimationFrame(h)}let y=()=>{u||=requestAnimationFrame(h)};y();let b=Ns(y);return()=>{b(),cancelAnimationFrame(u);for(let x of d.values())g(x)}},[e,t,n,o,i]),(0,pX.jsx)("div",{ref:r,className:"studio-others","aria-hidden":"true"})}var B1,cX,pX,Cue,Eue,aX,Tue,vP,Pue,nu,uX=p(()=>{"use strict";B1=c(H(),1),cX=c(Te(),1);Ig();Sr();Sg();pX=c(E(),1),Cue="M1.25 1.25L6.2 17.6L9.3 11.4L15.8 9.8Z",Eue=[["below",12,15],["below left",-6,15],["above",12,-21],["above left",-6,-21]],aX=1600,Tue=5e3,vP=28,Pue=92,nu=(e,t)=>{let n=document.createElement("div");return n.className=e,t.append(n),n}});function mX({people:e,me:t,switcher:n,body:o,live:r,stage:i,index:s}){let a=(0,H1.useRegistry)(),{createInfoNotice:d}=(0,H1.useDispatch)(fX.store),[l,u]=(0,Do.useState)(null),{pages:f,key:m,open:g,loading:h}=n,y=l?e.find(({user:P})=>P===l.user):void 0,b=(0,Do.useRef)({name:""});y&&(b.current.name=y.name);let x=(0,Do.useCallback)(P=>{u(null),P&&d(P,{type:"snackbar",id:"studio-follow"})},[d]),w=(0,Do.useCallback)((P,L)=>{let k=Wo(m),M=k&&Na(m,t).find(({client:T,info:A})=>(A.id??T)===P);if(!k||!M||!o)return;let{view:N,pointer:O}=M.shared??{};for(let T of L?[N,O]:[O,N]){let A=T&&V1(a,k,o,T)?.getBoundingClientRect();if(T&&A)return A.top+A.height*T.y;let F=Pg(a,k,M.selection),D=F?Tg(o,F)?.getBoundingClientRect():void 0;if(D)return D.top}},[m,t,o,a]);(0,Do.useEffect)(()=>{l&&!y&&x((0,Mg.sprintf)((0,Mg.__)("%s is not editing any more.","spacepress-admin"),b.current.name))},[l,y,x]);let _=y?.page,v=(0,Do.useRef)(null);(0,Do.useEffect)(()=>{if(!l||!_||_===m){v.current=null;return}if(v.current===_)return;let P=f.find(L=>L.key===_);P?(v.current=_,g(P)):h||x((0,Mg.__)("That page is not in this list.","spacepress-admin"))},[l,_,m,f,g,h,x]);let{show:S}=i,R=(0,Do.useRef)(S);R.current=S,(0,Do.useEffect)(()=>{if(!l||_!==m||!r)return;let P,L=()=>{let N=w(l.user,l.stay);N===void 0||P!==void 0&&Math.abs(N-P)<24||(P=N,R.current(s,N),l.stay||u(null))};L();let k=l.stay?0:window.setTimeout(()=>u(null),1500),M=Ns(L);return()=>{clearTimeout(k),M()}},[l,_,m,r,s,w]);let C=l?.stay?l.user:null,I=i.stage;return(0,Do.useEffect)(()=>{if(C===null)return;let P=M=>{M instanceof KeyboardEvent&&["Shift","Control","Alt","Meta"].includes(M.key)||x()},L=o?.ownerDocument,k=[window,L].filter(M=>!!M);for(let M of k)M.addEventListener("keydown",P,!0);for(let M of[I,L])for(let N of["wheel","touchmove","pointerdown"])M?.addEventListener(N,P,{capture:!0,passive:!0});return()=>{for(let M of k)M.removeEventListener("keydown",P,!0);for(let M of[I,L])for(let N of["wheel","touchmove","pointerdown"])M?.removeEventListener(N,P,!0)}},[C,o,I,x]),{following:C!==null&&y?y:null,go:({user:P})=>u({user:P,stay:!1}),follow:P=>P?u({user:P.user,stay:!0}):x()}}var Do,H1,Mg,fX,gX=p(()=>{"use strict";Do=c(H(),1),H1=c(Te(),1),Mg=c(Pe(),1),fX=c(bo(),1);Ig();Sr()});import{errorMessage as Mue,unlock as wX}from"@spacepress-admin/admin-toolkit";function vX({on:e,postType:t,postId:n,body:o}){let r=(0,dr.useRegistry)(),{createErrorNotice:i,createSuccessNotice:s}=(0,dr.useDispatch)(yX.store),a=t===hX,d=(0,dr.useSelect)(k=>{let M=e&&k(Ng.store).getPostType(t)?.supports?.editor;return Array.isArray(M)&&M.some(N=>N.notes)},[e,t]),l=(0,dr.useSelect)(k=>k(bX).getActiveComplementaryArea("core")===j1,[])&&e&&d,u=(0,dr.useSelect)(k=>d&&Number(n)?k(Ng.store).getEntityRecords("root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}):null,[d,n]);(0,Un.useEffect)(()=>{if(!d||!Number(n))return;let k=`${t}/${n}`,M=new Map,N=!0,O=()=>{let T=!1;for(let{client:A,shared:F}of Na(k,void 0))T||=!N&&F?.notes!==void 0&&M.get(A)!==F.notes,M.set(A,F?.notes);N=!1,T&&r.dispatch(Ng.store).invalidateResolution("getEntityRecords",["root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}])};return O(),Ns(O)},[d,t,n,r]);let f=(0,Un.useMemo)(()=>(u??[]).filter(({parent:k,status:M})=>!k&&M!=="trash"),[u]),m=f.filter(({status:k})=>k==="hold").length,g=(0,dr.useSelect)(k=>wX(k(U1.store)).getSelectedNote?.(),[]),h=(0,Un.useCallback)(k=>{let M=r.dispatch(bX);k?M.enableComplementaryArea("core",j1):M.disableComplementaryArea("core")},[r]),y=(0,Un.useCallback)((k,M,N=!1)=>{let O=r.dispatch(Ss.store);O.__unstableMarkNextChangeAsNotPersistent({history:"ignore"}),O.updateBlockAttributes(k,M),N||O.__unstableMarkLastChangeAsPersistent()},[r]);(0,Un.useEffect)(()=>{if(!e||!d||a||!o)return;let k=r.select(Ss.store),M=()=>{let T=new Map,A=k.getClientIdsWithDescendants();for(let F of A)for(let D of ou(k.getBlockAttributes(F)))T.set(D,[...T.get(D)??[],F]);return{ids:new Set(A),found:T}},N=M(),O=k.getBlocks();return r.subscribe(()=>{if(k.getBlocks()===O)return;O=k.getBlocks();let T=N;N=M();for(let[A,F]of N.found){let D=F.filter($=>T.ids.has($));if(!D.length||D.length===F.length)continue;let B=F.filter($=>xX(k.getBlockAttributes($),A)),V=B.some($=>D.includes($))||!B.length?D:B;for(let $ of F){if(V.includes($))continue;let U=k.getBlockAttributes($),q=Object.fromEntries(Object.entries(U).flatMap(([z,W])=>z!=="metadata"&&xX({value:W},A)?[[z,String(W).replace(new RegExp(`<mark[^>]*data-id="${A}"[^>]*>(.*?)</mark>`,"gs"),"$1")]]:[]));y($,{...q,metadata:SP(U,ou(U).filter(z=>z!==A))})}}},Ss.store)},[e,d,a,o,r,y]);let b=(0,dr.useSelect)(k=>a?k(Ss.store).getBlockOrder()[0]??null:null,[a]),x=(0,dr.useSelect)(k=>b?ou(k(Ss.store).getBlockAttributes(b)).join():"",[b]);(0,Un.useEffect)(()=>{if(!e||!b||!u||!o)return;let k=f.map(({id:N})=>N),M=r.select(Ss.store).getBlockAttributes(b);M&&ou(M).join()!==k.join()&&y(b,{metadata:SP(M,k)},!0),x1(r,hX,n)},[e,b,u,o,f,x,r,y,n]);let[w,_]=(0,Un.useState)(null);(0,Un.useEffect)(()=>{let k=o?.ownerDocument;if(!e||!a||!k)return _(null);let M=N=>{let O=N.target.closest?.(Cg);_(O?Eg(O):null)};return k.addEventListener("click",M,!0),()=>k.removeEventListener("click",M,!0)},[e,a,o]),(0,Un.useEffect)(()=>{if(!(!e||!a||!o))return Ag=()=>{let k=w?tu(o,w):null,M=k&&Eg(k);if(!M)return null;let N=xP(M);return{field:M,words:D1(k),label:k.getAttribute("aria-label")?.slice(0,200)||void 0,...N&&{length:yP(o,N[1])}}},()=>{Ag=null}},[e,a,o,w]);let v=f.find(({id:k})=>k===g),S=v?.meta?._sp_note_target,R=(0,dr.useSelect)(k=>{let M=k(Ss.store);return v&&!a?M.getClientIdsWithDescendants().some(N=>ou(M.getBlockAttributes(N)).includes(v.id)):!0},[v,a]),C=(0,Un.useRef)(null),I=v?a?S?.field?o&&wP(o,S)?"here":"lost":"page":R?"here":"lost":null;(0,Un.useEffect)(()=>{if(!l||!a||!o||!S&&!w)return;let k=()=>{let N=S?wP(o,S):tu(o,w);N!==C.current&&(C.current?.removeAttribute("data-studio-noted"),N?.setAttribute("data-studio-noted",""),C.current=N)};k();let M=new MutationObserver(k);return M.observe(o,{childList:!0,subtree:!0}),()=>{M.disconnect(),C.current?.removeAttribute("data-studio-noted"),C.current=null}},[l,a,o,S,w]);let P=(0,dr.useSelect)(k=>k(Ss.store).getSelectedBlockClientId(),[]),L=(0,Un.useCallback)(async()=>{if(!(!v||!P))try{if(a){let k=Ag?.();if(!k?.field)throw new Error((0,F1.__)("Choose the text or picture on the page first.","spacepress-admin"));await r.dispatch(Ng.store).saveEntityRecord("root","comment",{id:v.id,meta:{_sp_note_target:k}},{throwOnError:!0})}else{let k=r.select(Ss.store).getBlockAttributes(P);y(P,{metadata:SP(k,[...ou(k),v.id])})}s((0,F1.__)("The note is attached here now.","spacepress-admin"),{type:"snackbar",id:"studio-note"})}catch(k){i(Mue(k,(0,F1.__)("The note could not be attached. It is still in the list.","spacepress-admin")),{type:"snackbar",id:"studio-note"})}},[v,P,a,r,y,i,s]);return{supported:d,open:l,setOpen:h,waiting:m,total:f.length,react:a,place:I,label:S?.label??S?.words,reattach:P&&(!a||w)?L:null}}var Un,z1,Ss,Ng,dr,U1,F1,yX,j1,hX,bX,ou,SP,xX,Nue,Aue,Ag,SX=p(()=>{"use strict";Un=c(H(),1),z1=c(ao(),1),Ss=c(tn(),1),Ng=c(wt(),1),dr=c(Te(),1),U1=c($r(),1),F1=c(Pe(),1),yX=c(bo(),1);Ig();Sr();ug();j1="edit-post/collab-history-sidebar",hX="sp_tsx_page",{interfaceStore:bX}=wX(U1.privateApis),ou=e=>{let t=e?.metadata?.noteId;return(Array.isArray(t)?t:[t]).map(Number).filter(n=>n>0)},SP=({metadata:e},t)=>{let{noteId:n,...o}=e??{},r={...o,...t.length&&{noteId:t}};return Object.keys(r).length?r:void 0},xX=(e,t)=>Object.values(e??{}).some(n=>n!==null&&["string","object"].includes(typeof n)&&new RegExp(`<mark[^>]*data-id="${t}"`).test(String(n))),Nue=/,"metadata":\{"noteId":\[[\d,]*\]\}|"metadata":\{"noteId":\[[\d,]*\]\},?/g,Aue=e=>e.replace(Nue,"");z1.default.use((e,t)=>{let n=e.data;return t(typeof n?.content=="string"&&/^\/?wp\/v2\/sp-tsx-pages\/\d+/.test(e.path??"")?{...e,data:{...n,content:Aue(n.content)}}:e)});Ag=null;z1.default.use((e,t)=>{let n=e.data,o=Ag&&e.method==="POST"&&e.path?.startsWith("/wp/v2/comments")&&n?.type==="note"&&!n.parent&&!n.id?Ag():null;return t(o?{...e,data:{...n,meta:{...n.meta,_sp_note_target:o}}}:e)});z1.default.use((e,t)=>{let n=t(e);return e.method&&e.method!=="GET"&&e.path?.startsWith("/wp/v2/comments")&&n.then(RI,()=>{}),n})});function RX({on:e,page:t,body:n,stage:o}){let r=(0,kX.useRegistry)();(0,_X.useEffect)(()=>{let i=n?.ownerDocument,s=i?.defaultView,a=s?.frameElement;if(!e||!i||!s||!a||!o)return;let d=null,l=0,u=0,f=0,m={pointer:"null",view:"null",focus:"null"},g=(L,k,M=!1)=>{let N=JSON.stringify(k);m[L]!==N&&(m[L]=N,_0({[L]:k,...L==="pointer"&&{touch:M||void 0}}))},h=(L,k)=>{let M=Wo(t),N=a.getBoundingClientRect(),O=N.width/(a.offsetWidth||1),T={x:(L-N.left)/O,y:(k-N.top)/O};return M?bP(r,M,i.elementFromPoint(T.x,T.y),T.x,T.y):null},y=(L,k)=>{for(let M of[0,16,-16,40,-40,90]){let N=h(L,k+M);if(N)return N}return null},b=()=>{u=0,g("pointer",d&&y(d.x,d.y),l>0)},x=()=>{u||=window.setTimeout(b,Oue)},w=L=>{let k=a.getBoundingClientRect(),M=k.width/(a.offsetWidth||1),N=L.pointerType==="touch";N&&L.type==="pointermove"||(d={x:k.left+L.clientX*M,y:k.top+L.clientY*M},clearTimeout(l),l=N?window.setTimeout(_,Due):0,x())},_=()=>{d=null,l=0,clearTimeout(u),u=0,g("pointer",null)},v=L=>{!L.relatedTarget&&L.pointerType!=="touch"&&_()},S=()=>{document.visibilityState==="hidden"&&_()},R=()=>{let L=i.activeElement?.closest(Cg),k=Wo(t);g("focus",L&&k?bP(r,k,L,0,0):null)},C=()=>{f=0;let L=o.getBoundingClientRect(),k=a.getBoundingClientRect();g("view",y(k.left+k.width/2,L.top+L.height/3))},I=()=>{d&&x(),f||=window.setTimeout(C,Lue)};i.addEventListener("pointermove",w,{passive:!0}),i.addEventListener("pointerdown",w,{passive:!0}),i.addEventListener("pointerout",v),i.addEventListener("visibilitychange",S),i.addEventListener("focusin",R),i.addEventListener("focusout",R),o.addEventListener("scroll",I,{passive:!0}),s.addEventListener("blur",_);let P=new ResizeObserver(I);return P.observe(a),I(),R(),()=>{clearTimeout(u),clearTimeout(l),clearTimeout(f),i.removeEventListener("pointermove",w),i.removeEventListener("pointerdown",w),i.removeEventListener("pointerout",v),i.removeEventListener("visibilitychange",S),i.removeEventListener("focusin",R),i.removeEventListener("focusout",R),o.removeEventListener("scroll",I),s.removeEventListener("blur",_),P.disconnect(),_0({pointer:null,touch:void 0,focus:null,view:null})}},[e,t,n,o,r])}var _X,kX,Oue,Lue,Due,CX=p(()=>{"use strict";_X=c(H(),1),kX=c(Te(),1);Ig();Sr();Oue=80,Lue=250,Due=1500});import{ScreenBody as Vue}from"@spacepress-admin/screens";import{useRouteHref as Bue}from"@spacepress-admin/schema";function Hue({id:e,to:t}){return/^\/screens\/[a-z0-9][a-z0-9-]*$/.test(t)?e==="screen-"+t.slice(9):/^\/collections\/[a-zA-Z0-9_-]+$/.test(t)?e==="collection-"+t.slice(13):t==="/media"||/^\/types\/(post|product|shop_order)(\/list)?$/.test(t)}function Fue({title:e,path:t,close:n}){let o=Bue(),r=new URL(o(t),window.location.href);r.searchParams.set("embed","1");let i=(0,_s.useRef)(null),s=(0,_s.useRef)(!1);function a(){(!s.current||window.confirm((0,TX.__)("Discard unsaved changes to this record?","spacepress-admin")))&&n()}return(0,_s.useEffect)(()=>{function d(l){l.origin!==window.location.origin||l.source!==i.current?.contentWindow||(l.data?.type==="spacepress:dirty"&&typeof l.data.dirty=="boolean"&&(s.current=l.data.dirty),l.data?.type==="spacepress:close-editor"&&a())}return window.addEventListener("message",d),()=>window.removeEventListener("message",d)}),(0,Sa.jsx)(_P.Modal,{title:e,size:"large",onRequestClose:a,children:r.origin===window.location.origin&&(0,Sa.jsx)("iframe",{ref:i,title:e,src:r.href,style:{display:"block",width:"100%",height:"68dvh",border:0}})})}function PX(e){let{body:t}=ln(),n=(0,EX.useSelect)(l=>l(Oe).getMenuItems(),[]),o=(0,_s.useMemo)(()=>n.filter(Hue),[n]),[r,i]=(0,_s.useState)(null),s=o.find(l=>l.id===r?.id);(0,_s.useEffect)(()=>{if(!t||!e||r)return;function l(u){if("key"in u&&(u.isComposing||!["Enter"," "].includes(u.key)))return;let f=u.target;if(!f||!("closest"in f)||typeof f.closest!="function")return;let m=f.closest("[data-sp-collection][data-sp-record]");if(!m||f.closest("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable=true]"))return;let{spCollection:g,spRecord:h}=m.dataset;if(!/^[1-9][0-9]*$/.test(h))return;let y=o.find(b=>b.to==="/collections/"+g);y&&(u.preventDefault(),u.stopPropagation(),i({id:y.id,record:h}))}return t.addEventListener("click",l,!0),t.addEventListener("keydown",l,!0),()=>{t.removeEventListener("click",l,!0),t.removeEventListener("keydown",l,!0)}},[t,e,o,r]);function a(){i(null),window.dispatchEvent(new Event("sp:records-changed"))}let d=s&&(s.to.startsWith("/screens/")?(0,Sa.jsx)(_P.Modal,{title:s.label,size:"large",onRequestClose:a,children:(0,Sa.jsx)(Vue,{id:s.to.slice(9),host:"spacepress-admin",placement:"canvas",frame:(l,u)=>(0,Sa.jsxs)("div",{className:"spacepress-admin-screen-page",children:[l?.description&&(0,Sa.jsx)("p",{children:l.description}),u]})},s.id)}):(0,Sa.jsx)(Fue,{title:s.label,path:s.to+(r?.record?"/"+r.record:""),close:a}));return{items:o,open:l=>i({id:l.id}),dialog:d}}var _s,_P,EX,TX,Sa,IX=p(()=>{"use strict";_s=c(H(),1),_P=c(et(),1),EX=c(Te(),1),TX=c(Pe(),1);to();Gr();Sa=c(E(),1)});import{useNavigate as jue}from"@wordpress/route";function AX({close:e}){let t=jue(),[n,o]=(0,W1.useState)([]);return(0,W1.useEffect)(()=>{let r=new AbortController;return(0,MX.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,kP.jsx)($1.MenuGroup,{label:(0,NX.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,kP.jsx)($1.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var W1,MX,$1,NX,kP,OX=p(()=>{"use strict";W1=c(H(),1),MX=c(ao(),1),$1=c(et(),1),NX=c(Pe(),1),kP=c(E(),1)});import{useNavigate as zue}from"@wordpress/route";function CP({label:e,children:t}){return(0,Ie.jsx)(Lt.NavigableMenu,{role:"menu","aria-label":e,children:t})}function Uue({draft:e,live:t,unsaved:n,versions:o,hold:r,open:i}){if(r==="access")return{state:"held",label:(0,me.__)("No access","spacepress-admin"),info:(0,me.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin")};if(r==="reconnecting")return{state:"held",label:(0,me.__)("Reconnecting","spacepress-admin"),info:(0,me.__)("Your changes are still here. They can be saved once the others have them.","spacepress-admin")};if(r==="locked")return{state:"held",label:(0,me.__)("Saving paused","spacepress-admin"),info:(0,me.__)("This page cannot be saved now. Your changes are still here.","spacepress-admin")};if(r)return{state:"held",label:(0,me.__)("Syncing\u2026","spacepress-admin"),info:(0,me.__)("Getting the latest changes. Yours are still here.","spacepress-admin")};let s=e&&o.find(({id:a})=>a===e.id);return n?{state:"unsaved",label:(0,me.__)("Unsaved","spacepress-admin"),info:[e&&(s?(0,me.sprintf)((0,me.__)("Changed since Version %1$d, saved by %2$s.","spacepress-admin"),e.number,s.author):(0,me.sprintf)((0,me.__)("Changed since Version %d.","spacepress-admin"),e.number)),i.some(Cn)?(0,me.__)("Editors can see these changes. Visitors see the published pages.","spacepress-admin"):(0,me.__)("Only you see these changes until you save a version.","spacepress-admin")].filter(Boolean).join(" ")}:e?{state:"saved",label:(0,me.sprintf)((0,me.__)("Unpublished \xB7 Version %d","spacepress-admin"),e.number),info:[s&&(0,me.sprintf)((0,me.__)("Saved by %1$s, %2$s.","spacepress-admin"),s.author,VX(s.createdAt)),(0,me.__)("Editors can see it. Visitors see the published pages.","spacepress-admin")].filter(Boolean).join(" ")}:{state:"live",label:(0,me.__)("Published","spacepress-admin"),info:t?(0,me.sprintf)((0,me.__)("Version %d is what visitors see.","spacepress-admin"),t):(0,me.__)("This is what visitors see.","spacepress-admin")}}function Wue(e=[]){let t=e.length-2;return t>1?(0,me.sprintf)((0,me.__)("%1$s and %2$d more","spacepress-admin"),e.slice(0,2).join(", "),t):e.join(", ")}function $ue({versions:e,liveUrl:t,narrow:n,chat:o,children:r}){let i=zue(),{draft:s,live:a,unsaved:d,versions:l}=e,u=s?.number??a,f=!!s&&l.find(({id:_})=>_===s.id)?.mine,m=d?"unsaved":s?"saved":"live",g={unsaved:(0,me.__)("Unsaved","spacepress-admin"),saved:(0,me.__)("Unpublished","spacepress-admin"),live:(0,me.__)("Live","spacepress-admin")}[m],h={unsaved:s?(0,me.sprintf)((0,me.__)("Changed since Version %d. Visitors see the live pages.","spacepress-admin"),s.number):(0,me.__)("Only you see these changes.","spacepress-admin"),saved:(0,me.sprintf)((0,me.__)("Version %d has been saved. Visitors see the live pages.","spacepress-admin"),u??0),live:u?(0,me.sprintf)((0,me.__)("Version %d is what visitors see.","spacepress-admin"),u):(0,me.__)("This is what visitors see.","spacepress-admin")}[m],{state:y,label:b,info:x}=e.shared||e.hold==="access"?Uue(e):{state:m,label:g,info:h},w=()=>window.open(t,"_blank","noopener");return(0,Ie.jsxs)(Hp,{label:(0,me.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Ie.jsx)(Lt.Dropdown,{popoverProps:{...RP,placement:"bottom-end"},renderToggle:({isOpen:_,onToggle:v})=>(0,Ie.jsxs)("button",{type:"button",className:"studio-text",onClick:v,"aria-haspopup":"true","aria-expanded":_,"aria-label":`${b}. ${x}`,children:[(0,Ie.jsx)("i",{className:"studio-status","data-state":y}),(0,Ie.jsx)("span",{children:n&&y==="saved"?LX(u??0):b}),(0,Ie.jsx)(Lt.Icon,{icon:er,size:16})]}),renderContent:({onClose:_})=>(0,Ie.jsx)(CP,{label:(0,me.__)("Page versions","spacepress-admin"),children:(0,Ie.jsxs)(Lt.MenuGroup,{label:x,children:[l.map(v=>(0,Ie.jsx)(Lt.MenuItem,{info:[v.number===a?(0,me.__)("Live","spacepress-admin"):v.state==="published"?(0,me.__)("Published earlier","spacepress-admin"):(0,me.__)("Not published","spacepress-admin"),v.author,VX(v.createdAt),e.shared&&Wue(v.pages)].filter(Boolean).join(", "),onClick:()=>{_(),i({to:"/reviews/"+v.id})},children:LX(v.number)},v.id)),f&&(0,Ie.jsx)(Lt.MenuItem,{onClick:()=>{_(),o()},children:(0,me.__)("Choose pages for a chat","spacepress-admin")}),n&&t&&(0,Ie.jsx)(Lt.MenuItem,{icon:Zi,iconPosition:"left",onClick:()=>{_(),w()},children:(0,me.__)("View live page","spacepress-admin")}),!l.length&&(0,Ie.jsx)("p",{className:"studio-hint",children:(0,me.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),r,t&&!n&&(0,Ie.jsx)(gt,{icon:n5,label:(0,me.__)("View live page","spacepress-admin"),onClick:w})]})}function Gue({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,Dg.useDispatch)(Og.store),{hasUndo:r,hasRedo:i}=(0,Dg.useSelect)(w=>({hasUndo:w(Og.store).hasUndo(),hasRedo:w(Og.store).hasRedo()}),[]),{unsaved:s,busy:a,draft:d,announced:l,save:u,review:f,dismiss:m}=e,g=!!e.hold,h=(0,Lg.useRef)(null),y=(0,Lg.useRef)(null);(0,Lg.useEffect)(()=>{l&&y.current?.focus({preventScroll:!0})},[l]);let b=a==="save"?(0,me.__)("Saving","spacepress-admin"):a==="publish"?(0,me.__)("Publishing","spacepress-admin"):s?(0,me.__)("Save Version","spacepress-admin"):d?(0,me.__)("Review & publish","spacepress-admin"):l?(0,me.__)("Live","spacepress-admin"):(0,me.__)("Save Version","spacepress-admin"),x=()=>t&&window.open(t,"_blank","noopener");return(0,Ie.jsxs)("div",{ref:h,className:"studio-save",children:[(0,Ie.jsxs)(Hp,{label:(0,me.__)("Changes","spacepress-admin"),children:[(0,Ie.jsx)(gt,{icon:y5,label:(0,me.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Ie.jsx)(gt,{icon:e5,label:(0,me.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Ie.jsx)("span",{className:"studio-rule"}),(0,Ie.jsxs)("div",{className:"studio-split","data-state":g&&!a?void 0:a||s||d?"on":l?"live":void 0,children:[(0,Ie.jsx)("button",{type:"button","aria-busy":!!a,disabled:!!a||g&&(s||!!d)||!s&&!d&&!l,onClick:w=>{w.detail<2&&(s?u():d?f():x())},children:b}),(0,Ie.jsx)(Lt.Dropdown,{popoverProps:{...RP,placement:"bottom-end"},renderToggle:({isOpen:w,onToggle:_})=>(0,Ie.jsx)("button",{type:"button","aria-label":(0,me.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":w,disabled:!!a,onClick:_,children:(0,Ie.jsx)(Lt.Icon,{icon:er,size:16})}),renderContent:({onClose:w})=>(0,Ie.jsxs)(CP,{label:(0,me.__)("More ways to save","spacepress-admin"),children:[(0,Ie.jsx)(Lt.MenuItem,{icon:Vr,iconPosition:"left",disabled:g||!s&&!d,onClick:()=>{w(),f()},children:s?(0,me.__)("Save and review to publish","spacepress-admin"):(0,me.__)("Review & publish","spacepress-admin")}),(0,Ie.jsx)(Lt.MenuItem,{icon:Zi,iconPosition:"left",disabled:!t,onClick:()=>{w(),x()},children:(0,me.__)("Open Live Space","spacepress-admin")})]})})]})]}),l&&(0,Ie.jsxs)(Lt.Popover,{anchor:h.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:m,focusOnMount:!1,children:[(0,Ie.jsxs)("div",{role:"status",children:[(0,Ie.jsx)("strong",{children:(0,me.sprintf)((0,me.__)("Version %d is live","spacepress-admin"),l.number)}),(0,Ie.jsx)("p",{children:l.hidden.length?(0,me.sprintf)((0,me.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),l.hidden.join(", ")):(0,me.__)("This is what visitors see.","spacepress-admin")})]}),(0,Ie.jsx)("button",{ref:y,type:"button",className:"studio-action",onClick:x,children:(0,me.__)("Open","spacepress-admin")})]})]})}function BX({data:e,setData:t,back:n,previewing:o,setPreviewing:r,phone:i,setPhone:s,outline:a,setOutline:d,all:l,setAll:u,many:f,narrow:m,versions:g,liveUrl:h,shareable:y,share:b,openTools:x,people:w,pages:_,follow:v,notes:S,chat:R}){let C=(0,Dg.useSelect)(M=>M(Og.store).getEntityRecord("root","__unstableBase",void 0),[]),{items:I,open:P,dialog:L}=PX(!o&&!e&&!l),k=(0,DX.decodeEntities)(C?.name??"")||(0,me.__)("Pages","spacepress-admin");return(0,Ie.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,me.__)("Space Canvas","spacepress-admin"),children:[(0,Ie.jsxs)(Hp,{label:(0,me.__)("Space","spacepress-admin"),className:"studio-space",children:[n,(0,Ie.jsx)(Lt.Dropdown,{popoverProps:RP,renderToggle:({isOpen:M,onToggle:N})=>(0,Ie.jsxs)("button",{type:"button",className:"studio-text",onClick:N,"aria-haspopup":"true","aria-expanded":M,"aria-label":k,children:[(0,Ie.jsx)("span",{children:k}),(0,Ie.jsx)(Lt.Icon,{icon:er,size:16})]}),renderContent:({onClose:M})=>{let N=O=>()=>{M(),O()};return(0,Ie.jsxs)(CP,{label:k,children:[(0,Ie.jsxs)(Lt.MenuGroup,{label:(0,me.__)("Space Canvas","spacepress-admin"),children:[f&&(0,Ie.jsx)(Lt.MenuItem,{icon:nm,iconPosition:"left",onClick:N(()=>u(!l)),children:l?(0,me.__)("Edit one page","spacepress-admin"):(0,me.__)("Show all pages","spacepress-admin")}),(0,Ie.jsx)(Lt.MenuItem,{icon:i5,iconPosition:"left",disabled:!y,onClick:N(b),children:(0,me.__)("Share for review","spacepress-admin")}),(0,Ie.jsx)(Lt.MenuItem,{icon:tr,iconPosition:"left",onClick:N(x),children:(0,me.__)("Editing tools","spacepress-admin")})]}),I.length>0&&(0,Ie.jsx)(Lt.MenuGroup,{label:(0,me.__)("Data","spacepress-admin"),children:I.map(O=>(0,Ie.jsx)(Lt.MenuItem,{onClick:N(()=>P(O)),children:O.label},O.id))}),(0,Ie.jsx)(AX,{close:M})]})}}),(0,Ie.jsx)(gt,{icon:dC,label:(0,me.__)("Pages and sections","spacepress-admin"),pressed:a,"data-studio-outline":!0,disabled:o||e,onClick:()=>d(!a)}),t&&(0,Ie.jsx)("button",{type:"button",className:"studio-text","data-studio-fields":!0,"aria-expanded":e,onClick:()=>t(!e),children:(0,me.__)("Fields","spacepress-admin")})]}),(0,Ie.jsxs)("div",{className:"studio-modes",children:[(0,Ie.jsx)(Hp,{label:(0,me.__)("Mode","spacepress-admin"),children:(0,Ie.jsx)(da,{label:(0,me.__)("Mode","spacepress-admin"),value:o?"preview":"edit",onChange:M=>{t?.(!1),r(M==="preview")},options:[{value:"edit",label:(0,me.__)("Edit","spacepress-admin"),content:(0,me.__)("Edit","spacepress-admin")},{value:"preview",label:(0,me.__)("Preview","spacepress-admin"),content:(0,me.__)("Preview","spacepress-admin")}]})}),(0,Ie.jsxs)(Hp,{label:(0,me.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Ie.jsx)(gt,{icon:Uq,label:(0,me.__)("Desktop","spacepress-admin"),pressed:!i,onClick:()=>s(!1)}),(0,Ie.jsx)(gt,{icon:HC,label:(0,me.__)("Phone","spacepress-admin"),pressed:i,onClick:()=>s(!0)})]})]}),(0,Ie.jsx)("span",{className:"studio-space-between"}),g.supported&&(0,Ie.jsxs)($ue,{versions:g,liveUrl:h,narrow:m,chat:R,children:[(0,Ie.jsx)(BK,{people:w,pages:_,following:v.following?.user??null,go:v.go,follow:v.follow}),!o&&!e&&(0,Ie.jsx)(nX,{notes:S})]}),L,(0,Ie.jsx)(Gue,{versions:g,homeUrl:C?.home})]})}var Lg,Lt,Og,Dg,DX,me,Ie,RP,LX,VX,HX=p(()=>{"use strict";Lg=c(H(),1),Lt=c(et(),1),Og=c(wt(),1),Dg=c(Te(),1),DX=c(uv(),1),me=c(Pe(),1);$e();IX();OX();Sr();mP();I1();us();Ie=c(E(),1),RP={placement:"bottom-start",offset:6,className:"studio-menu"};LX=e=>(0,me.sprintf)((0,me.__)("Version %d","spacepress-admin"),e);VX=e=>new Date(e).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})});function ru(e,t,n){let[o,...r]=t,i={...e},s=r.length?ru(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function FX(e){let n=Object.values((0,pr.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,pr.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,pr.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,pr.hasBlockSupport)(e,"typography.textAlign"),color:(0,pr.hasBlockSupport)(e,"color")&&(0,pr.hasBlockSupport)(e,"color.text",!0),background:(0,pr.hasBlockSupport)(e,"color")&&(0,pr.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,pr.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,pr.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:EP(e,"spacing.padding","top"),sides:EP(e,"spacing.padding","left"),gap:EP(e,"spacing.margin","bottom")}}function jX(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=PP.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function IP(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=a=>n.getActiveFormat({...o,start:r,end:i},a);return{active:s,toggle:(a,d)=>n.toHTMLString({value:!d&&s(a)?n.removeFormat(o,a,r,i):n.applyFormat(o,{type:a,...d&&{attributes:d}},r,i)})}}var pr,Vg,EP,TP,_a,PP,zX=p(()=>{"use strict";pr=c(yi(),1);Vg=(e,t)=>t.reduce((n,o)=>n?.[o],e),EP=(e,t,n)=>{let o=(0,pr.hasBlockSupport)(e,t)&&Vg(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};TP=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,_a={bold:"core/bold",italic:"core/italic",link:"core/link"},PP=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function Bg(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function WX(e){let t=e.ownerDocument.defaultView,n=new Map,o=(a,d)=>{a&&n.set(a,(n.get(a)??0)+d)};for(let a of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,que)){let d=a.getBoundingClientRect();if(!d.width||!d.height||!t||a.closest(Yue))continue;let l=t.getComputedStyle(a);o(Bg(l.backgroundColor),Math.sqrt(d.width*d.height)),Array.from(a.childNodes).some(u=>u.nodeType===Node.TEXT_NODE&&u.nodeValue?.trim())&&o(Bg(l.color),parseFloat(l.fontSize)*8)}for(let a of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let d of a.sheet?.cssRules??[])for(let[l]of d.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(l.startsWith("#")?l.toLowerCase():Bg(l),1)}catch{}let r=(a,d)=>[1,3,5].every(l=>Math.abs(parseInt(a.slice(l,l+2),16)-parseInt(d.slice(l,l+2),16))<10),i=[];for(let[a]of Array.from(n).sort((d,l)=>l[1]-d[1]))i.some(d=>r(d,a))||i.push(a);let s=i.slice(0,UX);return s.includes("#ffffff")||s.splice(UX-1,1,"#ffffff"),s}function NP({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,Nl.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,Nl.jsx)("button",{type:"button",className:"is-none","aria-label":(0,MP.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,Nl.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,Nl.jsx)(G1.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,Nl.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,MP.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:a}),renderContent:()=>(0,Nl.jsx)(G1.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var G1,MP,Nl,que,Yue,UX,$X=p(()=>{"use strict";G1=c(et(),1),MP=c(Pe(),1),Nl=c(E(),1),que=400,Yue='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',UX=5});function Al({label:e,children:t}){return(0,be.jsxs)("div",{className:"studio-row",children:[(0,be.jsx)("span",{"aria-hidden":"true",children:e}),(0,be.jsx)("div",{children:t})]})}function Hg({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,kn.useState)(null),a=Math.max(o,t),d=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,be.jsx)(Al,{label:e,children:(0,be.jsxs)("div",{className:"studio-length",children:[(0,be.jsx)("input",{type:"range","aria-label":e,min:n,max:a,value:t,style:{"--at":(t-n)/(a-n||1)},onChange:l=>r(Number(l.target.value))}),(0,be.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,Be.__)("pixels","spacepress-admin"),value:i??String(t),onChange:l=>s(l.target.value),onBlur:d,onKeyDown:l=>{l.key==="Enter"&&d()}})]})})}function Kue({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,Zc.useSelect)(g=>{let h=g(ki.store).getSelectionStart(),y=g(ki.store).getSelectionEnd();return h.clientId===e&&y.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&y.offset!==void 0?{start:Math.min(h.offset,y.offset),end:Math.max(h.offset,y.offset)}:null},[e,r]),[s,a]=(0,kn.useState)(null),d=String(n[r]??""),l=IP(d,i);if(!l||!qX(t,r))return null;let u=t==="core/button",f=u?String(n.url??""):l.active(_a.link)?.attributes?.url??"",m=g=>{if(u)return o({url:g});let h=IP(d,s);g?o({[r]:h.toggle(_a.link,{url:g})}):h.active(_a.link)&&o({[r]:h.toggle(_a.link)})};return(0,be.jsx)(Al,{label:(0,Be.__)("Words","spacepress-admin"),children:(0,be.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:g=>g.preventDefault(),children:[(0,be.jsx)("button",{type:"button","aria-label":(0,Be.__)("Bold","spacepress-admin"),"aria-pressed":!!l.active(_a.bold),onClick:()=>o({[r]:l.toggle(_a.bold)}),children:(0,be.jsx)(ks.Icon,{icon:gC,size:18})}),(0,be.jsx)("button",{type:"button","aria-label":(0,Be.__)("Italic","spacepress-admin"),"aria-pressed":!!l.active(_a.italic),onClick:()=>o({[r]:l.toggle(_a.italic)}),children:(0,be.jsx)(ks.Icon,{icon:hC,size:18})}),(0,be.jsx)(ks.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:g=>{g&&a(i)},renderToggle:({isOpen:g,onToggle:h})=>(0,be.jsx)("button",{type:"button","aria-label":(0,Be.__)("Link","spacepress-admin"),"aria-pressed":!!f,"aria-expanded":g,onClick:h,children:(0,be.jsx)(ks.Icon,{icon:Kf,size:17})}),renderContent:({onClose:g})=>(0,be.jsx)(ki.LinkControl,{value:f?{url:f}:void 0,settings:[],forceIsEditingLink:!f,onChange:h=>{m(h?.url??void 0),g()},onRemove:()=>{m(void 0),g()}})})]})})}function Xue({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=qX(e,o)&&jX(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,be.jsx)(Al,{label:(0,Be.__)("Icon","spacepress-admin"),children:(0,be.jsxs)("div",{className:"studio-pair is-small",children:[(0,be.jsx)(ks.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,be.jsx)("button",{type:"button",className:"studio-action","aria-label":r.current?(0,Be.__)("Change icon","spacepress-admin"):(0,Be.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:a,children:r.current??(0,Be.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,be.jsx)("div",{className:"studio-symbols",children:PP.map(a=>(0,be.jsx)("button",{type:"button",className:"studio-action","aria-pressed":r.current===a,onClick:()=>{i(a),s()},children:a},a))})}),r.current&&(0,be.jsx)("button",{type:"button",className:"studio-action","aria-label":(0,Be.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,Be.__)("Remove","spacepress-admin")})]})})}function Zue({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,Zc.useDispatch)(ki.store),a=k=>void s(e,k),d=(0,kn.useMemo)(()=>FX(t),[t]),[l,u]=(0,kn.useState)([]);(0,kn.useEffect)(()=>u(WX(o)),[o,e]);let[f,m]=(0,kn.useState)({}),{style:g}=n;(0,kn.useEffect)(()=>{let k=()=>{let N=o.querySelector(`[data-block="${e}"]`),O=o.ownerDocument.defaultView;if(!N||!O)return;let T=O.getComputedStyle(TP(N,t)),A=O.getComputedStyle(t==="core/image"||t==="core/button"?N:TP(N,t));m({size:T.fontSize,weight:T.fontWeight,align:T.textAlign,color:T.color,background:T.backgroundColor,corners:T.borderTopLeftRadius,vertical:T.paddingTop,sides:T.paddingLeft,gap:A.marginBottom})};k();let M=setTimeout(k,120);return()=>clearTimeout(M)},[o,e,t,n,r]);let h=(...k)=>a({style:k.reduce((M,[N,O])=>ru(M,N,O),g)}),y=k=>Math.max(0,Math.round(parseFloat(k??"")||0)),b=(...k)=>M=>h(...k.map(N=>[N,M+"px"])),x=(k,M)=>{let N=Vg(g,k);return typeof N=="string"&&/^#[\da-f]{6}$/i.test(N)?N.toLowerCase():Bg(M??"")},w=(k,M,N)=>a({[M]:void 0,style:ru(g,["color",k],N)}),_=Number(f.weight)<450?"400":Number(f.weight)<600?"500":"700",v=f.align==="center"?"center":f.align==="right"||f.align==="end"?"right":"left",S=Vg(g,["background","backgroundImage"]),R=!!g||!!n.textColor||!!n.backgroundColor||!!n.fontSize,C=d.align&&(0,be.jsx)(Al,{label:(0,Be.__)("Align","spacepress-admin"),children:(0,be.jsx)(da,{label:(0,Be.__)("Align","spacepress-admin"),value:v,onChange:k=>h([["typography","textAlign"],k]),options:[{value:"left",label:(0,Be.__)("Left","spacepress-admin"),content:(0,be.jsx)(ks.Icon,{icon:SR,size:18})},{value:"center",label:(0,Be.__)("Center","spacepress-admin"),content:(0,be.jsx)(ks.Icon,{icon:wR,size:18})},{value:"right",label:(0,Be.__)("Right","spacepress-admin"),content:(0,be.jsx)(ks.Icon,{icon:kR,size:18})}]})}),I=d.color&&(0,be.jsx)(Al,{label:(0,Be.__)("Color","spacepress-admin"),children:(0,be.jsx)(NP,{label:(0,Be.__)("Color","spacepress-admin"),value:x(["color","text"],f.color),colors:l,onChange:k=>w("text","textColor",k)})}),{text:P}=d,L=d.align||d.color||d.background||d.picture||d.corners||d.vertical||d.sides;return(0,be.jsxs)(be.Fragment,{children:[P&&(0,be.jsxs)("div",{className:"studio-group",children:[d.size&&(0,be.jsx)(Hg,{label:(0,Be.__)("Size","spacepress-admin"),min:10,max:120,value:y(f.size),onChange:k=>a({fontSize:void 0,style:ru(g,["typography","fontSize"],k+"px")})}),d.weight&&(0,be.jsx)(Al,{label:(0,Be.__)("Weight","spacepress-admin"),children:(0,be.jsx)(da,{label:(0,Be.__)("Weight","spacepress-admin"),value:_,onChange:k=>h([["typography","fontWeight"],k]),options:[{value:"400",label:(0,Be.__)("Regular","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,Be.__)("Medium","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,Be.__)("Bold weight","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),C,(0,be.jsx)(Kue,{clientId:e,name:t,attributes:n,update:a}),I,(0,be.jsx)(Xue,{name:t,attributes:n,update:a})]}),L&&(0,be.jsxs)("div",{className:"studio-group",children:[d.background&&(0,be.jsx)(Al,{label:(0,Be.__)("Background","spacepress-admin"),children:(0,be.jsx)(NP,{none:!0,label:(0,Be.__)("Background","spacepress-admin"),value:x(["color","background"],f.background),colors:l,onChange:k=>w("background","backgroundColor",k)})}),d.picture&&(0,be.jsx)(Al,{label:(0,Be.__)("Picture","spacepress-admin"),children:(0,be.jsxs)("div",{className:"studio-pair is-small",children:[(0,be.jsx)("button",{type:"button",className:"studio-action",onClick:i,children:S?.url?(0,Be.__)("Replace","spacepress-admin"):(0,Be.__)("Add","spacepress-admin")}),S?.url&&(0,be.jsx)("button",{type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,Be.__)("Remove","spacepress-admin")})]})}),!P&&I,!P&&C,d.corners&&(0,be.jsx)(Hg,{label:(0,Be.__)("Corners","spacepress-admin"),max:60,value:y(f.corners),onChange:b(["border","radius"])}),d.vertical&&(0,be.jsx)(Hg,{label:(0,Be.__)("Top, bottom","spacepress-admin"),max:160,value:y(f.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),d.sides&&(0,be.jsx)(Hg,{label:(0,Be.__)("Sides","spacepress-admin"),max:160,value:y(f.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),d.gap&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)(Hg,{label:(0,Be.__)("Gap below","spacepress-admin"),max:200,value:y(f.gap),onChange:b(["spacing","margin","bottom"])})}),R&&(P||L||d.gap)&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)("button",{type:"button",className:"studio-reset",onClick:()=>a({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,Be.__)("Reset Style","spacepress-admin")})})]})}function YX({body:e,index:t,height:n,locked:o,field:r,narrow:i,closeFields:s}){let{selectBlock:a,clearSelectedBlock:d,moveBlocksUp:l,moveBlocksDown:u,duplicateBlocks:f,removeBlock:m,updateBlockAttributes:g}=(0,Zc.useDispatch)(ki.store),h=(0,Zc.useSelect)(A=>{let F=A(ki.store),D=F.getSelectedBlockClientId(),B=D&&F.getBlock(D);if(!B)return null;let V=F.getBlockRootClientId(D),$=F.getBlockOrder(V??""),U=$.indexOf(D),q=F.getBlockEditingMode(D)==="default";return{clientId:D,block:B,free:q,up:q&&U>0&&F.canMoveBlock(D),down:q&&U<$.length-1&&F.canMoveBlock(D),remove:q&&F.canRemoveBlock(D),duplicate:q&&(0,q1.hasBlockSupport)(B.name,"multiple",!0)&&F.canInsertBlockType(B.name,V??void 0)}},[]),y=h?.clientId,b=(0,Zc.useSelect)(A=>{let F=A(ki.store);return y?F.getBlockParents(y).map(D=>D+"|"+F.getBlockName(D)).join(" "):""},[y]),[x,w]=(0,kn.useState)(!1),[_,v]=(0,kn.useState)(!i),{data:S,setWhole:R}=ln(),C=(0,kn.useRef)(null);if((0,kn.useEffect)(()=>{S&&C.current?.focus({preventScroll:!0})},[S]),(0,kn.useEffect)(()=>{let A=C.current;if(!A||!S||x)return;let F=D=>{D.key!=="Escape"||D.defaultPrevented||D.isComposing||D.target instanceof HTMLInputElement&&D.target.type==="search"&&D.target.value||(D.stopPropagation(),s())};return A.addEventListener("keydown",F),()=>A.removeEventListener("keydown",F)},[S,x,s]),(0,kn.useEffect)(()=>()=>R(null),[y,R]),(0,kn.useEffect)(()=>w(!1),[y]),(0,kn.useEffect)(()=>{r&&v(!0)},[r]),!h)return null;let{block:I}=h,{name:P}=I,L=I.attributes,k=b.split(" ").filter(Boolean).map(A=>A.split("|")),M=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,P),N=({id:A,url:F,alt:D})=>{g(I.clientId,P==="core/image"?{id:A,url:F,alt:Wv(I.clientId,{url:L.url,alt:Xr(L.alt)},{url:F,alt:D})}:{style:ru(L.style,["background","backgroundImage"],{id:A,url:F,source:"file"})})},O=A=>void g(I.clientId,{alt:A}),T=P==="core/image"?L.url:Vg(L.style,["background","backgroundImage"])?.url;return(0,be.jsx)("aside",{ref:C,className:"studio-panel studio-inspector","data-field":!!r||void 0,"data-open":S||_||void 0,"aria-label":S?(0,Be.__)("Page fields","spacepress-admin"):(0,Be.__)("Selected block","spacepress-admin"),tabIndex:S?-1:void 0,children:x?(0,be.jsx)($v,{value:T,of:P==="core/image"?{at:I.clientId,alt:Xr(L.alt),describe:O}:void 0,choose:N,back:()=>w(!1)}):(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("div",{className:"studio-trail",children:[(0,be.jsx)("nav",{"aria-label":(0,Be.__)("Where the block is","spacepress-admin"),children:(0,be.jsx)("ol",{children:[...S?[]:[(0,be.jsx)("button",{type:"button",onClick:()=>void d(),children:(0,Be.__)("Content","spacepress-admin")},"page")],...(S?[]:k).map(([A,F])=>(0,be.jsx)("button",{type:"button",onClick:()=>void a(A,null),children:bs(F,A===k[0][0])},A)),...r?[(0,be.jsx)("button",{type:"button",onClick:()=>R("all"),children:bs(P,!k.length)},"block"),...r.section?[(0,be.jsx)("button",{type:"button",title:r.section,onClick:()=>R("section"),children:r.section},"section")]:[],r.label]:[bs(P,!k.length)]].slice(-3).map((A,F,D)=>(0,be.jsx)("li",{"aria-current":F===D.length-1?"true":void 0,children:A},F))})}),(S||r)&&(0,be.jsx)("button",{type:"button",className:"studio-text studio-done",onClick:S?s:()=>void d(),children:(0,Be.__)("Done","spacepress-admin")}),i&&!S&&!r&&(0,be.jsx)(gt,{icon:er,className:"studio-sheet-toggle",label:_?(0,Be.__)("Hide settings","spacepress-admin"):(0,Be.__)("Show settings","spacepress-admin"),"aria-expanded":_,onClick:()=>v(!_)})]}),!S&&!r&&!o&&(i||h.up||h.down||h.remove||h.duplicate)&&(0,be.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[i&&(0,be.jsx)(E1,{body:e,index:t,docked:!0}),(0,be.jsx)(gt,{icon:Vr,label:(0,Be.__)("Move up","spacepress-admin"),disabled:!h.up,onClick:()=>void l([I.clientId],GX(k))}),(0,be.jsx)(gt,{icon:Ki,label:(0,Be.__)("Move down","spacepress-admin"),disabled:!h.down,onClick:()=>void u([I.clientId],GX(k))}),(0,be.jsx)(gt,{icon:qs,label:(0,Be.__)("Duplicate","spacepress-admin"),disabled:!h.duplicate,onClick:()=>void f([I.clientId])}),(0,be.jsx)(gt,{icon:yc,label:(0,Be.__)("Remove","spacepress-admin"),disabled:!h.remove,onClick:()=>void m(I.clientId)})]}),(0,be.jsxs)("div",{className:"studio-settings",children:[P==="core/image"&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)(rg,{at:I.clientId,url:L.url,alt:L.alt,replace:()=>w(!0),remove:()=>void g(I.clientId,{id:void 0,url:void 0,alt:""}),describe:O})}),M&&(0,be.jsx)("div",{className:"studio-group studio-fields",children:(0,be.jsx)(ki.InspectorControls.Slot,{})}),!S&&h.free&&!o&&!r&&(0,be.jsx)(Zue,{clientId:I.clientId,name:P,attributes:L,body:e,height:n,choosePicture:()=>w(!0)},I.clientId)]})]})})}var kn,ki,q1,ks,Zc,Be,be,qX,GX,KX=p(()=>{"use strict";kn=c(H(),1),ki=c(tn(),1),q1=c(yi(),1),ks=c(et(),1),Zc=c(Te(),1),Be=c(Pe(),1);$e();zX();aP();$X();Gr();wg();NT();us();be=c(E(),1);qX=(e,t)=>(0,q1.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";GX=e=>e.at(-1)?.[0]??""});function ZX({versions:e}){let t=(0,su.useSelect)(l=>l(iu.store).getNotices(),[]).filter(({type:l})=>l!=="snackbar").filter(({id:l},u,f)=>l!=="wpEditorAutosaveRestore"||!f.some(m=>m.id==="studio-recovery")),{removeNotice:n}=(0,su.useDispatch)(iu.store),o=(0,su.useRegistry)();(0,XX.useLayoutEffect)(()=>{let l=()=>{for(let{id:u}of o.select(iu.store).getNotices())u.startsWith("collab-")&&o.dispatch(iu.store).removeNotice(u)};return l(),o.subscribe(l,iu.store)},[o]);let{conflict:r,hold:i,settleConflict:s,unsaved:a}=e,d=i==="access"||i==="reconnecting"&&a;return!t.length&&!r&&!d?null:(0,vo.jsxs)("div",{className:"studio-notices",children:[d&&(0,vo.jsx)("div",{role:"status","data-status":"warning",children:(0,vo.jsx)("p",{children:i==="access"?(0,Rs.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"):(0,Rs.__)("Reconnecting. Your changes are still here.","spacepress-admin")})}),r&&(0,vo.jsxs)("div",{role:"alert","data-status":"warning",children:[(0,vo.jsx)("p",{children:(0,Rs.sprintf)((0,Rs.__)("%1$s saved Version %2$d, which changes %3$s. You have changed it too.","spacepress-admin"),r.version.author,r.version.number,r.pages)}),(0,vo.jsx)("a",{className:"studio-action",href:Ac().mountPath+"/reviews/"+r.version.id,target:"_blank",rel:"noreferrer",children:(0,Rs.__)("Compare","spacepress-admin")}),(0,vo.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("ours"),children:(0,Rs.__)("Keep mine","spacepress-admin")}),(0,vo.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("theirs"),children:(0,Rs.__)("Use theirs","spacepress-admin")})]}),t.map(({id:l,status:u,content:f,actions:m,isDismissible:g})=>(0,vo.jsxs)("div",{role:u==="error"?"alert":"status","data-status":u,children:[(0,vo.jsx)("p",{children:f}),m?.map(({label:h,url:y,onClick:b})=>y?(0,vo.jsx)("a",{className:"studio-action",href:y,children:h},h):(0,vo.jsx)("button",{type:"button",className:"studio-action",onClick:b,children:h},h)),g!==!1&&(0,vo.jsx)(gt,{icon:$s,label:(0,Rs.__)("Dismiss","spacepress-admin"),onClick:()=>void n(l)})]},l))]})}var XX,su,Rs,iu,vo,JX=p(()=>{"use strict";XX=c(H(),1),su=c(Te(),1),Rs=c(Pe(),1);$e();iu=c(bo(),1);Ep();us();vo=c(E(),1)});function Jue(e,t){let n=(0,jg.useSelect)(o=>o(Y1.store).getBlocks(),[]);return(0,Fg.useMemo)(()=>{if(!e)return[];let o=(s,a)=>{let d=e.querySelector(`[data-sp-layout] ${s}`);return d?[{key:s,name:a,at:()=>QX(d)}]:[]},r=s=>e.querySelector(`[data-block="${s}"]`),i=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > :is(.sp-inline-block, .sp-react-island-block):only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Ol.__)("Header","spacepress-admin")),...(i&&n.length===1&&!n[0].innerBlocks.length?_K(e.querySelector(".sp-inline-preview, .sp-react-island-canvas")):n.flatMap(s=>QT(s,r))).map(s=>({...s,at:()=>QX(s.element??(s.clientId?r(s.clientId):null))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Ol.__)("Footer","spacepress-admin"))]},[e,n,t])}function tZ({people:e,switcher:t,homePath:n,body:o,height:r,open:i,reveal:s,close:a,region:d}){let{pages:l,key:u,unsaved:f,opening:m,more:g,loading:h,loadMore:y}=t,{selectBlock:b,clearSelectedBlock:x}=(0,jg.useDispatch)(Y1.store),w=(0,jg.useSelect)(O=>{let T=O(Y1.store),A=T.getSelectedBlockClientId();return A?[A,...T.getBlockParents(A)].join(" "):""},[]).split(" "),[_,v]=(0,Fg.useState)(""),S=Jue(o,r),{setWhole:R}=ln(),[C,I]=(0,Fg.useState)(""),P=C.trim().toLocaleLowerCase(),L=O=>O.toLocaleLowerCase().includes(P),k=O=>L(O.title)||L(O.path??""),M=S.filter(O=>L(O.name)),N=l.map((O,T)=>({page:O,index:T})).filter(({page:O})=>k(O)||O.key===u&&M.length>0);return(0,Ln.jsxs)("nav",{ref:d,className:"studio-panel studio-outline",onKeyDown:O=>{O.key==="Escape"&&(O.stopPropagation(),a())},"aria-label":(0,Ol.__)("Pages and sections","spacepress-admin"),children:[(l.length+S.length>6||C||g)&&(0,Ln.jsx)("div",{className:"studio-find",children:(0,Ln.jsx)("input",{type:"search","aria-label":(0,Ol.__)("Find pages and sections","spacepress-admin"),placeholder:(0,Ol.__)("Find a page or section","spacepress-admin"),value:C,onChange:O=>I(O.target.value)})}),!N.length&&!h&&P&&(0,Ln.jsx)("p",{role:"status",children:(0,Ol.__)("No matches in these pages.","spacepress-admin")}),(0,Ln.jsx)("ul",{children:N.map(({page:O,index:T})=>(0,Ln.jsxs)("li",{children:[(0,Ln.jsxs)("button",{type:"button","aria-current":O.key===u?"page":void 0,"aria-busy":m===O.key,onClick:()=>i(O,T),children:[(0,Ln.jsx)(eZ.Icon,{icon:O.path!==null&&O.path===n?Ji:rl,size:16}),(0,Ln.jsxs)("span",{children:[O.title,O.path&&O.path!=="/"&&(0,Ln.jsx)("small",{"aria-hidden":"true",children:O.path})]}),(0,Ln.jsx)(P1,{people:e,page:O.key}),f.has(O.key)&&(0,Ln.jsx)(M1,{})]}),O.key===u&&S.length>0&&(0,Ln.jsx)("ul",{children:(k(O)?S:M).map(A=>(0,Ln.jsx)("li",{children:(0,Ln.jsx)("button",{type:"button","aria-current":(A.clientId?w.includes(A.clientId):A.key===_)?"true":void 0,onClick:()=>{R("all"),v(A.key),A.clientId?b(A.clientId,null):x(),s(A.at())},children:A.name})},A.key))})]},O.path??O.key))}),g&&(0,Ln.jsx)("button",{type:"button",className:"studio-action",disabled:h,onClick:y,children:(0,Ol.__)("Show more pages","spacepress-admin")})]})}var Fg,eZ,Y1,jg,Ol,Ln,QX,nZ=p(()=>{"use strict";Fg=c(H(),1),eZ=c(et(),1),Y1=c(tn(),1),jg=c(Te(),1),Ol=c(Pe(),1);$e();I1();Gr();wg();A1();Ln=c(E(),1),QX=e=>e?.getBoundingClientRect().top??0});function oZ(e){let t=e.defaultView?.scrollY??0,n=new Map;return Array.from(e.querySelectorAll("h1, h2, h3, h4")).flatMap(o=>{let r=o.getBoundingClientRect(),i=(o.textContent??"").replace(/\s+/g," ").trim();if(!r.height||!i)return[];let s=n.get(i)??0;return n.set(i,s+1),[{heading:i,nth:s,top:r.top+t}]})}function Jc(e,t){let n=oZ(e),o=n.findLastIndex(({top:s})=>s<=t+1),r=o<0?0:n[o].top,i=n[o+1]?.top??AP(e);return{heading:n[o]?.heading??"",nth:n[o]?.nth??0,share:i>r?(t-r)/(i-r):0,y:t}}function au(e,t){let n=oZ(e),o=t.heading?n.findIndex(({heading:i,nth:s})=>i===t.heading&&s===t.nth):-1;if(t.heading&&o<0)return Math.min(t.y,AP(e));let r=o<0?0:n[o].top;return r+t.share*((n[o+1]?.top??AP(e))-r)}var AP,K1=p(()=>{"use strict";AP=e=>e.documentElement.scrollHeight});function rZ({switcher:e,start:t,from:n,phone:o,copyOf:r,exit:i,shown:s}){let[a,d]=(0,Vo.useState)(t),[l,u]=(0,Vo.useState)(""),f=(0,Vo.useRef)(i);f.current=i;let m=(0,Vo.useRef)(null),g=(0,Vo.useRef)(n);(0,Vo.useEffect)(()=>{s.current=()=>{let _=m.current?.querySelector("iframe")?.contentDocument;return{page:a,place:_?.defaultView&&_.readyState==="complete"?Jc(_,_.defaultView.scrollY):null}}},[s,a]),(0,Vo.useEffect)(()=>m.current?.focus({preventScroll:!0}),[]);async function h(_,v){let S=_.getAttribute("href"),R=new URL(v.link,window.location.origin);if(!S||!URL.canParse(S,R))return;let C=new URL(S,R),I=C.origin===window.location.origin?await e.find(C.pathname):void 0;I?(u(""),g.current=null,d(I)):u((0,zg.sprintf)((0,zg.__)("Links to %s open only on the live site.","spacepress-admin"),C.origin===window.location.origin?C.pathname:C.host||C.href))}function y(_){_.key==="Escape"&&!_.defaultPrevented&&f.current()}(0,Vo.useEffect)(()=>(document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)),[]);let b=(0,Vo.useRef)(a);b.current=a;let x=(0,Vo.useRef)(new WeakSet);function w(_){!_||x.current.has(_)||(x.current.add(_),_.addEventListener("click",v=>{let S=v.target.closest("a[href], area[href]");!S||S.getAttribute("href")?.startsWith("#")||(v.preventDefault(),h(S,b.current))},!0),_.addEventListener("auxclick",v=>v.preventDefault(),!0),_.addEventListener("keydown",y))}return(0,Vo.useEffect)(()=>{let _=requestAnimationFrame(function v(){let S=m.current?.querySelector("iframe")?.contentDocument;w(S),(!S||S.URL==="about:blank"||S.readyState!=="complete")&&(_=requestAnimationFrame(v))});return()=>cancelAnimationFrame(_)},[a]),(0,Ug.jsxs)("section",{ref:m,tabIndex:-1,className:"studio-preview","data-phone":o||void 0,"aria-label":(0,zg.__)("Preview","spacepress-admin"),children:[(0,Ug.jsx)(N1,{page:a,copy:r(a),onLoad:({contentDocument:_})=>{w(_),_&&g.current&&_.defaultView?.scrollTo(0,au(_,g.current))}},a.key),(0,Ug.jsx)("p",{role:"status",hidden:!l,children:l})]})}var Vo,zg,Ug,iZ=p(()=>{"use strict";Vo=c(H(),1),zg=c(Pe(),1);A1();K1();Ug=c(E(),1)});import{ReviewItems as Que,useReview as efe}from"@spacepress-admin/admin-toolkit";function sZ({id:e,versions:t,close:n,look:o}){let{review:r,error:i,busy:s,unconfirmed:a,blocked:d,read:l,act:u}=efe(String(e)),f=r&&!a?r:null,m=f?.state==="ready",g=t.shared&&t.draft&&t.draft.id!==e&&t.versions.find(b=>b.id===t.draft.id),h=f?.items.filter(b=>b.notes)??[],y=r?(0,jt.sprintf)((0,jt.__)("Publish %s?","spacepress-admin"),r.title):(0,jt.__)("Review & publish","spacepress-admin");return(0,Rn.jsxs)(ur.Modal,{title:y,className:"studio-publish",onRequestClose:()=>{t.busy||n()},isDismissible:!t.busy,children:[i&&(0,Rn.jsx)(ur.Notice,{status:"error",isDismissible:!1,actions:r||s?[]:[{label:(0,jt.__)("Try again","spacepress-admin"),onClick:()=>void l()}],children:i}),a&&!s&&(0,Rn.jsx)(ur.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,jt.__)("Check again","spacepress-admin"),onClick:()=>void l()}],children:(0,jt.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),f?.outdated&&(0,Rn.jsx)(ur.Notice,{status:"warning",isDismissible:!1,children:(0,jt.__)("The code of this Space changed since this version was saved. Close this and save a new version.","spacepress-admin")}),f&&!m&&(0,Rn.jsx)("p",{children:f.state==="published"?(0,jt.__)("This version is already published.","spacepress-admin"):(0,jt.__)("This version was closed without publishing.","spacepress-admin")}),!r&&s&&(0,Rn.jsx)(ur.Spinner,{}),r&&(m||a)&&(0,Rn.jsxs)(Rn.Fragment,{children:[(0,Rn.jsx)("p",{className:"studio-publish__lead",children:(0,jt.__)("Visitors still see the live pages. All of this goes live together.","spacepress-admin")}),t.shared&&r.author&&(0,Rn.jsx)("p",{className:"studio-publish__lead",children:(0,jt.sprintf)((0,jt.__)("Saved by %1$s, %2$s.","spacepress-admin"),r.author,new Date(r.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}))}),t.shared&&(g||t.unsaved)&&m&&(0,Rn.jsx)(ur.Notice,{status:"info",isDismissible:!1,actions:t.hold?[]:[{label:(0,jt.__)("Review the newer changes","spacepress-admin"),onClick:()=>void t.review()}],children:g?(0,jt.sprintf)((0,jt.__)("%1$s saved Version %2$d since. It is not part of this one.","spacepress-admin"),g.author,g.number):(0,jt.__)("These pages were edited since. The later changes are not part of this version.","spacepress-admin")}),h.length>0&&m&&(0,Rn.jsxs)(ur.Notice,{status:"warning",isDismissible:!1,children:[h.map(({title:b,notes:x=0})=>(0,jt.sprintf)((0,jt._n)("%1$s has %2$d open note.","%1$s has %2$d open notes.",x,"spacepress-admin"),b,x)).join(" ")," ",(0,jt.__)("Visitors never see notes.","spacepress-admin")]}),(0,Rn.jsx)(Que,{items:r.items,busy:s,open:b=>{n(),o(b)}})]}),(0,Rn.jsxs)("footer",{children:[(0,Rn.jsx)(ur.Button,{variant:"tertiary",disabled:!!t.busy,onClick:n,children:(0,jt.__)("Keep editing","spacepress-admin")}),m&&(0,Rn.jsx)(ur.Button,{variant:"primary",accessibleWhenDisabled:!0,isBusy:t.busy==="publish",disabled:s||d||!!t.hold,onClick:()=>void u("publish",async()=>{await t.publish(e),n()}),children:t.busy==="publish"?(0,jt.__)("Publishing","spacepress-admin"):(0,jt.__)("Publish","spacepress-admin")})]})]})}var ur,jt,Rn,aZ=p(()=>{"use strict";ur=c(et(),1),jt=c(Pe(),1),Rn=c(E(),1)});function rfe(e){try{let t=JSON.parse(window.sessionStorage.getItem(e)??"null");return t&&Array.isArray(t.records)&&t.records.length?t:null}catch{return null}}function lZ(e,t){try{t?.records.length?window.sessionStorage.setItem(e,JSON.stringify(t)):window.sessionStorage.removeItem(e)}catch{}}async function ife(e,{name:t,id:n,data:o}){for(let r=performance.now()+5e3;;){let i=e.select(Ri.store).getEditedEntityRecord("postType",t,n);if(i&&uZ({...i,content:Yc(e,t,n,i.content,!0)},o))return!0;if(performance.now()>r)return!1;await new Promise(s=>setTimeout(s,250))}}async function cZ(e,{records:t,build:n},o){let r=e.resolveSelect(Ri.store),i=[],s=[];for(let a of t){let d=a.name==="sp_tsx_text",l=await r.getEntityRecord("postType",d?"sp_tsx_page":a.name,d?a.page:a.id).catch(()=>{}),u=d?l?.tsxShared?.find(({id:m})=>Number(m)===a.id):l;if(u&&uZ(u,a.data))continue;if(Cn(a.name)){await ife(e,a)||s.push(a);continue}(!!u&&a.build===void 0&&n===o.build&&a.version===o.versionOf(BP(a))&&a.base===(d?u._rev:u.sp_base)&&!e.select(Ri.store).hasEditsForEntityRecord("postType",a.name,a.id)?i:s).push(a)}return{fresh:i,old:s}}function sfe(e){let t=n=>typeof n=="string"?[n]:Array.isArray(n)?n.flatMap(t):n&&typeof n=="object"?Object.values(n).flatMap(t):[];return e.map(({title:n,name:o,data:r})=>[n,...Object.entries(r).flatMap(([i,s])=>i==="_rev"?[]:i!=="content"||o==="sp_tsx_text"?t(s):(0,HP.parse)(String(s)).flatMap(function a(d){return[...Object.entries(d.attributes).flatMap(([u,f])=>u.startsWith("_")||/^(style|className|url|id)$/.test(u)?[]:t(typeof f=="object"&&f&&"toHTMLString"in f?String(f):f)),...d.innerBlocks.flatMap(a)]}))].map(i=>i.replace(/<[^>]*>/g,"").trim()).filter(Boolean).join(`
`)).join(`

`)}function fZ({ready:e,build:t,draft:n,collect:o}){let r=(0,lu.useRegistry)(),{createWarningNotice:i,createSuccessNotice:s,createErrorNotice:a,removeNotice:d}=(0,lu.useDispatch)(pZ.store),l=(0,lu.useSelect)(h=>{let y=h(Ri.store).getCurrentUser()?.id,b=h(Ri.store).getEntityRecord("root","__unstableBase",void 0)?.home;return y&&b?[ofe,y,new URL(b).pathname].join("-"):null},[]),u=(0,Ll.useRef)({build:t,draft:n,collect:o});u.current={build:t,draft:n,collect:o};let f=(0,Ll.useCallback)(h=>{let{draft:y}=u.current;return y?.items.some(b=>zn(m1[b.rest],b.id)===h)?y.id:null},[]),m=(0,Ll.useCallback)(()=>{if(!l)return;if(DP)return lZ(l,null);let h=r.select(Ri.store),y=u.current.collect().flatMap(({name:_,id:v,data:S})=>{if(!Number(v))return[];let R=zn(_,v),C=_==="sp_tsx_text"?window.spComponentText?.origin?.(Number(v)):void 0,I=h.getEditedEntityRecord("postType",_,v);return[{name:_,id:Number(v),title:String(VP(I&&I.title)||(0,Bo.__)("(no title)","spacepress-admin")),version:f(R),data:S,base:(_==="sp_tsx_text"?C?.rev:mi.get(R)?.base)??null,...C?.page!==void 0&&{page:Number(C.page)}}]}),b=new Set(y.map(BP)),x=Wg.get(l),w=(x?.records??[]).filter(_=>!b.has(BP(_))).map(_=>x.build===u.current.build?_:{..._,build:x.build});lZ(l,{at:y.length||!x?Date.now():x.at,build:u.current.build,records:[...y,...w]})},[l,r,f]),g=(0,Ll.useCallback)(async h=>{if(!l)return;let y=R=>R.length?Wg.set(l,{...h,records:R}):Wg.delete(l),{fresh:b,old:x}=await cZ(r,h,{build:u.current.build,versionOf:f});if(!b.length&&!x.length){y([]),d(OP),m();return}y([...b,...x]);let w=R=>{y(R),d(OP),d(tfe),m(),R.length&&g({...h,records:R})},_=new Date(h.at).toLocaleTimeString(void 0,{timeStyle:"short"}),v=async()=>{let R=await cZ(r,h,{build:u.current.build,versionOf:f}),{editEntityRecord:C}=r.dispatch(Ri.store),I=[...R.old],P=!0;for(let k of R.fresh){let M=P?{}:{isCached:!0};if(k.name==="sp_tsx_text"){if(!await window.spComponentText?.restore?.(k.id,k.page,k.base,k.data,M)){I.push(k);continue}}else{let N=r.select(Ri.store).getRawEntityRecord("postType",k.name,k.id),{content:O,...T}=k.data,A=typeof O=="string"?qc(O,N?._rev):void 0;await C("postType",k.name,k.id,{...T,...A!==void 0&&{content:A,blocks:(0,HP.parse)(A)}},M)}P=!1}w(I);let L=R.fresh.filter(k=>!I.includes(k));L.length&&s((0,Bo.sprintf)((0,Bo.__)("Your changes to %s are back. They are not saved yet.","spacepress-admin"),LP(L)),{type:"snackbar",id:"studio-recovered"})},S=()=>navigator.clipboard.writeText(sfe(x)).then(()=>void s((0,Bo.__)("Copied the text.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}),()=>void a((0,Bo.__)("The text could not be copied. Allow this page to use the clipboard and try again.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}));i([b.length>0&&(0,Bo.sprintf)((0,Bo.__)("Changes to %1$s from %2$s were not saved. Only this browser tab has them.","spacepress-admin"),LP(b),_),x.length>0&&(0,Bo.sprintf)((0,Bo.__)("Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.","spacepress-admin"),LP(x),_)].filter(Boolean).join(" "),{id:OP,isDismissible:!1,actions:[...b.length?[{label:(0,Bo.__)("Put them back","spacepress-admin"),onClick:()=>void v()}]:[],...x.length?[{label:(0,Bo.__)("Copy text","spacepress-admin"),onClick:()=>void S()}]:[],{label:(0,Bo.__)("Discard","spacepress-admin"),onClick:()=>{for(let{id:R}of[...b,...x])window.sessionStorage.removeItem(nfe(R));w([])}}]})},[l,r,f,m,d,s,a,i]);(0,Ll.useEffect)(()=>{if(!e||!l)return;DP=!1;let h=Wg.get(l)??(r.select(Ri.store).__experimentalGetDirtyEntityRecords().length?null:rfe(l));h&&(Wg.set(l,h),g(h));let y=0,b=()=>{y||=window.setTimeout(()=>{y=0,m()},400)},x=()=>{clearTimeout(y),y=0,m()},w=r.subscribe(b,Ri.store);return window.addEventListener("pagehide",x),()=>{w(),window.removeEventListener("pagehide",x),x()}},[e,l,r,g,m])}var Ll,HP,Ri,lu,dZ,Bo,pZ,OP,tfe,nfe,ofe,Wg,DP,VP,BP,LP,uZ,mZ=p(()=>{"use strict";Ll=c(H(),1),HP=c(yi(),1),Ri=c(wt(),1),lu=c(Te(),1),dZ=c(Ia(),1),Bo=c(Pe(),1),pZ=c(bo(),1);gi();Sr();ug();h1();OP="studio-recovery",tfe="wpEditorAutosaveRestore",nfe=e=>"wp-autosave-block-editor-post-"+e,ofe="wp-autosave-spacepress-pages",Wg=new Map,DP=!1;(0,dZ.addAction)("spAdmin.unsavedChangesDiscarded","spacepress/studio-recovery",()=>{DP=!0});VP=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,BP=({name:e,id:t})=>zn(e,t),LP=e=>e.map(({title:t})=>`\u201C${t}\u201D`).join(", "),uZ=(e,t)=>Object.entries(t).every(([n,o])=>n==="content"?YT(VP(e.content),o):JSON.stringify(VP(e[n]))===JSON.stringify(o))});function gZ({on:e,live:t,page:n,stage:o,body:r}){let i=(0,$g.useRef)(null);(0,$g.useEffect)(()=>{if(!e||!o)return;let s=l=>{i.current=null;let u=t?null:l.target.closest(".studio-board[data-active] .studio-board__sheet");if(!u||l.button!==0||l.target.closest("button"))return;let f=u.getBoundingClientRect(),m=f.width/(u.querySelector("iframe")?.offsetWidth||f.width);i.current={page:n,x:(l.clientX-f.left)/m,y:(l.clientY-f.top)/m,keys:[]}},a=l=>{let u=i.current;if(!u||l.altKey||l.isComposing)return;let f=l.ctrlKey||l.metaKey;(f?l.key.toLowerCase()!=="a":l.key.length>1&&!lfe.includes(l.key))||(u.keys.push(f?"All":l.key),l.preventDefault(),l.stopImmediatePropagation())},d=[window,r?.ownerDocument.defaultView].filter(l=>!!l);for(let l of d)l.addEventListener("pointerdown",s,!0),l.addEventListener("keydown",a,!0);return()=>{for(let l of d)l.removeEventListener("pointerdown",s,!0),l.removeEventListener("keydown",a,!0)}},[e,t,n,o,r]),(0,$g.useEffect)(()=>{let s=i.current,a=r?.ownerDocument,d=a?.defaultView;if(!t||!s||!a||!d)return;if(s.page!==n){i.current=null;return}let l=performance.now()+afe,u=a.getSelection(),f=()=>{let b=u?.anchorNode;return!!(b instanceof d.HTMLElement?b:b?.parentElement)?.isContentEditable&&document.activeElement===d.frameElement},m=!1,g=0,h=()=>{let b=a.elementFromPoint(s.x,s.y),x=b?.closest("[data-sp-edit]");if(!b||b===a.documentElement)return;if(g++,d.focus(),x){x.dispatchEvent(new d.MouseEvent("click",{bubbles:!0,cancelable:!0,detail:1,clientX:s.x,clientY:s.y}));return}b.closest('[contenteditable="true"], [tabindex]')?.focus({preventScroll:!0});let w=a.caretPositionFromPoint?.(s.x,s.y);w&&u?.collapse(w.offsetNode,w.offset)},y=requestAnimationFrame(function b(){if(i.current===s){if(m){let x=s.keys.shift();if(x===void 0){i.current=null;return}if(x==="All"){let w=(u?.anchorNode instanceof d.Element?u.anchorNode:u?.anchorNode?.parentElement)?.closest("[contenteditable]");w&&u?.selectAllChildren(w)}else if(x==="End"||x==="Home")u?.modify("move",x==="End"?"forward":"backward","lineboundary");else if(x==="Backspace")a.execCommand("delete");else{let w=x;for(;s.keys[0]?.length===1;)w+=s.keys.shift();a.execCommand("insertText",!1,w)}}else if(f())m=!0;else if(g<6&&performance.now()<l)h();else{i.current=null;return}y=requestAnimationFrame(b)}});return()=>cancelAnimationFrame(y)},[t,n,r])}var $g,afe,lfe,hZ=p(()=>{"use strict";$g=c(H(),1),afe=2e3,lfe=["End","Home","Backspace"]});function mfe({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?dfe:0,s=o?12:cfe,a=e*t+(e-1)*Z1;return{inset:i,edge:s,overview:Math.min(.5,Math.max(o?136/t:0,X1((r.width-i-s*2)/a))),focus:X1(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:Math.max(Gg,Math.min(1,(r.width-i-s-(o?s:SZ))/t))}}function _Z(e,t,n){let[o,r]=(0,gn.useState)(null),[i,s]=(0,gn.useState)({width:0,height:0}),[a,d]=(0,gn.useState)(null),l=(0,yZ.useReducedMotion)(),{width:u,all:f}=e,{inset:m,edge:g,overview:h,focus:y,single:b}=mfe(e,i),x=(0,gn.useRef)(u),w=x.current!==u,_=(w?null:a)??(f?h:b);(0,gn.useLayoutEffect)(()=>{w&&(x.current=u,d(null))},[w,u]);let v=f?0:i.width-m-g-(e.aside&&!e.narrow?SZ:g),S=(0,gn.useCallback)(T=>m+g+Math.max(0,(v-u*T)/2),[m,g,v,u]),R=S(_),C=(0,gn.useRef)({zoom:0,start:0}),I=(0,gn.useRef)(null),P=(0,gn.useRef)(0),[L,k]=(0,gn.useState)(0);(0,gn.useEffect)(()=>{if(!o)return;let T=new ResizeObserver(()=>s({width:o.clientWidth,height:o.clientHeight}));return T.observe(o),()=>T.disconnect()},[o]);let M=(0,gn.useCallback)((T,A)=>{C.current={zoom:T,start:A},o?.style.setProperty("--z",String(T)),o?.style.setProperty("--x",A+"px")},[o]);(0,gn.useLayoutEffect)(()=>{if(!o||!i.width)return;let T={...C.current,left:o.scrollLeft,top:o.scrollTop},A=I.current;cancelAnimationFrame(P.current);let F=T.zoom===0;if(!F&&!A&&T.zoom===_&&T.start===R)return;let D=($,U,q)=>{if(A&&"page"in A){let z=A.page*(u+Z1)*_,W=A.at===void 0?0:Math.max(0,A.top?A.at*_+Ci-xZ:A.at*_-(i.height-Ci)/3);o.scrollTo(T.left+(z-T.left)*$,T.top+(W-T.top)*$)}else{let{x:z,y:W}=A?A.point:{x:R,y:Ci};o.scrollTo((T.left+z-T.start)/T.zoom*U+q-z,(T.top+W-Ci)/T.zoom*U+Ci-W)}};if(F||l||w||A?.now){M(_,R),(!F||A)&&D(1,_,R),w&&!f&&(o.scrollLeft=0),I.current=null;return}let B=performance.now(),V=$=>{let U=Math.min(1,Math.max(0,($-B)/ffe)),q=1-(1-U)**3,z=T.zoom*(_/T.zoom)**q,W=T.start+(R-T.start)*q;M(z,W),D(q,z,W),U<1?P.current=requestAnimationFrame(V):I.current=null};return P.current=requestAnimationFrame(V),()=>cancelAnimationFrame(P.current)},[o,i.width,i.height,_,R,u,l,M,L,w,f]);let N=(0,gn.useCallback)((T,A)=>{I.current=A,d(T),k(F=>F+1)},[]),O={x:i.width/2,y:i.height/2};return(0,gn.useEffect)(()=>{if(!t||!o)return;let T=n?.ownerDocument.documentElement,A=n?.ownerDocument.defaultView?.frameElement,F=new AbortController,{signal:D}=F,B=()=>{I.current&&(cancelAnimationFrame(P.current),I.current=null,d(C.current.zoom))},V=(te,ye,ke)=>{let le=o.getBoundingClientRect(),Se=te===T?A?.getBoundingClientRect():null,ie=Se?C.current.zoom:1;return{x:(Se?.left??0)+ye*ie-le.left,y:(Se?.top??0)+ke*ie-le.top}},$=te=>{if(!te.ctrlKey&&!te.metaKey)return B();te.preventDefault(),N(X1(C.current.zoom*Math.exp(-te.deltaY/240)),{point:V(te.currentTarget,te.clientX,te.clientY),now:!0})},U,q=0,z,W=()=>{q=0,z?.(),z=void 0},X=te=>{if(B(),te.touches.length!==2||!C.current.zoom)return;let[ye,ke]=te.touches,le=Math.hypot(ye.screenX-ke.screenX,ye.screenY-ke.screenY);if(!le)return;te.preventDefault();let{zoom:Se,start:ie}=C.current,ue=V(te.currentTarget,(ye.clientX+ke.clientX)/2,(ye.clientY+ke.clientY)/2),de=(o.scrollLeft+ue.x-ie)/Se,Y=(o.scrollTop+ue.y-Ci)/Se;U=(fe,Z)=>{let we=X1(Se*Math.hypot(fe.screenX-Z.screenX,fe.screenY-Z.screenY)/le),J=(fe.screenX+Z.screenX-ye.screenX-ke.screenX)/2,pe=(fe.screenY+Z.screenY-ye.screenY-ke.screenY)/2,Ae=S(we);M(we,Ae),o.scrollTo(de*we+Ae-ue.x-J,Y*we+Ci-ue.y-pe)}},Q=te=>{if(!U||te.touches.length!==2)return;let[ye,ke]=te.touches;z=()=>U?.(ye,ke),q||=requestAnimationFrame(W)},he=()=>{U&&(cancelAnimationFrame(q),W(),U=void 0,d(C.current.zoom))};for(let te of[o,T])te?.addEventListener("wheel",$,{passive:!1,signal:D}),te?.addEventListener("touchstart",X,{passive:!1,signal:D}),te?.addEventListener("touchmove",Q,{passive:!0,signal:D}),te?.addEventListener("touchend",he,{signal:D}),te?.addEventListener("touchcancel",he,{signal:D});return()=>{F.abort(),cancelAnimationFrame(q)}},[o,t,n,N,M,S]),{setStage:r,stage:o,room:i,zoom:_,narrow:e.narrow,tail:f&&_>=Gg?Math.max(g,i.width-R-u*_):g,editable:_>=Gg,inFit:a===null,fit:()=>N(null,f?{page:0}:{point:{x:R,y:Ci}}),at:()=>Math.max(0,((o?.scrollTop??0)+xZ-Ci)/(C.current.zoom||1)),step(T,A=O){let F=T>0?bZ.find(D=>D>_+.01):bZ.findLast(D=>D<_-.01);F&&N(F,{point:A})},show(T,A,F=!1){N(_>=Gg?a:f?Math.max(Gg,y):null,{page:f?T:0,at:A,top:F})},land:(T,A)=>N(a,{page:f?T:0,at:A,top:!0,now:!0}),reset:()=>N(null,{page:0,now:!0})}}var gn,yZ,wZ,vZ,Z1,Ci,cfe,dfe,SZ,Gg,pfe,ufe,bZ,ffe,xZ,X1,kZ=p(()=>{"use strict";gn=c(H(),1),yZ=c(Qo(),1),wZ=994,vZ=390,Z1=94,Ci=87,cfe=19,dfe=199,SZ=247,Gg=.4,pfe=.1,ufe=2,bZ=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],ffe=280,xZ=52,X1=e=>Math.min(ufe,Math.max(pfe,e))});import{unlock as gfe}from"@spacepress-admin/admin-toolkit";function TZ(e,t){let n=gfe(e.select(jP.store)).getUndoManager();if(!CZ.has(n)){CZ.add(n);let{undo:i,redo:s}=n,a=(d,l)=>d?.filter(({id:u})=>{if(typeof u=="string")return!0;let f=`${u.name}/${u.recordId}`;return u.kind!==RZ?!FP.get(f):(FP.set(f,(FP.get(f)??0)+l),!1)});n.undo=()=>a(i(),1),n.redo=()=>a(s(),-1)}e.dispatch(jP.store).__unstableCreateUndoLevel();let[,o,r]=/^(.+)\/([^/]+)$/.exec(t);n.addRecord([{id:{kind:RZ,name:o,recordId:r},changes:{text:{from:EZ,to:++EZ}}}])}var jP,RZ,CZ,FP,EZ,PZ=p(()=>{"use strict";jP=c(wt(),1),RZ="spacepress/theirs",CZ=new WeakSet,FP=new Map,EZ=0});import{errorMessage as hfe}from"@spacepress-admin/admin-toolkit";function AZ(e,{page:t,access:n,others:o}){let r=(0,Qc.useRegistry)(),{createErrorNotice:i,createInfoNotice:s,createSuccessNotice:a,createWarningNotice:d,removeNotice:l}=(0,Qc.useDispatch)(NZ.store),[u,f]=(0,lt.useState)(null),[m,g]=(0,lt.useState)(!0),[h,y]=(0,lt.useState)(null),[b,x]=(0,lt.useState)(null),w=(0,lt.useRef)(!1),_=(0,Qc.useSelect)(Y=>Y(Ho.store).__experimentalGetDirtyEntityRecords(),[]),v=_.filter(({kind:Y,name:fe,key:Z})=>Y==="postType"&&Z!==void 0&&Object.hasOwn(Kp,fe)),S=_.length-v.length,R=e&&wu(),{postType:C,postId:I}=t,P=(0,lt.useCallback)(Y=>{if(!e)return null;if(!n)return"access";let fe=Y(Ho.store),we=(R?[{name:C,id:I},...fe.__experimentalGetDirtyEntityRecords().flatMap(({kind:J,name:pe,key:Ae})=>J==="postType"&&Ae!==void 0?[{name:pe,id:Ae}]:[]),...cg().map(J=>({name:ir(J),id:J.id}))]:[]).filter(({name:J})=>Cn(J)).map(({name:J,id:pe})=>pP(fe,J,pe));return we.includes("disconnected")?"reconnecting":we.includes("connecting")?"syncing":Y(MZ.store).isPostSavingLocked()?"locked":null},[e,n,R,C,I]),L=(0,Qc.useSelect)(P,[P]),[k,M]=(0,lt.useState)(!1);(0,lt.useEffect)(()=>{if(L!=="locked")return M(!1);let Y=setTimeout(()=>M(!0),4e3);return()=>clearTimeout(Y)},[L]);let N=L==="locked"&&R&&!k?"syncing":L,O=(0,lt.useRef)({holdOf:P,company:!1,found:u});O.current.holdOf=P,O.current.found=u,O.current.company||=o;let T=(0,lt.useCallback)(()=>{let Y=O.current.holdOf(r.select);if(Y==="access")throw new Error((0,yt.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"));if(Y)throw new Error(Y==="reconnecting"?(0,yt.__)("Reconnecting. Your changes are still here.","spacepress-admin"):(0,yt.__)("This page is not ready to be saved yet. Your changes are still here.","spacepress-admin"))},[r]),A=(0,lt.useRef)(!1),F=(0,lt.useRef)(new Set),D=(0,lt.useCallback)(async()=>{let Y=await(0,Qr.default)({path:ka+"/versions"});return A.current&&(Y.draft?g1(r,Y.draft.items):dg(),f(Y)),Y},[r]);(0,lt.useEffect)(()=>{if(!e)return;let Y=!0;return A.current=!0,D().then(({draft:fe})=>{let Z=Y&&J1(fe);!fe||!Z||d((0,yt.sprintf)((0,yt.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),Z,fe.number),{id:"studio-stale"})}).catch(()=>{Y&&(g(!1),f(bfe))}),()=>{Y=!1,A.current=!1,dg(r)}},[e,D,r,d]);let B=(0,lt.useCallback)(()=>{let Y=r.select(Ho.store);return Y.__experimentalGetDirtyEntityRecords().flatMap(({kind:fe,name:Z,key:we})=>{if(fe!=="postType"||we===void 0||!Object.hasOwn(Kp,Z))return[];let J=Y.getEntityRecordNonTransientEdits("postType",Z,we);if(!Object.keys(J).length)return[];let pe="content"in J?{...J,content:Yc(r,Z,we,J.content,Cn(Z))}:J;return[{name:Z,id:we,edits:J,data:pe}]})},[r]),V=(0,lt.useCallback)(()=>{for(let{kind:Y,name:fe,key:Z}of r.select(Ho.store).__experimentalGetDirtyEntityRecords())Y==="postType"&&Z!==void 0&&Object.hasOwn(Kp,fe)&&Cn(fe)&&x1(r,fe,Z)},[r]);(0,lt.useEffect)(()=>{if(!R||!u)return;let Y=0,fe=()=>{Y||=window.setTimeout(()=>{Y=0,w.current||V()},250)};fe();let Z=r.subscribe(fe,Ho.store);return()=>{Z(),clearTimeout(Y)}},[R,u,r,V]);let[$,U]=(0,lt.useState)(null),q=(0,lt.useCallback)(async(Y,fe=null)=>{let Z=r.select(Ho.store),we=O.current.found?.draft??null,J=new Map(cg().map(se=>[zn(ir(se),se.id),se])),pe=new Map((Y.draft?.items??[]).map(se=>[zn(ir(se),se.id),se])),Ae=Array.from(pe).filter(([se,ne])=>!Cn(ir(ne))&&Q1(ne)!==Q1(J.get(se))&&Z.hasEditsForEntityRecord("postType",ir(ne),ne.id));if(Ae.length&&!fe){let se=Y.versions.find(({id:ne})=>ne===Y.draft.id);return U({version:se,next:Y,pages:Ae.map(([,{title:ne}])=>`\u201C${ne}\u201D`).join(", ")}),!1}let Ue=Array.from(J).filter(([se,ne])=>pe.get(se)?.base!==ne.base&&Z.hasEntityRecord("postType",ir(ne),ne.id)),G=await Promise.all(Ue.map(async([,se])=>({item:se,row:await KY(se)})));if(!A.current)return!1;let re=we!==null&&Y.versions.find(({id:se})=>se===we.id)?.state==="published";return r.batch(()=>{dg();for(let{item:se,row:ne}of G){let ge=ir(se),Ze=Z.getEntityRecord("postType",ge,se.id);re&&typeof Ze?._rev=="string"&&typeof ne._rev=="string"&&(ge==="sp_tsx_page"?window.spPageCopies?.became(Ze._rev,ne._rev):window.spComponentText?.became?.(se.id,ne._rev)),r.dispatch(Ho.store).receiveEntityRecords("postType",ge,[ne])}Y.draft&&g1(r,Y.draft.items);for(let se of new Set([...J.keys(),...pe.keys()])){let[ne,ge]=se.split("/");Cn(ne)||Q1(pe.get(se))===Q1(J.get(se))||!Z.hasEntityRecord("postType",ne,ge)||re&&!pe.has(se)||Z.hasEditsForEntityRecord("postType",ne,ge)&&!(fe==="theirs"&&Ae.some(([ut])=>ut===se))||(r.dispatch(Ho.store).clearEntityRecordEdits("postType",ne,ge),TZ(r,se))}}),O.current.found=Y,f(Y),U(null),V(),!0},[r,V]),z=(0,lt.useRef)(!1),W=(0,lt.useCallback)(async()=>{if(!R||!O.current.found)return!0;if(w.current)return z.current=!0,!0;let Y=await(0,Qr.default)({path:ka+"/versions"});if(!A.current||w.current)return!0;let fe=O.current.found,Z=({versions:Ae})=>Ae.map(({id:Ue,state:G})=>Ue+G).join();if(Z(Y)===Z(fe)&&Y.live===fe.live)return!0;let we=new Map(fe.versions.map(({id:Ae,state:Ue})=>[Ae,Ue])),J=Y.versions.find(({id:Ae,state:Ue})=>we.get(Ae)!==Ue),pe=await q(Y);return pe&&J&&!J.mine&&!we.has(J.id)?s((0,yt.sprintf)((0,yt.__)("%1$s saved Version %2$d.","spacepress-admin"),J.author,J.number),{id:"studio-peer",type:"snackbar"}):pe&&J?.state==="published"&&s((0,yt.sprintf)((0,yt.__)("Version %d was published. Visitors see it now.","spacepress-admin"),J.number),{id:"studio-peer",type:"snackbar"}),pe},[R,q,s]),X=(0,lt.useCallback)(async()=>{if(!R)return;let Y=await(0,Qr.default)({path:ka+"/versions"});if(Y.draft?.id!==O.current.found?.draft?.id&&!await q(Y))throw new Error((0,yt.__)("Someone else saved a change to the same page. Choose which one to go on with first.","spacepress-admin"))},[R,q]),Q=(0,lt.useCallback)(async()=>{let Y=r.select(Ho.store);if(T(),R&&!await CI())throw new Error((0,yt.__)("Others are typing. Try again in a moment.","spacepress-admin"));V(),r.dispatch(IZ.store).__unstableMarkLastChangeAsPersistent();let fe=!!O.current.found?.documents,Z=B().map(se=>{let ne=Cn(se.name)?Y.getEntityRecord("postType",se.name,se.id):void 0;return{...se,extra:{...typeof ne?.sp_base=="string"&&{sp_base:ne.sp_base},...ne&&fe&&{sp_document:EI(zn(se.name,se.id))}}}}),we=new Set(Z.map(({name:se,id:ne})=>zn(se,ne))),J=cg(),{id:pe}=await(0,Qr.default)({path:ka+"/reviews",method:"POST",data:{version:!0,...R&&{together:O.current.company}}}),Ae=(se,ne,ge)=>(0,Qr.default)({path:`/wp/v2/${Kp[se]}/${ne}`,method:"POST",data:{...ge,sp_review:pe}}),Ue=0;for(let se of J){let ne=ir(se);if(we.has(zn(ne,se.id)))continue;let{content:ge,_rev:Ze,...ut}=se.params;await Ae(ne,se.id,{...ut,...ne==="page"&&{sp_base:se.base},...Ze!==void 0&&{_rev:Ze},...ge!==void 0&&{content:qc(String(ge),Ze)},...fe&&se.document&&{sp_document:se.document}}),Ue++}for(let{name:se,id:ne,data:ge,extra:Ze}of Z){let ut=J.find(tt=>zn(ir(tt),tt.id)===zn(se,ne))?.params;await Ae(se,ne,{...ut,...ge,...Ze}),Ue++}T(),await(0,Qr.default)({path:`${ka}/reviews/${pe}/seal`,method:"POST",data:{count:Ue,...R&&{after:O.current.found?.draft?.id??0}}}),R&&k0();let G=await(0,Qr.default)({path:ka+"/versions"}),{draft:re}=G;if(re?.id!==pe)throw new Error((0,yt.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return r.batch(()=>{g1(r,re.items);for(let{name:se,id:ne,edits:ge}of Z){let Ze=Y.getEntityRecord("postType",se,ne);Ze&&r.dispatch(Ho.store).receiveEntityRecords("postType",se,[Ze],void 0,!1,ge)}}),O.current.company=o,R?(O.current.found=G,f(G),V()):await D(),re},[r,B,D,T,R,V,o]),he=(0,lt.useCallback)(async()=>{await X();try{return await Q()}catch(Y){if(Y.code!=="version_moved")throw Y;return await X(),Q()}},[X,Q]),[te,ye]=(0,lt.useState)(null),ke=(0,lt.useCallback)(async Y=>{let fe=r.select(Ho.store);for(let Z of Y){let we=ir(Z),J=fe.getEntityRecord("postType",we,Z.id);if(!J)continue;let pe=await(0,Qr.default)({path:`/wp/v2/${Z.rest}/${Z.id}?context=edit`});typeof J._rev=="string"&&typeof pe._rev=="string"&&(we==="sp_tsx_page"?window.spPageCopies?.became(J._rev,pe._rev):window.spComponentText?.became?.(Z.id,pe._rev)),r.dispatch(Ho.store).receiveEntityRecords("postType",we,[pe])}},[r]),le=(0,lt.useCallback)(async(Y,fe,Z)=>{if(w.current)return!1;w.current=!0,y(Y),l("studio-save");try{return await fe(),!0}catch(we){return i(hfe(we,Z),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{w.current=!1,y(null),z.current&&(z.current=!1,W().catch(()=>{}))}},[i,l,W]),Se=(0,lt.useCallback)(()=>le("save",async()=>{if(T(),!B().length)return;let Y=u?.draft&&J1(u.draft),{number:fe}=await he();l("studio-stale"),a(Y?(0,yt.sprintf)((0,yt.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),fe,Y,u.draft.number):(0,yt.sprintf)((0,yt.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),fe),{id:"studio-save",type:"snackbar"})},(0,yt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,u,B,he,T,a,l]),ie=(0,lt.useCallback)(()=>le("save",async()=>{if(T(),R){await X(),V();let pe=O.current.found?.draft??null,Ae=J1(pe);if(Ae&&!B().length)throw new Error((0,yt.sprintf)((0,yt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Ae,pe.number));if((B().length||pe?.outdated)&&(pe=await he()),!pe)throw new Error((0,yt.__)("There is nothing to publish. Visitors see these pages.","spacepress-admin"));l("studio-stale"),ye(pe);return}let Y=u?.draft??null,fe=await(0,Qr.default)({path:ka+"/versions"}),Z=fe.draft&&fe.draft.id!==Y?.id?fe.versions.find(({id:pe})=>pe===fe.draft.id):void 0;if(Z&&!F.current.has(Z.id))throw F.current.add(Z.id),f(pe=>pe&&{...pe,versions:fe.versions}),new Error((0,yt.sprintf)((0,yt.__)("Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.","spacepress-admin"),Z.number,Z.author));if(Y&&fe.draft?.id===Y.id&&(Y=fe.draft),Y&&fe.versions.find(({id:pe})=>pe===Y.id)?.state!=="ready"&&!B().length)throw await D(),new Error((0,yt.sprintf)((0,yt.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),Y.number));let J=J1(Y);if(J)throw new Error((0,yt.sprintf)((0,yt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),J,Y.number));(!Y||Y.outdated||B().length)&&(Y=await he()),l("studio-stale"),ye(Y)},(0,yt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,u,D,B,he,l,T,R,X,V]),ue=(0,lt.useCallback)(async Y=>{let fe=R?te:u?.draft;if(T(),w.current||fe?.id!==Y)throw new Error((0,yt.__)("This is no longer the version on these pages. Close this and review it again.","spacepress-admin"));w.current=!0,y("publish");try{let Z;await(0,Qr.default)({path:`${ka}/reviews/${Y}/publish`,method:"POST"}).catch(G=>{Z=G});let we=await(0,Qr.default)({path:ka+"/versions"}),J=we.versions.find(G=>G.id===Y)?.state==="ready",pe={...we,draft:J?fe:null};if(R&&we.versions.find(G=>G.id===Y)?.state==="published")k0(),await q(we);else if(we.live!==fe.number)throw R||f(pe),Z??new Error((0,yt.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));R||(dg(),await ke(fe.items),f(pe));let Ae=r.select(Ho.store),Ue=fe.items.flatMap(G=>(G.rest==="pages"?Ae.getEntityRecord("postType","page",G.id)?.status:"publish")==="publish"?[]:[G.title]);x({number:fe.number,hidden:Ue})}finally{w.current=!1,y(null)}},[u,te,R,q,T,ke,r]),de=v.length>0;return(0,lt.useEffect)(()=>{de&&x(null)},[de]),{ready:u!==null,supported:m,busy:h,unsaved:de,others:S,save:Se,review:ie,reviewing:te,closeReview:()=>ye(null),publish:ue,announced:b,reload:D,collect:B,sync:W,hold:N,shared:R,open:v.map(({name:Y})=>Y),conflict:$,settleConflict:Y=>{$&&q($.next,Y)},build:u?.build??null,draft:u?.draft??null,live:u?.live??null,versions:u?.versions??[],dismiss:()=>x(null)}}var lt,Qr,IZ,Ho,Qc,MZ,yt,NZ,ka,J1,Q1,bfe,OZ=p(()=>{"use strict";lt=c(H(),1),Qr=c(ao(),1),IZ=c(tn(),1),Ho=c(wt(),1),Qc=c(Te(),1),MZ=c($r(),1),yt=c(Pe(),1),NZ=c(bo(),1);Sr();ug();PZ();Sg();h1();ka="/spacepress-admin/v1",J1=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",Q1=e=>{let{_rev:t,...n}=e?.params??{};return JSON.stringify(n)},bfe={draft:null,live:null,versions:[]}});function DZ({on:e,live:t,page:n,body:o,stage:r}){let i=(0,LZ.useRegistry)(),{at:s}=r,a=(0,qg.useCallback)(()=>{if(!e||!t||!o||!r.editable)return;let l=i.select(e0.store),u=l.getSelectedBlockClientId(),f=l.getSelectionStart(),m=l.getSelectionEnd(),g={place:Jc(o.ownerDocument,s())};u&&(g.block={name:l.getBlockName(u)??"",path:[...l.getBlockParents(u),u].map(h=>l.getBlockIndex(h)),...f.clientId===u&&m.clientId===u&&f.attributeKey&&f.attributeKey===m.attributeKey&&f.offset!==void 0&&m.offset!==void 0&&{text:{key:f.attributeKey,start:f.offset,end:m.offset}}}),_l.set(n,g)},[e,t,o,r.editable,s,i,n]);(0,qg.useEffect)(()=>e?Cv(a):void 0,[e,a]);let d=(0,qg.useCallback)(({block:l})=>{let u=i.select(e0.store);if(!l||u.getSelectedBlockClientId())return;let f="";for(let h of l.path)f=u.getBlockOrder(f)[h]??"gone";if(u.getBlockName(f)!==l.name)return;let{selectBlock:m,selectionChange:g}=i.dispatch(e0.store);l.text?g(f,l.text.key,l.text.start,l.text.end):m(f,null)},[i]);return{remember:a,reselect:d}}var qg,e0,LZ,VZ=p(()=>{"use strict";qg=c(H(),1),e0=c(tn(),1),LZ=c(Te(),1);gi();K1()});var BZ=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='5022246a1b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","5022246a1b"),e.appendChild(document.createTextNode(`.studio-off {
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
`)),document.head.appendChild(e)}});var FZ={};Wt(FZ,{Studio:()=>yfe});import{unlock as xfe}from"@spacepress-admin/admin-toolkit";function yfe({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,ei.useRegistry)(),s=(0,o0.useViewportMatch)("medium","<"),a=(0,o0.useMediaQuery)("(max-width: 1000px)"),{canvas:d}=AG(),[l,u]=(0,De.useState)(null),f=l?.postType===e&&l.postId===t?l:null,m=f?.body??null,g=bK({postType:e,postId:t},m,!!f?.layout,n,o),h=(0,De.useRef)(()=>{}),y=LK({on:g.enabled,postType:e,postId:t,onVersions:(0,De.useCallback)(()=>h.current(),[])}),{people:b}=y,x=AZ(g.enabled,{page:{postType:e,postId:t},access:y.access,others:b.length>0}),{sync:w}=x;h.current=()=>void w().catch(()=>{});let _=(0,ei.useSelect)(ce=>{let He=g.enabled&&ce(n0.store).getEntityRecord("postType",e,t);return!!He&&He.status==="auto-draft"},[g.enabled,e,t]),v=g.enabled&&x.supported&&!_,[S,R]=(0,De.useState)(null);(0,De.useEffect)(()=>{_&&R(!0)},[_]);let C=v&&!(S??!!f?.deck),{pages:I,key:P,capture:L}=g,k=I.findIndex(ce=>ce.key===P),M=Math.max(0,k),N=k>=0,O=I.find(ce=>ce.key===P),[T,A]=(0,De.useState)(!1),F=s||T,[D,B]=(0,De.useState)(!1),[V,$]=(0,De.useState)(null),[U,q]=(0,De.useState)(!1),[z,W]=(0,De.useState)(!1),[X,Q]=(0,De.useState)(null),[he,te]=(0,De.useState)(null),[ye,ke]=(0,De.useState)(null),[le,Se]=(0,De.useState)(!1),ie=F?vZ:wZ,ue=_Z({count:Math.max(1,I.length),width:ie,all:d,outline:D&&!V,narrow:a,aside:le},C&&!V,m),de=UK(m,P,!!f?.layout,C),[Y,fe]=(0,De.useState)({}),Z=(0,De.useCallback)((ce,He)=>fe(at=>at[ce]===He?at:{...at,[ce]:He}),[]),we=Math.max(...(d?I:I.filter(ce=>ce.key===P)).map(ce=>Y[ce.key]??0),0),J=(0,ei.useSelect)(ce=>{let He=ce(n0.store).getEntityRecord("root","__unstableBase",void 0);return He?.home?new URL(He.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:pe}=x,Ae=pe&&!pe.outdated&&!pe.items.some(({stale:ce})=>ce)?pe.id:null,Ue=ce=>{let He=g.unsaved.has(ce.key)?HG(ce.key):void 0;return He?{html:He}:Ae?{version:Ae}:null};(0,De.useLayoutEffect)(()=>{if(C)return(0,cu.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!a),(0,cu.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,cu.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,cu.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[C,a]);let G=(0,ei.useSelect)(ce=>ce(t0).getActiveComplementaryArea("core"),[]),re=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{!C||!G||G===j1||(re.current=G,i.dispatch(t0).disableComplementaryArea("core"))},[C,G,i]),(0,De.useEffect)(()=>{if(C)return()=>{re.current&&i.dispatch(t0).enableComplementaryArea("core",re.current),re.current=null}},[C,i]);let{enableComplementaryArea:se}=(0,ei.useDispatch)(t0),ne=ce=>{$(null),R(!0),s||setTimeout(()=>void se("core",ce))},{reload:ge,save:Ze}=x;fZ({ready:C&&x.ready,build:x.build,draft:x.draft,collect:x.collect});let ut=(0,De.useCallback)(()=>{R(!1),ge()},[ge]);(0,De.useEffect)(()=>{if(!C)return;let ce=m?.ownerDocument,He=at=>{at.key.toLowerCase()!=="s"||!(at.metaKey||at.ctrlKey)||at.shiftKey||at.altKey||(at.preventDefault(),at.stopImmediatePropagation(),Ze())};return window.addEventListener("keydown",He,!0),ce?.defaultView?.addEventListener("keydown",He,!0),()=>{window.removeEventListener("keydown",He,!0),ce?.defaultView?.removeEventListener("keydown",He,!0)}},[C,m,Ze]),(0,De.useEffect)(()=>C?VG(Ze):void 0,[C,Ze]);let{zoom:tt,stage:bt,show:cn,land:zo}=ue;(0,De.useEffect)(()=>{m?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/tt+"px")},[m,tt]);let So=(0,De.useRef)(P),dn=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{So.current===P||!N||(So.current=P,C&&cn(M,dn.current?.key===P||d?void 0:_l.get(P)?.place.y,!0))},[P,M,N,C,cn,d]);let io=(0,De.useRef)(null),ct=C&&de.ready&&de.height!==void 0&&(N||!d);(0,De.useLayoutEffect)(()=>{if(!ct||!("activeViewTransition"in document))return;let ce=document.activeViewTransition;ce instanceof ViewTransition&&ce.skipTransition()},[ct,P]),(0,De.useEffect)(()=>{if(!ct||!m||io.current)return;io.current=P;let ce=i.select(Ra.store),He=ce.getSelectedBlockClientId(),at=He&&ce.getBlockOrder().length>1?m.querySelector(`[data-block="${He}"]`):null;at&&cn(M,at.getBoundingClientRect().top)},[ct,m,P,M,i,cn]);let{remember:so,reselect:Yt}=DZ({on:C,live:ct,page:P,body:m,stage:ue}),[_o,hr]=(0,De.useState)(!1),br=(0,De.useCallback)(()=>d||a||le?!1:(Se(!0),!0),[d,a,le]),{hush:xr,revealField:st}=TK({on:ct&&ue.editable&&!V,stage:bt,body:m,narrow:a,makeRoom:br}),rn=(0,ei.useSelect)(ce=>!!ce(Ra.store).getSelectedBlockClientId(),[]);(0,De.useEffect)(()=>{if(rn||!le)return;let ce=setTimeout(()=>Se(!1),600);return()=>clearTimeout(ce)},[rn,le]);let pn=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{if(!ct||!m){pn.current=null;return}if(pn.current===P)return;pn.current=P;let ce=dn.current?.key===P?dn.current.place:void 0;dn.current=null;let He=_l.get(P);if(ce){io.current??=P,xr(),zo(M,au(m.ownerDocument,ce));return}!He||d||(xr(),zo(M,au(m.ownerDocument,He.place)),Yt(He))},[ct,m,P,M,d,_o,zo,Yt,xr]),gZ({on:C&&ue.editable&&!V,live:ct,page:P,stage:bt,body:m});let Ut=ct&&ue.editable&&!V,Wn=(0,ei.useSelect)(ce=>{let He=ce(Ra.store),at=He.getBlockOrder(),wr=He.getSelectedBlockClientId()??(at.length===1?at[0]:null),Ii=wr&&He.getBlockName(wr),ti=Ii&&window.spContentBlocks?.[Ii];return ti&&Object.keys(ti.fields).length?wr:null},[]),[Dn,Ti]=(0,De.useState)(null),qe=(0,ei.useSelect)(ce=>ce(n0.store).getCurrentUser()?.id,[]),_t=vX({on:C&&!V,postType:e,postId:t,body:ct?m:null}),Pt=!!Dn&&Dn===Wn&&rn&&Ut&&!_t.open;(0,De.useEffect)(()=>{Pt||Ti(null)},[Pt]);let ko=ce=>{ce!==Pt&&(i.dispatch(Ra.store).__unstableMarkLastChangeAsPersistent(),ce&&Wn?(B(!1),ke(null),rn||i.dispatch(Ra.store).selectBlock(Wn,null),Ti(Wn)):(Ti(null),st()))},Uo=()=>{ko(!1),document.querySelector("[data-studio-fields]")?.focus({preventScroll:!0})},Pi=(0,ei.useSelect)(ce=>!!ce(Oe).getDashboardContext()?.page_comments,[]),Is=b.some(ce=>ce.here);RX({on:Ut&&Is,page:P,body:m,stage:bt});let yr=mX({people:C&&!V?b:[],me:qe,switcher:g,body:ct?m:null,live:ct,stage:ue,index:M}),td=(ce,He,at)=>{so(),cn(He,at),a&&B(!1),ce.key!==P&&(So.current=ce.id===null||!d?So.current:ce.key,g.open(ce))},hu=ce=>{L(),so();let He=ct&&m&&ue.editable?Jc(m.ownerDocument,ue.at()):_l.get(P)?.place;ue.reset(),aT({canvas:ce}),!ce&&He&&(dn.current={key:P,place:He},pn.current=null,hr(at=>!at))},u0=ce=>{ce&&(L(),so(),rI.current=ce.key===P&&ct&&m?Jc(m.ownerDocument,ue.at()):_l.get(ce.key)?.place??null,$(ce))},rI=(0,De.useRef)(null),iI=(0,De.useRef)(null),oQ=()=>{let ce=iI.current?.();if($(null),!ce)return;let{page:He,place:at}=ce;if(He.key===P){at&&m&&zo(M,au(m.ownerDocument,at)),xr();return}at&&(dn.current={key:He.key,place:at}),g.open(He)},rQ=ce=>{let He=new URL(ce,window.location.origin).pathname;u0(I.find(at=>at.path!==null&&mg(at.path)===mg(He))??O)},sI=ce=>{let He=i.select(Ra.store).getSelectedBlockClientId(),at=ct&&m?.ownerDocument.defaultView?.frameElement,wr=He&&m?.querySelector(`[data-block="${He}"]`),Ii=wr&&(wr.querySelector("[data-studio-chosen]")??wr).getBoundingClientRect(),ti=bt?.getBoundingClientRect();if(!at||!Ii||!ti)return ue.step(ce);let bu=at.getBoundingClientRect(),Pa={x:bu.left-ti.left+(Ii.left+Ii.width/2)*tt,y:bu.top-ti.top+(Ii.top+Math.min(Ii.height,80)/2)*tt};ue.step(ce,Pa.x>0&&Pa.x<ti.width&&Pa.y>0&&Pa.y<ti.height?Pa:void 0)},f0=(0,De.useRef)(null),iQ=()=>{B(!1),document.querySelector("[data-studio-outline]")?.focus()};(0,De.useEffect)(()=>{if(!D||!a)return;f0.current?.querySelector("[aria-current]")?.focus({preventScroll:!0});let ce=at=>{let wr=at.target;!f0.current?.contains(wr)&&!wr.closest?.("[data-studio-outline]")&&B(!1)},He=m?.ownerDocument;return document.addEventListener("pointerdown",ce,!0),He?.addEventListener("pointerdown",ce,!0),()=>{document.removeEventListener("pointerdown",ce,!0),He?.removeEventListener("pointerdown",ce,!0)}},[D,a,m]);let sQ=ce=>{if(ce.button!==0||ce.pointerType==="touch"||!bt||ce.target!==ce.currentTarget&&ce.target!==ce.currentTarget.firstElementChild)return;i.dispatch(Ra.store).clearSelectedBlock();let{clientX:He,clientY:at}=ce,{scrollLeft:wr,scrollTop:Ii}=bt,ti=Pa=>bt.scrollTo(wr-Pa.clientX+He,Ii-Pa.clientY+at),bu=()=>{bt.removeAttribute("data-panning"),window.removeEventListener("pointermove",ti),window.removeEventListener("pointerup",bu)};bt.setAttribute("data-panning",""),window.addEventListener("pointermove",ti),window.addEventListener("pointerup",bu)},aI=(0,De.useCallback)(ce=>u(ce),[]),lI=(0,De.useMemo)(()=>I.flatMap(ce=>ce.path===null?[]:[ce.link]),[I]),aQ=(0,De.useMemo)(()=>({on:C,available:v,body:m,data:Pt,links:lI,report:aI,showStudio:ut,setField:te,whole:ye,setWhole:ke,notesRoom:C?X:null}),[C,v,m,Pt,lI,aI,ut,ye,X]);return(0,It.jsx)(PT.Provider,{value:aQ,children:(0,It.jsxs)("div",{className:C?"studio":"studio-off","data-narrow":a||void 0,"data-fields":Pt||void 0,"data-previewing":V?"":void 0,style:{"--top":Ci+"px","--w":ie,"--gap":Z1,"--count":d?Math.max(1,I.length):1,"--tall":we,"--tail":ue.tail+"px"},children:[C&&(0,It.jsx)(BX,{data:Pt,setData:Ut&&Wn&&!_t.open?ko:void 0,back:(0,It.jsx)(NY,{postType:e}),previewing:!!V,setPreviewing:ce=>{ce!==!!V&&(ce?u0(O):oQ())},phone:F,setPhone:A,outline:D,setOutline:B,all:d,setAll:hu,many:I.length>1,narrow:a,versions:x,liveUrl:O&&O.path!==null?O.link:void 0,shareable:x.unsaved&&!x.hold,share:()=>q(!0),people:b,pages:I,follow:yr,notes:_t,chat:()=>W(!0),openTools:()=>ne(i.select(Ra.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,It.jsx)("div",{ref:ue.setStage,className:C?"studio-stage":"studio-off",inert:C&&(V||Pt)?"true":void 0,onPointerDown:C?sQ:void 0,children:(0,It.jsxs)("div",{className:C?"studio-row-of-pages":"studio-off",children:[C&&(0,It.jsx)(qK,{switcher:g,homePath:J,stage:ue,all:d,width:ie,live:ct,editorHeight:ct?de.height:void 0,copyOf:Ue,people:b,onHeight:Z,open:td,preview:u0,openTools:()=>ne("edit-post/document")}),(0,It.jsx)("div",{className:C?"studio-editor":"studio-off","data-live":ct||void 0,inert:C&&!Ut?"true":void 0,style:C?{"--i":d?M:0,"--h":de.height??640}:void 0,children:(!g.enabled||x.ready)&&r}),Ut&&m&&!a&&!he&&(0,It.jsx)(E1,{body:m,index:d?M:0,height:de.height})]})}),C&&D&&!V&&!Pt&&(0,It.jsx)(tZ,{people:b,switcher:g,homePath:J,body:ct?m:null,height:de.height,region:f0,close:iQ,open:td,reveal:ce=>{cn(M,ce),a&&B(!1)}}),C&&!V&&ct&&m&&bt&&Is&&(0,It.jsx)(dX,{page:P,body:m,stage:bt,me:qe}),C&&!V&&(0,It.jsx)(oX,{notes:_t,room:Q,comments:Pi&&O&&O.path!==null?O.link+"#spacefastPanel=comments":null}),C&&yr.following&&(0,It.jsx)("div",{className:"studio-following",role:"status",style:{"--person":yr.following.color,"--person-ink":eu(yr.following.color)},children:(0,It.jsx)("button",{type:"button",onClick:()=>yr.follow(null),children:(0,Cs.sprintf)((0,Cs.__)("Following %s. Stop","spacepress-admin"),yr.following.name)})}),Ut&&m&&!_t.open&&(0,It.jsx)(YX,{closeFields:Uo,index:d?M:0,body:m,height:de.height,locked:!!f?.locked,field:he,narrow:a}),C&&V&&(0,It.jsx)(rZ,{switcher:g,start:V,from:rI.current,shown:iI,phone:F,copyOf:Ue,exit:()=>$(null)},V.key),C&&!V&&!Pt&&(0,It.jsxs)("div",{role:"group","aria-label":(0,Cs.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,It.jsx)(gt,{icon:MC,label:(0,Cs.__)("Zoom out","spacepress-admin"),onClick:()=>sI(-1)}),(0,It.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,Cs.__)("Fit to the window","spacepress-admin"),onClick:ue.fit,children:[Math.round(tt*100),"%"]}),(0,It.jsx)(gt,{icon:hc,label:(0,Cs.__)("Zoom in","spacepress-admin"),onClick:()=>sI(1)}),(!s||d)&&I.length>1&&(0,It.jsx)(gt,{icon:nm,label:d?(0,Cs.__)("Edit one page","spacepress-admin"):(0,Cs.__)("Show all pages","spacepress-admin"),pressed:d,onClick:()=>hu(!d)})]}),C&&(0,It.jsx)(ZX,{versions:x}),C&&x.reviewing!==null&&(0,It.jsx)(sZ,{id:x.reviewing.id,versions:x,close:x.closeReview,look:rQ},x.reviewing.id),z&&(0,It.jsx)(XK,{versions:x,close:()=>W(!1)}),U&&(0,It.jsx)(rK,{close:()=>q(!1)})]})})}var De,Ra,HZ,o0,n0,ei,cu,Cs,It,t0,jZ=p(()=>{"use strict";De=c(H(),1),Ra=c(tn(),1),HZ=c($r(),1),o0=c(Qo(),1),n0=c(wt(),1),ei=c(Te(),1),cu=c(Ia(),1),Cs=c(Pe(),1);$e();iK();_1();xK();gi();qT();aP();YK();fP();ZK();mP();uX();gX();SX();Sg();CX();to();Gr();HX();KX();JX();nZ();K1();iZ();aZ();mZ();us();nP();hZ();kZ();OZ();VZ();BZ();It=c(E(),1),{interfaceStore:t0}=xfe(HZ.privateApis)});function UZ(e){return(0,zZ.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(jZ(),FZ)),import("@spacepress-admin/schema")]);return{default:o=>(0,zP.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,zP.jsx)(e,{...o})})}})}var zZ,zP,WZ=p(()=>{"use strict";zZ=c(H(),1),zP=c(E(),1)});function XZ(){let{on:e,notesRoom:t,body:n}=ln(),[o]=(0,Dl.useState)(()=>{let a=document.createElement("div");return a.className="studio-sidebar-room",a}),[r,i]=(0,Dl.useState)(!1);(0,Dl.useEffect)(()=>{t&&i(!0)},[t]);let s=(0,YZ.useSelect)(a=>[a(qZ.store).getSettings().isPreviewMode,a(KZ.store).get("core","distractionFree")].map(Boolean).join(),[]);return(0,Dl.useLayoutEffect)(()=>{if(!r)return;let a=t??(e?null:n?.ownerDocument.defaultView?.frameElement?.closest(".interface-interface-skeleton")?.querySelector(".interface-interface-skeleton__sidebar"));a?a.append(o):o.remove()},[r,t,e,n,o,s]),(0,Dl.useEffect)(()=>()=>o.remove(),[o]),r?(0,$Z.createPortal)((0,ZZ.jsx)(GZ.Slot,{name:"ComplementaryArea/core"},s),o):null}var Dl,$Z,GZ,qZ,YZ,KZ,ZZ,JZ=p(()=>{"use strict";Dl=c(H(),1),$Z=c(vr(),1),GZ=c(et(),1),qZ=c(tn(),1),YZ=c(Te(),1),KZ=c(ag(),1);Gr();ZZ=c(E(),1)});var QZ=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3370fc1746']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3370fc1746"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as wfe,privateApis as vfe}from"@wordpress/route";import{unlock as Sfe,useRouter as _fe}from"@spacepress-admin/admin-toolkit";function eJ(e,t,n){let o=wfe(),r=_fe(),i=kfe(),s=(0,Vl.useRef)(t?null:e??null);(0,Vl.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let a=(0,Vl.useCallback)(u=>{o({to:n(u.postType,u.postId)})},[o,n]),d=e&&!Il(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),l=i&&d;return(0,Vl.useMemo)(()=>({onNavigateToEntityRecord:a,onNavigateToPreviousEntityRecord:l?r.history.back:void 0}),[a,l,r.history.back])}var Vl,kfe,tJ=p(()=>{"use strict";Vl=c(H(),1);_1();({useCanGoBack:kfe}=Sfe(vfe))});function Rfe(){let e=(0,oJ.useSelect)(t=>t(rJ.store).get("core","showIconLabels"),[]);(0,nJ.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var nJ,oJ,rJ,iJ,sJ=p(()=>{"use strict";nJ=c(H(),1),oJ=c(Te(),1),rJ=c(ag(),1);iJ=Rfe});import{useNavigate as Cfe}from"@wordpress/route";function cJ(e,t,n){let o=Cfe(),r=(0,r0.useRef)(null),i=(0,aJ.useSelect)(s=>{let a=s(lJ.store).getEntityRecord("postType",e,t);return!a||!("status"in a)?null:String(a.status)},[e,t]);(0,r0.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var r0,aJ,lJ,dJ=p(()=>{"use strict";r0=c(H(),1),aJ=c(Te(),1),lJ=c(wt(),1)});function fJ(e,t){let n=(0,i0.useSelect)(r=>{let i=r(uJ.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!Efe.includes(i.code))return null;let s=r(UP.store).getNotices().find(a=>a.id==="editor-save"&&a.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,i0.useDispatch)(UP.store);(0,pJ.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var pJ,i0,uJ,UP,Efe,mJ=p(()=>{"use strict";pJ=c(H(),1),i0=c(Te(),1),uJ=c(wt(),1),UP=c(bo(),1),Efe=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as Tfe,useLinkProps as Pfe}from"@wordpress/route";import{unlock as Ife,SiteIconBackButton as Mfe}from"@spacepress-admin/admin-toolkit";function gJ(){let{permalink:e,label:t}=(0,Yg.useSelect)(o=>{let r=o(Ca.store),i=r.getCurrentPostType(),s=i?o(hJ.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,zt.jsx)(Ca.PluginMoreMenuItem,{icon:Zi,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,du.__)("View post","spacepress-admin")}):null}function Dfe({to:e}){let t=Mp(),n=(0,Bl.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,fr.useEffect)(()=>{if(t)return X2(!0),()=>X2(!1)},[t]),t?.compact?(0,zt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,du.__)("Dashboard","spacepress-admin"),children:[(0,zt.jsx)(it,{variant:"minimal",tone:"neutral",icon:Xi,label:(0,du.__)("Go back","spacepress-admin"),onClick:()=>Dc("admin")}),(0,zt.jsx)(Ca.PluginMoreMenuItem,{icon:bc,onClick:()=>Dc("palette"),children:(0,du.__)("Search","spacepress-admin")}),n&&(0,zt.jsx)(gJ,{})]}):(0,zt.jsxs)(zt.Fragment,{children:[!t&&(0,zt.jsx)(Mfe,{to:e,canRestore:()=>!Rv()}),n&&(0,zt.jsx)(gJ,{})]})}function Vfe(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function Bfe({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);iJ(),cJ(t,n,i),fJ(t,n);let a=Tfe(),d=(0,fr.useRef)(),l=(0,Bl.useRefEffect)(O=>{O.inert=!0;function T(){r!==null&&a({to:s})}return O.parentElement?.addEventListener("click",T),()=>{O.parentElement?.removeEventListener("click",T),O.inert=!1}},[a,s,r]),{page:u,site:f,pageStyles:m,images:g,body:h,setBody:y,deck:b,styleRef:x,focusRef:w,revisionsRef:_}=jY(t,n,o),v=yY(h,t,n,o),{report:S}=ln();(0,fr.useEffect)(()=>S({postType:t,postId:n,body:f?h:null,layout:!!f?.layout,locked:v.mode==="content",deck:!!u&&b}),[S,t,n,h,f,u,v.mode,b]);let R=(0,Bl.useMergeRefs)([x,w,o?l:null,d,y]),C=(0,fr.useRef)(null),I=Pfe({to:s}),P=(0,Bl.usePrevious)(o)??o;(0,fr.useEffect)(()=>{o!==P&&(o?C.current?.focus():d.current?.focus())},[o,P]);let L=eJ({postType:t,postId:n},o,i),k=(0,Yg.useSelect)(O=>O(Ca.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:M}=(0,Yg.useDispatch)(Ca.store);(0,fr.useLayoutEffect)(()=>{k&&M("post-only")},[k,M]);let N=(0,fr.useMemo)(()=>({...e,...L,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:v.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:v.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:v.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||v.mode==="interact"}),[e,o,L,v.mode]);return!t||!n?null:(0,zt.jsxs)("div",{ref:_,className:"spacepress-admin-site-editor","data-fixed-page":v.fixed||void 0,"data-editor-mode":v.mode,children:[(0,zt.jsxs)(Nfe,{postType:t,postId:n,settings:N,styles:e.styles,forceDisableBlockTools:o,contentRef:R,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,zt.jsx)(Ofe,{children:(0,zt.jsx)(zY,{canvas:v,page:u,site:f,pageStyles:m,body:h,deck:b,children:(0,zt.jsx)(Dfe,{to:Vfe(t,n,s)})})}),f&&g.map((O,T)=>(0,zt.jsx)(lY,{postId:n,postType:t,slot:O,interact:v.mode==="interact"},n+":"+T)),(0,zt.jsx)(Lfe,{}),!o&&(0,zt.jsx)(XZ,{})]}),v.fixed&&(0,zt.jsx)(hq,{}),v.mode==="interact"&&(0,zt.jsx)(vY,{body:h,exit:v.exit}),(0,zt.jsx)(Afe,{isActive:!o}),o&&r!==null&&(0,zt.jsx)("a",{...I,className:ee("spacepress-admin-site-editor__hyperlink",I.className),"aria-label":(0,du.__)("Edit","spacepress-admin"),ref:C})]})}var fr,hJ,Yg,Ca,du,Bl,zt,Nfe,Afe,Ofe,Lfe,Hfe,bJ,xJ=p(()=>{"use strict";Ne();Kt();$e();wv();fr=c(H(),1),hJ=c(wt(),1),Yg=c(Te(),1),Ca=c($r(),1),du=c(Pe(),1),Bl=c(Qo(),1);Iv();aq();cq();Nv();eY();cY();UY();UT();gi();WZ();Gr();JZ();QZ();tJ();sJ();dJ();mJ();zt=c(E(),1),{Editor:Nfe,FullscreenMode:Afe,BackButton:Ofe,PreferencesModal:Lfe}=Ife(Ca.privateApis);Hfe=(0,fr.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,zt.jsx)(Bfe,{...r,entityEditorPath:n})}return{default:t(e(o))}}),bJ=UZ(Hfe)});function Kg({children:e}){return(0,yJ.jsx)(xo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var yJ,WP=p(()=>{"use strict";ml();yJ=c(E(),1)});import{unlock as Ffe}from"@spacepress-admin/admin-toolkit";function zfe({settings:e,template:t,postType:n,postId:o}){let r=(0,s0.useRef)(null);return(0,Ea.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,Ea.jsx)(Es.BlockContextProvider,{value:{postId:o,postType:n},children:(0,Ea.jsx)(jfe,{value:t,settings:e,children:(0,Ea.jsx)(Es.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,Ea.jsxs)(wJ.Disabled,{children:[(0,Ea.jsx)(Es.__unstableEditorStyles,{styles:e.styles}),(0,Ea.jsx)(Es.BlockList,{renderAppender:!1})]})})})})})}var s0,wJ,Es,Ea,jfe,Ufe,vJ,SJ=p(()=>{"use strict";s0=c(H(),1),wJ=c(et(),1),Es=c(tn(),1);Iv();Ea=c(E(),1),{ExperimentalBlockEditorProvider:jfe}=Ffe(Es.privateApis);Ufe=(0,s0.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(zfe))}}),vJ=Ufe});function $P({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,kJ.jsx)("iframe",{src:t.toString(),title:(0,_J.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var _J,kJ,RJ=p(()=>{"use strict";_J=c(Pe(),1),kJ=c(E(),1)});var EJ=xt((jnt,CJ)=>{"use strict";CJ.exports=window.wp.blockSerializationDefaultParser});function Wfe(e){let t=(0,Ta.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,Ta.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,Ta.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,Ta.createBlock)("core/html",{content:e})]}function TJ(e,t,n){if(!Jg(e))return;let o=(0,a0.select)(GP.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,Ta.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?Wfe(s.originalContent):[s]);(0,a0.dispatch)(GP.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Ta,GP,a0,PJ=p(()=>{"use strict";Ta=c(yi(),1),GP=c(wt(),1),a0=c(Te(),1);b0()});import{unlock as $fe}from"@spacepress-admin/admin-toolkit";function*MJ(e){for(let t of e)yield t,t.innerBlocks&&(yield*MJ(t.innerBlocks))}function qP(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function IJ(e){return e?NJ((0,YP.parse)(e)):void 0}async function NJ(e){let t=[];for(let n of MJ(e))if(n.blockName==="core/navigation"){t.push((0,Fo.resolveSelect)(jo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Fo.resolveSelect)(jo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Fo.resolveSelect)(jo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,Fo.resolveSelect)(jo.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>IJ(qP(r)))):t.push($fe((0,Fo.resolveSelect)(jo.store)).getNavigationFallbackId().then(r=>(0,Fo.resolveSelect)(jo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>IJ(qP(i)))))}else n.blockName==="core/page-list"&&t.push((0,Fo.resolveSelect)(jo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function Gfe(e){if(e)return Promise.allSettled([(0,Fo.resolveSelect)(jo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Fo.resolveSelect)(jo.store).getEntityRecord("root","globalStyles",e)])}async function Xg(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new pu("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,Fo.resolveSelect)(jo.store).getEntityRecord("postType",t,n).then(o=>{let r=qP(o),i=r?(0,YP.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&TJ(t,n,r),NJ(i)}),(0,Fo.resolveSelect)(jo.store).canUser("update",{kind:"root",name:"site"}),(0,Fo.resolveSelect)(jo.store).__experimentalGetCurrentGlobalStylesId().then(Gfe),(0,Fo.resolveSelect)(jo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Fo,jo,YP,pu,KP=p(()=>{"use strict";Fo=c(Te(),1),jo=c(wt(),1),YP=c(EJ(),1);PJ();pu=class extends Error{}});var LJ={};Wt(LJ,{default:()=>OJ});import{privateApis as qfe}from"@wordpress/route";import{unlock as Yfe}from"@spacepress-admin/admin-toolkit";function Xfe(e){return"url"in e?(0,ed.jsx)($P,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,ed.jsx)(vJ,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,ed.jsx)(bJ,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function OJ({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=Kfe({from:e})??{},[o,r]=(0,Zg.useState)(),[i,s]=(0,Zg.useState)({isLoaded:!1,template:[]});if((0,Zg.useEffect)(()=>{let l=!1;return t&&Zfe(t,n).then(u=>{l||s({isLoaded:!0,template:u.template})}).catch(u=>{if(u instanceof pu){l||r(u);return}l||s({isLoaded:!0,template:void 0})}),()=>{l=!0}},[t,n]),o)throw o;if(!t)return null;let{component:a=Xfe,...d}=t;return i.isLoaded?(0,ed.jsx)(a,{...d,template:i.template??[]}):(0,ed.jsx)(Kg,{children:(0,ed.jsx)(AJ.ProgressBar,{})})}var Zg,AJ,ed,Kfe,Zfe,DJ=p(()=>{"use strict";Zg=c(Me(),1),AJ=c(et(),1);xJ();WP();SJ();RJ();KP();ed=c(E(),1),{useLoaderData:Kfe}=Yfe(qfe);Zfe=async(e,t)=>{try{await(t??Xg(e))}catch(o){if(!t||!(o instanceof pu))throw o;await Xg(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var tQ=c(pI(),1),nQ=c(ao(),1);var hI=c(wt(),1),bI=c(Te(),1),xI=c(h0(),1);b0();var yI=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,bI.select)(hI.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let a=i.getEntitiesConfig("postType").some(({baseURL:d,name:l})=>d===r[1]&&Jg(l));return t(a?{...e,path:(0,xI.addQueryArgs)(n,{_embed:"author"})}:e)};var p0=c(H(),1),gr=c(Te(),1),Bot=c(nd(),1);Sr();import{privateApis as Cme}from"@wordpress/route";import{unlock as Eme}from"@spacepress-admin/admin-toolkit";var oI=c(H(),1),GJ=c(nd(),1);Ne();var qJ=c(Pe(),1),eI=c(Te(),1),tI=c(wt(),1);import{privateApis as pme}from"@wordpress/route";import{Page as ume,useColorPreference as fme,unlock as mme}from"@spacepress-admin/admin-toolkit";Ne();var on=c(H(),1);Kt();var l0=c(nd(),1);$e();var Ts=c(et(),1),BJ=c(wt(),1),uu=c(Pe(),1),c0=c(Qo(),1),HJ=c(Gw(),1),Ei=c(Te(),1),d0=c(bo(),1),FJ=c(e2(),1);import{NavigableRegion as Jfe,useColorPreference as Qfe,Page as eme,unlock as tme,EntityValidityProvider as nme,formatDocumentTitle as VJ,useRouterState as ZP,useSiteName as ome}from"@spacepress-admin/admin-toolkit";import{speak as rme}from"@wordpress/a11y";import{privateApis as ime}from"@wordpress/route";var Lc=c(H(),1);ml();var vl=c(Pe(),1),q2=c(Te(),1);$e();to();Ne();Kt();var k$=c(et(),1);$e();var m$=c(H(),1),g$=c(et(),1),h$=c(E(),1);import{privateApis as pce}from"@wordpress/route";import{unlock as uce}from"@spacepress-admin/admin-toolkit";var{createLink:fce}=uce(pce);function mce(e,t){return(0,h$.jsx)(g$.__experimentalItem,{as:"a",ref:t,...e})}var gce=(0,m$.forwardRef)(mce),hce=fce(gce),iv=hce;var v$=c(H(),1);Kt();ml();var av=c(et(),1),S$=c(Pe(),1);$e();Kt();var b$=c(E(),1);function k2({badge:e}){return e==null||e===""?null:(0,b$.jsx)(iE,{children:String(e)})}var _$=c(ae(),1);$e();var sv={home:Ji,dashboard:Ji,page:rl,pages:rl,post:dp,verse:dp,book:op,docs:op,postContent:op,postList:cw,list:cw,listView:Wy,table:mm,database:mm,grid:Qd,image:Ks,media:Ks,brush:nl,calendar:BR,design:nl,settings:tr,cog:tr,gear:tr,clock:vw,location:Gy,star:sp,person:sw,mail:Py,people:il,pin:$C,users:il,plugins:np,postAuthor:sw,comment:Gs,comments:Gs,commentContent:Gs,envelope:Py,store:xc,commerce:xc,cart:xc,products:xc,globe:Ys,globals:Ys,shield:ip,starEmpty:sp,identity:ip,lock:LC,mapMarker:Gy,key:EC,tool:sl,tools:sl,chartBar:ol,analytics:ol,layout:PC,box:OR,archive:Tf,bell:Mf,tag:m5,time:vw,category:dy,code:ky,file:Ny,wordpress:vm,styles:ap,navigation:Zy,payment:ep,paragraph:Qy,"admin-home":Ji,"admin-page":rl,"admin-post":dp,"admin-media":Ks,"admin-comments":Gs,"admin-appearance":nl,"admin-plugins":np,"admin-users":il,"admin-tools":sl,"admin-settings":tr,"admin-generic":tr,"admin-site":Ys,"admin-site-alt3":Ys,"admin-network":Ys,"admin-customizer":ap,"admin-links":Zy,"book-alt":op,"chart-bar":ol,"chart-area":ol,"chart-line":ol,"chart-pie":ol,"editor-code":ky,"editor-table":mm,"grid-view":Qd,"list-view":Wy,"media-document":Ny,"media-archive":Tf,"shield-alt":ip,"wordpress-alt":vm,groups:il,networking:Ys,"products-alt":xc,money:ep,"money-alt":ep,art:nl,category_icon:dy};function x$(e){let t=e.trim();if(t){if(Object.hasOwn(sv,t))return sv[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(sv,n))return sv[n]}}}var bce={dashboard:Ji,settings:tr,"settings-general":tr,"settings-users":il,"settings-reading":Qy,"settings-discussion":Gs,"settings-plugins":np,"settings-tools":sl,"settings-deployments":Tf,"settings-experiments":sl,page:rl,post:dp,plugins:np,attachment:Ks,media:Ks,comment:Gs,comments:Gs,globals:Ys,tools:sl,users:il,"users-identity":ip,classic:vm,finance:ep};function y$(e){for(let[t,n]of Object.entries(bce))e(t,{icon:n})}var is=c(E(),1);function w$(e){return(0,v$.isValidElement)(e)&&(e.type===_$.SVG||e.type==="svg")}function R2(e){if(w$(e))return(0,is.jsx)(pt,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,is.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=x$(e);if(w$(t))return(0,is.jsx)(pt,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,is.jsx)(av.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function lv(){return(0,is.jsx)(pt,{icon:(0,S$.isRTL)()?qR:XR})}function gl({icon:e,badge:t,trailing:n,children:o}){return(0,is.jsxs)(xo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[R2(e),(0,is.jsx)(av.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,is.jsx)(k2,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var _p=c(E(),1);function $m({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),a=(0,_p.jsx)(gl,{icon:t,badge:o,children:n});return s?(0,_p.jsxs)(k$.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:ee("spacepress-admin-sidebar-navigation-item",e),children:[a,i&&(0,_p.jsx)(pt,{icon:PR,size:20})]}):(0,_p.jsx)(iv,{to:r,className:ee("spacepress-admin-sidebar-navigation-item",e),children:a})}Ne();var R$=c(et(),1);var cv=c(E(),1);function C2({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=a=>{a.preventDefault(),i({id:t,direction:"forward"})};return(0,cv.jsx)(R$.__experimentalItem,{className:ee("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,cv.jsx)(gl,{icon:n,badge:r,trailing:(0,cv.jsx)(lv,{}),children:o})})}Ne();var C$=c(H(),1);Kt();var kp=c(et(),1);$e();var E$=c(Qo(),1),T$=c(Te(),1);to();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var oa=c(E(),1),xce=.2;function E2({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let a=(0,T$.useSelect)(u=>u(Oe).getMenuItems(),[]),d=(0,C$.useMemo)(()=>a.filter(u=>u.parent===t),[a,t]),l=(0,E$.useReducedMotion)();return(0,oa.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,oa.jsx)(kp.__experimentalItem,{className:ee("spacepress-admin-sidebar-navigation-item",e),onClick:u=>{u.preventDefault(),u.stopPropagation(),s()},onMouseDown:u=>u.preventDefault(),children:(0,oa.jsx)(gl,{icon:n,badge:r,trailing:(0,oa.jsx)(pt,{icon:WR,className:ee("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,oa.jsx)(kp.__unstableAnimatePresence,{initial:!1,children:i&&(0,oa.jsx)(kp.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:l?0:xce,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((u,f)=>(0,oa.jsx)($m,{to:u.to,badge:u.badge,icon:u.icon,children:u.label},f))})})]})}var dv=c(E(),1);function T2({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,dv.jsx)(iv,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,dv.jsx)(gl,{icon:n,badge:r,trailing:(0,dv.jsx)(lv,{}),children:o})})}Kt();ml();var Rp=c(et(),1),pv=c(Pe(),1);$e();var I$=c(Qo(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var hl=c(E(),1);import{useNavigate as yce}from"@wordpress/route";var wce=.3,P$=e=>({x:e==="forward"?100:-100,opacity:0}),vce={initial:P$,animate:{x:0,opacity:1},exit:P$};function P2({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:a}){let d=(0,pv.isRTL)()?Lf:gc,l=(0,I$.useReducedMotion)(),u=yce(),f=async m=>{m.preventDefault(),await u({to:r?.to??""}),a({id:i,direction:"backward"})};return(0,hl.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,hl.jsx)(Rp.__unstableAnimatePresence,{initial:!1,children:(0,hl.jsxs)(Rp.__unstableMotion.div,{custom:o,variants:vce,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:l?0:wce,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,hl.jsxs)(xo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,hl.jsx)(it,{icon:d,onClick:f,label:(0,pv.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,hl.jsx)(Rp.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},s)})})}Kt();ml();var M$=c(et(),1);$e();var Gm=c(Pe(),1),N$=c(Me(),1),A$=c(Te(),1),O$=c(wt(),1);to();import{Link as Sce}from"@wordpress/route";import{unlock as _ce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var Tn=c(E(),1),{Menu:Nc}=_ce(M$.privateApis);function kce(){let{currentUser:e,logoutUrl:t}=(0,A$.useSelect)(i=>{let{getCurrentUser:s}=i(O$.store),{getDashboardContext:a}=i(Oe);return{currentUser:s(),logoutUrl:a().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,N$.useState)();return(0,Tn.jsx)(Mc.Provider,{delay:0,children:(0,Tn.jsxs)(Mc.Root,{children:[(0,Tn.jsxs)(Nc,{onOpenChange:()=>{},children:[(0,Tn.jsx)(Nc.TriggerButton,{render:(0,Tn.jsx)(Mc.Trigger,{"aria-label":(0,Gm.__)("Account","spacepress-admin"),render:(0,Tn.jsx)(eo,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,Tn.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,Tn.jsx)(pt,{size:22,icon:rC})})}),(0,Tn.jsxs)(Nc.Popover,{children:[(0,Tn.jsx)(Nc.Item,{render:(0,Tn.jsx)(Sce,{to:"/profile"}),children:(0,Tn.jsx)(Nc.ItemLabel,{children:(0,Gm.__)("Profile","spacepress-admin")})}),(0,Tn.jsx)(Nc.Item,{render:(0,Tn.jsx)("a",{href:t}),children:(0,Tn.jsx)(Nc.ItemLabel,{children:(0,Gm.__)("Log out","spacepress-admin")})})]})]}),(0,Tn.jsx)(Mc.Popup,{children:(0,Gm.__)("Account","spacepress-admin")})]})})}var L$=kce;Ne();Kt();var mv=c(Te(),1),yl=c(Pe(),1),sG=c(wt(),1),aG=c(uv(),1);$e();var Pp=c(B$(),1),lG=c(Gw(),1),z2=c(h0(),1);Ym();import{SiteIconLink as Vce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var ss=c(E(),1),Bce={displayShortcut:Pp.displayShortcut.primary("k"),ariaKeyShortcut:Pp.rawShortcut.primary("k"),label:Pp.shortcutAriaLabel.primary("k")};function Hce(){let{homeUrl:e,siteTitle:t}=(0,mv.useSelect)(a=>{let{getEntityRecord:d}=a(sG.store),l=d("root","__unstableBase");return{homeUrl:l?.home,siteTitle:!l?.name&&l?.url?(0,z2.filterURLForDisplay)(l?.url):l?.name}},[]),{open:n}=(0,mv.useDispatch)(lG.store),o=(0,yl.__)("Open command palette","spacepress-admin"),r=xl(),i,s;return r?r==="/"?(i={href:F2(e,r),"aria-label":(0,yl.__)("Back to site","spacepress-admin")},s=(0,yl.__)("\u2190 Back to site","spacepress-admin")):(i={href:F2(e,r),"aria-label":(0,yl.sprintf)((0,yl.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,z2.filterURLForDisplay)(e):"/"),(0,ss.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,ss.jsx)(Vce,{to:"/","aria-label":(0,yl.__)("Go to the Dashboard","spacepress-admin")}),(0,ss.jsx)(km,{...i,className:ee("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,ss.jsxs)("span",{children:[(0,ss.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,aG.decodeEntities)(t)}),(0,ss.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,ss.jsx)(Br,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,ss.jsx)(it,{variant:"minimal",tone:"neutral",icon:bc,onClick:()=>n(),size:"compact",label:o,shortcut:Bce})})]})}var cG=Hce;var Km=c(H(),1),uG=c(Te(),1);to();import{useMatches as jce}from"@spacepress-admin/admin-toolkit";var dG=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},Fce=(e,t,n)=>{if(!n||n===e)return!1;let o=dG(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},gv=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=dG(e),r=null,i=0;for(let s of t)s.to&&Fce(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Ip=(e,t)=>e?t.find(n=>n.id===e):void 0,U2=(e,t)=>{let n=Ip(Ip(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:U2(n.id,t)},pG=(e,t)=>{let n=Ip(Ip(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},W2=(e,t)=>{let n=Ip(e,t);if(n)return n.parent_type==="submenu"?n.id:W2(Ip(n.parent,t)?.id,t)};var zce=(e,t)=>{if(e)return e.parent_type==="drilldown"?U2(e.id,t):W2(e.id,t)},$2=(e,t)=>{let n=gv(e,t);return[zce(n,t),pG(n?.id,t)]};function fG(){let e=jce(),t=(0,uG.useSelect)(a=>a(Oe).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,Km.useState)(()=>$2(n,t)[0]),[i,s]=(0,Km.useState)(()=>$2(n,t)[1]);return(0,Km.useEffect)(()=>{let[a,d]=$2(n,t);r(a),s(d)},[n,t]),[o,r,i,s]}Kt();var gG=c(et(),1);$e();var wl=c(Pe(),1);import{Link as Uce}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var fi=c(E(),1),Wce={info:RC,warning:FR,star:p5,bell:Mf},mG={primary:"solid",secondary:"outline",link:"minimal"},$ce={info:(0,wl.__)("Information","spacepress-admin"),warning:(0,wl.__)("Warning","spacepress-admin"),urgent:(0,wl.__)("Urgent","spacepress-admin"),error:(0,wl.__)("Error","spacepress-admin")},Gce={info:"info",warning:"warning",urgent:"error",error:"error"};function hG({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?Wce[e.icon]:void 0,n=e.action?.style&&mG[e.action.style]?mG[e.action.style]:"outline";return(0,fi.jsx)(gG.Notice,{status:Gce[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,fi.jsxs)(Br,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,fi.jsx)(pt,{icon:t,size:24,"aria-label":(0,wl.sprintf)((0,wl.__)("%s notification","spacepress-admin"),$ce[e.severity]||e.severity)}),(0,fi.jsxs)(Br,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,fi.jsxs)(Br,{direction:"column",children:[(0,fi.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,fi.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,fi.jsx)(eo,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,fi.jsx)(Uce,{to:e.action.url}),children:e.action.text})]})]})})}var bG=c(H(),1);ml();var hv=c(Pe(),1),bv=c(et(),1),Oc=c(E(),1);import{Page as qce}from"@spacepress-admin/admin-toolkit";var sa=class extends bG.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,Oc.jsx)(qce,{title:(0,hv.__)("Something went wrong","spacepress-admin"),children:(0,Oc.jsxs)(xo,{direction:"column",gap:4,align:"flex-start",children:[(0,Oc.jsx)("div",{style:{width:"100%"},children:(0,Oc.jsx)(bv.Notice,{status:"error",isDismissible:!1,children:(0,hv.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Oc.jsx)(bv.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,hv.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var xv=c(H(),1);Kt();var xG=c(Te(),1),yv=c(Pe(),1),yG=c(et(),1);to();var mn=c(E(),1);import{Link as Yce,useNavigate as Kce}from"@wordpress/route";import{unlock as Xce}from"@spacepress-admin/admin-toolkit";var{Menu:zr}=Xce(yG.privateApis);function wG(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function vG(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!wG(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function Zce(e){if(!(e.callback||!e.to))return wG(e)?(0,mn.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,mn.jsx)(Yce,{to:e.to})}function Jce(e,t){return(0,mn.jsx)(zr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:vG(e,t),children:e.label?(0,mn.jsx)(zr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function Qce(e,t){return(0,mn.jsxs)(xv.default.Fragment,{children:[(0,mn.jsx)(zr.Separator,{}),(0,mn.jsxs)(zr.Group,{children:[e.label&&(0,mn.jsx)(zr.GroupLabel,{children:e.label}),G2(e.children,t)]})]},`group-${e.id}`)}function ede(e,t){return(0,mn.jsxs)(zr,{children:[(0,mn.jsx)(zr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,mn.jsx)(zr.ItemLabel,{children:e.label})}),(0,mn.jsx)(zr.Popover,{children:G2(e.children,t)})]},`submenu-${e.id}`)}function G2(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?Qce({...n,children:o},t):ede({...n,children:o},t):Jce(n,t)})}function tde({icon:e,item:t}){let[n,o]=(0,xv.useState)(!1),r=vG(t),i=s=>{let a=r(s);if(a instanceof Promise)return o(!0),a.finally(()=>{o(!1)})};return(0,mn.jsx)(it,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,yv.sprintf)((0,yv.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:Zce(t)})}function nde({parent:e,icon:t,label:n}){let o=(0,xG.useSelect)(s=>s(Oe).getMetaMenuItems(e),[e]),r=o.length,i=Kce();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,mn.jsx)(tde,{icon:t,item:o[0]}):(0,mn.jsxs)(zr,{children:[(0,mn.jsx)(zr.TriggerButton,{render:(0,mn.jsx)(it,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,mn.jsx)(zr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:G2(o,i)})]})}var SG=nde;var en=c(E(),1),_G=["home","content","commerce","data","site","extensions"],kG={content:(0,vl.__)("Content","spacepress-admin"),commerce:(0,vl.__)("Commerce","spacepress-admin"),data:(0,vl.__)("Data","spacepress-admin"),site:(0,vl.__)("Manage","spacepress-admin"),extensions:(0,vl.__)("Extensions","spacepress-admin"),system:(0,vl.__)("System","spacepress-admin")};function ode(e,t){return t||(e in kG?kG[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function rde(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let a=(i.section?.trim()||"home").toLowerCase();if(!n.has(a)){let d=a==="home"?null:ode(a,i.sectionLabel);n.set(a,{key:a,label:d,items:[]}),!_G.includes(a)&&a!=="system"&&o.push(a)}n.get(a).items.push(i)}return[..._G,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function ide(){let e=(0,q2.useSelect)(b=>b(Oe).getCurrentNudge(),[]),[t,n]=(0,Lc.useState)(),[o,r,i,s]=fG(),a=(0,q2.useSelect)(b=>b(Oe).getMenuItems(),[]),d=(0,Lc.useMemo)(()=>a.find(b=>b.id===o),[a,o]),l=d?`${d.parent_type}-${d.id}`:"root",u=({id:b,direction:x})=>{n(x),r(b)},f=b=>{s(i===b?void 0:b)},m=(0,Lc.useMemo)(()=>a.filter(b=>b.parent===o),[a,o]),g=(0,Lc.useMemo)(()=>d?.parent!==void 0?a.find(({id:b})=>b===d.parent):a[0],[d,a]),h=b=>b.parent_type==="dropdown"?(0,en.jsx)(E2,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>f(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,en.jsx)(C2,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:u,children:b.label},b.id):b.parent_type==="submenu"?(0,en.jsx)(T2,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:u,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,en.jsx)($m,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),y=(0,Lc.useMemo)(()=>d?null:rde(m),[d,m]);return(0,en.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,en.jsx)(cG,{}),(0,en.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,en.jsx)(P2,{isRoot:!d,title:d?d.label:"",backMenuItem:g,backLevelId:d?.parent&&g?.id,animationDirection:t,navigationKey:l,onNavigate:u,content:y?(0,en.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:y.map(b=>(0,en.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,en.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,en.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,en.jsx)("div",{role:"list",children:m.map(h)})})}),e&&(0,en.jsx)(sa,{children:(0,en.jsx)(hG,{nudge:e})}),(0,en.jsx)(xo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,en.jsxs)(xo,{direction:"row",align:"center",justify:"space-between",children:[(0,en.jsx)(L$,{}),(0,en.jsx)(xo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,en.jsx)(SG,{parent:"wp-logo",icon:Yf,label:(0,vl.__)("Help","spacepress-admin")})})]})})]})}var Y2=ide;var Vc=c(Gw(),1),Bc=c(Me(),1),Np=c(Pe(),1);wv();var vv=c(Te(),1);import{useNavigate as ade}from"@wordpress/route";to();function lde(){let e=ade(),t=(0,vv.useSelect)(o=>o(Oe).getMenuItems(),[]);return{commands:(0,Bc.useMemo)(()=>{let o=new Map,r=new Map;for(let a of t)o.has(a.id)||o.set(a.id,a),a.parent&&!a.parent_type&&!r.has(a.parent)&&r.set(a.parent,a);let i=a=>{let d=a.parent?o.get(a.parent):void 0;return d?i(d).concat([a.label]):[a.label]},s=" "+(0,Np._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(a=>!a.parent_type||r.has(a.id)).map(a=>({name:`spacepress-admin/navigate-${a.id}`,label:(0,Np.sprintf)((0,Np.__)("Go to %s","spacepress-admin"),i(a).join(s)),icon:R2(a.icon)??void 0,callback:({close:d})=>{let l=a.parent_type?r.get(a.id):void 0,u=l?l.to:a.to;/^https?:\/\//i.test(u)||u.startsWith("//")?window.location.assign(u):e({to:u}),d()}}))},[t,e])}}function EG(){return(0,Vc.useCommandLoader)({name:"spacepress-admin/navigate",hook:lde}),null}function TG(){let e=(0,vv.useRegistry)(),t=Mp(),n=(0,Bc.useRef)(!1);(0,Bc.useLayoutEffect)(()=>CG(()=>{n.current=!0,e.dispatch(Vc.store).open()}),[e]),(0,Bc.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Vc.store).isOpen()?n.current||(e.dispatch(Vc.store).close(),Dc("palette")):n.current=!1},Vc.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var Sv=c(Te(),1),PG="core",Z2=!1;async function J2(){if(!Z2){Z2=!0;try{await(0,Sv.resolveSelect)(PG).getPostTypes({per_page:-1})}catch{Z2=!1}}}function cde(){try{let t=(0,Sv.select)(PG)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var dde=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function pde(e,t){let n=t.filter(o=>o.slug!=="product");return dde.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function ude(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function fde(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=ude(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function Q2(e,t){try{let n=cde(),o=e.flatMap(i=>pde(i.path,n));return{menuItems:fde(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}to();var eT=c(Me(),1);ia();var IG=c(Te(),1),MG=c(wt(),1);import{useEntityValidity as mde}from"@spacepress-admin/admin-toolkit";function _v(){let{isEntityValid:e,documentChanges:t}=mde(),n=(0,IG.useSelect)(i=>i(MG.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function tT(){let{isDirty:e}=_v();return(0,eT.useEffect)(()=>{X$(e)},[e]),(0,eT.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Ap=c(H(),1);import{unlock as gde}from"@spacepress-admin/admin-toolkit";import{privateApis as hde}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var nT=c(E(),1),{useRouterState:bde}=gde(hde),xde=150;function oT(){let{isLoading:e,isTransitioning:t}=bde({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,Ap.useState)(0),[r,i]=(0,Ap.useState)(!1);return(0,Ap.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},xde);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Ap.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(a=>a>=90?a+.5:a>=70?a+1:a+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,nT.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,nT.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}ia();Kt();ml();var dT=c(wt(),1),Hc=c(Te(),1),zG=c(Ia(),1),Ur=c(Pe(),1);$e();var UG=c(bo(),1),ls=c(H(),1);import{errorMessage as Sde,getNoticeFromSettledResults as _de,saveDirtyEntitiesSettled as kde,useBlocker as Rde,useRouter as Cde}from"@spacepress-admin/admin-toolkit";gi();var Wr=c(E(),1),Ede={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function pT(){let e=Cde(),t=(0,Hc.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=_v(),{clearEntityRecordEdits:s}=(0,Hc.useDispatch)(dT.store),{createErrorNotice:a}=(0,Hc.useDispatch)(UG.store),d=(0,Hc.useSelect)(I=>i.some(P=>I(dT.store).isSavingEntityRecord(P.kind,P.name,P.key)),[i]),[l,u]=(0,ls.useState)(!1),f=(0,ls.useRef)(!1),m=(0,ls.useRef)(!1),g=(0,ls.useRef)(i),h=(0,ls.useRef)(o);h.current=o;let y=(0,ls.useRef)(!1);y.current=n&&!r?.dirty;let b=l||d||!!r?.saving,x=Rde({shouldBlockFn:({current:I,next:P})=>h.current&&I.pathname!==P.pathname&&!(y.current&&DG(I.pathname,P.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,ls.useEffect)(()=>e.subscribe("onResolved",({toLocation:I})=>{if(LG(I.pathname)||BG(),!!m.current){for(let P of g.current)P.key!==void 0&&s(P.kind,P.name,P.key);m.current=!1,g.current=[]}}),[s,e]);let w=n?(0,Ur.__)("Save changes before leaving?","spacepress-admin"):(0,Ur.__)("Fix errors before leaving?","spacepress-admin"),_=n?(0,Ur.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,Ur.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),v=(0,Ur.__)("Discard changes","spacepress-admin"),S=n?lT()?(0,Ur.__)("Save Version","spacepress-admin"):(0,Ur.__)("Save changes","spacepress-admin"):(0,Ur.__)("Continue editing","spacepress-admin"),R=I=>void a(I,{...Ede,icon:(0,Wr.jsx)(pt,{icon:fC})}),C=()=>{m.current=!1,g.current=[],x.reset?.()};return x.status==="blocked"?(0,Wr.jsx)(ea.Root,{open:!0,title:w,onOpenChange:I=>{I||C()},children:(0,Wr.jsxs)(ea.Popup,{children:[(0,Wr.jsxs)(ea.Header,{children:[(0,Wr.jsx)(ea.Heading,{}),(0,Wr.jsx)(ea.CloseIcon,{})]}),(0,Wr.jsx)("p",{children:_}),(0,Wr.jsxs)(ea.Footer,{children:[(0,Wr.jsx)(eo,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{m.current=!0,g.current=[...i],(0,zG.doAction)("spAdmin.unsavedChangesDiscarded"),x.proceed()},children:v}),(0,Wr.jsx)(eo,{loading:n&&b,disabled:b,loadingAnnouncement:(0,Ur.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){C();return}if(!f.current){f.current=!0,u(!0),m.current=!1,g.current=[];try{let I=lT();if(I){await I()&&x.proceed();return}let P=await kde({registry:t,dirtyEntityRecords:i});if(r?.dirty&&P.push(...await Promise.allSettled([r.save()])),P.every(k=>k.status==="fulfilled")){x.proceed();return}let L=_de({results:P,messages:{error:(0,Ur.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});L.kind==="error"&&R(L.message)}catch(I){R(Sde(I,(0,Ur.__)("Unable to save changes.","spacepress-admin")))}finally{f.current=!1,u(!1)}}},children:S})]})]})}):null}var Xe=c(E(),1),sme=(0,on.lazy)(()=>import("@spacepress-admin/ai-agent")),ame=(0,on.lazy)(()=>Promise.resolve().then(()=>(DJ(),LJ))),{Outlet:XP,useLoaderData:jJ}=tme(ime),lme=.2,fu=(0,on.createContext)("");function cme(e){let t=(0,on.useRef)(!1),n=ZP({select:m=>m.location.pathname}),o=jJ({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=ome(),a=typeof r=="string"?r:void 0,{labels:d,menuItems:l}=(0,Ei.useSelect)(m=>({labels:!a&&i?m(BJ.store).getPostType(i)?.labels:void 0,menuItems:m(Oe).getMenuItems()}),[a,i]),{fullTitle:u,leafTitle:f}=(0,on.useMemo)(()=>{let m=a;!m&&i&&(m=n.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=gv(n,l);if(m){let y=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:VJ(m,y,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.parent?l.find(y=>y.id===g.parent)?.label:void 0;return{fullTitle:VJ(g.label,h,s),leafTitle:g.label}},[n,a,i,d,l,s]);(0,on.useLayoutEffect)(()=>{u&&(document.title=u)},[u]),(0,on.useEffect)(()=>{f&&K$(f)},[f]),(0,on.useEffect)(()=>{if(!t.current){t.current=!0;return}f&&rme(f,"assertive")},[f])}function dme(){let e=(0,Ei.useSelect)(b=>b(Oe).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Qfe(),n=(0,c0.useViewportMatch)("medium","<"),[o,r]=(0,on.useState)(!1),i=(0,Ts.__unstableUseNavigateRegions)(),s=(0,c0.useReducedMotion)(),a=ZP({select:b=>String(b.matches.at(-1)?.routeId??"")}),d=ZP({select:b=>b.location.pathname});cme(a),EG(),TG();let{createErrorNotice:l}=(0,Ei.useDispatch)(d0.store);function u(b){l((0,uu.sprintf)((0,uu.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:f}=jJ({from:a})??{};(0,on.useEffect)(()=>{r(!1)},[d,n]);let m=ui(),g=f?.isPreview&&n&&!m;(0,on.useEffect)(()=>{Y$(d)},[d]),(0,on.useEffect)(()=>{if(!e)return;let b=!0,x;return J2(),import("@spacepress-admin/ai-agent").then(({store:w})=>{b&&(x=w,(0,Ei.dispatch)(w).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>Q2((0,Ei.select)(Oe).getRoutes(),(0,Ei.select)(Oe).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,x&&(0,Ei.dispatch)(x).removeContextEntry("sitemap")}},[e]);let h=(0,Xe.jsx)(it,{variant:"minimal",tone:"neutral",icon:VC,onClick:()=>r(!0),label:(0,uu.__)("Open sidebar","spacepress-admin"),size:"compact"}),y={type:"tween",duration:s?0:lme,ease:"easeOut"};return(0,Xe.jsx)(Ts.SlotFillProvider,{children:(0,Xe.jsxs)(nme,{children:[(0,Xe.jsxs)(l0.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Xe.jsx)(oT,{}),(0,Xe.jsxs)(l0.ThemeProvider,{color:t.sidebar,children:[n&&!m&&(0,Xe.jsx)(eme.SidebarToggleFill,{children:h}),(0,Xe.jsx)(tT,{}),(0,Xe.jsx)(pT,{}),(0,Xe.jsx)(HJ.CommandMenu,{}),(0,Xe.jsx)(d0.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Xe.jsx)("div",{...i,ref:i.ref,className:ee("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":f&&!f.isPreview,"is-canvas-compact":f?.size==="compact"}),children:(0,Xe.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Xe.jsx)(Ts.__unstableAnimatePresence,{children:n&&o&&(0,Xe.jsx)(Ts.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:y,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,Xe.jsx)(Ts.__unstableAnimatePresence,{children:n&&o&&!m&&(0,Xe.jsx)(Ts.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:y,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Xe.jsx)(Y2,{})})}),!n&&!m&&(0,Xe.jsx)(Jfe,{ariaLabel:(0,uu.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Xe.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Xe.jsx)(Y2,{})})}),(0,Xe.jsx)(fu.Provider,{value:"base",children:(0,Xe.jsx)(XP,{})}),(0,Xe.jsx)(fu.Provider,{value:"stage",children:(0,Xe.jsx)(XP,{})}),(0,Xe.jsx)(fu.Provider,{value:"inspector",children:(0,Xe.jsx)(XP,{})}),f&&(0,Xe.jsx)(l0.ThemeProvider,{color:t.app,children:(0,Xe.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,Xe.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,Xe.jsx)("div",{className:ee("spacepress-admin-layout__canvas",{"is-full-canvas":!f.isPreview,"has-mobile-drawer":g}),children:(0,Xe.jsx)(sa,{children:(0,Xe.jsx)(on.Suspense,{fallback:null,children:(0,Xe.jsx)(ame,{currentRouteId:a})})})})]})})]})})]})]}),(0,Xe.jsx)(FJ.PluginArea,{onError:u}),e&&(0,Xe.jsx)(sa,{children:(0,Xe.jsx)(on.Suspense,{fallback:null,children:(0,Xe.jsx)(sme,{})})})]})})}var JP=dme;WP();KP();function zJ(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Ep();ia();Ym();var mr=c(E(),1),{createRootRoute:gme,createRoute:UJ,createRouter:hme,createLazyRoute:bme,createBrowserHistory:YJ,useLoaderData:xme,parseHref:KJ}=mme(pme),mu=e=>import(e);function nI({children:e,wrapperClassname:t}){let{themeColorSettings:n}=fme();return(0,mr.jsx)(GJ.ThemeProvider,{color:n.app,children:(0,mr.jsx)("div",{className:ee("spacepress-admin-layout__surface",t),children:(0,mr.jsx)(sa,{children:e})})})}function yme(){let e=(0,oI.useContext)(fu);if(!e)return(0,mr.jsx)(JP,{});if(e==="stage")return(0,mr.jsx)(nI,{wrapperClassname:"is-stage",children:(0,mr.jsx)(ume,{children:(0,mr.jsx)(Kg,{children:(0,mr.jsx)("h1",{children:(0,qJ.__)("Route not found","spacepress-admin")})})})})}var QP=gme({component:JP,loader:async()=>{await Promise.all([(0,eI.resolveSelect)(tI.store).getEntityRecord("root","__unstableBase"),(0,eI.resolveSelect)(tI.store).getCurrentUser()])}});function WJ(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,a;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(a=Xg(s),a.catch(()=>{})));let d=i?await i:!0;await Promise.all(o);let l;if(r)try{l=await r}catch{}return{canvas:s,canvasLoaded:a,inspector:d,title:l}}}function wme(e,t){return function(){let{inspector:o}=xme({from:e})??{};switch((0,oI.useContext)(fu)){case"inspector":return t.inspector&&o?(0,mr.jsx)(nI,{wrapperClassname:"is-inspector",children:(0,mr.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,mr.jsx)(nI,{wrapperClassname:"is-stage",children:(0,mr.jsx)(t.stage,{})}):null}return null}}var $J=({search:e})=>({search:e});function vme(e,t,n){return n?e.lazy(()=>mu(n).then(o=>bme(t)({component:wme(t,o)}))):e}var Sme=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?UJ({getParentRoute:()=>QP,loaderDeps:$J,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await mu(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await mu(o);if(s)return WJ({...n,...s})(i)}}):UJ({getParentRoute:()=>QP,loaderDeps:$J,path:n.path,loader:WJ(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return vme(r,n.path,n.content_module)});return QP.addChildren(t)};function XJ(e){let t=xl();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),Cp(n)}function _me(e){return YJ({parseLocation:()=>{let t=new URL(window.location.href),n=j2(L2(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return KJ(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of O2())o.set(r,i);return XJ(`${window.location.pathname}?${o}`)}})}function kme(){let e=ui();return YJ({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=j2(e?L2(t):t);return KJ(n,window.history.state)},createHref:e?q$:XJ})}function Rme(e){if(!xl())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,fv(i),s),e.replace=(r,i,s)=>o(r,fv(i),s),e}var ZJ=(e=[])=>{let t=Sme(e),{mountPath:n}=Ac(),o=zJ(window.location.pathname,n)==="browser"?kme():_me(n),r=Rme(o);return hme({context:{returnPath:xl()},history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:yme,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Ep();ia();Ym();to();var JJ=c(Te(),1);to();var eQ=c(E(),1);function QJ(){let t=(0,JJ.useSelect)(r=>r(Oe).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,eQ.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var gu=c(E(),1),{RouterProvider:Tme}=Eme(Cme);nQ.default.use(yI);function Pme(){let e=(0,gr.useSelect)(n=>n(Oe).getRoutes(),[]),t=(0,p0.useMemo)(()=>ZJ(e),[e]);return(0,gu.jsx)(Tme,{router:t})}async function Ime(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let a=r??{};eG(a),Z$(a),iG(a),e=await Promise.all(e.map(async l=>{if(l.route_module&&l.before_load){let{route:u}=await mu(l.route_module);return{...l,...u}}return l})),e.forEach((0,gr.dispatch)(Oe).registerRoute),t.forEach(l=>{(0,gr.dispatch)(Oe).registerMenuItem(l.id,l)}),n.forEach(l=>{(0,gr.dispatch)(Oe).registerSiteHubHelpMenuItem(l.id,l)}),y$((0,gr.dispatch)(Oe).updateMenuItem),o?.length&&await Promise.all(o.map(async l=>{try{let u=await mu(l);typeof u.init=="function"&&await u.init()}catch(u){console.error(`Failed to load init module ${l}:`,u)}})),r?.dashboard_widget_types&&(0,gr.dispatch)(Oe).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,gr.dispatch)(Oe).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,gr.dispatch)(Oe).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,tQ.createRoot)(s);return d.render((0,gu.jsxs)(p0.StrictMode,{children:[(0,gu.jsx)(Pme,{}),(0,gu.jsx)(QJ,{})]})),()=>{d.unmount();for(let l of e)(0,gr.dispatch)(Oe).unregisterRoute(l.path);for(let l of t)(0,gr.dispatch)(Oe).unregisterMenuItem(l.id);for(let l of n)(0,gr.dispatch)(Oe).unregisterSiteHubHelpMenuItem(l.id)}}var Mme=Ime;var Ps=c(Te(),1);to();function Nme(e,t){(0,Ps.dispatch)(Oe).updateMenuItem(e,t)}function Ame(e){(0,Ps.dispatch)(Oe).unregisterSiteHubHelpMenuItem(e)}function Ome(e){(0,Ps.dispatch)(Oe).setNudges(e)}function Lme(e){(0,Ps.dispatch)(Oe).registerDashboardNotice(e)}function Dme(e){(0,Ps.dispatch)(Oe).unregisterDashboardNotice(e)}function Vme(e,t){(0,Ps.dispatch)(Oe).updateDashboardNotice(e,t)}function Bme(e){(0,Ps.dispatch)(Oe).registerModal(e)}function Hme(e){(0,Ps.dispatch)(Oe).unregisterModal(e)}function Fme(e){(0,Ps.dispatch)(Oe).setDashboardContext(e)}to();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Ep();ia();export{Q2 as buildSitemapData,Mme as init,ui as isEmbedded,J2 as preloadSitemapData,Lme as registerDashboardNotice,Bme as registerModal,Fme as setDashboardContext,Ome as setNudges,Ac as siteConfig,Oe as store,Dme as unregisterDashboardNotice,Hme as unregisterModal,Ame as unregisterSiteHubHelpMenuItem,Vme as updateDashboardNotice,Nme as updateMenuItem};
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
