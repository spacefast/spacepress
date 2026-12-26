import '__i18n__';
var YJ=Object.create;var a0=Object.defineProperty;var KJ=Object.getOwnPropertyDescriptor;var XJ=Object.getOwnPropertyNames;var ZJ=Object.getPrototypeOf,JJ=Object.prototype.hasOwnProperty;var u=(e,t)=>()=>(e&&(t=e(e=0)),t);var bt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),zt=(e,t)=>{for(var n in t)a0(e,n,{get:t[n],enumerable:!0})},QJ=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of XJ(t))!JJ.call(e,r)&&r!==n&&a0(e,r,{get:()=>t[r],enumerable:!(o=KJ(t,r))||o.enumerable});return e};var l=(e,t,n)=>(n=e!=null?YJ(ZJ(e)):{},QJ(t||!e||!e.__esModule?a0(n,"default",{value:e,enumerable:!0}):n,e));var vr=bt((Cme,eI)=>{"use strict";eI.exports=window.ReactDOM});var nI=bt(l0=>{"use strict";var tI=vr();l0.createRoot=tI.createRoot,l0.hydrateRoot=tI.hydrateRoot;var Eme});var ao=bt((Pme,oI)=>{"use strict";oI.exports=window.wp.apiFetch});var yt=bt((Ime,rI)=>{"use strict";rI.exports=window.wp.coreData});var Pe=bt((Nme,iI)=>{"use strict";iI.exports=window.wp.data});var c0=bt((Mme,sI)=>{"use strict";sI.exports=window.wp.url});function $g(e){return e!=="attachment"&&!e.startsWith("wp_")}var d0=u(()=>{"use strict"});var B=bt((Dme,pI)=>{"use strict";pI.exports=window.React});var ed=bt((Vme,uI)=>{"use strict";uI.exports=window.wp.theme});var Ta=bt((Bme,fI)=>{"use strict";fI.exports=window.wp.hooks});function Ts(e){return p0.add(e),()=>{p0.delete(e)}}function gI(e){return u0.add(e),()=>{u0.delete(e)}}function nd(e){let t=e.key===Es?{tab:td,...Ti}:{tab:td,away:!0,versions:Ti.versions};e.awareness.setLocalState({...e.awareness.getLocalState(),editorState:{selection:e.key===Es?e.selection:qg,spacepress:t}})}function eQ({objectType:e,objectId:t,ydoc:n,awareness:o,flushLocalUpdates:r,Y:i}){let s=/^postType\/(.+)$/.exec(e)?.[1];if(!s||t===null||!o)return;let a=`${s}/${t}`;if(Pa.get(a)?.doc===n)return Pa.get(a);let d={key:a,Y:i,doc:n,awareness:o,flush:r??(()=>{}),selection:qg,changes:0,leave:()=>{}},c=o.setLocalStateField.bind(o);return o.setLocalStateField=(p,f)=>{if(p!=="editorState")return c(p,f);a===Es&&(d.selection=f?.selection??qg,nd(d))},o.on("change",gu),n.on("afterTransaction",({origin:p,changed:f})=>{if(f.size&&d.changes++,p instanceof i.UndoManager&&f.size)for(let m of u0)m(a)}),Pa.set(a,d),nd(d),gu(),d}function g0(e){if(e===Es)return;let t=Yo(Es);Es=e,Ti={versions:Ti.versions};for(let n of[t,Yo(e)])n&&(n.selection=qg,nd(n));gu()}function h0(e){Ti={...Ti,...e};let t=Yo(Es);t&&nd(t)}function b0(){Ti={...Ti,versions:Date.now()};for(let e of Pa.values())nd(e)}function hI(){Ti={...Ti,notes:Date.now()};let e=Yo(Es);e&&nd(e)}async function bI(){let e=()=>Array.from(Pa.values()).reduce((n,o)=>(o.flush(),n+o.changes),0),t=performance.now()+4e3;for(let n=e();performance.now()<t;){await new Promise(r=>setTimeout(r,30));let o=e();if(o===n)return!0;n=o}return!1}function xI(e){let t=Pa.get(e);if(!t)return;let{Y:n,doc:o}=t;t.flush();let r=new n.Doc;n.applyUpdateV2(r,n.encodeStateAsUpdateV2(o));let i=n.encodeStateAsUpdateV2(r);r.destroy();let s="";for(let a=0;a<i.length;a+=8192)s+=String.fromCharCode(...i.subarray(a,a+8192));return JSON.stringify({document:btoa(s),updateId:Math.floor(Math.random()*1e9)})}function yI(e){let t=Array.from(Yo(Es)?.awareness.getStates().values()??[]).flatMap(({editorState:n})=>n?.spacepress?.tab??[]);for(let n of t)f0.set(n,n===td||e.includes(n)?0:(f0.get(n)??0)+1);gu()}function Yg(e){hu.has(e)||(hu.add(e),wI.has(e)||Pa.get(e)?.leave(),gu())}function Ia(e,t){let n=Yo(e);return n?Array.from(n.awareness.getStates()).flatMap(([o,r])=>{let i=r.collaboratorInfo,s=r.editorState?.spacepress;return o===n.awareness.clientID||!i?.name||s?.away||s&&(f0.get(s.tab)??0)>1||i.id!==null&&i.id===t?[]:[{client:o,info:i,shared:s,selection:r.editorState?.selection}]}):[]}var mI,m0,qg,Pa,p0,u0,Es,Ti,td,bu,kn,Yo,gu,f0,hu,wI,x0,Gg,Sr=u(()=>{"use strict";mI=l(ao(),1),m0=l(Ta(),1),qg={type:"none"},Pa=new Map,p0=new Set,u0=new Set,Es=null,Ti={},td=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>(e%36).toString(36)).join(""),bu=()=>!!window.__experimentalEnableRealTimeCollaboration,kn=e=>{let t=window._wpCollaborationDisabledPostTypes;return bu()&&!(Array.isArray(t)&&t.includes(e))},Yo=e=>e===null?void 0:Pa.get(e),gu=()=>{for(let e of p0)e()};(0,m0.addFilter)("sync.providers","spacepress/together",e=>e.map(t=>n=>{let o=eQ(n),r=t(n);return o&&r.then(i=>{o.leave=()=>i.destroy(),hu.has(o.key)&&o.leave()}),r}),100);(0,m0.addFilter)("sync.pollingProvider.maxClientsPerRoom","spacepress/together",(e,t)=>t.includes(":")?e:Math.max(e,50));f0=new Map;hu=new Set,wI=new Set,x0=e=>hu.has(e);Gg=e=>/^postType\/(page):(\d+)$/.exec(e)?.slice(1).join("/");mI.default.use((e,t)=>{let n=e.path?.startsWith("/wp-sync/v1/updates")?e.data?.rooms:void 0;if(!n)return t(e);for(let{room:i}of n){let s=Gg(i);s&&wI.add(s)}let o=({room:i})=>!hu.has(Gg(i)??""),r=async i=>{if(!i.length)return{rooms:[]};try{return await t({...e,data:{rooms:i}})}catch(s){let{status:a,rooms:d}=s?.data??{},c=(d??i.map(({room:p})=>p)).map(Gg);if(a!==403||!c.some(Boolean))throw s;for(let p of c)p&&Yg(p);if(!c.every(Boolean))throw s;return r(i.filter(o))}};return(async()=>{let i=await r(n.filter(o)),s=i.rooms.some(({room:a,awareness:d})=>Gg(a)&&Object.keys(d).length>1);return{...i,rooms:n.map(({room:a,client_id:d,after:c,awareness:p})=>{let f=i.rooms.find(m=>m.room===a)??{room:a,end_cursor:c,awareness:{[d]:p},updates:[],should_compact:!1,total_updates:0};return s&&Object.keys(f.awareness).length<2?{...f,awareness:{...f.awareness,0:null}}:f})}})()})});function vI(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=vI(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function tQ(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=vI(e))&&(o&&(o+=" "),o+=t);return o}var ee,Me=u(()=>{"use strict";ee=tQ});var Ie=bt((jme,SI)=>{"use strict";SI.exports=window.wp.i18n});function ft(e,t){let n=kI.useRef(_I);return n.current===_I&&(n.current=e(t)),n}var kI,_I,Un=u(()=>{"use strict";"use client";kI=l(B(),1),_I={}});function Eo(e,t,n,o){let r=ft(CI).current;return nQ(r,e,t,n,o)&&EI(r,[e,t,n,o]),r.callback}function RI(e){let t=ft(CI).current;return oQ(t,e)&&EI(t,e),t.callback}function CI(){return{callback:null,cleanup:null,refs:[]}}function nQ(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function oQ(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function EI(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Dl=u(()=>{"use strict";Un()});function od(e){return rQ>=e}var TI,rQ,Kg=u(()=>{"use strict";TI=l(B(),1),rQ=parseInt(TI.version,10)});function y0(e){if(!PI.isValidElement(e))return null;let t=e,n=t.props;return(od(19)?n?.ref:t.ref)??null}var PI,II=u(()=>{"use strict";PI=l(B(),1);Kg()});function xu(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var w0=u(()=>{"use strict"});function tt(){}var _r,nt,Ut=u(()=>{"use strict";_r=Object.freeze([]),nt=Object.freeze({})});function NI(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var MI=u(()=>{"use strict"});function AI(e,t){return typeof e=="function"?e(t):e}var OI=u(()=>{"use strict"});function LI(e,t){return typeof e=="function"?e(t):e}var DI=u(()=>{"use strict"});function St(e,t,n,o,r){if(!n&&!o&&!r&&!e)return Xg(t);let i=Xg(e);return t&&(i=yu(i,t)),n&&(i=yu(i,n)),o&&(i=yu(i,o)),r&&(i=yu(i,r)),i}function BI(e){if(e.length===0)return VI;if(e.length===1)return Xg(e[0]);let t=Xg(e[0]);for(let n=1;n<e.length;n+=1)t=yu(t,e[n]);return t}function Xg(e){return FI(e)?{...e(VI)}:iQ(e)}function yu(e,t){return FI(t)?t(e):sQ(e,t)}function iQ(e){let t={...e};for(let n in t){let o=t[n];HI(n,o)&&(t[n]=jI(o))}return t}function sQ(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=xu(e.style,o);break}case"className":{e[n]=v0(e.className,o);break}default:HI(n,o)?e[n]=aQ(e[n],o):e[n]=o}}return e}function HI(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function FI(e){return typeof e=="function"}function aQ(e,t){return t?e?(...n)=>{let o=n[0];if(zI(o)){let i=o;wu(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:jI(t):e}function jI(e){return e&&((...t)=>{let n=t[0];return zI(n)&&wu(n),e(...t)})}function wu(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function v0(e,t){return t?e?t+" "+e:t:e}function zI(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var VI,UI=u(()=>{"use strict";w0();VI={}});var Na=u(()=>{"use strict";UI()});function ve(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=pQ(o));let r=lQ(t,n,o);if(n.enabled===!1)return null;let i=n.state??nt;return uQ(e,o,r,i)}function lQ(e,t,n){let{className:o,style:r}=e,{state:i=nt,ref:s,props:a,stateAttributesMapping:d,enabled:c=!0}=t,p=c?AI(o,i):void 0,f=c?LI(r,i):void 0,m=c?NI(i,d):nt,g=c&&a?cQ(a):void 0,h=c?xu(m,g)??{}:nt;return typeof document<"u"&&(c?Array.isArray(s)?h.ref=RI([h.ref,y0(n),...s]):h.ref=Eo(h.ref,y0(n),s):Eo(null,null)),c?(p!==void 0&&(h.className=v0(h.className,p)),f!==void 0&&(h.style=xu(h.style,f)),h):nt}function cQ(e){return Array.isArray(e)?BI(e):St(void 0,e)}function pQ(e){if(e?.$$typeof!==dQ)return e;let t=Ma.Children.toArray(e)[0];return Ma.isValidElement(t)?t:e}function uQ(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=St(n,t.props);return r.ref=n.ref,Ma.cloneElement(t,r)}return fQ(e,n)}function fQ(e,t){return e==="button"?(0,S0.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,S0.createElement)("img",{alt:"",...t,key:t.key}):Ma.createElement(e,t)}var Ma,S0,dQ,Xe=u(()=>{"use strict";Ma=l(B(),1);Dl();II();w0();Ut();MI();OI();DI();Na();S0=l(B(),1);dQ=Symbol.for("react.lazy")});function mQ(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var gQ,it,un=u(()=>{"use strict";gQ=mQ("https://base-ui.com/production-error","Base UI"),it=gQ});var E=bt((fge,WI)=>{"use strict";WI.exports=window.ReactJSXRuntime});var hQ,vu,_0=u(()=>{"use strict";hQ=l(B(),1),vu={...hQ}});function ne(e){let t=ft(xQ).current;return t.next=e,bQ(t.effect),t.trampoline}function xQ(){let e={next:void 0,callback:yQ,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function yQ(){}var k0,bQ,pt=u(()=>{"use strict";"use client";_0();Un();k0=vu.useInsertionEffect,bQ=k0&&k0!==vu.useLayoutEffect?k0:e=>e()});var $I,wQ,X,Fe=u(()=>{"use strict";"use client";$I=l(B(),1),wQ=()=>{},X=typeof document<"u"?$I.useLayoutEffect:wQ});function rd(e){GI.useEffect(e,_r)}var GI,Zg=u(()=>{"use strict";"use client";GI=l(B(),1);Ut()});function lo(){let e=ft(kr.create).current;return rd(e.disposeEffect),e}var Jg,_ge,R0,Qg,kr,Pi=u(()=>{"use strict";"use client";Un();Zg();Jg=null,_ge=globalThis.requestAnimationFrame,R0=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},Qg=new R0,kr=class e{static create(){return new e}static request(t){return Qg.request(t)}static cancel(t){return Qg.cancel(t)}currentId=Jg;request(t){this.cancel(),this.currentId=Qg.request(()=>{this.currentId=Jg,t()})}cancel=()=>{this.currentId!==Jg&&(Qg.cancel(this.currentId),this.currentId=Jg)};disposeEffect=()=>this.cancel}});function ti(e){return e==null?e:"current"in e?e.current:e}var C0=u(()=>{"use strict"});function E0(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var qI=u(()=>{"use strict"});var Ue={};zt(Ue,{endingStyle:()=>Su,startingStyle:()=>Vl});var Vl,Su,eh=u(()=>{"use strict";Vl="data-starting-style",Su="data-ending-style"});function vQ(e){if(!th){let t=[];th=t,queueMicrotask(()=>{th=null,T0.flushSync(()=>{for(let n of t)n()})})}th.push(e)}function id(e,t=!1,n=!1){let o=lo();return ne((r,i=null)=>{o.cancel();let s=ti(e);if(s==null)return;let a=s,d=()=>{if(!n){T0.flushSync(r);return}vQ(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(E0(a).map(p=>p.finished.then(tt))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(E0(a).some(f=>f.pending||f.playState!=="finished")){c();return}d()})}if(t){let p=Vl;if(!a.hasAttribute(p)){o.request(c);return}let f=new MutationObserver(()=>{a.hasAttribute(p)||(f.disconnect(),c())});f.observe(a,{attributes:!0,attributeFilter:[p]}),i?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}o.request(c)})}var T0,th,nh=u(()=>{"use strict";"use client";T0=l(vr(),1);Pi();pt();Ut();C0();qI();eh();th=null});function To(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=ne(i),a=id(o,n,r);YI.useEffect(()=>{if(!t)return;let d=new AbortController;return a(s,d.signal),()=>{d.abort()}},[t,n,s,a])}var YI,Aa=u(()=>{"use strict";"use client";YI=l(B(),1);pt();nh()});var SQ,_Q,Po,rn=u(()=>{"use strict";eh();SQ={[Vl]:""},_Q={[Su]:""},Po={transitionStatus(e){return e==="starting"?SQ:e==="ending"?_Q:null}}});function Ii(e,t=!1,n=!1,o=!1){let[r,i]=P0.useState(e&&t?"idle":void 0),[s,a]=P0.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),X(()=>{if(!e&&s&&r!=="ending"&&n){let d=kr.request(()=>{i("ending")});return()=>{kr.cancel(d)}}},[e,s,r,n]),X(()=>{if(!e||t||r===void 0)return;let d=kr.request(()=>{i(void 0)});return()=>{kr.cancel(d)}},[t,e,r]),X(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=kr.request(()=>{i("idle")});return()=>{kr.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var P0,sd=u(()=>{"use strict";"use client";P0=l(B(),1);Fe();Pi()});var ad=u(()=>{"use strict";Ut()});function _t(){let e=ft(co.create).current;return rd(e.disposeEffect),e}var _u,co,Wn=u(()=>{"use strict";"use client";Un();Zg();_u=0,co=class e{static create(){return new e}currentId=_u;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=_u,n()},t)}isStarted(){return this.currentId!==_u}clear=()=>{this.currentId!==_u&&(clearTimeout(this.currentId),this.currentId=_u)};disposeEffect=()=>this.clear}});var KI=u(()=>{"use strict"});var Gge,qge,XI=u(()=>{"use strict";rn();Gge=Ue.startingStyle,qge=Ue.endingStyle});var ZI=u(()=>{"use strict";KI();XI()});var Ne=bt((Kge,JI)=>{"use strict";JI.exports=window.wp.element});function N0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&EQ(document)),e.__wpStyleRuntime}function CQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${I0}]`))if(n.getAttribute(I0)===t)return!0;return!1}function QI(e,t,n){if(!e.head)return;let o=N0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(CQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(I0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function EQ(e){let t=N0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)QI(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function TQ(e,t){let n=N0();n.styles.set(e,t);for(let o of n.documents.keys())QI(o,e,t)}var I0,$n,Ps=u(()=>{"use strict";I0="data-wp-hash";typeof process>"u",TQ("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");$n={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function A0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&IQ(document)),e.__wpStyleRuntime}function PQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${M0}]`))if(n.getAttribute(M0)===t)return!0;return!1}function e4(e,t,n){if(!e.head)return;let o=A0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(PQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(M0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function IQ(e){let t=A0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)e4(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function NQ(e,t){let n=A0();n.styles.set(e,t);for(let o of n.documents.keys())e4(o,e,t)}var M0,fn,Ni=u(()=>{"use strict";M0="data-wp-hash";typeof process>"u",NQ("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');fn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function Hl({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=Bl.useRef(e!==void 0),[i,s]=Bl.useState(()=>t),a=r&&e!==void 0?e:i,d=Bl.useCallback(c=>{r||s(c)},[]);return[a,d]}var Bl,oh=u(()=>{"use strict";"use client";Bl=l(B(),1)});function t4(){return rh.useContext(O0)}var rh,O0,L0=u(()=>{"use strict";"use client";rh=l(B(),1),O0=rh.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function ih(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=ne(r),[,s]=Is.useState(0),a=ft(AQ).current,d=ft(MQ).current,c=Is.useRef(0),p=Is.useRef(!0),f=Is.useRef(null),m=Is.useRef(null),g=ne(()=>{p.current||(p.current=!0,s(R=>R+1))}),h=ne((R,S)=>{d.set(R,S),g()}),w=ne(R=>{d.delete(R),g()}),b=ne(R=>{let S=new Map;return n.current.length=0,o&&(o.current.length=0),R.forEach(C=>{S.set(C.element,{...C.registration.metadata??{},index:C.index}),n.current[C.index]=C.element,o&&(o.current[C.index]=C.registration.label!==void 0?C.registration.label:C.registration.textRef?.current?.textContent??C.element.textContent)}),c.current=n.current.length,S});function x(R){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||R.length<2)return;let S=new MutationObserver(P=>{if(!DQ(P))return;let M=null;for(let A of R)if(A.isConnected){if(M&&o4(M,A)>0){S.disconnect(),g();return}M=A}});m.current=S;let C=new Set;for(let P=1;P<R.length;P+=1){let M=LQ(R[P-1],R[P]);M&&C.add(M)}C.forEach(P=>S.observe(P,{childList:!0}))}let y=ne(()=>{let[R,S]=OQ(d),C=b(R),P=f.current,M=!P||P.length!==R.length||R.some((A,_)=>{let O=P[_];return A.index!==O.index||A.element!==O.element||A.registration.index!==O.registration.index||A.registration.metadata!==O.registration.metadata});x(S),f.current=R,p.current=!1,M&&(a.forEach(A=>A(C)),i(C))});X(()=>(!p.current&&f.current&&b(f.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),X(()=>{p.current&&y()}),X(()=>()=>{m.current?.disconnect(),p.current=!0},[]);let k=ne(R=>(a.add(R),()=>{a.delete(R)})),v=Is.useMemo(()=>({register:h,unregister:w,subscribeMapChange:k,nextIndexRef:c}),[h,w,k,c]);return(0,n4.jsx)(O0.Provider,{value:v,children:t})}function MQ(){return new Map}function AQ(){return new Set}function OQ(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,d={index:a??-1,element:s,registration:i};a===null?o.push(d):a>=0&&(t.add(a),n.push(d))});let r=0;return o.sort((i,s)=>o4(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function LQ(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function DQ(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function o4(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Is,n4,D0=u(()=>{"use strict";"use client";Is=l(B(),1);Un();pt();Fe();L0();n4=l(E(),1)});function ah(){let[,e]=sh.useState({});return sh.useCallback(()=>{e({})},[])}var sh,V0=u(()=>{"use strict";"use client";sh=l(B(),1)});function VQ(e,t="mui"){let n=lh.useRef(void 0),o=ah(),r=e??n.current;return lh.useEffect(()=>{n.current==null&&(r4+=1,n.current=`${t}-${r4}`,e==null&&o())},[e,t,o]),r}function Oa(e,t){if(i4!==void 0){let n=i4();return e??(t?`${t}-${n}`:n)}return VQ(e,t)}var lh,r4,i4,ku=u(()=>{"use strict";"use client";lh=l(B(),1);_0();V0();r4=0;i4=vu.useId});function Pt(e){return Oa(e,"base-ui")}var Io=u(()=>{"use strict";"use client";ku()});function ke(e,t,n,o){let r=!1,i=!1,s=o??nt;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var Ot=u(()=>{"use strict";Ut()});var be={};zt(be,{cancelOpen:()=>uee,chipRemovePress:()=>qQ,clearPress:()=>GQ,closePress:()=>WQ,closeWatcher:()=>ree,decrementPress:()=>XQ,disabled:()=>mee,drag:()=>lee,escapeKey:()=>oee,focusOut:()=>nee,imperativeAction:()=>bee,incrementPress:()=>KQ,initial:()=>hee,inputBlur:()=>QQ,inputChange:()=>ZQ,inputClear:()=>JQ,inputPaste:()=>eee,inputPress:()=>tee,itemPress:()=>UQ,keyboard:()=>see,linkPress:()=>$Q,listNavigation:()=>iee,missing:()=>gee,none:()=>BQ,outsidePress:()=>zQ,pointer:()=>aee,popupClose:()=>pee,scrub:()=>dee,siblingOpen:()=>fee,swipe:()=>xee,trackPress:()=>YQ,triggerFocus:()=>jQ,triggerHover:()=>FQ,triggerPress:()=>HQ,wheel:()=>cee,windowResize:()=>yee});var BQ,HQ,FQ,jQ,zQ,UQ,WQ,$Q,GQ,qQ,YQ,KQ,XQ,ZQ,JQ,QQ,eee,tee,nee,oee,ree,iee,see,aee,lee,cee,dee,pee,uee,fee,mee,gee,hee,bee,xee,yee,s4=u(()=>{"use strict";BQ="none",HQ="trigger-press",FQ="trigger-hover",jQ="trigger-focus",zQ="outside-press",UQ="item-press",WQ="close-press",$Q="link-press",GQ="clear-press",qQ="chip-remove-press",YQ="track-press",KQ="increment-press",XQ="decrement-press",ZQ="input-change",JQ="input-clear",QQ="input-blur",eee="input-paste",tee="input-press",nee="focus-out",oee="escape-key",ree="close-watcher",iee="list-navigation",see="keyboard",aee="pointer",lee="drag",cee="wheel",dee="scrub",pee="popup-close",uee="cancel-open",fee="sibling-open",mee="disabled",gee="missing",hee="initial",bee="imperative-action",xee="swipe",yee="window-resize"});var Lt=u(()=>{"use strict";s4()});function a4(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:a,subscribeMapChange:d,nextIndexRef:c}=t4(),p=Fl.useRef(-1),[f,m]=Fl.useState(i==null&&t?()=>{if(p.current===-1){let b=c.current;c.current+=1,p.current=b}return p.current}:-1),g=i??f,h=Fl.useRef(null),w=Fl.useCallback(b=>{let x=h.current;x&&a(x),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,a,o,n,r]);return X(()=>{if(i==null)return d(b=>{let x=h.current?b.get(h.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:w,index:g}}var Fl,l4=u(()=>{"use strict";"use client";Fl=l(B(),1);Fe();L0()});var xhe,yhe,c4=u(()=>{"use strict";rn();xhe=Ue.startingStyle,yhe=Ue.endingStyle});var d4=u(()=>{"use strict"});var p4=u(()=>{"use strict"});function ch(){return typeof window<"u"}function sn(e){return dh(e)?(e.nodeName||"").toLowerCase():"#document"}function ot(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Ai(e){var t;return(t=(dh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function dh(e){return ch()?e instanceof Node||e instanceof ot(e).Node:!1}function je(e){return ch()?e instanceof Element||e instanceof ot(e).Element:!1}function Ze(e){return ch()?e instanceof HTMLElement||e instanceof ot(e).HTMLElement:!1}function Ko(e){return!ch()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ot(e).ShadowRoot}function zl(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=mn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function u4(e){return/^(table|td|th)$/.test(sn(e))}function Ru(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function ph(e){let t=je(e)?mn(e):e;return jl(t.transform)||jl(t.translate)||jl(t.scale)||jl(t.rotate)||jl(t.perspective)||!uh()&&(jl(t.backdropFilter)||jl(t.filter))||_ee.test(t.willChange||"")||kee.test(t.contain||"")}function f4(e){let t=Mi(e);for(;Ze(t)&&!Oi(t);){if(ph(t))return t;if(Ru(t))return null;t=Mi(t)}return null}function uh(){return B0==null&&(B0=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),B0}function Oi(e){return/^(html|body|#document)$/.test(sn(e))}function mn(e){return ot(e).getComputedStyle(e)}function Cu(e){return je(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Mi(e){if(sn(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Ko(e)&&e.host||Ai(e);return Ko(t)?t.host:t}function m4(e){let t=Mi(e);return Oi(t)?(e.ownerDocument||e).body:Ze(t)&&zl(t)?t:m4(t)}function La(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=m4(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=ot(r);if(i){let a=fh(s);return t.concat(s,s.visualViewport||[],zl(r)?r:[],a&&n?La(a):[])}else return t.concat(r,La(r,[],n))}function fh(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var _ee,kee,jl,B0,It=u(()=>{"use strict";_ee=/transform|translate|scale|rotate|perspective|filter/,kee=/paint|layout|strict|content/,jl=e=>!!e&&e!=="none"});function g4(e=!1){let t=mh.useContext(H0);if(t===void 0&&!e)throw new Error(it(16));return t}var mh,H0,F0=u(()=>{"use strict";"use client";un();mh=l(B(),1),H0=mh.createContext(void 0)});function b4(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:h4.useMemo(()=>{let c={onKeyDown(p){n&&t&&p.key!=="Tab"&&p.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}var h4,x4=u(()=>{"use strict";"use client";h4=l(B(),1)});function Le(e){return e?.ownerDocument||document}var gn=u(()=>{"use strict";It()});function ld(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(ot(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var j0=u(()=>{"use strict";gn()});function Xo(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=cd.useRef(null),a=g4(!0),d=i??a!==void 0,{props:c}=b4({focusableWhenDisabled:n,disabled:t,composite:d,tabIndex:o,isNativeButton:r}),p=cd.useCallback(()=>{let g=s.current;z0(g)&&d&&t&&c.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,c.disabled,d]);X(p,[p]);let f=cd.useCallback((g={})=>{let{onClick:h,onMouseDown:w,onKeyUp:b,onKeyDown:x,onPointerDown:y,...k}=g;return St({onClick(v){if(t){v.preventDefault();return}h?.(v)},onMouseDown(v){t||w?.(v)},onKeyDown(v){if(t||(wu(v),x?.(v),v.baseUIHandlerPrevented))return;let R=v.target===v.currentTarget,S=v.currentTarget,C=z0(S),P=!r&&Ree(S),M=R&&(r?C:!P),A=v.key==="Enter",_=v.key===" ",O=S.getAttribute("role"),T=O?.startsWith("menuitem")||O==="option"||O==="gridcell";if(R&&d&&_){if(v.defaultPrevented&&T)return;v.preventDefault(),(!r||C)&&(v.preventBaseUIHandler(),ld(S,v));return}if(!M||r||!_&&!A){R&&P&&_&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),A&&(v.preventBaseUIHandler(),ld(S,v)))},onKeyUp(v){if(!t){if(wu(v),b?.(v),v.target===v.currentTarget&&r&&d&&z0(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),ld(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}y?.(v)}},r?{type:"button"}:{role:"button"},c,k)},[t,c,d,r]),m=ne(g=>{s.current=g,p()});return{getButtonProps:f,buttonRef:m}}function z0(e){return Ze(e)&&e.tagName==="BUTTON"}function Ree(e){return Ze(e)&&e.tagName==="A"&&!!e.href}var cd,gh=u(()=>{"use strict";"use client";cd=l(B(),1);It();pt();Fe();Na();F0();x4();j0()});var Eu=u(()=>{"use strict";gh()});function Ve(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var Li=u(()=>{"use strict"});function wt(e){let t=ft(Cee,e).current;return t.next=e,X(t.effect),t}function Cee(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Da=u(()=>{"use strict";"use client";Fe();Un()});var y4=u(()=>{"use strict"});var w4=u(()=>{"use strict"});var v4=u(()=>{"use strict"});var S4=u(()=>{"use strict"});var _4=u(()=>{"use strict"});var Uhe,Whe,k4=u(()=>{"use strict";rn();Uhe=Ue.startingStyle,Whe=Ue.endingStyle});var R4=u(()=>{"use strict";w4();v4();p4();S4();_4();y4();k4()});function Aee(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var Oee,Lee,C4,Ul,Wl,hh=u(()=>{"use strict";({userAgent:Oee,platform:Lee,maxTouchPoints:C4}=Aee()),Ul=Oee.toLowerCase(),Wl=Lee.toLowerCase()});var $0={};zt($0,{android:()=>T4,apple:()=>W0,ios:()=>U0,linux:()=>Vee,mac:()=>P4,windows:()=>Dee});var U0,E4,T4,P4,Dee,Vee,W0,G0=u(()=>{"use strict";hh();U0=/^i(os$|p)/.test(Wl)||Wl==="macintel"&&C4>1,E4="android",T4=Wl===E4||Ul.includes(E4),P4=!U0&&Wl.startsWith("mac"),Dee=Wl.startsWith("win"),Vee=!T4&&/^(linux|chrome os)/.test(Wl),W0=P4||U0});var Y0={};zt(Y0,{blink:()=>Hee,gecko:()=>Bee,webkit:()=>q0});var q0,Bee,Hee,I4=u(()=>{"use strict";hh();q0=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Bee=!q0&&Ul.includes("firefox"),Hee=!q0&&Ul.includes("chrom")});var K0={};zt(K0,{voiceOver:()=>Fee});var Fee,N4=u(()=>{"use strict";G0();Fee=W0});var X0={};zt(X0,{jsdom:()=>jee});var jee,M4=u(()=>{"use strict";hh();jee=/jsdom|happydom/.test(Ul)});var Z0={};zt(Z0,{iOS:()=>zee});var zee,A4=u(()=>{"use strict";zee="@supports (-webkit-touch-callout: none)"});var vt={};zt(vt,{engine:()=>Y0,env:()=>X0,mediaQuery:()=>Z0,os:()=>$0,screenReader:()=>K0});var O4=u(()=>{"use strict";G0();I4();N4();M4();A4()});var Rr=u(()=>{"use strict";O4()});function bh(e,t){return zl(e)?e:t}function B4(e,t,n){return/hidden|clip/.test(e.getComputedStyle(bh(t,n)).overflowY)}function Uee(e){if(typeof document>"u")return!1;let t=Le(e);return ot(t).innerWidth-t.documentElement.clientWidth>0}function Wee(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Le(e),o=n.documentElement,r=n.body,i=bh(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,d===c}function $ee(e){let t=Le(e),n=t.documentElement,o=t.body,r=bh(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function Gee(e){let t=Le(e),n=t.documentElement,o=t.body,r=ot(n),i=0,s=0,a=!1,d=kr.create();if(vt.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let g=r.getComputedStyle(n),h=r.getComputedStyle(o),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,L4={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},V4=n.style.scrollBehavior,D4={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let y=n.scrollHeight>n.clientHeight,k=n.scrollWidth>n.clientWidth,v=g.overflowY==="scroll"||h.overflowY==="scroll",R=g.overflowX==="scroll"||h.overflowX==="scroll",S=Math.max(0,r.innerWidth-o.clientWidth),C=Math.max(0,r.innerHeight-o.clientHeight),P=parseFloat(h.marginTop)+parseFloat(h.marginBottom),M=parseFloat(h.marginLeft)+parseFloat(h.marginRight),A=bh(n,o);if(a=Wee(e),a){n.style.scrollbarGutter=x,A.style.overflowY="hidden",A.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||v)&&(n.style.overflowY="scroll"),(k||R)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:P||C?`calc(100dvh - ${P+C}px)`:"100dvh",width:M||S?`calc(100vw - ${M+S}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function p(){Object.assign(n.style,L4),Object.assign(o.style,D4),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=V4)}function f(){p(),d.request(c)}c();let m=Ve(r,"resize",f);return()=>{d.cancel(),p(),typeof r.removeEventListener=="function"&&m()}}function xh(e=!0,t=null){X(()=>{if(e)return qee.acquire(t)},[e,t])}var L4,D4,V4,J0,qee,Q0=u(()=>{"use strict";"use client";It();Li();Rr();gn();Fe();Wn();Pi();L4={},D4={},V4="";J0=class{lockCount=0;restore=null;timeoutLock=co.create();timeoutUnlock=co.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Le(t),o=n.documentElement,r=n.body,i=ot(o);if(B4(i,o,r)){let a=new i.MutationObserver(()=>{B4(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};a.observe(o,d),a.observe(r,d),this.restore=()=>a.disconnect();return}let s=vt.os.ios||!Uee(t);this.restore=s?$ee(t):Gee(t)}},qee=new J0});function No(e){e.preventDefault(),e.stopPropagation()}function H4(e){return"nativeEvent"in e}function Di(e){return e.pointerType===""&&e.isTrusted?!0:vt.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function dd(e){return vt.env.jsdom?!1:!vt.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(vt.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Zo(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function F4(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Cr=u(()=>{"use strict";Rr()});function hn(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function _e(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Ko(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function ni(e,t){let n=e;for(;n;){if(je(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Ko(n)?n.host:null)}return null}function mt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var j4=u(()=>{"use strict";It()});var Tu,eS,Pu,Iu,tS,yh,wh=u(()=>{"use strict";Tu="data-base-ui-focusable",eS="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Pu="ArrowLeft",Iu="ArrowRight",tS="ArrowUp",yh="ArrowDown"});var F={};zt(F,{align:()=>Zee,anchorHidden:()=>rS,closed:()=>oS,endingStyle:()=>Kee,open:()=>nS,side:()=>Xee,startingStyle:()=>Yee});var nS,oS,Yee,Kee,rS,Xee,Zee,z4=u(()=>{"use strict";eh();nS="data-open",oS="data-closed",Yee=Vl,Kee=Su,rS="data-anchor-hidden",Xee="data-side",Zee="data-align"});var $e={};zt($e,{popupOpen:()=>vh,pressed:()=>iS});var vh,iS,U4=u(()=>{"use strict";vh="data-popup-open",iS="data-pressed"});var Jee,Qee,ete,tte,nte,pd,W4,oi,ud,Re=u(()=>{"use strict";rn();z4();U4();Jee={[vh]:""},Qee={[vh]:"",[iS]:""},ete={[nS]:""},tte={[oS]:""},nte={[rS]:""},pd={open(e){return e?Jee:null}},W4={open(e){return e?Qee:null}},oi={open(e){return e?ete:tte},anchorHidden(e){return e?nte:null}},ud={...oi,...Po}});var mbe,Nu,Sh=u(()=>{"use strict";Re();mbe=$e.popupOpen,Nu="data-trigger-disabled"});function Va(e,t){if(!je(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Nu);for(let[,o]of t.entries())if(_e(o,n))return!o.hasAttribute(Nu);return!1}function _h(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function $4(e){return e.matches("html,body")}function Ns(e){return Ze(e)&&e.matches(eS)}function aS(e){return ni(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${eS}`)!=null}function Mu(e){return e?e.getAttribute("role")==="combobox"&&Ns(e):!1}function G4(e){if(!e||vt.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function $l(e){return e?e.hasAttribute(Tu)?e:e.querySelector(`[${Tu}]`)||e:null}var po=u(()=>{"use strict";It();Rr();j4();wh();Sh()});function ote(e,t){return t!=null&&!Zo(t)?0:typeof e=="function"?e():e}function ri(e,t,n){let o=ote(e,n);return typeof o=="number"?o:o?.[t]}function lS(e){return typeof e=="function"?e():e}function kh(e,t){return t||e==="click"||e==="mousedown"}function q4(e){return e?.includes("mouse")&&e!=="mousedown"}var Au=u(()=>{"use strict";Cr();po()});function rte(e,t){e.current=t.current}function cS(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=uo.useRef(n),i=uo.useRef(n),s=uo.useRef(null),a=uo.useRef(null),d=_t();return X(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:ri(r.current,"open"),close:ri(n,"close")}},[n,s,r,i]),(0,Y4.jsx)(K4.Provider,{value:uo.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:d}),[o,d]),children:t})}function dS(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=uo.useContext(K4),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:d,currentContextRef:c,hasProvider:p,timeout:f}=r,[m,g]=uo.useState(!1),h=uo.useRef(n);return X(()=>{h.current=n},[n]),X(()=>{function w(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=d.current,f.clear()}if(i.current&&!n&&i.current===o){if(g(!1),a){let b=o;return f.start(a,()=>{e.select("open")||i.current&&i.current!==b||w()}),()=>{(h.current||i.current!==b)&&f.clear()}}w()}},[n,o,i,s,a,d,c,f,e]),X(()=>{if(!n)return;let w=c.current,b=i.current;f.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=o,s.current={open:0,close:ri(d.current,"close")},b!==null&&b!==o?(g(!0),w?.setIsInstantPhase(!0),w?.onOpenChange(!1,ke(be.none))):(g(!1),w?.setIsInstantPhase(!1))},[n,o,e,i,s,d,c,f]),X(()=>()=>{if(i.current===o){if(c.current=null,!h.current)return;i.current=null,rte(s,d),f.clear()}},[c,i,s,o,d,f]),uo.useMemo(()=>({activeIdRef:i,hasProvider:p,delayRef:s,isInstantPhase:m}),[i,p,s,m])}var uo,Y4,K4,X4=u(()=>{"use strict";"use client";uo=l(B(),1);Wn();Fe();Au();Ot();Lt();Y4=l(E(),1),K4=uo.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new co,currentIdRef:{current:null},currentContextRef:{current:null}})});function Gn(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var Gl=u(()=>{"use strict"});var Z4,fd,Rh,Ch=u(()=>{"use strict";Z4={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},fd={...Z4,position:"fixed",margin:0,top:0,left:0},Rh={...Z4,position:"absolute"}});var Eh,J4,md,pS=u(()=>{"use strict";"use client";Eh=l(B(),1);Fe();Rr();Ch();J4=l(E(),1),md=Eh.forwardRef(function(t,n){let[o,r]=Eh.useState();return X(()=>{vt.screenReader.voiceOver&&vt.engine.webkit&&r("button")},[]),(0,J4.jsx)("span",{...t,ref:n,style:fd,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function Ph(e,t,n){return ii(e,Ba(t,n))}function Bi(e,t){return typeof e=="function"?e(t):e}function Ln(e){return e.split("-")[0]}function Jo(e){return e.split("-")[1]}function Ih(e){return e==="x"?"y":"x"}function Du(e){return e==="y"?"height":"width"}function Mo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Vu(e){return Ih(Mo(e))}function tN(e,t,n){n===void 0&&(n=!1);let o=Jo(e),r=Vu(e),i=Du(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Ou(s)),[s,Ou(s)]}function nN(e){let t=Ou(e);return[Th(e),t,Th(t)]}function Th(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function lte(e,t,n){switch(e){case"top":case"bottom":return n?t?eN:Q4:t?Q4:eN;case"left":case"right":return t?ste:ate;default:return[]}}function oN(e,t,n,o){let r=Jo(e),i=lte(Ln(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Th)))),i}function Ou(e){let t=Ln(e);return ite[t]+e.slice(t.length)}function cte(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Nh(e){return typeof e!="number"?cte(e):{top:e,right:e,bottom:e,left:e}}function Ms(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var Ba,ii,Ha,Lu,Vi,ite,Q4,eN,ste,ate,As=u(()=>{"use strict";Ba=Math.min,ii=Math.max,Ha=Math.round,Lu=Math.floor,Vi=e=>({x:e,y:e}),ite={left:"right",right:"left",bottom:"top",top:"bottom"};Q4=["left","right"],eN=["right","left"],ste=["top","bottom"],ate=["bottom","top"]});function Os(e,t){return t<0||t>=e.length}function ql(e,t){return Fa(e.current,{disabledIndices:t})}function gd(e,t){return Fa(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function rN(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:a,maxIndex:d}=n,c=()=>Fa(e,{startingIndex:t,decrement:o,disabledIndices:s}),p,f=!1;if(!r)p=o?Math.max(a,c()):Math.min(d,c());else if(o?t<=a:t>=d){let m=o?-1:e.length;i&&t!==m?p=-1:(p=o?d:a,f=!0)}else p=c();return{index:Os(e,p)?-1:p,wrapped:f}}function Fa(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&Ls(e,i,o));return i}function Ls(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!Yl(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function dte(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Yl(e,t=e?mn(e):null){return!e||!e.isConnected||!t||dte(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var hd=u(()=>{"use strict";It()});function ute(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return Ko(n)?n.host:null}function fS(e){for(let t of Array.from(e.children))if(sn(t)==="summary")return t;return null}function fte(e,t){let n=fS(t);return!!n&&(e===n||_e(n,e))}function iN(e){let t=e?sn(e):"";return e!=null&&e.matches(pte)&&(t!=="summary"||e.parentElement!=null&&sn(e.parentElement)==="details"&&fS(e.parentElement)===e)&&(t!=="details"||fS(e)==null)&&(t!=="input"||e.type!=="hidden")}function sN(e){if(!iN(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=ute(t)){let n=t!==e,o=sn(t)==="slot";if(t.hasAttribute("inert")||n&&sn(t)==="details"&&!t.open&&!fte(e,t)||t.hasAttribute("hidden")||!o&&!mte(t,n))return!1}return!0}function mte(e,t){let n=mn(e);return t?n.display!=="none":Yl(e,n)}function aN(e){let t=e.tabIndex;if(t<0){let n=sn(e);if(n==="details"||n==="audio"||n==="video"||Ze(e)&&e.isContentEditable)return 0}return t}function uS(e){if(sn(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function gte(e,t){let n=uS(e);if(!n)return!0;let o=t.find(r=>{let i=uS(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=uS(r);return i?.name===n.name&&i.form===n.form})===n}function lN(e){if(Ze(e)&&sn(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Ze(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function cN(e,t){lN(e).forEach(n=>{iN(n)&&t.push(n),cN(n,t)})}function dN(e,t,n){lN(e).forEach(o=>{Ze(o)&&o.matches(t)&&n.push(o),dN(o,t,n)})}function Mh(e){return sN(e)&&aN(e)>=0}function mS(e){let t=[];return cN(e,t),t.filter(sN)}function Bu(e){let t=mS(e);return t.filter(n=>aN(n)>=0&&gte(n,t))}function pN(e,t){let n=Bu(e),o=n.length;if(o===0)return;let r=hn(Le(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Ah(e){return pN(Le(e).body,1)||e}function Oh(e){return pN(Le(e).body,-1)||e}function Kl(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!_e(n,o)}function uN(e){Bu(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function gS(e){let t=[];dN(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var pte,Lh=u(()=>{"use strict";It();gn();po();hd();pte='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Er(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...Er(e,r.id,n)])}function hS(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var bd=u(()=>{"use strict"});function Hi(e){return`data-base-ui-${e}`}var Hu=u(()=>{"use strict"});function xd(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Dh);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),tt;let s=requestAnimationFrame(i);return Dh=s,()=>{Dh===s&&(cancelAnimationFrame(s),Dh=0)}}var Dh,bS=u(()=>{"use strict";Ut();Dh=0});function bN(e){return e?Ko(e)?e.host:bN(e.parentNode):null}function hte(e,t,n,{mark:o=!0}){let r=mN(t,e),i=o?hN(t,gN(r),new Set(r)):[],s=[],a=[];if(n){let d=mN(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(d);hN(t,gN(c),new Set(c)).forEach(f=>{let m=f.getAttribute("aria-hidden"),g=m!==null&&m!=="false",h=(Fu.get(f)||0)+1;Fu.set(f,h),s.push(f),h===1&&g&&Vh.add(f),g||f.setAttribute("aria-hidden","true")})}return o&&i.forEach(d=>{let c=(ju.get(d)||0)+1;ju.set(d,c),a.push(d),c===1&&d.setAttribute(fN,"")}),xS+=1,()=>{s.forEach(d=>{let c=(Fu.get(d)||0)-1;Fu.set(d,c),c||(Vh.has(d)||d.removeAttribute("aria-hidden"),Vh.delete(d))}),o&&a.forEach(d=>{let c=(ju.get(d)||0)-1;ju.set(d,c),c||d.removeAttribute(fN)}),xS-=1,xS||(Fu=new WeakMap,Vh=new WeakSet,ju=new WeakMap)}}function yS(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Le(e[0]).body;return hte(e,r,n,{mark:o})}var fN,Fu,Vh,ju,xS,mN,gN,hN,xN=u(()=>{"use strict";It();gn();fN="data-base-ui-inert",Fu=new WeakMap,Vh=new WeakSet,ju=new WeakMap,xS=0;mN=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=bN(n);return e.contains(o)?o:null}).filter(n=>n!=null),gN=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},hN=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{sn(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var yN,Bh,bte,xte,Xbe,Zbe,wN,vN,SN,Xl=u(()=>{"use strict";yN={style:{transition:"none"}},Bh="data-base-ui-click-trigger",bte="data-base-ui-swipe-ignore",xte="data-swipe-ignore",Xbe=`[${bte}]`,Zbe=`[${xte}]`,wN={fallbackAxisSide:"none"},vN={fallbackAxisSide:"end"},SN={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Hh(e={}){let{ref:t,container:n,componentProps:o=nt,elementProps:r}=e,i=Oa(),a=vS()?.portalNode,[d,c]=Dt.useState(null),[p,f]=Dt.useState(null),m=ne(b=>{b!==null&&f(b)}),g=Dt.useRef(null);X(()=>{if(n===null){g.current&&(g.current=null,f(null),c(null));return}let b=(n&&(dh(n)?n:n.current))??a??document.body;if(b==null){g.current&&(g.current=null,f(null),c(null));return}g.current!==b&&(g.current=b,f(null),c(b))},[n,a]);let h=ve("div",o,{ref:[t,m],props:[{id:i,[yte]:""},r]}),w=d&&h?wS.createPortal(h,d):null;return{node:p,nodeId:Dt.isValidElement(h)?h.props.id:void 0,subtree:w}}var Dt,wS,Zl,_N,vS,yte,zu,Fh=u(()=>{"use strict";"use client";Dt=l(B(),1),wS=l(vr(),1);It();Li();Gl();ku();Fe();pt();Ut();pS();Lh();Ot();Lt();Hu();Xe();Xl();Zl=l(E(),1),_N=Dt.createContext(null),vS=()=>Dt.useContext(_N),yte=Hi("portal");zu=Dt.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:d,...c}=t,{node:p,nodeId:f,subtree:m}=Hh({container:a,ref:n,componentProps:t,elementProps:c}),g=Dt.useRef(null),h=Dt.useRef(null),w=Dt.useRef(null),b=Dt.useRef(null),[x,y]=Dt.useState(null),k=Dt.useRef(!1),v=x?.modal,R=x?.open,S=!!x&&!x.modal&&x.open&&!!p;Dt.useEffect(()=>{if(!p||v)return;function P(M){p&&M.relatedTarget&&Kl(M)&&(M.type==="focusin"?k.current&&(gS(p),k.current=!1):(uN(p),k.current=!0))}return Gn(Ve(p,"focusin",P,!0),Ve(p,"focusout",P,!0))},[p,v]),X(()=>{!p||R!==!0||!k.current||(gS(p),k.current=!1)},[R,p]);let C=Dt.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:h,beforeInsideRef:w,afterInsideRef:b,portalNode:p,setFocusManagerState:y}),[p]);return(0,Zl.jsxs)(Dt.Fragment,{children:[m,(0,Zl.jsxs)(_N.Provider,{value:C,children:[S&&p&&(0,Zl.jsx)(md,{"data-type":"outside",ref:g,onFocus:P=>{if(Kl(P,p))w.current?.focus();else{let M=x?x.domReference:null;Oh(M)?.focus()}}}),S&&p&&(0,Zl.jsx)("span",{role:d,"aria-owns":f,style:SN}),p&&wS.createPortal(s,p),S&&p&&(0,Zl.jsx)(md,{"data-type":"outside",ref:h,onFocus:P=>{if(Kl(P,p))b.current?.focus();else{let M=x?x.domReference:null;Ah(M)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ke(be.focusOut,P.nativeEvent))}}})]})]})})});function kN(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var RN=u(()=>{"use strict"});var Jl,wte,vte,Ste,ja,Tr,Ds=u(()=>{"use strict";"use client";Jl=l(B(),1),wte=l(E(),1),vte=Jl.createContext(null),Ste=Jl.createContext(null),ja=()=>Jl.useContext(vte)?.id||null,Tr=e=>{let t=Jl.useContext(Ste);return e??t}});function _te(e,t){let n=ot(mt(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Di(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function SS(){za=za.filter(e=>e.deref()?.isConnected)}function EN(e){SS(),e&&sn(e)!=="body"&&(za.push(new WeakRef(e)),za.length>CN&&(za=za.slice(-CN)))}function TN(){return SS(),za[za.length-1]?.deref()}function kte(e){return e?Mh(e)?e:Bu(e)[0]||e:null}function PN(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=mS(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Mh(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Wu(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:d=!0,closeOnFocusOut:c=!0,openInteractionType:p="",nextFocusableElement:f,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:h,getInsideElements:w}=e,b=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:k,dataRef:v}=t.context,R=ne(()=>v.current.floatingContext?.nodeId),S=r===!1,C=Mu(x)&&S,P=wt(r),M=wt(i),A=wt(s),_=wt(p),O=wt(b),T=Tr(h),N=vS(),I=Dn.useRef(!1),L=Dn.useRef(!1),j=Dn.useRef(!1),D=Dn.useRef(null),H=Dn.useRef(""),V=Dn.useRef(""),U=Dn.useRef(null),W=Dn.useRef(null),K=Eo(U,g,N?.beforeInsideRef),z=Eo(W,N?.afterInsideRef),G=_t(),J=_t(),q=lo(),de=N!=null,ie=$l(y),ye=ne((re=ie)=>re?Bu(re):[]),Ce=ne(()=>w?.().filter(re=>re!=null)??[]);Dn.useEffect(()=>{if(o||!d)return;function re(ue){ue.key==="Tab"&&_e(ie,hn(Le(ie)))&&ye().length===0&&!C&&No(ue)}let Se=Le(ie);return Ve(Se,"keydown",re)},[o,ie,d,C,ye]),Dn.useEffect(()=>{if(o||!b)return;let re=Le(ie);function Se(){j.current=!1}function ue(fe){let Q=mt(fe),we=Ce(),Z=_e(y,Q)||_e(x,Q)||_e(N?.portalNode,Q)||we.some(me=>me===Q||_e(me,Q));j.current=!Z,V.current=fe.pointerType||"keyboard",ni(Q,`[${Bh}]`)&&(L.current=!0,J.start(0,()=>{L.current=!1}))}function Y(){V.current="keyboard"}return Gn(Ve(re,"pointerdown",ue,!0),Ve(re,"pointerup",Se,!0),Ve(re,"pointercancel",Se,!0),Ve(re,"keydown",Y,!0),Se)},[o,y,x,ie,b,N,J,Ce]),Dn.useEffect(()=>{if(o||!c)return;let re=Le(ie);function Se(){L.current=!0,J.start(0,()=>{L.current=!1})}function ue(we){let Z=mt(we);Mh(Z)&&(D.current=Z)}function Y(we){let Z=we.relatedTarget,me=we.currentTarget,Ae=mt(we);d&&Z==null&&Ae!=null&&_e(y,Ae)&&EN(Ae),queueMicrotask(()=>{let ze=R(),$=t.context.triggerElements,oe=Ce(),se=Z?.hasAttribute(Hi("focus-guard"))&&[U.current,W.current,N?.beforeInsideRef.current,N?.afterInsideRef.current,N?.beforeOutsideRef.current,N?.afterOutsideRef.current,ti(m),ti(f)].includes(Z),te=!(_e(x,Z)||_e(y,Z)||_e(Z,y)||_e(N?.portalNode,Z)||oe.some(ge=>ge===Z||_e(ge,Z))||$.hasMatchingElement(ge=>_e(ge,Z))||se||T&&(Er(T.nodesRef.current,ze).find(ge=>_e(ge.context?.elements.floating,Z)||_e(ge.context?.elements.domReference,Z))||hS(T.nodesRef.current,ze).find(ge=>[ge.context?.elements.floating,$l(ge.context?.elements.floating)].includes(Z)||ge.context?.elements.domReference===Z)));if(me===x&&ie&&PN(ie),a&&me!==x&&!Yl(Ae)&&hn(re)===re.body){if(Ze(ie)&&(ie.focus(),a==="popup")){q.request(()=>{ie.focus()});return}let ge=ye(),Ke=D.current,We=(Ke&&ge.includes(Ke)?Ke:null)||ge[ge.length-1]||ie;Ze(We)&&We.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(C||!d)&&Z&&te&&!L.current&&(C||Z!==TN())&&(I.current=!0,t.setOpen(!1,ke(be.focusOut,we)))})}function fe(){j.current||(v.current.insideReactTree=!0,G.start(0,()=>{v.current.insideReactTree=!1}))}let Q=Ze(x)?x:null;if(!(!y&&!Q))return Gn(Q&&Ve(Q,"focusout",Y),Q&&Ve(Q,"pointerdown",Se),y&&Ve(y,"focusin",ue),y&&Ve(y,"focusout",Y),y&&N&&Ve(y,"focusout",fe,!0))},[o,x,y,ie,d,T,N,t,c,a,ye,C,R,v,G,J,q,f,m,Ce]),Dn.useEffect(()=>{if(o||!y||!b)return;let re=Array.from(N?.portalNode?.querySelectorAll(`[${Hi("portal")}]`)||[]),ue=(T?hS(T.nodesRef.current,R()):[]).find(me=>Mu(me.context?.elements.domReference||null))?.context?.elements.domReference,fe=[...[y,...re,U.current,W.current,N?.beforeOutsideRef.current,N?.afterOutsideRef.current,...Ce()],ue,ti(m),ti(f),C?x:null].filter(me=>me!=null),Q=yS(fe,{ariaHidden:d||C,mark:!1}),we=[y,...re].filter(me=>me!=null),Z=yS(we);return()=>{Z(),Q()}},[b,o,x,y,d,N,C,T,R,f,m,Ce]),X(()=>{if(!b||o||!Ze(ie))return;H.current="",V.current="";let re=Le(ie),Se=hn(re);queueMicrotask(()=>{let ue=P.current,Y=typeof ue=="function"?ue(_.current||""):ue;if(Y===void 0||Y===!1||_e(ie,Se))return;let Q=null,we=()=>(Q==null&&(Q=ye(ie)),Q[0]||ie),Z;Y===!0||Y===null?Z=we():Z=ti(Y),Z=Z||we();let me=_e(ie,hn(re)),Ae=v.current.openEvent,ze=Ae?.type==="mousedown"&&Di(Ae);xd(Z,{sync:ze,preventScroll:Z===ie,shouldFocus(){if(!O.current)return!1;if(me)return!0;let $=hn(re);return!($!==Z&&_e(ie,$))}})})},[o,b,ie,ye,P,_,O,v]);let ce=Dn.useRef(null);X(()=>{if(o||!ie){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let re=Le(ie),Se=hn(re),ue=_.current==null;EN(Se);function Y(Q){if(Q.open||(H.current=_te(Q.nativeEvent,V.current)),(Q.reason===be.focusOut&&Q.triggerElement?.hasAttribute(Hi("focus-guard"))||Q.reason===be.triggerHover&&Q.nativeEvent.type==="mouseleave")&&(I.current=!0),Q.reason===be.outsidePress)if(Q.nested)I.current=!1;else if(Di(Q.nativeEvent)||dd(Q.nativeEvent))I.current=!1;else{let we=!1;Le(ie).createElement("div").focus({get preventScroll(){return we=!0,!1}}),we?I.current=!1:I.current=!0}}k.on("openchange",Y);function fe(Q){let we=M.current,Z=typeof we=="function"?we(Q):we;if(Z===void 0||Z===!1)return null;Z===null&&(Z=!0);let me=x?.isConnected?x:null,Ae=Se?.isConnected&&sn(Se)!=="body"?Se:null,ze=ue?Ae||me:me||Ae;return ze||(ze=TN()||null),typeof Z=="boolean"?ze:ti(Z)||ze||null}return()=>{k.off("openchange",Y);let Q=hn(re),we=Ce(),Z=_e(y,Q)||we.some(oe=>oe===Q||_e(oe,Q))||T&&Er(T.nodesRef.current,R(),!1).some(oe=>_e(oe.context?.elements.floating,Q)),me=M.current,Ae=H.current,ze=fe(Ae),$={cancelled:!1};ce.current=$,queueMicrotask(()=>{ce.current===$&&(ce.current=null);let oe=kte(ze),se=A.current??typeof me!="boolean";if(!$.cancelled&&me&&!I.current&&Ze(oe)&&(!(!se&&oe!==Q&&Q!==re.body)||Z)){let te={preventScroll:!0};Ae==="keyboard"&&(te.focusVisible=!0),oe.focus(te)}I.current=!1})}},[o,y,ie,M,A,_,k,T,x,R,Ce]),X(()=>{if(!vt.engine.webkit||b||!y)return;let re=hn(Le(y));!Ze(re)||!Ns(re)||_e(y,re)&&re.blur()},[b,y]),X(()=>{if(!(o||!N))return N.setFocusManagerState({modal:d,closeOnFocusOut:c,open:b,onOpenChange:t.setOpen,domReference:x}),()=>{N.setFocusManagerState(null)}},[o,N,d,b,t,c,x]),X(()=>{if(!(o||!ie))return PN(ie),()=>{queueMicrotask(SS)}},[o,ie]);let he=!o&&(d?!C:!0)&&(de||d);return(0,Uu.jsxs)(Dn.Fragment,{children:[he&&(0,Uu.jsx)(md,{"data-type":"inside",ref:K,onFocus:re=>{if(d){let Se=ye();xd(Se[Se.length-1])}else N?.portalNode&&(I.current=!1,Kl(re,N.portalNode)?Ah(x)?.focus():ti(m??N.beforeOutsideRef)?.focus())}}),n,he&&(0,Uu.jsx)(md,{"data-type":"inside",ref:z,onFocus:re=>{d?xd(ye()[0]):N?.portalNode&&(c&&(I.current=!0),Kl(re,N.portalNode)?Oh(x)?.focus():ti(f??N.afterOutsideRef)?.focus())}})]})}var Dn,Uu,CN,za,IN=u(()=>{"use strict";"use client";Dn=l(B(),1);It();Li();Gl();Dl();Da();pt();Fe();Wn();Rr();Pi();gn();pS();po();Cr();Lh();bd();hd();Ot();Lt();Hu();bS();xN();Fh();Ds();Xl();C0();Uu=l(E(),1);CN=20,za=[]});function Gu(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:d=be.triggerPress}=t,c=e.context.dataRef,p=$u.useRef(void 0),f=lo(),m=_t(),g=$u.useMemo(()=>{function h(b,x,y,k){let v=ke(d,x,y);b&&k==="touch"&&a>0?m.start(a,()=>{e.setOpen(!0,v)}):e.setOpen(b,v)}function w(b,x,y){let k=c.current.openEvent,v=e.select("domReferenceElement")!==x;return b&&v||!b||!r?!0:k&&(typeof s=="function"?s():s)?!y(k.type):!1}return{onPointerDown(b){p.current=Zo(b.pointerType,!0)&&dd(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let x=p.current,y=b.nativeEvent,k=e.select("open");if(b.button!==0||o==="click"||Zo(x,!0)&&i)return;let v=w(k,b.currentTarget,P=>P==="click"||P==="mousedown"),R=mt(y),S=Ns(R);if(S||x==="virtual"){h(v,y,S?R:b.currentTarget,x);return}let C=b.currentTarget;f.request(()=>{h(v,y,C,x)})},onClick(b){if(o==="mousedown-only")return;let x=p.current;if(o==="mousedown"&&x){p.current=void 0;return}if(Zo(x,!0)&&i)return;let y=e.select("open"),k=w(y,b.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");h(k,b.nativeEvent,b.currentTarget,x)},onKeyDown(){p.current=void 0}}},[c,o,i,d,e,s,r,f,m,a]);return $u.useMemo(()=>n?{reference:g}:nt,[n,g])}var $u,NN=u(()=>{"use strict";"use client";$u=l(B(),1);Pi();Wn();Ut();po();Cr();Ot();Lt()});function Rte(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,p=t.axis==="x"?i.height:0,f=i.x,m=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),f-=n||0,m-=o||0,(!r||d)&&(f=s&&t.x!=null?t.x:f,m=a&&t.y!=null?t.y:m),r=!0,{width:c,height:p,x:f,y:m,top:m,right:f+c,bottom:m+p,left:f}}}}function MN(e){return e!=null&&e.clientX!=null}function _S(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,d=Ao.useRef(!1),c=Ao.useRef(null),[p,f]=Ao.useState(),[m,g]=Ao.useState([]),h=ne(k=>{e.set("positionReference",k)}),w=ne((k,v,R)=>{d.current||a.current.openEvent&&!MN(a.current.openEvent)||e.set("positionReference",Rte(R??s,{x:k,y:v,axis:o,dataRef:a,pointerType:p}))}),b=ne(k=>{r?c.current||(w(k.clientX,k.clientY,k.currentTarget),g([])):w(k.clientX,k.clientY,k.currentTarget)}),x=Zo(p)?i:r;Ao.useEffect(()=>{if(!n){h(s);return}if(!x)return;function k(){c.current?.(),c.current=null}let v=ot(i);function R(S){let C=mt(S);_e(i,C)?k():w(S.clientX,S.clientY)}return!a.current.openEvent||MN(a.current.openEvent)?c.current=Ve(v,"mousemove",R):h(s),k},[x,n,i,a,s,e,w,h,m]),Ao.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Ao.useEffect(()=>{n&&!i&&(d.current=!1)},[n,i]),Ao.useEffect(()=>{!n&&r&&(d.current=!0)},[n,r]);let y=Ao.useMemo(()=>{function k(v){f(v.pointerType)}return{onPointerDown:k,onPointerEnter:k,onMouseMove:b,onMouseEnter:b}},[b]);return Ao.useMemo(()=>n?{reference:y,trigger:y}:{},[n,y])}var Ao,AN=u(()=>{"use strict";"use client";Ao=l(B(),1);Li();pt();It();po();Cr()});function Cte(){return!1}function Ete(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Ql(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=Cte,bubbles:a,externalTree:d}=t,c=e.useState("open"),p=e.useState("floatingElement"),{dataRef:f,events:m}=e.context,g=Tr(d),h=ne(typeof r=="function"?r:()=>!1),w=typeof r=="function"?h:r,b=w!==!1,x=ne(()=>i),{escapeKey:y,outsidePress:k}=Ete(a),v=qn.useRef(!1),R=qn.useRef(!1),S=qn.useRef(!1),C=qn.useRef(!1),P=qn.useRef(!1),M=qn.useRef(""),A=qn.useRef(null),_=_t(),O=_t(),T=_t(),N=ne(()=>{O.clear(),f.current.insideReactTree=!1}),I=ne(z=>{let G=f.current.floatingContext?.nodeId;return(g?Er(g.nodesRef.current,G):[]).some(q=>q.context?.open&&!q.context.dataRef.current[z])}),L=ne(z=>_h(z,e.select("floatingElement"))||_h(z,e.select("domReferenceElement"))),j=ne(z=>{s()&&e.setOpen(!1,ke(be.triggerPress,z.nativeEvent))}),D=ne(z=>{if(!c||!n||!o||z.key!=="Escape")return;let G=H4(z)?z.nativeEvent:z;if(P.current||G.isComposing||!y&&I("__escapeKeyBubbles"))return;let J=ke(be.escapeKey,G);e.setOpen(!1,J),J.isCanceled||z.preventDefault(),!y&&!J.isPropagationAllowed&&z.stopPropagation()}),H=ne(()=>{f.current.insideReactTree=!0,O.start(0,N)}),V=ne(z=>{if(!c||!n||z.button!==0)return;let G=mt(z.nativeEvent);_e(e.select("floatingElement"),G)&&(v.current||(v.current=!0,R.current=!1))}),U=ne(z=>{!c||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&v.current&&(R.current=!0)});qn.useEffect(()=>{function z(G){G.open||(C.current=!1)}return m.on("openchange",z),()=>{m.off("openchange",z)}},[m]),qn.useEffect(()=>N,[N]),qn.useEffect(()=>{if(!c||!n)return c||(C.current=!1,P.current=!1,M.current="",A.current=null),N;f.current.__escapeKeyBubbles=y,f.current.__outsidePressBubbles=k;let z=new co,G=Le(p);function J(){T.clear(),P.current=!0}function q(){P.current=!0,T.start(vt.engine.webkit?5:0,()=>{P.current=!1})}function de(){S.current=!0,z.start(0,()=>{S.current=!1})}function ie(){v.current=!1,R.current=!1}function ye(){let $=M.current,oe=$==="pen"||!$?"mouse":$,se=x(),te=typeof se=="function"?se():se;return typeof te=="string"?te:te[oe]}function Ce($){let oe=ye();return oe==="intentional"&&$.type!=="click"||oe==="sloppy"&&$.type==="click"}function ce($){let oe=f.current.floatingContext?.nodeId,se=g&&Er(g.nodesRef.current,oe).some(te=>_h($,te.context?.elements.floating));return L($)||se}function he($){if(Ce($)){$.type!=="click"&&!L($)&&(z.clear(),S.current=!1),N();return}if(f.current.insideReactTree){N();return}let oe=mt($),se=`[${Hi("inert")}]`,te=je(oe)?oe.getRootNode():null,ge=Array.from((Ko(te)?te:Le(e.select("floatingElement"))).querySelectorAll(se)),Ke=e.context.triggerElements;if(oe&&(Ke.hasElement(oe)||Ke.hasMatchingElement(Qe=>_e(Qe,oe))))return;let We=je(oe)?oe:null;for(;We&&!Oi(We);){let Qe=Mi(We);if(Oi(Qe)||!je(Qe))break;We=Qe}if(!(ge.length&&je(oe)&&!$4(oe)&&!_e(oe,e.select("floatingElement"))&&ge.every(Qe=>!_e(We,Qe)))){if(Ze(oe)&&!("touches"in $)){let Qe=Oi(oe),jt=mn(oe),vn=/auto|scroll/,no=Qe||vn.test(jt.overflowX),$o=Qe||vn.test(jt.overflowY),ct=no&&oe.clientWidth>0&&oe.scrollWidth>oe.clientWidth,oo=$o&&oe.clientHeight>0&&oe.scrollHeight>oe.clientHeight,ro=jt.direction==="rtl",Go=oo&&(ro?$.offsetX<=oe.offsetWidth-oe.clientWidth:$.offsetX>oe.clientWidth),qt=ct&&$.offsetY>oe.clientHeight;if(Go||qt)return}if(!ce($)){if(ye()==="intentional"){if($.detail!==0&&!Di($)&&!C.current)return;if(S.current){z.clear(),S.current=!1;return}}typeof w=="function"&&!w($)||I("__outsidePressBubbles")||(e.setOpen(!1,ke(be.outsidePress,$)),N())}}}function re($){ye()!=="sloppy"||$.pointerType==="touch"||!e.select("open")||!n||L($)||he($)}function Se($){if(ye()!=="sloppy"||!e.select("open")||!n||L($))return;let oe=$.touches[0];oe&&(A.current={startTime:Date.now(),startX:oe.clientX,startY:oe.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},_.start(1e3,()=>{A.current&&(A.current.dismissOnTouchEnd=!1,A.current.dismissOnMouseDown=!1)}))}function ue($,oe){let se=mt($);if(!se)return;let te=Ve(se,$.type,()=>{oe($),te()})}function Y($){M.current="touch",ue($,Se)}function fe($){_.clear(),$.type==="pointerdown"&&($.button===0&&(C.current=!0),M.current=$.pointerType),!($.type==="mousedown"&&A.current&&!A.current.dismissOnMouseDown)&&ue($,oe=>{oe.type==="pointerdown"?re(oe):he(oe)})}function Q($){if($.type==="pointercancel"&&(C.current=!1),!v.current)return;let oe=R.current;if(ie(),ye()==="intentional"){if($.type==="pointercancel"){oe&&de();return}if(!ce($)){if(oe){de();return}typeof w=="function"&&!w($)||(z.clear(),S.current=!0,N())}}}function we($){if(ye()!=="sloppy"||!A.current||L($))return;let oe=$.touches[0];if(!oe)return;let se=Math.abs(oe.clientX-A.current.startX),te=Math.abs(oe.clientY-A.current.startY),ge=Math.sqrt(se*se+te*te);ge>5&&(A.current.dismissOnTouchEnd=!0),ge>10&&(he($),_.clear(),A.current=null)}function Z($){ue($,we)}function me($){ye()!=="sloppy"||!A.current||L($)||(A.current.dismissOnTouchEnd&&he($),_.clear(),A.current=null)}function Ae($){ue($,me)}let ze=Gn(o&&Gn(Ve(G,"keydown",D),Ve(G,"compositionstart",J),Ve(G,"compositionend",q)),b&&Gn(Ve(G,"click",fe,!0),Ve(G,"pointerdown",fe,!0),Ve(G,"pointerup",Q,!0),Ve(G,"pointercancel",Q,!0),Ve(G,"mousedown",fe,!0),Ve(G,"mouseup",Q,!0),Ve(G,"touchstart",Y,{capture:!0,passive:!0}),Ve(G,"touchmove",Z,{capture:!0,passive:!0}),Ve(G,"touchend",Ae,{capture:!0,passive:!0})));return()=>{ze(),z.clear(),ie(),S.current=!1}},[f,p,o,b,w,c,n,y,k,D,N,x,I,L,g,e,_,T]);let W=qn.useMemo(()=>({onKeyDown:D,onPointerDown:j,onClick:j}),[D,j]),K=qn.useMemo(()=>({onKeyDown:D,onPointerDown:U,onMouseDown:U,onClickCapture:H,onMouseDownCapture(z){H(),V(z)},onPointerDownCapture(z){H(),V(z)},onMouseUpCapture:H,onTouchEndCapture:H,onTouchMoveCapture:H}),[D,H,V,U]);return qn.useMemo(()=>n?{reference:W,floating:K,trigger:W}:{},[n,W,K])}var qn,ON=u(()=>{"use strict";"use client";qn=l(B(),1);Li();Gl();gn();pt();Wn();It();Rr();Ds();Ot();Lt();Hu();po();Cr();bd()});var LN=u(()=>{"use strict"});var yd,jh=u(()=>{"use strict";un();Ot();Lt();yd=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(it(99,this.componentName,t,this.componentName));n.setOpen(!0,ke(be.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ke(be.imperativeAction))}}});function DN(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),d=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),p=s;return t.useSyncedValue("floatingId",r),X(()=>{let f={open:a,floatingId:r,referenceElement:d,floatingElement:c};je(d)&&(f.domReferenceElement=d),o.state.positionReference===o.state.referenceElement&&(f.positionReference=d),o.update(f)},[a,r,d,c,o]),o.context.onOpenChange=p,o.context.nested=i,o}var VN=u(()=>{"use strict";"use client";Fe();It()});function zh(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=ne(r),{mounted:d,setMounted:c,transitionStatus:p}=Ii(t,!1,!1,s),f=t?!1:o;X(()=>{t&&a(!1)},[t,a]);let m=kS.useRef(d),g=kS.useRef(!1),h=ah(),w=()=>{m.current=!1,c(!1),i()};X(()=>{m.current=d,g.current&&(g.current=!1,!t&&d&&w())});let b=ne(()=>{if(m.current){if(t){g.current=!0,h();return}w()}});return To({enabled:d&&!t&&!f,open:t,ref:n,onComplete(){t||b()}}),{mounted:d,transitionStatus:p,preventUnmountingOnClose:f,forceUnmount:b}}var kS,RS=u(()=>{"use strict";"use client";kS=l(B(),1);pt();Fe();V0();sd();Aa()});function FN(e){return t=>t==="touch"?e.current:!0}function Uh(e,t=!1){let n=Oa(),o=ja()!=null,r=ft(()=>e(n,o)).current;return DN({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function Wh({handle:e,store:t}){return X(()=>e.attachStore(t),[e,t]),null}function BN(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function Tte(e,t){let n=CS.useRef(null);return ne(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),BN(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),BN(t))})}function ES(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function TS(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function jN(e,t,n,o={}){let r=n.reason,i=r===be.triggerHover,s=t&&r===be.triggerFocus,a=!t&&(r===be.triggerPress||r===be.escapeKey),d=TS(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let p=ES(e.state,t,n.trigger,d()),f={...o.extraState,...p};s?f.instantType="focus":a?f.instantType="dismiss":i&&(f.instantType=void 0),e.update(f)};i?HN.flushSync(c):c()}function $h(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=Tte(e,n),s=ne(d=>{let c=n.select("open"),p=n.select("activeTriggerId");if(p===e){let f={activeTriggerElement:d,...c?o:null};n.update(f);return}if(p==null&&c&&!n.state.openedWithoutTrigger){let f={activeTriggerId:e??null,activeTriggerElement:d,...o};n.update(f)}}),a=ne(d=>{i(d),d&&s(d)});return X(()=>(a(t.current),()=>a(null)),[a,t,n,e]),X(()=>{if(r){let d={activeTriggerElement:t.current,...o};n.update(d)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function Gh(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=CS.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");X(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,c={};e.state.triggerCount!==d&&(c.triggerCount=d);let p=e.select("activeTriggerId"),f=null;if(p){let m=e.context.triggerElements.getById(p);if(m)o.current=p,m!==e.state.activeTriggerElement&&(c.activeTriggerElement=m);else{for(let[g,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g;break}c.activeTriggerId===void 0&&(o.current===p?f=p:o.current=null)}}else o.current=null;if(!f&&!p&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,h]=m.value;c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),f&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===f&&!e.context.triggerElements.getById(f)){let m=ke(be.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function qh(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=zh({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return ft(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Yh(e,t){e.useSyncedValues(t),X(()=>()=>{e.update({activeTriggerProps:nt,inactiveTriggerProps:nt,popupProps:nt})},[e])}function zN(e,t){X(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),X(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var CS,HN,wd,PS=u(()=>{"use strict";"use client";CS=l(B(),1),HN=l(vr(),1);Ut();ku();pt();Fe();Un();wh();Ds();VN();RS();Ot();Lt();wd={tabIndex:-1,[Tu]:""}});var Fi,UN=u(()=>{"use strict";Fi=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var WN=u(()=>{"use strict"});function qu(){return{s:Nte,v:void 0,o:null,p:null}}function Mte(e){return e instanceof GN?e.deref():e}function Ate(e,t={}){let n=qu(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,a=0,d,c=0,p=!1;function f(){a>=r&&(s=n,n=qu(),a=0)}function m(){let g=n,{length:h}=arguments;for(let x=0,y=h;x<y;x++){let k=arguments[x];if(typeof k=="function"||typeof k=="object"&&k!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let R=v.get(k);R===void 0?(g=qu(),v.set(k,g)):g=R}else{let v=g.p;v===null&&(g.p=v=new Map);let R=v.get(k);R===void 0?(g=qu(),v.set(k,g),a++):g=R}}if(g.s===Kh)return g.v;if(s!==null){let x=s;for(let y=0,k=h;y<k;y++){let v=arguments[y],R;if(typeof v=="function"||typeof v=="object"&&v!==null){let S=x.o;R=S!==null?S.get(v):void 0}else{let S=x.p;R=S!==null?S.get(v):void 0}if(R===void 0){x=null;break}x=R}if(x!==null&&x.s===Kh){let y=g;return y.s=Kh,y.v=x.v,f(),x.v}}let w=g,b=e.apply(null,arguments);if(c++,o){let x=Mte(d);x!=null&&o(x,b)&&(b=x,c!==0&&c--),d=typeof b=="object"&&b!==null||typeof b=="function"?new GN(b):b}return w.s=Kh,w.v=b,i&&f(),b}return m.clearCache=()=>{n=qu(),s=null,a=0,m.resetResultsCount()},m.resultsCount=()=>c,m.resetResultsCount=()=>{c=0},m}function Ote(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function Lte(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function Dte(e){let t=Array.isArray(e[0])?e[0]:e;return Lte(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function qN(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,a,d={},c=r.pop();typeof c=="object"&&(d=c,c=r.pop()),Ote(c,`createSelector expects an output function after the inputs, but received: [${typeof c}]`);let p={...n,...d},{memoize:f,memoizeOptions:m=[],argsMemoize:g=Ate,argsMemoizeOptions:h=[]}=p,w=$N(m),b=$N(h),x=Dte(r),y=f(function(){return i++,c.apply(null,arguments)},...w),k=!0,v=g(function(){s++;let{length:S}=x,C=new Array(S);for(let P=0;P<S;P++)C[P]=x[P].apply(null,arguments);return a=y.apply(null,C),a},...b);return Object.assign(v,{resultFunc:c,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>a,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:f,argsMemoize:g})};return Object.assign(o,{withTypes:()=>o}),o}function Vte(e){let t;return{get(n){return t&&e(t.key,n)?t.value:IS},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function Bte(e,t){let n=[];function o(a){let d=n.findIndex(c=>t(c.key,a));if(d>-1){let c=n[d];return d>0&&(n.splice(d,1),n.unshift(c)),c.value}return IS}function r(a,d){n.unshift({key:a,value:d}),n.length>e&&n.pop()}function i(a,d){let c=n,{length:p}=c;for(let f=0;f<p;f++){let m=c[f];if(d(m.value,a))return m}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function Fte(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function NS(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=Hte,maxSize:r=1,resultEqualityCheck:i}=n,s=Fte(o),a=0,d=r<=1?Vte(s):Bte(r,s);function c(){let p=d.get(arguments);if(p===IS){if(p=e.apply(null,arguments),a++,i){let f=d.findMatchingEntry(p,i);f&&(p=f.value,a!==0&&a--)}d.put(arguments,p)}return p}return c.clearCache=()=>{d.clear(),c.resetResultsCount()},c.resultsCount=()=>a,c.resetResultsCount=()=>{a=0},c}var Pte,Ite,GN,Nte,Kh,IS,$N,Hte,MS=u(()=>{"use strict";Pte=class{constructor(e){this.value=e}deref(){return this.value}},Ite=()=>typeof WeakRef>"u"?Pte:WeakRef,GN=Ite(),Nte=0,Kh=1;IS=Symbol("NOT_FOUND");$N=e=>Array.isArray(e)?e:[e];Hte=(e,t)=>e===t});var YN=u(()=>{"use strict";MS()});var KN,jte,zte,Qye,XN=u(()=>{"use strict";un();MS();YN();KN={maxSize:1,equalityCheck:Object.is},jte=qN({memoize:NS,memoizeOptions:KN}),zte=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...KN,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],a=o.length===1?[f=>f,s]:o,d=a.length-1,c=s.length===0?0:s.length-d;if(c<0||c>3)throw new Error(it(2));return(f,m,g,h)=>{let w=f.__cacheKey__;w||(w={id:i},f.__cacheKey__=w,i+=1);let b=r.get(w);if(!b){let x=a,y=[void 0,void 0,void 0];switch(c){case 0:break;case 1:{x=[...a.slice(0,-1),()=>y[0],s];break}case 2:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}n&&(x=[...x,n]),b=jte(...x),b.selectorArgs=y,r.set(w,b)}switch(c){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=g;case 1:b.selectorArgs[0]=m;case 0:default:}switch(c){case 0:return b(f);case 1:return b(f,m);case 2:return b(f,m,g);default:return b(f,m,g,h)}}}},Qye=zte()});var JN=bt(ZN=>{"use strict";var vd=B();function Ute(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Wte=typeof Object.is=="function"?Object.is:Ute,$te=vd.useState,Gte=vd.useEffect,qte=vd.useLayoutEffect,Yte=vd.useDebugValue;function Kte(e,t){var n=t(),o=$te({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return qte(function(){r.value=n,r.getSnapshot=t,AS(r)&&i({inst:r})},[e,n,t]),Gte(function(){return AS(r)&&i({inst:r}),e(function(){AS(r)&&i({inst:r})})},[e]),Yte(n),n}function AS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Wte(e,n)}catch{return!0}}function Xte(e,t){return t()}var Zte=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Xte:Kte;ZN.useSyncExternalStore=vd.useSyncExternalStore!==void 0?vd.useSyncExternalStore:Zte});var Yu=bt((nwe,QN)=>{"use strict";QN.exports=JN()});var tM=bt(eM=>{"use strict";var Xh=B(),Jte=Yu();function Qte(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ene=typeof Object.is=="function"?Object.is:Qte,tne=Jte.useSyncExternalStore,nne=Xh.useRef,one=Xh.useEffect,rne=Xh.useMemo,ine=Xh.useDebugValue;eM.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=nne(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=rne(function(){function d(g){if(!c){if(c=!0,p=g,g=o(g),r!==void 0&&s.hasValue){var h=s.value;if(r(h,g))return f=h}return f=g}if(h=f,ene(p,g))return h;var w=o(g);return r!==void 0&&r(h,w)?(p=g,h):(p=g,f=w)}var c=!1,p,f,m=n===void 0?null:n;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,n,o,r]);var a=tne(e,i[0],i[1]);return one(function(){s.hasValue=!0,s.value=a},[a]),ine(a),a}});var oM=bt((rwe,nM)=>{"use strict";nM.exports=tM()});function iM(){return LS}function sM(e){OS.push(e)}function Ku(e){let t=(n,o)=>{let r=ft(sne).current,i;try{LS=r;for(let s of OS)s.before(r);i=e(n,o);for(let s of OS)s.after(r);r.didInitialize=!0}finally{LS=void 0}return i};return t.displayName=e.displayName||e.name,t}function Zh(e){return rM.forwardRef(Ku(e))}function sne(){return{didInitialize:!1}}var rM,OS,LS,Sd=u(()=>{"use strict";rM=l(B(),1);Un();OS=[]});function Jh(e,t,n,o,r){return lne(e,t,n,o,r)}function cne(e,t,n,o,r){let i=aM.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,DS.useSyncExternalStore)(e.subscribe,i,i)}function dne(e,t,n,o,r){let i=iM();if(!i)return cne(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function pne(e,t,n,o,r){return(0,lM.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var aM,DS,lM,ane,lne,Qh=u(()=>{"use strict";aM=l(B(),1),DS=l(Yu(),1),lM=l(oM(),1);Kg();Sd();ane=od(19),lne=ane?dne:pne;sM({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,DS.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var eb,VS=u(()=>{"use strict";Qh();eb=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return Jh(this,t,n,o,r)}}});var ec,Pr,cM=u(()=>{"use strict";"use client";ec=l(B(),1);VS();Qh();pt();Fe();Ut();Pr=class extends eb{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){ec.useDebugValue(t);let o=this;X(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;X(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);X(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){ec.useDebugValue(t);let o=this,r=n!==void 0;X(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return ec.useDebugValue(t),Jh(this,this.selectors[t],n,o,r)}useContextCallback(t,n){ec.useDebugValue(t);let o=ne(n??tt);this.context[t]=o}useStateSetter(t){let n=ec.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}}});var tb,une,fne,dM,pM=u(()=>{"use strict";"use client";tb=l(B(),1),une=l(vr(),1),fne=l(Yu(),1),dM=l(E(),1)});var _d=u(()=>{"use strict";WN();XN();Qh();VS();cM();pM()});var Vs=u(()=>{"use strict";po();bd();Cr();hd();Lh()});var mne,kd,BS=u(()=>{"use strict";_d();RN();Vs();mne={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},kd=class extends Pr{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:kN(),nested:o,triggerElements:i},mne),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&F4(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function ob(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new kd({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:nt,inactiveTriggerProps:nt,popupProps:nt}}function fM(e,t){return t!==void 0&&nb(e)&&Xu(e)===t}function gne(e,t){return fM(e,t)?!0:t!==void 0&&nb(e)&&Xu(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Xu,nb,uM,rb,mM=u(()=>{"use strict";Ut();BS();Xu=e=>e.triggerIdProp??e.activeTriggerId,nb=e=>e.openProp??e.open,uM=e=>(e.popupElement?.id??e.floatingId)||void 0;rb={open:nb,mounted:e=>e.mounted,transitionStatus:e=>nb(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Xu,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:uM,isTriggerActive:(e,t)=>t!==void 0&&Xu(e)===t,isOpenedByTrigger:(e,t)=>fM(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Xu(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>gne(e,t)?uM(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function ib(e){let t=HS.useCallback(o=>e===void 0?tt:e.subscribeStore(o),[e]),n=HS.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,gM.useSyncExternalStore)(t,n,()=>e?.serverStore)}var HS,gM,hM=u(()=>{"use strict";"use client";HS=l(B(),1),gM=l(Yu(),1);Ut()});var Ir=u(()=>{"use strict";LN();jh();PS();UN();mM();hM()});function FS(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Oa(),i=ja()!=null,s=ft(()=>new kd({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new Fi,floatingId:r,syncOnly:!1,nested:i})).current;return X(()=>{let a={open:t,floatingId:r};o.reference!==void 0&&(a.referenceElement=o.reference,a.domReferenceElement=je(o.reference)?o.reference:null),o.floating!==void 0&&(a.floatingElement=o.floating),s.update(a)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var bM=u(()=>{"use strict";"use client";It();ku();Fe();Un();Ir();Ds();BS()});function zS(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=ji.useRef(!1),a=ji.useRef(null),d=ji.useRef(!0),c=_t();ji.useEffect(()=>{let f=e.select("domReferenceElement");if(!n)return;let m=ot(f);function g(){let b=e.select("domReferenceElement");!e.select("open")&&Ze(b)&&b===hn(Le(b))&&(s.current=!0,a.current=b)}function h(){d.current=!0}function w(){d.current=!1}return Gn(Ve(m,"blur",g),jS&&Ve(m,"keydown",h,!0),jS&&Ve(m,"pointerdown",w,!0))},[e,n]),ji.useEffect(()=>{if(!n)return;function f(m){if(m.reason===be.triggerPress||m.reason===be.escapeKey){let g=e.select("domReferenceElement");je(g)&&(a.current=g,s.current=!0)}}return r.on("openchange",f),()=>{r.off("openchange",f)}},[r,n,e]);let p=ji.useMemo(()=>{function f(){s.current=!1,a.current=null}return{onMouseLeave(){f()},onFocus(m){let g=m.currentTarget;if(s.current){if(a.current===g)return;f()}let h=mt(m.nativeEvent);if(je(h)){if(jS&&!m.relatedTarget){if(!d.current&&!Ns(h))return}else if(!G4(h))return}let w=Va(m.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:x}=m;if(e.select("open")&&w||!o){e.setOpen(!0,ke(be.triggerFocus,b,x));return}c.start(o,()=>{s.current||e.setOpen(!0,ke(be.triggerFocus,b,x))})},onBlur(m){f();let g=m.relatedTarget,h=m.nativeEvent,w=je(g)&&g.hasAttribute(Hi("focus-guard"))&&g.getAttribute("data-type")==="outside";c.start(0,()=>{let b=e.select("domReferenceElement"),x=hn(Le(b));!g&&x===b||_e(i.current.floatingContext?.refs.floating.current,x)||_e(b,x)||w||Va(g??x,e.context.triggerElements)||e.setOpen(!1,ke(be.triggerFocus,h))})}}},[i,o,e,c]);return ji.useMemo(()=>n?{reference:p,trigger:p}:{},[n,p])}var ji,jS,xM=u(()=>{"use strict";"use client";ji=l(B(),1);Li();Rr();Gl();gn();Wn();It();Hu();po();Ot();Lt();jS=vt.os.mac&&vt.engine.webkit});function Rd(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&sb.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),sb.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function ab(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=sb.get(n);i&&i!==e&&Rd(i),Rd(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,sb.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Cd(e){let t=e.context.dataRef.current,n=ft(()=>t.hoverInteractionState??US.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),rd(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var US,sb,lb=u(()=>{"use strict";"use client";Zg();Un();Wn();Vs();US=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new co;restTimeout=new co;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},sb=new WeakMap});function $S(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:d}=e.context,c=Tr(),p=ja(),f=Cd(e),m=_t(),g=ne(()=>kh(d.current.openEvent?.type,f.interactedInside)),h=ne(()=>q4(d.current.openEvent?.type)),w=ne(()=>{Rd(f)});X(()=>{i||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,w())},[i,f,w]),WS.useEffect(()=>w,[w]),X(()=>{if(n&&i&&f.handleCloseOptions?.blockPointerEvents&&h()&&je(a)&&s){let b=a,x=s,y=Le(s),k=c?.nodesRef.current.find(C=>C.id===p)?.context?.elements.floating;k&&(k.style.pointerEvents="");let v=f.pointerEventsScopeElement!==x?f.pointerEventsScopeElement:null,R=k!==x?k:null,S=f.handleCloseOptions?.getScope?.()??v??R??ni(b,"[data-rootownerid]")??y.body;return ab(f,{scopeElement:S,referenceElement:b,floatingElement:x}),()=>{w()}}},[n,i,a,s,f,h,c,p,w]),WS.useEffect(()=>{if(!n)return;function b(){return!!(c&&p&&Er(c.nodesRef.current,p).length>0)}function x(C){let P=ri(o,"close",f.pointerType),M=()=>{e.setOpen(!1,ke(be.triggerHover,C)),c?.events.emit("floating.closed",C)};P?f.openChangeTimeout.start(P,M):(f.openChangeTimeout.clear(),M())}function y(C){let P=mt(C);if(!aS(P)){f.interactedInside=!1;return}f.interactedInside=ni(P,"[aria-haspopup]")!=null}function k(){f.openChangeTimeout.clear(),m.clear(),c?.events.off("floating.closed",R),w()}function v(C){if(b()&&c){c.events.on("floating.closed",R);return}if(Va(C.relatedTarget,e.context.triggerElements))return;let P=d.current.floatingContext?.nodeId??r,M=C.relatedTarget;if(!(c&&P&&je(M)&&Er(c.nodesRef.current,P,!1).some(_=>_e(_.context?.elements.floating,M)))){if(f.handler){f.handler(C);return}w(),h()&&!g()&&x(C)}}function R(C){!c||!p||b()||m.start(0,()=>{c.events.off("floating.closed",R),e.setOpen(!1,ke(be.triggerHover,C)),c.events.emit("floating.closed",C)})}let S=s;return Gn(S&&Ve(S,"mouseenter",k),S&&Ve(S,"mouseleave",v),S&&Ve(S,"pointerdown",y,!0),()=>{c?.events.off("floating.closed",R)})},[n,s,e,d,o,r,h,g,w,f,c,p,m])}var WS,yM=u(()=>{"use strict";"use client";WS=l(B(),1);Li();Gl();Fe();gn();pt();Wn();It();Ot();Lt();Ds();po();bd();lb();Au()});function GS(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:d=hne,externalTree:c,isActiveTrigger:p=!0,getHandleCloseContext:f,isClosing:m,shouldOpen:g,guardStaleOpen:h=!1}=t,{dataRef:w,events:b}=e.context,x=Tr(c),y=Cd(e),k=Ua.useRef(!1),v=wt(r),R=wt(o),S=wt(s),C=wt(n),P=wt(g),M=wt(m),A=ne(()=>kh(w.current.openEvent?.type,y.interactedInside)),_=ne(()=>P.current?.()!==!1),O=ne((I,L,j)=>{let D=e.context.triggerElements;if(D.hasElement(L))return!I||!_e(I,L);if(!je(j))return!1;let H=j;return D.hasMatchingElement(V=>_e(V,H))&&(!I||!_e(I,H))}),T=ne(()=>{if(!y.handler)return;Le(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),N=ne(()=>{Rd(y)});return p&&(y.handleCloseOptions=r?.__options),Ua.useEffect(()=>T,[T]),Ua.useEffect(()=>{if(!n)return;function I(L){L.open?k.current=!1:(k.current=L.reason===be.triggerHover,T(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return b.on("openchange",I),()=>{b.off("openchange",I)}},[n,b,y,T]),Ua.useEffect(()=>{if(!n)return;function I(U,W=!0){let K=ri(R.current,"close",y.pointerType);K?y.openChangeTimeout.start(K,()=>{e.setOpen(!1,ke(be.triggerHover,U)),x?.events.emit("floating.closed",U)}):W&&(y.openChangeTimeout.clear(),e.setOpen(!1,ke(be.triggerHover,U)),x?.events.emit("floating.closed",U))}let L=d.current??(p?e.select("domReferenceElement"):null);if(!je(L))return;function j(U){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!Zo(y.pointerType))return;let W=lS(S.current),K=ri(R.current,"open",y.pointerType),z=mt(U),G=U.currentTarget??null,J=e.select("domReferenceElement"),q=G;if(je(z)&&!e.context.triggerElements.hasElement(z)){for(let ue of e.context.triggerElements.elements())if(_e(ue,z)){q=ue;break}}je(G)&&je(J)&&!e.context.triggerElements.hasElement(G)&&_e(G,J)&&(q=J);let de=q==null?!1:O(J,q,z),ie=e.select("open"),ye=M.current?.()??e.select("transitionStatus")==="ending",Ce=!ie&&ye&&k.current,ce=!de&&je(q)&&je(J)&&_e(J,q)&&Ce,he=W>0&&!K,re=de&&(ie||Ce)||ce,Se=!ie||de;if(re){_()&&e.setOpen(!0,ke(be.triggerHover,U,q));return}he||(K?y.openChangeTimeout.start(K,()=>{Se&&_()&&e.setOpen(!0,ke(be.triggerHover,U,q))}):Se&&_()&&e.setOpen(!0,ke(be.triggerHover,U,q)))}function D(U){if(A()){N();return}T();let W=e.select("domReferenceElement"),K=Le(W);y.restTimeout.clear(),y.restTimeoutPending=!1;let z=w.current.floatingContext??f?.();if(Va(U.relatedTarget,e.context.triggerElements))return;if(v.current&&z){e.select("open")||y.openChangeTimeout.clear();let J=d.current;y.handler=v.current({...z,tree:x,x:U.clientX,y:U.clientY,onClose(){N(),T(),C.current&&!A()&&J===e.select("domReferenceElement")&&I(U,!0)}}),K.addEventListener("mousemove",y.handler),y.handler(U);return}(y.pointerType==="touch"?!_e(e.select("floatingElement"),U.relatedTarget):!0)&&I(U)}function H(U){_e(L,U.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let V=h?Ve(L,"mouseout",H):void 0;return a?Gn(Ve(L,"mousemove",j,{once:!0}),Ve(L,"mouseenter",j),Ve(L,"mouseleave",D),V):Gn(Ve(L,"mouseenter",j),Ve(L,"mouseleave",D),V)},[T,N,w,R,e,n,v,y,p,O,A,i,a,S,d,x,C,f,M,_,h]),Ua.useMemo(()=>{if(!n)return;function I(L){y.pointerType=L.pointerType}return{onPointerDown:I,onPointerEnter:I,onMouseMove(L){let{nativeEvent:j}=L,D=L.currentTarget,H=e.select("domReferenceElement"),V=e.select("open"),U=O(H,D,L.target);if(i&&!Zo(y.pointerType))return;if(V&&U&&y.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let G=y.handleCloseOptions?.getScope?.()??D.ownerDocument.body;ab(y,{scopeElement:G,referenceElement:D,floatingElement:z})}}let W=lS(S.current);if(V&&!U||W===0||!U&&y.restTimeoutPending&&L.movementX**2+L.movementY**2<2)return;y.restTimeout.clear();function K(){if(y.restTimeoutPending=!1,A())return;let z=e.select("open");!y.blockMouseMove&&(!z||U)&&_()&&e.setOpen(!0,ke(be.triggerHover,j,D))}y.pointerType==="touch"?wM.flushSync(()=>{K()}):U&&V?K():(y.restTimeoutPending=!0,y.restTimeout.start(W,K))}}},[n,y,A,O,i,e,S,_])}var Ua,wM,hne,vM=u(()=>{"use strict";"use client";Ua=l(B(),1),wM=l(vr(),1);Li();Gl();gn();pt();Da();It();Ot();Lt();Ds();po();Cr();lb();Au();hne={current:null}});function SM(e){return vt.engine.webkit&&e.movementX===0&&e.movementY===0}function db(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function cb(e,t){return db(t,e===tS||e===yh,e===Pu||e===Iu)}function qS(e,t,n){return db(t,e===yh,n?e===Pu:e===Iu)||e==="Enter"||e===" "||e===""}function bne(e,t,n){return db(t,n?e===Pu:e===Iu,e===yh)}function xne(e,t,n,o){let r=n?e===Iu:e===Pu,i=e===tS;return t==="both"||t==="horizontal"&&o?e==="Escape":db(t,r,i)}function YS(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:a=!1,loopFocus:d=!1,nested:c=!1,rtl:p=!1,virtual:f=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:h=!0,disabledIndices:w=void 0,orientation:b="vertical",triggerOrientation:x=b,parentOrientation:y,id:k,resetOnPointerLeave:v=!0,externalTree:R,nestedReturnFocusRef:S,grid:C}=t,P=C!=null,M=e.useState("open"),A=e.useState("floatingElement"),_=e.useState("domReferenceElement"),O=e.context.dataRef,T=$l(A),N=Mu(_),I=wt(T),L=ja(),j=Tr(R),D=Vn.useRef(m),H=Vn.useRef(s??-1),V=Vn.useRef(null),U=Vn.useRef(!0),W=ne($=>{r(H.current===-1?null:H.current,$)}),K=Vn.useRef(!!A),z=Vn.useRef(M),G=Vn.useRef(!1),J=Vn.useRef(!1),q=Vn.useRef(null),de=wt(w),ie=wt(M),ye=wt(s),Ce=wt(v),ce=lo(),he=lo(),re=ne(()=>{ce.cancel();function $(ge){f||(q.current=xd(ge,{sync:G.current,preventScroll:!0}))}let oe=n.current[H.current],se=J.current;oe&&$(oe),(G.current?ge=>ge():ge=>ce.request(ge))(()=>{let ge=n.current[H.current]||oe;if(!ge)return;oe||$(ge),we&&(se||!U.current)&&ge.scrollIntoView?.({block:"nearest",inline:"nearest"})})});X(()=>{O.current.orientation=b},[O,b]),X(()=>{M||(V.current=null),(!M||m!=="auto")&&(D.current=m)},[M,m]),X(()=>{i&&(M&&A?(H.current=s??-1,D.current&&s!=null&&(J.current=!0,W())):K.current&&(H.current=-1,W()))},[i,M,A,s,W]),X(()=>{if(i){if(!M){G.current=!1;return}if(A)if(o==null){if(G.current=!1,ye.current!=null)return;if(K.current&&(H.current=-1,re()),(!z.current||!K.current)&&D.current&&(V.current!=null||D.current===!0&&V.current==null)){let $=0,oe=()=>{n.current[0]==null?($<2&&($?te=>he.request(te):queueMicrotask)(oe),$+=1):(H.current=V.current==null||qS(V.current,x,p)||c?ql(n):gd(n),V.current=null,W())};oe()}}else Os(n.current,o)||(H.current=o,re(),J.current=!1)}},[i,M,A,o,ye,c,n,x,p,W,re,he]),X(()=>{if(!i||A||!j||f||!K.current)return;let $=j.nodesRef.current,oe=$.find(ge=>ge.id===L)?.context?.elements.floating,se=hn(Le(_??oe??null)),te=$.some(ge=>ge.context&&_e(ge.context.elements.floating,se));oe&&!te&&U.current&&oe.focus({preventScroll:!0})},[i,A,_,j,L,f]),X(()=>{z.current=M,K.current=!!A});let Se=o!=null,ue=ne($=>{if(!ie.current)return;let oe=n.current.indexOf($.currentTarget);oe!==-1&&(H.current!==oe||o!==oe)&&(H.current=oe,W($))}),Y=ne(()=>y??j?.nodesRef.current.find($=>$.id===L)?.context?.dataRef?.current.orientation),fe=ne(()=>ql(n,de.current)),Q=ne($=>{if(U.current=!1,G.current=!0,$.which===229||!ie.current&&$.currentTarget===I.current)return;if(c&&xne($.key,b,p,P)){cb($.key,Y())||No($),e.setOpen(!1,ke(be.listNavigation,$.nativeEvent));let ge=S?.current??_;Ze(ge)&&ge.focus();return}o!=null&&o!==H.current&&!Os(n.current,o)&&(H.current=o);let oe=H.current,se=ql(n,w),te=gd(n,w);if(N||($.key==="Home"&&(No($),H.current=se,W($)),$.key==="End"&&(No($),H.current=te,W($))),C!=null){let ge=C($,H.current,n,b,d,p,w,se,te);if(ge!=null&&ge!==H.current&&(H.current=ge,W($)),b==="both")return}if(cb($.key,b)){No($);let ge=hn($.currentTarget.ownerDocument);if(M&&!f&&_e($.currentTarget,ge)&&!n.current.some(Qe=>Qe!=null&&_e(Qe,ge))){H.current=qS($.key,b,p)?se:te,W($),o===H.current&&re();return}let{index:Ke,wrapped:We}=rN(n.current,oe,{decrement:!qS($.key,b,p),loopFocus:d,allowEscape:a,disabledIndices:w,minIndex:se,maxIndex:te});We&&(G.current=!1),H.current=Ke,W($)}}),we=Vn.useMemo(()=>({onFocus(oe){G.current=!0,ue(oe)},onClick({currentTarget:oe}){f||oe.focus({preventScroll:!0})},onMouseMove(oe){SM(oe)||(G.current=!0,J.current=!1,g&&ue(oe))},onPointerLeave(oe){if(!ie.current||!U.current||oe.pointerType==="touch")return;G.current=!0;let se=oe.relatedTarget;if(!(!g||n.current.includes(se))&&Ce.current&&(q.current?.(),q.current=null,H.current=-1,W(oe),!f)){let te=I.current,ge=hn(Le(te));te&&_e(te,ge)&&te.focus({preventScroll:!0})}}}),[ue,ie,I,g,n,W,Ce,f]),Z=Vn.useMemo(()=>f&&M&&Se&&{"aria-activedescendant":`${k}-${o}`},[f,M,Se,k,o]),me=Vn.useMemo(()=>({...N?{}:Z,onKeyDown($){if($.key==="Tab"&&$.shiftKey&&M&&!f){let oe=mt($.nativeEvent);if(oe&&!_e(I.current,oe))return;No($);let se=ke(be.focusOut,$.nativeEvent);e.setOpen(!1,se);let te=S?.current??_;!se.isCanceled&&Ze(te)&&te.focus();return}Q($)},onPointerMove($){SM($)||(U.current=!0)}}),[Z,Q,I,N,e,M,f,_,S]),Ae=Vn.useMemo(()=>{function $(te){e.setOpen(!0,ke(be.listNavigation,te.nativeEvent,te.currentTarget))}function oe(te){m==="auto"&&Di(te.nativeEvent)&&(D.current=!f)}function se(te){D.current=m,m==="auto"&&dd(te.nativeEvent)&&(D.current=!0)}return{onKeyDown(te){let ge=e.select("open");U.current=!1;let Ke=te.key.startsWith("Arrow"),We=bne(te.key,Y(),p),Qe=cb(te.key,ge?b:x),jt=(c?We:Qe)||te.key==="Enter"||te.key.trim()==="";if(f&&ge&&(!c||Ns(te.currentTarget)))return Q(te);if(!(!ge&&!h&&Ke)){if(jt){let vn=cb(te.key,Y());V.current=c&&vn?null:te.key}if(c){We&&(No(te),ge?(H.current=fe(),W(te),f&&I.current?.focus()):$(te));return}Qe&&(ye.current!=null&&(H.current=ye.current),No(te),!ge&&h?$(te):Q(te),ge&&W(te))}},onFocus(te){te.target===te.currentTarget&&e.select("open")&&!f&&(H.current=-1,W(te))},onPointerDown:se,onPointerEnter:se,onMouseDown:oe,onClick:oe}},[Q,m,fe,c,W,e,h,b,x,Y,p,ye,f,I]),ze=Vn.useMemo(()=>({...Z,...Ae}),[Z,Ae]);return Vn.useMemo(()=>i?{reference:ze,floating:me,item:we,trigger:Ae}:{},[i,ze,me,Ae,we])}var Vn,_M=u(()=>{"use strict";"use client";Vn=l(B(),1);Pi();Fe();gn();pt();Da();Rr();It();Ot();Lt();Ds();hd();wh();po();bS();Cr()});function KS(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:a,enabled:d=!0,resetMs:c=750,selectedIndex:p=null}=t,f=ne(a),m=e.useState("open"),g=_t(),h=tc.useRef(""),w=tc.useRef(p??r??-1),b=tc.useRef(null),x=ne(v=>{function R(N){return o?.current[N]}function S(N){let I=R(N);return I&&!Yl(I)||I?.matches(":disabled")?!1:s==null||!Ls(_r,N,s)}function C(N,I,L=0){if(N.length===0)return-1;let j=(L%N.length+N.length)%N.length,D=I.toLowerCase();for(let H=0;H<N.length;H+=1){let V=(j+H)%N.length;if(!(!N[V]?.toLowerCase().startsWith(D)||!S(V)))return V}return-1}let P=n.current;if(h.current.length>0&&v.key===" "&&(No(v),f?.(!0)),h.current.length>0&&h.current[0]!==" "&&C(P,h.current)===-1&&v.key!==" "&&f?.(!1),P==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;m&&v.key!==" "&&(No(v),f?.(!0));let M=h.current==="";M&&(w.current=p??r??-1),P.every((N,I)=>N&&S(I)?N[0]?.toLowerCase()!==N[1]?.toLowerCase():!0)&&h.current===v.key&&(h.current="",w.current=b.current),h.current+=v.key,g.start(c,()=>{h.current="",w.current=b.current,f?.(!1)});let O=((M?p??r??-1:w.current)??0)+1,T=C(P,h.current,O);T!==-1?(i?.(T,v),b.current=T):v.key!==" "&&(h.current="",f?.(!1))}),y=ne(v=>{let R=v.relatedTarget,S=e.select("domReferenceElement"),C=e.select("floatingElement");_e(S,R)||_e(C,R)||(g.clear(),h.current="",w.current=b.current,f?.(!1))});X(()=>{!m&&p!==null||(g.clear(),b.current=null,h.current!==""&&(h.current="",f?.(!1)))},[m,p,g,f]);let k=tc.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return tc.useMemo(()=>d?{reference:k,floating:k}:{},[d,k])}var tc,kM=u(()=>{"use strict";"use client";tc=l(B(),1);Fe();pt();Wn();Ut();hd();po();Cr()});function pb(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function ub(e,t,n,o,r,i,s,a,d,c){let p=!1;return pb(e,t,n,o,r,i)&&(p=!p),pb(e,t,r,i,s,a)&&(p=!p),pb(e,t,s,a,d,c)&&(p=!p),pb(e,t,d,c,n,o)&&(p=!p),p}function wne(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function fb(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),d=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=d&&t<=c}function XS(e={}){let{blockPointerEvents:t=!1}=e,n=new co,o=({x:r,y:i,placement:s,elements:a,onClose:d,nodeId:c,tree:p})=>{let f=s?.split("-")[0],m=!1,g=null,h=null,w=typeof performance<"u"?performance.now():0;function b(y,k){let v=performance.now(),R=v-w;if(g===null||h===null||R===0)return g=y,h=k,w=v,!1;let S=y-g,C=k-h,P=S*S+C*C,M=R*R*yne;return g=y,h=k,w=v,P<M}function x(){n.clear(),d()}return function(k){n.clear();let v=a.domReference,R=a.floating;if(!v||!R||f==null||r==null||i==null)return;let{clientX:S,clientY:C}=k,P=mt(k),M=k.type==="mouseleave",A=_e(R,P),_=_e(v,P);if(A&&(m=!0,!M))return;if(_&&(m=!1,!M)){m=!0;return}if(M&&je(k.relatedTarget)&&_e(R,k.relatedTarget))return;function O(){return!!(p&&Er(p.nodesRef.current,c).length>0)}function T(){O()||x()}if(O())return;let N=v.getBoundingClientRect(),I=R.getBoundingClientRect(),L=r>I.right-I.width/2,j=i>I.bottom-I.height/2,D=I.width>N.width,H=I.height>N.height,V=(D?N:I).left,U=(D?N:I).right,W=(H?N:I).top,K=(H?N:I).bottom;if(f==="top"&&i>=N.bottom-1||f==="bottom"&&i<=N.top+1||f==="left"&&r>=N.right-1||f==="right"&&r<=N.left+1){T();return}let z=!1;switch(f){case"top":z=fb(S,C,V,N.top+1,U,I.bottom-1);break;case"bottom":z=fb(S,C,V,I.top+1,U,N.bottom-1);break;case"left":z=fb(S,C,I.right-1,K,N.left+1,W);break;case"right":z=fb(S,C,N.right-1,K,I.left+1,W);break;default:}if(z)return;if(m&&!wne(S,C,N)){T();return}if(!M&&b(S,C)){T();return}let G=!1;switch(f){case"top":{let J=D?Rt/2:Rt*4,q=D||L?r+J:r-J,de=D?r-J:L?r+J:r-J,ie=i+Rt+1,ye=L||D?I.bottom-Rt:I.top,Ce=L?D?I.bottom-Rt:I.top:I.bottom-Rt;G=ub(S,C,q,ie,de,ie,I.left,ye,I.right,Ce);break}case"bottom":{let J=D?Rt/2:Rt*4,q=D||L?r+J:r-J,de=D?r-J:L?r+J:r-J,ie=i-Rt,ye=L||D?I.top+Rt:I.bottom,Ce=L?D?I.top+Rt:I.bottom:I.top+Rt;G=ub(S,C,q,ie,de,ie,I.left,ye,I.right,Ce);break}case"left":{let J=H?Rt/2:Rt*4,q=H||j?i+J:i-J,de=H?i-J:j?i+J:i-J,ie=r+Rt+1,ye=j||H?I.right-Rt:I.left,Ce=j?H?I.right-Rt:I.left:I.right-Rt;G=ub(S,C,ye,I.top,Ce,I.bottom,ie,q,ie,de);break}case"right":{let J=H?Rt/2:Rt*4,q=H||j?i+J:i-J,de=H?i-J:j?i+J:i-J,ie=r-Rt,ye=j||H?I.left+Rt:I.right,Ce=j?H?I.left+Rt:I.right:I.left+Rt;G=ub(S,C,ie,q,ie,de,ye,I.top,Ce,I.bottom);break}default:}G?m||n.start(40,T):T()}};return o.__options={...e,blockPointerEvents:t},o}var RM,yne,Rt,CM=u(()=>{"use strict";It();Wn();po();bd();RM=.1,yne=RM*RM,Rt=.5});function EM(e,t,n){let{reference:o,floating:r}=e,i=Mo(t),s=Vu(t),a=Du(s),d=Ln(t),c=i==="y",p=o.x+o.width/2-r.width/2,f=o.y+o.height/2-r.height/2,m=o[a]/2-r[a]/2,g;switch(d){case"top":g={x:p,y:o.y-r.height};break;case"bottom":g={x:p,y:o.y+o.height};break;case"right":g={x:o.x+o.width,y:f};break;case"left":g={x:o.x-r.width,y:f};break;default:g={x:o.x,y:o.y}}let h=Jo(t);return h&&(g[s]+=m*(h==="end"?1:-1)*(n&&c?-1:1)),g}async function TM(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:d}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:f="floating",altBoundary:m=!1,padding:g=0}=Bi(t,e),h=Nh(g),b=a[m?f==="floating"?"reference":"floating":f],x=Ms(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:d})),y=f==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,k=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),v=await(i.isElement==null?void 0:i.isElement(k))&&await(i.getScale==null?void 0:i.getScale(k))||{x:1,y:1},R=Ms(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:k,strategy:d}):y);return{top:(x.top-R.top+h.top)/v.y,bottom:(R.bottom-x.bottom+h.bottom)/v.y,left:(x.left-R.left+h.left)/v.x,right:(R.right-x.right+h.right)/v.x}}async function Sne(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=Ln(n),a=Jo(n),d=Mo(n)==="y",c=NM.has(s)?-1:1,p=i&&d?-1:1,f=Bi(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:h}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return a&&typeof h=="number"&&(g=a==="end"?h*-1:h),d?{x:g*p,y:m*c}:{x:m*c,y:g*p}}var vne,PM,IM,NM,MM,AM,OM,LM,DM=u(()=>{"use strict";As();As();vne=50,PM=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:TM},d=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:f}=EM(c,o,d),m=o,g=0,h={};for(let w=0;w<i.length;w++){let b=i[w];if(!b)continue;let{name:x,fn:y}=b,{x:k,y:v,data:R,reset:S}=await y({x:p,y:f,initialPlacement:o,placement:m,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});p=k??p,f=v??f,h[x]={...h[x],...R},S&&g<vne&&(g++,typeof S=="object"&&(S.placement&&(m=S.placement),S.rects&&(c=S.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):S.rects),{x:p,y:f}=EM(c,m,d)),w=-1)}return{x:p,y:f,placement:m,strategy:r,middlewareData:h}},IM=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:d,elements:c}=t,{mainAxis:p=!0,crossAxis:f=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:w=!0,...b}=Bi(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let x=Ln(r),y=Mo(a),k=Ln(a)===a,v=await(d.isRTL==null?void 0:d.isRTL(c.floating)),R=m||(k||!w?[Ou(a)]:nN(a)),S=h!=="none";!m&&S&&R.push(...oN(a,w,h,v));let C=[a,...R],P=await d.detectOverflow(t,b),M=[],A=((o=i.flip)==null?void 0:o.overflows)||[];if(p&&M.push(P[x]),f){let N=tN(r,s,v);M.push(P[N[0]],P[N[1]])}if(A=[...A,{placement:r,overflows:M}],!M.every(N=>N<=0)){var _,O;let N=(((_=i.flip)==null?void 0:_.index)||0)+1,I=C[N];if(I&&(!(f==="alignment"?y!==Mo(I):!1)||A.every(D=>Mo(D.placement)===y?D.overflows[0]>0:!0)))return{data:{index:N,overflows:A},reset:{placement:I}};let L=(O=A.filter(j=>j.overflows[0]<=0).sort((j,D)=>j.overflows[1]-D.overflows[1])[0])==null?void 0:O.placement;if(!L)switch(g){case"bestFit":{var T;let j=(T=A.filter(D=>{if(S){let H=Mo(D.placement);return H===y||H==="y"}return!0}).map(D=>[D.placement,D.overflows.filter(H=>H>0).reduce((H,V)=>H+V,0)]).sort((D,H)=>D[1]-H[1])[0])==null?void 0:T[0];j&&(L=j);break}case"initialPlacement":L=a;break}if(r!==L)return{reset:{placement:L}}}return{}}}},NM=new Set(["left","top"]);MM=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,d=await Sne(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},AM=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:d={fn:y=>{let{x:k,y:v}=y;return{x:k,y:v}}},...c}=Bi(e,t),p={x:n,y:o},f=await i.detectOverflow(t,c),m=Mo(r),g=Ih(m),h=p[g],w=p[m],b=(y,k)=>Ph(k+f[y==="y"?"top":"left"],k,k-f[y==="y"?"bottom":"right"]);s&&(h=b(g,h)),a&&(w=b(m,w));let x=d.fn({...t,[g]:h,[m]:w});return{...x,data:{x:x.x-n,y:x.y-o,enabled:{[g]:s,[m]:a}}}}}},OM=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:d}=t,{offset:c=0,mainAxis:p=!0,crossAxis:f=!0}=Bi(e,t),m={x:r,y:i},g=Mo(s),h=Ih(g),w=m[h],b=m[g],x=Bi(c,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(n=x.mainAxis)!=null?n:0,crossAxis:(o=x.crossAxis)!=null?o:0};if(p){let R=h==="y"?"height":"width",S=a.reference[h]-a.floating[R]+y.mainAxis,C=a.reference[h]+a.reference[R]-y.mainAxis;w<S?w=S:w>C&&(w=C)}if(f){var k,v;let R=h==="y"?"width":"height",S=NM.has(Ln(s)),C=a.reference[g]-a.floating[R]+(S&&((k=d.offset)==null?void 0:k[g])||0)+(S?0:y.crossAxis),P=a.reference[g]+a.reference[R]+(S?0:((v=d.offset)==null?void 0:v[g])||0)-(S?y.crossAxis:0);b<C?b=C:b>P&&(b=P)}return{[h]:w,[g]:b}}}},LM=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=Bi(e,t),d=await r.detectOverflow(t,a),c=Ln(n),p=Jo(n),f=Mo(n)==="y",{width:m,height:g}=o.floating,h,w;c==="top"||c==="bottom"?(h=c,w=p===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(w=c,h=p==="end"?"top":"bottom");let b=g-d.top-d.bottom,x=m-d.left-d.right,y=Ba(g-d[h],b),k=Ba(m-d[w],x),v=t.middlewareData.shift,R=!v,S=y,C=k;v!=null&&v.enabled.x&&(C=x),v!=null&&v.enabled.y&&(S=b),R&&!p&&(f?C=m-2*ii(d.left,d.right):S=g-2*ii(d.top,d.bottom)),await s({...t,availableWidth:C,availableHeight:S});let P=await r.getDimensions(i.floating);return m!==P.width||g!==P.height?{reset:{rects:!0}}:{}}}}});function HM(e){let t=mn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ze(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=Ha(n)!==i||Ha(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function JS(e){return je(e)?e:e.contextElement}function Ed(e){let t=JS(e);if(!Ze(t))return Vi(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=HM(t),s=(i?Ha(n.width):n.width)/o,a=(i?Ha(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}function FM(e){let t=ot(e);return!uh()||!t.visualViewport?_ne:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function kne(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===ot(e)}function nc(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=JS(e),s=Vi(1);t&&(o?je(o)&&(s=Ed(o)):s=Ed(e));let a=kne(i,n,o)?FM(i):Vi(0),d=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,p=r.width/s.x,f=r.height/s.y;if(i&&o){let m=ot(i),g=je(o)?ot(o):o,h=m,w=fh(h);for(;w&&g!==h;){let b=Ed(w),x=w.getBoundingClientRect(),y=mn(w),k=x.left+(w.clientLeft+parseFloat(y.paddingLeft))*b.x,v=x.top+(w.clientTop+parseFloat(y.paddingTop))*b.y;d*=b.x,c*=b.y,p*=b.x,f*=b.y,d+=k,c+=v,h=ot(w),w=fh(h)}}return Ms({width:p,height:f,x:d,y:c})}function mb(e,t){let n=Cu(e).scrollLeft;return t?t.left+n:nc(Ai(e)).left+n}function jM(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-mb(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function Rne(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=Ai(o),a=t?Ru(t.floating):!1;if(o===s||a&&i)return n;let d={scrollLeft:0,scrollTop:0},c=Vi(1),p=Vi(0),f=Ze(o);if((f||!i)&&((sn(o)!=="body"||zl(s))&&(d=Cu(o)),f)){let g=nc(o);c=Ed(o),p.x=g.x+o.clientLeft,p.y=g.y+o.clientTop}let m=s&&!f&&!i?jM(s,d):Vi(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-d.scrollLeft*c.x+p.x+m.x,y:n.y*c.y-d.scrollTop*c.y+p.y+m.y}}function Cne(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Ene(e){let t=Cu(e),n=e.ownerDocument.body,o=ii(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=ii(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+mb(e),s=-t.scrollTop;return mn(n).direction==="rtl"&&(i+=ii(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function Pne(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=ot(e),i=Ai(e),s=r.visualViewport,a=i.clientWidth,d=i.clientHeight,c=0,p=0;if(s){let m=!uh()||t==="fixed";o?m||(c=-s.offsetLeft,p=-s.offsetTop):(a=s.width,d=s.height,m&&(c=s.offsetLeft,p=s.offsetTop))}if(mb(i)<=0){let m=i.ownerDocument,g=m.body,h=getComputedStyle(g),w=m.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-g.clientWidth-w),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;x<=Tne&&(a-=x)}return{width:a,height:d,x:c,y:p}}function Ine(e,t){let n=nc(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=Ed(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,d=r*i.x,c=o*i.y;return{width:s,height:a,x:d,y:c}}function VM(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=Pne(e,n,t);else if(t==="document")o=Ene(Ai(e));else if(je(t))o=Ine(t,n);else{let r=FM(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Ms(o)}function Nne(e,t){let n=t.get(e);if(n)return n;let o=La(e,[],!1).filter(a=>je(a)&&sn(a)!=="body"),r=null,i=mn(e).position==="fixed",s=i?Mi(e):e;for(;je(s)&&!Oi(s);){let a=mn(s),d=ph(s),c=r?r.position:i?"fixed":"";!d&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(f=>f!==s):r=a,s=Mi(s)}return t.set(e,o),o}function Mne(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Ru(t)?[]:Nne(t,this._c):[].concat(n),o],a=VM(t,s[0],r),d=a.top,c=a.right,p=a.bottom,f=a.left;for(let m=1;m<s.length;m++){let g=VM(t,s[m],r);d=ii(g.top,d),c=Ba(g.right,c),p=Ba(g.bottom,p),f=ii(g.left,f)}return{width:c-f,height:p-d,x:f,y:d}}function Ane(e){let{width:t,height:n}=HM(e);return{width:t,height:n}}function One(e,t,n){let o=Ze(t),r=Ai(t),i=n==="fixed",s=nc(e,!0,i,t),a={scrollLeft:0,scrollTop:0},d=Vi(0);if((o||!i)&&((sn(t)!=="body"||zl(r))&&(a=Cu(t)),o)){let m=nc(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!o&&r&&(d.x=mb(r));let c=r&&!o&&!i?jM(r,a):Vi(0),p=s.left+a.scrollLeft-d.x-c.x,f=s.top+a.scrollTop-d.y-c.y;return{x:p,y:f,width:s.width,height:s.height}}function ZS(e){return mn(e).position==="static"}function BM(e,t){if(!Ze(e)||mn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Ai(e)===n&&(n=n.ownerDocument.body),n}function zM(e,t){let n=ot(e);if(Ru(e))return n;if(!Ze(e)){let r=Mi(e);for(;r&&!Oi(r);){if(je(r)&&!ZS(r))return r;r=Mi(r)}return n}let o=BM(e,t);for(;o&&u4(o)&&ZS(o);)o=BM(o,t);return o&&Oi(o)&&ZS(o)&&!ph(o)?n:o||f4(e)||n}function Dne(e){return mn(e).direction==="rtl"}function UM(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Vne(e,t,n){let o=null,r,i=Ai(e);function s(){var p;clearTimeout(r),(p=o)==null||p.disconnect(),o=null}function a(p,f){p===void 0&&(p=!1),f===void 0&&(f=1),s();let m=e.getBoundingClientRect(),{left:g,top:h,width:w,height:b}=m;if(p||t(),!w||!b)return;let x=Lu(h),y=Lu(i.clientWidth-(g+w)),k=Lu(i.clientHeight-(h+b)),v=Lu(g),S={rootMargin:-x+"px "+-y+"px "+-k+"px "+-v+"px",threshold:ii(0,Ba(1,f))||1},C=!0;function P(M){let A=M[0].intersectionRatio;if(!UM(m,e.getBoundingClientRect()))return a();if(A!==f){if(!C)return a();A?a(!1,A):r=setTimeout(()=>{a(!1,1e-7)},1e3)}C=!1}try{o=new IntersectionObserver(P,{...S,root:i.ownerDocument})}catch{o=new IntersectionObserver(P,S)}o.observe(e)}let d=ot(e),c=()=>a(n);return d.addEventListener("resize",c),a(!0),()=>{d.removeEventListener("resize",c),s()}}function Ju(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,c=JS(e),p=r||i?[...c?La(c):[],...t?La(t):[]]:[];p.forEach(x=>{r&&x.addEventListener("scroll",n),i&&x.addEventListener("resize",n)});let f=c&&a?Vne(c,n,i):null,m=-1,g=null;s&&(g=new ResizeObserver(x=>{let[y]=x;y&&y.target===c&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var k;(k=g)==null||k.observe(t)})),n()}),c&&!d&&g.observe(c),t&&g.observe(t));let h,w=d?nc(e):null;d&&b();function b(){let x=nc(e);w&&!UM(w,x)&&n(),w=x,h=requestAnimationFrame(b)}return n(),()=>{var x;p.forEach(y=>{r&&y.removeEventListener("scroll",n),i&&y.removeEventListener("resize",n)}),f?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(h)}}var _ne,Tne,Lne,Zu,WM,$M,GM,qM,YM,gb,QS=u(()=>{"use strict";DM();As();It();_ne=Vi(0);Tne=25;Lne=async function(e){let t=this.getOffsetParent||zM,n=this.getDimensions,o=await n(e.floating);return{reference:One(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};Zu={convertOffsetParentRelativeRectToViewportRelativeRect:Rne,getDocumentElement:Ai,getClippingRect:Mne,getOffsetParent:zM,getElementRects:Lne,getClientRects:Cne,getDimensions:Ane,getScale:Ed,isElement:je,isRTL:Dne};WM=MM,$M=AM,GM=IM,qM=LM,YM=OM,gb=(e,t,n)=>{let o=new Map,r=n??{},i={...Zu,...r.platform,_c:o};return PM(e,t,{...r,platform:i})}});function bb(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!bb(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!bb(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function JM(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function KM(e,t){let n=JM(e);return Math.round(t*n)/n}function e_(e){let t=ln.useRef(e);return hb(()=>{t.current=e}),t}function QM(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:d,open:c}=e,[p,f]=ln.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=ln.useState(o);bb(m,o)||g(o);let[h,w]=ln.useState(null),[b,x]=ln.useState(null),y=ln.useCallback(D=>{D!==S.current&&(S.current=D,w(D))},[]),k=ln.useCallback(D=>{D!==C.current&&(C.current=D,x(D))},[]),v=i||h,R=s||b,S=ln.useRef(null),C=ln.useRef(null),P=ln.useRef(p),M=d!=null,A=e_(d),_=e_(r),O=e_(c),T=ln.useCallback(()=>{if(!S.current||!C.current)return;let D={placement:t,strategy:n,middleware:m};_.current&&(D.platform=_.current),gb(S.current,C.current,D).then(H=>{let V={...H,isPositioned:O.current!==!1};N.current&&!bb(P.current,V)&&(P.current=V,ZM.flushSync(()=>{f(V)}))})},[m,t,n,_,O]);hb(()=>{c===!1&&P.current.isPositioned&&(P.current.isPositioned=!1,f(D=>({...D,isPositioned:!1})))},[c]);let N=ln.useRef(!1);hb(()=>(N.current=!0,()=>{N.current=!1}),[]),hb(()=>{if(v&&(S.current=v),R&&(C.current=R),v&&R){if(A.current)return A.current(v,R,T);T()}},[v,R,T,A,M]);let I=ln.useMemo(()=>({reference:S,floating:C,setReference:y,setFloating:k}),[y,k]),L=ln.useMemo(()=>({reference:v,floating:R}),[v,R]),j=ln.useMemo(()=>{let D={position:n,left:0,top:0};if(!L.floating)return D;let H=KM(L.floating,p.x),V=KM(L.floating,p.y);return a?{...D,transform:"translate("+H+"px, "+V+"px)",...JM(L.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:H,top:V}},[n,a,L.floating,p.x,p.y]);return ln.useMemo(()=>({...p,update:T,refs:I,elements:L,floatingStyles:j}),[p,T,I,L,j])}var ln,XM,ZM,Hne,Fne,hb,t_,n_,o_,r_,i_,s_=u(()=>{"use strict";QS();QS();ln=l(B(),1),XM=l(B(),1),ZM=l(vr(),1),Hne=typeof document<"u",Fne=function(){},hb=Hne?XM.useLayoutEffect:Fne;t_=(e,t)=>{let n=WM(e);return{name:n.name,fn:n.fn,options:[e,t]}},n_=(e,t)=>{let n=$M(e);return{name:n.name,fn:n.fn,options:[e,t]}},o_=(e,t)=>({fn:YM(e).fn,options:[e,t]}),r_=(e,t)=>{let n=GM(e);return{name:n.name,fn:n.fn,options:[e,t]}},i_=(e,t)=>{let n=qM(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var Qo=u(()=>{"use strict";X4();IN();Fh();NN();AN();ON();bM();xM();yM();vM();_M();kM();CM();s_()});function eA({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),d=e.useState("floatingRootContext"),[c,p]=a_.useState(0),[f,m]=a_.useState(0),g=c===0,h=Ql(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(w){if(!e.context.outsidePressEnabledRef.current||"button"in w&&w.button!==0)return!1;if("touches"in w){if(w.type==="touchend"){if(w.changedTouches.length!==1||w.touches.length!==0)return!1}else if(w.touches.length!==1)return!1}let b=mt(w);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===b||y===b||_e(b,a)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return xh(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(w,b)=>{!e.select("open")&&!e.select("mounted")||(p(w),m(b))}),X(()=>{!o&&!r&&(p(0),m(0))},[o,r]),X(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,f+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,f,t]),Yh(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:f}),null}var a_,tA=u(()=>{"use strict";"use client";a_=l(B(),1);Fe();Q0();Qo();Vs();Ir()});function Rn(e){let t=xb.useContext(l_);if(!e&&t===void 0)throw new Error(it(27));return t}var xb,l_,zi=u(()=>{"use strict";"use client";un();xb=l(B(),1),l_=xb.createContext(void 0)});var Td,c_=u(()=>{"use strict";_d();Td=class extends Pr{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function oA(){let e=new Fi;return new Td(Object.freeze(rA(void 0,e)),Object.freeze(iA(e)),nA)}function rA(e,t,n,o=!1){return{...ob(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function iA(e){return{popupRef:yb.createRef(),backdropRef:yb.createRef(),internalBackdropRef:yb.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var yb,nA,wb,d_=u(()=>{"use strict";yb=l(B(),1);_d();c_();Ir();nA={...rb,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},wb=class extends Pr{constructor(t,n,o){let r=new Fi,i=rA(t,r,n,o);super(i,iA(r),nA)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(ES(this.state,t,n.trigger)))}}});function aA(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:d=!0,actionsRef:c,handle:p,triggerId:f,defaultTriggerId:m=null}=t,g=e==="drawer",h=e==="alert-dialog",w=h?!0:d,b=h||a,x=h?"alertdialog":"dialog",y=Rn(!0),k=y!=null,v={modal:w,disablePointerDismissal:b,nested:k,role:x},R=Uh((_,O)=>new wb({open:r,openProp:o,activeTriggerId:m,triggerIdProp:f,...v},_,O),!0);R.useControlledProp("openProp",o),R.useControlledProp("triggerIdProp",f),R.useSyncedValues(v),R.useContextCallback("onOpenChange",i),R.useContextCallback("onOpenChangeComplete",s);let S=R.useState("open"),C=R.useState("mounted"),P=R.useState("payload");zN(R,S),Gh(R);let{forceUnmount:M}=qh(S,R);sA.useImperativeHandle(c,()=>({unmount:M,close:()=>R.setOpen(!1,ke(be.imperativeAction))}),[M,R]);let A=S||C||p!=null;return(0,Qu.jsxs)(l_.Provider,{value:R,children:[p&&(0,Qu.jsx)(Wh,{handle:p,store:R}),A&&(0,Qu.jsx)(eA,{store:R,parentContext:y?.context,isDrawer:g}),typeof n=="function"?n({payload:P}):n]})}var sA,Qu,lA=u(()=>{"use strict";"use client";sA=l(B(),1);tA();zi();d_();Ot();Lt();Ir();Qu=l(E(),1)});var cA,dA,pA=u(()=>{"use strict";"use client";cA=l(B(),1);zi();Xe();Re();dA=cA.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,d=Rn(),c=d.useState("open"),p=d.useState("nested"),f=d.useState("mounted"),m=d.useState("transitionStatus");return ve("div",t,{state:{open:c,transitionStatus:m},ref:[d.context.backdropRef,n],stateAttributesMapping:ud,props:[{role:"presentation",hidden:!f,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!p})})});var uA,fA,mA=u(()=>{"use strict";"use client";uA=l(B(),1);zi();Xe();Eu();Ot();Lt();fA=uA.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...d}=t,c=Rn(),p=c.useState("open"),{getButtonProps:f,buttonRef:m}=Xo({disabled:s,native:a}),g={disabled:s};function h(w){p&&c.setOpen(!1,ke(be.closePress,w.nativeEvent))}return ve("button",t,{state:g,ref:[n,m],props:[{onClick:h},d,f]})})});var gA,hA,bA=u(()=>{"use strict";"use client";gA=l(B(),1);zi();Xe();Io();hA=gA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Rn(),c=Pt(s);return d.useSyncedValueWithCleanup("descriptionElementId",c),ve("p",t,{ref:n,props:[{id:c},a]})})});function Sb(){let e=vb.useContext(p_);if(e===void 0)throw new Error(it(26));return e}var vb,p_,_b=u(()=>{"use strict";"use client";un();vb=l(B(),1),p_=vb.createContext(void 0)});function jne(e){return Ze(e)&&e.tagName==="INPUT"}function f_(e){return!!(jne(e)&&e.selectionStart!=null||Ze(e)&&e.tagName==="TEXTAREA")}function m_(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let d=xA(e,t,"left"),c=kb(e),p=kb(t);n==="ltr"&&(d+t.offsetWidth+p.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight?r=d+t.offsetWidth+p.scrollMarginRight-e.clientWidth+c.scrollPaddingRight:d-p.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft&&(r=d-p.scrollMarginLeft-c.scrollPaddingLeft)),n==="rtl"&&(d-p.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft?r=d-p.scrollMarginLeft-c.scrollPaddingLeft:d+t.offsetWidth+p.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight&&(r=d+t.offsetWidth+p.scrollMarginRight-e.clientWidth+c.scrollPaddingRight))}if(a&&o!=="horizontal"){let d=xA(e,t,"top"),c=kb(e),p=kb(t);d-p.scrollMarginTop<e.scrollTop+c.scrollPaddingTop?i=d-p.scrollMarginTop-c.scrollPaddingTop:d+t.offsetHeight+p.scrollMarginBottom>e.scrollTop+e.clientHeight-c.scrollPaddingBottom&&(i=d+t.offsetHeight+p.scrollMarginBottom-e.clientHeight+c.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function xA(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function kb(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Rb,Cb,Eb,Tb,Pb,Ib,Pd,u_,yA,ef=u(()=>{"use strict";It();Vs();Rb="ArrowUp",Cb="ArrowDown",Eb="ArrowLeft",Tb="ArrowRight",Pb="Home",Ib="End",Pd=new Set([Rb,Cb,Eb,Tb,Pb,Ib]),u_="Shift",yA=[u_,"Control","Alt","Meta"]});var wA,Nb=u(()=>{"use strict";wA="--nested-dialogs"});var Y0e,K0e,X0e,Z0e,vA,Mb=u(()=>{"use strict";Re();Y0e=F.open,K0e=F.closed,X0e=F.startingStyle,Z0e=F.endingStyle,vA="data-nested-dialog-open"});var Ab,b_=u(()=>{"use strict";rn();Re();Mb();Ab={...oi,...Po,nestedDialogOpen(e){return e?{[vA]:""}:null}}});var SA,_A,kA,RA=u(()=>{"use strict";"use client";SA=l(B(),1);Qo();zi();Xe();_b();Aa();ef();Ir();Nb();b_();_A=l(E(),1),kA=SA.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...d}=t,c=Rn(),p=c.useState("descriptionElementId"),f=c.useState("disablePointerDismissal"),m=c.useState("floatingRootContext"),g=c.useState("popupProps"),h=c.useState("modal"),w=c.useState("mounted"),b=c.useState("nested"),x=c.useState("nestedOpenDialogCount"),y=c.useState("open"),k=c.useState("openMethod"),v=c.useState("titleElementId"),R=c.useState("transitionStatus"),S=c.useState("role"),C=m.useState("floatingId");Sb(),To({open:y,ref:c.context.popupRef,onComplete(){y&&c.context.onOpenChangeComplete?.(!0)}});let P=a===void 0?FN(c.context.popupRef):a,M=x>0,A=c.useStateSetter("popupElement"),O=ve("div",t,{state:{open:y,nested:b,transitionStatus:R,nestedDialogOpen:M},props:[g,{id:C,"aria-labelledby":v,"aria-describedby":p,role:S,...wd,hidden:!w,onKeyDown(T){Pd.has(T.key)&&T.stopPropagation()},style:{[wA]:x}},d],ref:[n,c.context.popupRef,A],stateAttributesMapping:Ab});return(0,_A.jsx)(Wu,{context:m,openInteractionType:k,disabled:!w,closeOnFocusOut:!f,initialFocus:P,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:O})})});function Id(e){return od(19)?e:e?"true":void 0}var Ob=u(()=>{"use strict";Kg()});var CA,EA,Lb,x_=u(()=>{"use strict";CA=l(B(),1),EA=l(E(),1),Lb=CA.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,EA.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var TA,tf,PA,IA=u(()=>{"use strict";"use client";TA=l(B(),1);Ob();Qo();zi();_b();x_();tf=l(E(),1),PA=TA.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=Rn(),s=i.useState("mounted"),a=i.useState("modal"),d=i.useState("open");return s||o?(0,tf.jsx)(p_.Provider,{value:o,children:(0,tf.jsxs)(zu,{ref:n,...r,children:[s&&a===!0&&(0,tf.jsx)(Lb,{ref:i.context.internalBackdropRef,inert:Id(!d)}),t.children]})}):null})});var NA,MA,AA=u(()=>{"use strict";"use client";NA=l(B(),1);zi();Xe();Io();MA=NA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Rn(),c=Pt(s);return d.useSyncedValueWithCleanup("titleElementId",c),ve("h2",t,{ref:n,props:[{id:c},a]})})});function OA(e){let t=nf.useRef(""),n=nf.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:nf.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var nf,LA=u(()=>{"use strict";"use client";nf=l(B(),1)});function Ui(e,t){let n=DA.useRef(e),o=ne(t);X(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var DA,Nd=u(()=>{"use strict";"use client";DA=l(B(),1);Fe();pt()});function y_(e,t){let n=ne((i,s)=>{(typeof e=="function"?e():e)||t(s||(vt.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=OA(n);return of.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function VA(e){let[t,n]=of.useState(null),o=y_(e,n);return Ui(e,r=>{r&&!e&&n(null)}),of.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var of,w_=u(()=>{"use strict";"use client";of=l(B(),1);pt();LA();Rr();Nd()});var BA,HA,FA=u(()=>{"use strict";"use client";un();BA=l(B(),1);Sd();zi();gh();Xe();Re();Xl();Ir();Io();Qo();w_();HA=Zh(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:d,payload:c,handle:p,...f}=t,m=Rn(!0),h=ib(p)??m;if(!h)throw new Error(it(79));let w=Pt(d),b=h.useState("floatingRootContext"),x=h.useState("isOpenedByTrigger",w),y=h.useState("triggerPopupId",w),k=BA.useRef(null),{registerTrigger:v,isMountedByThisTrigger:R}=$h(w,k,h,{payload:c}),{getButtonProps:S,buttonRef:C}=Xo({disabled:s,native:a}),P=Gu(b),M=y_(()=>h.select("open"),O=>{h.set("openMethod",O)}),A={disabled:s,open:x},_=h.useState("triggerProps",R);return ve("button",t,{state:A,ref:[C,n,v,k],props:[P.reference,_,M,{[Bh]:"",id:w,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},f,S],stateAttributesMapping:pd})})});var jA,zA,UA=u(()=>{"use strict";"use client";jA=l(B(),1);Xe();zi();_b();b_();zA=jA.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Sb(),c=Rn(),p=c.useState("open"),f=c.useState("nested"),m=c.useState("transitionStatus"),g=c.useState("nestedOpenDialogCount"),h=c.useState("mounted"),w=c.useStateSetter("viewportElement"),b=g>0;return ve("div",t,{enabled:d||h,state:{open:p,nested:f,transitionStatus:m,nestedDialogOpen:b},ref:[n,w],stateAttributesMapping:Ab,props:[{role:"presentation",hidden:!h,style:{pointerEvents:p?void 0:"none"},children:s},a]})})});function WA(){return new rf}var rf,$A=u(()=>{"use strict";d_();Ot();Lt();jh();rf=class extends yd{constructor(){super(oA(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,ke(be.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var GA=u(()=>{"use strict"});var t_e,n_e,o_e,r_e,v_=u(()=>{"use strict";Re();t_e=F.open,n_e=F.closed,o_e=F.startingStyle,r_e=F.endingStyle});var Db=u(()=>{"use strict"});var s_e,YA=u(()=>{"use strict";Re();s_e=$e.popupOpen});var l_e,c_e,d_e,p_e,__=u(()=>{"use strict";Re();l_e=F.open,c_e=F.closed,d_e=F.startingStyle,p_e=F.endingStyle});var XA=u(()=>{"use strict";GA();v_();Db();Nb();Mb();YA();__()});function JA(e){let t=ZA.useRef(!0);t.current&&(t.current=!1,e())}var ZA,QA=u(()=>{"use strict";"use client";ZA=l(B(),1)});function e6(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var t6=u(()=>{"use strict"});function Bs(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function n6(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!e6(e,t,(o,r)=>Bs(o,r,n)):e!==t}function k_(e,t,n){return e?e.some(o=>o===void 0?!1:Bs(t,o,n)):!1}function sf(e,t,n){return e?e.findIndex(o=>o===void 0?!1:Bs(o,t,n)):-1}function Wne(e,t){if(t!==R_)return o=>k_(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function C_(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(Wne(t,n)):sf(e,t,n);return r===-1?null:r}function o6(e,t,n,o,r,i){return k_(o,t,r)?i!=null&&e>i&&k_(o,n[i],r)?i:e:e===i?C_(n,o,r,!0):i}function r6(e,t,n){return e.filter(o=>!Bs(t,o,n))}var R_,af=u(()=>{"use strict";t6();R_=(e,t)=>Object.is(e,t)});function Vb(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var i6=u(()=>{"use strict"});function $ne(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function l6(e){return $ne(e?.[0])}function Gne(e){return l6(e)?e.flatMap(t=>t.items):e}function c6(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(l6(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function E_(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Vb(e)}function Wa(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Vb(e.value):Vb(e)}function T_(e,t,n){function o(){return E_(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=Gne(t);if(e==null||typeof e!="object"){let s=i.find(a=>a.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(a=>a&&a.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function d6(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,a6.jsx)(s6.Fragment,{children:T_(r,t,n)},i)),o),[])}var s6,a6,Bb=u(()=>{"use strict";"use client";s6=l(B(),1);i6();a6=l(E(),1)});var p6,u6,P_=u(()=>{"use strict";p6="data-valid",u6="data-invalid"});var oc,qne,m6,cn,er=u(()=>{"use strict";P_();oc={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},qne={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},m6={disabled:!1,...qne},cn={valid(e){return e===null?null:e?{[p6]:""}:{[u6]:""}}}});function Nt(e=!0){let t=Hb.useContext(I_);if(t.setValidityData===tt&&!e)throw new Error(it(28));return t}var Hb,Yne,I_,fo=u(()=>{"use strict";"use client";un();Hb=l(B(),1);Ut();ad();er();Yne={invalid:void 0,name:void 0,validityData:{state:oc,errors:[],error:"",value:"",initialValue:null},setValidityData:tt,disabled:void 0,setTouched:tt,setDirty:tt,setFilled:tt,setFocused:tt,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:m6,registerFieldControl:tt,validation:{getValidationProps:(e,t=nt)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:tt,getInputControl:()=>null,commit:async()=>{},change:tt}},I_=Hb.createContext(Yne)});function $a(e,t,n,o,r=!0,i){let{registerFieldControl:s}=Nt(),a=ft(()=>Symbol());X(()=>{let d=a.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,a,n]),X(()=>{let d=a.current;return()=>{s(d,void 0)}},[s,a])}var lf=u(()=>{"use strict";"use client";Fe();Un();fo()});function Yn(){return Fb.useContext(Kne)}var Fb,Kne,Hs=u(()=>{"use strict";"use client";Fb=l(B(),1);ad();Kne=Fb.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:tt,validationMode:"onSubmit",submitCountRef:{current:0}})});function Kt(){return jb.useContext(N_)}var jb,N_,Nr=u(()=>{"use strict";"use client";jb=l(B(),1);ad();N_=jb.createContext({controlId:void 0,registerControlId:tt,resetControlId:tt,labelId:void 0,setLabelId:tt,messageIds:[],setMessageIds:tt,getDescriptionProps:e=>e})});function Ga(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Kt(),s=Pt(),a=ft(()=>Symbol()),d=M_.useRef(!1),c=M_.useRef(!1),p=ne(()=>{!d.current||r===tt||(d.current=!1,r(a.current,void 0))});return X(()=>{if(!n||r===tt){p();return}let f;if(t!==void 0)c.current=!0,f=t;else if(c.current)f=s;else{i();return}if(f===void 0){p();return}d.current=!0,r(a.current,f)},[t,n,r,i,s,a,p]),X(()=>p,[p]),(n?o:void 0)??t??s}var M_,cf=u(()=>{"use strict";"use client";M_=l(B(),1);Fe();pt();Un();ad();Io();Nr()});function Wi(){return zb.useContext(A_)?.direction??"ltr"}var zb,A_,Md=u(()=>{"use strict";"use client";zb=l(B(),1),A_=zb.createContext(void 0)});var U_e,W_e,O_=u(()=>{"use strict";Re();U_e=$e.popupOpen,W_e=$e.pressed});function Ad(e,t,n){let{setFocused:o,focusOwnerRef:r}=Nt(),i=ne(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return X(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Ub=u(()=>{"use strict";"use client";Fe();pt();fo()});function h6(e,t){let n=Xne(t);return e.clientX>=n.left-Wb&&e.clientX<=n.right+Wb&&e.clientY>=n.top-Wb&&e.clientY<=n.bottom+Wb}function Xne(e){let t=e.getBoundingClientRect(),n=ot(e);if(vt.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,a=parseFloat(o.height)||0,d=parseFloat(r.width)||0,c=parseFloat(r.height)||0,p=Math.max(t.width,s,d),f=Math.max(t.height,a,c),m=p-t.width,g=f-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var Wb,b6=u(()=>{"use strict";gn();Rr();Wb=5});function x6(e){return e==null?void 0:`${e}-label`}function y6(e,t){return e??t}var L_=u(()=>{"use strict";"use client"});function w6(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),d=o.useState("floatingId"),[c,p]=Mr.useState(null),f=Mr.useRef(null),m=Tr(n),g=Mr.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=QM({...e,elements:{...g,...c&&{reference:c}}}),w=Mr.useCallback(k=>{let v=je(k)?{getBoundingClientRect:()=>k.getBoundingClientRect(),getClientRects:()=>k.getClientRects(),contextElement:k}:k;p(v),h.refs.setReference(v)},[h.refs]),b=Mr.useMemo(()=>({...h.refs,setPositionReference:w,domReference:f}),[h.refs,w]),x=Mr.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),y=Mr.useMemo(()=>({...h,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:d,refs:b,elements:x,nodeId:t,rootStore:o}),[h,b,x,t,o,a,d]);return X(()=>{s&&(f.current=s)},[s]),X(()=>{o.context.dataRef.current.floatingContext=y;let k=m?.nodesRef.current.find(v=>v.id===t);k&&(k.context=y)}),Mr.useMemo(()=>({...h,context:y,refs:b,elements:x,rootStore:o}),[h,b,x,y,o])}var Mr,v6=u(()=>{"use strict";"use client";Mr=l(B(),1);Fe();s_();It();Ds()});var Zne,S6,_6=u(()=>{"use strict";As();Zne=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:d}=t,{element:c,padding:p=0}=Bi(e,t)||{};if(c==null)return{};let f=Nh(p),m={x:n,y:o},g=Vu(r),h=Du(g),w=await s.getDimensions(c),b=g==="y",x=b?"top":"left",y=b?"bottom":"right",k=b?"clientHeight":"clientWidth",v=i.reference[h]+i.reference[g]-m[g]-i.floating[h],R=m[g]-i.reference[g],S=a.floating[k]||i.floating[h],C=v/2-R/2,P=S/2-w[h]/2-1,M=Math.min(f[x],P),A=Math.min(f[y],P),_=M,O=S-w[h]-A,T=S/2-w[h]/2+C,N=Ph(_,T,O),I=!d.arrow&&Jo(r)!=null&&T!==N&&i.reference[h]/2-(T<_?M:A)-w[h]/2<0,L=I?T<_?T-_:T-O:0;return{[g]:m[g]+L,data:{[g]:N,centerOffset:T-N-L,...I&&{alignmentOffset:L}},reset:I}}}),S6=(e,t)=>{let{name:n,fn:o}=Zne(e);return{name:n,fn:o,options:[e,t]}}});var k6,R6=u(()=>{"use strict";k6={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Od,D_=u(()=>{"use strict";Od={sideX:"left",sideY:"top"}});var $b,Gb,C6,E6,T6,P6,I6,V_=u(()=>{"use strict";$b="--available-width",Gb="--available-height",C6="--anchor-width",E6="--anchor-height",T6="--transform-origin",P6="--positioner-width",I6="--positioner-height"});function D6(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function O6(e,t,n){let{rects:o,placement:r}=e;return{side:D6(t,Ln(r),n),align:Jo(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function qb(e){return Jne(e,w6)}function Jne(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:d,collisionPadding:c=5,sticky:p=!1,arrowPadding:f=5,disableAnchorTracking:m=!1,inline:g,keepMounted:h=!1,floatingRootContext:w,mounted:b,collisionAvoidance:x,shift:y,nodeId:k,adaptiveOrigin:v,lazyFlip:R=!1,externalTree:S}=e,C=x.side||"flip",P=x.align||"flip",M=x.fallbackAxisSide||"end",A=y?.crossAxis??!1,_=y?.rootBoundary,O=typeof n=="function"?n:void 0,T=ne(O),N=O?T:n,I=wt(n),L=wt(b),D=Wi()==="rtl",[H,V]=tr.useState(null);!b&&H!==null&&V(null);let U=R==="placement",W=H?Ln(H):null,K=H&&U?Jo(H)||"center":null,z=W||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":D?"left":"right","inline-start":D?"right":"left"}[r],G=K||s,J=G==="center"?z:`${z}-${G}`,q=c;typeof q=="number"?q={top:q,right:q,bottom:q,left:q}:q&&(q={top:q.top||0,right:q.right||0,bottom:q.bottom||0,left:q.left||0});let de=1,ie=r==="bottom"?de:0,ye=r==="top"?de:0,Ce=r==="right"?de:0,ce=r==="left"?de:0,he={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:q},re=tr.useRef(null),Se=wt(i),ue=wt(a),Y=typeof i!="function"?i:0,fe=typeof a!="function"?a:0,Q=[];g&&Q.push(g),Q.push(t_(Ye=>{let Yt=O6(Ye,r,D),Sn=typeof Se.current=="function"?Se.current(Yt):Se.current,on=typeof ue.current=="function"?ue.current(Yt):ue.current;return{mainAxis:Sn,crossAxis:on,alignmentAxis:on}},[Y,fe,D,r]));let we=P==="none"&&C!=="shift",Z=!we&&(p||A||C==="shift"),me=C==="none"?null:r_({...he,padding:{top:q.top+de+ie,right:q.right+de+ce,bottom:q.bottom+de+ye,left:q.left+de+Ce},mainAxis:!A&&C==="flip",crossAxis:P==="flip"?"alignment":!1,fallbackAxisSideDirection:M}),Ae=we?null:n_({...he,rootBoundary:_,mainAxis:P!=="none",crossAxis:Z,limiter:p||A?void 0:o_(Ye=>{if(!re.current)return{};let{width:Yt,height:Sn}=re.current.getBoundingClientRect(),on=Mo(Ln(Ye.placement)),qo=on==="y"?Yt:Sn,an=on==="y"?q.left+q.right:q.top+q.bottom;return{offset:qo/2+an/2}})},[he,p,A,_,q,P]);C==="shift"||P==="shift"||G==="center"?Q.push(Ae,me):Q.push(me,Ae),Q.push(i_({...he,apply({elements:{floating:Ye},availableWidth:Yt,availableHeight:Sn,rects:on}){if(!L.current)return;let qo=Ye.style;qo.setProperty(M6,`${Yt}px`),qo.setProperty(A6,`${Sn}px`);let an=ot(Ye).devicePixelRatio||1,{x:On,y:et,width:At,height:pn}=on.reference,_n=(Math.round((On+At)*an)-Math.round(On*an))/an,Ro=(Math.round((et+pn)*an)-Math.round(et*an))/an;qo.setProperty(C6,`${_n}px`),qo.setProperty(E6,`${Ro}px`)}}),S6(Ye=>({element:re.current||Le(Ye.elements.floating).createElement("div"),padding:re.current?f:0}),[f]),{name:"transformOrigin",fn(Ye){let{elements:{floating:Yt},middlewareData:Sn,placement:on,platform:qo,rects:an,y:On}=Ye,et=Ln(on),At=Jo(on),pn=Mo(et)==="y",_n=re.current,Ro=typeof i=="function"?i(O6(Ye,r,D)):i,ei;if(!_n&&At&&Math.abs(pn?Sn.shift?.x||0:Sn.shift?.y||0)<=1)ei=At==="start"===(pn&&qo.isRTL?.(Yt)===!0)?"100%":"0%";else{let Ra=pn?Sn.arrow?.x||0:Sn.arrow?.y||0,Qc=pn?_n?.clientWidth||0:_n?.clientHeight||0;ei=`${Ra+Qc/2}px`}let Ci=et==="top"||et==="left"?`calc(100% + ${Ro}px)`:`${-Ro}px`;return Z&&pn&&Math.abs(Sn.shift?.y||0)>Ro&&(Ci=`${an.reference.y+an.reference.height/2-On}px`),Yt.style.setProperty(T6,pn?`${ei} ${Ci}`:`${Ci} ${ei}`),{}}},k6,v),X(()=>{!b&&w&&w.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,w]);let ze=tr.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:$,elements:oe,x:se,y:te,middlewareData:ge,update:Ke,placement:We,context:Qe,isPositioned:jt,floatingStyles:vn}=t({rootContext:w,open:h?b:void 0,placement:J,middleware:Q,strategy:o,whileElementsMounted:h?void 0:(...Ye)=>Ju(...Ye,ze),nodeId:k,externalTree:S}),{sideX:no,sideY:$o}=ge.adaptiveOrigin||Od,ct=jt?o:"fixed",oo=tr.useMemo(()=>{let Ye;return jt?v?Ye={position:ct,[no]:se,[$o]:te}:Ye={...vn,position:ct}:Ye={position:ct,top:0,left:0},Ye[M6]="100vw",Ye[A6]="100vh",jt||(Ye.opacity=0),Ye},[v,ct,no,se,$o,te,vn,jt]),ro=tr.useRef(null);X(()=>{if(!b)return;let Ye=I.current,Yt=typeof Ye=="function"?Ye():Ye,on=(L6(Yt)?Yt.current:Yt)||null||null;on!==ro.current&&($.setPositionReference(on),ro.current=on)},[b,$,N,I]),tr.useEffect(()=>{if(!b)return;let Ye=I.current;typeof Ye!="function"&&L6(Ye)&&Ye.current!==ro.current&&($.setPositionReference(Ye.current),ro.current=Ye.current)},[b,$,N,I]),tr.useEffect(()=>{if(h&&b&&oe.reference&&oe.floating)return Ju(oe.reference,oe.floating,Ke,ze)},[h,b,oe,Ke,ze]);let Go=Ln(We),qt=D6(r,Go,D),ko=Jo(We)||"center",io=!!ge.hide?.referenceHidden;X(()=>{R&&b&&jt&&(Go!==z||U&&ko!==G)&&V(We)},[R,U,b,jt,We,Go,ko,z,G]);let so=tr.useMemo(()=>({position:"absolute",top:ge.arrow?.y,left:ge.arrow?.x}),[ge.arrow]),wr=ge.arrow?.centerOffset!==0;return tr.useMemo(()=>({positionerStyles:oo,arrowStyles:so,arrowRef:re,arrowUncentered:wr,side:qt,align:ko,physicalSide:Go,anchorHidden:io,refs:$,context:Qe,isPositioned:jt,update:Ke}),[oo,so,re,wr,qt,ko,Go,io,$,Qe,jt,Ke])}function L6(e){return e!=null&&"current"in e}var tr,M6,A6,B_=u(()=>{"use strict";"use client";tr=l(B(),1);As();gn();Fe();Da();pt();Qo();v6();Md();_6();R6();D_();V_();M6=$b,A6=Gb});function Ld(e){return e==="starting"?yN:nt}var Yb=u(()=>{"use strict";Ut();Xl()});function Kb(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let d={...n};return a&&(d.pointerEvents="none"),ve("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Ld(o),r],stateAttributesMapping:oi})}var H_=u(()=>{"use strict";"use client";Re();Xe();Yb()});function B6(e,t,n,o){let[r,i]=V6.useState(!1);X(()=>{if(!e||!t||n==null){i(!1);return}let s=Le(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-Qne)},[e,t,n]),xh(e&&(!t||r),o)}var V6,Qne,H6=u(()=>{"use strict";"use client";V6=l(B(),1);gn();Q0();Fe();Qne=20});var F6,j6,z6=u(()=>{"use strict";"use client";F6=l(B(),1);Xe();j6=F6.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...a}=t;return ve("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},a]})})});var U6=u(()=>{"use strict"});var Oke,Lke,W6=u(()=>{"use strict";Re();Oke=$e.popupOpen,Lke=$e.pressed});var $6=u(()=>{"use strict"});var Vke,Bke,Hke,F_=u(()=>{"use strict";Re();Vke=$e.popupOpen,Bke=F.startingStyle,Hke=F.endingStyle});var G6=u(()=>{"use strict";F_()});var zke,Uke,Wke,$ke,j_=u(()=>{"use strict";Re();zke=F.open,Uke=F.closed,Wke=F.startingStyle,$ke=F.endingStyle});var z_=u(()=>{"use strict"});var qke,Yke,Kke,Xke,Zke,U_=u(()=>{"use strict";Re();qke=F.open,Yke=F.closed,Kke=F.anchorHidden,Xke=F.side,Zke=F.align});var Qke,eRe,tRe,nRe,oRe,rRe,iRe,W_=u(()=>{"use strict";Re();Qke=F.open,eRe=F.closed,tRe=F.startingStyle,nRe=F.endingStyle,oRe=F.side,rRe=F.align,iRe=F.anchorHidden});var aRe,lRe,cRe,dRe,$_=u(()=>{"use strict";Re();aRe=F.open,lRe=F.closed,cRe=F.side,dRe=F.align});var J6=u(()=>{"use strict"});var Q6=u(()=>{"use strict"});var qa=u(()=>{"use strict"});var e8=u(()=>{"use strict";U6();W6();O_();$6();G6();j_();z_();U_();W_();$_();Q6();qa()});var t8,G_,n8=u(()=>{"use strict";"use client";t8=l(B(),1);gh();Xe();G_=t8.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{getButtonProps:p,buttonRef:f}=Xo({disabled:i,focusableWhenDisabled:s,native:a});return ve("button",t,{state:{disabled:i},ref:[n,f],props:[c,p]})})});var o8=u(()=>{"use strict"});var q_=u(()=>{"use strict";n8();o8()});var r8=u(()=>{"use strict"});function Zb(){return Xb.useContext(Y_)}var Xb,Y_,Jb=u(()=>{"use strict";"use client";Xb=l(B(),1),Y_=Xb.createContext({disabled:!1})});function s8(e,t,n,o=!0,r,i){let[s,a]=i8.useState(),d=Pt(r?`${r}-label`:void 0),c=!!i?.trim(),f=e??(c?void 0:t)??s;return X(()=>{let m=e||t||c||!o?void 0:coe(n.current,d);s!==m&&a(m)}),f}function coe(e,t){let n=doe(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function doe(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var i8,a8=u(()=>{"use strict";"use client";i8=l(B(),1);Fe();Io()});var l8=u(()=>{"use strict"});var SRe,_Re,c8=u(()=>{"use strict";rn();SRe=Ue.startingStyle,_Re=Ue.endingStyle});var d8=u(()=>{"use strict";l8();r8();c8()});function ic(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var Qb=u(()=>{"use strict"});function Z_(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function p8(e,t){let n=null;for(let o of e.keys())if(Z_(o,t)){if(!o.validity.valid)return o;n??=o}return n}function u8(e){return{...oc,valid:!e,customError:e}}function X_(e){return e&&e.validationMessage?[e.validationMessage]:[]}function f8(e){let{elementRef:t,formRef:n}=Yn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:d,state:c,shouldValidateOnChange:p,validationMode:f,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:h}=Kt(),w=_t(),b=Fs.useRef(null),x=ft(()=>new Map).current,y=Fs.useRef(0),k=Fs.useRef(null),v=Fs.useCallback((M,A)=>(x.set(M,A),()=>{x.delete(M)}),[x]),R=ne(()=>{let M=p8(x,t.current);return M&&x.get(M)?.controlRef.current||null}),S=ne(async(M,A=!1)=>{y.current+=1;let _=y.current;function O(z,G=a){let J=m.current??g;if(J==null)return;let q=n.current.fields.get(J);if(!q)return;let de=ic(z,G);n.current.fields.set(J,{...q,validityData:de})}function T(z,G){let J=z.valid===!1?G:[];return{value:M,state:z,error:J[0]??"",errors:J,initialValue:i.initialValue}}function N(z,G){let J=z.validity.customError?z.validationMessage:"",q=G.replace(/\r\n?/g,`
`);z.setCustomValidity(q),k.current=[z,q,J]}function I(){let z=k.current;k.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function L(z,G,J){let q=T(z,G);O(q,J),o(q)}function j(z){let G=K_.reduce((q,de)=>(q[de]=z.validity[de],q),{}),J=!1;for(let q of K_)if(q!=="valid"){if(q==="valueMissing"&&G[q])J=!0;else if(G[q])return G}return J&&!d.current&&(G.valid=!0,G.valueMissing=!1),G}function D(){return x.size>0?p8(x,t.current):b.current}let H=D();function V(){return H=D(),H?.willValidate?j(H):u8(!1)}if(A){if(c.valid!==!1||!H)return;if(!H.validity.valueMissing){I();let z=D(),G=z?.validity.customError?X_(z):[];L(u8(G.length>0),G,!1);return}for(let z of K_)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&H.validity[z])return}w.clear(),I();let U=V(),W=X_(H),K=p();if(W.length===0||K){let z=Array.from(n.current.fields.values()).reduce((q,de)=>(de.name&&(q[de.name]=de.getValue()),q),{}),G=r(M,z),J;if(typeof G=="object"&&G!==null&&"then"in G){if(U.valid===!1?L(U,W):(f==="onSubmit"||!i.state.customError)&&(U.valid=null,L(U,W)),J=await G,_!==y.current)return;U=V()}else J=G;W=J?[].concat(J).filter(Boolean):[],W.length>0?(U.valid=!1,U.customError=!0,H?.willValidate&&N(H,W.join(`
`))):W=X_(H)}L(U,W)}),C=ne((M,A=!1)=>{if(w.clear(),y.current+=1,A)return;let _=p();_&&M!==""&&s?w.start(s,()=>{S(M)}):S(M,!_)}),P=Fs.useCallback((M,A={})=>St(h(A),c.valid===!1&&!c.disabled&&!M?{"aria-invalid":!0}:nt),[h,c.disabled,c.valid]);return Fs.useMemo(()=>({getValidationProps:P,inputRef:b,registeredInputs:x,registerInput:v,getInputControl:R,commit:S,change:C}),[P,x,v,R,S,C])}var Fs,K_,J_=u(()=>{"use strict";"use client";Fs=l(B(),1);Ut();Wn();pt();Un();Nr();Na();er();Hs();Qb();K_=Object.keys(oc)});var m8=u(()=>{"use strict"});var g8=u(()=>{"use strict";m8()});var h8=u(()=>{"use strict"});var b8=u(()=>{"use strict"});var BRe,HRe,x8=u(()=>{"use strict";rn();BRe=Ue.startingStyle,HRe=Ue.endingStyle});var y8=u(()=>{"use strict";b8();x8();d4();h8();c4()});function w8(e,t){let n=Pt(e);return X(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var v8=u(()=>{"use strict";"use client";Fe();Io()});function ex(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:a}=Kt(),d=ne(g=>{a(g),r?.(g)}),c=w8(t,d),p=s??n;function f(g){if(i){i(g,p);return}if(!p)return;let h=boe(g.currentTarget,p);Ze(h)&&xoe(h)}function m(g){let h=mt(g.nativeEvent);ni(h,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!o&&f(g))}return o?{id:c,htmlFor:p,onMouseDown:m}:{id:c,onClick:m,onPointerDown(g){g.preventDefault()}}}function boe(e,t){let n=e.getRootNode();for(;Ko(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Le(e).getElementById(t)}function xoe(e){e.focus({focusVisible:!0})}var Q_=u(()=>{"use strict";"use client";It();gn();pt();Vs();v8();Nr()});var Dd,S8,_8=u(()=>{"use strict";"use client";Dd=l(B(),1);sd();Aa();Xe();rn();S8=Dd.memo(Dd.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:a,...d}=t,c=Dd.useRef(null),{transitionStatus:p,setMounted:f}=Ii(a),g=ve("span",t,{ref:[n,c],state:{selected:a,transitionStatus:p},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:Po});return To({batch:!0,enabled:!a,open:a,ref:c,onComplete(){a||f(!1)}}),g}))});var k8=u(()=>{"use strict"});var R8=u(()=>{"use strict"});var oCe,rCe,C8=u(()=>{"use strict";Re();oCe=$e.popupOpen,rCe=$e.pressed});var sCe,aCe,E8=u(()=>{"use strict";rn();sCe=Ue.startingStyle,aCe=Ue.endingStyle});var T8=u(()=>{"use strict";k8();O_();R8();C8();j_();z_();U_();W_();$_();J6();E8();F_();qa()});var ek=u(()=>{"use strict"});function I8(e){let t=tx.useContext(_oe);if(t===void 0&&!e)throw new Error(it(69));return t}var tx,_oe,N8=u(()=>{"use strict";"use client";un();tx=l(B(),1),_oe=tx.createContext(void 0)});function nx(e){let[t,n]=M8.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var M8,tk=u(()=>{"use strict";"use client";M8=l(B(),1)});function nk(e){let t=mn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ze(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(Ha(n)!==i||Ha(o)!==s)&&(n=i,o=s),{width:n,height:o}}var A8=u(()=>{"use strict";As();It()});var df,pf,ok=u(()=>{"use strict";df="--popup-width",pf="--popup-height"});function D8(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:d}=e,c=id(t,!0),p=lo(),f=ix.useRef(null),m=ne(i),g=ne(s),h=ix.useMemo(()=>koe(a,d),[a,d]);X(()=>{if(!r){f.current=null;return}if(!t||!n)return;let w=L8(t,h);rk(t,"auto");let b=rx(t,"position","static"),x=rx(t,"transform","none"),y=rx(t,"scale","1"),k=L8(n,{[$b]:"max-content",[Gb]:"max-content"});function v(){b(),x(),k(),y()}if(m?.(),f.current===null){ox(n,"max-content");let P=nk(t);return f.current=P,ox(n,P),v(),g?.(null,P),w}ox(n,"max-content");let R=f.current,S=nk(t);f.current=S,rk(t,R),v(),g?.(R,S),ox(n,S);let C=new AbortController;return p.request(()=>{rk(t,S),c(()=>{t.style.setProperty(df,"auto"),t.style.setProperty(pf,"auto")},C.signal)}),()=>{C.abort(),p.cancel(),w()}},[o,t,n,c,p,r,m,g,h])}function koe(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?nt:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function rx(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function L8(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(rx(e,o,r));return n.length?()=>{n.forEach(o=>o())}:tt}function rk(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(df,n),e.style.setProperty(pf,o)}function ox(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(P6,n),e.style.setProperty(I6,o)}var ix,V8=u(()=>{"use strict";"use client";ix=l(B(),1);Pi();Fe();pt();Ut();nh();A8();ok();V_()});var B8,H8,sx,F8=u(()=>{"use strict";"use client";B8=l(B(),1);Md();H8=l(E(),1),sx=function(t){let{direction:n="ltr"}=t,o=B8.useMemo(()=>({direction:n}),[n]);return(0,H8.jsx)(A_.Provider,{value:o,children:t.children})}});var j8=u(()=>{"use strict";F8();Md()});var ax=u(()=>{"use strict";j8()});var z8,U8=u(()=>{"use strict";gn();As();D_();z8={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,d=ot(r),c=d.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Od};let f=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(f===d){let y=Le(r);m={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(f)&&(m=await i.getDimensions(f));let g=Ln(a),h=t,w=n;g==="left"&&(h=m.width-(t+o.width)),g==="top"&&(w=m.height-(n+o.height));let b=g==="left"?"right":Od.sideX,x=g==="top"?"bottom":Od.sideY;return{x:h,y:w,data:{sideX:b,sideY:x}}}}});var W8,$8=u(()=>{"use strict";W8="data-activation-direction"});function K8(e){let{store:t,side:n,children:o}=e,r=Wi(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),d=t.useState("payload"),c=t.useState("mounted"),p=t.useState("popupElement"),f=t.useState("positionerElement"),m=nx(a?i:null),g=Toe(s,d),h=Bn.useRef(null),[w,b]=Bn.useState(null),[x,y]=Bn.useState(null),k=Bn.useRef(null),v=Bn.useRef(null),R=id(k,!0),S=lo(),C=Bn.useRef(null),[P,M]=Bn.useState(null),[A,_]=Bn.useState(!1);X(()=>(t.set("adaptiveOrigin",z8),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let O=ne(()=>{k.current?.style.setProperty("animation","none"),k.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),T=ne(H=>{k.current?.style.removeProperty("animation"),k.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),H&&M(H)}),N=ne(()=>{C.current?.abort();let H=new AbortController;C.current=H,R(()=>{b(null),M(null),h.current=null},H.signal)}),I=Bn.useRef(null);X(()=>{(!a||!c)&&(I.current=null)},[a,c]),X(()=>{if(a&&i&&m&&i!==m&&I.current!==i&&h.current){b(h.current),_(!0);let H=Eoe(m,i);y(H),I.current=i}},[a,i,m]),X(()=>{w!=null&&(C.current?.abort(),_(!0),S.request(()=>{q8.flushSync(()=>{_(!1)}),N()}))},[g,w,N,S]),X(()=>{let H=k.current;if(!H)return;let V=Le(H).createElement("div");for(let U of Array.from(H.childNodes))V.appendChild(U.cloneNode(!0));h.current=V});let L=w!=null,j;L?j=(0,Vd.jsxs)(Bn.Fragment,{children:[(0,Vd.jsx)("div",{"data-previous":!0,inert:Id(!0),ref:v,style:{...P?{[df]:`${P.width}px`,[pf]:`${P.height}px`}:null,position:"absolute"},"data-ending-style":A?void 0:""},"previous"),(0,Vd.jsx)("div",{"data-current":!0,ref:k,"data-starting-style":A?"":void 0,children:o},g)]}):j=(0,Vd.jsx)("div",{"data-current":!0,ref:k,children:o},g),X(()=>{let H=v.current;!H||!w||H.replaceChildren(...Array.from(w.childNodes))},[w]),D8({popupElement:p,positionerElement:f,mounted:c,content:d,onMeasureLayout:O,onMeasureLayoutComplete:T,side:n,direction:r});let D={activationDirection:Coe(x),transitioning:L};return{children:j,state:D}}function Coe(e){if(e)return`${G8(e.horizontal,5,"right","left")} ${G8(e.vertical,5,"down","up")}`}function G8(e,t,n,o){return e>t?n:e<-t?o:""}function Eoe(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function Toe(e,t){let[n,o]=Bn.useState(0),r=Bn.useRef(e),i=Bn.useRef(t),s=Bn.useRef(!1);return X(()=>{let a=r.current,d=i.current,c=e!==a,p=t!==d;c?(o(f=>f+1),s.current=!p):s.current&&p&&(o(f=>f+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Bn,q8,Vd,Y8,X8=u(()=>{"use strict";"use client";Bn=l(B(),1),q8=l(vr(),1);Ob();Pi();tk();Fe();pt();gn();nh();V8();ax();U8();ok();$8();Vd=l(E(),1),Y8={activationDirection:e=>e?{[W8]:e}:null}});function lx(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var ik=u(()=>{"use strict"});var Z8=u(()=>{"use strict"});var GCe,qCe,YCe,KCe,sk=u(()=>{"use strict";Re();GCe=F.open,qCe=F.closed,YCe=F.side,KCe=F.align});var ZCe,JCe,QCe,e5e,ak=u(()=>{"use strict";Re();ZCe=F.open,JCe=F.closed,QCe=F.startingStyle,e5e=F.endingStyle});var n5e,o5e,lk=u(()=>{"use strict";rn();n5e=Ue.startingStyle,o5e=Ue.endingStyle});var ck=u(()=>{"use strict"});var dk=u(()=>{"use strict"});var i5e,s5e,a5e,l5e,c5e,d5e,pk=u(()=>{"use strict";Re();i5e=F.open,s5e=F.closed,a5e=F.startingStyle,l5e=F.endingStyle,c5e=F.side,d5e=F.align});var uk=u(()=>{"use strict"});var u5e,f5e,m5e,g5e,h5e,fk=u(()=>{"use strict";Re();u5e=F.open,f5e=F.closed,m5e=F.anchorHidden,g5e=F.side,h5e=F.align});var mk=u(()=>{"use strict"});var x5e,y5e,gk=u(()=>{"use strict";rn();x5e=Ue.startingStyle,y5e=Ue.endingStyle});var v5e,S5e,l7=u(()=>{"use strict";Re();v5e=$e.popupOpen,S5e=$e.pressed});var c7=u(()=>{"use strict"});var d7=u(()=>{"use strict"});var k5e,hk=u(()=>{"use strict";Re();k5e=$e.popupOpen});var u7=u(()=>{"use strict"});var f7=u(()=>{"use strict"});var m7=u(()=>{"use strict";Z8();sk();ak();ek();lk();ck();dk();pk();uk();fk();mk();gk();l7();c7();d7();qa();hk();u7();f7()});var g7=u(()=>{"use strict"});var E5e,T5e,h7=u(()=>{"use strict";Re();E5e=$e.popupOpen,T5e=$e.pressed});var b7=u(()=>{"use strict";g7();h7();ak();uk();fk();pk();sk();ck();ek();lk();dk();mk();gk();hk();qa()});function x7(){return cx.useContext(Voe)??Boe}var cx,Voe,Boe,y7=u(()=>{"use strict";"use client";cx=l(B(),1),Voe=cx.createContext(void 0),Boe={disableStyleElements:!1}});var w7=u(()=>{"use strict"});var v7,S7=u(()=>{"use strict";"use client";Sd();lA();v7=Ku(function(t){return aA("dialog",t)})});var Kn={};zt(Kn,{Backdrop:()=>dA,Close:()=>fA,Description:()=>hA,Handle:()=>rf,Popup:()=>kA,Portal:()=>PA,Root:()=>v7,Title:()=>MA,Trigger:()=>HA,Viewport:()=>zA,createHandle:()=>WA});var _7=u(()=>{"use strict";pA();mA();bA();RA();IA();S7();UA();AA();FA();$A()});var G5e,bk=u(()=>{"use strict";Re();G5e=$e.popupOpen});var Ya=u(()=>{"use strict";_7();v_();Db();Nb();Mb();__();bk()});var R7=u(()=>{"use strict"});var C7=u(()=>{"use strict"});var K5e,X5e,Z5e,J5e,E7=u(()=>{"use strict";Re();K5e=F.open,X5e=F.closed,Z5e=F.startingStyle,J5e=F.endingStyle});function sc(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var xk=u(()=>{"use strict"});var tEe,nEe,T7=u(()=>{"use strict";Re();tEe=F.open,nEe=F.closed});var P7=u(()=>{"use strict"});var I7=u(()=>{"use strict"});var rEe,iEe,sEe,aEe,N7=u(()=>{"use strict";Re();rEe=F.open,iEe=F.closed,sEe=F.startingStyle,aEe=F.endingStyle});var cEe,dEe,pEe,uEe,M7=u(()=>{"use strict";Re();cEe=F.open,dEe=F.closed,pEe=F.startingStyle,uEe=F.endingStyle});var A7=u(()=>{"use strict";I7();C7();N7();R7();E7();T7();P7();M7();bk();Db()});function px(e=!1){let t=dx.useContext(qoe);if(!t&&!e)throw new Error(it(86));return t}var dx,qoe,yk=u(()=>{"use strict";"use client";un();dx=l(B(),1),qoe=dx.createContext(void 0)});var Ka,O7,ux,L7=u(()=>{"use strict";"use client";Ka=l(B(),1);pt();Un();Io();Nr();O7=l(E(),1),ux=function(t){let n=Pt(),[o,r]=Ka.useState(n),[i,s]=Ka.useState(),[a,d]=Ka.useState([]),c=o===void 0?n:o,p=ft(()=>new Map),{messageIds:f}=Kt(),m=ne((b,x)=>{let y=p.current;x===void 0?y.delete(b):y.set(b,x),r(k=>{if(y.size===0)return k;let v;for(let R of y.values()){if(R===k)return k;v===void 0&&(v=R)}return v})}),g=ne(()=>{p.current.size===0&&r(n)}),h=Ka.useCallback(b=>{let x=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return x.push(...f,...a),{...b,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[f,a]),w=Ka.useMemo(()=>({controlId:c,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:a,setMessageIds:d,getDescriptionProps:h}),[c,m,g,i,s,a,d,h]);return(0,O7.jsx)(N_.Provider,{value:w,children:t.children})}});var wk=u(()=>{"use strict";L7()});function D7(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:d,validityData:c}=e,{formRef:p}=Yn(),f=fx.useRef(null),m=fx.useRef(null),g=fx.useRef(!1),h=ne(()=>{let R=m.current;if(R)return R.getValue?R.getValue():R.value});function w(R){return R.value===void 0?h():R.value}let b=ne(()=>{let R=m.current;if(r.current=!0,!R){n(c.value);return}n(w(R))});function x(){let R=m.current;!R||!R.id||p.current.fields.set(R.id,{getValue:h,name:i??R.name,controlRef:R.controlRef,validityData:ic(c,o),validate:b})}function y(R=m.current?.id){R&&p.current.fields.delete(R)}function k(R){if(g.current)return;g.current=!0;let S=w(R);d(C=>C.initialValue===S?C:{...C,initialValue:S})}X(()=>{let R=m.current;!R||!R.id||(s(i?void 0:R.name),p.current.fields.set(R.id,{getValue:h,name:i??R.name,controlRef:R.controlRef,validityData:ic(c,o),validate:b}))},[p,h,o,i,s,b,c]),X(()=>{let R=p.current.fields;return()=>{let S=m.current?.id;S&&R.delete(S)}},[p]);let v=ne((R,S)=>{if(!S){f.current===R&&(f.current=null,t(void 0,!0),y(),m.current=null,s(void 0),a.current=void 0);return}let C=m.current?.id,P=f.current;P&&P!==R&&t(void 0,!0),f.current=R,m.current=S,i||s(S.name),a.current=S.id,C&&C!==S.id&&y(C),k(S),x()});return[b,v]}var fx,V7=u(()=>{"use strict";"use client";fx=l(B(),1);Fe();pt();Qb();Hs()});var bn,mx,Yoe,B7,H7=u(()=>{"use strict";"use client";bn=l(B(),1);Fe();pt();fo();er();yk();Hs();wk();Xe();J_();V7();mx=l(E(),1),Yoe=bn.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Yn(),{render:s,className:a,validate:d,validationDebounceTime:c=0,validationMode:p=r,name:f,disabled:m=!1,invalid:g,dirty:h,touched:w,actionsRef:b,style:x,...y}=t,k=px(!0)?.disabled,v=ne(d||(()=>null)),R=k||m,[S,C]=bn.useState(!1),[P,M]=bn.useState(!1),[A,_]=bn.useState(!1),[O,T]=bn.useState(!1),N=bn.useRef(void 0),I=h??P,L=w??S,j=bn.useRef(I),D=bn.useRef(void 0),[H,V]=bn.useState(),U=f??H;X(()=>{h!==void 0&&(j.current=h)},[h]);let W=ne(Y=>{h===void 0&&(Y&&(j.current=!0),M(Y))}),K=ne(Y=>{w===void 0&&C(Y)}),z=ne(()=>p==="onChange"||p==="onSubmit"&&i.current>0),G=U&&Object.hasOwn(o,U)?o[U]:null,J=!!(Array.isArray(G)?G.length:G),q=g===!0||J,[de,ie]=bn.useState({state:oc,error:"",errors:[],value:null,initialValue:null}),ye=!q&&(R?null:de.state.valid),Ce=bn.useMemo(()=>({disabled:R,touched:L,dirty:I,valid:ye,filled:A,focused:O}),[R,L,I,ye,A,O]),ce=f8({setValidityData:ie,validate:v,validityData:de,validationDebounceTime:c,invalid:q,markedDirtyRef:j,state:Ce,shouldValidateOnChange:z,validationMode:p,registeredFieldIdRef:D}),[he,re]=D7({change:ce.change,commit:ce.commit,invalid:q,markedDirtyRef:j,name:f,setRegisteredFieldName:V,registeredFieldIdRef:D,setValidityData:ie,validityData:de});bn.useImperativeHandle(b,()=>({validate:he}),[he]);let Se=bn.useMemo(()=>({invalid:q,name:U,validityData:de,setValidityData:ie,disabled:R,setTouched:K,setDirty:W,setFilled:_,setFocused:T,focusOwnerRef:N,validationMode:p,shouldValidateOnChange:z,state:Ce,registerFieldControl:re,validation:ce}),[q,U,de,R,K,W,_,T,p,z,Ce,re,ce]),ue=ve("div",t,{ref:n,state:Ce,props:y,stateAttributesMapping:cn});return(0,mx.jsx)(I_.Provider,{value:Se,children:ue})}),B7=bn.forwardRef(function(t,n){return(0,mx.jsx)(ux,{children:(0,mx.jsx)(Yoe,{...t,ref:n})})})});var uf,F7,j7=u(()=>{"use strict";"use client";uf=l(B(),1);fo();er();Xe();Nr();Q_();Jb();F7=uf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:a=!0,...d}=t,c=Nt(!1),p=Zb(),{labelId:f}=Kt(),m={...c.state,disabled:c.disabled||p.disabled},g=uf.useRef(null),h=ex({id:f??s,native:a});return ve("label",t,{ref:[n,g],state:m,props:[h,d],stateAttributesMapping:cn})})});var ac,vk,Koe,z7,U7=u(()=>{"use strict";"use client";ac=l(B(),1);Fe();fo();Nr();er();Hs();Xe();Io();Aa();rn();sd();vk=l(E(),1),Koe={...cn,...Po},z7=ac.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:a,...d}=t,c=Pt(r),{validityData:p,state:f,name:m}=Nt(!1),{setMessageIds:g}=Kt(),{errors:h}=Yn(),w=m&&Object.hasOwn(h,m)?h[m]:null,b=!!(Array.isArray(w)?w.length:w),x=typeof s=="string",y=!1;s===!0?y=!0:f.disabled?y=!1:x?y=!!p.state[s]:y=b||p.state.valid===!1;let{mounted:k,transitionStatus:v,setMounted:R}=Ii(y);X(()=>{if(!(!y||!c))return g(L=>L.concat(c)),()=>{g(L=>L.filter(j=>j!==c))}},[y,c,g]);let S=ac.useRef(null),[C,P]=ac.useState(null),[M,A]=ac.useState(null),_=p.error;!x&&b?_=w:p.errors.length>1&&(_=p.errors);let O=_;Array.isArray(_)&&(O=_.length>1?(0,vk.jsx)("ul",{children:_.map(L=>(0,vk.jsx)("li",{children:L},L))}):_[0]);let T=Array.isArray(_)?JSON.stringify(_):_;y&&T!==M&&(A(T),P(O)),To({open:y,ref:S,onComplete(){y||R(!1)}});let N={...f,transitionStatus:v},I=ve("div",t,{ref:[n,S],state:N,props:[{id:c,children:y?O:C},d],stateAttributesMapping:Koe,enabled:k});return k?I:null})});var W7,$7,G7=u(()=>{"use strict";"use client";W7=l(B(),1);Fe();fo();Nr();er();Io();Xe();Jb();$7=W7.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...a}=t,d=Pt(r),c=Nt(!1),p=Zb(),{setMessageIds:f}=Kt(),m={...c.state,disabled:c.disabled||p.disabled};return X(()=>{if(d)return f(h=>h.concat(d)),()=>{f(h=>h.filter(w=>w!==d))}},[d,f]),ve("p",t,{ref:n,state:m,props:[{id:d},a],stateAttributesMapping:cn})})});var gx,q7,Y7=u(()=>{"use strict";"use client";gx=l(B(),1);Fe();pt();Wn();fo();Ub();lf();Hs();Nr();cf();er();Xe();Nd();Ot();Lt();q7=gx.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:a,disabled:d=!1,onValueChange:c,defaultValue:p,autoFocus:f=!1,style:m,...g}=t,{state:h,name:w,disabled:b,setTouched:x,setDirty:y,validityData:k,setFilled:v,validationMode:R,validation:S}=Nt(),{clearErrors:C,elementRef:P,submitCountRef:M}=Yn(),A=b||d,_=w??s,O={...h,disabled:A},{labelId:T}=Kt(),N=Ga({id:i}),I=a!==void 0,L=a==null?void 0:String(a),j=ne(()=>S.inputRef.current?.value);$a(S.inputRef,N,L,j,!A,s),X(()=>{let W=L??S.inputRef.current?.value;W!==void 0&&v(W!=="")},[L,p,S.inputRef,v]),Ui(L,()=>{L!==void 0&&(C(_),y(L!==(k.initialValue??"")),S.change(L))});let D=gx.useRef(null),H=Ad(A,D),V=_t();return ve("input",t,{ref:[n,D],state:O,props:[{id:N,disabled:A,name:_,ref:S.inputRef,"aria-labelledby":T,autoFocus:f,...I?{value:a}:{defaultValue:p},onChange(W){let K=W.currentTarget.value,z=ke(be.none,W.nativeEvent);c?.(K,z),!I&&(y(K!==(k.initialValue??"")),v(K!==""),!W.nativeEvent.defaultPrevented&&!z.isCanceled&&(C(_),S.change(K)))},onFocus(){H(!0)},onBlur(W){if(x(!0),H(!1),R==="onBlur"){let K=W.currentTarget.value;S.commit(K),I&&queueMicrotask(()=>{let z=S.inputRef.current?.value;z!==void 0&&z!==K&&z!==(k.initialValue??"")&&S.commit(z)})}},onKeyDown(W){if(W.currentTarget.tagName==="INPUT"&&W.key==="Enter"){x(!0);let K=W.currentTarget.value,z=W.currentTarget.form;if(z&&z===P.current&&!W.defaultPrevented){let G=W.currentTarget,J=M.current;V.start(0,()=>{M.current===J&&S.commit(G.value)})}else S.commit(K)}}},g,W=>S.getValidationProps(A,W)],stateAttributesMapping:cn})})});var ff,K7,X7,Z7=u(()=>{"use strict";"use client";ff=l(B(),1);fo();Qb();sd();K7=l(E(),1),X7=function(t){let{children:n}=t,{validityData:o,invalid:r}=Nt(!1),i=ff.useMemo(()=>ic(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:a}=Ii(s),d=ff.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,K7.jsx)(ff.Fragment,{children:n(d)})}});var hx,Sk,J7,Q7=u(()=>{"use strict";"use client";hx=l(B(),1);fo();er();Xe();Jb();wk();Sk=l(E(),1),J7=hx.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...a}=t,{state:d,disabled:c}=Nt(!1),p=c||s,f={...d,disabled:p},m=hx.useMemo(()=>({disabled:p}),[p]),g=ve("div",t,{ref:n,state:f,props:a,stateAttributesMapping:cn});return(0,Sk.jsx)(ux,{children:(0,Sk.jsx)(Y_.Provider,{value:m,children:g})})})});var Xt={};zt(Xt,{Control:()=>q7,Description:()=>$7,Error:()=>z7,Item:()=>J7,Label:()=>F7,Root:()=>B7,Validity:()=>X7});var eO=u(()=>{"use strict";H7();j7();U7();G7();Y7();Z7();Q7()});var tO=u(()=>{"use strict"});var nO=u(()=>{"use strict"});var W2e,$2e,oO=u(()=>{"use strict";rn();W2e=Ue.startingStyle,$2e=Ue.endingStyle});var rO=u(()=>{"use strict"});var iO=u(()=>{"use strict"});var Ar=u(()=>{"use strict";eO();tO();nO();oO();rO();P_();iO()});var sO=u(()=>{"use strict"});var aO=u(()=>{"use strict"});var lO=u(()=>{"use strict";sO();aO()});var cO=u(()=>{"use strict"});var dO,pO,mf,uO=u(()=>{"use strict";"use client";dO=l(B(),1);Ar();pO=l(E(),1),mf=dO.forwardRef(function(t,n){return(0,pO.jsx)(Xt.Control,{ref:n,...t})})});var fO=u(()=>{"use strict"});var bx=u(()=>{"use strict";uO();fO()});var _k,mO=u(()=>{"use strict";_k="data-composite-item-active"});function gO(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:d,enableHomeAndEndKeys:c=!1,stopEventPropagation:p,disabledIndices:f,modifierKeys:m=_r}=e,[g,h]=lc.useState(0),w=o!=null,b=lc.useRef(null),x=Eo(b,d),y=lc.useRef([]),k=lc.useRef(!1),v=lc.useRef(null),R=s??g,S=ne((_,O=!1)=>{if(v.current=y.current[_]??null,(a??h)(_),O){let T=y.current[_];m_(b.current,T,i,n)}}),C=ne(_=>{if(_.size===0)return;if(k.current){let I=y.current,L=I.indexOf(v.current);if(L===-1){let j=I[R];!j||Ls(I,R,f)?S(rre(I,f)):v.current=j}else L!==R&&S(L);return}k.current=!0;let O=Array.from(_.keys()),T=O.find(I=>I?.hasAttribute(_k))??null,N=T?_.get(T)?.index??-1:-1;if(N!==-1)S(N);else if(Ls(O,R,f)){let I=Fa(O,{disabledIndices:f});Os(O,I)||S(I)}m_(b.current,T,i,n)});X(()=>{if(f==null||s!=null||!k.current)return;let _=y.current;if(Ls(_,R,f)){let O=Fa(_,{disabledIndices:f});Os(_,O)||S(O)}},[f,s,R,y,S]);let P=ne((_,O,T)=>r?r(_,O,T,y):T),M=ne(_=>{let O=_.key===Pb||_.key===Ib;if(!Pd.has(_.key)||!c&&O||ire(_,m)||!b.current)return;let N=i==="rtl",I=N?Eb:Tb,L=N?Tb:Eb,j=n==="vertical"?Cb:I,D=n==="vertical"?Rb:L,H=mt(_.nativeEvent);if(H!=null&&f_(H)&&!lx(H)){let G=H.selectionStart,J=H.selectionEnd,q=H.value;if(G==null||_.shiftKey||G!==J||_.key!==D&&G<q.length||_.key!==j&&G>0)return}let V=R,U=ql(y,f),W=gd(y,f);o!=null&&(V=o({disabledIndices:f,elementsRef:y,event:_,highlightedIndex:R,loopFocus:t,maxIndex:W,minIndex:U,onLoop:P,orientation:n,rtl:N}));let K=n!=="vertical"&&_.key===I||n!=="horizontal"&&_.key===Cb,z=n!=="vertical"&&_.key===L||n!=="horizontal"&&_.key===Rb;c&&(_.key===Pb?V=U:_.key===Ib&&(V=W)),V===R&&(K||z)&&(t&&V===W&&K?(V=U,r&&(V=r(_,R,V,y))):t&&V===U&&z?(V=W,r&&(V=r(_,R,V,y))):V=Fa(y.current,{startingIndex:V,decrement:z,disabledIndices:f})),V!==R&&!Os(y.current,V)&&(p&&_.stopPropagation(),(w||O||K||z)&&_.preventDefault(),S(V,!0),queueMicrotask(()=>{y.current[V]?.focus()}))});return{props:{ref:x,onFocus(_){let O=b.current,T=mt(_.nativeEvent);!O||T==null||!f_(T)||T.setSelectionRange(0,T.value.length)},onKeyDown:M},highlightedIndex:R,onHighlightedIndexChange:S,elementsRef:y,onMapChange:C,relayKeyboardEvent:M}}function rre(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||Ls(e,o,t))){if(r.hasAttribute(_k))return o;n===-1&&(n=o)}}return Math.max(n,0)}function ire(e,t){for(let n of yA)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var lc,hO=u(()=>{"use strict";"use client";lc=l(B(),1);ik();pt();Dl();Fe();Ut();ef();mO();Vs()});function xO(e){let{render:t,className:n,style:o,refs:r=_r,props:i=_r,state:s=nt,stateAttributesMapping:a,highlightedIndex:d,onHighlightedIndexChange:c,orientation:p,grid:f,loopFocus:m,onLoop:g,enableHomeAndEndKeys:h,onMapChange:w,stopEventPropagation:b=!0,rootRef:x,disabledIndices:y,modifierKeys:k,highlightItemOnHover:v=!1,tag:R="div",...S}=e,C=Wi(),{props:P,highlightedIndex:M,onHighlightedIndexChange:A,elementsRef:_,onMapChange:O,relayKeyboardEvent:T}=gO({grid:f,loopFocus:m,onLoop:g,orientation:p,highlightedIndex:d,onHighlightedIndexChange:c,rootRef:x,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:C,disabledIndices:y,modifierKeys:k}),N=ve(R,e,{state:s,ref:r,props:[P,...i,S],stateAttributesMapping:a}),I=bO.useMemo(()=>({highlightedIndex:M,onHighlightedIndexChange:A,highlightItemOnHover:v,relayKeyboardEvent:T}),[M,A,v,T]);return(0,kk.jsx)(H0.Provider,{value:I,children:(0,kk.jsx)(ih,{elementsRef:_,onMapChange:L=>{w?.(L),O(L)},children:N})})}var bO,kk,yO=u(()=>{"use strict";"use client";bO=l(B(),1);Ut();D0();hO();F0();Xe();Md();kk=l(E(),1)});var wO=u(()=>{"use strict"});var vO=u(()=>{"use strict";wO()});var SO=u(()=>{"use strict"});var _O=u(()=>{"use strict";SO()});var kO=u(()=>{"use strict"});var RO=u(()=>{"use strict"});var yTe,wTe,vTe,STe,CO=u(()=>{"use strict";Re();yTe=F.open,wTe=F.closed,vTe=F.startingStyle,STe=F.endingStyle});var EO=u(()=>{"use strict"});var kTe,RTe,TO=u(()=>{"use strict";Re();kTe=$e.popupOpen,RTe=$e.pressed});var ETe,TTe,PTe,ITe,NTe,PO=u(()=>{"use strict";Re();ETe=F.open,TTe=F.closed,PTe=F.anchorHidden,ITe=F.side,NTe=F.align});var ATe,OTe,LTe,DTe,IO=u(()=>{"use strict";Re();ATe=F.open,OTe=F.closed,LTe=F.startingStyle,DTe=F.endingStyle});var BTe,HTe,FTe,jTe,zTe,UTe,WTe,NO=u(()=>{"use strict";Re();BTe=F.open,HTe=F.closed,FTe=F.startingStyle,jTe=F.endingStyle,zTe=F.anchorHidden,UTe=F.side,WTe=F.align});var GTe,qTe,YTe,KTe,MO=u(()=>{"use strict";Re();GTe=F.open,qTe=F.closed,YTe=F.side,KTe=F.align});var AO=u(()=>{"use strict"});var ZTe,OO=u(()=>{"use strict";Re();ZTe=$e.popupOpen});var LO=u(()=>{"use strict";EO();CO();TO();kO();PO();IO();RO();NO();MO();AO();OO()});var DO=u(()=>{"use strict"});var VO=u(()=>{"use strict"});var BO=u(()=>{"use strict"});var HO=u(()=>{"use strict"});var FO=u(()=>{"use strict"});var jO=u(()=>{"use strict"});var zO=u(()=>{"use strict"});var UO=u(()=>{"use strict"});var WO=u(()=>{"use strict";DO();VO();BO();HO();FO();jO();zO();UO()});var $O=u(()=>{"use strict"});var GO=u(()=>{"use strict"});var qO=u(()=>{"use strict"});var YO=u(()=>{"use strict";$O();GO();qO();qa()});var KO=u(()=>{"use strict"});var nPe,oPe,XO=u(()=>{"use strict";Re();nPe=$e.popupOpen,oPe=$e.pressed});var ZO=u(()=>{"use strict"});var iPe,sPe,aPe,lPe,cPe,JO=u(()=>{"use strict";Re();iPe=F.open,sPe=F.closed,aPe=F.anchorHidden,lPe=F.side,cPe=F.align});var QO=u(()=>{"use strict"});var pPe,uPe,fPe,mPe,gPe,hPe,e9=u(()=>{"use strict";Re();pPe=F.open,uPe=F.closed,fPe=F.startingStyle,mPe=F.endingStyle,gPe=F.side,hPe=F.align});var xPe,yPe,wPe,vPe,t9=u(()=>{"use strict";Re();xPe=F.open,yPe=F.closed,wPe=F.side,vPe=F.align});var _Pe,kPe,RPe,CPe,n9=u(()=>{"use strict";Re();_Pe=F.open,kPe=F.closed,RPe=F.startingStyle,CPe=F.endingStyle});var o9=u(()=>{"use strict"});var r9=u(()=>{"use strict"});var i9=u(()=>{"use strict";KO();XO();ZO();JO();QO();e9();t9();n9();o9();r9()});var xx,s9,a9,l9,c9=u(()=>{"use strict";"use client";xx=l(B(),1),s9=l(vr(),1);Fh();a9=l(E(),1),l9=xx.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...d}=t,{node:c,subtree:p}=Hh({container:r,ref:n,componentProps:t,elementProps:d});return!p&&!c?null:(0,a9.jsxs)(xx.Fragment,{children:[p,c&&s9.createPortal(o,c)]})})});var d9=u(()=>{"use strict"});var NPe,p9=u(()=>{"use strict";Re();NPe=$e.popupOpen});var u9=u(()=>{"use strict"});var APe,OPe,LPe,DPe,VPe,f9=u(()=>{"use strict";Re();APe=F.open,OPe=F.closed,LPe=F.anchorHidden,DPe=F.side,VPe=F.align});var HPe,FPe,jPe,zPe,UPe,WPe,m9=u(()=>{"use strict";Re();HPe=F.open,FPe=F.closed,jPe=F.startingStyle,zPe=F.endingStyle,UPe=F.side,WPe=F.align});var GPe,qPe,YPe,KPe,g9=u(()=>{"use strict";Re();GPe=F.open,qPe=F.closed,YPe=F.side,KPe=F.align});var ZPe,JPe,QPe,eIe,h9=u(()=>{"use strict";Re();ZPe=F.open,JPe=F.closed,QPe=F.startingStyle,eIe=F.endingStyle});var b9=u(()=>{"use strict"});var x9=u(()=>{"use strict"});var y9=u(()=>{"use strict";d9();p9();u9();f9();m9();g9();h9();b9();x9()});var w9=u(()=>{"use strict"});var v9=u(()=>{"use strict"});var S9=u(()=>{"use strict"});var _9=u(()=>{"use strict"});var k9=u(()=>{"use strict"});var R9=u(()=>{"use strict"});var C9=u(()=>{"use strict";v9();w9();S9();_9();k9();R9()});var E9=u(()=>{"use strict"});var Rk,T9,P9=u(()=>{"use strict";"use client";Rk=l(B(),1),T9=Rk.createContext(void 0)});var I9=u(()=>{"use strict"});var iIe,sIe,N9=u(()=>{"use strict";rn();iIe=Ue.startingStyle,sIe=Ue.endingStyle});var M9=u(()=>{"use strict";I9();E9();N9()});var si,Ck,rie,Ek,A9=u(()=>{"use strict";"use client";si=l(B(),1);oh();Fe();Dl();pt();Io();Vs();ef();yO();fo();lf();er();J_();yk();Hs();Nr();Nd();P9();Ck=l(E(),1),rie=[u_],Ek=si.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:a,onValueChange:d,value:c,defaultValue:p,form:f,name:m,inputRef:g,id:h,style:w,...b}=t,{setTouched:x,setFocused:y,validationMode:k,name:v,disabled:R,state:S,validation:C,setDirty:P,setFilled:M,validityData:A}=Nt(),{labelId:_}=Kt(),{clearErrors:O,elementRef:T}=Yn(),N=px(!0),I=R||i,L=v??m,j=Pt(h),[D,H]=Hl({controlled:c,default:p,name:"RadioGroup",state:"value"}),[V,U]=si.useState(!1),W=ne((ue,Y)=>{d?.(ue,Y),!Y.isCanceled&&H(ue)}),K=C.getInputControl,z=si.useMemo(()=>({get current(){return K()}}),[K]),G=si.useRef(null),J=si.useRef(null),q=Eo(G,g),de=si.useRef(q),ie=ne(ue=>{G.current===ue&&de.current===q||(de.current=q,q?.(ue))});X(()=>{ie(G.current)},[q,ie]);let ye=ne(ue=>{if(ue){if(!ue.disabled){J.current||(J.current=ue);let Y=G.current;(ue.checked||Y==null||Y.disabled)&&ie(ue)}return()=>{J.current===ue&&(J.current=null),G.current===ue&&ie(null)}}}),Ce=ne(()=>{let ue=T.current;if(!ue)return D??null;for(let Y of C.registeredInputs.keys())if(Y.checked&&Z_(Y,ue))return D??null;return null});$a(z,j,D??null,Ce,!I,m),Ui(D,()=>{O(L),P(D!==A.initialValue),M(D!=null),C.change(D);let ue=J.current;D==null&&ue&&!ue.disabled&&ie(ue)});let ce=_??N?.legendId,he={...S,disabled:I??!1,required:a??!1,readOnly:s??!1},re=si.useMemo(()=>({checkedValue:D,disabled:I,form:f,validation:C,name:L,readOnly:s,registerInputRef:ye,required:a,setCheckedValue:W,setTouched:U,touched:V}),[D,I,f,C,L,s,ye,a,W,U,V]),Se={id:h,role:"radiogroup","aria-required":a||void 0,"aria-disabled":I||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ue){_e(ue.currentTarget,ue.relatedTarget)||(U(!1),x(!0),y(!1),k==="onBlur"&&C.commit(D))},onKeyDownCapture(ue){ue.key.startsWith("Arrow")&&U(!0)}};return(0,Ck.jsx)(T9.Provider,{value:re,children:(0,Ck.jsx)(xO,{render:o,className:r,style:w,state:he,props:[Se,b,ue=>C.getValidationProps(I??!1,ue)],refs:[n],stateAttributesMapping:cn,enableHomeAndEndKeys:!1,modifierKeys:rie})})})});var O9=u(()=>{"use strict"});var Tk=u(()=>{"use strict";A9();O9()});var L9,yx,gf,Pk=u(()=>{"use strict";L9=l(E(),1),yx="base-ui-disable-scrollbar",gf={className:yx,getElement(e){return(0,L9.jsx)("style",{nonce:e,href:yx,precedence:"base-ui:low",children:`.${yx}{scrollbar-width:none}.${yx}::-webkit-scrollbar{display:none}`})}}});var D9=u(()=>{"use strict"});var V9=u(()=>{"use strict"});var B9=u(()=>{"use strict"});function Bd(e,t){return Math.max(0,e-t)}function Hd(e,t){if(t<=0)return 0;let n=sc(e,0,t),o=n,r=t-n,i=o<=nr,s=r<=nr;return i&&s?o<=r?0:t:i?0:s?t:n}var nr,wx=u(()=>{"use strict";xk();nr=1});var H9=u(()=>{"use strict"});var F9=u(()=>{"use strict"});var j9=u(()=>{"use strict"});var z9=u(()=>{"use strict"});var U9=u(()=>{"use strict"});var W9=u(()=>{"use strict"});var $9=u(()=>{"use strict";j9();V9();D9();H9();z9();F9();B9();U9();W9()});function Mt(){let e=Fd.useContext(Ik);if(e===void 0)throw new Error(it(60));return e}function vx(){let e=Fd.useContext(Nk);if(e===void 0)throw new Error(it(61));return e}var Fd,Ik,Nk,mo=u(()=>{"use strict";"use client";un();Fd=l(B(),1),Ik=Fd.createContext(void 0),Nk=Fd.createContext(void 0)});var G9,q9=u(()=>{"use strict";af();Bb();G9={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:Wa(t,o)!==""},hasNullItemLabel:(e,t)=>t?c6(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>Bs(t,r,n)):Bs(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function Y9(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:a,name:d,form:c,autoComplete:p,disabled:f=!1,readOnly:m=!1,required:g=!1,modal:h=!0,actionsRef:w,inputRef:b,onOpenChangeComplete:x,items:y,multiple:k=!1,itemToStringLabel:v,itemToStringValue:R,isItemEqualToValue:S=R_,highlightItemOnHover:C=!0,children:P}=e,{clearErrors:M}=Yn(),{setDirty:A,setTouched:_,setFocused:O,validityData:T,setFilled:N,name:I,disabled:L,validation:j,validationMode:D}=Nt(),H=Ga({id:t}),V=L||f,U=I??d,[W,K]=Hl({controlled:n,default:k?o??_r:o,name:"Select",state:"value"}),[z,G]=Hl({controlled:i,default:s,name:"Select",state:"open"}),J=Vt.useRef([]),q=Vt.useRef([]),de=Vt.useRef(null),ie=Vt.useRef(null),ye=Vt.useRef(0),Ce=Vt.useRef(null),ce=Vt.useRef([]),he=Vt.useRef(!1),re=Vt.useRef(null),Se=Vt.useRef(null),ue=Vt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Y=Vt.useRef(!1),fe=Vt.useRef(W),{openMethod:Q,triggerProps:we}=VA(z),Z=ft(()=>new Pr({id:H,labelId:void 0,modal:h,multiple:k,disabled:V,readOnly:m,required:g,highlightItemOnHover:C,itemToStringLabel:v,itemToStringValue:R,isItemEqualToValue:S,value:W,open:z,mounted:z,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:nt,triggerProps:nt,itemRoot:{props:nt,multiple:k,disabled:V,readOnly:m,isItemEqualToValue:S},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:tt,setOpen:tt,handleScrollArrowVisibility:tt,onOpenChangeComplete:tt,listRef:J,popupRef:de,scrollHandlerRef:ie,scrollArrowsMountedCountRef:ye,valueRef:Ce,valuesRef:ce,labelsRef:q,typingRef:he,selectionRef:ue,firstItemTextRef:re,selectedItemTextRef:Se,alignItemWithTriggerActiveRef:Y,initialValueRef:fe},G9)).current,[me,Ae]=Vt.useState(!1),{mounted:ze,transitionStatus:$,forceUnmount:oe}=zh({open:z,ref:de,preventUnmountOnClose:me,setPreventUnmountOnClose:Ae,onUnmount(){Z.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),se=Z.useState("activeIndex"),te=Z.useState("selectedIndex"),ge=Z.useState("triggerElement"),Ke=Z.useState("positionerElement"),We=nx(Q),Qe=Q??We,jt=Vt.useMemo(()=>k?"":Wa(W,R),[k,W,R]),vn=Vt.useMemo(()=>k&&Array.isArray(W)?W.map(et=>Wa(et,R)):Wa(W,R),[k,W,R]),no=wt(ge),$o=ne(()=>vn);$a(no,H,W,$o,!V,d);let ct=k?Array.isArray(W)&&W.length>0:W!=null&&jt!=="";X(()=>{N(ct)},[ct,N]),X(function(){let At=C_(ce.current,W,S,k);At===null&&(Se.current=null),!z&&Z.set("selectedIndex",At)},[k,z,W,S,Z]),Ui(W,()=>{M(U),A(n6(W,T.initialValue,S)),j.change(W)});let oo=ne((et,At)=>{let pn=At,_n=TS(pn);a?.(et,pn),!At.isCanceled&&(et||Ae(_n()),G(et),!et&&(At.reason===be.focusOut||At.reason===be.outsidePress)&&(_(!0),O(!1),D==="onBlur"&&j.commit(W)))});Vt.useImperativeHandle(w,()=>({unmount:oe,close:()=>{Z.state.open&&oo(!1,ke(be.imperativeAction))}}),[oe,oo,Z]);let ro=ne((et,At)=>{r?.(et,At),!At.isCanceled&&K(et)}),Go=ne(et=>{let At=Bd(et.scrollHeight,et.clientHeight),pn=Hd(et.scrollTop,At),_n=pn>0,Ro=pn<At;Z.set("scrollUpArrowVisible",_n),Z.set("scrollDownArrowVisible",Ro)}),qt=FS({open:z,onOpenChange:oo,elements:{reference:ge,floating:Ke}}),ko=Gu(qt,{enabled:!V,event:"mousedown"}),io=Ql(qt),so=YS(qt,{enabled:!V,listRef:J,activeIndex:se,selectedIndex:te,disabledIndices:_r,onNavigate(et){et===null&&!z||Z.set("activeIndex",et)},focusItemOnHover:C}),wr=KS(qt,{enabled:!V&&(z||!m&&!k),listRef:q,activeIndex:se,selectedIndex:te,disabledIndices:et=>lx(J.current[et]),onMatch(et){z?Z.set("activeIndex",et):ro(ce.current[et],ke(be.none))},onTyping(et){he.current=et}}),Ye=Vt.useMemo(()=>St(wr.reference,so.reference,io.reference,ko.reference,we),[ko.reference,wr.reference,so.reference,io.reference,we]),Yt=Vt.useMemo(()=>St(wd,wr.floating,so.floating,io.floating),[wr.floating,so.floating,io.floating]),Sn=so.item??nt,on=Vt.useMemo(()=>({props:Sn,multiple:k,disabled:V,readOnly:m,isItemEqualToValue:S}),[Sn,k,V,m,S]);Z.useContextCallback("setValue",ro),Z.useContextCallback("setOpen",oo),Z.useContextCallback("handleScrollArrowVisibility",Go),Z.useContextCallback("onOpenChangeComplete",x),JA(()=>{Z.update({popupProps:Yt,triggerProps:Ye,itemRoot:on})}),Z.useSyncedValues({id:H,modal:h,multiple:k,disabled:V,readOnly:m,required:g,highlightItemOnHover:C,value:W,open:z,mounted:ze,transitionStatus:$,popupProps:Yt,triggerProps:Ye,itemRoot:on,items:y,itemToStringLabel:v,itemToStringValue:R,isItemEqualToValue:S,openMethod:Qe});let qo=Eo(b,j.inputRef),an=k?void 0:U,On=Vt.useMemo(()=>!k||!Array.isArray(W)||!U?null:W.map(et=>{let At=Wa(et,R);return(0,jd.jsx)("input",{type:"hidden",form:c,name:U,value:At,disabled:V},At)}),[k,W,c,U,R,V]);return(0,jd.jsxs)(Ik.Provider,{value:Z,children:[(0,jd.jsx)(Nk.Provider,{value:qt,children:P}),(0,jd.jsx)("input",{...j.getValidationProps(V,{onFocus(){Z.state.triggerElement?.focus({focusVisible:!0})},onChange(et){if(et.nativeEvent.defaultPrevented||V||m)return;let At=et.currentTarget.value,pn=ke(be.none,et.nativeEvent);function _n(){if(k)return;let Ro=At.toLowerCase(),ei=ce.current.findIndex(Ra=>Wa(Ra,R).toLowerCase()===Ro||E_(Ra,v).toLowerCase()===Ro);ei===-1&&(ei=ce.current.findIndex((Ra,Qc)=>{let Wg=q.current[Qc];return Wg!=null&&Wg.toLowerCase()===Ro}));let Ci=ce.current[ei];Ci!=null&&ro(Ci,pn)}Z.set("forceMount",!0),queueMicrotask(_n)}}),id:H&&an==null?`${H}-hidden-input`:void 0,form:c,name:an,autoComplete:p,value:jt,disabled:V,required:g&&!(k&&ct),readOnly:m,ref:qo,style:U?Rh:fd,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),On]})}var Vt,jd,K9=u(()=>{"use strict";"use client";Vt=l(B(),1);Ch();Dl();Un();QA();tk();ik();oh();Fe();pt();Da();_d();Ut();Qo();mo();fo();lf();cf();RS();q9();Ot();Lt();PS();Hs();Bb();af();Nd();w_();wx();Ir();Na();ad();jd=l(E(),1)});var X9,Z9,J9=u(()=>{"use strict";"use client";X9=l(B(),1);Xe();fo();er();Q_();L_();mo();Z9=X9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=s;delete a.id;let d=Nt(),c=Mt(),p=c.useState("triggerElement"),f=c.useState("id"),m=x6(f),g=ex({id:m,fallbackControlId:p?.id??f,setLabelId(h){let w=typeof h=="function"?h(c.state.labelId):h;c.set("labelId",w)}});return ve("div",t,{ref:n,state:d.state,props:[g,s],stateAttributesMapping:cn})})});var _4e,k4e,Q9,Mk=u(()=>{"use strict";Re();_4e=$e.popupOpen,k4e=$e.pressed,Q9="data-popup-side"});var zd,gie,hie,tL,nL=u(()=>{"use strict";"use client";zd=l(B(),1);gn();Wn();Da();mo();fo();Ub();Nr();Re();er();Xe();b6();Vs();Na();Eu();Ot();Lt();cf();L_();Mk();gie=400,hie={...W4,...cn,popupSide:e=>e?{[Q9]:e}:null,value:()=>null},tL=zd.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{setTouched:p,validationMode:f,validation:m,state:g,disabled:h}=Nt(),{labelId:w}=Kt(),b=Mt(),x=b.useState("readOnly"),y=b.useState("required"),k=b.useState("disabled"),v=h||k||s,R=b.useState("open"),S=b.useState("mounted"),C=b.useState("value"),P=b.useState("triggerProps"),M=b.useState("positionerElement"),A=b.useState("listElement"),_=b.useState("popupSide"),O=b.useState("id"),T=b.useState("labelId"),N=b.useState("hasSelectedValue"),I=S&&M?_:null,L=i??O,j=y6(w,T);Ga({id:i});let D=wt(M),H=zd.useRef(null),V=Ad(v,H),{getButtonProps:U,buttonRef:W}=Xo({disabled:v,native:a}),K=b.useStateSetter("triggerElement"),z=_t(),G=_t(),J=_t();zd.useEffect(()=>{if(R)return J.start(gie,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{J.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},G.clear()},[R,b,G,J]);let q=St(P,{id:L,role:"combobox","aria-expanded":R,"aria-haspopup":"listbox","aria-controls":R?A?.id??$l(M)?.id:void 0,"aria-labelledby":j,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:v?-1:0,onFocus(ye){V(!0),R&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,ke(be.none,ye.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(ye){_e(M,ye.relatedTarget)||(p(!0),V(!1),f==="onBlur"&&m.commit(C))},onMouseDown(ye){if(R)return;let Ce=Le(ye.currentTarget);function ce(he){if(!H.current)return;let re=he.target;_e(H.current,re)||_e(D.current,re)||h6(he,H.current)||b.context.setOpen(!1,ke(be.cancelOpen,he))}G.start(0,()=>{Ce.addEventListener("mouseup",ce,{once:!0})})}},c,U),de=m.getValidationProps(v,q);de.role="combobox";let ie={...g,open:R,disabled:v,value:C,readOnly:x,popupSide:I,placeholder:!N};return ve("button",t,{ref:[n,H,W,K],state:ie,stateAttributesMapping:hie,props:de})})});var oL,bie,rL,iL=u(()=>{"use strict";"use client";oL=l(B(),1);Xe();mo();Bb();bie={value:()=>null},rL=oL.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:a,...d}=t,c=Mt(),p=c.useState("value"),f=c.useState("items"),m=c.useState("itemToStringLabel"),g=c.useState("hasSelectedValue"),h=!g&&s!=null&&i==null,w=c.useState("hasNullItemLabel",h),b={value:p,placeholder:!g},x=null;return typeof i=="function"?x=i(p):i!=null?x=i:h&&!w?x=s:Array.isArray(p)?x=d6(p,f,m):x=T_(p,f,m),ve("span",t,{state:b,ref:[n,c.context.valueRef],props:[{children:x},d],stateAttributesMapping:bie})})});var sL,aL,lL=u(()=>{"use strict";"use client";sL=l(B(),1);Xe();mo();Re();aL=sL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,c={open:Mt().useState("open")};return ve("span",t,{state:c,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:pd})})});var cL,dL,pL,uL=u(()=>{"use strict";"use client";cL=l(B(),1);Qo();mo();dL=l(E(),1),pL=cL.forwardRef(function(t,n){let o=Mt(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,dL.jsx)(zu,{ref:n,...t}):null})});var fL,xie,mL,gL=u(()=>{"use strict";"use client";fL=l(B(),1);mo();Re();rn();Xe();xie={...oi,...Po},mL=fL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Mt(),d=a.useState("open"),c=a.useState("mounted"),p=a.useState("transitionStatus");return ve("div",t,{state:{open:d,transitionStatus:p},ref:n,props:[{role:"presentation",hidden:!c,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:xie})})});function Xa(){let e=Sx.useContext(Ak);if(!e)throw new Error(it(59));return e}var Sx,Ak,Ud=u(()=>{"use strict";"use client";un();Sx=l(B(),1),Ak=Sx.createContext(void 0)});function Wd(e,t){e&&Object.assign(e.style,t)}var _x,kx=u(()=>{"use strict";_x={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var Or,hf,yie,hL,bL=u(()=>{"use strict";"use client";Or=l(B(),1);Ob();Fe();pt();mo();D0();B_();Ud();x_();Xl();kx();Ot();Lt();af();H_();H6();hf=l(E(),1),yie={position:"fixed"},hL=Or.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:a,align:d,sideOffset:c,alignOffset:p,collisionBoundary:f="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:h,disableAnchorTracking:w,alignItemWithTrigger:b=!0,collisionAvoidance:x=wN,style:y,...k}=t,v=Mt(),R=vx(),S=v.useState("open"),C=v.useState("mounted"),P=v.useState("modal"),M=v.useState("value"),A=v.useState("openMethod"),_=v.useState("positionerElement"),O=v.useState("triggerElement"),T=v.useState("isItemEqualToValue"),N=v.useState("transitionStatus"),I=Or.useRef(null),L=Or.useRef(null),[j,D]=Or.useState(b),H=C&&j&&A!=="touch";!C&&j!==b&&D(b),Or.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>H),B6((H||P)&&S,A==="touch",_,O);let V=qb({anchor:o,floatingRootContext:R,positionMethod:s,mounted:C,side:a,sideOffset:c,align:d,alignOffset:p,arrowPadding:g,collisionBoundary:f,collisionPadding:m,sticky:h,disableAnchorTracking:w??H,collisionAvoidance:x,keepMounted:!0}),U=H?"none":V.side,W=H?yie:V.positionerStyles,K={open:S,side:U,align:V.align,anchorHidden:V.anchorHidden};X(()=>{v.set("popupSide",V.side)},[v,V.side]);let z=v.useStateSetter("positionerElement"),G=Kb(t,K,{styles:W,transitionStatus:N,props:k,refs:[n,z],hidden:!C,inert:!S}),J=Or.useRef(0),q=ne(ie=>{if(v.context.valuesRef.current.length===0)return;let ye=J.current;J.current=ie.size;let Ce=ke(be.none);if(ye!==0&&!v.state.multiple&&M!==null&&sf(v.context.valuesRef.current,M,T)===-1){let he=v.context.initialValueRef.current,Se=he!=null&&sf(v.context.valuesRef.current,he,T)!==-1?he:null;v.context.setValue(Se,Ce),Se===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(ye!==0&&v.state.multiple&&Array.isArray(M)){let ce=M.filter(he=>sf(v.context.valuesRef.current,he,T)!==-1);ce.length!==M.length&&(v.context.setValue(ce,Ce),ce.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(S&&H){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};Wd(_,ce),Wd(v.context.popupRef.current,ce)}}),de=Or.useMemo(()=>({...V,side:U,alignItemWithTriggerActive:H,setControlledAlignItemWithTrigger:D,scrollUpArrowRef:I,scrollDownArrowRef:L}),[V,U,H,D]);return(0,hf.jsx)(ih,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:q,children:(0,hf.jsxs)(Ak.Provider,{value:de,children:[C&&P&&(0,hf.jsx)(Lb,{inert:Id(!S),cutout:O}),G]})})})});var Ok,Lk=u(()=>{"use strict";Ok="--transform-origin"});function yL(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Rx(e){return Bd(e.scrollHeight,e.clientHeight)}function wL(e){return Zu.getScale(e)}function bf(e,t,n){return e/n[t]}function Cx(e,t){return Ms({x:bf(e.x,"x",t),y:bf(e.y,"y",t),width:bf(e.width,"x",t),height:bf(e.height,"y",t)})}function vie(e){let{style:t}=e,n={};for(let[o,r]of vL)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of vL){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var Lr,Ex,wie,SL,vL,_L=u(()=>{"use strict";"use client";Lr=l(B(),1);As();Li();Rr();pt();gn();Fe();Pi();xk();Qo();mo();Re();Ud();Pk();rn();Aa();Xe();kx();Ot();Lt();N8();ef();Yb();wx();y7();Md();Lk();Ex=l(E(),1),wie={...oi,...Po},SL=Lr.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...a}=t,d=Mt(),c=d.useState("multiple"),p=d.useState("readOnly"),f=d.useState("highlightItemOnHover"),m=vx(),{side:g,align:h,alignItemWithTriggerActive:w,isPositioned:b,setControlledAlignItemWithTrigger:x}=Xa(),y=I8(!0)!=null,k=Wi(),{nonce:v,disableStyleElements:R}=x7(),S=d.useState("id"),C=d.useState("open"),P=d.useState("openMethod"),M=d.useState("mounted"),A=d.useState("popupProps"),_=d.useState("transitionStatus"),O=d.useState("triggerElement"),T=d.useState("positionerElement"),N=d.useState("listElement"),I=Lr.useRef(!1),L=Lr.useRef(!1),j=Lr.useRef({}),D=lo(),H=ne(K=>{if(!T||!d.context.popupRef.current||!L.current)return;let z=T.style.top==="0px",G=T.style.bottom==="0px";if(I.current||!w||!z&&!G){d.context.handleScrollArrowVisibility(K);return}let J=wL(T),q=bf(T.getBoundingClientRect().height,"y",J),de=Le(T),ie=ot(T),ye=ie.getComputedStyle(T),Ce=parseFloat(ye.marginTop),ce=parseFloat(ye.marginBottom),he=yL(ie.getComputedStyle(d.context.popupRef.current)),re=Math.min(de.documentElement.clientHeight-Ce-ce,he),Se=K.scrollTop,ue=Rx(K),Y=null,fe=me=>{T.style.height=`${me}px`},Q=z?ue-Se:Se,we=Math.min(q+Q,re);if(Q<=nr){let me=sc(Q,0,re-q);me>0&&fe(q+me),K.scrollTop=z?ue:0,re-(q+me)<=nr&&(I.current=!0),d.context.handleScrollArrowVisibility(K);return}if(re-we>nr)Y=z?1/0:0;else if(G&&Se<ue){let me=q+Q-re;Y=Se-(Q-me)}let Z=Math.ceil(we);if(Z!==0&&fe(Z),Y!=null){let me=sc(Y,0,Rx(K));Math.abs(K.scrollTop-me)>nr&&(K.scrollTop=me)}Z>=re-nr&&(I.current=!0),d.context.handleScrollArrowVisibility(K)});Lr.useImperativeHandle(d.context.scrollHandlerRef,()=>H,[H]),To({open:C,ref:d.context.popupRef,onComplete(){C&&d.context.onOpenChangeComplete(!0)}});let V={open:C,transitionStatus:_,side:g,align:h};X(()=>{!T||!d.context.popupRef.current||Object.keys(j.current).length||(j.current={top:T.style.top||"0",left:T.style.left||"0",right:T.style.right,height:T.style.height,bottom:T.style.bottom,minHeight:T.style.minHeight,maxHeight:T.style.maxHeight,marginTop:T.style.marginTop,marginBottom:T.style.marginBottom})},[d,T]),X(()=>{C||w||(L.current=!1,I.current=!1,Wd(T,j.current))},[C,w,T]),X(()=>{let K=d.context.popupRef.current;if(!C||!O||!T||!K||w&&!b||d.state.transitionStatus==="ending")return;if(L.current=!0,K.style.removeProperty(Ok),!w){D.request(()=>d.context.handleScrollArrowVisibility(N||K));return}let z=vie(K);try{let G=d.context.selectedItemTextRef.current;G?.isConnected||(G=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let J=d.context.valueRef.current,q=ot(T),de=q.getComputedStyle(T),ie=q.getComputedStyle(K),ye=Le(O),Ce=wL(O),ce=Cx(O.getBoundingClientRect(),Ce),he=Cx(T.getBoundingClientRect(),Ce),re=ce.height,Se=N||K,ue=Se.scrollHeight,Y=parseFloat(ie.borderBottomWidth),fe=parseFloat(de.marginTop)||10,Q=parseFloat(de.marginBottom)||10,we=parseFloat(de.minHeight)||100,Z=yL(ie),me=5,Ae=5,ze=20,$=ye.documentElement.clientHeight-fe-Q,oe=ye.documentElement.clientWidth,se=$-ce.bottom+re,te,ge=k==="rtl"?ce.right-he.width:ce.left,Ke=0;if(G&&J){let qt=Cx(J.getBoundingClientRect(),Ce);te=Cx(G.getBoundingClientRect(),Ce),ge=he.left+(k==="rtl"?qt.right-te.right:qt.left-te.left);let ko=qt.top-ce.top+qt.height/2;Ke=te.top-he.top+te.height/2-ko}let We=se+Ke+Q+Y,Qe=Math.min($,We),jt=$-fe-Q,vn=We-Qe,no=oe-Ae;T.style.left=`${sc(ge,me,no-he.width)}px`,T.style.height=`${Qe}px`,T.style.maxHeight="none",T.style.marginTop=`${fe}px`,T.style.marginBottom=`${Q}px`,K.style.height="100%";let $o=Rx(Se),ct=vn>=$o-nr;ct&&(Qe=Math.min($,he.height)-(vn-$o));let oo=ce.top<ze||ce.bottom>$-ze||Math.ceil(Qe)+nr<Math.min(ue,we),ro=(q.visualViewport?.scale??1)!==1&&vt.engine.webkit;if(oo||ro){Wd(T,j.current),x(!1);return}let Go=Math.max(we,Qe);if(ct){let qt=Math.max(0,$-We);T.style.top=he.height>=jt?"0":`${qt}px`,T.style.height=`${Qe}px`,Se.scrollTop=Rx(Se)}else T.style.bottom="0",Se.scrollTop=vn;if(te){let qt=he.top,ko=he.height,io=te.top+te.height/2,so=sc(ko>0?(io-qt)/ko*100:50,0,100);K.style.setProperty(Ok,`50% ${so}%`)}(Go===$||Qe>=Z)&&(I.current=!0),d.context.handleScrollArrowVisibility(Se),f&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{z()}},[d,C,T,O,w,x,D,N,f,k,b]),Lr.useEffect(()=>{if(!w||!T||!C)return;let K=ot(T);function z(G){d.context.setOpen(!1,ke(be.windowResize,G))}return Ve(K,"resize",z)},[d,w,T,C]);let U={...N?{role:"presentation"}:{role:"listbox","aria-multiselectable":c||void 0,"aria-readonly":p||void 0,id:`${S}-list`},onKeyDown(K){y&&Pd.has(K.key)&&K.stopPropagation()},onScroll(K){N||H(K.currentTarget)},...w&&{style:N?{height:"100%"}:_x},className:!N&&w?gf.className:void 0},W=ve("div",t,{ref:[n,d.context.popupRef],state:V,stateAttributesMapping:wie,props:[A,U,Ld(_),a]});return(0,Ex.jsxs)(Lr.Fragment,{children:[!R&&gf.getElement(v),(0,Ex.jsx)(Wu,{context:m,modal:!1,disabled:!M,openInteractionType:P,returnFocus:s,restoreFocus:!0,children:W})]})});vL=[["transform","none"],["scale","1"],["translate","0 0"]]});var kL,RL,CL=u(()=>{"use strict";"use client";kL=l(B(),1);mo();Ud();Xe();Pk();kx();RL=kL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Mt(),d=a.useState("multiple"),c=a.useState("readOnly"),{alignItemWithTriggerActive:p}=Xa(),f=a.useState("hasScrollArrows"),m=a.useState("openMethod"),h={id:`${a.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":c||void 0,onScroll(b){a.context.scrollHandlerRef.current?.(b.currentTarget)},...p&&{style:_x},className:f&&m!=="touch"?gf.className:void 0},w=a.useStateSetter("listElement");return ve("div",t,{ref:[n,w],props:[h,s]})})});function Px(){let e=Tx.useContext(Dk);if(!e)throw new Error(it(57));return e}var Tx,Dk,Ix=u(()=>{"use strict";"use client";un();Tx=l(B(),1),Dk=Tx.createContext(void 0)});var ai,EL,TL,PL=u(()=>{"use strict";"use client";ai=l(B(),1);Fe();mo();l4();Xe();Ix();Eu();Ot();Lt();af();Cr();EL=l(E(),1),TL=ai.memo(ai.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:a,disabled:d=!1,nativeButton:c=!1,...p}=t,f=ai.useRef(null),m=a4({guess:!0,label:a,textRef:f}),g=Mt(),{props:h,multiple:w,disabled:b,readOnly:x,isItemEqualToValue:y}=g.useState("itemRoot"),k=b||d,v=g.useState("isActive",m.index),R=g.useState("open"),S=g.useState("isSelected",s),C=g.useState("isSelectedByFocus",m.index),P=m.index,M=ai.useRef(null);X(()=>{let V=g.context.valuesRef.current;return V[P]=s,()=>{delete V[P]}},[P,s,g]),X(()=>{let V=g.state.value,U=g.state.selectedIndex,W=U,K;w&&Array.isArray(V)?(W=o6(P,s,g.context.valuesRef.current,V,y,U),K=W===P,P===U&&!K&&(g.context.selectedItemTextRef.current=null)):(K=V!==void 0&&Bs(s,V,y),K&&(W=P)),g.set("selectedIndex",W),K&&f.current&&(g.context.selectedItemTextRef.current=f.current)},[P,w,y,g,s]);let A=ai.useRef("mouse"),_=ai.useRef(!1),{getButtonProps:O,buttonRef:T}=Xo({disabled:k,focusableWhenDisabled:!0,native:c,composite:!0}),N={disabled:k,selected:S,highlighted:v};function I(V){if(b||x)return;let U=g.state.value;if(w){let W=Array.isArray(U)?U:[],K=S?r6(W,s,y):[...W,s];g.context.setValue(K,ke(be.itemPress,V))}else g.context.setValue(s,ke(be.itemPress,V)),g.context.setOpen(!1,ke(be.itemPress,V))}function L(){g.context.selectionRef.current.dragY=0}let j={role:"option","aria-selected":S,tabIndex:R&&v?0:-1,onKeyDown(V){g.set("activeIndex",P),V.key===" "&&g.context.typingRef.current&&V.preventDefault()},onClick(V){let U=A.current!=="touch",W=V.nativeEvent.pointerType,K=U&&Di(V.nativeEvent)&&(W!==void 0||v),z=U&&!K&&!_.current;_.current=!1,!(k||z)&&I(V.nativeEvent)},onPointerEnter(V){A.current=V.pointerType},onPointerMove(V){if(V.pointerType==="mouse"&&V.buttons===1){let U=g.context.selectionRef.current;U.dragY+=V.movementY,U.dragY**2>=64&&(U.allowUnselectedMouseUp=!0)}},onPointerDown(V){A.current=V.pointerType,_.current=!0,L()},onMouseUp(){if(L(),k||A.current==="touch"||_.current)return;let V=!g.context.selectionRef.current.allowSelectedMouseUp&&S,U=!g.context.selectionRef.current.allowUnselectedMouseUp&&!S;V||U||(_.current=!0,M.current?.click(),_.current=!1)}},D=ve("div",t,{ref:[T,n,m.ref,M],state:N,props:[h,j,p,O]}),H=ai.useMemo(()=>({selected:S,index:P,textRef:f,selectedByFocus:C}),[S,P,f,C]);return(0,EL.jsx)(Dk.Provider,{value:H,children:D})}))});var IL,NL,ML,AL=u(()=>{"use strict";"use client";IL=l(B(),1);Ix();_8();NL=l(E(),1),ML=IL.forwardRef(function(t,n){let{selected:o}=Px();return t.keepMounted||o?(0,NL.jsx)(S8,{...t,selected:o,ref:n}):null})});var $d,OL,LL=u(()=>{"use strict";"use client";$d=l(B(),1);mo();Ix();Xe();OL=$d.memo($d.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=Px(),s=Mt(),{render:a,className:d,style:c,...p}=t,f=$d.useCallback(g=>{g&&(o===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,o,i]);return ve("div",t,{ref:[f,n,r],props:p})}))});var DL,VL,BL=u(()=>{"use strict";"use client";DL=l(B(),1);Ud();mo();Re();Xe();VL=DL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Mt(),{side:d,align:c,arrowRef:p,arrowStyles:f,arrowUncentered:m,alignItemWithTriggerActive:g}=Xa(),w={open:a.useState("open"),side:d,align:c,uncentered:m},b=ve("div",t,{state:w,ref:[p,n],props:[{style:f,"aria-hidden":!0},s],stateAttributesMapping:ud});return g?null:b})});function Sie(e,t,n,o,r,i){if(t){let p=0,f=n+r-nr;for(let h=0;h<e.length;h+=1){let w=e[h];if(w&&w.offsetTop>=f){p=h;break}}let m=Math.max(0,p-1),g=e[m];return m<p&&g?Hd(g.offsetTop-r,i):0}let s=e.length-1,a=n+o-r+nr;for(let p=0;p<e.length;p+=1){let f=e[p];if(f&&f.offsetTop+f.offsetHeight>a){s=Math.max(0,p-1);break}}let d=Math.min(e.length-1,s+1),c=e[d];return d>s&&c?Hd(c.offsetTop+c.offsetHeight-o+r,i):i}var HL,Nx,Vk=u(()=>{"use strict";"use client";HL=l(B(),1);Wn();Fe();mo();Ud();sd();Aa();Xe();rn();wx();Nx=HL.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:a,...d}=t,c=s==="up",p=Mt(),{side:f,scrollDownArrowRef:m,scrollUpArrowRef:g}=Xa(),h=c?"scrollUpArrowVisible":"scrollDownArrowVisible",w=p.useState(h),b=p.useState("openMethod"),x=w&&b!=="touch",y=_t(),k=c?g:m,{mounted:v,transitionStatus:R,setMounted:S}=Ii(x);X(()=>(p.context.scrollArrowsMountedCountRef.current+=1,p.set("hasScrollArrows",!0),()=>{p.context.scrollArrowsMountedCountRef.current=Math.max(0,p.context.scrollArrowsMountedCountRef.current-1),p.context.scrollArrowsMountedCountRef.current===0&&p.set("hasScrollArrows",!1)}),[p]),To({open:x,ref:k,onComplete(){x||S(!1)}});let M=ve("div",t,{ref:[n,k],state:{direction:s,visible:x,side:f,transitionStatus:R},props:[{"aria-hidden":!0,children:c?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(_){if(_.movementX===0&&_.movementY===0||y.isStarted())return;p.set("activeIndex",null);function O(){let T=p.state.listElement??p.context.popupRef.current;if(!T)return;p.set("activeIndex",null),p.context.handleScrollArrowVisibility(T);let N=Bd(T.scrollHeight,T.clientHeight),I=Hd(T.scrollTop,N),L=I===(c?0:N),j=p.context.listRef.current;if(I!==T.scrollTop&&(T.scrollTop=I),L){y.clear();return}if(j.length>0){let D=k.current?.offsetHeight||0;T.scrollTop=Sie(j,c,I,T.clientHeight,D,N)}y.start(40,O)}y.start(40,O)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:Po});return v||a?M:null})});var FL,jL,zL,UL=u(()=>{"use strict";"use client";FL=l(B(),1);Vk();jL=l(E(),1),zL=FL.forwardRef(function(t,n){return(0,jL.jsx)(Nx,{...t,ref:n,direction:"down"})})});var WL,$L,GL,qL=u(()=>{"use strict";"use client";WL=l(B(),1);Vk();$L=l(E(),1),GL=WL.forwardRef(function(t,n){return(0,$L.jsx)(Nx,{...t,ref:n,direction:"up"})})});function YL(){let e=Mx.useContext(Bk);if(e===void 0)throw new Error(it(56));return e}var Mx,Bk,Hk=u(()=>{"use strict";"use client";un();Mx=l(B(),1),Bk=Mx.createContext(void 0)});var Gd,KL,XL,ZL=u(()=>{"use strict";"use client";Gd=l(B(),1);Hk();Xe();KL=l(E(),1),XL=Gd.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[a,d]=Gd.useState(),c=Gd.useMemo(()=>({labelId:a,setLabelId:d}),[a,d]),p=ve("div",t,{ref:n,props:[{role:"group","aria-labelledby":a},s]});return(0,KL.jsx)(Bk.Provider,{value:c,children:p})})});var JL,QL,eD=u(()=>{"use strict";"use client";JL=l(B(),1);Fe();Io();Hk();Xe();QL=JL.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,{setLabelId:d}=YL(),c=Pt(s);return X(()=>(d(c),()=>{d(f=>f===c?void 0:f)}),[c,d]),ve("div",t,{ref:n,props:[{id:c,"aria-hidden":!0},a]})})});var tD,nD=u(()=>{"use strict";"use client";z6();tD=j6});var st={};zt(st,{Arrow:()=>VL,Backdrop:()=>mL,Group:()=>XL,GroupLabel:()=>QL,Icon:()=>aL,Item:()=>TL,ItemIndicator:()=>ML,ItemText:()=>OL,Label:()=>Z9,List:()=>RL,Popup:()=>SL,Portal:()=>pL,Positioner:()=>hL,Root:()=>Y9,ScrollDownArrow:()=>zL,ScrollUpArrow:()=>GL,Separator:()=>tD,Trigger:()=>tL,Value:()=>rL});var oD=u(()=>{"use strict";K9();J9();nL();iL();lL();uL();gL();bL();_L();CL();PL();AL();LL();BL();UL();qL();ZL();eD();nD()});var rD=u(()=>{"use strict"});var wAe,iD=u(()=>{"use strict";Re();wAe=$e.popupOpen});var SAe,_Ae,kAe,RAe,sD=u(()=>{"use strict";Re();SAe=F.open,_Ae=F.closed,kAe=F.startingStyle,RAe=F.endingStyle});var EAe,TAe,PAe,IAe,NAe,aD=u(()=>{"use strict";Re();EAe=F.open,TAe=F.closed,PAe=F.anchorHidden,IAe=F.side,NAe=F.align});var AAe,OAe,LAe,DAe,VAe,BAe,lD=u(()=>{"use strict";Re();AAe=F.open,OAe=F.closed,LAe=F.startingStyle,DAe=F.endingStyle,VAe=F.side,BAe=F.align});var cD=u(()=>{"use strict"});var FAe,jAe,dD=u(()=>{"use strict";rn();FAe=Ue.startingStyle,jAe=Ue.endingStyle});var UAe,WAe,$Ae,GAe,pD=u(()=>{"use strict";Re();UAe=F.open,WAe=F.closed,$Ae=F.side,GAe=F.align});var YAe,KAe,XAe,uD=u(()=>{"use strict";Re();YAe=F.startingStyle,KAe=F.endingStyle,XAe=F.side});var JAe,QAe,e6e,fD=u(()=>{"use strict";Re();JAe=F.startingStyle,QAe=F.endingStyle,e6e=F.side});var Xn=u(()=>{"use strict";oD();Mk();rD();iD();sD();Lk();aD();lD();cD();dD();pD();uD();fD();qa()});var mD=u(()=>{"use strict";qa()});var gD=u(()=>{"use strict"});var hD=u(()=>{"use strict"});var bD=u(()=>{"use strict"});var xD=u(()=>{"use strict"});var yD=u(()=>{"use strict"});var wD=u(()=>{"use strict"});var vD=u(()=>{"use strict"});var SD=u(()=>{"use strict";hD();bD();xD();yD();wD();gD();vD()});function _D(){let e=Ax.useContext(Fk);if(e===void 0)throw new Error(it(63));return e}var Ax,Fk,jk=u(()=>{"use strict";"use client";un();Ax=l(B(),1),Fk=Ax.createContext(void 0)});var kD,RD,zk=u(()=>{"use strict";kD="data-checked",RD="data-unchecked"});var Ox,Uk=u(()=>{"use strict";er();zk();Ox={...cn,checked(e){return e?{[kD]:""}:{[RD]:""}}}});var cc,xf,ED,TD=u(()=>{"use strict";"use client";cc=l(B(),1);oh();Dl();Fe();Ch();Ut();Xe();Io();Eu();jk();Uk();j0();fo();Ub();lf();Hs();Nr();a8();cf();Ot();Lt();Nd();xf=l(E(),1),ED=cc.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:a,id:d,inputRef:c,name:p,nativeButton:f=!1,onCheckedChange:m,readOnly:g=!1,required:h=!1,disabled:w=!1,render:b,uncheckedValue:x,value:y,style:k,...v}=t,{clearErrors:R}=Yn(),{state:S,setTouched:C,setDirty:P,validityData:M,setFilled:A,validationMode:_,disabled:O,name:T,validation:N}=Nt(),{labelId:I}=Kt(),L=O||w,j=T??p,D=cc.useRef(null),H=Eo(D,c,N.inputRef),V=cc.useRef(null),U=Ad(L,V),W=Pt(),K=Ga({id:d}),z=f?void 0:K,[G,J]=Hl({controlled:o,default:!!i,name:"Switch",state:"checked"});$a(V,W,G,void 0,!L,p),X(()=>{A(G)},[G,A]),Ui(G,()=>{R(j),P(G!==M.initialValue),N.change(G)});let{getButtonProps:q,buttonRef:de}=Xo({disabled:L,native:f}),ie=s8(s,I,D,!f,z,v["aria-label"]),ye={id:f?K:W,role:"switch","aria-checked":G,"aria-readonly":g||void 0,"aria-required":h||void 0,"aria-labelledby":ie,onFocus(){U(!0)},onBlur(){let re=D.current;!re||L||(C(!0),U(!1),_==="onBlur"&&N.commit(re.checked))},onClick(re){if(g||L)return;re.preventDefault();let Se=D.current;Se&&ld(Se,re)}},Ce={...N.getValidationProps(L),checked:G,disabled:L,form:a,id:z,name:j,required:h,style:j?Rh:fd,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:H,onChange(re){if(re.nativeEvent.defaultPrevented)return;if(g){re.preventDefault();return}let Se=re.currentTarget.checked,ue=ke(be.none,re.nativeEvent);m?.(Se,ue),!ue.isCanceled&&J(Se)},onClick(re){re.stopPropagation()},onFocus(){V.current?.focus()},...y!==void 0?{value:y}:nt},ce=cc.useMemo(()=>({...S,checked:G,disabled:L,readOnly:g,required:h}),[S,G,L,g,h]),he=ve("span",t,{state:ce,ref:[n,V,de],props:[ye,v,q,re=>N.getValidationProps(L,re)],stateAttributesMapping:Ox});return(0,xf.jsxs)(Fk.Provider,{value:ce,children:[he,!G&&j&&x!==void 0&&(0,xf.jsx)("input",{type:"hidden",form:a,name:j,value:x,disabled:L}),(0,xf.jsx)("input",{...Ce,suppressHydrationWarning:!0})]})})});var PD,ID,ND=u(()=>{"use strict";"use client";PD=l(B(),1);jk();Xe();Uk();ID=PD.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=_D();return ve("span",t,{state:a,ref:n,stateAttributesMapping:Ox,props:s})})});var yf={};zt(yf,{Root:()=>ED,Thumb:()=>ID});var MD=u(()=>{"use strict";TD();ND()});var AD=u(()=>{"use strict"});var Wk=u(()=>{"use strict";MD();zk();AD()});var OD=u(()=>{"use strict"});var LD=u(()=>{"use strict"});var B6e,H6e,DD=u(()=>{"use strict";rn();B6e=Ue.startingStyle,H6e=Ue.endingStyle});var VD=u(()=>{"use strict"});var BD=u(()=>{"use strict"});var HD=u(()=>{"use strict"});var FD=u(()=>{"use strict"});var jD=u(()=>{"use strict";VD();OD();BD();LD();HD();DD();FD()});var zD=u(()=>{"use strict"});var UD=u(()=>{"use strict"});var z6e,U6e,WD=u(()=>{"use strict";rn();z6e=Ue.startingStyle,U6e=Ue.endingStyle});var $D=u(()=>{"use strict"});var GD=u(()=>{"use strict"});var qD=u(()=>{"use strict"});var YD=u(()=>{"use strict"});var KD=u(()=>{"use strict"});var XD=u(()=>{"use strict"});var ZD=u(()=>{"use strict"});var JD=u(()=>{"use strict"});var $6e,G6e,q6e,QD=u(()=>{"use strict";Re();$6e=F.anchorHidden,G6e=F.side,q6e=F.align});var K6e,X6e,e3=u(()=>{"use strict";Re();K6e=F.side,X6e=F.align});var t3=u(()=>{"use strict";$D();zD();GD();UD();WD();qD();YD();KD();XD();ZD();JD();QD();e3()});var n3=u(()=>{"use strict"});var o3=u(()=>{"use strict";n3()});var r3=u(()=>{"use strict"});var i3=u(()=>{"use strict";r3()});var s3=u(()=>{"use strict"});var a3=u(()=>{"use strict"});var l3=u(()=>{"use strict"});var c3=u(()=>{"use strict"});var d3=u(()=>{"use strict"});var p3=u(()=>{"use strict"});var u3=u(()=>{"use strict"});var f3=u(()=>{"use strict";s3();a3();l3();c3();d3();p3();u3()});function Dr(e){let t=Lx.useContext($k);if(t===void 0&&!e)throw new Error(it(72));return t}var Lx,$k,Za=u(()=>{"use strict";"use client";un();Lx=l(B(),1),$k=Lx.createContext(void 0)});function h3(){let e=new Fi,t=new Td(Object.freeze(b3(void 0,e)),Object.freeze(x3(e)),g3);return Object.assign(t,{setOpen:tt,cancelPendingOpen:tt})}function b3(e,t,n,o=!1){return{...ob(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function x3(e){return{popupRef:m3.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var m3,g3,Dx,Gk=u(()=>{"use strict";m3=l(B(),1);_d();Ut();Ot();Lt();c_();Ir();g3={...rb,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Dx=class extends Pr{constructor(t,n,o){let r=new Fi;super(b3(t,r,n,o),x3(r),g3)}setOpen=(t,n)=>{jN(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ke(be.triggerPress,t))}}});function hse({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=Ql(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=_S(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=qd.useMemo(()=>St(i.reference,r.reference),[i.reference,r.reference]);return Yh(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??nt}),null}var qd,wf,y3,w3=u(()=>{"use strict";"use client";qd=l(B(),1);Sd();Ut();Fe();Za();Qo();Ot();Ir();Na();Gk();Lt();wf=l(E(),1),y3=Ku(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:d,onOpenChangeComplete:c,handle:p,triggerId:f,defaultTriggerId:m=null,children:g}=t,h=Uh((_,O)=>new Dx({open:o,openProp:r,activeTriggerId:m,triggerIdProp:f},_,O));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",f),h.useContextCallback("onOpenChange",d),h.useContextCallback("onOpenChangeComplete",c);let w=h.useState("open"),b=!n&&w,x=h.useState("activeTriggerId"),y=h.useState("mounted"),k=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),Gh(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:R}=qh(b,h),S=h.useState("isInstantPhase"),C=h.useState("instantType"),P=h.useState("lastOpenChangeReason"),M=qd.useRef(null);X(()=>{w&&n&&h.setOpen(!1,ke(be.disabled))},[w,n,h]),X(()=>{R==="ending"&&P===be.none||R!=="ending"&&S?(C!=="delay"&&(M.current=C),h.set("instantType","delay")):M.current!==null&&(h.set("instantType",M.current),M.current=null)},[R,S,P,C,h]),X(()=>{b&&x==null&&h.set("payload",void 0)},[h,x,b]),qd.useImperativeHandle(a,()=>({unmount:v,close:()=>h.setOpen(!1,ke(be.imperativeAction))}),[v,h]);let A=b||y||!n&&s!=="none";return(0,wf.jsxs)($k.Provider,{value:h,children:[p&&(0,wf.jsx)(Wh,{handle:p,store:h}),A&&(0,wf.jsx)(hse,{store:h,disabled:n,trackCursorAxis:s}),typeof g=="function"?g({payload:k}):g]})})});function v3(){return Vx.useContext(qk)}var Vx,qk,Yk=u(()=>{"use strict";"use client";Vx=l(B(),1),qk=Vx.createContext(void 0)});function _3(e){let t=mt(e);return je(t)?t:null}var Bx,S3,k3,R3=u(()=>{"use strict";"use client";un();Bx=l(B(),1);It();Sd();Wn();Da();Za();Re();Xe();Ir();Io();Yk();Qo();po();Cr();Ot();Lt();lb();Au();Sh();S3="data-base-ui-tooltip-trigger";k3=Zh(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:d,delay:c,closeOnClick:p=!0,closeDelay:f,id:m,...g}=t,h=Dr(!0),b=ib(s)??h;if(!b)throw new Error(it(82));let x=Pt(m),y=b.useState("isTriggerActive",x),k=b.useState("isOpenedByTrigger",x),v=b.useState("floatingRootContext"),R=Bx.useRef(null),S=f??0,{registerTrigger:C,isMountedByThisTrigger:P}=$h(x,R,b,{payload:a,closeOnClick:p,closeDelay:S}),M=v3(),{activeIdRef:A,delayRef:_,isInstantPhase:O,hasProvider:T}=dS(v,{open:k}),N=Cd(v);b.useSyncedValue("isInstantPhase",O);let I=b.useState("disabled"),L=d??I,j=wt(L),D=b.useState("trackCursorAxis"),H=b.useState("disableHoverablePopup"),V=Bx.useRef(!1),U=_t(),W=Bx.useRef(void 0);function K(){return T&&A.current!=null?0:c??M??600}function z(ce){let he=R.current;if(!he||!ce)return!1;let re=ni(ce,`[${S3}]`);return re!==null&&re!==he&&_e(he,re)}function G(ce){let he=z(ce);return V.current=he,he&&(N.openChangeTimeout.clear(),N.restTimeout.clear(),N.restTimeoutPending=!1,U.clear()),he}let J=GS(v,{enabled:!L,mouseOnly:!0,move:!1,handleClose:!H&&D!=="both"?XS():null,restMs:K,delay(){return f==null&&T?{close:ri(_.current,"close")}:{close:S}},triggerElementRef:R,isActiveTrigger:y,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!V.current}}),q=zS(v,{enabled:!L}).reference,de=ce=>{let he=V.current,re=_3(ce),Se=G(re),ue=R.current,Y=ue&&re&&_e(ue,re);if(Se&&b.select("open")&&b.select("lastOpenChangeReason")===be.triggerHover){b.setOpen(!1,ke(be.triggerHover,ce));return}if(he&&!Se&&Y&&!j.current&&!b.select("open")&&ue&&Zo(W.current)){let fe=()=>{!V.current&&!j.current&&!b.select("open")&&b.setOpen(!0,ke(be.triggerHover,ce,ue))},Q=K();Q===0?(U.clear(),fe()):U.start(Q,fe)}},ie=b.useState("appliedTriggerProps",P||D!=="none");return ve("button",t,{state:{open:k},ref:[n,C,R],props:[J,q,ie,{onMouseOver(ce){de(ce.nativeEvent)},onFocus(ce){z(_3(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){V.current=!1,U.clear(),W.current=void 0},onPointerEnter(ce){W.current=ce.pointerType},onPointerDown(ce){W.current=ce.pointerType,b.set("closeOnClick",p),p&&!b.select("open")&&b.cancelPendingOpen(ce.nativeEvent)},onClick(ce){p&&!b.select("open")&&b.cancelPendingOpen(ce.nativeEvent)},id:x,[Nu]:L?"":void 0,[S3]:L?void 0:""},g],stateAttributesMapping:pd})})});function C3(){let e=Hx.useContext(Kk);if(e===void 0)throw new Error(it(70));return e}var Hx,Kk,Xk=u(()=>{"use strict";"use client";un();Hx=l(B(),1),Kk=Hx.createContext(void 0)});var E3,Zk,T3,P3=u(()=>{"use strict";"use client";E3=l(B(),1);Za();Xk();c9();Zk=l(E(),1),T3=E3.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Dr().useState("mounted")||o?(0,Zk.jsx)(Kk.Provider,{value:o,children:(0,Zk.jsx)(l9,{ref:n,...r})}):null})});function Yd(){let e=Fx.useContext(Jk);if(e===void 0)throw new Error(it(71));return e}var Fx,Jk,vf=u(()=>{"use strict";"use client";un();Fx=l(B(),1),Jk=Fx.createContext(void 0)});var jx,I3,N3,M3=u(()=>{"use strict";"use client";jx=l(B(),1);Za();vf();B_();Xk();Xl();H_();I3=l(E(),1),N3=jx.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:d="center",sideOffset:c=0,alignOffset:p=0,collisionBoundary:f="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:h=!1,disableAnchorTracking:w=!1,collisionAvoidance:b=vN,style:x,...y}=t,k=Dr(),v=C3(),R=k.useState("open"),S=k.useState("mounted"),C=k.useState("trackCursorAxis"),P=k.useState("disableHoverablePopup"),M=k.useState("floatingRootContext"),A=k.useState("instantType"),_=k.useState("transitionStatus"),O=k.useState("adaptiveOrigin"),T=qb({anchor:i,positionMethod:s,floatingRootContext:M,mounted:S,side:a,sideOffset:c,align:d,alignOffset:p,collisionBoundary:f,collisionPadding:m,sticky:h,arrowPadding:g,disableAnchorTracking:w,keepMounted:v,collisionAvoidance:b,adaptiveOrigin:O}),N=jx.useMemo(()=>({open:R,side:T.side,align:T.align,anchorHidden:T.anchorHidden,instant:C!=="none"?"tracking-cursor":A}),[R,T.side,T.align,T.anchorHidden,C,A]),I=Kb(t,N,{styles:T.positionerStyles,transitionStatus:_,props:y,refs:[n,k.useStateSetter("positionerElement")],hidden:!S,inert:!R||C==="both"||P});return(0,I3.jsx)(Jk.Provider,{value:T,children:I})})});var A3,O3,L3=u(()=>{"use strict";"use client";A3=l(B(),1);Za();vf();Re();Aa();Xe();Yb();Qo();Ir();O3=A3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Dr(),{side:d,align:c}=Yd(),p=a.useState("open"),f=a.useState("instantType"),m=a.useState("transitionStatus"),g=a.useState("popupProps"),h=a.useState("floatingRootContext"),w=a.useState("disabled"),b=a.useState("closeDelay");To({open:p,ref:a.context.popupRef,onComplete(){p&&a.context.onOpenChangeComplete?.(!0)}}),$S(h,{enabled:!w,closeDelay:b});let x=a.useStateSetter("popupElement");return ve("div",t,{state:{open:p,side:d,align:c,instant:f,transitionStatus:m},ref:[n,a.context.popupRef,x],props:[wd,g,Ld(m),s],stateAttributesMapping:ud})})});var D3,V3,B3=u(()=>{"use strict";"use client";D3=l(B(),1);vf();Re();Xe();Za();V3=D3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Dr(),{arrowRef:d,side:c,align:p,arrowUncentered:f,arrowStyles:m}=Yd(),g=a.useState("open"),h=a.useState("instantType");return ve("div",t,{state:{open:g,side:c,align:p,uncentered:f,instant:h},ref:[n,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:oi})})});var H3,Qk,F3,j3=u(()=>{"use strict";"use client";H3=l(B(),1);Qo();Yk();Qk=l(E(),1),F3=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=H3.useMemo(()=>({open:n,close:o}),[n,o]);return(0,Qk.jsx)(qk.Provider,{value:n,children:(0,Qk.jsx)(cS,{delay:i,timeoutMs:r,children:t.children})})}});var z3,U3,W3=u(()=>{"use strict";"use client";z3=l(B(),1);Za();vf();Xe();X8();U3=z3.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Dr(),c=Yd(),p=d.useState("instantType"),{children:f,state:m}=K8({store:d,side:c.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:p};return ve("div",t,{state:g,ref:n,props:[a,{children:f}],stateAttributesMapping:Y8})})});function $3(){return new Sf}var Sf,G3=u(()=>{"use strict";Gk();jh();Sf=class extends yd{constructor(){super(h3(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Zt={};zt(Zt,{Arrow:()=>V3,Handle:()=>Sf,Popup:()=>O3,Portal:()=>T3,Positioner:()=>N3,Provider:()=>F3,Root:()=>y3,Trigger:()=>k3,Viewport:()=>U3,createHandle:()=>$3});var q3=u(()=>{"use strict";w3();R3();P3();M3();L3();B3();j3();W3();G3()});var Y3=u(()=>{"use strict"});var B7e,H7e,F7e,j7e,z7e,K3=u(()=>{"use strict";Re();B7e=F.open,H7e=F.closed,F7e=F.anchorHidden,j7e=F.side,z7e=F.align});var W7e,$7e,G7e,q7e,Y7e,K7e,X3=u(()=>{"use strict";Re();W7e=F.open,$7e=F.closed,G7e=F.startingStyle,q7e=F.endingStyle,Y7e=F.side,K7e=F.align});var Z7e,J7e,Q7e,eOe,Z3=u(()=>{"use strict";Re();Z7e=F.open,J7e=F.closed,Q7e=F.side,eOe=F.align});var J3=u(()=>{"use strict"});var Q3=u(()=>{"use strict"});var li=u(()=>{"use strict";q3();Sh();Y3();K3();X3();Z3();J3();Q3()});function Zn(e){return ve(e.defaultTagName??"div",e,e)}var eV=u(()=>{"use strict";Xe()});var tV=u(()=>{"use strict";eV()});var $i=u(()=>{"use strict";R4();XA();e8();ZI();q_();d8();g8();y8();T8();b7();w7();Ya();ax();A7();Ar();lO();cO();bx();m7();vO();Na();_O();LO();WO();YO();i9();y9();C9();M9();Tk();$9();Xn();mD();SD();Wk();jD();t3();o3();i3();f3();li();tV();});var or=bt((KOe,nV)=>{"use strict";nV.exports=window.wp.compose});function tR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kse(document)),e.__wpStyleRuntime}function _se(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${eR}]`))if(n.getAttribute(eR)===t)return!0;return!1}function oV(e,t,n){if(!e.head)return;let o=tR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_se(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(eR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function kse(e){let t=tR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)oV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Rse(e,t){let n=tR();n.styles.set(e,t);for(let o of n.documents.keys())oV(o,e,t)}var eR,nR,rV=u(()=>{"use strict";eR="data-wp-hash";typeof process>"u",Rse("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");nR={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var iV,oR,rR,sV=u(()=>{"use strict";Me();iV=l(Ne(),1);rV();oR=l(E(),1),rR=(0,iV.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,oR.jsx)("svg",{className:ee(nR.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,oR.jsx)("path",{className:nR.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var iR=u(()=>{"use strict";sV()});function aR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ese(document)),e.__wpStyleRuntime}function Cse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${sR}]`))if(n.getAttribute(sR)===t)return!0;return!1}function aV(e,t,n){if(!e.head)return;let o=aR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Cse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(sR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ese(e){let t=aR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)aV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Tse(e,t){let n=aR();n.styles.set(e,t);for(let o of n.documents.keys())aV(o,e,t)}var sR,Oo,zx=u(()=>{"use strict";sR="data-wp-hash";typeof process>"u",Tse("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Oo={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function cR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ise(document)),e.__wpStyleRuntime}function Pse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${lR}]`))if(n.getAttribute(lR)===t)return!0;return!1}function lV(e,t,n){if(!e.head)return;let o=cR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Pse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(lR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ise(e){let t=cR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)lV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Nse(e,t){let n=cR();n.styles.set(e,t);for(let o of n.documents.keys())lV(o,e,t)}var lR,Ja,_f=u(()=>{"use strict";lR="data-wp-hash";typeof process>"u",Nse("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");Ja={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as Mse}from"@wordpress/a11y";var Ux,cV,Wx,dV,pV=u(()=>{"use strict";q_();Me();Ux=l(Ne(),1),cV=l(Ie(),1);iR();zx();Ps();_f();Ni();Wx=l(E(),1),dV=(0,Ux.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:d=(0,cV.__)("Loading"),children:c,...p},f){let m=ee(fn.button,$n["box-sizing"],Ja["outset-ring--focus-except-active"],n!=="unstyled"&&Oo.button,Oo[`is-${t}`],Oo[`is-${n}`],Oo[`is-${o}`],a&&Oo["is-loading"],r);return(0,Ux.useEffect)(()=>{a&&d&&Mse(d)},[a,d]),(0,Wx.jsxs)(G_,{ref:f,className:m,focusableWhenDisabled:i,disabled:s??a,...p,children:[c,a&&n!=="unstyled"&&(0,Wx.jsx)(rR,{className:Oo.spinner})]})})});var ae=bt((f9e,uV)=>{"use strict";uV.exports=window.wp.primitives});var fV,mV,gV,ut,hV=u(()=>{"use strict";fV=l(Ne(),1),mV=l(ae(),1),gV=l(E(),1),ut=(0,fV.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,gV.jsx)(mV.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var Qa=u(()=>{"use strict";hV()});var bV,xV,kf,dR=u(()=>{"use strict";Me();bV=l(Ne(),1);Qa();zx();xV=l(E(),1),kf=(0,bV.forwardRef)(function({className:t,icon:n,...o},r){return(0,xV.jsx)(ut,{ref:r,icon:n,className:ee(Oo.icon,t),size:24,...o})})});var Jn,pR=u(()=>{"use strict";pV();dR();kf.displayName="Button.Icon";Jn=Object.assign(dV,{Icon:kf})});var $x,uR,fR,yV=u(()=>{"use strict";$x=l(ae(),1),uR=l(E(),1),fR=(0,uR.jsx)($x.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uR.jsx)($x.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var Gx,mR,gR,wV=u(()=>{"use strict";Gx=l(ae(),1),mR=l(E(),1),gR=(0,mR.jsx)(Gx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mR.jsx)(Gx.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var qx,hR,bR,vV=u(()=>{"use strict";qx=l(ae(),1),hR=l(E(),1),bR=(0,hR.jsx)(qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hR.jsx)(qx.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var Yx,xR,Rf,SV=u(()=>{"use strict";Yx=l(ae(),1),xR=l(E(),1),Rf=(0,xR.jsx)(Yx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xR.jsx)(Yx.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var Kx,yR,Gi,_V=u(()=>{"use strict";Kx=l(ae(),1),yR=l(E(),1),Gi=(0,yR.jsx)(Kx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yR.jsx)(Kx.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var Xx,wR,qi,kV=u(()=>{"use strict";Xx=l(ae(),1),wR=l(E(),1),qi=(0,wR.jsx)(Xx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wR.jsx)(Xx.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var Zx,vR,SR,RV=u(()=>{"use strict";Zx=l(ae(),1),vR=l(E(),1),SR=(0,vR.jsx)(Zx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vR.jsx)(Zx.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var Jx,_R,Vr,CV=u(()=>{"use strict";Jx=l(ae(),1),_R=l(E(),1),Vr=(0,_R.jsx)(Jx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_R.jsx)(Jx.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Qx,kR,RR,EV=u(()=>{"use strict";Qx=l(ae(),1),kR=l(E(),1),RR=(0,kR.jsx)(Qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kR.jsx)(Qx.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Cf,Ef,Tf,TV=u(()=>{"use strict";Cf=l(ae(),1),Ef=l(E(),1),Tf=(0,Ef.jsxs)(Cf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ef.jsx)(Cf.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Ef.jsx)(Cf.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var ey,CR,ER,PV=u(()=>{"use strict";ey=l(ae(),1),CR=l(E(),1),ER=(0,CR.jsx)(ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CR.jsx)(ey.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var ty,TR,el,IV=u(()=>{"use strict";ty=l(ae(),1),TR=l(E(),1),el=(0,TR.jsx)(ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TR.jsx)(ty.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var ny,PR,IR,NV=u(()=>{"use strict";ny=l(ae(),1),PR=l(E(),1),IR=(0,PR.jsx)(ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,PR.jsx)(ny.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var Pf,If,NR,MV=u(()=>{"use strict";Pf=l(ae(),1),If=l(E(),1),NR=(0,If.jsxs)(Pf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,If.jsx)(Pf.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,If.jsx)(Pf.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var dc,pc,oy,AV=u(()=>{"use strict";dc=l(ae(),1),pc=l(E(),1),oy=(0,pc.jsxs)(dc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pc.jsx)(dc.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,pc.jsx)(dc.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,pc.jsx)(dc.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,pc.jsx)(dc.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var ry,MR,AR,OV=u(()=>{"use strict";ry=l(ae(),1),MR=l(E(),1),AR=(0,MR.jsx)(ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MR.jsx)(ry.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var iy,OR,tl,LV=u(()=>{"use strict";iy=l(ae(),1),OR=l(E(),1),tl=(0,OR.jsx)(iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OR.jsx)(iy.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var sy,LR,Nf,DV=u(()=>{"use strict";sy=l(ae(),1),LR=l(E(),1),Nf=(0,LR.jsx)(sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LR.jsx)(sy.Path,{d:"M7 12L10 15L17 8"})})});var ay,DR,VR,VV=u(()=>{"use strict";ay=l(ae(),1),DR=l(E(),1),VR=(0,DR.jsx)(ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DR.jsx)(ay.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var ly,BR,rr,BV=u(()=>{"use strict";ly=l(ae(),1),BR=l(E(),1),rr=(0,BR.jsx)(ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BR.jsx)(ly.Path,{d:"M7 11L12 15L17 11"})})});var cy,HR,FR,HV=u(()=>{"use strict";cy=l(ae(),1),HR=l(E(),1),FR=(0,HR.jsx)(cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HR.jsx)(cy.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var dy,jR,uc,FV=u(()=>{"use strict";dy=l(ae(),1),jR=l(E(),1),uc=(0,jR.jsx)(dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jR.jsx)(dy.Path,{d:"M14 6.5L9 12L14 17.5"})})});var py,zR,UR,jV=u(()=>{"use strict";py=l(ae(),1),zR=l(E(),1),UR=(0,zR.jsx)(py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zR.jsx)(py.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var uy,WR,Mf,zV=u(()=>{"use strict";uy=l(ae(),1),WR=l(E(),1),Mf=(0,WR.jsx)(uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WR.jsx)(uy.Path,{d:"M10 6.5L15 12L10 17.5"})})});var fy,$R,js,UV=u(()=>{"use strict";fy=l(ae(),1),$R=l(E(),1),js=(0,$R.jsx)(fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$R.jsx)(fy.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var my,GR,qR,WV=u(()=>{"use strict";my=l(ae(),1),GR=l(E(),1),qR=(0,GR.jsx)(my.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GR.jsx)(my.Path,{d:"M5 19L19 5M19 19L5 5"})})});var gy,YR,KR,$V=u(()=>{"use strict";gy=l(ae(),1),YR=l(E(),1),KR=(0,YR.jsx)(gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YR.jsx)(gy.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var hy,XR,by,GV=u(()=>{"use strict";hy=l(ae(),1),XR=l(E(),1),by=(0,XR.jsx)(hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XR.jsx)(hy.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var Kd,Xd,ZR,qV=u(()=>{"use strict";Kd=l(ae(),1),Xd=l(E(),1),ZR=(0,Xd.jsxs)(Kd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Xd.jsx)(Kd.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,Xd.jsx)(Kd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,Xd.jsx)(Kd.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var xy,JR,zs,YV=u(()=>{"use strict";xy=l(ae(),1),JR=l(E(),1),zs=(0,JR.jsx)(xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JR.jsx)(xy.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var yy,QR,eC,KV=u(()=>{"use strict";yy=l(ae(),1),QR=l(E(),1),eC=(0,QR.jsx)(yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QR.jsx)(yy.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})})});var Af,Of,Us,XV=u(()=>{"use strict";Af=l(ae(),1),Of=l(E(),1),Us=(0,Of.jsxs)(Af.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Of.jsx)(Af.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Of.jsx)(Af.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var go,ho,tC,ZV=u(()=>{"use strict";go=l(ae(),1),ho=l(E(),1),tC=(0,ho.jsxs)(go.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ho.jsx)(go.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,ho.jsx)(go.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,ho.jsx)(go.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,ho.jsx)(go.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,ho.jsx)(go.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,ho.jsx)(go.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,ho.jsx)(go.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var wy,nC,oC,JV=u(()=>{"use strict";wy=l(ae(),1),nC=l(E(),1),oC=(0,nC.jsx)(wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,nC.jsx)(wy.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var vy,rC,Sy,QV=u(()=>{"use strict";vy=l(ae(),1),rC=l(E(),1),Sy=(0,rC.jsx)(vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rC.jsx)(vy.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var _y,iC,sC,eB=u(()=>{"use strict";_y=l(ae(),1),iC=l(E(),1),sC=(0,iC.jsx)(_y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,iC.jsx)(_y.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var ky,aC,Yi,tB=u(()=>{"use strict";ky=l(ae(),1),aC=l(E(),1),Yi=(0,aC.jsx)(ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,aC.jsx)(ky.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Lf,Df,Ry,nB=u(()=>{"use strict";Lf=l(ae(),1),Df=l(E(),1),Ry=(0,Df.jsxs)(Lf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Df.jsx)(Lf.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Df.jsx)(Lf.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Vf,Bf,lC,oB=u(()=>{"use strict";Vf=l(ae(),1),Bf=l(E(),1),lC=(0,Bf.jsxs)(Vf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Bf.jsx)(Vf.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,Bf.jsx)(Vf.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var Hf,Ff,cC,rB=u(()=>{"use strict";Hf=l(ae(),1),Ff=l(E(),1),cC=(0,Ff.jsxs)(Hf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ff.jsx)(Hf.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,Ff.jsx)(Hf.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var Cy,dC,pC,iB=u(()=>{"use strict";Cy=l(ae(),1),dC=l(E(),1),pC=(0,dC.jsx)(Cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,dC.jsx)(Cy.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Ey,uC,Ws,sB=u(()=>{"use strict";Ey=l(ae(),1),uC=l(E(),1),Ws=(0,uC.jsx)(Ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uC.jsx)(Ey.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Ty,fC,Zd,aB=u(()=>{"use strict";Ty=l(ae(),1),fC=l(E(),1),Zd=(0,fC.jsx)(Ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fC.jsx)(Ty.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var jf,zf,mC,lB=u(()=>{"use strict";jf=l(ae(),1),zf=l(E(),1),mC=(0,zf.jsxs)(jf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zf.jsx)(jf.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,zf.jsx)(jf.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Uf,Wf,$f,cB=u(()=>{"use strict";Uf=l(ae(),1),Wf=l(E(),1),$f=(0,Wf.jsxs)(Uf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Wf.jsx)(Uf.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Wf.jsx)(Uf.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Py,gC,Ki,dB=u(()=>{"use strict";Py=l(ae(),1),gC=l(E(),1),Ki=(0,gC.jsx)(Py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gC.jsx)(Py.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Iy,hC,$s,pB=u(()=>{"use strict";Iy=l(ae(),1),hC=l(E(),1),$s=(0,hC.jsx)(Iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hC.jsx)(Iy.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Ny,bC,xC,uB=u(()=>{"use strict";Ny=l(ae(),1),bC=l(E(),1),xC=(0,bC.jsx)(Ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bC.jsx)(Ny.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var My,yC,wC,fB=u(()=>{"use strict";My=l(ae(),1),yC=l(E(),1),wC=(0,yC.jsx)(My.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yC.jsx)(My.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Ay,vC,SC,mB=u(()=>{"use strict";Ay=l(ae(),1),vC=l(E(),1),SC=(0,vC.jsx)(Ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vC.jsx)(Ay.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Oy,_C,kC,gB=u(()=>{"use strict";Oy=l(ae(),1),_C=l(E(),1),kC=(0,_C.jsx)(Oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_C.jsx)(Oy.Path,{d:"M5 12H19"})})});var Ly,RC,Gf,hB=u(()=>{"use strict";Ly=l(ae(),1),RC=l(E(),1),Gf=(0,RC.jsx)(Ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RC.jsx)(Ly.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var Dy,CC,Vy,bB=u(()=>{"use strict";Dy=l(ae(),1),CC=l(E(),1),Vy=(0,CC.jsx)(Dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CC.jsx)(Dy.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var By,EC,TC,xB=u(()=>{"use strict";By=l(ae(),1),EC=l(E(),1),TC=(0,EC.jsx)(By.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,EC.jsx)(By.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var qf,Yf,Hy,yB=u(()=>{"use strict";qf=l(ae(),1),Yf=l(E(),1),Hy=(0,Yf.jsxs)(qf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Yf.jsx)(qf.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Yf.jsx)(qf.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Fy,PC,IC,wB=u(()=>{"use strict";Fy=l(ae(),1),PC=l(E(),1),IC=(0,PC.jsx)(Fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,PC.jsx)(Fy.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var jy,NC,MC,vB=u(()=>{"use strict";jy=l(ae(),1),NC=l(E(),1),MC=(0,NC.jsx)(jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NC.jsx)(jy.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var Gs,qs,AC,SB=u(()=>{"use strict";Gs=l(ae(),1),qs=l(E(),1),AC=(0,qs.jsxs)(Gs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qs.jsx)(Gs.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var zy,OC,Uy,_B=u(()=>{"use strict";zy=l(ae(),1),OC=l(E(),1),Uy=(0,OC.jsx)(zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OC.jsx)(zy.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Kf,Xf,Wy,kB=u(()=>{"use strict";Kf=l(ae(),1),Xf=l(E(),1),Wy=(0,Xf.jsxs)(Kf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Xf.jsx)(Kf.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Xf.jsx)(Kf.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var $y,LC,nl,RB=u(()=>{"use strict";$y=l(ae(),1),LC=l(E(),1),nl=(0,LC.jsx)($y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LC.jsx)($y.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Zf,Jf,Qf,CB=u(()=>{"use strict";Zf=l(ae(),1),Jf=l(E(),1),Qf=(0,Jf.jsxs)(Zf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Jf.jsx)(Zf.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,Jf.jsx)(Zf.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var em,tm,Gy,EB=u(()=>{"use strict";em=l(ae(),1),tm=l(E(),1),Gy=(0,tm.jsxs)(em.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tm.jsx)(em.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,tm.jsx)(em.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var nm,om,Jd,TB=u(()=>{"use strict";nm=l(ae(),1),om=l(E(),1),Jd=(0,om.jsxs)(nm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,om.jsx)(nm.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,om.jsx)(nm.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var qy,DC,ol,PB=u(()=>{"use strict";qy=l(ae(),1),DC=l(E(),1),ol=(0,DC.jsx)(qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DC.jsx)(qy.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Yy,VC,BC,IB=u(()=>{"use strict";Yy=l(ae(),1),VC=l(E(),1),BC=(0,VC.jsx)(Yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VC.jsx)(Yy.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Ky,HC,Qd,NB=u(()=>{"use strict";Ky=l(ae(),1),HC=l(E(),1),Qd=(0,HC.jsx)(Ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HC.jsx)(Ky.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Xy,FC,ep,MB=u(()=>{"use strict";Xy=l(ae(),1),FC=l(E(),1),ep=(0,FC.jsx)(Xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FC.jsx)(Xy.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var rm,im,jC,AB=u(()=>{"use strict";rm=l(ae(),1),im=l(E(),1),jC=(0,im.jsxs)(rm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,im.jsx)(rm.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,im.jsx)(rm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Zy,zC,fc,OB=u(()=>{"use strict";Zy=l(ae(),1),zC=l(E(),1),fc=(0,zC.jsx)(Zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zC.jsx)(Zy.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Jy,UC,Qy,LB=u(()=>{"use strict";Jy=l(ae(),1),UC=l(E(),1),Qy=(0,UC.jsx)(Jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UC.jsx)(Jy.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var ew,WC,tp,DB=u(()=>{"use strict";ew=l(ae(),1),WC=l(E(),1),tp=(0,WC.jsx)(ew.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WC.jsx)(ew.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var tw,$C,nw,VB=u(()=>{"use strict";tw=l(ae(),1),$C=l(E(),1),nw=(0,$C.jsx)(tw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$C.jsx)(tw.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var ow,GC,qC,BB=u(()=>{"use strict";ow=l(ae(),1),GC=l(E(),1),qC=(0,GC.jsx)(ow.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GC.jsx)(ow.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var rw,YC,mc,HB=u(()=>{"use strict";rw=l(ae(),1),YC=l(E(),1),mc=(0,YC.jsx)(rw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YC.jsx)(rw.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var np,sm,KC,FB=u(()=>{"use strict";np=l(ae(),1),sm=l(E(),1),KC=(0,sm.jsxs)(np.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sm.jsx)(np.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,sm.jsx)(np.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var iw,XC,ir,jB=u(()=>{"use strict";iw=l(ae(),1),XC=l(E(),1),ir=(0,XC.jsx)(iw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XC.jsx)(iw.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var sw,ZC,JC,zB=u(()=>{"use strict";sw=l(ae(),1),ZC=l(E(),1),JC=(0,ZC.jsx)(sw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZC.jsx)(sw.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var aw,QC,op,UB=u(()=>{"use strict";aw=l(ae(),1),QC=l(E(),1),op=(0,QC.jsx)(aw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QC.jsx)(aw.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var lw,e5,t5,WB=u(()=>{"use strict";lw=l(ae(),1),e5=l(E(),1),t5=(0,e5.jsx)(lw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e5.jsx)(lw.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var cw,n5,rp,$B=u(()=>{"use strict";cw=l(ae(),1),n5=l(E(),1),rp=(0,n5.jsx)(cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n5.jsx)(cw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var dw,o5,r5,GB=u(()=>{"use strict";dw=l(ae(),1),o5=l(E(),1),r5=(0,o5.jsx)(dw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o5.jsx)(dw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var pw,i5,gc,qB=u(()=>{"use strict";pw=l(ae(),1),i5=l(E(),1),gc=(0,i5.jsx)(pw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i5.jsx)(pw.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var am,lm,ip,YB=u(()=>{"use strict";am=l(ae(),1),lm=l(E(),1),ip=(0,lm.jsxs)(am.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,lm.jsx)(am.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,lm.jsx)(am.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var cm,dm,uw,KB=u(()=>{"use strict";cm=l(ae(),1),dm=l(E(),1),uw=(0,dm.jsxs)(cm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,dm.jsx)(cm.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,dm.jsx)(cm.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var fw,s5,pm,XB=u(()=>{"use strict";fw=l(ae(),1),s5=l(E(),1),pm=(0,s5.jsx)(fw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s5.jsx)(fw.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var um,fm,a5,ZB=u(()=>{"use strict";um=l(ae(),1),fm=l(E(),1),a5=(0,fm.jsxs)(um.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,fm.jsx)(um.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,fm.jsx)(um.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var mm,gm,mw,JB=u(()=>{"use strict";mm=l(ae(),1),gm=l(E(),1),mw=(0,gm.jsxs)(mm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gm.jsx)(mm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,gm.jsx)(mm.Path,{d:"M15 15L11.75 12.25V8"})]})});var gw,l5,rl,QB=u(()=>{"use strict";gw=l(ae(),1),l5=l(E(),1),rl=(0,l5.jsx)(gw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l5.jsx)(gw.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var hw,c5,hc,eH=u(()=>{"use strict";hw=l(ae(),1),c5=l(E(),1),hc=(0,c5.jsx)(hw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c5.jsx)(hw.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var hm,bm,d5,tH=u(()=>{"use strict";hm=l(ae(),1),bm=l(E(),1),d5=(0,bm.jsxs)(hm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,bm.jsx)(hm.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,bm.jsx)(hm.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var bw,p5,u5,nH=u(()=>{"use strict";bw=l(ae(),1),p5=l(E(),1),u5=(0,p5.jsx)(bw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p5.jsx)(bw.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var xw,f5,m5,oH=u(()=>{"use strict";xw=l(ae(),1),f5=l(E(),1),m5=(0,f5.jsx)(xw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f5.jsx)(xw.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var sp,ap,lp,rH=u(()=>{"use strict";sp=l(ae(),1),ap=l(E(),1),lp=(0,ap.jsxs)(sp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ap.jsx)(sp.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,ap.jsx)(sp.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,ap.jsx)(sp.Path,{d:"M5 19.25H12"})]})});var yw,g5,xm,iH=u(()=>{"use strict";yw=l(ae(),1),g5=l(E(),1),xm=(0,g5.jsx)(yw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,g5.jsx)(yw.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var sH=u(()=>{"use strict";yV();wV();vV();SV();_V();kV();RV();CV();EV();TV();PV();IV();NV();MV();AV();OV();LV();DV();VV();BV();HV();FV();jV();zV();UV();WV();$V();GV();qV();YV();KV();XV();ZV();JV();QV();eB();tB();nB();oB();rB();iB();sB();aB();lB();cB();dB();pB();uB();fB();mB();gB();hB();bB();xB();yB();wB();vB();SB();_B();kB();RB();CB();EB();TB();PB();IB();NB();MB();AB();OB();LB();DB();VB();BB();HB();FB();jB();zB();UB();WB();$B();GB();qB();YB();KB();XB();ZB();JB();QB();eH();tH();nH();oH();rH();iH()});var Ge=u(()=>{"use strict";sH()});function b5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ose(document)),e.__wpStyleRuntime}function Ase(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${h5}]`))if(n.getAttribute(h5)===t)return!0;return!1}function aH(e,t,n){if(!e.head)return;let o=b5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Ase(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(h5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ose(e){let t=b5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)aH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Lse(e,t){let n=b5();n.styles.set(e,t);for(let o of n.documents.keys())aH(o,e,t)}var h5,lH,cH=u(()=>{"use strict";h5="data-wp-hash";typeof process>"u",Lse("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");lH={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var dH,bc,pH=u(()=>{"use strict";$i();dH=l(Ne(),1);cH();bc=(0,dH.forwardRef)(function({render:t,...n},o){return Zn({render:t,ref:o,props:St({className:lH["visually-hidden"]},n,{"data-visually-hidden":""})})})});var ym=u(()=>{"use strict";pH()});function uH({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,wm.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var wm,vw,ww,fH,mH,gH=u(()=>{"use strict";wm=l(Ne(),1),vw=l(Ie(),1);ym();ww=l(E(),1);fH=(0,wm.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,ww.jsx)(bc,{id:t,"aria-hidden":"true",render:(0,ww.jsx)("span",{ref:o}),children:(0,vw.sprintf)((0,vw.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),mH=(0,wm.forwardRef)(function({className:t,shortcut:n},o){return(0,ww.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function hH(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=sr.Children.toArray(e),s=(0,sr.isValidElement)(r)&&r.type===t,a=i.filter(d=>(0,sr.isValidElement)(d)&&d.type===n);if(Dse&&(!s||a.length!==i.length))throw new Error(o);return{descriptionIds:a.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function x5(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,sr.useId)(),s=(0,sr.useId)(),{descriptionIds:a,hasLabel:d,labelId:c}=hH(e,t),p=d?c??i:void 0,f=a.map((x,y)=>x??`${s}-${y}`),m=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...f])).join(" "),g=0,{Label:h,Description:w,descriptionValidationToken:b}=t;return{contentChildren:sr.Children.map(e,x=>{if(!(0,sr.isValidElement)(x))return x;if(x.type===h)return x.props.id===p?x:(0,sr.cloneElement)(x,{id:p});if(x.type!==w)return x;let y=f[g++];return!b&&x.props.id===y?x:(0,sr.cloneElement)(x,{id:y,...b&&{validationToken:b}})}),resolvedLabelId:p,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:p)}}}var sr,Dse,bH=u(()=>{"use strict";sr=l(Ne(),1),Dse=!1});var xH=u(()=>{"use strict";bH()});function w5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Bse(document)),e.__wpStyleRuntime}function Vse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${y5}]`))if(n.getAttribute(y5)===t)return!0;return!1}function yH(e,t,n){if(!e.head)return;let o=w5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Vse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(y5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Bse(e){let t=w5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)yH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Hse(e,t){let n=w5();n.styles.set(e,t);for(let o of n.documents.keys())yH(o,e,t)}var y5,v5,wH=u(()=>{"use strict";y5="data-wp-hash";typeof process>"u",Hse("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');v5={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var vH,Ys,SH=u(()=>{"use strict";$i();Me();vH=l(Ne(),1);wH();Ni();Ys=(0,vH.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return Zn({render:n,defaultTagName:"span",ref:i,props:St(r,{className:ee(v5.text,fn.heading,fn.p,v5[t],o)})})})});var cp=u(()=>{"use strict";SH()});function dp(e,t,n){return(0,_H.cloneElement)(e??t,{children:n})}var _H,S5=u(()=>{"use strict";_H=l(Ne(),1)});function k5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jse(document)),e.__wpStyleRuntime}function Fse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${_5}]`))if(n.getAttribute(_5)===t)return!0;return!1}function kH(e,t,n){if(!e.head)return;let o=k5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Fse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function jse(e){let t=k5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)kH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function zse(e,t){let n=k5();n.styles.set(e,t);for(let o of n.documents.keys())kH(o,e,t)}var _5,kt,Xi=u(()=>{"use strict";_5="data-wp-hash";typeof process>"u",zse("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');kt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function RH(e="anchor"){switch(e){case"available":return kt["is-width-available"];case"content":return kt["is-width-content"];case"lg":return kt["is-width-lg"];case"md":return kt["is-width-md"];case"sm":return kt["is-width-sm"];case"anchor":return kt["is-width-anchor"];default:return!1}}var CH=u(()=>{"use strict";Xi()});function C5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Wse(document)),e.__wpStyleRuntime}function Use(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${R5}]`))if(n.getAttribute(R5)===t)return!0;return!1}function EH(e,t,n){if(!e.head)return;let o=C5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Use(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(R5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Wse(e){let t=C5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)EH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function $se(e,t){let n=C5();n.styles.set(e,t);for(let o of n.documents.keys())EH(o,e,t)}var R5,E5,TH=u(()=>{"use strict";R5="data-wp-hash";typeof process>"u",$se("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");E5={slot:"_9e7887c25dedb459__slot"}});function Gse(){return typeof document>"u"?null:document}function qse(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function T5(e){return e.setAttribute("aria-hidden","false"),e}function Yse(e){let t=e.createElement("div");return t.setAttribute(PH,""),E5.slot&&t.classList.add(E5.slot),e.body.appendChild(t),t}function Sw(){if(typeof window>"u"||!qse()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=Gse();if(!e||!e.body)return;if(Zi&&Zi.ownerDocument===e&&Zi.isConnected)return T5(Zi);let t=e.querySelector(`[${PH}]`);return t instanceof HTMLDivElement?(Zi=T5(t),Zi):(Zi?.isConnected&&Zi.remove(),Zi=T5(Yse(e)),Zi)}var PH,Zi,P5=u(()=>{"use strict";TH();PH="data-wp-compat-overlay-slot";Zi=null});var IH,NH=u(()=>{"use strict";IH={align:"start",sideOffset:8,collisionPadding:12}});function _w({children:e}){return(0,AH.jsx)(sx,{direction:(0,MH.isRTL)()?"rtl":"ltr",children:e})}var MH,AH,I5=u(()=>{"use strict";ax();MH=l(Ie(),1),AH=l(E(),1)});function OH({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,pp.useRef)(null),i=e??r,[s,a]=(0,pp.useState)(t??!1),d=o??s;return(0,pp.useEffect)(()=>{if(!d)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[d,i]),{actionsRef:i,onOpenChange(c,p){n?.(c,p),p.isCanceled||a(c)}}}var pp,LH=u(()=>{"use strict";pp=l(Ne(),1)});var DH,VH,BH,HH=u(()=>{"use strict";li();DH=l(Ne(),1);P5();VH=l(E(),1),BH=(0,DH.forwardRef)(function({container:t,...n},o){return(0,VH.jsx)(Zt.Portal,{container:t===void 0?Sw():t,...n,ref:o})})});function M5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Xse(document)),e.__wpStyleRuntime}function Kse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${N5}]`))if(n.getAttribute(N5)===t)return!0;return!1}function FH(e,t,n){if(!e.head)return;let o=M5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Kse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Xse(e){let t=M5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)FH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Zse(e,t){let n=M5();n.styles.set(e,t);for(let o of n.documents.keys())FH(o,e,t)}var N5,kw,A5=u(()=>{"use strict";N5="data-wp-hash";typeof process>"u",Zse("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');kw={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var jH,zH,UH,WH=u(()=>{"use strict";Me();li();jH=l(Ne(),1);Ps();A5();zH=l(E(),1),UH=(0,jH.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,zH.jsx)(Zt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:ee($n["box-sizing"],kw.positioner,n)})})});var $H,Rw,O5,GH=u(()=>{"use strict";Me();li();$H=l(Ne(),1);HH();WH();S5();A5();Rw=l(E(),1),O5=(0,$H.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,Rw.jsx)(Zt.Popup,{ref:s,className:ee(kw.popup,r),...i,children:o}),d=dp(n,(0,Rw.jsx)(UH,{}),a);return dp(t,(0,Rw.jsx)(BH,{}),d)})});var qH,YH,L5,KH=u(()=>{"use strict";li();qH=l(Ne(),1),YH=l(E(),1),L5=(0,qH.forwardRef)(function(t,n){return(0,YH.jsx)(Zt.Trigger,{ref:n,...t})})});function V5(e){return(0,D5.jsx)(_w,{children:(0,D5.jsx)(Zt.Root,{...e})})}var D5,XH=u(()=>{"use strict";li();I5();D5=l(E(),1)});var ZH=u(()=>{"use strict";GH();KH();XH()});function H5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eae(document)),e.__wpStyleRuntime}function Qse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${B5}]`))if(n.getAttribute(B5)===t)return!0;return!1}function JH(e,t,n){if(!e.head)return;let o=H5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Qse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function eae(e){let t=H5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)JH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function tae(e,t){let n=H5();n.styles.set(e,t);for(let o of n.documents.keys())JH(o,e,t)}var B5,xc,QH=u(()=>{"use strict";B5="data-wp-hash";typeof process>"u",tae("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');xc={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var eF,tF,yc,vm,nF=u(()=>{"use strict";$i();Me();eF=l(Ne(),1),tF=l(Ie(),1);Ps();_f();QH();Ni();yc=l(E(),1),vm=(0,eF.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...d},c){let p=r||/^_blank$/i.test(i??"");return Zn({render:s,defaultTagName:"a",ref:c,props:St(d,{className:ee(fn.a,$n["box-sizing"],Ja["outset-ring--focus-except-active"],n!=="unstyled"&&xc.link,n!=="unstyled"&&p&&xc["link-with-icon"],n!=="unstyled"&&xc[`is-${o}`],n==="unstyled"&&xc["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,yc.jsxs)(yc.Fragment,{children:[p&&n!=="unstyled"?(0,yc.jsx)("span",{className:xc["link-contents"],children:t}):t,p&&(0,yc.jsx)("span",{className:xc["link-icon"],role:"img","aria-label":(0,tF.__)("(opens in a new tab)")})]})})})})});var F5=u(()=>{"use strict";nF()});function z5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&oae(document)),e.__wpStyleRuntime}function nae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${j5}]`))if(n.getAttribute(j5)===t)return!0;return!1}function oF(e,t,n){if(!e.head)return;let o=z5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(nae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(j5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function oae(e){let t=z5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)oF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function rae(e,t){let n=z5();n.styles.set(e,t);for(let o of n.documents.keys())oF(o,e,t)}var j5,rF,iF=u(()=>{"use strict";j5="data-wp-hash";typeof process>"u",rae("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");rF={stack:"_8e8e79c1a2eec43b__stack"}});var sF,iae,Br,aF=u(()=>{"use strict";$i();sF=l(Ne(),1);iF();iae={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Br=(0,sF.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},d){let c={gap:n&&iae[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return Zn({render:s,ref:d,props:St(a,{style:c,className:rF.stack})})})});var Cw=u(()=>{"use strict";aF()});function W5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&aae(document)),e.__wpStyleRuntime}function sae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${U5}]`))if(n.getAttribute(U5)===t)return!0;return!1}function lF(e,t,n){if(!e.head)return;let o=W5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(sae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(U5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function aae(e){let t=W5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)lF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function lae(e,t){let n=W5();n.styles.set(e,t);for(let o of n.documents.keys())lF(o,e,t)}var U5,$5,cF=u(()=>{"use strict";U5="data-wp-hash";typeof process>"u",lae("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");$5={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var dF,Hr,at,pF=u(()=>{"use strict";Me();dF=l(Ne(),1);pR();Qa();ZH();gH();cF();Hr=l(E(),1),at=(0,dF.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:d,positioner:c,"aria-describedby":p,"aria-keyshortcuts":f,...m},g){let h=ee($5["icon-button"],n),{descriptionId:w,targetProps:b}=uH({"aria-describedby":p,"aria-keyshortcuts":f,shortcut:d});return(0,Hr.jsxs)(V5,{children:[(0,Hr.jsxs)(L5,{ref:g,...b,disabled:r&&!i,render:(0,Hr.jsx)(Jn,{...m,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,Hr.jsx)(ut,{icon:s,size:24,className:$5.icon}),d&&w&&(0,Hr.jsx)(fH,{descriptionId:w,shortcut:d})]}),(0,Hr.jsxs)(O5,{positioner:c,children:[t,d&&(0,Hr.jsxs)(Hr.Fragment,{children:[" ",(0,Hr.jsx)(mH,{shortcut:d})]})]})]})})});var G5=u(()=>{"use strict";pF()});function Y5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dae(document)),e.__wpStyleRuntime}function cae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${q5}]`))if(n.getAttribute(q5)===t)return!0;return!1}function uF(e,t,n){if(!e.head)return;let o=Y5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(cae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(q5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function dae(e){let t=Y5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)uF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function pae(e,t){let n=Y5();n.styles.set(e,t);for(let o of n.documents.keys())uF(o,e,t)}var q5,fF,mF=u(()=>{"use strict";q5="data-wp-hash";typeof process>"u",pae("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");fF={"button-link":"_536f317cc24e88ad__button-link"}});var gF,hF,bF,xF=u(()=>{"use strict";Me();gF=l(Ne(),1);F5();zx();mF();hF=l(E(),1),bF=(0,gF.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,hF.jsx)(vm,{ref:a,variant:"unstyled",className:ee(fF["button-link"],n!=="unstyled"&&Oo.button,Oo[`is-${t}`],Oo[`is-${n}`],Oo[`is-${o}`],r),...s,children:i})})});var yF,wF,K5,vF=u(()=>{"use strict";yF=l(Ne(),1);dR();wF=l(E(),1),K5=(0,yF.forwardRef)(function(t,n){return(0,wF.jsx)(kf,{ref:n,...t})})});var DBe,SF=u(()=>{"use strict";xF();vF();K5.displayName="ButtonLink.Icon";DBe=Object.assign(bF,{Icon:K5})});function Z5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fae(document)),e.__wpStyleRuntime}function uae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${X5}]`))if(n.getAttribute(X5)===t)return!0;return!1}function _F(e,t,n){if(!e.head)return;let o=Z5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(uae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(X5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function fae(e){let t=Z5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)_F(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function mae(e,t){let n=Z5();n.styles.set(e,t);for(let o of n.documents.keys())_F(o,e,t)}var X5,up,kF=u(()=>{"use strict";X5="data-wp-hash";typeof process>"u",mae("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');up={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var RF,wc,J5,CF=u(()=>{"use strict";Me();RF=l(Ne(),1);Ge();kF();cp();Qa();Ni();wc=l(E(),1),J5=(0,RF.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},a){let d=(0,wc.jsxs)(Ys,{ref:a,className:ee(up.badge,up[`is-${t}-intent`],n),...s,render:r?(0,wc.jsx)(r.popover.Trigger,{className:ee(up["infotip-trigger"],fn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,wc.jsx)("span",{className:up.label,children:o}),r&&(0,wc.jsx)(ut,{icon:$f,size:16,"aria-hidden":"true",className:up["infotip-icon"]})]});return r?(0,wc.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var EF=u(()=>{"use strict";CF()});var TF=u(()=>{"use strict"});function eE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hae(document)),e.__wpStyleRuntime}function gae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Q5}]`))if(n.getAttribute(Q5)===t)return!0;return!1}function PF(e,t,n){if(!e.head)return;let o=eE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(gae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Q5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function hae(e){let t=eE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)PF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function bae(e,t){let n=eE();n.styles.set(e,t);for(let o of n.documents.keys())PF(o,e,t)}var Q5,tE,IF=u(()=>{"use strict";Q5="data-wp-hash";typeof process>"u",bae("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");tE={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function oE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yae(document)),e.__wpStyleRuntime}function xae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${nE}]`))if(n.getAttribute(nE)===t)return!0;return!1}function NF(e,t,n){if(!e.head)return;let o=oE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(xae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(nE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function yae(e){let t=oE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)NF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function wae(e,t){let n=oE();n.styles.set(e,t);for(let o of n.documents.keys())NF(o,e,t)}var nE,Ji,rE=u(()=>{"use strict";nE="data-wp-hash";typeof process>"u",wae("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');Ji={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Sm,_m,MF,AF=u(()=>{"use strict";Me();Sm=l(Ne(),1);Ni();Ps();rE();_m=l(E(),1),MF=(0,Sm.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,_m.jsxs)("div",{ref:c,className:ee(fn.div,$n["box-sizing"],Ji["input-layout"],Ji[`is-size-${r}`],o&&Ji["is-disabled"],i&&Ji["is-borderless"],t),...d,children:[Sm.Children.count(s)>0&&(0,_m.jsx)("div",{className:Ji["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,Sm.Children.count(a)>0&&(0,_m.jsx)("div",{className:Ji["slot-wrapper"],"data-slot-type":"suffix",children:a})]})})});var OF,LF,iE,DF=u(()=>{"use strict";Me();OF=l(Ne(),1);rE();LF=l(E(),1),iE=(0,OF.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,LF.jsx)("div",{ref:r,className:ee(Ji["input-layout-slot"],Ji[`is-padding-${t}`],n),...o})});iE.displayName="InputLayout.Slot"});var ci,fp=u(()=>{"use strict";AF();DF();ci=Object.assign(MF,{Slot:iE})});function VF(e){return e==null?"":String(e)}function BF(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,a=s&&n===void 0,d=(0,mp.useRef)(null),[c,p]=(0,mp.useState)(()=>VF(o));(0,mp.useEffect)(()=>{let g=d.current;if(!a||!g)return;p(g.value);let h=b=>{b.target===g.form&&setTimeout(()=>p(g.value))},{ownerDocument:w}=g;return w.addEventListener("reset",h),()=>w.removeEventListener("reset",h)},[a]);let f=(g,h)=>{a&&p(g),i?.(g,h)},m=a?c:VF(n);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:f}}var mp,HF=u(()=>{"use strict";mp=l(Ne(),1)});var FF,jF,sE,il,zF=u(()=>{"use strict";bx();Me();FF=l(or(),1),jF=l(Ne(),1);Ni();_f();IF();fp();HF();sE=l(E(),1),il=(0,jF.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:a,...d},c){let{ref:p,...f}=BF({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:a}),m=(0,FF.useMergeRefs)([c,p]);return(0,sE.jsx)(ci,{className:ee(tE.layout,Ja["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:d.disabled,prefix:o,suffix:r,children:(0,sE.jsx)(mf,{ref:m,className:ee(fn.input,tE.input),...f,...d})})})});var Ew=u(()=>{"use strict";zF()});function lE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Sae(document)),e.__wpStyleRuntime}function vae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${aE}]`))if(n.getAttribute(aE)===t)return!0;return!1}function UF(e,t,n){if(!e.head)return;let o=lE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(vae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(aE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Sae(e){let t=lE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)UF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function _ae(e,t){let n=lE();n.styles.set(e,t);for(let o of n.documents.keys())UF(o,e,t)}var aE,WF,$F=u(()=>{"use strict";aE="data-wp-hash";typeof process>"u",_ae("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");WF={"search-icon":"c77daded24059704__search-icon"}});function dE(){return(0,cE.jsx)(ci.Slot,{padding:"minimal",children:(0,cE.jsx)(ut,{icon:mc,className:WF["search-icon"]})})}var cE,GF=u(()=>{"use strict";Ge();Qa();fp();$F();cE=l(E(),1)});var qF=u(()=>{"use strict";GF()});function uE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Rae(document)),e.__wpStyleRuntime}function kae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${pE}]`))if(n.getAttribute(pE)===t)return!0;return!1}function YF(e,t,n){if(!e.head)return;let o=uE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(kae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(pE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Rae(e){let t=uE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)YF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Cae(e,t){let n=uE();n.styles.set(e,t);for(let o of n.documents.keys())YF(o,e,t)}var pE,vc,KF=u(()=>{"use strict";pE="data-wp-hash";typeof process>"u",Cae("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");vc={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var XF,fE,Eae,ZF,JF=u(()=>{"use strict";Me();Ar();XF=l(Ne(),1);Ps();Cw();fE=l(E(),1),Eae=e=>(0,fE.jsx)(Br,{...e,direction:"column",gap:"sm"}),ZF=(0,XF.forwardRef)(function({className:t,render:n=Eae,...o},r){return(0,fE.jsx)(Xt.Root,{ref:r,className:ee($n["box-sizing"],t),render:n,...o})})});var QF,ej,tj,nj=u(()=>{"use strict";Ar();QF=l(Ne(),1),ej=l(E(),1),tj=(0,QF.forwardRef)(function(t,n){return(0,ej.jsx)(Xt.Item,{ref:n,...t})})});function gE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Pae(document)),e.__wpStyleRuntime}function Tae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${mE}]`))if(n.getAttribute(mE)===t)return!0;return!1}function oj(e,t,n){if(!e.head)return;let o=gE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Tae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(mE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Pae(e){let t=gE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)oj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Iae(e,t){let n=gE();n.styles.set(e,t);for(let o of n.documents.keys())oj(o,e,t)}var mE,Qi,km=u(()=>{"use strict";mE="data-wp-hash";typeof process>"u",Iae("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');Qi={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var rj,hE,ij,sj=u(()=>{"use strict";Me();Ar();rj=l(Ne(),1);km();ym();hE=l(E(),1),ij=(0,rj.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,hE.jsx)(Xt.Label,{ref:i,className:ee(Qi.label,o&&Qi[`is-${o}`],t),...r});return n?(0,hE.jsx)(bc,{render:s}):s})});var aj,lj,cj,dj=u(()=>{"use strict";Me();Ar();aj=l(Ne(),1);Ni();km();lj=l(E(),1),cj=(0,aj.forwardRef)(function({className:t,...n},o){return(0,lj.jsx)(Xt.Description,{ref:o,className:ee(fn.p,Qi.description,t),...n})})});var pj,uj,sl,fj,mj=u(()=>{"use strict";Me();Ar();pj=l(Ne(),1),uj=l(Ie(),1);km();ym();sl=l(E(),1),fj=(0,pj.forwardRef)(function({className:t,...n},o){return(0,sl.jsxs)(sl.Fragment,{children:[(0,sl.jsx)(bc,{render:(0,sl.jsx)(Xt.Description,{}),children:(0,uj.__)("More details follow the field.")}),(0,sl.jsx)("div",{ref:o,className:ee(Qi.description,t),...n})]})})});var gj,hj,bj,xj=u(()=>{"use strict";Ar();gj=l(Ne(),1),hj=l(E(),1),bj=(0,gj.forwardRef)(function(t,n){return(0,hj.jsx)(Xt.Control,{ref:n,...t})})});var yj,bE,wj=u(()=>{"use strict";$i();Me();yj=l(Ne(),1);km();bE=(0,yj.forwardRef)(function({className:t,render:n,variant:o,...r},i){return Zn({defaultTagName:"span",render:n,ref:i,props:St(r,{className:ee(Qi.label,o&&Qi[`is-${o}`],t)})})});bE.displayName="Field.VisualLabel"});var Jt={};zt(Jt,{Control:()=>bj,Description:()=>cj,Details:()=>fj,Item:()=>tj,Label:()=>ij,Root:()=>ZF,VisualLabel:()=>bE});var vj=u(()=>{"use strict";JF();nj();sj();dj();mj();xj();wj()});var Sj,_j,Rm,xE=u(()=>{"use strict";Xn();Me();Sj=l(Ne(),1);Xi();_j=l(E(),1),Rm=(0,Sj.forwardRef)(function({className:t,children:n,...o},r){return(0,_j.jsx)(st.Group,{className:ee(kt.group,t),ref:r,...o,children:n})})});var kj,yE,Cm,wE=u(()=>{"use strict";Xn();Me();kj=l(Ne(),1);cp();Xi();yE=l(E(),1),Cm=(0,kj.forwardRef)(function({className:t,children:n,...o},r){return(0,yE.jsx)(Ys,{variant:"heading-sm",className:ee(kt["group-label"],t),render:(0,yE.jsx)(st.GroupLabel,{ref:r,...o}),children:n})})});var Rj,Cj,Ej,Sc,Tw=u(()=>{"use strict";Me();Rj=l(Ne(),1);cp();Xi();Cj=l(E(),1),Ej=Symbol(),Sc=(0,Rj.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,Cj.jsx)(Ys,{ref:n,variant:"body-sm",className:ee(kt["item-description"],o),...i})})});var Tj,vE,_c,Pw=u(()=>{"use strict";Xn();Me();Tj=l(Ne(),1);cp();Xi();vE=l(E(),1),_c=(0,Tj.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,vE.jsx)(Ys,{ref:i,variant:"body-md",render:(0,vE.jsx)(st.ItemText,{render:o}),className:ee(kt["item-label"],n),...r,children:t})})});var Pj,gp,Nae,Ij,Nj=u(()=>{"use strict";Xn();Me();Pj=l(Ne(),1);Ge();xH();Ni();Xi();Ps();Qa();Tw();Pw();gp=l(E(),1),Nae={Label:_c,Description:Sc,descriptionValidationToken:Ej,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},Ij=(0,Pj.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":a,...d},c){let{contentChildren:p,itemAriaProps:f}=x5(r,Nae,{"aria-describedby":i,"aria-label":s,"aria-labelledby":a});return(0,gp.jsxs)(st.Item,{className:ee(fn.div,$n["box-sizing"],kt.item,o==="small"&&kt["is-size-small"],t),value:n,ref:c,...f,...d,children:[(0,gp.jsx)("span",{className:kt["item-icon"],children:(0,gp.jsx)(ut,{icon:Nf,className:kt["item-indicator-icon"],size:20})}),(0,gp.jsx)("div",{className:kt["item-text"],children:p})]})})});var Mj,Aj,Iw,SE=u(()=>{"use strict";Xn();Mj=l(Ne(),1);P5();Aj=l(E(),1),Iw=(0,Mj.forwardRef)(function({container:t,...n},o){return(0,Aj.jsx)(st.Portal,{container:t===void 0?Sw():t,...n,ref:o})})});function kE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Aae(document)),e.__wpStyleRuntime}function Mae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${_E}]`))if(n.getAttribute(_E)===t)return!0;return!1}function Oj(e,t,n){if(!e.head)return;let o=kE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Mae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_E,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Aae(e){let t=kE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Oj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Oae(e,t){let n=kE();n.styles.set(e,t);for(let o of n.documents.keys())Oj(o,e,t)}var _E,Nw,RE=u(()=>{"use strict";_E="data-wp-hash";typeof process>"u",Oae("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Nw={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var Lj,Dj,Mw,CE=u(()=>{"use strict";Me();Xn();Lj=l(Ne(),1);Ps();Xi();RE();NH();Dj=l(E(),1),Mw=(0,Lj.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,Dj.jsx)(st.Positioner,{...IH,...o,alignItemWithTrigger:n,ref:r,className:ee($n["box-sizing"],Nw.positioner,n&&kt["is-align-item-with-trigger"],t)})})});var Vj,Em,Bj,Hj=u(()=>{"use strict";Xn();Me();Vj=l(Ne(),1);SE();CE();S5();Xi();CH();RE();Em=l(E(),1),Bj=(0,Vj.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},a){let d=(0,Em.jsx)(st.Popup,{ref:a,className:ee(kt.popup,RH(r),t),...s,children:(0,Em.jsx)(st.List,{className:ee(kt["list-chrome"],kt["list-scroller"],Nw.list),children:i})}),c=dp(o,(0,Em.jsx)(Mw,{}),d);return dp(n,(0,Em.jsx)(Iw,{}),c)})});function Fj(e){let t=OH(e);return(0,EE.jsx)(_w,{children:(0,EE.jsx)(st.Root,{...e,...t})})}var EE,jj=u(()=>{"use strict";Xn();I5();LH();EE=l(E(),1)});var zj,Uj,Aw,TE=u(()=>{"use strict";Xn();Me();zj=l(Ne(),1);Xi();Uj=l(E(),1),Aw=(0,zj.forwardRef)(function({className:t,orientation:n,...o},r){return(0,Uj.jsx)(st.Separator,{ref:r,className:ee(kt.separator,t),...o})})});var Wj,$j,hp,Gj,qj=u(()=>{"use strict";Xn();Me();Wj=l(Ne(),1);Ge();$j=l(Ie(),1);_f();KF();fp();Qa();hp=l(E(),1),Gj=(0,Wj.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,$j.__)("Select"),...s},a){return(0,hp.jsx)(ci,{className:ee(Ja["outset-ring--focus-within-except-active"],vc["trigger-wrapper"],o==="minimal"&&vc["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,hp.jsxs)(st.Trigger,{...s,className:ee(vc.trigger,o==="minimal"&&vc["is-minimal"]),"data-can-disable-input-layout":!0,ref:a,children:[(0,hp.jsx)(st.Value,{placeholder:i,className:vc["trigger-value"],children:r}),(0,hp.jsx)(ut,{className:vc["trigger-caret"],icon:rr,size:18})]})})})});var di={};zt(di,{Group:()=>Rm,GroupLabel:()=>Cm,Item:()=>Ij,ItemDescription:()=>Sc,ItemLabel:()=>_c,Popup:()=>Bj,Portal:()=>Iw,Positioner:()=>Mw,Root:()=>Fj,Separator:()=>Aw,Trigger:()=>Gj});var Yj=u(()=>{"use strict";xE();wE();Nj();Tw();Pw();Hj();SE();CE();jj();TE();qj()});function IE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dae(document)),e.__wpStyleRuntime}function Lae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${PE}]`))if(n.getAttribute(PE)===t)return!0;return!1}function Kj(e,t,n){if(!e.head)return;let o=IE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Lae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(PE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Dae(e){let t=IE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Kj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Vae(e,t){let n=IE();n.styles.set(e,t);for(let o of n.documents.keys())Kj(o,e,t)}var PE,NE,Xj=u(()=>{"use strict";PE="data-wp-hash";typeof process>"u",Vae("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");NE={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function Bae(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Lw,bp,Ow,Tm,Dw,Zj=u(()=>{"use strict";Me();Lw=l(or(),1),bp=l(Ne(),1),Ow=l(Ie(),1);Ge();G5();Ew();fp();qF();Xj();Tm=l(E(),1);Dw=(0,bp.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,Ow.__)("Search"),autoComplete:r="off",...i},s){let a=(0,bp.useRef)(null),d=(0,Lw.useMergeRefs)([a,s]),[c,p]=(0,bp.useState)(!1);(0,Lw.useIsomorphicLayoutEffect)(()=>{p(!!a.current?.labels?.length)});let f=()=>{let m=a.current;m&&(m.focus(),Bae(m))};return(0,Tm.jsx)(il,{ref:d,type:"search",className:ee(NE["search-input"],t),"aria-label":n??(c?void 0:(0,Ow.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,Tm.jsx)(dE,{}),suffix:(0,Tm.jsx)(ci.Slot,{padding:"minimal",className:NE["clear-slot"],children:(0,Tm.jsx)(at,{icon:js,label:(0,Ow.__)("Clear search"),onClick:f,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var Jj=u(()=>{"use strict";Zj()});function AE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Fae(document)),e.__wpStyleRuntime}function Hae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ME}]`))if(n.getAttribute(ME)===t)return!0;return!1}function Qj(e,t,n){if(!e.head)return;let o=AE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Hae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ME,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Fae(e){let t=AE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Qj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jae(e,t){let n=AE();n.styles.set(e,t);for(let o of n.documents.keys())Qj(o,e,t)}var ME,al,ez=u(()=>{"use strict";ME="data-wp-hash";typeof process>"u",jae("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');al={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var tz,kc,Ks,zae,Uae,Vw,nz=u(()=>{"use strict";Wk();Me();tz=l(Ne(),1),kc=l(ae(),1);Ps();ez();Ks=l(E(),1),zae=(0,Ks.jsx)(kc.SVG,{className:ee(al.label,al["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Ks.jsx)(kc.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),Uae=(0,Ks.jsx)(kc.SVG,{className:ee(al.label,al["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Ks.jsx)(kc.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Vw=(0,tz.forwardRef)(function({className:t,...n},o){return(0,Ks.jsxs)(yf.Root,{ref:o,className:ee($n["box-sizing"],al.root,t),...n,children:[(0,Ks.jsxs)("span",{className:al.labels,children:[zae,Uae]}),(0,Ks.jsx)(yf.Thumb,{className:al.thumb})]})})});var oz=u(()=>{"use strict";nz()});function LE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$ae(document)),e.__wpStyleRuntime}function Wae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${OE}]`))if(n.getAttribute(OE)===t)return!0;return!1}function rz(e,t,n){if(!e.head)return;let o=LE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Wae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(OE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function $ae(e){let t=LE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)rz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Gae(e,t){let n=LE();n.styles.set(e,t);for(let o of n.documents.keys())rz(o,e,t)}var OE,DE,iz=u(()=>{"use strict";OE="data-wp-hash";typeof process>"u",Gae("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");DE={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var BE,VE,qae,Bw,sz=u(()=>{"use strict";$i();Me();BE=l(Ne(),1);iz();Ew();Ni();VE=l(E(),1),qae=(0,BE.forwardRef)(function({render:t,...n},o){return Zn({render:t,defaultTagName:"textarea",ref:o,props:n})}),Bw=(0,BE.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},p){return(0,VE.jsx)(il,{ref:p,className:ee(DE.wrapper,t),style:a,render:(0,VE.jsx)(qae,{className:ee(fn.textarea,DE.textarea),rows:s,...c,render:i}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var az=u(()=>{"use strict";sz()});var ll=u(()=>{"use strict";vj();Ew();fp();Yj();Jj();oz();az()});var lz=u(()=>{"use strict"});function FE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Kae(document)),e.__wpStyleRuntime}function Yae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${HE}]`))if(n.getAttribute(HE)===t)return!0;return!1}function cz(e,t,n){if(!e.head)return;let o=FE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Yae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(HE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Kae(e){let t=FE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)cz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Xae(e,t){let n=FE();n.styles.set(e,t);for(let o of n.documents.keys())cz(o,e,t)}var HE,dz,pz=u(()=>{"use strict";HE="data-wp-hash";typeof process>"u",Xae("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");dz={root:"df5861c8fb684609__root"}});var uz,Rc,Pm,fz=u(()=>{"use strict";Me();uz=l(Ne(),1);ll();pz();Rc=l(E(),1),Pm=(0,uz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Rc.jsxs)(Jt.Root,{className:ee(dz.root,t),children:[(0,Rc.jsx)(Jt.Label,{hideFromVision:i,children:n}),(0,Rc.jsx)(il,{ref:a,...s}),o&&(0,Rc.jsx)(Jt.Description,{children:o}),r&&(0,Rc.jsx)(Jt.Details,{children:r})]})})});var mz=u(()=>{"use strict";fz()});var gz=u(()=>{"use strict"});var hz,bz,Im,jE=u(()=>{"use strict";hz=l(Ne(),1);ll();bz=l(E(),1),Im=(0,hz.forwardRef)(function(t,n){return(0,bz.jsx)(di.Item,{ref:n,...t})})});var xz,yz,Nm,zE=u(()=>{"use strict";xz=l(Ne(),1);ll();yz=l(E(),1),Nm=(0,xz.forwardRef)(function(t,n){return(0,yz.jsx)(di.Trigger,{ref:n,...t})})});var wz,Fr,Zae,vz,Sz=u(()=>{"use strict";$i();wz=l(Ne(),1);ll();jE();zE();Fr=l(E(),1),Zae=(0,Fr.jsx)(Nm,{}),vz=(0,wz.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:a,placeholder:d,popupWidth:c="content",size:p="default",trigger:f,...m},g){let h=Zn({render:f??Zae,ref:g,props:{placeholder:d,size:p}});return(0,Fr.jsxs)(Jt.Root,{className:t,children:[(0,Fr.jsx)(Jt.Label,{hideFromVision:a,children:r}),(0,Fr.jsxs)(di.Root,{items:o,...m,children:[h,(0,Fr.jsx)(di.Popup,{width:c,children:n!==void 0?n:o?.map(w=>(0,Fr.jsxs)(Im,{value:w,label:w.label,disabled:w.disabled,children:[(0,Fr.jsx)(di.ItemLabel,{children:w.label}),w.description?(0,Fr.jsx)(di.ItemDescription,{children:w.description}):null]},w.value??"null"))})]}),i&&(0,Fr.jsx)(Jt.Description,{children:i}),s&&(0,Fr.jsx)(Jt.Details,{children:s})]})})});var _z,kz=u(()=>{"use strict";Sz();xE();wE();Tw();Pw();TE();jE();zE();Nm.displayName="SelectControl.Trigger";Rm.displayName="SelectControl.Group";Cm.displayName="SelectControl.GroupLabel";Im.displayName="SelectControl.Item";_c.displayName="SelectControl.ItemLabel";Sc.displayName="SelectControl.ItemDescription";_z=Object.assign(vz,{Trigger:Nm,Group:Rm,GroupLabel:Cm,Item:Im,ItemLabel:_c,ItemDescription:Sc,Separator:Aw})});function WE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Qae(document)),e.__wpStyleRuntime}function Jae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${UE}]`))if(n.getAttribute(UE)===t)return!0;return!1}function Rz(e,t,n){if(!e.head)return;let o=WE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Jae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(UE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Qae(e){let t=WE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Rz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ele(e,t){let n=WE();n.styles.set(e,t);for(let o of n.documents.keys())Rz(o,e,t)}var UE,Mm,Cz=u(()=>{"use strict";UE="data-wp-hash";typeof process>"u",ele("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Mm={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Hw,jr,tle,nle,$E,Ez=u(()=>{"use strict";Me();Hw=l(Ne(),1);ll();Cw();Cz();jr=l(E(),1),tle=(0,jr.jsx)(Br,{gap:"sm",align:"start"}),nle=({isStack:e,...t})=>e?(0,jr.jsx)(Br,{direction:"column",gap:"xs",...t}):(0,jr.jsx)(Hw.Fragment,{...t}),$E=(0,Hw.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...a},d){let c=!!n||!!o;return(0,jr.jsxs)(Jt.Root,{name:s,className:ee(Mm.root,i),render:tle,children:[(0,jr.jsx)("div",{className:Mm["switch-wrapper"],children:(0,jr.jsx)(Vw,{ref:d,className:Mm.switch,...a})}),(0,jr.jsxs)(nle,{isStack:c,children:[(0,jr.jsx)(Jt.Label,{variant:"plain",hideFromVision:r,className:Mm.label,children:t}),n&&(0,jr.jsx)(Jt.Description,{children:n}),o&&(0,jr.jsx)(Jt.Details,{children:o})]})]})})});var Tz=u(()=>{"use strict";Ez()});var Pz,Cc,GE,Iz=u(()=>{"use strict";Pz=l(Ne(),1);ll();Cc=l(E(),1),GE=(0,Pz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Cc.jsxs)(Jt.Root,{className:t,children:[(0,Cc.jsx)(Jt.Label,{hideFromVision:i,children:n}),(0,Cc.jsx)(Bw,{ref:a,...s}),o&&(0,Cc.jsx)(Jt.Description,{children:o}),r&&(0,Cc.jsx)(Jt.Details,{children:r})]})})});var Nz=u(()=>{"use strict";Iz()});var Mz=u(()=>{"use strict"});var Az=u(()=>{"use strict"});var Oz=u(()=>{"use strict";Mz();Az()});var Lz=u(()=>{"use strict";ll();lz();mz();gz();kz();Tz();Nz();Oz()});var Dz=u(()=>{"use strict"});var Gt=u(()=>{"use strict";EF();pR();SF();TF();Lz();Qa();G5();F5();Dz();iR();Cw();cp();ym()});var rt=bt((CUe,Vz)=>{"use strict";Vz.exports=window.wp.components});var Fw=bt((EUe,Bz)=>{"use strict";Bz.exports=window.wp.commands});var bo=bt((TUe,Hz)=>{"use strict";Hz.exports=window.wp.notices});var qE=bt((PUe,Fz)=>{"use strict";Fz.exports=window.wp.plugins});var jz,xp,jw=u(()=>{"use strict";jz=l(B(),1),xp=(0,jz.createContext)({})});function Uz({title:e,...t}){let n=(0,zz.useMemo)(()=>({title:e}),[e]);return(0,YE.jsx)(Kn.Root,{...t,children:(0,YE.jsx)(xp.Provider,{value:n,children:t.children})})}var zz,YE,Wz=u(()=>{"use strict";Ya();zz=l(B(),1);jw();YE=l(E(),1)});var $z,qz,Gz,Yz=u(()=>{"use strict";$z=l(B(),1);Ya();qz=l(E(),1),Gz=(0,$z.forwardRef)(function(t,n){return(0,qz.jsx)(Kn.Trigger,{ref:n,...t})})});var es,Am=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}es={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var zw,Om,Kz,Xz=u(()=>{"use strict";zw=l(B(),1);Me();Ya();Am();jw();Om=l(E(),1),Kz=(0,zw.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,zw.useContext)(xp);return(0,Om.jsxs)(Kn.Portal,{children:[(0,Om.jsx)(Kn.Backdrop,{className:es.backdrop}),(0,Om.jsx)(Kn.Popup,{ref:i,className:ee(es.popup,t,n&&es[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var Zz,Qz,Jz,eU=u(()=>{"use strict";Zz=l(B(),1);Me();Am();Qz=l(E(),1),Jz=(0,Zz.forwardRef)(function({className:t,...n},o){return(0,Qz.jsx)("div",{ref:o,className:ee(es.header,t),...n})})});var Uw,nU,tU,oU=u(()=>{"use strict";Uw=l(B(),1);Ya();Am();jw();nU=l(E(),1),tU=(0,Uw.forwardRef)(function(t,n){let{title:o}=(0,Uw.useContext)(xp);return(0,nU.jsx)(Kn.Title,{ref:n,className:es.heading,...t,children:o})})});var rU,iU,KE,sU,aU=u(()=>{"use strict";rU=l(B(),1);Ya();Ge();iU=l(Ie(),1);Gt();KE=l(E(),1),sU=(0,rU.forwardRef)(function(t,n){return(0,KE.jsx)(Kn.Close,{ref:n,render:(0,KE.jsx)(at,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:qR,label:(0,iU.__)("Close","wpds")})})})});var lU,XE,cU,dU=u(()=>{"use strict";lU=l(B(),1);Ya();Gt();XE=l(E(),1),cU=(0,lU.forwardRef)(function({render:t,...n},o){return(0,XE.jsx)(Kn.Close,{ref:o,render:(0,XE.jsx)(Jn,{render:t}),...n})})});var pU,fU,uU,mU=u(()=>{"use strict";pU=l(B(),1);Me();Am();fU=l(E(),1),uU=(0,pU.forwardRef)(function({className:t,children:n,...o},r){return(0,fU.jsx)("div",{ref:r,className:ee(es.footer,t),...o,children:n})})});var Xs={};zt(Xs,{Action:()=>cU,CloseIcon:()=>sU,Footer:()=>uU,Header:()=>Jz,Heading:()=>tU,Popup:()=>Kz,Root:()=>Uz,Trigger:()=>Gz});var gU=u(()=>{"use strict";Wz();Yz();Xz();eU();oU();aU();dU();mU()});var hU=u(()=>{"use strict"});var ts,yp=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}ts={"box-sizing":"kgxacW-box-sizing"}});var Ww,ZE=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Ww={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var bU=u(()=>{"use strict"});var Zs,JE=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Zs={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var xU,yU=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}xU={input:"d-Zr1W-input"}});var Js,QE=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Js={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function vU(){return(0,$w.useContext)(wU)}function e2({type:e,children:t}){return t==null?null:(0,SU.jsx)(wU.Provider,{value:e,children:t})}var $w,SU,wU,t2=u(()=>{"use strict";$w=l(B(),1),SU=l(E(),1),wU=(0,$w.createContext)(null)});var _U,Lm,kU,RU=u(()=>{"use strict";Me();_U=l(B(),1);yp();QE();t2();Lm=l(E(),1),kU=(0,_U.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,Lm.jsxs)("div",{ref:c,className:ee(ts["box-sizing"],Js["input-layout"],Js[`is-size-${r}`],o&&Js["is-disabled"],i&&Js["is-borderless"],t),...d,children:[(0,Lm.jsx)(e2,{type:"prefix",children:s}),n,(0,Lm.jsx)(e2,{type:"suffix",children:a})]})})});var CU,EU,n2,TU=u(()=>{"use strict";Me();CU=l(B(),1);QE();t2();EU=l(E(),1),n2=(0,CU.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=vU(),a=t??s;if(!a)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,EU.jsx)("div",{ref:i,className:ee(Js["input-layout-slot"],Js[`is-${a}`],n!=="default"&&Js[`is-padding-${n}`],o),...r})});n2.displayName="InputLayout.Slot"});var Gw,qw=u(()=>{"use strict";RU();TU();Gw=Object.assign(kU,{Slot:n2})});var PU,o2,r2,IU=u(()=>{"use strict";bx();Me();PU=l(B(),1);ZE();yU();qw();o2=l(E(),1),r2=(0,PU.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},a){return(0,o2.jsx)(Gw,{className:ee(Ww["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,o2.jsx)(mf,{ref:a,className:xU.input,...s})})})});var i2=u(()=>{"use strict";IU()});var NU,MU=u(()=>{"use strict";NU=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var cl,AU=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}cl={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var OU=u(()=>{"use strict"});var Yw,LU=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Yw={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var DU,ile,xo,VU=u(()=>{"use strict";DU=l(B(),1);$i();Me();LU();ile=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,xo=(0,DU.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...a},d){let c=ee(Yw.stack,Yw[`is-direction-${t}`],Yw[`is-${i}`]),p={"--wp-ui-stack-gap":ile(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return Zn({render:s,ref:d,props:St({style:p,className:c},a)})})});var s2=u(()=>{"use strict";VU()});var BU,a2,sle,HU,FU=u(()=>{"use strict";Me();Ar();BU=l(B(),1);yp();s2();a2=l(E(),1),sle=e=>(0,a2.jsx)(xo,{...e,direction:"column",gap:2}),HU=(0,BU.forwardRef)(function({className:t,render:n=sle,...o},r){return(0,a2.jsx)(Xt.Root,{ref:r,className:ee(ts["box-sizing"],t),render:n,...o})})});var Dm,l2=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Dm={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var jU,UU,zU,WU=u(()=>{"use strict";Me();Ar();jU=l(B(),1);l2();UU=l(E(),1),zU=(0,jU.forwardRef)(function({className:t,variant:n,...o},r){return(0,UU.jsx)(Xt.Label,{ref:r,className:ee(Dm.label,n&&Dm[`is-${n}`],t),...o})})});var $U,qU,GU,YU=u(()=>{"use strict";Me();Ar();$U=l(B(),1);l2();qU=l(E(),1),GU=(0,$U.forwardRef)(function({className:t,...n},o){return(0,qU.jsx)(Xt.Description,{ref:o,className:ee(Dm.description,t),...n})})});var KU=u(()=>{"use strict"});var XU=u(()=>{"use strict"});var ZU=u(()=>{"use strict"});var JU,QU,p$e,eW=u(()=>{"use strict";Tk();JU=l(B(),1),QU=l(E(),1),p$e=(0,JU.forwardRef)(function(t,n){return(0,QU.jsx)(Ek,{ref:n,...t})})});var tW,Vm,nW,oW=u(()=>{"use strict";Xn();Me();tW=l(B(),1);Ge();Gt();JE();yp();Vm=l(E(),1),nW=(0,tW.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,Vm.jsxs)(st.Item,{className:ee(ts["box-sizing"],Zs.item,Zs["is-default"],Zs[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,Vm.jsx)(ut,{icon:Nf,className:ee(Zs["item-indicator-icon"]),size:o==="small"?20:24}),(0,Vm.jsx)(st.ItemText,{children:r})]})})});var rW,iW=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}rW={positioner:"wLaC4W-positioner"}});var sW,aW,Ec,lW,cW=u(()=>{"use strict";Xn();Me();sW=l(B(),1),aW=l(ed(),1);JE();yp();iW();MU();Ec=l(E(),1),lW=(0,sW.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,Ec.jsx)(st.Portal,{children:(0,Ec.jsx)(st.Positioner,{...NU,alignItemWithTrigger:!1,style:o,className:ee(ts["box-sizing"],rW.positioner,t),children:(0,Ec.jsx)(aW.ThemeProvider,{children:(0,Ec.jsx)(st.Popup,{ref:i,className:Zs.popup,...r,children:(0,Ec.jsx)(st.List,{className:Zs.list,children:(0,Ec.jsx)("div",{className:Zs["list-scrollable-container"],children:n})})})})})})})});function dW(e){return(0,pW.jsx)(st.Root,{...e})}var pW,uW=u(()=>{"use strict";Xn();pW=l(E(),1)});var fW,wp,mW,gW=u(()=>{"use strict";Xn();Me();fW=l(B(),1);Ge();Gt();ZE();AU();qw();wp=l(E(),1),mW=(0,fW.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,wp.jsx)(Gw,{className:ee(Ww["outset-ring--focus-within-except-active"],cl["trigger-wrapper"],o==="minimal"&&cl["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,wp.jsxs)(st.Trigger,{...i,className:ee(cl.trigger,o==="minimal"&&cl["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,wp.jsx)(st.Value,{className:a=>ee(cl["trigger-value"],a.value===""&&cl["is-placeholder"]),children:r}),(0,wp.jsx)(ut,{className:cl["trigger-caret"],icon:rr,size:18})]})})})});var dl={};zt(dl,{Item:()=>nW,Popup:()=>lW,Root:()=>dW,Trigger:()=>mW});var hW=u(()=>{"use strict";oW();cW();uW();gW()});var c2,bW=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}c2={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Kw,d2,cle,q$e,xW=u(()=>{"use strict";Me();Kw=l(B(),1);$i();bW();i2();d2=l(E(),1),cle=(e,t)=>function(o){return typeof e=="function"?e(St(o,t)):(0,Kw.cloneElement)(e,St(o,t))},q$e=(0,Kw.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},p){return(0,d2.jsx)(r2,{className:ee(c2.wrapper,t),style:a,render:cle(i||(f=>(0,d2.jsx)("textarea",{...f})),{className:c2.textarea,ref:p,rows:s,...c}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var Xw=u(()=>{"use strict";bU();OU();KU();XU();i2();qw();ZU();eW();hW();xW()});var yW=u(()=>{"use strict"});function wW({className:e,label:t,description:n,children:o}){return(0,Bm.jsxs)(HU,{className:e,children:[(0,Bm.jsx)(zU,{children:t}),o,n&&(0,Bm.jsx)(GU,{children:n})]})}var Bm,vW=u(()=>{"use strict";FU();WU();YU();Bm=l(E(),1)});var SW=u(()=>{"use strict"});var _W=u(()=>{"use strict"});var Zw,p2,kW,u2=u(()=>{"use strict";Zw=l(B(),1),p2=(0,Zw.createContext)(void 0),kW=()=>(0,Zw.useContext)(p2)});var RW,CW,Hm,f2=u(()=>{"use strict";RW=l(B(),1);Xw();u2();CW=l(E(),1),Hm=(0,RW.forwardRef)(function({size:t,...n},o){let r=kW(),i=t??r;return(0,CW.jsx)(dl.Item,{size:i,ref:o,...n})})});var EW,pl,TW,PW=u(()=>{"use strict";EW=l(B(),1);Xw();vW();u2();f2();pl=l(E(),1),TW=(0,EW.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:a,...d},c){return(0,pl.jsx)(wW,{className:t,label:r,description:i,children:(0,pl.jsxs)(dl.Root,{items:o,inputRef:c,...d,children:[(0,pl.jsx)(dl.Trigger,{size:s,children:a}),(0,pl.jsx)(dl.Popup,{children:(0,pl.jsx)(p2.Provider,{value:s,children:n||o?.map(p=>(0,pl.jsx)(Hm,{value:p.value,label:p.label,disabled:p.disabled,children:p.label},p.value))})})]})})})});var wGe,IW=u(()=>{"use strict";PW();f2();Hm.displayName="SelectControl.Item";wGe=Object.assign(TW,{Item:Hm})});var NW=u(()=>{"use strict"});var MW=u(()=>{"use strict";Xw();yW();SW();_W();IW();NW()});var AW=u(()=>{"use strict"});var m2,OW=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}m2={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var LW,DW,Fm,VW,BW=u(()=>{"use strict";LW=l(B(),1);Me();li();DW=l(ed(),1);yp();OW();Fm=l(E(),1),VW=(0,LW.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...a},d){return(0,Fm.jsx)(Zt.Portal,{children:(0,Fm.jsx)(Zt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:ee(ts["box-sizing"],i,m2.positioner),children:(0,Fm.jsx)(DW.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Fm.jsx)(Zt.Popup,{ref:d,className:m2.popup,...a,children:r})})})})})});var HW,jW,FW,zW=u(()=>{"use strict";HW=l(B(),1);li();jW=l(E(),1),FW=(0,HW.forwardRef)(function({children:t,...n},o){return(0,jW.jsx)(Zt.Trigger,{ref:o,...n,children:t})})});function UW(e){return(0,WW.jsx)(Zt.Root,{...e})}var WW,$W=u(()=>{"use strict";li();WW=l(E(),1)});function GW({children:e,...t}){return(0,qW.jsx)(Zt.Provider,{...t,children:e})}var qW,YW=u(()=>{"use strict";li();qW=l(E(),1)});var Tc={};zt(Tc,{Popup:()=>VW,Provider:()=>GW,Root:()=>UW,Trigger:()=>FW});var KW=u(()=>{"use strict";BW();zW();$W();YW()});var ul=u(()=>{"use strict";gU();hU();MW();s2();AW();KW()});function ple(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function ule(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function fle(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function mle(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function gle(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function hle(e=XW,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...XW,...t.context}}return e}function ble(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function xle(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function yle(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var ZW,XW,JW,QW=u(()=>{"use strict";ZW=l(Pe(),1);XW={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};JW=(0,ZW.combineReducers)({routes:ple,menuItems:ule,metaMenuItems:fle,dashboardWidgetTypes:mle,dashboardDefaultLayout:gle,dashboardContext:hle,nudges:ble,dashboardNotices:xle,modals:yle})});var g2={};zt(g2,{registerDashboardNotice:()=>Ile,registerMenuItem:()=>Sle,registerModal:()=>Ole,registerRoute:()=>wle,registerSiteHubHelpMenuItem:()=>_le,setDashboardContext:()=>Tle,setDashboardDefaultLayout:()=>Ale,setDashboardWidgetTypes:()=>Ele,setNudges:()=>Ple,unregisterDashboardNotice:()=>Nle,unregisterMenuItem:()=>Rle,unregisterModal:()=>Lle,unregisterRoute:()=>vle,unregisterSiteHubHelpMenuItem:()=>kle,updateDashboardNotice:()=>Mle,updateMenuItem:()=>Cle});function wle(e){return{type:"REGISTER_ROUTE",route:e}}function vle(e){return{type:"UNREGISTER_ROUTE",path:e}}function Sle(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function _le(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function kle(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function Rle(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function Cle(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function Ele(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function Tle(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function Ple(e){return{type:"SET_NUDGES",nudges:e}}function Ile(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function Nle(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function Mle(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function Ale(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function Ole(e){return{type:"REGISTER_MODAL",modal:e}}function Lle(e){return{type:"UNREGISTER_MODAL",id:e}}var e$=u(()=>{"use strict"});function t$(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var n$=u(()=>{"use strict"});var h2={};zt(h2,{getCurrentNudge:()=>zle,getDashboardContext:()=>Hle,getDashboardDefaultLayout:()=>Fle,getDashboardNotices:()=>qle,getDashboardWidgetTypes:()=>Ble,getMenuItems:()=>Vle,getMetaMenuItems:()=>$le,getModals:()=>Yle,getNudgeByType:()=>Ule,getNudges:()=>jle,getRoutes:()=>Dle,getSettingsRoute:()=>Gle});function Dle(e){return e.routes}function Vle(e){return e.menuItems}function Ble(e){return e.dashboardWidgetTypes}function Hle(e){return e.dashboardContext}function Fle(e){return e.dashboardDefaultLayout}function jle(e){return e.nudges}function zle(e){return e.nudges[0]??null}function Ule(e,t){return e.nudges?.find(o=>o.type===t)??null}function Gle(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function qle(e){return e.dashboardNotices}function Yle(e){return e.modals}var o$,Wle,$le,r$=u(()=>{"use strict";o$=l(Pe(),1);n$();Wle=[],$le=(0,o$.createSelector)((e,t)=>t$(e.metaMenuItems).find(({id:r})=>r===t)?.children??Wle,e=>[e.metaMenuItems])});var Jw,Kle,Xle,Oe,Qn=u(()=>{"use strict";Jw=l(Pe(),1);QW();e$();r$();Kle="spacepress-admin",Xle={reducer:JW,actions:g2,selectors:h2},Oe=(0,Jw.createReduxStore)(Kle,Xle);(0,Jw.register)(Oe)});var sv=bt((Yqe,E$)=>{"use strict";E$.exports=window.wp.htmlEntities});var P$=bt((Kqe,T$)=>{"use strict";T$.exports=window.wp.keycodes});function _2(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(I$);for(let o of Object.values(I$)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function k2(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function N$(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function ea(e,t,n=4.5){let o=N$(k2(e,t)),r=N$(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function M$(e){let t=_2();if(!t){e();return}let n=!1;for(let f of["primary","destructive"]){let m=t[f+"-fg"],g=t[f];((g[3]??1)<1||!ea(m,g)||!ea(m,t[f+"-hover"]))&&(e(f,f+"-foreground"),f==="destructive"&&(n=!0))}let o=n?_2():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=f=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let h=k2(f[m],g);return!ea(f.fg,h)||!ea(f["muted-fg"],h)})),s=i(o),a=f=>r.every(m=>ea(f["muted-fg"],m)),d=r.every(f=>(f[3]??1)===1&&ea(o.fg,f)&&ea(o.ring,f,3));if(d&&(s.length||!a(o))){e("muted-foreground",...s);let f=_2();d=!!f&&a(f)&&!i(f).length}let c=f=>r.every(m=>{let g=o[f+"-text"];return ea(g,m)&&ea(g,k2(o[f+"-soft"],m))}),p=!c("destructive");p&&e("destructive-text","destructive-soft"),(!d||!c("warning")||p&&!c("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var I$,A$=u(()=>{"use strict";I$={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as pce,setHostThemeColorSettings as uce}from"@spacepress-admin/admin-toolkit";function pi(){return gl}function kp(e){return`${e.pathname}${e.search}${e.hash}`}function L$(e){return e==="light"||e==="dark"?e:void 0}function mce(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function D$(e,t){C2=e,uce(e?pce[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;R2.delete(i)&&n.style.removeProperty(i)};for(let r of O$){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;mce(s)?(n.style.setProperty(i,s),R2.add(i)):o(r)}R2.size&&M$((...r)=>{for(let i of r.length?r:O$)o(i)})}function E2(){let e=new URLSearchParams;return gl&&(e.set("embed","1"),C2&&e.set("theme",C2)),e}function B$(e){if(!gl)return e;let t=new URL(e,window.location.origin);for(let[n,o]of E2())t.searchParams.set(n,o);return kp(t)}function T2(e){let t=new URL(e,window.location.origin);for(let n of fce)t.searchParams.delete(n);return kp(t)}function P2(e){window.parent!==window&&window.parent.postMessage(e,"*")}function H$(e){gl&&(P2({type:V$?"spacepress:route":"spacepress:ready",route:e}),V$=!0)}function F$(e){gl&&P2({type:"spacepress:title",title:e})}function j$(e){gl&&P2({type:"spacepress:dirty",dirty:e})}function z$(e){gl=e.embed===!0,gl&&(document.documentElement.classList.add("is-embedded"),D$(L$(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=L$(o);i&&D$(i,r)}))}var fce,O$,gl,C2,R2,V$,ta=u(()=>{"use strict";A$();fce=["embed","theme"],O$=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],gl=!1,R2=new Set;V$=!1});function W$(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function gce(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function $$(e){let t=W$();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=gce(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}U$=t}function Ic(){return U$??W$()}var U$,Rp=u(()=>{"use strict"});function N2(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function Y$(e){try{return decodeURIComponent(e)}catch{return e}}function xce(e,t){let n=N2(Y$(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function yce(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Ic();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function K$(e){return yce().some(t=>xce(e,t))}function M2(e){return e&&typeof e=="object"?e:{}}function Um(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>hce||!t.startsWith("/")||t.startsWith("//")||G$.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(bce.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return q$.test(n)||q$.test(o)||G$.test(o)||K$(N2(o))?null:t}function wce(e){let t=new URLSearchParams(e),n=Um(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return Um(r.searchParams.get("return"))}catch{return null}return null}function vce(){return Um(M2(window.history.state)[I2])}function av(e,t=Cp){return t?{...M2(e),[I2]:t}:e}function Sce(e=Cp){if(e)try{let t=window.history.state;if(M2(t)[I2]===e)return;window.history.replaceState(av(t,e),"")}catch{}}function X$(e={}){if(pi()){Cp=null;return}let t=Um(e.return_path)??wce(window.location.search);if(t){Cp=t,Sce(t);return}Cp=vce()}function hl(){return Cp}function A2(e,t){let n=e??"/",o=Um(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=N2(Y$(i.pathname));return K$(s)?n:i.href}catch{return n}}function O2(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),kp(t)):e}var I2,hce,G$,bce,q$,Cp,Wm=u(()=>{"use strict";ta();Rp();I2="spAdminReturnPath",hce=1024,G$=/[\\\x00-\x20\x7f]/,bce=/%(?![0-9a-fA-F]{2})/,q$=/(?:^|\/)\.\.(?:\/|$)/,Cp=null});function Gce(e){return z2.add(e),()=>z2.delete(e)}function Pp(){return(0,hG.useSyncExternalStore)(Gce,()=>wl)}function Ac(e){wl&&window.parent.postMessage({type:"spacepress:navigate",action:e},wl.origin)}function U2(e){wl&&window.parent.postMessage({type:"spacepress:editor",active:e},wl.origin)}function bG(e){if(!pi()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){wl={origin:n.origin,compact:o.compact};for(let r of z2)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&wl?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),wl=void 0}}var hG,wl,z2,mv=u(()=>{"use strict";hG=l(B(),1);ta();z2=new Set});function ide(e){return J2.add(e),()=>J2.delete(e)}function kG(){return(0,_G.useSyncExternalStore)(ide,()=>Z2)}function eT(e){Z2={...Z2,...e};for(let t of J2)t()}function RG(...e){for(let t of e)Mp.add(t)}function EG(e,t){if(!Mp.has(e)||!Mp.has(t))return!1;for(let n of Q2)n();return!0}function wv(e){return Q2.add(e),()=>{Q2.delete(e)}}function TG(e){return xv=e,()=>{xv===e&&(xv=void 0)}}function PG(){vl.clear(),Mp.clear(),fi.clear(),Gm.clear(),eT({canvas:!1})}function NG(e,t){Gm.get(e)?.edits!==t&&Gm.delete(e)}function MG(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=c=>Array.from(c.querySelectorAll('link[rel="stylesheet"], style')),a=s(i);s(r).forEach(({sheet:c},p)=>{c?.disabled&&a[p].remove()});for(let c of i.querySelectorAll(sde))c.remove();for(let c of ade)for(let p of i.querySelectorAll("."+c))p.classList.remove(c);for(let c of i.querySelectorAll("[data-block]")){let p=o(c.getAttribute("data-block")??""),f=p&&c.querySelector(".wp-block-button__link");if(!f)continue;let m=r.createElement("a");for(let{name:g,value:h}of Array.from(f.attributes))m.setAttribute(g,h);m.setAttribute("href",p),m.append(...Array.from(f.childNodes)),f.replaceWith(m)}for(let c of i.querySelectorAll("mark.wp-note"))c.replaceWith(...Array.from(c.childNodes));for(let c of i.querySelectorAll("a[data-sp-href]"))c.setAttribute("href",c.getAttribute("data-sp-href")??"");for(let c of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let p of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])c.removeAttribute(p);for(let c of i.querySelectorAll("*"))for(let{name:p}of Array.from(c.attributes))(p==="contenteditable"||p==="inert"||p==="data-studio-chosen"||p==="data-studio-noted"||p==="draggable"||p==="tabindex"||p==="role"&&c.getAttribute(p)==="textbox"||p.startsWith("data-sp-edit")||p.startsWith("on"))&&c.removeAttribute(p);i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let d=r.createElement("style");d.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(d),Gm.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var _G,rs,Z2,J2,Mp,Q2,yv,CG,xv,tT,fi,vl,Gm,IG,sde,ade,is=u(()=>{"use strict";_G=l(B(),1),rs=(e,t)=>`${e}/${t}`,Z2={canvas:!1},J2=new Set;Mp=new Set,Q2=new Set;yv=()=>Mp.size>1,CG=e=>Mp.has(e);tT=()=>xv;fi=new Map,vl=new Map;Gm=new Map,IG=e=>Gm.get(e)?.html;sde="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder], .collaborators-overlay-full",ade=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing","is-collaborator-selected"]});var $r=bt((hKe,LG)=>{"use strict";LG.exports=window.wp.editor});var VG=bt((bKe,DG)=>{"use strict";DG.exports=window.wp.mediaUtils});var BG=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as mde,viewToQuery as gde}from"@spacepress-admin/admin-toolkit";function hde(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function wde({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,vv.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:a}){let[d,c]=(0,ar.useState)(e),p=(0,Sv.useRegistry)(),{record:f,hasResolved:m}=(0,Vc.useEntityRecord)("root","postType",t),g=(0,Sv.useSelect)(A=>A(Vc.store).canUser("create",{kind:"postType",name:t}),[t]),[h,w]=(0,ar.useState)();(0,ar.useEffect)(()=>{if(m&&!h){let A=f?.default_view??HG;w({...A,type:"pickerGrid",layout:{}})}},[f?.default_view,m,h]);let b=(0,ar.useMemo)(()=>h?gde(h,t):{},[t,h]),x=(0,ar.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:y,fields:k}=s({postType:t}),{records:v,totalItems:R,totalPages:S,hasResolved:C}=xde("postType",t,x,{enabled:m&&!!h}),P=(0,ar.useMemo)(()=>[{id:"select",label:(0,vv.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let A={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},O=await p.resolveSelect(Vc.store).getEntityRecords("postType",t,A),T=r?O:O?.[0];T&&o(T)},supportsBulk:!!r}],[r,o,p,d,t,n]),M=(0,ar.useCallback)(A=>{m&&w(A)},[w,m]);return(0,Sl.jsxs)(Sl.Fragment,{children:[g&&f&&"import_handler"in f&&(0,Sl.jsx)(FG.DropZone,{onFilesDrop:A=>{let _=A,O=n?.media_type;if(O){let T=Array.isArray(O)?O:O.split(",");_=A.filter(N=>T.some(I=>N.type===I||N.type.startsWith(I.replace("*",""))))}_.length>0&&typeof f.import_handler=="string"&&import(f.import_handler).then(T=>{hde(T)&&T.default(p,_)}).catch(T=>{console.error("Error loading import handler:",T)})},label:(0,vv.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,Sl.jsx)(a,{data:v??[],fields:k,view:h??HG,actions:P,defaultLayouts:{pickerGrid:{}},onChangeView:M,isLoading:!m||!C||y,paginationInfo:{totalItems:R??0,totalPages:S??0},selection:d,onChangeSelection:c,getItemId:yde,itemListLabel:i})]})}var ar,Vc,vv,FG,Sv,Sl,bde,xde,yde,HG,vde,jG,zG=u(()=>{"use strict";ar=l(B(),1),Vc=l(yt(),1),vv=l(Ie(),1),FG=l(rt(),1),Sv=l(Pe(),1);BG();Sl=l(E(),1);bde=mde(Vc.privateApis),xde=bde.useEntityRecordsWithPermissions,yde=e=>e.id.toString(),HG={type:"pickerGrid",page:1,search:""};vde=(0,ar.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,Sl.jsx)(wde,{...o,usePostFields:e,DataViewsPicker:t})}}}),jG=vde});var UG=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function rT({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,_v.useState)(!1),a=(0,YG.useRegistry)(),d=(0,_v.useMemo)(()=>r?Array.isArray(r)?r.map(c=>c.toString()):[r.toString()]:[],[r]);return(0,as.jsxs)(as.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,as.jsx)(Ap.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,qm.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,as.jsx)(Ap.FormFileUpload,{accept:n?n.map(c=>`${c}/*`).join(","):"*",onChange:c=>{let p=c.target.files;if(p){let f=Array.from(p);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(a,f)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,qm.__)("Failed to load media uploader.","spacepress-admin");a.dispatch(KG.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:c})=>(0,as.jsx)(Ap.Button,{icon:m5,onClick:c,children:(0,qm.__)("Upload","spacepress-admin")})}),children:(0,as.jsx)($G.Suspense,{fallback:null,children:(0,as.jsx)(jG,{currentSelection:d,onSelect:c=>{t(Array.isArray(c)?c.map(WG):WG(c)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,qm.__)("Media list","spacepress-admin")})})})]})}var $G,GG,Ap,_v,qG,qm,YG,KG,as,Sde,WG,kv=u(()=>{"use strict";$G=l(B(),1),GG=l(Ta(),1),Ap=l(rt(),1),_v=l(Ne(),1),qG=l(VG(),1),qm=l(Ie(),1);Ge();YG=l(Pe(),1),KG=l(bo(),1);zG();UG();as=l(E(),1),Sde=e=>({...(0,qG.transformAttachment)(e),type:e.media_type}),WG=e=>Sde(e);(0,GG.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>rT,10)});import{useEntityValidity as _de}from"@spacepress-admin/admin-toolkit";import{useParams as XG}from"@wordpress/route";function kde(){let e=XG({from:"/collections/$collection/$slug",shouldThrow:!1}),t=XG({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Op.useSelect)(i=>{let s=i(Ym.store),a=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:a,postType:d,creating:!!a&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,Bc.jsx)(ls.Suspense,{fallback:null,children:(0,Bc.jsx)(Cde,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function Rde({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:a,Loading:d,allowed:c,bootstrap:p,collectionSpec:f,defaults:m,fromNative:g,toNative:h,useLoad:w,object:b,map:x}=r,[y]=(0,ls.useState)(()=>new i),{setIsEntityValid:k}=_de(),{lockPostSaving:v,unlockPostSaving:R,lockPostAutosaving:S,unlockPostAutosaving:C}=(0,Op.useDispatch)(Ym.store),P=w(()=>f(e),[e]),{base:M,edited:A,pending:_}=(0,Op.useSelect)(D=>{let H=D(iT.store);return{base:H.getEntityRecord("postType",t,n),edited:H.getEditedEntityRecord("postType",t,n),pending:H.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:O}=(0,Op.useDispatch)(iT.store),{record:T,values:N,omit:I}=(0,ls.useMemo)(()=>{let D=M&&A&&{...A,meta:{...x(b(M).meta??{}),...x(b(A).meta??{})}},H=P.kind==="ready"&&D?g(P.value,D):void 0;if(!o&&P.kind==="ready"&&H){let{role:U}=p(),W=m(P.value.columns,z=>c(z.create,U)),K=g(P.value,_??{});for(let[z,G]of Object.entries(W))H[z]==null&&!(z in K)&&(H[z]=G)}let V=P.kind==="ready"?[P.value.primaryKey,P.value.title??"",P.value.content??"",P.value.slug??"","status","publishedAt"]:[];return{record:D,values:H,omit:V}},[P,M,A,_,o,c,p,m,g,x,b]),L=a(P.kind==="ready"&&N?{fields:P.value.columns,values:N,objects:y,omit:I,editing:o}:void 0),j=L.valid;return(0,ls.useEffect)(()=>{let D=`spacepress-fields:${e}/${n}`;return k(j),j||(v(D),S(D)),()=>{R(D),C(D),k(!0)}},[j,e,n,k,v,R,S,C]),T?(0,Bc.jsx)(Ym.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:P.kind!=="ready"?(0,Bc.jsx)(d,{state:P}):(0,Bc.jsx)(s,{fields:P.value.columns,editing:o,values:N??{},objects:y,jsonDrafts:L,omit:I,onChange:(D,H)=>{let V=h(P.value,{[D]:H});O("postType",t,n,{...V,...V.meta?{meta:{...x(b(_??{}).meta??{}),...b(V.meta??{})}}:{}})}})}):null}var ls,ZG,Ym,Op,iT,Bc,Cde,JG=u(()=>{"use strict";ls=l(B(),1),ZG=l(qE(),1),Ym=l($r(),1),Op=l(Pe(),1),iT=l(yt(),1),Bc=l(E(),1);Cde=(0,ls.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,Bc.jsx)(Rde,{...n,collection:o,schemaMod:e})}}});(0,ZG.registerPlugin)("spacepress-admin-content-fields",{render:kde})});import{unlock as Ede}from"@spacepress-admin/admin-toolkit";var QG,eq=u(()=>{"use strict";QG=l(Ta(),1);(0,QG.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=Ede(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});import{unlock as nq}from"@spacepress-admin/admin-toolkit";function sq({postId:e,current:t}){let n=(0,Lp.useSelect)(r=>{let i=r(Rv.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=nq((0,Lp.useDispatch)(Rv.store));return(0,yo.jsx)(Lo.DropdownMenu,{icon:KR,label:(0,En.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,yo.jsx)(Lo.MenuGroup,{label:(0,En.sprintf)((0,En.__)("Current build %s","spacepress-admin"),t),children:(0,yo.jsx)(cq,{path:Tde(e),infoOf:iq,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function aq(){return(0,Lp.useSelect)(t=>{let{getCurrentRevision:n}=nq(t(Rv.store));return n()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,yo.jsx)(Lo.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,En.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function lq({id:e,name:t}){let{createInfoNotice:n}=(0,Lp.useDispatch)(rq.store),o=i=>!tq(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(tq(i))),n((0,En.sprintf)((0,En.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,yo.jsx)(Lo.DropdownMenu,{icon:RR,label:(0,En.sprintf)((0,En.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,yo.jsx)(Lo.MenuGroup,{label:(0,En.__)("Bring back text from","spacepress-admin"),children:(0,yo.jsx)(cq,{path:Pde(e),isDisabled:o,infoOf:s=>s.textGone?(0,En.__)("Its text is no longer stored","spacepress-admin"):o(s)?(0,En.__)("Made for earlier code","spacepress-admin"):s.versionId?iq(s):void 0,onChoose:s=>{i(),r(s)}})})})}function cq({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,Km.useState)(null),[s,a]=(0,Km.useState)(!1);return(0,Km.useEffect)(()=>{let d=new AbortController;return(0,oq.default)({path:e,signal:d.signal}).then(c=>{d.signal.aborted||(Array.isArray(c)?i(c):a(!0))}).catch(()=>{d.signal.aborted||a(!0)}),()=>d.abort()},[e]),s?(0,yo.jsx)(Lo.MenuItem,{disabled:!0,children:(0,En.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,yo.jsx)(yo.Fragment,{children:r.map(d=>(0,yo.jsx)(Lo.MenuItem,{disabled:n(d),info:t(d),onClick:()=>o(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,yo.jsx)(Lo.MenuItem,{disabled:!0,children:(0,En.__)("No saved revisions yet.","spacepress-admin")}):(0,yo.jsx)(Lo.Spinner,{})}var Km,oq,Lo,Lp,Rv,En,rq,yo,iq,Tde,Pde,tq,Cv=u(()=>{"use strict";Km=l(B(),1),oq=l(ao(),1),Lo=l(rt(),1),Lp=l(Pe(),1),Rv=l($r(),1),En=l(Ie(),1);Ge();rq=l(bo(),1),yo=l(E(),1),iq=({versionId:e})=>e?(0,En.sprintf)((0,En.__)("Build %s","spacepress-admin"),e):(0,En.__)("Build unknown","spacepress-admin"),Tde=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",Pde=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",tq=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var oa=u(()=>{"use strict"});var Nde,HKe,_l=u(()=>{"use strict";oa();Nde=new Map([["published","publish"],["scheduled","future"]]),HKe=new Map([...Nde].map(([e,t])=>[t,e]))});var uq,Mde,kl=u(()=>{"use strict";uq=l(E(),1),Mde=l(B(),1)});var fq,Dp,WKe,Hc=u(()=>{"use strict";fq=l(E(),1),Dp=l(B(),1);_l();kl();WKe=(0,Dp.createContext)(null)});function xn(e,t="default",n){return{...Ade[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var Ade,mi=u(()=>{"use strict";Ade={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var mq,gq,YKe,lT=u(()=>{"use strict";mq=l(E(),1),gq=l(B(),1);mi();YKe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var dT,ra,rXe,pT=u(()=>{"use strict";dT=l(E(),1),ra=l(B(),1);mi();_l();oa();Hc();lT();kl();rXe=(0,ra.createContext)(null)});function uT(e,t){return t?t.kind==="text"?ia(e).trim()?[ia(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>uT(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>uT(e[n],o)):[]:[]}function Pv(e,t,n,o){let r=e.map(s=>({title:s.some(a=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[a]?.label??"")),alt:s.every(a=>t[a]?.kind==="media"||/ alt$/i.test(t[a]?.label??"")),text:s.flatMap(a=>uT(n[a],t[a])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r.find(s=>!s.alt)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i&&!s.alt&&s.text!==i?.text)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function Bde({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,a=Array.isArray(n)?n:[],d=t.item??{kind:"text"},c=f=>{let m=a.slice();f(m),r(e,m)},p=(f,m)=>c(g=>g.splice(m,0,...g.splice(f,1)));return(0,Te.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Te.jsx)("legend",{children:t.label}),a.map((f,m)=>{let g=`${e}.${m}`,h=`${t.label??"Item"} ${m+1}`,w=s===g||s?.startsWith(g+".");return(0,Te.jsxs)("div",{className:"sp-ui-content-item","data-active":w||void 0,children:[(0,Te.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Te.jsx)("span",{children:m+1}),(0,Te.jsx)(at,{...xn("ghost","compact"),icon:Vr,label:`Move ${h} up`,disabled:m===0,onClick:()=>p(m,m-1)}),(0,Te.jsx)(at,{...xn("ghost","compact"),icon:Gi,label:`Move ${h} down`,disabled:m===a.length-1,onClick:()=>p(m,m+1)}),(0,Te.jsx)(at,{...xn("ghost","compact"),icon:Us,label:`Duplicate ${h}`,onClick:()=>c(b=>b.splice(m+1,0,structuredClone(f)))}),(0,Te.jsx)(at,{...xn("ghost","compact"),icon:hc,label:`Remove ${h}`,disabled:a.length<=(t.minItems??0),onClick:()=>c(b=>b.splice(m,1))})]}),(0,Te.jsx)(mT,{...o,path:g,field:{...d,label:d.label||h},value:f,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,Te.jsxs)(Jn,{...xn("secondary","compact"),onClick:()=>c(f=>f.push(i(d))),children:[(0,Te.jsx)(Jn.Icon,{icon:fc})," Add"]})]})}function fT(e){if(!e.trim())return;let t=Number(e);return Number.isFinite(t)?t:void 0}function mT({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:a,activePath:d}=i,c=t.label||e,p={label:c,onFocus:()=>i.onFocusField?.(e),hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Te.jsx)(Bde,{...i,path:e,field:t,value:n});case"object":return(0,Te.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":c,children:Object.entries(t.fields??{}).map(([f,m])=>(0,Te.jsx)(mT,{...i,path:`${e}.${f}`,field:{...m,label:m.label||f},value:n?.[f],required:t.required?.includes(f)},f))});case"boolean":return(0,Te.jsx)($E,{onFocus:p.onFocus,label:c,checked:!!n,onCheckedChange:f=>s(e,f)});case"choice":{let f=(t.options??[]).map(h=>({label:h,value:h})),m=o?f:[{label:"Not set",value:null},...f],g=ia(n)||(o?t.options?.[0]:null)||null;return(0,Te.jsx)(_z,{...p,items:m,value:m.find(h=>h.value===g)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,Te.jsxs)("div",{className:"sp-ui-content-media",children:[a({value:ia(n),label:c,onSelect:f=>s(e,f)}),(0,Te.jsx)(Pm,{...p,label:`${c} address`,value:ia(n),onValueChange:f=>s(e,f)})]});case"number":return(0,Te.jsx)(Pm,{...p,type:"number",value:ia(n),onValueChange:f=>s(e,fT(f))});case"url":return(0,Te.jsx)(Pm,{...p,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:ia(n),onValueChange:f=>s(e,f)});default:return(0,Te.jsx)(GE,{...p,rows:1,value:ia(n),onValueChange:f=>s(e,f),onKeyDown:f=>{f.key==="Enter"&&!f.nativeEvent.isComposing&&f.preventDefault()}})}}function Hde({keys:e,label:t,values:n,onChange:o,activePath:r,onFocusField:i}){let s=(0,wo.useId)();return(0,Te.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Te.jsx)("span",{id:s,className:"sp-ui-content-label",children:t}),(0,Te.jsx)(ci,{role:"group","aria-labelledby":s,children:(0,Te.jsx)("span",{className:"sp-ui-content-parts",children:e.map((a,d)=>(0,Te.jsx)("textarea",{rows:1,onFocus:()=>i?.(a),value:ia(n[a]),"data-active":r===a||void 0,"aria-label":`${t}, part ${d+1} of ${e.length}`,onChange:c=>o(a,c.target.value),onKeyDown:c=>{c.key==="Enter"&&!c.nativeEvent.isComposing&&c.preventDefault()}},a))})})]})}function Fde({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(a=>t[a]?.kind==="text"&&!/ alt$/i.test(t[a]?.label??"")),s=i.length>1;return(0,Te.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Te.jsx)(Hde,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(a=>t[a]&&!(s&&i.includes(a))).map(a=>(0,Te.jsx)(mT,{...r,path:a,field:t[a],value:n[a],required:o?.includes(a)},a))]})}function jde(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,a=n.at(-1);a&&a.shared?.id===s?.id&&a.shared?.name===s?.name?r?a.lines.at(-1).push(i):a.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function zde({shared:e,actions:t,children:n}){let o=(0,wo.useId)(),{where:r,pages:i}=e.all??e;return(0,Te.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,Te.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,Te.jsx)(ut,{icon:uw,size:20}),(0,Te.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,Te.jsxs)("details",{children:[(0,Te.jsx)("summary",{children:r}),(0,Te.jsx)("ul",{children:i.map(s=>(0,Te.jsx)("li",{children:s},s))})]}):(0,Te.jsx)("p",{children:r})]}),n]})}function Iv({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onFocusField:a,onReveal:d,createItem:c,renderMedia:p,renderShared:f}){let m=(0,wo.useMemo)(()=>{let A=(t??[]).map(T=>T.map(N=>N.filter(I=>e[I])).filter(N=>N.length)).filter(T=>T.length),_=new Set(A.flat(2)),O=Object.keys(e).filter(T=>!_.has(T)).map(T=>[T]);return O.length?[...A,O]:A},[e,t]),[g,h]=(0,wo.useState)(null),[w,b]=(0,wo.useState)(""),x=(0,wo.useRef)(null),y=(0,wo.useRef)(null),k=m.length<2,v=k?0:g;(0,wo.useEffect)(()=>{i?.path===null&&h(null);let A=i?.path;if(!A)return;let _=m.findIndex(O=>O.flat().includes(Vde(A)));_>=0&&h(_)},[i,m]),(0,wo.useEffect)(()=>{let A=i&&x.current?.querySelector("[data-active]");A&&!A.contains(A.ownerDocument.activeElement)&&A.scrollIntoView?.({block:a?"center":"nearest"})},[i,v]),(0,wo.useEffect)(()=>{y.current&&(x.current?.querySelector(y.current)?.focus(),y.current=null)},[v]);let R=r?.map(A=>(0,Te.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",A," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},A));if(!m.length)return R?.length?(0,Te.jsx)("div",{className:"sp-ui-content",children:R}):null;let S={onChange:s,onFocusField:a,createItem:c,renderMedia:p,activePath:i?.path??void 0},C=(0,Te.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function P(A){h(A),d?.(m[A].flat())}if(v===null||!m[v]){let A=w.trim().toLowerCase(),_=m.map((O,T)=>({index:T,shared:O.flat().every(N=>e[N]?.shared)&&O.flat().some(N=>!e[N].shared.alone),...Pv(O,e,o,T)})).filter(O=>O.search.includes(A));return(0,Te.jsxs)("div",{ref:x,className:"sp-ui-content",children:[R,C,m.length>8&&(0,Te.jsx)(Dw,{"aria-label":"Search page content",placeholder:"Search",value:w,onValueChange:b}),(0,Te.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:_.map(O=>(0,Te.jsx)("li",{children:(0,Te.jsxs)("button",{type:"button","data-section":O.index,onClick:()=>{y.current="h2",P(O.index)},children:[(0,Te.jsx)("span",{children:O.title}),O.shared&&(0,Te.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,Te.jsx)(ut,{icon:uw,size:20})}),O.summary&&(0,Te.jsx)("small",{children:O.summary})]})},O.index))}),!_.length&&(0,Te.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let M=m[v];return(0,Te.jsxs)("div",{ref:x,className:"sp-ui-content",children:[R,C,!k&&(0,Te.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Te.jsx)(at,{...xn("ghost","compact"),icon:uc,label:"All sections",onClick:()=>{y.current=`[data-section="${v}"]`,h(null)}}),(0,Te.jsx)("h2",{tabIndex:-1,children:Pv(M,e,o,v).title}),(0,Te.jsx)(at,{...xn("ghost","compact"),icon:Vr,label:"Previous section",disabled:v===0,onClick:()=>P(v-1)}),(0,Te.jsx)(at,{...xn("ghost","compact"),icon:Gi,label:"Next section",disabled:v===m.length-1,onClick:()=>P(v+1)})]}),(0,Te.jsx)("div",{className:"sp-ui-content-fields",children:jde(M,e).map(A=>{let _=A.lines.map(O=>(0,Te.jsx)(Fde,{...S,keys:O,fields:e,values:o,required:n},O[0]));return A.shared?(0,Te.jsx)(zde,{shared:A.shared,actions:f?.(A.shared),children:_},A.lines[0][0]):_})},v)]})}var Te,wo,Vde,ia,bq=u(()=>{"use strict";Te=l(E(),1);Gt();Ge();wo=l(B(),1);mi();Vde=e=>e.split(".")[0],ia=e=>typeof e=="string"||typeof e=="number"?String(e):""});var gT,Jm,Nv=u(()=>{"use strict";gT=l(E(),1),Jm=l(B(),1);mi();_l();oa();lT();pT();Hc();kl()});var hT=u(()=>{"use strict";oa()});var bT,Qm,LXe,wq=u(()=>{"use strict";bT=l(E(),1),Qm=l(B(),1);mi();hT();_l();oa();Hc();kl();LXe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var xT,Jde,yT=u(()=>{"use strict";xT=l(E(),1),Jde=l(B(),1);_l();oa();Nv();mi();hT();Hc();kl()});var wT,Mv,vq=u(()=>{"use strict";wT=l(E(),1),Mv=l(B(),1);mi();_l();oa();Nv();yT();Hc();kl()});var Sq,_q=u(()=>{"use strict";Sq=l(E(),1);mi();kl()});var kq,Rq=u(()=>{"use strict";kq=l(E(),1);mi()});var vT=u(()=>{"use strict";oa();_l();Hc();mi();pT();bq();Nv();wq();vq();yT();_q();Rq()});var en=bt((kZe,Cq)=>{"use strict";Cq.exports=window.wp.blockEditor});var Av,Qde,ST,Hn,cs=u(()=>{"use strict";Av=l(B(),1),Qde={on:!1,available:!1,body:null,data:!1,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:null,setWhole:()=>{},notesRoom:null},ST=(0,Av.createContext)(Qde),Hn=()=>(0,Av.useContext)(ST)});function Vv(e,t,n){if(!t.url)return t.alt||n.alt;if(sa(t.url)===sa(n.url))return t.alt;let o=Nq.get(sa(t.url));return t.alt&&t.alt===o?n.alt:(Ov(e,t.alt===n.alt?void 0:{url:n.url,alt:t.alt,suggestion:n.alt}),t.alt)}function Mq({at:e,url:t,alt:n,describe:o}){let r=(0,gi.useSyncExternalStore)(s=>(kT.add(s),()=>kT.delete(s)),()=>_T.get(e));if(!r||r.url!==t||r.alt!==n)return null;let{suggestion:i}=r;return(0,ht.jsxs)("div",{className:"studio-ask",role:"group","aria-label":(0,tn.__)("Description of the new picture","spacepress-admin"),children:[(0,ht.jsx)("p",{role:"status",children:n?(0,tn.sprintf)((0,tn.__)("\u201C%s\u201D was written for the picture before this one.","spacepress-admin"),n):(0,tn.__)("The picture before this one had no description, as decoration has none.","spacepress-admin")}),(0,ht.jsxs)("div",{children:[i&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Ov(e),o(i)},children:(0,tn.sprintf)((0,tn.__)("Use \u201C%s\u201D","spacepress-admin"),i)}),n&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Ov(e),o("")},children:(0,tn.__)("Clear it","spacepress-admin")}),(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>Ov(e),children:n?(0,tn.__)("Keep it","spacepress-admin"):(0,tn.__)("Leave it empty","spacepress-admin")})]})]})}function Eq(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function tpe(e){let[t,n]=(0,gi.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>Eq(r.contentDocument,window.location.origin))),[o]=(0,gi.useState)(e);return(0,gi.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,epe).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?Eq(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function Bv({value:e,of:t,choose:n,back:o}){let r=tpe(Hn().links),[i,s]=(0,gi.useState)(!1),{createErrorNotice:a}=(0,Dv.useDispatch)(Iq.store),{library:d,upload:c}=(0,Dv.useSelect)(g=>({library:g(Tq.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:g(Pq.store).getSettings().mediaUpload}),[]);(0,gi.useEffect)(()=>{for(let g of d??[])Nq.set(sa(g.source_url),g.alt_text??"")},[d]);let p=(0,gi.useMemo)(()=>{let g=new Map;for(let h of d??[])g.set(sa(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...r.map(h=>[sa(h.url),g.get(sa(h.url))??h]),...g]).values())},[r,d]),f=e&&sa(e);function m(g){!g?.length||!c||(s(!0),c({allowedTypes:["image"],filesList:g,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(s(!1),n({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{s(!1),a((typeof h=="string"?h:h.message)||(0,tn.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,ht.jsxs)("div",{className:"studio-pictures",children:[(0,ht.jsxs)("header",{children:[(0,ht.jsx)("button",{type:"button",className:"studio-tool","aria-label":(0,tn.__)("Back","spacepress-admin"),onClick:o,children:(0,ht.jsx)(Lv.Icon,{icon:qi,size:18})}),(0,ht.jsx)("h2",{children:(0,tn.__)("Pictures","spacepress-admin")}),c&&(0,ht.jsx)(Lv.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:i,onChange:g=>m(g.currentTarget.files),children:i?(0,tn.__)("Uploading","spacepress-admin"):(0,tn.__)("Upload","spacepress-admin")})]}),t&&(0,ht.jsx)(Mq,{...t,url:e}),(0,ht.jsx)("ul",{children:p.map(({thumb:g,...h})=>(0,ht.jsx)("li",{children:(0,ht.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":sa(h.url)===f,onClick:()=>n(h),children:(0,ht.jsx)("img",{src:g,alt:"",loading:"lazy"})})},h.url))}),!p.length&&d!==null&&(0,ht.jsx)("p",{className:"studio-hint",children:(0,tn.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function eg({at:e,url:t,alt:n,replace:o,remove:r,describe:i}){return(0,ht.jsxs)(ht.Fragment,{children:[t&&(0,ht.jsx)("div",{className:"studio-picture",children:(0,ht.jsx)("img",{src:t,alt:""})}),(0,ht.jsxs)("div",{className:"studio-pair",children:[(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:o,children:t?(0,tn.__)("Replace","spacepress-admin"):(0,tn.__)("Choose picture","spacepress-admin")}),t&&r&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:r,children:(0,tn.__)("Remove","spacepress-admin")})]}),e&&i&&(0,ht.jsx)(Mq,{at:e,url:t,alt:n??"",describe:i}),t&&i&&(0,ht.jsxs)("label",{className:"studio-row",children:[(0,ht.jsx)("span",{children:(0,tn.__)("Describe","spacepress-admin")}),(0,ht.jsx)("input",{type:"text",value:n??"",placeholder:(0,tn.__)("What it shows","spacepress-admin"),onChange:s=>i(s.target.value)})]})]})}var gi,Lv,Tq,Dv,Pq,tn,Iq,ht,_T,kT,Ov,Nq,sa,epe,RT=u(()=>{"use strict";gi=l(B(),1),Lv=l(rt(),1),Tq=l(yt(),1),Dv=l(Pe(),1),Pq=l(en(),1),tn=l(Ie(),1);Ge();Iq=l(bo(),1);cs();ht=l(E(),1),_T=new Map,kT=new Set,Ov=(e,t)=>{t?_T.set(e,t):_T.delete(e);for(let n of kT)n()},Nq=new Map,sa=e=>URL.canParse(e,window.location.origin)?new URL(e,window.location.origin).pathname:e;epe=12});function Vp({label:e,className:t,children:n}){return(0,Do.jsx)("div",{role:"group","aria-label":e,className:ee("studio-pill",t),children:n})}function aa({label:e,value:t,options:n,onChange:o,className:r}){return(0,Do.jsx)("div",{role:"group","aria-label":e,className:ee("studio-segments",r),children:n.map(i=>(0,Do.jsx)("button",{type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var Aq,Hv,Do,Oq,Lq,Dq,gt,ds=u(()=>{"use strict";Aq=l(B(),1);Me();Hv=l(rt(),1),Do=l(E(),1),Oq=(0,Do.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Do.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),Lq=(0,Do.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Do.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),Dq=(0,Do.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Do.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),gt=(0,Aq.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...a},d){return(0,Do.jsx)(Hv.Tooltip,{text:n,delay:500,children:(0,Do.jsxs)("button",{ref:d,type:"button",...a,className:ee("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,Do.jsx)(Hv.Icon,{icon:t,size:o}),s]})})})});function Vq({fields:e,values:t,sections:n,inline:o},r){let i=o.alt?.(e,r);if(i)return i;let s=n?.flat().find(p=>p.includes(r))?.filter(p=>e[p]?.kind==="text"&&/ alt$/i.test(e[p].label??""))??[];if(s.length===1)return s[0];let a=r.split(".").slice(0,-1).join("."),d=a?o.field(e,a)?.fields:e,c=Object.entries(d??{}).filter(([p,f])=>f.kind==="text"&&/^(alt|description|describe)$/i.test(p)&&typeof o.get(t,[a,p].filter(Boolean).join("."))!="object");return c.length===1?[a,c[0][0]].filter(Boolean).join("."):null}function Bq({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,vo.__)("On","spacepress-admin"),a=(0,vo.__)("Off","spacepress-admin"),d=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:a}]:(t.options??[]).map(f=>({value:f,label:f})),c=t.kind==="boolean"?n?"true":"":String(n||d[0]?.value),p=f=>o(t.kind==="boolean"?!!f:f);return(0,qe.jsxs)("div",{className:"studio-row",children:[(0,qe.jsx)("span",{"aria-hidden":"true",children:r}),(0,qe.jsx)("div",{children:d.length<=3?(0,qe.jsx)(aa,{label:r,value:c,onChange:p,options:d.map(f=>({...f,content:f.label}))}):(0,qe.jsx)("select",{"aria-label":r,value:c,onChange:f=>p(f.target.value),children:d.map(f=>(0,qe.jsx)("option",{value:f.value,children:f.label},f.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,qe.jsxs)("label",{className:"studio-row is-tall",children:[(0,qe.jsx)("span",{children:r}),(0,qe.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,qe.jsxs)("label",{className:"studio-row",children:[(0,qe.jsx)("span",{children:r}),(0,qe.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?fT(s.target.value):s.target.value)})]})}function npe({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,qe.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,qe.jsxs)("header",{children:[(0,qe.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,qe.jsxs)("details",{children:[(0,qe.jsx)("summary",{children:n}),(0,qe.jsx)("ul",{children:o.map(r=>(0,qe.jsx)("li",{children:r},r))})]}):(0,qe.jsx)("p",{children:n})]})}function ope({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(p=>/^\d+$/.test(p));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),{inline:s}=t,a=s.get(t.values,r);if(!Array.isArray(a)||!(i in a))return null;let d=s.field(t.fields,r)?.minItems??0,c=p=>t.onChange(r,p);return(0,qe.jsxs)("div",{className:"studio-row",children:[(0,qe.jsx)("span",{"aria-hidden":"true",children:(0,vo.sprintf)((0,vo.__)("Item %1$d of %2$d","spacepress-admin"),i+1,a.length)}),(0,qe.jsxs)("div",{role:"group","aria-label":(0,vo.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,qe.jsx)(gt,{icon:Vr,label:(0,vo.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>c(s.move(a,i,-1))}),(0,qe.jsx)(gt,{icon:Gi,label:(0,vo.__)("Move item down","spacepress-admin"),disabled:i===a.length-1,onClick:()=>c(s.move(a,i,1))}),(0,qe.jsx)(gt,{icon:Us,label:(0,vo.__)("Duplicate item","spacepress-admin"),onClick:()=>c(s.add(a,structuredClone(a[i]),i))}),(0,qe.jsx)(gt,{icon:hc,label:(0,vo.__)("Remove item","spacepress-admin"),disabled:a.length<=d,onClick:()=>c(s.remove(a,i))})]})]})}function jq(e){let{body:t,inline:n,active:o,fields:r,values:i,onChange:s,...a}=e,{data:d,setField:c,whole:p,setWhole:f}=Hn(),m=(0,Fq.useRegistry)(),g=p==="all"?null:o,[h,w]=(0,la.useState)(null),[b,x]=(0,la.useState)(!1),y=(0,la.useRef)(o);(0,la.useEffect)(()=>{y.current!==o&&(w(null),x(!1),f(null)),y.current=o},[o,f]);let k=g?.path??null,v=k?n.field(r,k):void 0,R=v&&v.kind!=="list"&&v.kind!=="object"?v:void 0,S=R&&p!=="section"?R.label??null:null,C=(e.sections?.length??0)>1?e.sections.findIndex(D=>D.flat().includes(k?.split(".")[0]??"")):-1,P=C<0?void 0:Pv(e.sections[C],r,i,C).title;(0,la.useEffect)(()=>(c(S===null?null:{label:S,section:P}),()=>c(null)),[c,S,P]),(0,la.useEffect)(()=>{if(!k||!t)return;let D=CSS.escape(k),H=m.select(Hq.store).getSelectedBlockClientId();if(!H)return;let V=`[data-block="${CSS.escape(H)}"]`,U=()=>{let K=t.querySelectorAll(`${V} :is([data-sp-edit-media="${D}"], [data-sp-edit="${D}"], [data-sp-edit-url="${D}"])`),z=K.length===1?K[0]:null;z&&!z.hasAttribute("data-studio-chosen")&&z.setAttribute("data-studio-chosen","")};U();let W=new MutationObserver(U);return W.observe(t,{childList:!0,subtree:!0}),()=>{W.disconnect();for(let K of t.querySelectorAll("[data-studio-chosen]"))K.removeAttribute("data-studio-chosen")}},[k,t,m]);let M=D=>window.location.search+D,A=D=>String(n.get(i,D)??""),_=h&&Vq(e,h.path);if(h)return(0,qe.jsx)(Bv,{value:A(h.path)||h.value,back:()=>w(null),of:_?{at:M(h.path),alt:A(_),describe:D=>s(_,D)}:void 0,choose:({url:D,alt:H})=>{let V=_&&Vv(M(h.path),{url:A(h.path),alt:A(_)},{url:D,alt:H});if(!_||V===A(_))return h.choose(D);let U=h.path.split(".").slice(0,-1).join("."),W=K=>K.split(".").at(-1);if(U)return s(U,{...n.get(i,U),[W(h.path)]:D,[W(_)]:V});m.batch(()=>{s(h.path,D),s(_,V)})}});let O=(D,H,V)=>w({path:V,choose:H,value:D}),T=(0,qe.jsx)(Iv,{...a,onFocusField:d?a.onFocusField:void 0,onReveal:d?void 0:a.onReveal,active:g,fields:r,values:i,onChange:s,renderMedia:({value:D,label:H,onSelect:V})=>(0,qe.jsx)(eg,{url:D||void 0,replace:()=>O(D,V,H)})}),N=Object.entries(r).filter(([D,H])=>(H.kind==="choice"||H.kind==="boolean")&&D!==k),I=Object.keys(r).length-(R?1:N.length);if(d||p==="section"&&R||!R&&(g?.path===null||(e.sections?.length??0)>1))return T;let L=k&&R?.kind==="media"?Vq(e,k):null,j=k&&R?.kind==="media"?String(n.get(i,k)??""):"";return(0,qe.jsxs)(qe.Fragment,{children:[e.held?.length?(0,qe.jsx)("p",{className:"studio-hint",children:(0,vo.sprintf)((0,vo.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,k&&R&&(R.kind==="media"?(0,qe.jsx)(eg,{at:M(k),url:j||void 0,alt:L?String(n.get(i,L)??""):void 0,replace:()=>O(j,D=>s(k,D),k),remove:()=>s(k,""),describe:L?D=>s(L,D):void 0}):(0,qe.jsx)(Bq,{path:k,field:R,value:n.get(i,k),change:D=>s(k,D)})),k&&(0,qe.jsx)(ope,{path:k,props:e}),R?.shared&&!R.shared.alone&&(0,qe.jsx)(npe,{shared:R.shared,children:e.renderShared?.(R.shared)}),!R&&N.map(([D,H])=>(0,qe.jsx)(Bq,{path:D,field:H,value:i[D],change:V=>s(D,V)},D)),I>0&&(0,qe.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":b,onClick:()=>x(!b),children:b?(0,vo.__)("Hide other fields","spacepress-admin"):(0,vo.__)("All fields of this section","spacepress-admin")}),b&&T]})}var la,Hq,Fq,vo,qe,zq=u(()=>{"use strict";la=l(B(),1);vT();Hq=l(en(),1),Fq=l(Pe(),1),vo=l(Ie(),1);Ge();cs();RT();ds();qe=l(E(),1)});function spe(e){let{on:t,body:n}=Hn(),o={...e,renderMedia:rpe,renderShared:ipe};return t&&window.spInline?(0,lr.jsx)(jq,{...o,inline:window.spInline,body:n}):(0,lr.jsx)(Iv,{...o})}var jv,CT,Fv,Uq,Wq,lr,rpe,ipe,$q=u(()=>{"use strict";vT();jv=l(en(),1),CT=l(Ta(),1),Fv=l(Ie(),1),Uq=l(Pe(),1),Wq=l($r(),1);Gt();Cv();zq();cs();lr=l(E(),1),rpe=({value:e,onSelect:t})=>(0,lr.jsxs)(lr.Fragment,{children:[e&&(0,lr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,lr.jsx)(jv.MediaUploadCheck,{children:(0,lr.jsx)(jv.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,lr.jsx)(Jn,{...xn("secondary","compact"),onClick:n,children:e?(0,Fv.__)("Replace image","spacepress-admin"):(0,Fv.__)("Choose image","spacepress-admin")})})})]}),ipe=({id:e,name:t})=>e?(0,lr.jsx)(lq,{id:e,name:t},e):null;(0,CT.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,Uq.select)(Wq.store).getCurrentPostType()==="sp_tsx_page"?(0,Fv.__)("Content","spacepress-admin"):e);(0,CT.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,lr.jsx)(spe,{...t}))});function Gq(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function ape(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),Gq(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),Gq(r,i),o.append(i)}return o}function zv(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function Xq(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return ape(e,n);if(!Kq.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let a=zv(n.getAttribute("src"));if(!a&&!n.hasAttribute("data-sp-image-field"))return null;a?r.setAttribute("src",a):r.hidden=!0;for(let d of["alt","width","height"]){let c=n.getAttribute(d);c&&r.setAttribute(d,c)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let a of Array.from(n.childNodes)){let d=Xq(e,a);d&&r.append(d)}return r}function Zq(e){return Array.from(e.attributes).filter(({name:t})=>lpe.test(t))}function qq(e,t,n=!0){let o=new Set,r=new Map;for(let d of t)for(let{name:c,value:p}of Zq(d))c==="class"?d.classList.forEach(f=>o.add(f)):c.startsWith("data-")&&!e.hasAttribute(c)&&r.set(c,p);let i=Array.from(o).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,c)=>e.setAttribute(c,d)),n&&(e.dataset.spNested="");let a=new MutationObserver(s);return a.observe(e,{attributeFilter:["class"]}),()=>{a.disconnect(),e.classList.remove(...i),r.forEach((d,c)=>e.removeAttribute(c)),delete e.dataset.spNested}}function ET(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function Yq(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let a=e.querySelector(t);a&&(r?.(),o=a,r=n(a))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function TT(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:a=0,focusNode:d,focusOffset:c=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,a,d,c)}function cpe(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function dpe(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),a=new Set;for(let c=r[0].parentElement;c;c=c.parentElement)a.add(c);function d(c,p){for(let f of Array.from(c.childNodes))if(f===r[0])p.append(s);else if(a.has(f)){let m=f,g=e.createElement(Kq.has(m.localName)?m.localName:"div");for(let{name:h,value:w}of Zq(m))g.setAttribute(h,w);p.append(g),d(m,g)}else if(!n){let m=Xq(e,f);m&&p.append(m)}}return d(o.content,i),{root:i,page:s}}function ppe(e,t,n,o){let r=e.ownerDocument,i=dpe(r,t,n);if(!i)return;let{root:s,page:a}=i,d=[a],c=s.querySelectorAll("h1[data-sp-title]"),p=c.length===1?c[0]:null,f=r.createElement("div");f.hidden=!0,p?p.replaceWith(f):a.before(f),d.push(f);let m=ET(f,s),g=ET(a,s),h=[];if(o)for(let v of s.querySelectorAll("[data-sp-image-field]")){let R=v.dataset.spImageField;if(!R||!Object.hasOwn(o.fields,R))continue;let S=r.createElement("span");S.style.display="contents",v.replaceWith(S),h.push({target:S,field:R,kind:o.fields[R],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(S)}let w=new Set([s]);for(let v of d){w.add(v);for(let R of ET(v,s))w.add(R)}for(let v of w)if(!d.includes(v))for(let R of Array.from(v.children))w.has(R)||R.setAttribute("inert",""),R!==a&&R.setAttribute(R.contains(a)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,x=cpe(e,b);function y(v,R,S){return Yq(e,v,C=>{let P=r.createComment("");C.before(P),b.set(C,P),R===a?TT(C,a,null):TT(C,R.parentNode,R);let M=qq(C,S.slice(-1));return()=>{M(),b.delete(C),e.contains(C)&&TT(C,e,P),P.remove()}})}let k=[y(".is-root-container",a,g),y(".editor-visual-editor__post-title-wrapper",f,m)];return p&&k.push(Yq(e,".editor-visual-editor__post-title-wrapper > h1",v=>qq(v,[p],!1))),o&&o.mount(h),()=>{k.forEach(v=>v()),x(),s.remove()}}function fpe(e){let{documentElement:t,body:n,defaultView:o}=e,r=i=>{let s=o?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(n)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function gpe(e){let t=[];for(let{sheet:n}of e.querySelectorAll(mpe))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function Uv(e,t,n,o=!1,r){let i=PT(e,n);return i?.render(t,o,r),i?.dispose}function PT(e,t){let n=e.ownerDocument;if(n===document)return;let o,r=t.length,i;function s(x,y=!1,k){i=()=>{o?.();let v=x?ppe(e,x,y,k):void 0,R=fpe(n);o=()=>{R(),v?.()}},d()}let a=!1;function d(){r||a||(i?.(),i=void 0)}function c(){r--,d()}function p(x){a=x.type==="compositionstart",a||setTimeout(d)}n.addEventListener("compositionstart",p),n.addEventListener("compositionend",p);let f=n.createElement("style");f.textContent=upe+`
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
	`,t.length>0&&(f.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(f);let m,g=t.map(x=>{let y=n.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=()=>{m??=gpe(n),c()},y.onerror=c,n.head.append(y),y}),h=t.length>0&&!e.classList.contains("spacepress-app");h&&e.classList.add("spacepress-app");function w(){n.removeEventListener("compositionstart",p),n.removeEventListener("compositionend",p),i=void 0,o?.(),f.remove(),m?.(),h&&e.classList.remove("spacepress-app");for(let x of g)x.onload=x.onerror=null,x.remove()}function b(x,y){return x===e&&y.length===t.length&&y.every((k,v)=>k===t[v])}return{matches:b,render:s,dispose:w}}function Wv(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let a=new MutationObserver(d);function d(){let c=s?.querySelector("body.editor-styles-wrapper");c&&(a.disconnect(),o=n(c))}o=()=>a.disconnect(),a.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var Kq,lpe,upe,mpe,$v=u(()=>{"use strict";Kq=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));lpe=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;upe=`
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
`;mpe=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function NT(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function tg(e){return NT(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function hpe(e){return NT(e)?tg({...tg(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function Qq({postType:e,postId:t,slot:n,interact:o}){let r=(0,Kv.useRegistry)(),{field:i,kind:s,target:a,original:d}=n,{value:c,attachment:p,writable:f,loaded:m}=(0,Kv.useSelect)(b=>{let x=b(Gv.store),y=x.getEntityRecord("postType",e,t),k=x.getEntityRecordEdits("postType",e,t)?.meta,v=y&&"meta"in y&&NT(y.meta)?y.meta:void 0,R=k&&Object.hasOwn(k,i)?k[i]:v?.[i],S=s==="media"&&typeof R=="number"&&R>0?x.getEntityRecord("postType","attachment",R):null;return{loaded:!!v,value:R,attachment:S,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?hpe(p):tg(c):tg(d),h=zv(g.src),w=h&&(0,Yv.jsx)("img",{className:d.className,src:h,alt:g.alt??"",width:g.width,height:g.height});return!f||o?(0,IT.createPortal)(w,a):(0,Yv.jsx)(rT,{allowedTypes:["image"],render:({open:b})=>(0,IT.createPortal)((0,Yv.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,qv.__)("Replace image","spacepress-admin"):(0,qv.__)("Add image","spacepress-admin"),children:w||(0,qv.__)("Add image","spacepress-admin")}),a),onSelect:b=>{let x=Array.isArray(b)?b[0]:b;if(!x||x.media_type!=="image"||!zv(x.url))return;let y=r.select(Jq.store),k=r.select(Gv.store);if(!a.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||k.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=k.getEntityRecordEdits("postType",e,t)?.meta,{width:R,height:S}=tg(x.media_details),C=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof R=="number"&&{width:R},...typeof S=="number"&&{height:S}};r.dispatch(Gv.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:C}})}})}var IT,Kv,Gv,Jq,qv,Yv,eY=u(()=>{"use strict";IT=l(Ne(),1),Kv=l(Pe(),1),Gv=l(yt(),1),Jq=l($r(),1),qv=l(Ie(),1);kv();$v();Yv=l(E(),1)});import{speak as nY}from"@wordpress/a11y";function MT(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function ng(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(c=>c&&e.areInnerBlocksControlled(c)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!MT(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let a=e.getBlockIndex(n),d=i>a?i-1:i;return d===a?null:{root:r,marker:i,index:d}}function bpe({target:e,source:t,position:n,finish:o}){let r=(0,Gr.useSelect)(ps.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:a,selectBlock:d}=(0,Gr.useDispatch)(ps.store),{setIsInserterOpened:c}=(0,Gr.useDispatch)(Xv.store),p=(0,Gr.useSelect)(w=>ng(w(ps.store),e,t,n),[e,t,n]);if(!p)return null;function f(){let w=ng(r,e,t,n);w&&(o(),t?(a([t],r.getBlockRootClientId(t),w.root,w.index),d(t),nY((0,Tn.__)("Block moved.","spacepress-admin"))):c({rootClientId:w.root,insertionIndex:w.index}))}let m=()=>void s(p.root,p.marker),g=()=>void i(),h={before:t?(0,Tn.__)("Move before","spacepress-admin"):(0,Tn.__)("Insert before","spacepress-admin"),inside:t?(0,Tn.__)("Move inside","spacepress-admin"):(0,Tn.__)("Insert inside","spacepress-admin"),after:t?(0,Tn.__)("Move after","spacepress-admin"):(0,Tn.__)("Insert after","spacepress-admin")};return(0,Fn.jsx)(hi.MenuItem,{icon:{before:Vr,inside:mC,after:Gi}[n],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:f,children:h[n]})}function tY({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,Gr.useDispatch)(ps.store),i=(0,Gr.useSelect)(d=>d(ps.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,Bp.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let a=()=>void o(e,!1);return(0,Fn.jsxs)(hi.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:a,onMouseEnter:s,onMouseLeave:a,children:[t===void 0?(0,Tn.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Fn.jsx)(ps.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function oY(){let[e,t]=(0,Bp.useState)(null),[n,o]=(0,Bp.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,Gr.useDispatch)(ps.store),{setIsListViewOpened:s,setIsInserterOpened:a}=(0,Gr.useDispatch)(Xv.store),d=(0,Gr.useSelect)(x=>x(Xv.store).isInserterOpened(),[]),{target:c,parent:p,children:f,canMove:m,validSource:g}=(0,Gr.useSelect)(x=>{let y=x(ps.store),k=y.getSelectedBlockClientId(),v=S=>y.getBlockEditingMode(S)!=="disabled",R=k&&v(k)?k:null;return{target:R,parent:R&&y.getBlockParents(R,!0).find(v),children:R&&n&&!y.areInnerBlocksControlled(R)?y.getBlockOrder(R):null,canMove:n&&R&&MT(y,R),validSource:!e||MT(y,e)}},[e,n]);(0,Bp.useEffect)(()=>{g?e&&c&&c!==e&&o(!0):t(null)},[e,c,g]);function h(){i(),o(!1)}function w(){t(null),h()}function b(x){h(),r(x)}return(0,Fn.jsx)(hi.DropdownMenu,{label:e?(0,Tn.__)("Place block","spacepress-admin"):(0,Tn.__)("Block placement","spacepress-admin"),text:e?(0,Tn.__)("Place","spacepress-admin"):void 0,icon:Uy,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:x=>{if(!x)return h();d&&a(!1),o(!0)},children:()=>(0,Fn.jsxs)(Fn.Fragment,{children:[c&&c!==e&&(0,Fn.jsxs)(hi.MenuGroup,{children:[["before","inside","after"].map(x=>(0,Fn.jsx)(bpe,{target:c,source:e,position:x,finish:w},x)),!e&&m&&(0,Fn.jsx)(hi.MenuItem,{icon:Uy,info:(0,Tn.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(c),nY((0,Tn.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Tn.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Fn.jsx)(hi.MenuItem,{onClick:()=>{w(),r(e)},children:(0,Tn.__)("Cancel move","spacepress-admin")}),(0,Fn.jsxs)(hi.MenuGroup,{label:(0,Tn.__)("Select","spacepress-admin"),children:[p&&(0,Fn.jsx)(tY,{id:p,choose:b}),f?.map((x,y)=>(0,Fn.jsx)(tY,{id:x,index:y,choose:b},x)),(0,Fn.jsx)(hi.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,Tn.__)("Open List View","spacepress-admin")})]})]})})}var Bp,ps,hi,Gr,Xv,Tn,Fn,AT=u(()=>{"use strict";Bp=l(B(),1),ps=l(en(),1),hi=l(rt(),1),Gr=l(Pe(),1),Xv=l($r(),1),Tn=l(Ie(),1);Ge();Fn=l(E(),1)});var bi=bt((KZe,rY)=>{"use strict";rY.exports=window.wp.blocks});function xpe(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(a=>i.intersectsNode(a)))return r.closest("[data-block]")?.getAttribute("data-block")}function iY({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,Hp.useState)(null),[s,a]=(0,Hp.useState)(null),d=(0,Fp.useSelect)(Zv.store),{selectBlock:c,duplicateBlocks:p,mergeBlocks:f}=(0,Fp.useDispatch)(Zv.store),{setIsListViewOpened:m}=(0,Fp.useDispatch)(OT.store),{order:g,current:h,multiple:w,canDuplicate:b,listOpen:x}=(0,Fp.useSelect)(v=>{let R=v(Zv.store),S=R.getBlockOrder(),C=R.getSelectedBlockClientId(),M=[C&&R.getBlockHierarchyRootClientId(C),s,S[n??0],S[0]].find(_=>_!=null&&S.includes(_)),A=M&&R.getBlockName(M);return{order:S,current:M,multiple:R.hasMultiSelection(),canDuplicate:A&&R.getBlockEditingMode(M)==="default"&&(0,Jv.hasBlockSupport)(A,"multiple",!0)&&R.canInsertBlockType(A,""),listOpen:v(OT.store).isListViewOpened()}},[s,n]),y=(r??t)&&!w;if((0,Hp.useLayoutEffect)(()=>{h&&a(h)},[h]),(0,Hp.useLayoutEffect)(()=>{if(!y||!h)return;let v=e.ownerDocument,R=v.createElement("style"),S='[data-block="'+CSS.escape(h)+'"]';R.textContent=`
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
			`),v.head.append(R),e.dataset.spFocus=t?"deck":"section";let C=P=>{if(P.defaultPrevented||P.isComposing||P.key!=="Backspace"&&P.key!=="Delete")return;let M=P.key==="Backspace",A=M?-1:1;if(!d.getAdjacentBlockClientId(h,A))return;let _=xpe(v,M);if(!_||_!==h&&d.getBlockRootClientId(_)!==h)return;let O=_!==h&&d.getAdjacentBlockClientId(_,A);if(O&&M)return;P.preventDefault();let T=d.getBlockName(_);O&&T&&d.canRemoveBlock(_)&&d.canRemoveBlock(O)&&(0,Jv.getBlockType)(T)?.merge&&f(_,O)};return e.addEventListener("keydown",C,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",C,!0),R.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+S)?.scrollIntoView({block:"center"})}},[e,h,y,t,d,f]),!h||g.length<2&&!y&&!t)return null;let k=g.indexOf(h);return(0,qr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,qr.jsx)(at,{variant:"minimal",tone:"neutral",icon:pC,label:t?(0,us.__)("Focus slide","spacepress-admin"):(0,us.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:w,onClick:()=>i(!y)}),y&&(0,qr.jsxs)(qr.Fragment,{children:[(0,qr.jsx)(at,{variant:"minimal",tone:"neutral",icon:uc,label:t?(0,us.__)("Previous slide","spacepress-admin"):(0,us.__)("Previous section","spacepress-admin"),disabled:k===0,onClick:()=>void c(g[k-1],null)}),(0,qr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,us.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,qr.jsxs)("span",{"aria-live":"polite",children:[k+1," / ",g.length]})}),(0,qr.jsx)(at,{variant:"minimal",tone:"neutral",icon:Mf,label:t?(0,us.__)("Next slide","spacepress-admin"):(0,us.__)("Next section","spacepress-admin"),disabled:k===g.length-1,onClick:()=>void c(g[k+1],null)}),o&&b&&(0,qr.jsx)(at,{variant:"minimal",tone:"neutral",icon:jC,label:t?(0,us.__)("Duplicate slide","spacepress-admin"):(0,us.__)("Duplicate section","spacepress-admin"),onClick:()=>void p([h])})]})]})}var Hp,Zv,Jv,Fp,OT,us,qr,sY=u(()=>{"use strict";Hp=l(B(),1),Zv=l(en(),1),Jv=l(bi(),1),Fp=l(Pe(),1),OT=l($r(),1),us=l(Ie(),1);Ge();Gt();qr=l(E(),1)});var og=bt((QZe,aY)=>{"use strict";aY.exports=window.wp.preferences});function t1(e){return(0,e1.useSelect)(t=>!!t(LT.store).get(zp,e),[e])}function dY(e,t,n,o){let[r,i]=(0,da.useState)("design"),[s,a]=(0,da.useState)(!1);(0,da.useLayoutEffect)(()=>{i("design"),a(!1)},[t,n,o]);let d=t==="sp_tsx_page",c=d?"content":s?"interact":r;function p(m){m!=="interact"&&i(m),a(m==="interact")}(0,da.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=c;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,o,c,d]),(0,da.useLayoutEffect)(()=>{if(!e||o)return;let m=e.ownerDocument.createElement("style");return m.textContent=ype,e.ownerDocument.head.append(m),()=>m.remove()},[e,o]);let f=t1("markFields");return(0,da.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",f&&c==="content")},[e,o,f,c]),{mode:c,fixed:d,choose:p,exit:()=>a(!1)}}function pY({mode:e,choose:t}){let n={content:{icon:d5,title:(0,ca.__)("Content","spacepress-admin"),info:(0,ca.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:el,title:(0,ca.__)("Design","spacepress-admin"),info:(0,ca.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:Qd,title:(0,ca.__)("Interact","spacepress-admin"),info:(0,ca.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,jp.jsx)(Rl.DropdownMenu,{label:(0,ca.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:rr,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,jp.jsx)(Rl.MenuGroup,{children:["content","design","interact"].map(r=>(0,jp.jsx)(Rl.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function uY({body:e,exit:t}){return(0,da.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let a=s.target;(s.type==="submit"||a?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,jp.jsx)("div",{className:"spacepress-interact-exit",children:(0,jp.jsx)(Rl.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ca.__)("Back to editing","spacepress-admin")})})}var da,Rl,ca,e1,LT,jp,zp,Fc,lY,cY,Qv,ype,DT=u(()=>{"use strict";da=l(B(),1),Rl=l(rt(),1),ca=l(Ie(),1);Ge();e1=l(Pe(),1),LT=l(og(),1),jp=l(E(),1),zp="spacepress-admin";(0,e1.dispatch)(LT.store).setDefaults(zp,{markFields:!0,pageStyles:!0});Fc=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",lY="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",cY="[data-sp-shared][data-sp-shared]",Qv=":not(:focus-visible, :hover, [data-sp-revealed])",ype=`
	${Fc} [data-sp-edit] { cursor: text }
	${Fc} :is([data-sp-edit], [data-sp-edit-media], ${lY}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${Fc} :is([data-sp-edit], [data-sp-edit-media])${Qv},
	body[data-sp-mark-fields] ${Fc} ${lY}${Qv} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${Fc} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${Qv} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${Fc} ${cY}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${Fc} ${cY}${Qv} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function VT(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function hY(e,t){return t.isValid&&VT(e,t.clientId)&&(0,Vo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>hY(e,n))}function fY(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>VT(e,i)))return{};let o=new Set(t.filter(i=>(0,Vo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,Vo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&hY(e,s)&&e.getBlockParents(i).every(a=>VT(e,a))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function mY(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,Vo.createBlock)(e,o)}function bY(e){let[t,n]=(0,jc.useState)(!1),[o]=(0,jc.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,yn.jsxs)(yn.Fragment,{children:[(0,yn.jsx)(at,{variant:"minimal",tone:"neutral",icon:Zd,label:(0,pa.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,yn.jsx)(wpe,{names:o,...e,close:()=>n(!1)})]}):null}function wpe({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,jc.useState)(""),[s,a]=(0,jc.useState)(),d=(0,rg.useSelect)(Up.store),{insertBlocks:c}=(0,rg.useDispatch)(Up.store),p=(0,rg.useSelect)(b=>fY(b(Up.store),e),[e]),f=Object.entries(p).flatMap(([b,x])=>{let y=(0,Vo.getBlockType)(b);if(!y)return[];let k=x&&(Vo.getBlockLabel??Vo.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),v=y.title;return[v,k].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:v,label:k,block:x}]:[]}),m=f.find(b=>b.name===s)??f[0],g=(0,jc.useMemo)(()=>m&&mY(m.name,m.block),[m?.name,m?.block]),h=(0,gY.useRefEffect)(b=>Wv(b,".block-editor-block-preview__content iframe",x=>Uv(x,t,n,!0)),[t,n]);function w(){let b=fY(d,e);if(!m||!Object.hasOwn(b,m.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),k=mY(m.name,b[m.name]);o(),c([(0,Vo.cloneSanitizedBlock)(k)],x,y,!0,null)}return(0,yn.jsx)(Wp.Modal,{title:(0,pa.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,yn.jsxs)("div",{className:"spacepress-components",children:[(0,yn.jsxs)("div",{className:"spacepress-components__browse",children:[(0,yn.jsx)(Wp.SearchControl,{label:(0,pa.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,yn.jsx)("div",{className:"spacepress-components__list",children:f.map(({name:b,title:x,label:y})=>(0,yn.jsxs)("button",{type:"button","aria-pressed":m.name===b,onClick:()=>a(b),children:[x,y&&y!==x&&(0,yn.jsx)("span",{children:y})]},b))})]}),g?(0,yn.jsxs)("div",{className:"spacepress-components__detail",children:[(0,yn.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,yn.jsx)(Up.BlockPreview,{blocks:g},m.name)}),(0,yn.jsx)(Wp.Button,{variant:"primary",onClick:w,children:(0,pa.sprintf)((0,pa.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,yn.jsx)("p",{role:"status",children:r?(0,pa.__)("No matching components.","spacepress-admin"):(0,pa.__)("No components can be inserted here.","spacepress-admin")})]})})}var jc,Up,Vo,gY,Wp,rg,pa,yn,xY=u(()=>{"use strict";jc=l(B(),1),Up=l(en(),1),Vo=l(bi(),1),gY=l(or(),1);$v();Wp=l(rt(),1),rg=l(Pe(),1),pa=l(Ie(),1);Ge();Gt();yn=l(E(),1)});import{errorMessage as vpe}from"@spacepress-admin/admin-toolkit";function wY({postId:e,postType:t}){let[n,o]=(0,zc.useState)(!1);return t!=="page"?null:(0,Pn.jsxs)(Pn.Fragment,{children:[(0,Pn.jsx)(at,{variant:"minimal",tone:"neutral",icon:Us,label:(0,Yr.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,Pn.jsx)(Spe,{postId:e,close:()=>o(!1)},e)]})}function Spe({postId:e,close:t}){let[n,o]=(0,zc.useState)(""),[r,i]=(0,zc.useState)(""),[s,a]=(0,zc.useState)(!1),[d,c]=(0,zc.useState)(""),[p,f]=(0,zc.useState)("");async function m(){if(!(s||!n.trim())){a(!0),c("");try{let g=await(0,yY.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});f(g.edit)}catch(g){c(vpe(g,(0,Yr.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{a(!1)}}}return(0,Pn.jsx)(fs.Modal,{title:p?(0,Yr.__)("Draft created","spacepress-admin"):(0,Yr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:p?(0,Pn.jsxs)(Pn.Fragment,{children:[(0,Pn.jsx)("p",{children:(0,Yr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Pn.jsx)(fs.Button,{variant:"primary",href:p,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Yr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Pn.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,Pn.jsx)("p",{children:(0,Yr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Pn.jsx)(fs.Notice,{status:"error",isDismissible:!1,children:d}),(0,Pn.jsx)(fs.TextControl,{label:(0,Yr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,Pn.jsx)(fs.TextControl,{label:(0,Yr.__)("Slug","spacepress-admin"),disabled:s,help:(0,Yr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Pn.jsx)(fs.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,Yr.__)("Create draft","spacepress-admin")})]})})}var zc,yY,fs,Yr,Pn,vY=u(()=>{"use strict";zc=l(B(),1),yY=l(ao(),1),fs=l(rt(),1);Ge();Yr=l(Ie(),1);Gt();Pn=l(E(),1)});import{SiteIconBackButton as _pe}from"@spacepress-admin/admin-toolkit";function HT(){if(pi()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(hl()??"/")}function _Y({postType:e}){let t=Pp();return(0,SY.useSelect)(o=>!!o(Oe).getDashboardContext().inplace,[])?(0,n1.jsx)(gt,{icon:qi,label:(0,BT.__)("Back to page","spacepress-admin"),onClick:HT}):t?t.compact?(0,n1.jsx)(gt,{icon:qi,label:(0,BT.__)("Go back","spacepress-admin"),onClick:()=>Ac("admin")}):null:(0,n1.jsx)(_pe,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!yv()})}var SY,BT,n1,FT=u(()=>{"use strict";SY=l(Pe(),1),BT=l(Ie(),1);Ge();ta();mv();Wm();Qn();is();ds();n1=l(E(),1)});import{unlock as TY}from"@spacepress-admin/admin-toolkit";function NY(e,t,n,o){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let c of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(c)||c.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;a(),n?.(d),d.scrollIntoView({block:"center"})}}function s(){a(),o?.()}function a(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),a}function RY(e,t){return NY(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function MY(e,t,n){let o=(0,ms.useSelect)(L=>L(Oe).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,In.useState)(null),[a,d]=(0,In.useState)(null),c=t1("pageStyles"),[p,f]=(0,In.useState)(null),m=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:h}=(0,ms.useSelect)(L=>{let j=m&&L(PY.store).getEntityRecord("postType",e,t);return{status:j&&"status"in j?j.status:void 0,slug:j&&"slug"in j?j.slug:void 0}},[m,e,t]),w=m&&p?.postId===t&&p.postType===e?p:null,b=(0,In.useMemo)(()=>w?.styles.length?w.styles:r?.styles??Cpe,[w,r]);(0,In.useEffect)(()=>{if(!m)return;let L=new AbortController;return(0,CY.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:L.signal}).then(j=>{L.signal.aborted||f(j)}).catch(()=>{L.signal.aborted||f({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>L.abort()},[t,e,m,g,h]);let x=(0,In.useRef)(null),y=(0,ms.useSelect)(L=>{if(r?.block==null||x.current===r)return null;let j=L(xi.store);return j.getCurrentPostType()!==e||String(j.getCurrentPostId())!==t?null:L(o1.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:k}=(0,ms.useDispatch)(o1.store),v=(0,ms.useSelect)(L=>{let j=L(o1.store);return!n&&e==="sp_tsx_page"&&!j.hasSelectedBlock()?j.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:R}=(0,ms.useDispatch)(kpe),{on:S}=Hn(),C=(0,In.useRef)(null);(0,In.useEffect)(()=>{!v||C.current===t||(C.current=t,k(v,null),!S&&window.matchMedia("(min-width: 782px)").matches&&R("core","edit-post/block"))},[v,t,k,R,S]);let[P,M]=(0,In.useState)([]),A=(0,In.useRef)(void 0);(0,In.useLayoutEffect)(()=>{if(M([]),!i||!c||!w&&!r){A.current?.dispose(),A.current=void 0;return}A.current?.matches(i,b)||(A.current?.dispose(),A.current=PT(i,b)),A.current?.render(w?.layout,!1,w?.imageFields?{fields:w.imageFields,mount:M}:void 0)},[i,r,w,c,b]);let _=(0,In.useRef)(null),O=(0,In.useRef)(null),T=(0,$p.useRefEffect)(L=>()=>{A.current?.dispose(),A.current=void 0;let D=Array.from(L.querySelectorAll(".is-root-container > [data-block]")).findIndex(H=>H.matches(".is-selected, .has-child-selected"));O.current=D<0?null:D},[]),N=(0,$p.useRefEffect)(L=>{if(!(!w&&!r))return Wv(L,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',j=>{let D=c?Uv(j,w?.layout,b):void 0,H=O.current??r?.block??null;_.current=H;let V=H===null?void 0:RY(j,H);return()=>{V?.(),D?.()}})},[c,r,w,b]),I=(0,$p.useRefEffect)(L=>{let j=_.current;if(j!=null)return _.current=null,RY(L,j);if(r?.block==null||x.current===r)return;let D=()=>{x.current=r};return NY(L,()=>w&&y?L.querySelector('[data-block="'+y+'"]'):null,H=>{H.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),D(),y&&k(y,null)},D)},[r,w,y,k]);return{page:r,site:w,pageStyles:b,images:P,body:i,setBody:s,deck:a===r,styleRef:T,focusRef:I,revisionsRef:N}}function AY({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let a=Hn(),d=(0,$p.useViewportMatch)("medium"),c=(0,ms.useSelect)(g=>TY(g(xi.store)).isRevisionsMode(),[]),p=t1("pageStyles"),{toggle:f}=(0,ms.useDispatch)(IY.store),m=!!t?.layout||n.length>0;return(0,Wt.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,Cl.__)("Page editing","spacepress-admin"),children:[e?(0,Wt.jsx)(at,{variant:"minimal",tone:"neutral",icon:qi,label:(0,Cl.__)("Back to page","spacepress-admin"),onClick:HT}):s,a.available&&!c&&(d?(0,Wt.jsx)(EY.Button,{size:"compact",onClick:a.showStudio,children:(0,Cl.__)("Back to Space Canvas","spacepress-admin")}):(0,Wt.jsx)(at,{variant:"minimal",tone:"neutral",icon:js,label:(0,Cl.__)("Back to Space Canvas","spacepress-admin"),onClick:a.showStudio})),o&&!i.fixed&&(0,Wt.jsx)(pY,{...i}),!d&&!c&&(0,Wt.jsxs)(Wt.Fragment,{children:[(0,Wt.jsx)(xi.EditorHistoryUndo,{size:"compact"}),(0,Wt.jsx)(xi.EditorHistoryRedo,{size:"compact"})]}),(0,Wt.jsxs)(Rpe,{children:[i.mode==="content"&&(0,Wt.jsx)(kY,{scope:zp,name:"markFields",label:(0,Cl.__)("Mark editable text","spacepress-admin")}),m&&(0,Wt.jsx)(kY,{scope:zp,name:"pageStyles",label:(0,Cl.__)("Use page styles","spacepress-admin")})]}),c&&m&&(0,Wt.jsx)(at,{variant:"minimal",tone:"neutral",icon:ip,label:(0,Cl.__)("Use page styles","spacepress-admin"),"aria-pressed":p,onClick:()=>void f(zp,"pageStyles")}),e&&o&&!i.fixed&&(0,Wt.jsx)(iY,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Wt.jsxs)(Wt.Fragment,{children:[o&&(0,Wt.jsx)(bY,{layout:t?.layout,styles:n}),(0,Wt.jsx)(oY,{})]}),t?.canCopyPage&&(0,Wt.jsx)(wY,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Wt.jsx)(sq,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Wt.jsx)(xi.PostLastRevision,{})]})}var In,CY,EY,xi,o1,ms,PY,$p,Cl,IY,Wt,kpe,kY,Rpe,Cpe,OY=u(()=>{"use strict";In=l(B(),1),CY=l(ao(),1);$v();AT();sY();DT();xY();Cv();vY();FT();cs();EY=l(rt(),1);Gt();Ge();xi=l($r(),1),o1=l(en(),1),ms=l(Pe(),1),PY=l(yt(),1),$p=l(or(),1),Cl=l(Ie(),1),IY=l(og(),1);Qn();Wt=l(E(),1),{interfaceStore:kpe,MoreMenuPreferenceItem:kY,ViewMoreMenuGroup:Rpe}=TY(xi.privateApis);Cpe=[]});var DY=bt((AJe,LY)=>{"use strict";LY.exports=function e(t,n){if(t===n)return!0;if(t&&n&&typeof t=="object"&&typeof n=="object"){if(t.constructor!==n.constructor)return!1;var o,r,i;if(Array.isArray(t)){if(o=t.length,o!=n.length)return!1;for(r=o;r--!==0;)if(!e(t[r],n[r]))return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(i=Object.keys(t),o=i.length,o!==Object.keys(n).length)return!1;for(r=o;r--!==0;)if(!Object.prototype.hasOwnProperty.call(n,i[r]))return!1;for(r=o;r--!==0;){var s=i[r];if(!e(t[s],n[s]))return!1}return!0}return t!==t&&n!==n}});function Uc(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?ua.get(jn(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>Uc("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;n.document&&t.meta&&typeof t.meta=="object"&&r1 in t.meta&&(o.meta={...t.meta,[r1]:n.document});for(let[i,s]of Object.entries(n.params))if(HY.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let a=i==="content"?Wc(String(s),r):s;o[i]={...t[i],raw:a,rendered:a}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function Tpe(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>HY.includes(i)||i.startsWith("c_"))?ua.set(jn(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):ua.delete(jn(e,t.id))}function l1(e,t){ua.clear();let n=e.select(Gp.store);for(let o of t){if(!o.params||o.stale)continue;let r=cr(o);ua.set(jn(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(Gp.store).receiveEntityRecords("postType",r,[Uc(r,i)])}}function sg(e){let t=ig();if(ua.clear(),!e)return;let n=e.select(Gp.store);for(let o of t){let r=cr(o);n.hasEntityRecord("postType",r,o.id)&&(0,i1.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(Gp.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(Gp.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var i1,s1,Gp,qp,a1,Epe,BY,r1,HY,ua,jn,ig,cr,Wc,VY,jT,FY,c1=u(()=>{"use strict";i1=l(ao(),1),s1=l(bi(),1),Gp=l(yt(),1),qp={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},a1=Object.fromEntries(Object.entries(qp).map(([e,t])=>[t,e])),Epe=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,BY=/"_rev":"(?:[^"\\]|\\.)*"/,r1="_crdt_document",HY=["title","content","excerpt"],ua=new Map,jn=(e,t)=>e+"/"+t,ig=()=>Array.from(ua.values()),cr=e=>a1[e.rest],Wc=(e,t)=>typeof t=="string"?e.replace(BY,()=>'"_rev":'+JSON.stringify(t)):e;VY=e=>(0,s1.serialize)((0,s1.parse)(e.replace(BY,'"_rev":""'))),jT=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||VY(e)===VY(t));i1.default.use((e,t)=>{let n=ua.size&&!e.bare?Epe.exec(e.path??""):null;if(!n)return t(e);let o=a1[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async a=>{if(!(a instanceof Response))return Array.isArray(a)?a.map(p=>Uc(o,p)):Uc(o,a);let d=await a.clone().json(),c=Array.isArray(d)?d.map(p=>Uc(o,p)):Uc(o,d);return new Response(JSON.stringify(c),{status:a.status,headers:a.headers})});let i=e.data??{},s=n[2]?ua.get(jn(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if(jT(i.content,s.params?.content)){let{content:a,...d}=i;i=d,e={...e,data:i}}return t(e).then(a=>!a||typeof a!="object"||a instanceof Response?a:(Tpe(o,s,i,a),Uc(o,a)))});FY=({rest:e,id:t})=>(0,i1.default)({path:`/wp/v2/${e}/${t}?context=edit`,bare:!0})});function Ipe(e,t){let n=zY.get(e);if(n?.content===t)return n.text;let o=$Y((0,ag.__unstableSerializeAndClean)((0,ag.parse)(t)));return zY.set(e,{content:t,text:o}),o}function $c(e,t,n,o,r){let i=e.select(d1.store).getEditedEntityRecord("postType",t,n);return r&&i&&i.blocks?(0,ag.__unstableSerializeAndClean)(i.blocks):typeof o=="function"?o(i):o}function p1(e,t,n){let o=e.select(d1.store),r=o.getEntityRecord("postType",t,n),i=o.getEntityRecordNonTransientEdits("postType",t,n);if(!r||!Object.keys(i).length||o.isSavingEntityRecord("postType",t,n))return;let s=`${t}/${n}`,{blocks:a}=o.getEditedEntityRecord("postType",t,n),d=[r,a,...Object.values(i)],c=UY.get(s);if(c&&c.length===d.length&&c.every((f,m)=>f===d[m]))return;UY.set(s,d);let p=Object.entries(i).filter(([f,m])=>{let g=Ppe(r[f]);if(f!=="content")return(0,WY.default)(jY(g),jY(m));let h=$c(e,t,n,m,!0);return typeof g=="string"&&typeof h=="string"&&$Y(h)===Ipe(s,g)});p.length&&e.dispatch(d1.store).receiveEntityRecords("postType",t,[r],void 0,!1,Object.fromEntries(p))}var ag,d1,WY,Ppe,jY,$Y,zY,UY,lg=u(()=>{"use strict";ag=l(bi(),1),d1=l(yt(),1),WY=l(DY(),1);c1();Ppe=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,jY=e=>{if(!e||typeof e!="object")return e;let{[r1]:t,...n}=e;return n},$Y=e=>Wc(e.replace(/,?"metadata":\{"noteId":\[[\d,]*\]\}/g,""),""),zY=new Map;UY=new Map});import{useNavigate as Npe}from"@wordpress/route";import{errorMessage as Mpe}from"@spacepress-admin/admin-toolkit";function KY({close:e}){let t=(0,Gc.useRegistry)(),n=Npe(),{createSuccessNotice:o}=(0,Gc.useDispatch)(YY.store),{clearEntityRecordEdits:r}=(0,Gc.useDispatch)(m1.store),i=(0,Gc.useSelect)(w=>w(m1.store).__experimentalGetDirtyEntityRecords(),[]),s=i.flatMap(({kind:w,name:b,key:x,title:y})=>w==="postType"&&x!==void 0&&Object.hasOwn(GY,b)?[{name:b,key:x,title:y||(0,dr.__)("(no title)","spacepress-admin")}]:[]),a=i.length-s.length,[d,c]=(0,u1.useState)(""),[p,f]=(0,u1.useState)(!1),[m,g]=(0,u1.useState)("");async function h(){if(!(p||!s.length)){f(!0),g("");try{let w=t.select(m1.store),{id:b}=await(0,f1.default)({path:qY,method:"POST",data:{title:d.trim()}});for(let{name:x,key:y}of s){let k=w.getEntityRecordNonTransientEdits("postType",x,y),v="content"in k?{...k,content:$c(t,x,y,k.content,kn(x))}:k;await(0,f1.default)({path:`/wp/v2/${GY[x]}/${y}`,method:"POST",data:{...v,sp_review:b}})}if(await(0,f1.default)({path:`${qY}/${b}/seal`,method:"POST",data:{count:s.length}}),t.batch(()=>{for(let{name:x,key:y}of s)kn(x)||(fi.delete(x+"/"+y),r("postType",x,y))}),e(),s.some(({name:x})=>kn(x))){o((0,dr.__)("Shared for review. The pages stay open here with your changes.","spacepress-admin"),{type:"snackbar"});return}await new Promise(x=>setTimeout(x)),await n({to:"/reviews/"+b})}catch(w){g(Mpe(w,(0,dr.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,yi.jsx)(El.Modal,{title:(0,dr.__)("Share for review","spacepress-admin"),onRequestClose:()=>{p||e()},isDismissible:!p,children:(0,yi.jsxs)("form",{className:"spacepress-share-review",onSubmit:w=>{w.preventDefault(),h()},children:[(0,yi.jsx)("p",{children:(0,dr.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,yi.jsx)("ul",{children:s.map(w=>(0,yi.jsx)("li",{children:w.title},w.name+w.key))}),a>0&&(0,yi.jsx)("p",{children:(0,dr.sprintf)((0,dr._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",a,"spacepress-admin"),a)}),m&&(0,yi.jsx)(El.Notice,{status:"error",isDismissible:!1,children:m}),(0,yi.jsx)(El.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,dr.__)("Name","spacepress-admin"),value:d,onChange:c,placeholder:(0,dr.__)("June programme","spacepress-admin"),disabled:p}),(0,yi.jsx)(El.Button,{type:"submit",variant:"primary",isBusy:p,disabled:p||!s.length,children:(0,dr.__)("Share","spacepress-admin")})]})})}var u1,f1,El,m1,Gc,dr,YY,yi,GY,qY,XY=u(()=>{"use strict";u1=l(B(),1),f1=l(ao(),1),El=l(rt(),1),m1=l(yt(),1),Gc=l(Pe(),1),dr=l(Ie(),1),YY=l(bo(),1);Sr();lg();is();yi=l(E(),1),GY={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},qY="/spacepress-admin/v1/reviews"});import{unlock as Ape}from"@spacepress-admin/admin-toolkit";function tK(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function ZY(e){let t=String(e.id);return{key:rs("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,QY.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,eK.__)("(no title)","spacepress-admin"),path:tK(e.link,e.status),saved:e.modified_gmt??""}}function nK({postType:e,postId:t},n,o){let r=n&&Tl(e),i=(0,Yp.useRegistry)(),[s,a]=(0,pr.useState)(1),[d,c]=(0,pr.useState)(""),p=rs(e,t),{records:f,more:m,loading:g}=(0,Yp.useSelect)(C=>{let P=[];if(!r)return{records:P,more:!1,loading:!1};let M=C(cg.store),A=I=>["postType","page",I],_=zT,O=!1;for(let I=1;I<=s;I++)_={...zT,page:I,...d&&{search:d}},P.push(...M.getEntityRecords(...A(_))??[]),O||=!M.hasFinishedResolution("getEntityRecords",A(_));let T=new Set(P.map(({id:I})=>I));for(let I of[p,...o]){let L=I.startsWith("page/")?Number(I.slice(5)):0,j=L&&!T.has(L)&&M.getEntityRecord("postType","page",L);j&&P.push(j)}let N=Ape(M).getEntityRecordsPermissions("postType","page",P.map(({id:I})=>I));return{records:P.filter((I,L)=>N[L]?.update),more:(M.getEntityRecordsTotalPages(...A(_))??1)>s,loading:O}},[r,s,d,p,o]),[{react:h,unused:w},b]=(0,pr.useState)({react:[],unused:[]}),[x,y]=(0,pr.useState)(0);(0,pr.useEffect)(()=>{if(!r)return;let C=new AbortController;return(0,UT.default)({path:"/spacepress-admin/v1/pages",signal:C.signal}).then(({react:P,unused:M})=>b({react:P,unused:M}),()=>{}),()=>C.abort()},[r,x]);let k=(0,Yp.useSelect)(C=>{let P=Tl(e)&&C(cg.store).getEntityRecord("postType",e,t);return P&&"modified_gmt"in P?String(P.modified_gmt):""},[e,t]),v=(0,pr.useMemo)(()=>{let C=[];for(let P of f)w.includes(P.id)||C.push(ZY(P));for(let{path:P,title:M,id:A,link:_}of h)C.push({key:A===null?"route:"+P:rs(g1,A),postType:g1,id:A===null?null:String(A),title:M,link:_,path:tK(_,"publish"),status:"publish",saved:""});return C.map(P=>P.key===p&&k?{...P,saved:k}:P).sort(Lpe)},[f,h,w,p,k]),R=(0,pr.useCallback)(async C=>{if(C.id!==null)return{postType:C.postType,postId:C.id};let P=h.find(({link:A})=>A===C.link)?.path,M=await(0,UT.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:P}});return y(A=>A+1),{postType:M.postType,postId:String(M.id)}},[h]),S=(0,pr.useCallback)(async C=>{let P=O=>O.path!==null&&dg(O.path)===dg(C),M=v.find(P),A=C.split("/").filter(Boolean).pop();return M||!A?M:(await i.resolveSelect(cg.store).getEntityRecords("postType","page",{...zT,slug:A}))?.map(ZY).find(P)},[v,i]);return{pages:v,resolve:R,find:S,loading:g,more:m,loadMore:()=>a(C=>C+1),search:(0,JY.useDebounce)(C=>{c(C),a(1)},250)}}function oK(){let e=(0,Yp.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(cg.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?rs(g1,s):rs(r,i))}return Array.from(n).sort().join("|")},[]);return(0,pr.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var pr,UT,cg,Yp,JY,QY,eK,g1,Tl,Ope,zT,dg,Lpe,h1=u(()=>{"use strict";pr=l(B(),1),UT=l(ao(),1),cg=l(yt(),1),Yp=l(Pe(),1),JY=l(or(),1),QY=l(sv(),1),eK=l(Ie(),1);is();g1="sp_tsx_page",Tl=e=>e==="page"||e===g1,Ope=50,zT={per_page:Ope,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};dg=e=>e.replace(/\/*$/,"/"),Lpe=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as Dpe}from"@wordpress/route";import{errorMessage as Vpe,useRouter as Bpe}from"@spacepress-admin/admin-toolkit";function Hpe(e,t,n){let o=(0,qc.useRegistry)(),r=(0,ur.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,ur.useEffect)(()=>{if(!e)return;let i=o.select(pg.store),s=(c,p)=>Object.keys({...c,...p}).every(f=>c[f]===p[f]||typeof c[f]=="function"&&typeof p[f]=="string"),a=({name:c,id:p})=>{let{selection:f,...m}=i.getEntityRecordEdits("postType",c,p)??{};return{edits:m,saved:i.getRawEntityRecord("postType",c,p)}};for(let c of fi.values())Object.assign(c,a(c.record));let d=()=>{for(let{kind:c,name:p,key:f}of i.__experimentalGetDirtyEntityRecords()){if(c!=="postType"||f===void 0||kn(p)||fi.has(p+"/"+f))continue;let m={name:p,id:f},g=a(m);fi.set(p+"/"+f,{record:m,...g,base:rK(g.saved)})}for(let c of fi.values()){let{edits:p,saved:f}=c,m=a(c.record),g=i.isSavingEntityRecord("postType",c.record.name,c.record.id);if(Object.assign(c,m),(g||!i.hasEditsForEntityRecord("postType",c.record.name,c.record.id))&&(c.base=rK(m.saved)),!(s(p,m.edits)||f!==m.saved||g)&&!r.current.isShown(c.record))return r.current.onStep(c.record)}};return d(),o.subscribe(d,pg.store)},[e,o])}function lK(e,t,n,o,r){let{postType:i,postId:s}=e,a=!o&&Tl(i),d=oK(),c=nK(e,a,d),{pages:p,resolve:f}=c,[m,g]=(0,ur.useState)(null),h=(0,qc.useRegistry)(),w=Bpe(),b=Dpe(),{createErrorNotice:x,createInfoNotice:y}=(0,qc.useDispatch)(aK.store),k=rs(i,s),v=(0,ur.useCallback)(async _=>{let O=r(_.postType,_.postId);RG(w.state.location.pathname,w.buildLocation({to:O}).pathname),await b({to:O,viewTransition:!1})},[r,b,w]),R=(0,ur.useCallback)(async _=>{if(_.key!==k){g(_.key);try{await v(await f(_))}catch(O){x(Vpe(O,(0,ug.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{g(null)}}},[k,v,f,x]),S=(0,ur.useCallback)(()=>{let _=h.select(pg.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return NG(k,_);let O=h.select(sK.store);MG(k,t,_,T=>{let N=O.getBlockAttributes(T)?.url;return typeof N=="string"?N:void 0})},[t,k,i,s,n,h]);(0,ur.useEffect)(()=>a?wv(S):void 0,[a,S]);let C=({name:_,id:O})=>{if(_!=="sp_tsx_text")return Tl(_)?{postType:_,postId:String(O)}:null;let T=window.spComponentText?.page?.(Number(O));return T?{postType:"sp_tsx_page",postId:String(T)}:null},P=(0,qc.useSelect)(_=>{let O=a&&_(pg.store).getEntityRecord("postType",i,s);return O&&typeof O=="object"&&"tsxShared"in O&&Array.isArray(O.tsxShared)?O.tsxShared:void 0},[a,i,s]),M=_=>{let O=p.find(T=>T.key===rs(_.postType,_.postId))?.title;v(_).then(()=>{O&&y((0,ug.sprintf)((0,ug.__)("Showing the change on %s","spacepress-admin"),O),{type:"snackbar",id:"sp-undo-page"})})},A=(0,ur.useRef)(M);return A.current=M,(0,ur.useEffect)(()=>a?gI(_=>{let[O,T]=_.split("/");_!==k&&Tl(O)&&A.current({postType:O,postId:T})}):void 0,[a,k]),Hpe(a,_=>{if(_.name==="sp_tsx_text"&&P?.some(({id:T})=>T===Number(_.id)))return!0;let O=C(_);return!O||rs(O.postType,O.postId)===k},_=>{let O=C(_);O&&M(O)}),{...c,enabled:a,unsaved:d,key:k,opening:m,open:R,capture:S}}var ur,iK,sK,pg,qc,ug,aK,rK,cK=u(()=>{"use strict";ur=l(B(),1),iK=l(ao(),1),sK=l(en(),1),pg=l(yt(),1),qc=l(Pe(),1),ug=l(Ie(),1),aK=l(bo(),1);Sr();h1();is();rK=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0;iK.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!kn("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&fi.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});function fK(e){let t=e;for(;t.children.length===1;)t=t.children[0];let n=Array.from(t.children).filter(uK);return n.length>1&&n.every(o=>o.localName===n[0].localName&&!o.matches(b1)&&mg(o))?n:[]}function WT(e,t){let n=fK(e);if(n.length)return n.flatMap((r,i)=>WT(r,`${t}.${i}`));let o=Kr((mg(e)??e.querySelector("[data-sp-edit]")??e).textContent);return o?[{key:t,name:o,element:e}]:[]}function mK(e){for(;e?.children.length===1&&!e.children[0].matches(b1);)e=e.children[0];let t=Array.from(e?.children??[]).filter(uK),n=t.filter(mg);return e&&fK(e).length?WT(e,"drawn"):(n.length?n:t).flatMap((o,r)=>WT(o,"drawn"+r))}function zpe(e){let t=e;for(;t.innerBlocks.length===1;)t=t.innerBlocks[0];let n=t.innerBlocks;return n.length>1&&n.every(o=>o.name===n[0].name&&o.name!=="core/heading"&&$T(o))?n:[]}function GT(e,t){let{attributes:n,clientId:o,name:r}=e,i=Object.entries(n).find(([f,m])=>jpe.test(f)&&typeof m=="string"&&Kr(m))?.[1],s=f=>[{key:o,clientId:o,name:f}];if(i)return s(Kr(i));let a=zpe(e);if(a.length)return a.flatMap(f=>GT(f,t));let d=Kr($T(e)?.attributes.content)||gK(e);if(d)return s(d);let c=r.startsWith("core/")?null:t(o),p=c&&mg(c);return s(Kr(p?.textContent)||Kr(n.alt)||gs(r,!0))}var dK,fg,Fpe,gs,Kr,b1,jpe,mg,pK,uK,$T,gK,gg=u(()=>{"use strict";dK=l(bi(),1),fg=l(Ie(),1),Fpe={"core/paragraph":()=>(0,fg.__)("Text","spacepress-admin"),"core/image":()=>(0,fg.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,fg.__)("Buttons","spacepress-admin")},gs=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,fg.__)("Section","spacepress-admin"):Fpe[e]?.()??(0,dK.getBlockType)(e)?.title??e,Kr=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},b1="h1, h2, h3, h4",jpe=/^(title|heading|headline|name)$/i,mg=e=>e.matches(b1)?e:e.querySelector(b1),pK=e=>{let t=mg(e)??(e.matches("[data-rich-text], [data-sp-edit]")?e:e.querySelector("[data-rich-text], [data-sp-edit]")),n=Kr(t?.textContent);return n.length>48?n.slice(0,47)+"\u2026":n},uK=e=>e.getBoundingClientRect().height>0;$T=e=>e.name==="core/heading"&&Kr(e.attributes.content)?e:e.innerBlocks.reduce((t,n)=>t??$T(n),void 0),gK=e=>Kr(e.attributes.content??e.attributes.text)||e.innerBlocks.reduce((t,n)=>t||gK(n),"")});function xK(){let e=window.visualViewport;return e&&e.scale<1.01?Math.min(window.innerHeight,e.offsetTop+e.height):window.innerHeight}function x1(e,t,n){let o=e.parentElement,r=e.getBoundingClientRect(),i=n?fa(YT,o):[];return i.push(...[...fa(".studio-zoom",o),...fa(Upe)].filter(s=>s.left<t.right+Kp&&s.right>t.left-Kp)),{top:Math.max(r.top,...fa(".studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div",o).map(({bottom:s})=>s))+Kp,bottom:Math.min(r.bottom,xK(),...i.map(({top:s})=>s))-Kp,left:Math.max(r.left,...(n?[]:fa(".studio-outline",o)).map(({right:s})=>s))+Kp,right:Math.min(r.right,...(n?[]:fa(YT,o)).map(({left:s})=>s))-Kp}}function qT(e,t,n,o,r){if(t-e>o-n){if(r[0]===e&&e<o-60&&t>n+60)return 0;[e,t]=r}return e<n?e-n:t>o?Math.min(t-o,e-n):0}function yK({on:e,stage:t,body:n,narrow:o,makeRoom:r}){let i=(0,bK.useSelect)(p=>p(hK.store).getSelectedBlockClientId(),[]),s=(0,wi.useRef)({clientId:i,narrow:o,makeRoom:r});s.current={clientId:i,narrow:o,makeRoom:r};let a=(0,wi.useRef)({mode:"block",point:{x:0,y:0},pressed:-1/0,down:!1,browsing:!1,follow:0,quiet:0,timer:0}),d=(0,wi.useCallback)(()=>{let p=a.current,{clientId:f,narrow:m}=s.current,g=n?.ownerDocument.defaultView?.frameElement,h=f&&n?.querySelector(`[data-block="${f}"]`),w=h&&(h.querySelector("[data-studio-chosen]")??h);if(!n||!t||!g||!w||p.down||t.hasAttribute("inert")||t.parentElement?.hasAttribute("data-dragging"))return;let b=g.getBoundingClientRect(),x=b.width/(g.offsetWidth||1),y=({left:L,right:j,top:D,bottom:H})=>({left:b.left+L*x,right:b.left+j*x,top:b.top+D*x,bottom:b.top+H*x}),k=y(w.getBoundingClientRect()),v=Wpe(n,h),{x:R,y:S}=p.point,C=v?y(v):p.mode==="pointer"?y({left:R-2,right:R+2,top:S-12,bottom:S+12}):null,P=fa(".studio-block-tools",t),M={left:Math.min(k.left,...P.map(({left:L})=>L)),right:k.right,top:Math.min(k.top,...P.filter(({bottom:L})=>L<=k.top+2).map(({top:L})=>L)),bottom:k.bottom},A=x1(t,M,m);if(A.bottom-A.top<24)return;let _=p.mode==="pointer"&&C?qT(C.top,C.bottom,A.top,A.bottom,[C.top,C.bottom]):qT(M.top,M.bottom,A.top,A.bottom,C?[C.top,C.bottom]:[M.top,M.top+A.bottom-A.top]),O=M.right-M.left>A.right-A.left?k:M,T=p.mode==="pointer"&&C?C:O,N=qT(T.left,T.right,A.left,A.right,C?[C.left,C.right]:[T.left,T.left+A.right-A.left]);if(N>1&&s.current.makeRoom()&&(N=0),Math.abs(_)<1&&Math.abs(N)<1)return;let I=p.mode==="caret"||m||window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({top:_,left:N,behavior:I?"instant":"smooth"})},[n,t]),c=(0,wi.useCallback)((p,f)=>{let m=a.current;performance.now()<m.quiet||(m.mode=p,clearTimeout(m.timer),m.timer=window.setTimeout(d,f))},[d]);return(0,wi.useEffect)(()=>{let p=a.current;p.browsing=!1,p.follow=performance.now()+1500,!(!e||!i||p.down||performance.now()-p.pressed<Xp)&&c("block",Xp)},[e,i,c]),(0,wi.useEffect)(()=>{if(!e||!n||!t)return;let p=n.ownerDocument,f=a.current,m=()=>{f.down=!1,f.browsing=!0,f.follow=0,clearTimeout(f.timer)},g=y=>{Object.assign(f,{down:!0,browsing:!1,pressed:performance.now(),point:{x:y.clientX,y:y.clientY},follow:0}),clearTimeout(f.timer)},h=()=>{f.down&&(f.down=!1,c("pointer",Xp))},w=()=>{f.browsing=!1,f.follow=performance.now()+1500,f.pressed=-1/0},b=()=>{f.down||performance.now()>f.follow||performance.now()-f.pressed<Xp||c("caret",0)},x=()=>{w(),b()};p.addEventListener("pointerdown",g,!0);for(let y of[p,window])y.addEventListener("pointerup",h,!0),y.addEventListener("pointercancel",m,!0);return p.addEventListener("keydown",w,!0),p.addEventListener("input",x,!0),p.addEventListener("selectionchange",b),p.addEventListener("touchmove",m,{passive:!0}),t.addEventListener("touchmove",m,{passive:!0}),p.addEventListener("wheel",m,{passive:!0}),t.addEventListener("wheel",m,{passive:!0}),()=>{clearTimeout(f.timer),p.removeEventListener("pointerdown",g,!0);for(let y of[p,window])y.removeEventListener("pointerup",h,!0),y.removeEventListener("pointercancel",m,!0);p.removeEventListener("keydown",w,!0),p.removeEventListener("input",x,!0),p.removeEventListener("selectionchange",b),p.removeEventListener("touchmove",m),t.removeEventListener("touchmove",m),p.removeEventListener("wheel",m),t.removeEventListener("wheel",m)}},[e,n,t,c]),(0,wi.useEffect)(()=>{let p=t?.parentElement;if(!e||!t||!p)return;let f=document.documentElement,m=a.current,g=()=>{let{narrow:k}=s.current,v=k?fa(YT,p)[0]:void 0,R=fa(".studio-zoom",p)[0],S=Math.max(0,window.innerHeight-xK());if(p.toggleAttribute("data-keyboard",S>80),f.style.setProperty("--studio-keyboard",S+"px"),f.style.setProperty("--studio-below",Math.round(S+(v?.height??(k&&R?R.height+10:0)))+"px"),m.down||m.browsing)return;let C=performance.now()-m.pressed<2*Xp,P=document.activeElement===n?.ownerDocument.defaultView?.frameElement;c(C&&!k?"pointer":P&&!C?"caret":"block",C?Xp:30)},h=new ResizeObserver(g),w=()=>{h.disconnect();for(let k of p.querySelectorAll(":scope > .studio-inspector, :scope > .studio-notes, :scope > .studio-zoom, :scope > .studio-header"))h.observe(k)},b=new MutationObserver(w);b.observe(p,{childList:!0}),w();let x=document.querySelector(".spacepress-admin-notices__snackbar"),y=new MutationObserver(()=>{document.activeElement===n?.ownerDocument.defaultView?.frameElement&&g()});return x&&y.observe(x,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",g),window.visualViewport?.addEventListener("scroll",g),()=>{h.disconnect(),b.disconnect(),y.disconnect(),window.visualViewport?.removeEventListener("resize",g),window.visualViewport?.removeEventListener("scroll",g),f.style.removeProperty("--studio-keyboard"),f.style.removeProperty("--studio-below")}},[e,t,n,c]),(0,wi.useCallback)(()=>{a.current.quiet=performance.now()+900,clearTimeout(a.current.timer)},[])}function Wpe(e,t){let n=e.ownerDocument,o=n.getSelection();if(document.activeElement!==n.defaultView?.frameElement||!o?.focusNode||!t.contains(o.focusNode))return null;let r=n.createRange();r.setStart(o.focusNode,o.focusOffset);let i=r.getClientRects()[0];if(i)return{left:i.left,right:i.right,top:i.top,bottom:i.bottom};let a=(o.focusNode instanceof n.defaultView.Element?o.focusNode:o.focusNode.parentElement)?.getBoundingClientRect();return a?{left:a.left,right:a.left+2,top:a.top,bottom:Math.min(a.bottom,a.top+40)}:null}var wi,hK,bK,Kp,Xp,YT,Upe,fa,KT=u(()=>{"use strict";wi=l(B(),1),hK=l(en(),1),bK=l(Pe(),1),Kp=8,Xp=340,YT=".studio-inspector, .studio-notes",Upe=".spacepress-admin-notices__snackbar .components-snackbar",fa=(e,t=document)=>Array.from(t.querySelectorAll(e),n=>n.getBoundingClientRect()).filter(({height:n})=>n>0)});import{speak as XT}from"@wordpress/a11y";function wK(e,t,n){let o=e.getBlockName(n)??"",i=(e.getBlockRootClientId(n)??"")===""&&(o==="core/group"||Object.hasOwn(window.spContentBlocks??{},o)),s=c=>{let p=t.querySelector(`[data-block="${c}"]`)?.getBoundingClientRect();return p?.width&&p.height?p:null},a=[],d=c=>{let p=e.getBlockOrder(c),f=e.getBlockListSettings(c)?.orientation==="horizontal",m=p.indexOf(n);if(c&&!p.length){let g=s(c),h=g&&ng(e,c,n,"inside");h&&a.push({to:h,beside:c,position:"inside",line:{x:g.left,y:g.top+g.height/2,width:g.width,height:0}})}p.forEach((g,h)=>{let w=s(g),b=x=>{if(!w)return;let y=m>=0&&(h===m||(x==="before"?h===m+1:h===m-1)),k=y?null:ng(e,g,n,x);if(!y&&!k)return;let v=x==="after";a.push({to:k,beside:g,position:x,line:f?{x:v?w.right+4:w.left-4,y:w.top,width:0,height:w.height}:{x:w.left,y:Math.max(2,v?w.bottom+6:w.top-6),width:w.width,height:0}})};(h!==m+1||m<0)&&b("before"),g!==n&&!i&&d(g),h===p.length-1&&h!==m&&b("after")})};return d(""),a}function $pe(e,t,n,o){let r=a=>a?t.querySelector(`[data-block="${a}"]`)?.getBoundingClientRect():void 0,i=r(e.getPreviousBlockClientId(n)),s=r(e.getNextBlockClientId(n));return!!i&&o<i.bottom-Math.min(40,i.height/2)||!!s&&o>s.top+Math.min(40,s.height/2)}function Gpe(e,t,n){let o=null,r=1/0;for(let i of e){let{line:s}=i,a=Math.max(s.x-t,0,t-s.x-s.width),d=Math.max(s.y-n,0,n-s.y-s.height),c=s.width?a*3+d:a+d*3;c<r&&(r=c,o=i)}return o}function SK({body:e,index:t,clientId:n,label:o}){let r=(0,y1.useSelect)(JT.store),{startDraggingBlocks:i,stopDraggingBlocks:s,moveBlocksToPosition:a,selectBlock:d}=(0,y1.useDispatch)(JT.store),[c,p]=(0,Xr.useState)(null),[f,m]=(0,Xr.useState)(null),g=(0,Xr.useRef)(null),h=(0,Xr.useRef)(null),w=(0,Xr.useRef)(null),b=(0,Xr.useRef)(null),x=e.ownerDocument.defaultView?.frameElement,y=_=>{b.current=_,m(_)},k=_=>{let O=_?b.current?.to:null;w.current=null,s(),p(null),y(null),O&&(a([n],r.getBlockRootClientId(n)??"",O.root,O.index),d(n,null),XT((0,vi.__)("Block moved.","spacepress-admin")))},v=(0,Xr.useRef)(k);v.current=k,(0,Xr.useEffect)(()=>{if(!c)return;let _=document.querySelector(".studio");_?.setAttribute("data-dragging",c);let O=N=>{N.key==="Escape"&&(N.preventDefault(),N.stopImmediatePropagation(),v.current(!1),XT((0,vi.__)("The block stays where it was.","spacepress-admin")))},T=e.ownerDocument;return window.addEventListener("keydown",O,!0),T.addEventListener("keydown",O,!0),()=>{_?.removeAttribute("data-dragging"),window.removeEventListener("keydown",O,!0),T.removeEventListener("keydown",O,!0)}},[c,e]),(0,Xr.useEffect)(()=>{let _=document.querySelector(".studio-stage");if(c!=="pointer"||!_||!x)return;let O=!!_.closest("[data-narrow]"),T=[],N=-1/0,I=requestAnimationFrame(function L(j){let D=w.current;if(!D)return;let H=x.getBoundingClientRect(),V=H.width/(x.offsetWidth||1);j-N>300&&(T=wK(r,e,n),N=j);let U=(D.y-H.top)/V,W=Gpe($pe(r,e,n,U)?T.filter(({to:q})=>q):T,(D.x-H.left)/V,U);if((W?.beside!==b.current?.beside||W?.position!==b.current?.position||W?.line.y!==b.current?.line.y||W?.line.x!==b.current?.line.x)&&y(W),g.current){let{offsetWidth:q,offsetHeight:de}=g.current;g.current.style.transform=`translate(${Math.max(0,Math.min(D.x,window.innerWidth-q-28))}px, ${Math.min(D.y,window.innerHeight-de-28)}px)`}let{top:K,bottom:z}=x1(_,{left:D.x,right:D.x},O),G=Math.min(90,(z-K)/6),J=D.y<K+G?D.y-K-G:D.y>z-G?D.y-z+G:0;J&&_.scrollBy(0,Math.max(-14,Math.min(14,J/4))),I=requestAnimationFrame(L)});return()=>cancelAnimationFrame(I)},[c,e,r,n,x]);function R(_){if(_.button!==0||!_.isPrimary)return;_.currentTarget.setPointerCapture(_.pointerId);let O={x:_.clientX,y:_.clientY};w.current={id:_.pointerId,...O,from:O}}function S(_){let O=w.current;O?.id===_.pointerId&&(Object.assign(O,{x:_.clientX,y:_.clientY}),!(c||Math.hypot(O.x-O.from.x,O.y-O.from.y)<4)&&(p("pointer"),i([n])))}function C(_,O){w.current?.id===_.pointerId&&(c?k(O):w.current=null)}function P(_){if(c==="pointer")return;let O={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[_.key];if(_.key==="Enter"||_.key===" "){if(_.preventDefault(),c)return k(!0)}else if(!O||!c)return;_.preventDefault(),_.stopPropagation();let T=wK(r,e,n),N=b.current?T.findIndex(({beside:L,position:j})=>L===b.current.beside&&j===b.current.position):T.findIndex(({to:L})=>!L),I=T[Math.min(T.length-1,Math.max(0,N+(O??0)))];I&&(p("keys"),y(I),A(I),XT(I.to?M(I):(0,vi.__)("Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.","spacepress-admin"),"assertive"))}function M({beside:_,position:O}){let T=e.querySelector(`[data-block="${_}"]`),N=T&&pK(T)||gs(r.getBlockName(_),!r.getBlockRootClientId(_));return(0,vi.sprintf)({before:(0,vi.__)("Before \u201C%s\u201D","spacepress-admin"),inside:(0,vi.__)("Inside \u201C%s\u201D","spacepress-admin"),after:(0,vi.__)("After \u201C%s\u201D","spacepress-admin")}[O],N)}function A({line:_}){let O=document.querySelector(".studio-stage");if(!O||!x)return;let T=x.getBoundingClientRect(),N=T.width/(x.offsetWidth||1),{top:I,bottom:L}=x1(O,{left:T.left,right:T.right},!!O.closest("[data-narrow]")),j=T.top+_.y*N;(j<I+20||j>L-20)&&O.scrollBy({top:j-(I+L)/2,behavior:"instant"})}return(0,hs.jsxs)(hs.Fragment,{children:[(0,hs.jsx)("button",{ref:h,type:"button",className:"studio-drag","aria-label":(0,vi.__)("Drag to move","spacepress-admin"),"aria-description":(0,vi.__)("Or press Enter, choose a place with the arrow keys and press Enter again.","spacepress-admin"),"aria-pressed":c==="keys"||void 0,onPointerDown:R,onPointerMove:S,onPointerUp:_=>C(_,!0),onPointerCancel:_=>C(_,!1),onKeyDown:P,onBlur:()=>{c==="keys"&&k(!1)},children:(0,hs.jsx)(vK.Icon,{icon:tC,size:16})}),c==="pointer"&&(0,ZT.createPortal)((0,hs.jsxs)("div",{ref:g,className:"studio-chip",children:[o,f?.to&&(0,hs.jsx)("small",{children:M(f)})]}),document.querySelector(".studio")??document.body),c&&f?.to&&(0,ZT.createPortal)((0,hs.jsx)("div",{className:"studio-drop","data-upright":f.line.height>0||void 0,style:QT(t,f.line)}),document.querySelector(".studio-row-of-pages")??document.body)]})}var Xr,ZT,JT,vK,y1,vi,hs,QT,_K=u(()=>{"use strict";Xr=l(B(),1),ZT=l(vr(),1),JT=l(en(),1),vK=l(rt(),1),y1=l(Pe(),1),vi=l(Ie(),1);Ge();AT();gg();KT();hs=l(E(),1),QT=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height})});function Ype(e,t,n){let[o,r]=(0,w1.useState)(null),i=(0,Zp.useSelect)(s=>t?s(hg.store).getBlocks():null,[t]);return(0,w1.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let a=()=>{let{left:p,top:f,width:m,height:g}=s.getBoundingClientRect();r(h=>h&&h.x===p&&h.y===f&&h.width===m&&h.height===g?h:{x:p,y:f,width:m,height:g})};a();let d=setTimeout(a,260),c=new(e.ownerDocument.defaultView??window).ResizeObserver(a);return c.observe(s),()=>{clearTimeout(d),c.disconnect()}},[e,t,n,i]),o}function Kpe(e,t){let n=e.ownerDocument,o=performance.now()+5e3,r=!1,i=0,s=()=>{i=3};window.addEventListener("pointerdown",s,{capture:!0,once:!0}),n.addEventListener("pointerdown",s,{capture:!0,once:!0});let a=()=>{let d=e.querySelector(`[data-block="${t}"]`),c=d?.isContentEditable?d:d?.querySelector('[contenteditable="true"]');c&&!r&&(r=!0,o=performance.now()+1200),c&&document.activeElement===n.defaultView?.frameElement&&c.contains(n.getSelection()?.anchorNode??null)?i++:c&&i<3&&(i=0,n.defaultView?.focus(),c.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(c,0,c,0)),i<3&&performance.now()<o?requestAnimationFrame(a):(window.removeEventListener("pointerdown",s,!0),n.removeEventListener("pointerdown",s,!0))};requestAnimationFrame(a)}function Xpe({body:e,clientId:t,close:n}){let o=(0,Zp.useSelect)(hg.store),{insertBlock:r}=(0,Zp.useDispatch)(hg.store),i=o.getBlockRootClientId(t)??"",s=c=>!!(0,ma.getBlockType)(c)&&o.canInsertBlockType(c==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":c,i),a=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function d(c){n();let p=window.spContentBlocks?.[c],f=c==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,ma.createBlock)("core/buttons",{},[(0,ma.createBlock)("core/button")]):c==="core/group"?(0,ma.createBlock)(c,{layout:{type:"default"}},[(0,ma.createBlock)("core/heading"),(0,ma.createBlock)("core/paragraph")]):(0,ma.createBlock)(c,p&&window.spInline?.empty({...p,kind:"object"}));r(f,o.getBlockIndex(t)+1,i,!0,0),Kpe(e,f.innerBlocks[0]?.clientId??f.clientId)}return(0,fr.jsxs)(Zr.NavigableMenu,{role:"menu","aria-label":(0,bs.__)("Add below","spacepress-admin"),children:[(0,fr.jsx)(Zr.MenuGroup,{children:qpe.filter(({name:c,top:p})=>s(c)&&(!p||!i)).map(({name:c,label:p,icon:f})=>(0,fr.jsx)(Zr.MenuItem,{icon:f,iconPosition:"left",onClick:()=>d(c),children:p()},c))}),a.length>0&&(0,fr.jsx)(Zr.MenuGroup,{label:(0,bs.__)("Sections of this Space","spacepress-admin"),children:a.map(c=>(0,fr.jsx)(Zr.MenuItem,{onClick:()=>d(c),children:gs(c)},c))})]})}function v1({body:e,index:t,height:n,docked:o=!1}){let{clientId:r,root:i,name:s,movable:a,addable:d}=(0,Zp.useSelect)(f=>{let m=f(hg.store),g=m.getSelectedBlockClientId(),h=!!g&&m.getBlockEditingMode(g)==="default",w=g?m.getBlockRootClientId(g):null;return{clientId:g,root:w,name:g?m.getBlockName(g):null,movable:h&&m.canMoveBlock(g),addable:h&&m.hasInserterItems(w??void 0)}},[]),c=Ype(e,o?null:r,n);if(!r||!o&&!c||!a&&!d)return null;let p=gs(s,i==="");return(0,fr.jsxs)("div",{role:"toolbar","aria-label":p,className:"studio-block-tools",style:c?QT(t,c):void 0,children:[d&&(0,fr.jsx)(Zr.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:f,onToggle:m})=>(0,fr.jsx)("button",{type:"button","aria-label":(0,bs.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":f,onClick:m,children:(0,fr.jsx)(Zr.Icon,{icon:fc,size:16})}),renderContent:({onClose:f})=>(0,fr.jsx)(Xpe,{body:e,clientId:r,close:f})}),a&&(0,fr.jsx)(SK,{body:e,index:t,clientId:r,label:p},r)]})}var w1,hg,ma,Zr,Zp,bs,fr,qpe,eP=u(()=>{"use strict";w1=l(B(),1),hg=l(en(),1),ma=l(bi(),1),Zr=l(rt(),1),Zp=l(Pe(),1),bs=l(Ie(),1);Ge();_K();gg();ds();fr=l(E(),1),qpe=[{name:"core/heading",label:()=>(0,bs.__)("Heading","spacepress-admin"),icon:Lq,top:!1},{name:"core/paragraph",label:()=>(0,bs.__)("Text","spacepress-admin"),icon:Dq,top:!1},{name:"core/button",label:()=>(0,bs.__)("Button","spacepress-admin"),icon:IR,top:!1},{name:"core/image",label:()=>(0,bs.__)("Picture","spacepress-admin"),icon:$s,top:!1},{name:"core/group",label:()=>(0,bs.__)("Section","spacepress-admin"),icon:t5,top:!0},{name:"core/icon",label:()=>(0,bs.__)("Icon","spacepress-admin"),icon:rp,top:!1}]});import{unlock as Zpe}from"@spacepress-admin/admin-toolkit";function CK({on:e,postType:t,postId:n,onVersions:o}){let r=e&&bu(),i=`${t}/${n}`,s=(0,oP.useSelect)(S=>S(nP.store).getCurrentUser()?.id,[]),a=(0,oP.useSelect)(S=>r?rP(S(nP.store),t,n):void 0,[r,t,n]),[d,c]=(0,Nn.useState)([]),[p,f]=(0,Nn.useState)([]),[m,g]=(0,Nn.useState)(()=>!x0(i));(0,Nn.useEffect)(()=>{let S=()=>g(!x0(i));return S(),Ts(S)},[i]);let h=(0,Nn.useRef)({onVersions:o,busy:!1});h.current.onVersions=o,h.current.busy=d.length>0||p.length>0,(0,Nn.useEffect)(()=>(g0(r&&m?i:null),()=>g0(null)),[r,m,i]);let w=(0,Nn.useRef)(null),b=(0,Nn.useRef)(()=>{});(0,Nn.useEffect)(()=>{if(!r||!Number(n))return c([]);let S=0,C=!0,P=(O,T=!1)=>(0,tP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:td,post:O},keepalive:T}),M=async()=>{clearTimeout(S);let O=h.current.busy?RK:Jpe;try{let{allowed:T,people:N,versions:I}=await P(Number(n));if(!C)return;T||Yg(i),c(N),yI(N.map(({tab:L})=>L)),N.length&&(O=RK),w.current!==null&&w.current!==I&&h.current.onVersions(),w.current=I}catch(T){if(!C)return;let N=Qpe(T);if(N===404)return;(N===401||N===403)&&Yg(i),c([])}document.visibilityState==="visible"&&(S=window.setTimeout(()=>void M(),O))},A=()=>{document.visibilityState==="visible"&&M()},_=()=>void P(0,!0).catch(()=>{});return b.current=A,M(),document.addEventListener("visibilitychange",A),window.addEventListener("pagehide",_),()=>{C=!1,clearTimeout(S),document.removeEventListener("visibilitychange",A),window.removeEventListener("pagehide",_)}},[r,n,i]),(0,Nn.useEffect)(()=>r?()=>void(0,tP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:td,post:0}}).catch(()=>{}):void 0,[r]);let x=r&&m&&a==="connected",y=(0,Nn.useRef)(new Map),k=(0,Nn.useCallback)(()=>{let S=x?Ia(i,s):[],C=!1;for(let{client:M,shared:A}of S)C||=y.current.has(M)&&y.current.get(M)!==A?.versions,y.current.set(M,A?.versions);C&&h.current.onVersions();let P=new Map;for(let{client:M,info:A}of S){let _=A.id??M;P.set(_,{user:_,name:A.name,avatar:A.avatar_urls?.["48"]??"",color:S1(_),page:i,here:!0})}f(M=>{let A=Array.from(P.values());return JSON.stringify(M)===JSON.stringify(A)?M:A})},[x,i,s]);(0,Nn.useEffect)(()=>(k(),Ts(k)),[k]);let v=p.length>0;(0,Nn.useEffect)(()=>{v&&b.current()},[v]);let R=[...p];if(r&&m)for(let{user:S,name:C,avatar:P,page:M}of d)S!==s&&!R.some(A=>A.user===S)&&R.push({user:S,name:C,avatar:P,color:S1(S),page:M,here:!1});return{enabled:r,access:m,connection:a,people:R,page:i}}var Nn,tP,nP,oP,kK,S1,Jp,Jpe,RK,rP,Qpe,bg=u(()=>{"use strict";Nn=l(B(),1),tP=l(ao(),1),nP=l(yt(),1),oP=l(Pe(),1);Sr();kK=["#6F42C1","#D94145","#FBBF24","#FF35EE","#879F11","#0F766E","#00CFFF"],S1=e=>kK[e%kK.length],Jp=e=>["#FBBF24","#00CFFF"].includes(e)?"#16161b":"#fff",Jpe=12e3,RK=5e3,rP=(e,t,n)=>Zpe(e).getEntitySyncConnectionStatus?.("postType",t,n)?.status,Qpe=e=>e?.data?.status});function TK({person:e,size:t=22}){let[n,o]=(0,EK.useState)(!1);return(0,eo.jsx)("span",{className:"studio-face",title:e.name,style:{"--size":t+"px","--person":e.color,"--person-ink":Jp(e.color)},children:e.avatar&&!n?(0,eo.jsx)("img",{src:e.avatar,alt:"",onError:()=>o(!0)}):Array.from(e.name)[0]?.toUpperCase()})}function _1({people:e,page:t}){let n=e.filter(o=>o.page===t);return n.length?(0,eo.jsxs)("span",{className:"studio-faces",role:"img","aria-label":(0,Mn.sprintf)((0,Mn.__)("Here now: %s","spacepress-admin"),n.map(({name:o})=>o).join(", ")),children:[n.slice(0,3).map(o=>(0,eo.jsx)(TK,{person:o,size:16},o.user)),n.length>3&&(0,eo.jsxs)("small",{children:["+",n.length-3]})]}):null}function PK({people:e,pages:t,following:n,go:o,follow:r}){if(!e.length)return null;let i=s=>t.find(a=>a.key===s.page)?.title??(0,Mn.__)("Another page","spacepress-admin");return(0,eo.jsx)(ga.Dropdown,{popoverProps:{placement:"bottom-end",offset:6,className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,eo.jsxs)("button",{type:"button",className:"studio-people","aria-haspopup":"true","aria-expanded":s,onClick:a,"aria-label":(0,Mn.sprintf)((0,Mn._n)("%1$d other person is editing: %2$s","%1$d other people are editing: %2$s",e.length,"spacepress-admin"),e.length,e.map(({name:d})=>d).join(", ")),children:[e.slice(0,3).map(d=>(0,eo.jsx)(TK,{person:d},d.user)),e.length>3&&(0,eo.jsxs)("small",{children:["+",e.length-3]})]}),renderContent:({onClose:s})=>(0,eo.jsxs)(ga.NavigableMenu,{role:"menu","aria-label":(0,Mn.__)("People editing","spacepress-admin"),children:[e.map(a=>(0,eo.jsxs)(ga.MenuGroup,{label:(0,Mn.sprintf)((0,Mn.__)("%1$s \xB7 %2$s","spacepress-admin"),a.name,i(a)),children:[(0,eo.jsx)(ga.MenuItem,{onClick:()=>{s(),o(a)},children:(0,Mn.sprintf)((0,Mn.__)("Go to %s","spacepress-admin"),a.name)}),(0,eo.jsx)(ga.MenuItem,{onClick:()=>{s(),r(n===a.user?null:a)},children:n===a.user?(0,Mn.sprintf)((0,Mn.__)("Stop following %s","spacepress-admin"),a.name):(0,Mn.sprintf)((0,Mn.__)("Follow %s","spacepress-admin"),a.name)})]},a.user)),(0,eo.jsx)("p",{className:"studio-hint",children:(0,Mn.__)("They can edit these pages too, and see your changes as you type.","spacepress-admin")})]})})}var EK,ga,Mn,eo,k1=u(()=>{"use strict";EK=l(B(),1),ga=l(rt(),1),Mn=l(Ie(),1);bg();eo=l(E(),1)});function R1(){return(0,NK.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,IK.__)("Unsaved changes","spacepress-admin")})}function eue(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function C1({page:e,copy:t,onLoad:n,...o}){let r=t&&"html"in t;return(0,MK.createElement)("iframe",{...o,key:r?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...r?{srcDoc:t.html}:{src:eue(e,t)},onLoad:i=>n?.(i.currentTarget)})}var IK,NK,MK,E1=u(()=>{"use strict";IK=l(Ie(),1),NK=l(E(),1),MK=l(B(),1)});function oue(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let a=i.getPropertyValue(s);if(!a.includes("vh"))continue;let d=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,a,d)),i.setProperty(s,a.replace(nue,(c,p)=>Number(p)*T1/100+"px"),d)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function rue(e){let t=e.contentDocument?.documentElement;if(!t)return T1;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(tue,Math.max(120,Math.ceil(o)))}function iP(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,oue(n,i),t(rue(e))},a=()=>{r||=requestAnimationFrame(s)},d=new o.ResizeObserver(a);d.observe(n.body);let c=new WeakSet,p=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))c.has(h)||(c.add(h),d.observe(h))},f=new MutationObserver(p);f.observe(n.body,{childList:!0,subtree:!0}),p();let m=new MutationObserver(a);m.observe(n.head,{childList:!0});let g=h=>{(h.target.localName==="link"||h.target.localName==="img")&&a()};return n.addEventListener("load",g,!0),s(),()=>{cancelAnimationFrame(r),d.disconnect(),m.disconnect(),f.disconnect(),n.removeEventListener("load",g,!0);for(let h of i.reverse())h()}}function AK(e,t,n,o){let[r,i]=(0,xg.useState)(null),[s,a]=(0,xg.useState)(null);return(0,xg.useEffect)(()=>{let d=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!d)return;let c=e.ownerDocument,p=c.createElement("style");p.dataset.studio="",p.textContent=iue,c.head.append(p);let f=iP(d,b=>i(x=>x?.page===t&&x.height===b?x:{page:t,height:b})),m=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),g=()=>{h.disconnect(),clearTimeout(w),a(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{m()&&g()}),w=setTimeout(g,6e3);return m()?g():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(w),f(),p.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var xg,T1,tue,nue,xs,iue,sP=u(()=>{"use strict";xg=l(B(),1),T1=640,tue=2e4,nue=/(-?\d*\.?\d+)[sld]?vh\b/g;xs="var(--studio-line, 1.5px)",iue=`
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
`});function aue({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,LK.useDispatch)(DK.store),r=e.path===null?"":e.link,i=(0,OK.useCopyToClipboard)(r,()=>void o((0,to.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,Bt.jsxs)("div",{className:"studio-board__tools",children:[(0,Bt.jsx)(gt,{icon:Qd,size:16,label:(0,to.sprintf)((0,to.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,Bt.jsx)(gt,{ref:i,icon:Gf,size:16,label:(0,to.sprintf)((0,to.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,Bt.jsx)(ys.DropdownMenu,{icon:AC,label:(0,to.sprintf)((0,to.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,Bt.jsxs)(ys.MenuGroup,{children:[r&&(0,Bt.jsx)(ys.MenuItem,{icon:Yi,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,to.__)("Open live page","spacepress-admin")}),(0,Bt.jsx)(ys.MenuItem,{icon:Qd,iconPosition:"left",onClick:()=>{s(),t()},children:(0,to.__)("Preview","spacepress-admin")}),n&&(0,Bt.jsx)(ys.MenuItem,{icon:ir,iconPosition:"left",onClick:()=>{s(),n()},children:(0,to.__)("Page settings","spacepress-admin")})]})})]})}function lue({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:a,unsaved:d,people:c,onHeight:p,open:f,preview:m,openTools:g}){let[h,w]=(0,Pl.useState)(T1),b=(0,Pl.useRef)(void 0);(0,Pl.useEffect)(()=>()=>b.current?.(),[]);let x=s??h;return(0,Pl.useEffect)(()=>p(e.key,x),[p,e.key,x]),(0,Bt.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:sue(t,x),"aria-label":e.title,children:[(0,Bt.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,Bt.jsx)(ys.Icon,{icon:Ki,size:15}),(0,Bt.jsx)("span",{className:"studio-board__name",children:e.title}),d&&(0,Bt.jsx)(R1,{}),(0,Bt.jsx)(_1,{people:c,page:e.key}),e.path===null&&(0,Bt.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,to.__)("Scheduled","spacepress-admin"):(0,to.__)("Draft","spacepress-admin")}),(0,Bt.jsx)(aue,{page:e,preview:m,openTools:i?g:void 0})]}),(0,Bt.jsxs)("div",{className:"studio-board__sheet",children:[(0,Bt.jsx)(C1,{page:e,copy:n,inert:"true","aria-hidden":!0,style:{width:r,height:h},onLoad:y=>{b.current?.(),b.current=iP(y,w)}}),(!i||!a)&&(0,Bt.jsx)("button",{type:"button",onClick:y=>{let k=y.currentTarget.getBoundingClientRect();f(y.detail?(y.clientY-k.top)/k.height*x:0)},"aria-label":(0,to.sprintf)((0,to.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function VK({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:a,people:d,onHeight:c,open:p,preview:f,openTools:m}){let{pages:g,key:h,unsaved:w}=e,b=(0,Pl.useRef)(new Map),x=y=>((!i||y.key!==h||!b.current.has(y.key))&&b.current.set(y.key,a(y)),b.current.get(y.key)??null);return(0,Bt.jsx)(Bt.Fragment,{children:g.map((y,k)=>(o||y.key===h)&&(0,Bt.jsx)(lue,{page:y,index:o?k:0,copy:x(y),home:y.path!==null&&y.path===t,width:r,active:y.key===h,editorHeight:y.key===h?s:void 0,editable:n.editable,unsaved:w.has(y.key),people:d,onHeight:c,open:v=>p(y,k,v),preview:()=>f(y),openTools:m},y.key))})}var Pl,ys,OK,LK,to,DK,Bt,sue,BK=u(()=>{"use strict";Pl=l(B(),1),ys=l(rt(),1),OK=l(or(),1),LK=l(Pe(),1),to=l(Ie(),1);Ge();DK=l(bo(),1);k1();E1();sP();ds();Bt=l(E(),1),sue=(e,t)=>({"--i":e,"--h":t})});import{errorMessage as cue}from"@spacepress-admin/admin-toolkit";function FK({versions:e,close:t}){let[n]=(0,yg.useState)(e.draft),[o,r]=(0,yg.useState)(()=>e.versions.find(({id:p})=>p===n?.id)?.chat??[]),[i,s]=(0,yg.useState)(!1),[a,d]=(0,yg.useState)("");if(!n)return null;async function c(){s(!0),d("");try{await(0,HK.default)({path:`/spacepress-admin/v1/reviews/${n.id}/chat`,method:"POST",data:{pages:o}}),await e.reload(),t()}catch(p){d(cue(p,(0,ha.__)("The pages could not be chosen. Try again.","spacepress-admin"))),s(!1)}}return(0,ba.jsxs)(xa.Modal,{title:(0,ha.sprintf)((0,ha.__)("Choose pages of Version %d for a chat","spacepress-admin"),n.number),className:"studio-chat",onRequestClose:t,children:[(0,ba.jsx)("p",{children:(0,ha.__)("The review card in your own chat will have these pages selected. The chat gets their text only when you press \u201CTell the chat\u201D there. Editor notes, names of others and changes after this version are never included.","spacepress-admin")}),a&&(0,ba.jsx)(xa.Notice,{status:"error",isDismissible:!1,children:a}),n.items.map(({id:p,title:f})=>(0,ba.jsx)(xa.CheckboxControl,{__nextHasNoMarginBottom:!0,label:f||(0,ha.__)("(no title)","spacepress-admin"),checked:o.includes(p),disabled:i,onChange:m=>r(m?[...o,p]:o.filter(g=>g!==p))},p)),(0,ba.jsxs)("footer",{children:[(0,ba.jsx)(xa.Button,{variant:"tertiary",onClick:t,children:(0,ha.__)("Cancel","spacepress-admin")}),(0,ba.jsx)(xa.Button,{variant:"primary",isBusy:i,disabled:i,onClick:()=>void c(),children:(0,ha.__)("Use these pages","spacepress-admin")})]})]})}var yg,HK,xa,ha,ba,jK=u(()=>{"use strict";yg=l(B(),1),HK=l(ao(),1),xa=l(rt(),1),ha=l(Ie(),1),ba=l(E(),1)});import{unlock as due}from"@spacepress-admin/admin-toolkit";function pue(){let e=(0,$K.useSelect)(n=>n(P1.store).getSelectedBlockClientIds().join(" "),[]);if(!e||!zK)return null;let t=e.split(" ");return(0,Ct.jsx)("div",{className:"studio-add-note",role:"presentation",onMouseDown:n=>n.preventDefault(),children:(0,Ct.jsx)(zK.Slot,{fillProps:{clientId:t[0],clientIds:t,onClose:()=>{}}})})}function GK({notes:e}){return e.supported?(0,Ct.jsx)(gt,{icon:eC,className:"studio-notes-button",pressed:e.open,onClick:()=>e.setOpen(!e.open),label:e.waiting?(0,$t.sprintf)((0,$t._n)("Notes, %d open","Notes, %d open",e.waiting,"spacepress-admin"),e.waiting):(0,$t.__)("Notes","spacepress-admin"),children:e.waiting>0&&(0,Ct.jsx)("small",{children:e.waiting})}):null}function qK({notes:e,comments:t,room:n}){let[o,r]=(0,UK.useState)("notes");return e.open?(0,Ct.jsxs)("aside",{className:"studio-panel studio-notes","aria-label":(0,$t.__)("Notes and comments","spacepress-admin"),children:[(0,Ct.jsxs)("header",{children:[t?(0,Ct.jsx)(aa,{label:(0,$t.__)("Show","spacepress-admin"),value:o,onChange:r,options:[{value:"notes",label:(0,$t.__)("Editor notes","spacepress-admin"),content:(0,$t.__)("Editor notes","spacepress-admin")},{value:"comments",label:(0,$t.__)("Page comments","spacepress-admin"),content:(0,$t.__)("Page comments","spacepress-admin")}]}):(0,Ct.jsx)("strong",{children:(0,$t.__)("Editor notes","spacepress-admin")}),(0,Ct.jsx)(gt,{icon:js,label:(0,$t.__)("Close notes","spacepress-admin"),onClick:()=>e.setOpen(!1)})]}),o==="comments"&&t?(0,Ct.jsxs)("div",{className:"studio-notes__comments",children:[(0,Ct.jsx)("p",{children:(0,$t.__)("Page comments are about the published page. Everyone with access to its comments can read them. Editor notes are never copied there.","spacepress-admin")}),(0,Ct.jsxs)("a",{className:"studio-action",href:t,target:"_blank",rel:"noopener noreferrer",children:[(0,Ct.jsx)(WK.Icon,{icon:Yi,size:16}),(0,$t.__)("Open page comments","spacepress-admin")]})]}):(0,Ct.jsxs)(Ct.Fragment,{children:[(0,Ct.jsx)("p",{className:"studio-hint",children:(0,$t.__)("Only people who can edit this page see these.","spacepress-admin")}),e.place==="lost"&&(0,Ct.jsxs)("div",{className:"studio-ask",role:"status",children:[(0,Ct.jsxs)("p",{children:[(0,$t.__)("Needs a new location. What this note was about is no longer on the page.","spacepress-admin"),e.label?` \u201C${e.label}\u201D`:""]}),(0,Ct.jsx)("div",{children:(0,Ct.jsx)("button",{type:"button",className:"studio-action",disabled:!e.reattach,onClick:()=>void e.reattach?.(),children:e.reattach?(0,$t.__)("Attach to what is selected","spacepress-admin"):(0,$t.__)("Select something on the page","spacepress-admin")})})]}),e.react&&e.place==="here"&&e.label&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,$t.sprintf)((0,$t.__)("About: %s","spacepress-admin"),e.label)}),e.react&&e.place==="page"&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,$t.__)("About the whole page.","spacepress-admin")}),(0,Ct.jsx)(pue,{}),!e.total&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,$t.__)("No notes yet. Select a block or some words, then add one.","spacepress-admin")}),(0,Ct.jsx)("div",{ref:n,className:"studio-notes__room"})]})]}):null}var UK,P1,WK,$K,$t,Ct,zK,aP=u(()=>{"use strict";UK=l(B(),1),P1=l(en(),1),WK=l(rt(),1),$K=l(Pe(),1),$t=l(Ie(),1);Ge();ds();Ct=l(E(),1),{NoteIconSlotFill:zK}=due(P1.privateApis)});function Qp(e,t){let n=CSS.escape(t);return e.querySelector(`[data-sp-edit="${n}"], [data-sp-edit-media="${n}"], [data-sp-edit-url="${n}"]`)}function uue(e,{doc:t,Y:n},o){let r=e.select(cP.store),i=r.getBlockName(o),s=t.getMap("document").get("blocks"),a=[...r.getBlockParents(o),o].map(d=>r.getBlockIndex(d));for(let[d,c]of a.entries()){let p=s&&c<s.length?s.get(c):void 0;if(!s||!p)return null;if(d===a.length-1)return i&&p.get("name")===i?{block:n.createRelativePositionFromTypeIndex(s,c),name:i}:null;s=p.get("innerBlocks")}return null}function XK(e,t,n,o){let{Y:r,doc:i}=t,s=r.createAbsolutePositionFromRelativePosition(n,i);if(!s)return null;let a=s.type,d=s.index;if(!(a instanceof r.Array)||!("length"in a)||a.length>0&&!lP(a.get(0))){let m=s.type;for(;m&&!(lP(m)&&m.parent instanceof r.Array);)m=m.parent;if(!m)return null;a=m.parent,d=YK(a,m)}let c=[];for(;;){if(d<0||d>=a.length)return null;c.unshift(d);let m=a.parent;if(!m||!lP(m))break;a=m.parent,d=YK(a,m)}let p=e.select(cP.store),f="";for(let m of c){let g=p.getBlockOrder(f)[m];if(!g)return null;f=g}return o&&p.getBlockName(f)!==o?null:f}function YK(e,t){for(let n=0;n<e.length;n++)if(e.get(n)===t)return n;return-1}function dP(e,t,n,o,r){let i=n?.closest("[data-block]"),s=i?.dataset.block&&uue(e,t,i.dataset.block);if(!i||!s)return null;let a=n.closest(wg),d=a&&i.contains(a)?a:null,c=(d??i).getBoundingClientRect();return{...s,...d&&{field:vg(d)},x:KK(o,c.left,c.width),y:KK(r,c.top,c.height)}}function N1(e,t,n,{block:o,name:r,field:i}){let s=XK(e,t,o,r),a=s&&Sg(n,s);return a?i===void 0?a:Qp(a,i):null}function _g(e,t,n){let o=n?.cursorPosition?.relativePosition??n?.cursorStartPosition?.relativePosition??n?.blockPosition;return o?XK(e,t,o):n?.startEndpoint?_g(e,t,n.startEndpoint):null}function fP(e,{field:t,words:n,length:o}){if(!t)return null;let r=Qp(e,t),i=pP(t);if(!i||!n||I1(r)===n)return r;let[,s,,a=""]=i,d=uP(e,s),c=Array.from({length:d},(p,f)=>Qp(e,`${s}.${f}${a}`)).filter(p=>I1(p)===n);return c.length?c.length===1?c[0]:null:o===d?r:null}var cP,wg,vg,Sg,lP,KK,I1,pP,uP,kg=u(()=>{"use strict";cP=l(en(),1),wg="[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]",vg=e=>e.getAttribute("data-sp-edit")??e.getAttribute("data-sp-edit-media")??e.getAttribute("data-sp-edit-url")??"";Sg=(e,t)=>e.querySelector(`[data-block="${CSS.escape(t)}"]`);lP=e=>!!e&&typeof e=="object"&&"get"in e&&"parent"in e&&!("insert"in e)&&typeof e.get("name")=="string"&&e.get("innerBlocks")!==void 0;KK=(e,t,n)=>n>0?Math.round(Math.min(1,Math.max(0,(e-t)/n))*1e3)/1e3:0;I1=e=>(e?.textContent??e?.getAttribute("alt")??"").replace(/\s+/g," ").trim().slice(0,200),pP=e=>/^(.*)\.(\d+)(\..*)?$/.exec(e),uP=(e,t)=>new Set(Array.from(e.querySelectorAll("[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]"),n=>vg(n)).filter(n=>n.startsWith(t+".")).map(n=>n.slice(t.length+1).split(".")[0])).size});function JK(e,t,n,o){let i=e-n,s=(t+24*i)*o,a=Math.exp(-24*o);return[n+(i+s)*a,(t-24*s)*a]}function bue(e,t,n){let o=e.createRange();for(let r=t.top;r<=t.bottom;r+=n)for(let i=t.left;i<=t.right;i+=n){let s=e.caretPositionFromPoint?.(i,r),a=s?void 0:e.caretRangeFromPoint?.(i,r),d=s?.offsetNode??a?.startContainer,c=s?.offset??a?.startOffset??0;if(d?.nodeType===Node.TEXT_NODE){o.setStart(d,Math.max(0,c-1)),o.setEnd(d,Math.min(d.textContent?.length??0,c+1));for(let p of o.getClientRects())if(i>=p.left&&i<=p.right&&r>=p.top&&r<=p.bottom)return!0}}return!1}function eX({page:e,body:t,stage:n,me:o}){let r=(0,M1.useRef)(null),i=(0,QK.useRegistry)();return(0,M1.useEffect)(()=>{let s=r.current,a=t.ownerDocument.defaultView?.frameElement;if(!s||!a)return;let d=new Map,c=window.matchMedia("(prefers-reduced-motion: reduce)"),p=0,f=0,m=(x,y)=>{let k=eu("studio-pointer",s);k.innerHTML=`<svg width="18" height="20" viewBox="0 0 18 20"><path d="${fue}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" /></svg>`;let v=eu("studio-pointer__name",k),R=eu("studio-beside",s),S=eu("studio-face",R),C=eu("studio-beside__name",R),P=eu("studio-their-field",s);v.textContent=C.textContent=R.title=x,S.textContent=Array.from(x)[0]?.toUpperCase()??"";for(let M of[k,R,P])M.style.setProperty("--person",y),M.style.setProperty("--person-ink",Jp(y));return{pointer:k,flag:v,badge:R,label:C,field:P,x:0,y:0,vx:0,vy:0,shown:!1,moved:0,anchor:"",side:null,block:null,since:0}},g=x=>{for(let y of[x.pointer,x.badge,x.field])y.remove()};function h(x){p=0;let y=Yo(e),k=y?Ia(e,o):[];for(let[I,L]of d)k.some(j=>j.client===I)||(g(L),d.delete(I));if(!y||!k.length)return;let v=Math.min(.05,f?(x-f)/1e3:.016);f=x;let R=s.getBoundingClientRect(),S=a.getBoundingClientRect(),C=S.width/(a.offsetWidth||1),P=n.getBoundingClientRect(),M=Array.from(n.parentElement?.querySelectorAll(".studio-inspector, .studio-notes")??[],I=>I.getBoundingClientRect()).filter(I=>I.width&&I.top<P.top+200),A=Array.from(n.querySelectorAll(".studio-board"),I=>I.getBoundingClientRect()).filter(I=>I.left>S.right),_=Math.min(P.right,...[...M,...A].map(I=>I.left)),O=_-S.right,T=I=>{let j=(I&&N1(i,y,t,I))?.getBoundingClientRect();return j&&j.width?{left:S.left+j.left*C,top:S.top+j.top*C,width:j.width*C,height:j.height*C}:null},N=new Map;for(let{client:I,info:L,shared:j,selection:D}of k){let H=S1(L.id??I),V=d.get(I);V||d.set(I,V=m(L.name,H));let U=T(j?.pointer);if(U&&j?.pointer){let J=U.left+U.width*j.pointer.x-R.left,q=U.top+U.height*j.pointer.y-R.top,de=JSON.stringify(j.pointer);if(de!==V.anchor){V.anchor=de,V.moved=x;let ye=V.flag.offsetWidth;V.side=mue.find(([Ce,ce,he])=>{let re=J+R.left+(Ce.endsWith("left")?ce-ye:ce),Se=q+R.top+he;if(re<P.left||re+ye>_||Se<P.top)return!1;let ue=(Z,me)=>[(Z-S.left)/C,(me-S.top)/C],[Y,fe]=ue(re,Se),[Q,we]=ue(re+ye,Se+20);return!bue(t.ownerDocument,{left:Y,top:fe,right:Q,bottom:we},5/C)})?.[0]??null,V.pointer.dataset.side=V.side??""}!V.shown||c.matches?Object.assign(V,{x:J,y:q,vx:0,vy:0,shown:!0}):([V.x,V.vx]=JK(V.x,V.vx,J,v),[V.y,V.vy]=JK(V.y,V.vy,q,v));let ie=V.y<P.top-R.top||V.y>P.bottom-R.top||V.x>P.right-R.left||V.x<0;V.pointer.hidden=ie,V.pointer.style.transform=`translate(${V.x}px, ${V.y}px)`,V.pointer.dataset.kind=j.touch?"touch":"mouse",V.pointer.toggleAttribute("data-named",V.side!==null&&x-V.moved<ZK),V.pointer.toggleAttribute("data-resting",x-V.moved>gue)}else V.pointer.hidden=!0,V.shown=!1;let W=T(j?.focus);V.field.hidden=!W,W&&Object.assign(V.field.style,{transform:`translate(${W.left-R.left-4}px, ${W.top-R.top-4}px)`,width:W.width+8+"px",height:W.height+8+"px"});let K=_g(i,y,D),z=K?Sg(t,K)?.getBoundingClientRect():void 0,G=W??(z&&{left:0,top:S.top+z.top*C,width:0,height:z.height*C});if(K!==V.block&&(V.block=K,V.since=x),V.badge.hidden=!G,G){let J=Math.max(P.top+50,Math.min(G.top,P.bottom-30)),q=G.top+G.height<P.top+50||G.top>P.bottom-20,de=Math.round(G.top),ie=N.get(de)??0;N.set(de,ie+1),V.badge.hidden=q,V.badge.dataset.kind=O>=mP?"face":"bar",V.badge.toggleAttribute("data-named",O>=hue&&x-V.since<ZK),V.badge.style.transform=O>=mP?`translate(${S.right-R.left+5}px, ${J-R.top+ie*24}px)`:`translate(${(O>=6?S.right+2+ie*4:Math.max(P.left,S.left-5-ie*4))-R.left}px, ${G.top-R.top}px)`,V.badge.style.height=O>=mP?"":G.height+"px"}}p=requestAnimationFrame(h)}let w=()=>{p||=requestAnimationFrame(h)};w();let b=Ts(w);return()=>{b(),cancelAnimationFrame(p);for(let x of d.values())g(x)}},[e,t,n,o,i]),(0,tX.jsx)("div",{ref:r,className:"studio-others","aria-hidden":"true"})}var M1,QK,tX,fue,mue,ZK,gue,mP,hue,eu,nX=u(()=>{"use strict";M1=l(B(),1),QK=l(Pe(),1);kg();Sr();bg();tX=l(E(),1),fue="M1.25 1.25L6.2 17.6L9.3 11.4L15.8 9.8Z",mue=[["below",12,15],["below left",-6,15],["above",12,-21],["above left",-6,-21]],ZK=1600,gue=5e3,mP=28,hue=92,eu=(e,t)=>{let n=document.createElement("div");return n.className=e,t.append(n),n}});function rX({people:e,me:t,switcher:n,body:o,live:r,stage:i,index:s}){let a=(0,A1.useRegistry)(),{createInfoNotice:d}=(0,A1.useDispatch)(oX.store),[c,p]=(0,Bo.useState)(null),{pages:f,key:m,open:g,loading:h}=n,w=c?e.find(({user:M})=>M===c.user):void 0,b=(0,Bo.useRef)({name:""});w&&(b.current.name=w.name);let x=(0,Bo.useCallback)(M=>{p(null),M&&d(M,{type:"snackbar",id:"studio-follow"})},[d]),y=(0,Bo.useCallback)((M,A)=>{let _=Yo(m),O=_&&Ia(m,t).find(({client:I,info:L})=>(L.id??I)===M);if(!_||!O||!o)return;let{view:T,pointer:N}=O.shared??{};for(let I of A?[T,N]:[N,T]){let L=I&&N1(a,_,o,I)?.getBoundingClientRect();if(I&&L)return L.top+L.height*I.y;let j=_g(a,_,O.selection),D=j?Sg(o,j)?.getBoundingClientRect():void 0;if(D)return D.top}},[m,t,o,a]);(0,Bo.useEffect)(()=>{c&&!w&&x((0,Rg.sprintf)((0,Rg.__)("%s is not editing any more.","spacepress-admin"),b.current.name))},[c,w,x]);let k=w?.page,v=(0,Bo.useRef)(null);(0,Bo.useEffect)(()=>{if(!c||!k||k===m){v.current=null;return}if(v.current===k)return;let M=f.find(A=>A.key===k);M?(v.current=k,g(M)):h||x((0,Rg.__)("That page is not in this list.","spacepress-admin"))},[c,k,m,f,g,h,x]);let{show:R}=i,S=(0,Bo.useRef)(R);S.current=R,(0,Bo.useEffect)(()=>{if(!c||k!==m||!r)return;let M,A=()=>{let T=y(c.user,c.stay);T===void 0||M!==void 0&&Math.abs(T-M)<24||(M=T,S.current(s,T),c.stay||p(null))};A();let _=c.stay?0:window.setTimeout(()=>p(null),1500),O=Ts(A);return()=>{clearTimeout(_),O()}},[c,k,m,r,s,y]);let C=c?.stay?c.user:null,P=i.stage;return(0,Bo.useEffect)(()=>{if(C===null)return;let M=O=>{O instanceof KeyboardEvent&&["Shift","Control","Alt","Meta"].includes(O.key)||x()},A=o?.ownerDocument,_=[window,A].filter(O=>!!O);for(let O of _)O.addEventListener("keydown",M,!0);for(let O of[P,A])for(let T of["wheel","touchmove","pointerdown"])O?.addEventListener(T,M,{capture:!0,passive:!0});return()=>{for(let O of _)O.removeEventListener("keydown",M,!0);for(let O of[P,A])for(let T of["wheel","touchmove","pointerdown"])O?.removeEventListener(T,M,!0)}},[C,o,P,x]),{following:C!==null&&w?w:null,go:({user:M})=>p({user:M,stay:!1}),follow:M=>M?p({user:M.user,stay:!0}):x()}}var Bo,A1,Rg,oX,iX=u(()=>{"use strict";Bo=l(B(),1),A1=l(Pe(),1),Rg=l(Ie(),1),oX=l(bo(),1);kg();Sr()});import{errorMessage as xue,unlock as dX}from"@spacepress-admin/admin-toolkit";function pX({on:e,postType:t,postId:n,body:o}){let r=(0,mr.useRegistry)(),{createErrorNotice:i,createSuccessNotice:s}=(0,mr.useDispatch)(cX.store),a=t===sX,d=(0,mr.useSelect)(_=>{let O=e&&_(Cg.store).getPostType(t)?.supports?.editor;return Array.isArray(O)&&O.some(T=>T.notes)},[e,t]),c=(0,mr.useSelect)(_=>_(aX).getActiveComplementaryArea("core")===L1,[])&&e&&d,p=(0,mr.useSelect)(_=>d&&Number(n)?_(Cg.store).getEntityRecords("root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}):null,[d,n]);(0,zn.useEffect)(()=>{if(!d||!Number(n))return;let _=`${t}/${n}`,O=new Map,T=!0,N=()=>{let I=!1;for(let{client:L,shared:j}of Ia(_,void 0))I||=!T&&j?.notes!==void 0&&O.get(L)!==j.notes,O.set(L,j?.notes);T=!1,I&&r.dispatch(Cg.store).invalidateResolution("getEntityRecords",["root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}])};return N(),Ts(N)},[d,t,n,r]);let f=(0,zn.useMemo)(()=>(p??[]).filter(({parent:_,status:O})=>!_&&O!=="trash"),[p]),m=f.filter(({status:_})=>_==="hold").length,g=(0,mr.useSelect)(_=>dX(_(V1.store)).getSelectedNote?.(),[]),h=(0,zn.useCallback)(_=>{let O=r.dispatch(aX);_?O.enableComplementaryArea("core",L1):O.disableComplementaryArea("core")},[r]),w=(0,zn.useCallback)((_,O,T=!1)=>{let N=r.dispatch(ws.store);N.__unstableMarkNextChangeAsNotPersistent({history:"ignore"}),N.updateBlockAttributes(_,O),T||N.__unstableMarkLastChangeAsPersistent()},[r]);(0,zn.useEffect)(()=>{if(!e||!d||a||!o)return;let _=r.select(ws.store),O=()=>{let I=new Map,L=_.getClientIdsWithDescendants();for(let j of L)for(let D of tu(_.getBlockAttributes(j)))I.set(D,[...I.get(D)??[],j]);return{ids:new Set(L),found:I}},T=O(),N=_.getBlocks();return r.subscribe(()=>{if(_.getBlocks()===N)return;N=_.getBlocks();let I=T;T=O();for(let[L,j]of T.found){let D=j.filter(U=>I.ids.has(U));if(!D.length||D.length===j.length)continue;let H=j.filter(U=>lX(_.getBlockAttributes(U),L)),V=H.some(U=>D.includes(U))||!H.length?D:H;for(let U of j){if(V.includes(U))continue;let W=_.getBlockAttributes(U),K=Object.fromEntries(Object.entries(W).flatMap(([z,G])=>z!=="metadata"&&lX({value:G},L)?[[z,String(G).replace(new RegExp(`<mark[^>]*data-id="${L}"[^>]*>(.*?)</mark>`,"gs"),"$1")]]:[]));w(U,{...K,metadata:gP(W,tu(W).filter(z=>z!==L))})}}},ws.store)},[e,d,a,o,r,w]);let b=(0,mr.useSelect)(_=>a?_(ws.store).getBlockOrder()[0]??null:null,[a]),x=(0,mr.useSelect)(_=>b?tu(_(ws.store).getBlockAttributes(b)).join():"",[b]);(0,zn.useEffect)(()=>{if(!e||!b||!p||!o)return;let _=f.map(({id:T})=>T),O=r.select(ws.store).getBlockAttributes(b);O&&tu(O).join()!==_.join()&&w(b,{metadata:gP(O,_)},!0),p1(r,sX,n)},[e,b,p,o,f,x,r,w,n]);let[y,k]=(0,zn.useState)(null);(0,zn.useEffect)(()=>{let _=o?.ownerDocument;if(!e||!a||!_)return k(null);let O=T=>{let N=T.target.closest?.(wg);k(N?vg(N):null)};return _.addEventListener("click",O,!0),()=>_.removeEventListener("click",O,!0)},[e,a,o]),(0,zn.useEffect)(()=>{if(!(!e||!a||!o))return Eg=()=>{let _=y?Qp(o,y):null,O=_&&vg(_);if(!O)return null;let T=pP(O);return{field:O,words:I1(_),label:_.getAttribute("aria-label")?.slice(0,200)||void 0,...T&&{length:uP(o,T[1])}}},()=>{Eg=null}},[e,a,o,y]);let v=f.find(({id:_})=>_===g),R=v?.meta?._sp_note_target,S=(0,mr.useSelect)(_=>{let O=_(ws.store);return v&&!a?O.getClientIdsWithDescendants().some(T=>tu(O.getBlockAttributes(T)).includes(v.id)):!0},[v,a]),C=(0,zn.useRef)(null),P=v?a?R?.field?o&&fP(o,R)?"here":"lost":"page":S?"here":"lost":null;(0,zn.useEffect)(()=>{if(!c||!a||!o||!R&&!y)return;let _=()=>{let T=R?fP(o,R):Qp(o,y);T!==C.current&&(C.current?.removeAttribute("data-studio-noted"),T?.setAttribute("data-studio-noted",""),C.current=T)};_();let O=new MutationObserver(_);return O.observe(o,{childList:!0,subtree:!0}),()=>{O.disconnect(),C.current?.removeAttribute("data-studio-noted"),C.current=null}},[c,a,o,R,y]);let M=(0,mr.useSelect)(_=>_(ws.store).getSelectedBlockClientId(),[]),A=(0,zn.useCallback)(async()=>{if(!(!v||!M))try{if(a){let _=Eg?.();if(!_?.field)throw new Error((0,O1.__)("Choose the text or picture on the page first.","spacepress-admin"));await r.dispatch(Cg.store).saveEntityRecord("root","comment",{id:v.id,meta:{_sp_note_target:_}},{throwOnError:!0})}else{let _=r.select(ws.store).getBlockAttributes(M);w(M,{metadata:gP(_,[...tu(_),v.id])})}s((0,O1.__)("The note is attached here now.","spacepress-admin"),{type:"snackbar",id:"studio-note"})}catch(_){i(xue(_,(0,O1.__)("The note could not be attached. It is still in the list.","spacepress-admin")),{type:"snackbar",id:"studio-note"})}},[v,M,a,r,w,i,s]);return{supported:d,open:c,setOpen:h,waiting:m,total:f.length,react:a,place:P,label:R?.label??R?.words,reattach:M&&(!a||y)?A:null}}var zn,D1,ws,Cg,mr,V1,O1,cX,L1,sX,aX,tu,gP,lX,yue,wue,Eg,uX=u(()=>{"use strict";zn=l(B(),1),D1=l(ao(),1),ws=l(en(),1),Cg=l(yt(),1),mr=l(Pe(),1),V1=l($r(),1),O1=l(Ie(),1),cX=l(bo(),1);kg();Sr();lg();L1="edit-post/collab-history-sidebar",sX="sp_tsx_page",{interfaceStore:aX}=dX(V1.privateApis),tu=e=>{let t=e?.metadata?.noteId;return(Array.isArray(t)?t:[t]).map(Number).filter(n=>n>0)},gP=({metadata:e},t)=>{let{noteId:n,...o}=e??{},r={...o,...t.length&&{noteId:t}};return Object.keys(r).length?r:void 0},lX=(e,t)=>Object.values(e??{}).some(n=>n!==null&&["string","object"].includes(typeof n)&&new RegExp(`<mark[^>]*data-id="${t}"`).test(String(n))),yue=/,"metadata":\{"noteId":\[[\d,]*\]\}|"metadata":\{"noteId":\[[\d,]*\]\},?/g,wue=e=>e.replace(yue,"");D1.default.use((e,t)=>{let n=e.data;return t(typeof n?.content=="string"&&/^\/?wp\/v2\/sp-tsx-pages\/\d+/.test(e.path??"")?{...e,data:{...n,content:wue(n.content)}}:e)});Eg=null;D1.default.use((e,t)=>{let n=e.data,o=Eg&&e.method==="POST"&&e.path?.startsWith("/wp/v2/comments")&&n?.type==="note"&&!n.parent&&!n.id?Eg():null;return t(o?{...e,data:{...n,meta:{...n.meta,_sp_note_target:o}}}:e)});D1.default.use((e,t)=>{let n=t(e);return e.method&&e.method!=="GET"&&e.path?.startsWith("/wp/v2/comments")&&n.then(hI,()=>{}),n})});function gX({on:e,page:t,body:n,stage:o}){let r=(0,mX.useRegistry)();(0,fX.useEffect)(()=>{let i=n?.ownerDocument,s=i?.defaultView,a=s?.frameElement;if(!e||!i||!s||!a||!o)return;let d=null,c=0,p=0,f=0,m={pointer:"null",view:"null",focus:"null"},g=(A,_,O=!1)=>{let T=JSON.stringify(_);m[A]!==T&&(m[A]=T,h0({[A]:_,...A==="pointer"&&{touch:O||void 0}}))},h=(A,_)=>{let O=Yo(t),T=a.getBoundingClientRect(),N=T.width/(a.offsetWidth||1),I={x:(A-T.left)/N,y:(_-T.top)/N};return O?dP(r,O,i.elementFromPoint(I.x,I.y),I.x,I.y):null},w=(A,_)=>{for(let O of[0,16,-16,40,-40,90]){let T=h(A,_+O);if(T)return T}return null},b=()=>{p=0,g("pointer",d&&w(d.x,d.y),c>0)},x=()=>{p||=window.setTimeout(b,vue)},y=A=>{let _=a.getBoundingClientRect(),O=_.width/(a.offsetWidth||1),T=A.pointerType==="touch";T&&A.type==="pointermove"||(d={x:_.left+A.clientX*O,y:_.top+A.clientY*O},clearTimeout(c),c=T?window.setTimeout(k,_ue):0,x())},k=()=>{d=null,c=0,clearTimeout(p),p=0,g("pointer",null)},v=A=>{!A.relatedTarget&&A.pointerType!=="touch"&&k()},R=()=>{document.visibilityState==="hidden"&&k()},S=()=>{let A=i.activeElement?.closest(wg),_=Yo(t);g("focus",A&&_?dP(r,_,A,0,0):null)},C=()=>{f=0;let A=o.getBoundingClientRect(),_=a.getBoundingClientRect();g("view",w(_.left+_.width/2,A.top+A.height/3))},P=()=>{d&&x(),f||=window.setTimeout(C,Sue)};i.addEventListener("pointermove",y,{passive:!0}),i.addEventListener("pointerdown",y,{passive:!0}),i.addEventListener("pointerout",v),i.addEventListener("visibilitychange",R),i.addEventListener("focusin",S),i.addEventListener("focusout",S),o.addEventListener("scroll",P,{passive:!0}),s.addEventListener("blur",k);let M=new ResizeObserver(P);return M.observe(a),P(),S(),()=>{clearTimeout(p),clearTimeout(c),clearTimeout(f),i.removeEventListener("pointermove",y),i.removeEventListener("pointerdown",y),i.removeEventListener("pointerout",v),i.removeEventListener("visibilitychange",R),i.removeEventListener("focusin",S),i.removeEventListener("focusout",S),o.removeEventListener("scroll",P),s.removeEventListener("blur",k),M.disconnect(),h0({pointer:null,touch:void 0,focus:null,view:null})}},[e,t,n,o,r])}var fX,mX,vue,Sue,_ue,hX=u(()=>{"use strict";fX=l(B(),1),mX=l(Pe(),1);kg();Sr();vue=80,Sue=250,_ue=1500});import{useNavigate as kue}from"@wordpress/route";function yX({close:e}){let t=kue(),[n,o]=(0,B1.useState)([]);return(0,B1.useEffect)(()=>{let r=new AbortController;return(0,bX.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,hP.jsx)(H1.MenuGroup,{label:(0,xX.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,hP.jsx)(H1.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var B1,bX,H1,xX,hP,wX=u(()=>{"use strict";B1=l(B(),1),bX=l(ao(),1),H1=l(rt(),1),xX=l(Ie(),1),hP=l(E(),1)});import{ScreenBody as Rue}from"@spacepress-admin/screens";import{useNavigate as Cue}from"@wordpress/route";function xP({label:e,children:t}){return(0,Ee.jsx)(Et.NavigableMenu,{role:"menu","aria-label":e,children:t})}function Eue({draft:e,live:t,unsaved:n,versions:o,hold:r,open:i}){if(r==="access")return{state:"held",label:(0,pe.__)("No access","spacepress-admin"),info:(0,pe.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin")};if(r==="reconnecting")return{state:"held",label:(0,pe.__)("Reconnecting","spacepress-admin"),info:(0,pe.__)("Your changes are still here. They can be saved once the others have them.","spacepress-admin")};if(r==="locked")return{state:"held",label:(0,pe.__)("Saving paused","spacepress-admin"),info:(0,pe.__)("This page cannot be saved now. Your changes are still here.","spacepress-admin")};if(r)return{state:"held",label:(0,pe.__)("Syncing\u2026","spacepress-admin"),info:(0,pe.__)("Getting the latest changes. Yours are still here.","spacepress-admin")};let s=e&&o.find(({id:a})=>a===e.id);return n?{state:"unsaved",label:(0,pe.__)("Unsaved","spacepress-admin"),info:[e&&(s?(0,pe.sprintf)((0,pe.__)("Changed since Version %1$d, saved by %2$s.","spacepress-admin"),e.number,s.author):(0,pe.sprintf)((0,pe.__)("Changed since Version %d.","spacepress-admin"),e.number)),i.some(kn)?(0,pe.__)("Editors can see these changes. Visitors see the published pages.","spacepress-admin"):(0,pe.__)("Only you see these changes until you save a version.","spacepress-admin")].filter(Boolean).join(" ")}:e?{state:"saved",label:(0,pe.sprintf)((0,pe.__)("Unpublished \xB7 Version %d","spacepress-admin"),e.number),info:[s&&(0,pe.sprintf)((0,pe.__)("Saved by %1$s, %2$s.","spacepress-admin"),s.author,_X(s.createdAt)),(0,pe.__)("Editors can see it. Visitors see the published pages.","spacepress-admin")].filter(Boolean).join(" ")}:{state:"live",label:(0,pe.__)("Published","spacepress-admin"),info:t?(0,pe.sprintf)((0,pe.__)("Version %d is what visitors see.","spacepress-admin"),t):(0,pe.__)("This is what visitors see.","spacepress-admin")}}function Tue(e=[]){let t=e.length-2;return t>1?(0,pe.sprintf)((0,pe.__)("%1$s and %2$d more","spacepress-admin"),e.slice(0,2).join(", "),t):e.join(", ")}function Pue({versions:e,liveUrl:t,narrow:n,chat:o,children:r}){let i=Cue(),{draft:s,live:a,unsaved:d,versions:c}=e,p=s?.number??a,f=!!s&&c.find(({id:k})=>k===s.id)?.mine,m=d?"unsaved":s?"saved":"live",g={unsaved:(0,pe.__)("Unsaved","spacepress-admin"),saved:(0,pe.__)("Unpublished","spacepress-admin"),live:(0,pe.__)("Live","spacepress-admin")}[m],h={unsaved:s?(0,pe.sprintf)((0,pe.__)("Changed since Version %d. Visitors see the live pages.","spacepress-admin"),s.number):(0,pe.__)("Only you see these changes.","spacepress-admin"),saved:(0,pe.sprintf)((0,pe.__)("Version %d has been saved. Visitors see the live pages.","spacepress-admin"),p??0),live:p?(0,pe.sprintf)((0,pe.__)("Version %d is what visitors see.","spacepress-admin"),p):(0,pe.__)("This is what visitors see.","spacepress-admin")}[m],{state:w,label:b,info:x}=e.shared||e.hold==="access"?Eue(e):{state:m,label:g,info:h},y=()=>window.open(t,"_blank","noopener");return(0,Ee.jsxs)(Vp,{label:(0,pe.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Ee.jsx)(Et.Dropdown,{popoverProps:{...bP,placement:"bottom-end"},renderToggle:({isOpen:k,onToggle:v})=>(0,Ee.jsxs)("button",{type:"button",className:"studio-text",onClick:v,"aria-haspopup":"true","aria-expanded":k,"aria-label":`${b}. ${x}`,children:[(0,Ee.jsx)("i",{className:"studio-status","data-state":w}),(0,Ee.jsx)("span",{children:n&&w==="saved"?vX(p??0):b}),(0,Ee.jsx)(Et.Icon,{icon:rr,size:16})]}),renderContent:({onClose:k})=>(0,Ee.jsx)(xP,{label:(0,pe.__)("Page versions","spacepress-admin"),children:(0,Ee.jsxs)(Et.MenuGroup,{label:x,children:[c.map(v=>(0,Ee.jsx)(Et.MenuItem,{info:[v.number===a?(0,pe.__)("Live","spacepress-admin"):v.state==="published"?(0,pe.__)("Published earlier","spacepress-admin"):(0,pe.__)("Not published","spacepress-admin"),v.author,_X(v.createdAt),e.shared&&Tue(v.pages)].filter(Boolean).join(", "),onClick:()=>{k(),i({to:"/reviews/"+v.id})},children:vX(v.number)},v.id)),f&&(0,Ee.jsx)(Et.MenuItem,{onClick:()=>{k(),o()},children:(0,pe.__)("Choose pages for a chat","spacepress-admin")}),n&&t&&(0,Ee.jsx)(Et.MenuItem,{icon:Yi,iconPosition:"left",onClick:()=>{k(),y()},children:(0,pe.__)("View live page","spacepress-admin")}),!c.length&&(0,Ee.jsx)("p",{className:"studio-hint",children:(0,pe.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),r,t&&!n&&(0,Ee.jsx)(gt,{icon:KC,label:(0,pe.__)("View live page","spacepress-admin"),onClick:y})]})}function Iue({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,nu.useDispatch)(Tg.store),{hasUndo:r,hasRedo:i}=(0,nu.useSelect)(y=>({hasUndo:y(Tg.store).hasUndo(),hasRedo:y(Tg.store).hasRedo()}),[]),{unsaved:s,busy:a,draft:d,announced:c,save:p,review:f,dismiss:m}=e,g=!!e.hold,h=(0,Yc.useRef)(null),w=(0,Yc.useRef)(null);(0,Yc.useEffect)(()=>{c&&w.current?.focus({preventScroll:!0})},[c]);let b=a==="save"?(0,pe.__)("Saving","spacepress-admin"):a==="publish"?(0,pe.__)("Publishing","spacepress-admin"):s?(0,pe.__)("Save Version","spacepress-admin"):d?(0,pe.__)("Review & publish","spacepress-admin"):c?(0,pe.__)("Live","spacepress-admin"):(0,pe.__)("Save Version","spacepress-admin"),x=()=>t&&window.open(t,"_blank","noopener");return(0,Ee.jsxs)("div",{ref:h,className:"studio-save",children:[(0,Ee.jsxs)(Vp,{label:(0,pe.__)("Changes","spacepress-admin"),children:[(0,Ee.jsx)(gt,{icon:u5,label:(0,pe.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Ee.jsx)(gt,{icon:qC,label:(0,pe.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Ee.jsx)("span",{className:"studio-rule"}),(0,Ee.jsxs)("div",{className:"studio-split","data-state":g&&!a?void 0:a||s||d?"on":c?"live":void 0,children:[(0,Ee.jsx)("button",{type:"button","aria-busy":!!a,disabled:!!a||g&&(s||!!d)||!s&&!d&&!c,onClick:y=>{y.detail<2&&(s?p():d?f():x())},children:b}),(0,Ee.jsx)(Et.Dropdown,{popoverProps:{...bP,placement:"bottom-end"},renderToggle:({isOpen:y,onToggle:k})=>(0,Ee.jsx)("button",{type:"button","aria-label":(0,pe.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":y,disabled:!!a,onClick:k,children:(0,Ee.jsx)(Et.Icon,{icon:rr,size:16})}),renderContent:({onClose:y})=>(0,Ee.jsxs)(xP,{label:(0,pe.__)("More ways to save","spacepress-admin"),children:[(0,Ee.jsx)(Et.MenuItem,{icon:Vr,iconPosition:"left",disabled:g||!s&&!d,onClick:()=>{y(),f()},children:s?(0,pe.__)("Save and review to publish","spacepress-admin"):(0,pe.__)("Review & publish","spacepress-admin")}),(0,Ee.jsx)(Et.MenuItem,{icon:Yi,iconPosition:"left",disabled:!t,onClick:()=>{y(),x()},children:(0,pe.__)("Open Live Space","spacepress-admin")})]})})]})]}),c&&(0,Ee.jsxs)(Et.Popover,{anchor:h.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:m,focusOnMount:!1,children:[(0,Ee.jsxs)("div",{role:"status",children:[(0,Ee.jsx)("strong",{children:(0,pe.sprintf)((0,pe.__)("Version %d is live","spacepress-admin"),c.number)}),(0,Ee.jsx)("p",{children:c.hidden.length?(0,pe.sprintf)((0,pe.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),c.hidden.join(", ")):(0,pe.__)("This is what visitors see.","spacepress-admin")})]}),(0,Ee.jsx)("button",{ref:w,type:"button",className:"studio-action",onClick:x,children:(0,pe.__)("Open","spacepress-admin")})]})]})}function kX({data:e,setData:t,back:n,previewing:o,setPreviewing:r,phone:i,setPhone:s,outline:a,setOutline:d,all:c,setAll:p,many:f,narrow:m,versions:g,liveUrl:h,shareable:w,share:b,openTools:x,people:y,pages:k,follow:v,notes:R,chat:S}){let C=(0,nu.useSelect)(N=>N(Tg.store).getEntityRecord("root","__unstableBase",void 0),[]),M=(0,nu.useSelect)(N=>N(Oe).getMenuItems(),[]).filter(N=>/^\/screens\/[a-z0-9][a-z0-9-]*$/.test(N.to)&&N.id==="screen-"+N.to.slice(9)),[A,_]=(0,Yc.useState)(null),O=M.find(N=>N.id===A),T=(0,SX.decodeEntities)(C?.name??"")||(0,pe.__)("Pages","spacepress-admin");return(0,Ee.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,pe.__)("Space Canvas","spacepress-admin"),children:[(0,Ee.jsxs)(Vp,{label:(0,pe.__)("Space","spacepress-admin"),className:"studio-space",children:[n,(0,Ee.jsx)(Et.Dropdown,{popoverProps:bP,renderToggle:({isOpen:N,onToggle:I})=>(0,Ee.jsxs)("button",{type:"button",className:"studio-text",onClick:I,"aria-haspopup":"true","aria-expanded":N,"aria-label":T,children:[(0,Ee.jsx)("span",{children:T}),(0,Ee.jsx)(Et.Icon,{icon:rr,size:16})]}),renderContent:({onClose:N})=>{let I=L=>()=>{N(),L()};return(0,Ee.jsxs)(xP,{label:T,children:[(0,Ee.jsxs)(Et.MenuGroup,{label:(0,pe.__)("Space Canvas","spacepress-admin"),children:[f&&(0,Ee.jsx)(Et.MenuItem,{icon:Qf,iconPosition:"left",onClick:I(()=>p(!c)),children:c?(0,pe.__)("Edit one page","spacepress-admin"):(0,pe.__)("Show all pages","spacepress-admin")}),(0,Ee.jsx)(Et.MenuItem,{icon:JC,iconPosition:"left",disabled:!w,onClick:I(b),children:(0,pe.__)("Share for review","spacepress-admin")}),(0,Ee.jsx)(Et.MenuItem,{icon:ir,iconPosition:"left",onClick:I(x),children:(0,pe.__)("Editing tools","spacepress-admin")})]}),M.length>0&&(0,Ee.jsx)(Et.MenuGroup,{label:(0,pe.__)("Data","spacepress-admin"),children:M.map(L=>(0,Ee.jsx)(Et.MenuItem,{onClick:I(()=>_(L.id)),children:L.label},L.id))}),(0,Ee.jsx)(yX,{close:N})]})}}),(0,Ee.jsx)(gt,{icon:oC,label:(0,pe.__)("Pages and sections","spacepress-admin"),pressed:a,"data-studio-outline":!0,disabled:o||e,onClick:()=>d(!a)})]}),(0,Ee.jsxs)("div",{className:"studio-modes",children:[(0,Ee.jsx)(Vp,{label:(0,pe.__)("Mode","spacepress-admin"),children:(0,Ee.jsx)(aa,{label:(0,pe.__)("Mode","spacepress-admin"),value:o?"preview":e?"data":"edit",onChange:N=>{t?.(N==="data"),r(N==="preview")},options:[{value:"edit",label:(0,pe.__)("Edit","spacepress-admin"),content:(0,pe.__)("Edit","spacepress-admin")},...t?[{value:"data",label:(0,pe.__)("Data","spacepress-admin"),content:(0,pe.__)("Data","spacepress-admin")}]:[],{value:"preview",label:(0,pe.__)("Preview","spacepress-admin"),content:(0,pe.__)("Preview","spacepress-admin")}]})}),(0,Ee.jsxs)(Vp,{label:(0,pe.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Ee.jsx)(gt,{icon:Oq,label:(0,pe.__)("Desktop","spacepress-admin"),pressed:!i,onClick:()=>s(!1)}),(0,Ee.jsx)(gt,{icon:MC,label:(0,pe.__)("Phone","spacepress-admin"),pressed:i,onClick:()=>s(!0)})]})]}),(0,Ee.jsx)("span",{className:"studio-space-between"}),g.supported&&(0,Ee.jsxs)(Pue,{versions:g,liveUrl:h,narrow:m,chat:S,children:[(0,Ee.jsx)(PK,{people:y,pages:k,following:v.following?.user??null,go:v.go,follow:v.follow}),!o&&!e&&(0,Ee.jsx)(GK,{notes:R})]}),O&&(0,Ee.jsx)(Et.Modal,{title:O.label,size:"large",onRequestClose:()=>_(null),children:(0,Ee.jsx)(Rue,{id:O.to.slice(9),host:"spacepress-admin",frame:(N,I)=>(0,Ee.jsxs)("div",{className:"spacepress-admin-screen-page",children:[N?.description&&(0,Ee.jsx)("p",{children:N.description}),I]})},O.id)}),(0,Ee.jsx)(Iue,{versions:g,homeUrl:C?.home})]})}var Yc,Et,Tg,nu,SX,pe,Ee,bP,vX,_X,RX=u(()=>{"use strict";Yc=l(B(),1),Et=l(rt(),1),Tg=l(yt(),1),nu=l(Pe(),1),SX=l(sv(),1),pe=l(Ie(),1);Ge();Qn();wX();Sr();aP();k1();ds();Ee=l(E(),1),bP={placement:"bottom-start",offset:6,className:"studio-menu"};vX=e=>(0,pe.sprintf)((0,pe.__)("Version %d","spacepress-admin"),e);_X=e=>new Date(e).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})});function ou(e,t,n){let[o,...r]=t,i={...e},s=r.length?ou(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function CX(e){let n=Object.values((0,gr.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,gr.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,gr.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,gr.hasBlockSupport)(e,"typography.textAlign"),color:(0,gr.hasBlockSupport)(e,"color")&&(0,gr.hasBlockSupport)(e,"color.text",!0),background:(0,gr.hasBlockSupport)(e,"color")&&(0,gr.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,gr.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,gr.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:yP(e,"spacing.padding","top"),sides:yP(e,"spacing.padding","left"),gap:yP(e,"spacing.margin","bottom")}}function EX(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=vP.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function SP(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=a=>n.getActiveFormat({...o,start:r,end:i},a);return{active:s,toggle:(a,d)=>n.toHTMLString({value:!d&&s(a)?n.removeFormat(o,a,r,i):n.applyFormat(o,{type:a,...d&&{attributes:d}},r,i)})}}var gr,Pg,yP,wP,ya,vP,TX=u(()=>{"use strict";gr=l(bi(),1);Pg=(e,t)=>t.reduce((n,o)=>n?.[o],e),yP=(e,t,n)=>{let o=(0,gr.hasBlockSupport)(e,t)&&Pg(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};wP=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,ya={bold:"core/bold",italic:"core/italic",link:"core/link"},vP=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function Ig(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function IX(e){let t=e.ownerDocument.defaultView,n=new Map,o=(a,d)=>{a&&n.set(a,(n.get(a)??0)+d)};for(let a of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,Nue)){let d=a.getBoundingClientRect();if(!d.width||!d.height||!t||a.closest(Mue))continue;let c=t.getComputedStyle(a);o(Ig(c.backgroundColor),Math.sqrt(d.width*d.height)),Array.from(a.childNodes).some(p=>p.nodeType===Node.TEXT_NODE&&p.nodeValue?.trim())&&o(Ig(c.color),parseFloat(c.fontSize)*8)}for(let a of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let d of a.sheet?.cssRules??[])for(let[c]of d.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(c.startsWith("#")?c.toLowerCase():Ig(c),1)}catch{}let r=(a,d)=>[1,3,5].every(c=>Math.abs(parseInt(a.slice(c,c+2),16)-parseInt(d.slice(c,c+2),16))<10),i=[];for(let[a]of Array.from(n).sort((d,c)=>c[1]-d[1]))i.some(d=>r(d,a))||i.push(a);let s=i.slice(0,PX);return s.includes("#ffffff")||s.splice(PX-1,1,"#ffffff"),s}function kP({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,Il.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,Il.jsx)("button",{type:"button",className:"is-none","aria-label":(0,_P.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,Il.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,Il.jsx)(F1.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,Il.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,_P.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:a}),renderContent:()=>(0,Il.jsx)(F1.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var F1,_P,Il,Nue,Mue,PX,NX=u(()=>{"use strict";F1=l(rt(),1),_P=l(Ie(),1),Il=l(E(),1),Nue=400,Mue='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',PX=5});function Nl({label:e,children:t}){return(0,xe.jsxs)("div",{className:"studio-row",children:[(0,xe.jsx)("span",{"aria-hidden":"true",children:e}),(0,xe.jsx)("div",{children:t})]})}function Ng({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,So.useState)(null),a=Math.max(o,t),d=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,xe.jsx)(Nl,{label:e,children:(0,xe.jsxs)("div",{className:"studio-length",children:[(0,xe.jsx)("input",{type:"range","aria-label":e,min:n,max:a,value:t,style:{"--at":(t-n)/(a-n||1)},onChange:c=>r(Number(c.target.value))}),(0,xe.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,Be.__)("pixels","spacepress-admin"),value:i??String(t),onChange:c=>s(c.target.value),onBlur:d,onKeyDown:c=>{c.key==="Enter"&&d()}})]})})}function Aue({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,Kc.useSelect)(g=>{let h=g(Si.store).getSelectionStart(),w=g(Si.store).getSelectionEnd();return h.clientId===e&&w.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&w.offset!==void 0?{start:Math.min(h.offset,w.offset),end:Math.max(h.offset,w.offset)}:null},[e,r]),[s,a]=(0,So.useState)(null),d=String(n[r]??""),c=SP(d,i);if(!c||!AX(t,r))return null;let p=t==="core/button",f=p?String(n.url??""):c.active(ya.link)?.attributes?.url??"",m=g=>{if(p)return o({url:g});let h=SP(d,s);g?o({[r]:h.toggle(ya.link,{url:g})}):h.active(ya.link)&&o({[r]:h.toggle(ya.link)})};return(0,xe.jsx)(Nl,{label:(0,Be.__)("Words","spacepress-admin"),children:(0,xe.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:g=>g.preventDefault(),children:[(0,xe.jsx)("button",{type:"button","aria-label":(0,Be.__)("Bold","spacepress-admin"),"aria-pressed":!!c.active(ya.bold),onClick:()=>o({[r]:c.toggle(ya.bold)}),children:(0,xe.jsx)(vs.Icon,{icon:lC,size:18})}),(0,xe.jsx)("button",{type:"button","aria-label":(0,Be.__)("Italic","spacepress-admin"),"aria-pressed":!!c.active(ya.italic),onClick:()=>o({[r]:c.toggle(ya.italic)}),children:(0,xe.jsx)(vs.Icon,{icon:cC,size:18})}),(0,xe.jsx)(vs.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:g=>{g&&a(i)},renderToggle:({isOpen:g,onToggle:h})=>(0,xe.jsx)("button",{type:"button","aria-label":(0,Be.__)("Link","spacepress-admin"),"aria-pressed":!!f,"aria-expanded":g,onClick:h,children:(0,xe.jsx)(vs.Icon,{icon:Gf,size:17})}),renderContent:({onClose:g})=>(0,xe.jsx)(Si.LinkControl,{value:f?{url:f}:void 0,settings:[],forceIsEditingLink:!f,onChange:h=>{m(h?.url??void 0),g()},onRemove:()=>{m(void 0),g()}})})]})})}function Oue({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=AX(e,o)&&EX(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,xe.jsx)(Nl,{label:(0,Be.__)("Icon","spacepress-admin"),children:(0,xe.jsxs)("div",{className:"studio-pair is-small",children:[(0,xe.jsx)(vs.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,xe.jsx)("button",{type:"button",className:"studio-action","aria-label":r.current?(0,Be.__)("Change icon","spacepress-admin"):(0,Be.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:a,children:r.current??(0,Be.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,xe.jsx)("div",{className:"studio-symbols",children:vP.map(a=>(0,xe.jsx)("button",{type:"button",className:"studio-action","aria-pressed":r.current===a,onClick:()=>{i(a),s()},children:a},a))})}),r.current&&(0,xe.jsx)("button",{type:"button",className:"studio-action","aria-label":(0,Be.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,Be.__)("Remove","spacepress-admin")})]})})}function Lue({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,Kc.useDispatch)(Si.store),a=_=>void s(e,_),d=(0,So.useMemo)(()=>CX(t),[t]),[c,p]=(0,So.useState)([]);(0,So.useEffect)(()=>p(IX(o)),[o,e]);let[f,m]=(0,So.useState)({}),{style:g}=n;(0,So.useEffect)(()=>{let _=()=>{let T=o.querySelector(`[data-block="${e}"]`),N=o.ownerDocument.defaultView;if(!T||!N)return;let I=N.getComputedStyle(wP(T,t)),L=N.getComputedStyle(t==="core/image"||t==="core/button"?T:wP(T,t));m({size:I.fontSize,weight:I.fontWeight,align:I.textAlign,color:I.color,background:I.backgroundColor,corners:I.borderTopLeftRadius,vertical:I.paddingTop,sides:I.paddingLeft,gap:L.marginBottom})};_();let O=setTimeout(_,120);return()=>clearTimeout(O)},[o,e,t,n,r]);let h=(..._)=>a({style:_.reduce((O,[T,N])=>ou(O,T,N),g)}),w=_=>Math.max(0,Math.round(parseFloat(_??"")||0)),b=(..._)=>O=>h(..._.map(T=>[T,O+"px"])),x=(_,O)=>{let T=Pg(g,_);return typeof T=="string"&&/^#[\da-f]{6}$/i.test(T)?T.toLowerCase():Ig(O??"")},y=(_,O,T)=>a({[O]:void 0,style:ou(g,["color",_],T)}),k=Number(f.weight)<450?"400":Number(f.weight)<600?"500":"700",v=f.align==="center"?"center":f.align==="right"||f.align==="end"?"right":"left",R=Pg(g,["background","backgroundImage"]),S=!!g||!!n.textColor||!!n.backgroundColor||!!n.fontSize,C=d.align&&(0,xe.jsx)(Nl,{label:(0,Be.__)("Align","spacepress-admin"),children:(0,xe.jsx)(aa,{label:(0,Be.__)("Align","spacepress-admin"),value:v,onChange:_=>h([["typography","textAlign"],_]),options:[{value:"left",label:(0,Be.__)("Left","spacepress-admin"),content:(0,xe.jsx)(vs.Icon,{icon:gR,size:18})},{value:"center",label:(0,Be.__)("Center","spacepress-admin"),content:(0,xe.jsx)(vs.Icon,{icon:fR,size:18})},{value:"right",label:(0,Be.__)("Right","spacepress-admin"),content:(0,xe.jsx)(vs.Icon,{icon:bR,size:18})}]})}),P=d.color&&(0,xe.jsx)(Nl,{label:(0,Be.__)("Color","spacepress-admin"),children:(0,xe.jsx)(kP,{label:(0,Be.__)("Color","spacepress-admin"),value:x(["color","text"],f.color),colors:c,onChange:_=>y("text","textColor",_)})}),{text:M}=d,A=d.align||d.color||d.background||d.picture||d.corners||d.vertical||d.sides;return(0,xe.jsxs)(xe.Fragment,{children:[M&&(0,xe.jsxs)("div",{className:"studio-group",children:[d.size&&(0,xe.jsx)(Ng,{label:(0,Be.__)("Size","spacepress-admin"),min:10,max:120,value:w(f.size),onChange:_=>a({fontSize:void 0,style:ou(g,["typography","fontSize"],_+"px")})}),d.weight&&(0,xe.jsx)(Nl,{label:(0,Be.__)("Weight","spacepress-admin"),children:(0,xe.jsx)(aa,{label:(0,Be.__)("Weight","spacepress-admin"),value:k,onChange:_=>h([["typography","fontWeight"],_]),options:[{value:"400",label:(0,Be.__)("Regular","spacepress-admin"),content:(0,xe.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,Be.__)("Medium","spacepress-admin"),content:(0,xe.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,Be.__)("Bold weight","spacepress-admin"),content:(0,xe.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),C,(0,xe.jsx)(Aue,{clientId:e,name:t,attributes:n,update:a}),P,(0,xe.jsx)(Oue,{name:t,attributes:n,update:a})]}),A&&(0,xe.jsxs)("div",{className:"studio-group",children:[d.background&&(0,xe.jsx)(Nl,{label:(0,Be.__)("Background","spacepress-admin"),children:(0,xe.jsx)(kP,{none:!0,label:(0,Be.__)("Background","spacepress-admin"),value:x(["color","background"],f.background),colors:c,onChange:_=>y("background","backgroundColor",_)})}),d.picture&&(0,xe.jsx)(Nl,{label:(0,Be.__)("Picture","spacepress-admin"),children:(0,xe.jsxs)("div",{className:"studio-pair is-small",children:[(0,xe.jsx)("button",{type:"button",className:"studio-action",onClick:i,children:R?.url?(0,Be.__)("Replace","spacepress-admin"):(0,Be.__)("Add","spacepress-admin")}),R?.url&&(0,xe.jsx)("button",{type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,Be.__)("Remove","spacepress-admin")})]})}),!M&&P,!M&&C,d.corners&&(0,xe.jsx)(Ng,{label:(0,Be.__)("Corners","spacepress-admin"),max:60,value:w(f.corners),onChange:b(["border","radius"])}),d.vertical&&(0,xe.jsx)(Ng,{label:(0,Be.__)("Top, bottom","spacepress-admin"),max:160,value:w(f.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),d.sides&&(0,xe.jsx)(Ng,{label:(0,Be.__)("Sides","spacepress-admin"),max:160,value:w(f.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),d.gap&&(0,xe.jsx)("div",{className:"studio-group",children:(0,xe.jsx)(Ng,{label:(0,Be.__)("Gap below","spacepress-admin"),max:200,value:w(f.gap),onChange:b(["spacing","margin","bottom"])})}),S&&(M||A||d.gap)&&(0,xe.jsx)("div",{className:"studio-group",children:(0,xe.jsx)("button",{type:"button",className:"studio-reset",onClick:()=>a({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,Be.__)("Reset Style","spacepress-admin")})})]})}function OX({body:e,index:t,height:n,locked:o,field:r,narrow:i}){let{selectBlock:s,clearSelectedBlock:a,moveBlocksUp:d,moveBlocksDown:c,duplicateBlocks:p,removeBlock:f,updateBlockAttributes:m}=(0,Kc.useDispatch)(Si.store),g=(0,Kc.useSelect)(N=>{let I=N(Si.store),L=I.getSelectedBlockClientId(),j=L&&I.getBlock(L);if(!j)return null;let D=I.getBlockRootClientId(L),H=I.getBlockOrder(D??""),V=H.indexOf(L),U=I.getBlockEditingMode(L)==="default";return{clientId:L,block:j,free:U,up:U&&V>0&&I.canMoveBlock(L),down:U&&V<H.length-1&&I.canMoveBlock(L),remove:U&&I.canRemoveBlock(L),duplicate:U&&(0,j1.hasBlockSupport)(j.name,"multiple",!0)&&I.canInsertBlockType(j.name,D??void 0)}},[]),h=g?.clientId,w=(0,Kc.useSelect)(N=>{let I=N(Si.store);return h?I.getBlockParents(h).map(L=>L+"|"+I.getBlockName(L)).join(" "):""},[h]),[b,x]=(0,So.useState)(!1),[y,k]=(0,So.useState)(!i),{data:v,setWhole:R}=Hn();if((0,So.useEffect)(()=>()=>R(null),[h,R]),(0,So.useEffect)(()=>x(!1),[h]),(0,So.useEffect)(()=>{r&&k(!0)},[r]),!g)return null;let{block:S}=g,{name:C}=S,P=S.attributes,M=w.split(" ").filter(Boolean).map(N=>N.split("|")),A=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,C),_=({id:N,url:I,alt:L})=>{m(S.clientId,C==="core/image"?{id:N,url:I,alt:Vv(S.clientId,{url:P.url,alt:Kr(P.alt)},{url:I,alt:L})}:{style:ou(P.style,["background","backgroundImage"],{id:N,url:I,source:"file"})})},O=N=>void m(S.clientId,{alt:N}),T=C==="core/image"?P.url:Pg(P.style,["background","backgroundImage"])?.url;return(0,xe.jsx)("aside",{className:"studio-panel studio-inspector","data-open":v||y||void 0,"aria-label":v?(0,Be.__)("Page data","spacepress-admin"):(0,Be.__)("Selected block","spacepress-admin"),children:b?(0,xe.jsx)(Bv,{value:T,of:C==="core/image"?{at:S.clientId,alt:Kr(P.alt),describe:O}:void 0,choose:_,back:()=>x(!1)}):(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)("div",{className:"studio-trail",children:[(0,xe.jsx)("nav",{"aria-label":(0,Be.__)("Where the block is","spacepress-admin"),children:(0,xe.jsx)("ol",{children:[(0,xe.jsx)("button",{type:"button",onClick:()=>void a(),children:(0,Be.__)("Content","spacepress-admin")},"page"),...M.map(([N,I])=>(0,xe.jsx)("button",{type:"button",onClick:()=>void s(N,null),children:gs(I,N===M[0][0])},N)),...r?[(0,xe.jsx)("button",{type:"button",onClick:()=>R("all"),children:gs(C,!M.length)},"block"),...r.section?[(0,xe.jsx)("button",{type:"button",title:r.section,onClick:()=>R("section"),children:r.section},"section")]:[],r.label]:[gs(C,!M.length)]].slice(-3).map((N,I,L)=>(0,xe.jsx)("li",{"aria-current":I===L.length-1?"true":void 0,children:N},I))})}),i&&!v&&(0,xe.jsx)(gt,{icon:rr,className:"studio-sheet-toggle",label:y?(0,Be.__)("Hide settings","spacepress-admin"):(0,Be.__)("Show settings","spacepress-admin"),"aria-expanded":y,onClick:()=>k(!y)})]}),!v&&!o&&(i||g.up||g.down||g.remove||g.duplicate)&&(0,xe.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[i&&(0,xe.jsx)(v1,{body:e,index:t,docked:!0}),(0,xe.jsx)(gt,{icon:Vr,label:(0,Be.__)("Move up","spacepress-admin"),disabled:!g.up,onClick:()=>void d([S.clientId],MX(M))}),(0,xe.jsx)(gt,{icon:Gi,label:(0,Be.__)("Move down","spacepress-admin"),disabled:!g.down,onClick:()=>void c([S.clientId],MX(M))}),(0,xe.jsx)(gt,{icon:Us,label:(0,Be.__)("Duplicate","spacepress-admin"),disabled:!g.duplicate,onClick:()=>void p([S.clientId])}),(0,xe.jsx)(gt,{icon:hc,label:(0,Be.__)("Remove","spacepress-admin"),disabled:!g.remove,onClick:()=>void f(S.clientId)})]}),(0,xe.jsxs)("div",{className:"studio-settings",children:[C==="core/image"&&(0,xe.jsx)("div",{className:"studio-group",children:(0,xe.jsx)(eg,{at:S.clientId,url:P.url,alt:P.alt,replace:()=>x(!0),remove:()=>void m(S.clientId,{id:void 0,url:void 0,alt:""}),describe:O})}),A&&(0,xe.jsx)("div",{className:"studio-group studio-fields",children:(0,xe.jsx)(Si.InspectorControls.Slot,{})}),!v&&g.free&&!o&&!r&&(0,xe.jsx)(Lue,{clientId:S.clientId,name:C,attributes:P,body:e,height:n,choosePicture:()=>x(!0)},S.clientId)]})]})})}var So,Si,j1,vs,Kc,Be,xe,AX,MX,LX=u(()=>{"use strict";So=l(B(),1),Si=l(en(),1),j1=l(bi(),1),vs=l(rt(),1),Kc=l(Pe(),1),Be=l(Ie(),1);Ge();TX();eP();NX();cs();gg();RT();ds();xe=l(E(),1);AX=(e,t)=>(0,j1.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";MX=e=>e.at(-1)?.[0]??""});function VX({versions:e}){let t=(0,iu.useSelect)(c=>c(ru.store).getNotices(),[]).filter(({type:c})=>c!=="snackbar").filter(({id:c},p,f)=>c!=="wpEditorAutosaveRestore"||!f.some(m=>m.id==="studio-recovery")),{removeNotice:n}=(0,iu.useDispatch)(ru.store),o=(0,iu.useRegistry)();(0,DX.useLayoutEffect)(()=>{let c=()=>{for(let{id:p}of o.select(ru.store).getNotices())p.startsWith("collab-")&&o.dispatch(ru.store).removeNotice(p)};return c(),o.subscribe(c,ru.store)},[o]);let{conflict:r,hold:i,settleConflict:s,unsaved:a}=e,d=i==="access"||i==="reconnecting"&&a;return!t.length&&!r&&!d?null:(0,_o.jsxs)("div",{className:"studio-notices",children:[d&&(0,_o.jsx)("div",{role:"status","data-status":"warning",children:(0,_o.jsx)("p",{children:i==="access"?(0,Ss.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"):(0,Ss.__)("Reconnecting. Your changes are still here.","spacepress-admin")})}),r&&(0,_o.jsxs)("div",{role:"alert","data-status":"warning",children:[(0,_o.jsx)("p",{children:(0,Ss.sprintf)((0,Ss.__)("%1$s saved Version %2$d, which changes %3$s. You have changed it too.","spacepress-admin"),r.version.author,r.version.number,r.pages)}),(0,_o.jsx)("a",{className:"studio-action",href:Ic().mountPath+"/reviews/"+r.version.id,target:"_blank",rel:"noreferrer",children:(0,Ss.__)("Compare","spacepress-admin")}),(0,_o.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("ours"),children:(0,Ss.__)("Keep mine","spacepress-admin")}),(0,_o.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("theirs"),children:(0,Ss.__)("Use theirs","spacepress-admin")})]}),t.map(({id:c,status:p,content:f,actions:m,isDismissible:g})=>(0,_o.jsxs)("div",{role:p==="error"?"alert":"status","data-status":p,children:[(0,_o.jsx)("p",{children:f}),m?.map(({label:h,url:w,onClick:b})=>w?(0,_o.jsx)("a",{className:"studio-action",href:w,children:h},h):(0,_o.jsx)("button",{type:"button",className:"studio-action",onClick:b,children:h},h)),g!==!1&&(0,_o.jsx)(gt,{icon:js,label:(0,Ss.__)("Dismiss","spacepress-admin"),onClick:()=>void n(c)})]},c))]})}var DX,iu,Ss,ru,_o,BX=u(()=>{"use strict";DX=l(B(),1),iu=l(Pe(),1),Ss=l(Ie(),1);Ge();ru=l(bo(),1);Rp();ds();_o=l(E(),1)});function Due(e,t){let n=(0,Ag.useSelect)(o=>o(z1.store).getBlocks(),[]);return(0,U1.useMemo)(()=>{if(!e)return[];let o=(s,a)=>{let d=e.querySelector(`[data-sp-layout] ${s}`);return d?[{key:s,name:a,at:()=>HX(d)}]:[]},r=s=>e.querySelector(`[data-block="${s}"]`),i=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > .sp-inline-block:only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Mg.__)("Header","spacepress-admin")),...(i&&n.length===1&&!n[0].innerBlocks.length?mK(e.querySelector(".sp-inline-preview, .sp-react-island-canvas")):n.flatMap(s=>GT(s,r))).map(s=>({...s,at:()=>HX(s.element??(s.clientId?r(s.clientId):null))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Mg.__)("Footer","spacepress-admin"))]},[e,n,t])}function jX({people:e,switcher:t,homePath:n,body:o,height:r,open:i,reveal:s,close:a,region:d}){let{pages:c,key:p,unsaved:f,opening:m,more:g,loading:h,loadMore:w}=t,{selectBlock:b,clearSelectedBlock:x}=(0,Ag.useDispatch)(z1.store),y=(0,Ag.useSelect)(C=>{let P=C(z1.store),M=P.getSelectedBlockClientId();return M?[M,...P.getBlockParents(M)].join(" "):""},[]).split(" "),[k,v]=(0,U1.useState)(""),R=Due(o,r),{setWhole:S}=Hn();return(0,Ho.jsxs)("nav",{ref:d,className:"studio-panel studio-outline",onKeyDown:C=>{C.key==="Escape"&&(C.stopPropagation(),a())},"aria-label":(0,Mg.__)("Pages and sections","spacepress-admin"),children:[(0,Ho.jsx)("ul",{children:c.map((C,P)=>(0,Ho.jsxs)("li",{children:[(0,Ho.jsxs)("button",{type:"button","aria-current":C.key===p?"page":void 0,"aria-busy":m===C.key,onClick:()=>i(C,P),children:[(0,Ho.jsx)(FX.Icon,{icon:C.path!==null&&C.path===n?Ki:nl,size:16}),(0,Ho.jsx)("span",{children:C.title}),(0,Ho.jsx)(_1,{people:e,page:C.key}),f.has(C.key)&&(0,Ho.jsx)(R1,{})]}),C.key===p&&R.length>0&&(0,Ho.jsx)("ul",{children:R.map(M=>(0,Ho.jsx)("li",{children:(0,Ho.jsx)("button",{type:"button","aria-current":(M.clientId?y.includes(M.clientId):M.key===k)?"true":void 0,onClick:()=>{S("all"),v(M.key),M.clientId?b(M.clientId,null):x(),s(M.at())},children:M.name})},M.key))})]},C.path??C.key))}),g&&(0,Ho.jsx)("button",{type:"button",className:"studio-action",disabled:h,onClick:w,children:(0,Mg.__)("Show more pages","spacepress-admin")})]})}var U1,FX,z1,Ag,Mg,Ho,HX,zX=u(()=>{"use strict";U1=l(B(),1),FX=l(rt(),1),z1=l(en(),1),Ag=l(Pe(),1),Mg=l(Ie(),1);Ge();k1();cs();gg();E1();Ho=l(E(),1),HX=e=>e?.getBoundingClientRect().top??0});function UX(e){let t=e.defaultView?.scrollY??0,n=new Map;return Array.from(e.querySelectorAll("h1, h2, h3, h4")).flatMap(o=>{let r=o.getBoundingClientRect(),i=(o.textContent??"").replace(/\s+/g," ").trim();if(!r.height||!i)return[];let s=n.get(i)??0;return n.set(i,s+1),[{heading:i,nth:s,top:r.top+t}]})}function Xc(e,t){let n=UX(e),o=n.findLastIndex(({top:s})=>s<=t+1),r=o<0?0:n[o].top,i=n[o+1]?.top??RP(e);return{heading:n[o]?.heading??"",nth:n[o]?.nth??0,share:i>r?(t-r)/(i-r):0,y:t}}function su(e,t){let n=UX(e),o=t.heading?n.findIndex(({heading:i,nth:s})=>i===t.heading&&s===t.nth):-1;if(t.heading&&o<0)return Math.min(t.y,RP(e));let r=o<0?0:n[o].top;return r+t.share*((n[o+1]?.top??RP(e))-r)}var RP,W1=u(()=>{"use strict";RP=e=>e.documentElement.scrollHeight});function WX({switcher:e,start:t,from:n,phone:o,copyOf:r,exit:i,shown:s}){let[a,d]=(0,Fo.useState)(t),[c,p]=(0,Fo.useState)(""),f=(0,Fo.useRef)(i);f.current=i;let m=(0,Fo.useRef)(null),g=(0,Fo.useRef)(n);(0,Fo.useEffect)(()=>{s.current=()=>{let k=m.current?.querySelector("iframe")?.contentDocument;return{page:a,place:k?.defaultView&&k.readyState==="complete"?Xc(k,k.defaultView.scrollY):null}}},[s,a]),(0,Fo.useEffect)(()=>m.current?.focus({preventScroll:!0}),[]);async function h(k,v){let R=k.getAttribute("href"),S=new URL(v.link,window.location.origin);if(!R||!URL.canParse(R,S))return;let C=new URL(R,S),P=C.origin===window.location.origin?await e.find(C.pathname):void 0;P?(p(""),g.current=null,d(P)):p((0,Og.sprintf)((0,Og.__)("Links to %s open only on the live site.","spacepress-admin"),C.origin===window.location.origin?C.pathname:C.host||C.href))}function w(k){k.key==="Escape"&&!k.defaultPrevented&&f.current()}(0,Fo.useEffect)(()=>(document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)),[]);let b=(0,Fo.useRef)(a);b.current=a;let x=(0,Fo.useRef)(new WeakSet);function y(k){!k||x.current.has(k)||(x.current.add(k),k.addEventListener("click",v=>{let R=v.target.closest("a[href], area[href]");!R||R.getAttribute("href")?.startsWith("#")||(v.preventDefault(),h(R,b.current))},!0),k.addEventListener("auxclick",v=>v.preventDefault(),!0),k.addEventListener("keydown",w))}return(0,Fo.useEffect)(()=>{let k=requestAnimationFrame(function v(){let R=m.current?.querySelector("iframe")?.contentDocument;y(R),(!R||R.URL==="about:blank"||R.readyState!=="complete")&&(k=requestAnimationFrame(v))});return()=>cancelAnimationFrame(k)},[a]),(0,Lg.jsxs)("section",{ref:m,tabIndex:-1,className:"studio-preview","data-phone":o||void 0,"aria-label":(0,Og.__)("Preview","spacepress-admin"),children:[(0,Lg.jsx)(C1,{page:a,copy:r(a),onLoad:({contentDocument:k})=>{y(k),k&&g.current&&k.defaultView?.scrollTo(0,su(k,g.current))}},a.key),(0,Lg.jsx)("p",{role:"status",hidden:!c,children:c})]})}var Fo,Og,Lg,$X=u(()=>{"use strict";Fo=l(B(),1),Og=l(Ie(),1);E1();W1();Lg=l(E(),1)});import{ReviewItems as Vue,useReview as Bue}from"@spacepress-admin/admin-toolkit";function GX({id:e,versions:t,close:n,look:o}){let{review:r,error:i,busy:s,unconfirmed:a,blocked:d,read:c,act:p}=Bue(String(e)),f=r&&!a?r:null,m=f?.state==="ready",g=t.shared&&t.draft&&t.draft.id!==e&&t.versions.find(b=>b.id===t.draft.id),h=f?.items.filter(b=>b.notes)??[],w=r?(0,Ht.sprintf)((0,Ht.__)("Publish %s?","spacepress-admin"),r.title):(0,Ht.__)("Review & publish","spacepress-admin");return(0,wn.jsxs)(hr.Modal,{title:w,className:"studio-publish",onRequestClose:()=>{t.busy||n()},isDismissible:!t.busy,children:[i&&(0,wn.jsx)(hr.Notice,{status:"error",isDismissible:!1,actions:r||s?[]:[{label:(0,Ht.__)("Try again","spacepress-admin"),onClick:()=>void c()}],children:i}),a&&!s&&(0,wn.jsx)(hr.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,Ht.__)("Check again","spacepress-admin"),onClick:()=>void c()}],children:(0,Ht.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),f?.outdated&&(0,wn.jsx)(hr.Notice,{status:"warning",isDismissible:!1,children:(0,Ht.__)("The code of this Space changed since this version was saved. Close this and save a new version.","spacepress-admin")}),f&&!m&&(0,wn.jsx)("p",{children:f.state==="published"?(0,Ht.__)("This version is already published.","spacepress-admin"):(0,Ht.__)("This version was closed without publishing.","spacepress-admin")}),!r&&s&&(0,wn.jsx)(hr.Spinner,{}),r&&(m||a)&&(0,wn.jsxs)(wn.Fragment,{children:[(0,wn.jsx)("p",{className:"studio-publish__lead",children:(0,Ht.__)("Visitors still see the live pages. All of this goes live together.","spacepress-admin")}),t.shared&&r.author&&(0,wn.jsx)("p",{className:"studio-publish__lead",children:(0,Ht.sprintf)((0,Ht.__)("Saved by %1$s, %2$s.","spacepress-admin"),r.author,new Date(r.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}))}),t.shared&&(g||t.unsaved)&&m&&(0,wn.jsx)(hr.Notice,{status:"info",isDismissible:!1,actions:t.hold?[]:[{label:(0,Ht.__)("Review the newer changes","spacepress-admin"),onClick:()=>void t.review()}],children:g?(0,Ht.sprintf)((0,Ht.__)("%1$s saved Version %2$d since. It is not part of this one.","spacepress-admin"),g.author,g.number):(0,Ht.__)("These pages were edited since. The later changes are not part of this version.","spacepress-admin")}),h.length>0&&m&&(0,wn.jsxs)(hr.Notice,{status:"warning",isDismissible:!1,children:[h.map(({title:b,notes:x=0})=>(0,Ht.sprintf)((0,Ht._n)("%1$s has %2$d open note.","%1$s has %2$d open notes.",x,"spacepress-admin"),b,x)).join(" ")," ",(0,Ht.__)("Visitors never see notes.","spacepress-admin")]}),(0,wn.jsx)(Vue,{items:r.items,busy:s,open:b=>{n(),o(b)}})]}),(0,wn.jsxs)("footer",{children:[(0,wn.jsx)(hr.Button,{variant:"tertiary",disabled:!!t.busy,onClick:n,children:(0,Ht.__)("Keep editing","spacepress-admin")}),m&&(0,wn.jsx)(hr.Button,{variant:"primary",accessibleWhenDisabled:!0,isBusy:t.busy==="publish",disabled:s||d||!!t.hold,onClick:()=>void p("publish",async()=>{await t.publish(e),n()}),children:t.busy==="publish"?(0,Ht.__)("Publishing","spacepress-admin"):(0,Ht.__)("Publish","spacepress-admin")})]})]})}var hr,Ht,wn,qX=u(()=>{"use strict";hr=l(rt(),1),Ht=l(Ie(),1),wn=l(E(),1)});function zue(e){try{let t=JSON.parse(window.sessionStorage.getItem(e)??"null");return t&&Array.isArray(t.records)&&t.records.length?t:null}catch{return null}}function YX(e,t){try{t?.records.length?window.sessionStorage.setItem(e,JSON.stringify(t)):window.sessionStorage.removeItem(e)}catch{}}async function Uue(e,{name:t,id:n,data:o}){for(let r=performance.now()+5e3;;){let i=e.select(_i.store).getEditedEntityRecord("postType",t,n);if(i&&JX({...i,content:$c(e,t,n,i.content,!0)},o))return!0;if(performance.now()>r)return!1;await new Promise(s=>setTimeout(s,250))}}async function KX(e,{records:t,build:n},o){let r=e.resolveSelect(_i.store),i=[],s=[];for(let a of t){let d=a.name==="sp_tsx_text",c=await r.getEntityRecord("postType",d?"sp_tsx_page":a.name,d?a.page:a.id).catch(()=>{}),p=d?c?.tsxShared?.find(({id:m})=>Number(m)===a.id):c;if(p&&JX(p,a.data))continue;if(kn(a.name)){await Uue(e,a)||s.push(a);continue}(!!p&&a.build===void 0&&n===o.build&&a.version===o.versionOf(IP(a))&&a.base===(d?p._rev:p.sp_base)&&!e.select(_i.store).hasEditsForEntityRecord("postType",a.name,a.id)?i:s).push(a)}return{fresh:i,old:s}}function Wue(e){let t=n=>typeof n=="string"?[n]:Array.isArray(n)?n.flatMap(t):n&&typeof n=="object"?Object.values(n).flatMap(t):[];return e.map(({title:n,name:o,data:r})=>[n,...Object.entries(r).flatMap(([i,s])=>i==="_rev"?[]:i!=="content"||o==="sp_tsx_text"?t(s):(0,NP.parse)(String(s)).flatMap(function a(d){return[...Object.entries(d.attributes).flatMap(([p,f])=>p.startsWith("_")||/^(style|className|url|id)$/.test(p)?[]:t(typeof f=="object"&&f&&"toHTMLString"in f?String(f):f)),...d.innerBlocks.flatMap(a)]}))].map(i=>i.replace(/<[^>]*>/g,"").trim()).filter(Boolean).join(`
`)).join(`

`)}function QX({ready:e,build:t,draft:n,collect:o}){let r=(0,au.useRegistry)(),{createWarningNotice:i,createSuccessNotice:s,createErrorNotice:a,removeNotice:d}=(0,au.useDispatch)(ZX.store),c=(0,au.useSelect)(h=>{let w=h(_i.store).getCurrentUser()?.id,b=h(_i.store).getEntityRecord("root","__unstableBase",void 0)?.home;return w&&b?[jue,w,new URL(b).pathname].join("-"):null},[]),p=(0,Ml.useRef)({build:t,draft:n,collect:o});p.current={build:t,draft:n,collect:o};let f=(0,Ml.useCallback)(h=>{let{draft:w}=p.current;return w?.items.some(b=>jn(a1[b.rest],b.id)===h)?w.id:null},[]),m=(0,Ml.useCallback)(()=>{if(!c)return;if(TP)return YX(c,null);let h=r.select(_i.store),w=p.current.collect().flatMap(({name:k,id:v,data:R})=>{if(!Number(v))return[];let S=jn(k,v),C=k==="sp_tsx_text"?window.spComponentText?.origin?.(Number(v)):void 0,P=h.getEditedEntityRecord("postType",k,v);return[{name:k,id:Number(v),title:String(PP(P&&P.title)||(0,jo.__)("(no title)","spacepress-admin")),version:f(S),data:R,base:(k==="sp_tsx_text"?C?.rev:fi.get(S)?.base)??null,...C?.page!==void 0&&{page:Number(C.page)}}]}),b=new Set(w.map(IP)),x=Dg.get(c),y=(x?.records??[]).filter(k=>!b.has(IP(k))).map(k=>x.build===p.current.build?k:{...k,build:x.build});YX(c,{at:w.length||!x?Date.now():x.at,build:p.current.build,records:[...w,...y]})},[c,r,f]),g=(0,Ml.useCallback)(async h=>{if(!c)return;let w=S=>S.length?Dg.set(c,{...h,records:S}):Dg.delete(c),{fresh:b,old:x}=await KX(r,h,{build:p.current.build,versionOf:f});if(!b.length&&!x.length){w([]),d(CP),m();return}w([...b,...x]);let y=S=>{w(S),d(CP),d(Hue),m(),S.length&&g({...h,records:S})},k=new Date(h.at).toLocaleTimeString(void 0,{timeStyle:"short"}),v=async()=>{let S=await KX(r,h,{build:p.current.build,versionOf:f}),{editEntityRecord:C}=r.dispatch(_i.store),P=[...S.old],M=!0;for(let _ of S.fresh){let O=M?{}:{isCached:!0};if(_.name==="sp_tsx_text"){if(!await window.spComponentText?.restore?.(_.id,_.page,_.base,_.data,O)){P.push(_);continue}}else{let T=r.select(_i.store).getRawEntityRecord("postType",_.name,_.id),{content:N,...I}=_.data,L=typeof N=="string"?Wc(N,T?._rev):void 0;await C("postType",_.name,_.id,{...I,...L!==void 0&&{content:L,blocks:(0,NP.parse)(L)}},O)}M=!1}y(P);let A=S.fresh.filter(_=>!P.includes(_));A.length&&s((0,jo.sprintf)((0,jo.__)("Your changes to %s are back. They are not saved yet.","spacepress-admin"),EP(A)),{type:"snackbar",id:"studio-recovered"})},R=()=>navigator.clipboard.writeText(Wue(x)).then(()=>void s((0,jo.__)("Copied the text.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}),()=>void a((0,jo.__)("The text could not be copied. Allow this page to use the clipboard and try again.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}));i([b.length>0&&(0,jo.sprintf)((0,jo.__)("Changes to %1$s from %2$s were not saved. Only this browser tab has them.","spacepress-admin"),EP(b),k),x.length>0&&(0,jo.sprintf)((0,jo.__)("Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.","spacepress-admin"),EP(x),k)].filter(Boolean).join(" "),{id:CP,isDismissible:!1,actions:[...b.length?[{label:(0,jo.__)("Put them back","spacepress-admin"),onClick:()=>void v()}]:[],...x.length?[{label:(0,jo.__)("Copy text","spacepress-admin"),onClick:()=>void R()}]:[],{label:(0,jo.__)("Discard","spacepress-admin"),onClick:()=>{for(let{id:S}of[...b,...x])window.sessionStorage.removeItem(Fue(S));y([])}}]})},[c,r,f,m,d,s,a,i]);(0,Ml.useEffect)(()=>{if(!e||!c)return;TP=!1;let h=Dg.get(c)??(r.select(_i.store).__experimentalGetDirtyEntityRecords().length?null:zue(c));h&&(Dg.set(c,h),g(h));let w=0,b=()=>{w||=window.setTimeout(()=>{w=0,m()},400)},x=()=>{clearTimeout(w),w=0,m()},y=r.subscribe(b,_i.store);return window.addEventListener("pagehide",x),()=>{y(),window.removeEventListener("pagehide",x),x()}},[e,c,r,g,m])}var Ml,NP,_i,au,XX,jo,ZX,CP,Hue,Fue,jue,Dg,TP,PP,IP,EP,JX,eZ=u(()=>{"use strict";Ml=l(B(),1),NP=l(bi(),1),_i=l(yt(),1),au=l(Pe(),1),XX=l(Ta(),1),jo=l(Ie(),1),ZX=l(bo(),1);is();Sr();lg();c1();CP="studio-recovery",Hue="wpEditorAutosaveRestore",Fue=e=>"wp-autosave-block-editor-post-"+e,jue="wp-autosave-spacepress-pages",Dg=new Map,TP=!1;(0,XX.addAction)("spAdmin.unsavedChangesDiscarded","spacepress/studio-recovery",()=>{TP=!0});PP=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,IP=({name:e,id:t})=>jn(e,t),EP=e=>e.map(({title:t})=>`\u201C${t}\u201D`).join(", "),JX=(e,t)=>Object.entries(t).every(([n,o])=>n==="content"?jT(PP(e.content),o):JSON.stringify(PP(e[n]))===JSON.stringify(o))});function tZ({on:e,live:t,page:n,stage:o,body:r}){let i=(0,Vg.useRef)(null);(0,Vg.useEffect)(()=>{if(!e||!o)return;let s=c=>{i.current=null;let p=t?null:c.target.closest(".studio-board[data-active] .studio-board__sheet");if(!p||c.button!==0||c.target.closest("button"))return;let f=p.getBoundingClientRect(),m=f.width/(p.querySelector("iframe")?.offsetWidth||f.width);i.current={page:n,x:(c.clientX-f.left)/m,y:(c.clientY-f.top)/m,keys:[]}},a=c=>{let p=i.current;if(!p||c.altKey||c.isComposing)return;let f=c.ctrlKey||c.metaKey;(f?c.key.toLowerCase()!=="a":c.key.length>1&&!Gue.includes(c.key))||(p.keys.push(f?"All":c.key),c.preventDefault(),c.stopImmediatePropagation())},d=[window,r?.ownerDocument.defaultView].filter(c=>!!c);for(let c of d)c.addEventListener("pointerdown",s,!0),c.addEventListener("keydown",a,!0);return()=>{for(let c of d)c.removeEventListener("pointerdown",s,!0),c.removeEventListener("keydown",a,!0)}},[e,t,n,o,r]),(0,Vg.useEffect)(()=>{let s=i.current,a=r?.ownerDocument,d=a?.defaultView;if(!t||!s||!a||!d)return;if(s.page!==n){i.current=null;return}let c=performance.now()+$ue,p=a.getSelection(),f=()=>{let b=p?.anchorNode;return!!(b instanceof d.HTMLElement?b:b?.parentElement)?.isContentEditable&&document.activeElement===d.frameElement},m=!1,g=0,h=()=>{let b=a.elementFromPoint(s.x,s.y),x=b?.closest("[data-sp-edit]");if(!b||b===a.documentElement)return;if(g++,d.focus(),x){x.dispatchEvent(new d.MouseEvent("click",{bubbles:!0,cancelable:!0,detail:1,clientX:s.x,clientY:s.y}));return}b.closest('[contenteditable="true"], [tabindex]')?.focus({preventScroll:!0});let y=a.caretPositionFromPoint?.(s.x,s.y);y&&p?.collapse(y.offsetNode,y.offset)},w=requestAnimationFrame(function b(){if(i.current===s){if(m){let x=s.keys.shift();if(x===void 0){i.current=null;return}if(x==="All"){let y=(p?.anchorNode instanceof d.Element?p.anchorNode:p?.anchorNode?.parentElement)?.closest("[contenteditable]");y&&p?.selectAllChildren(y)}else if(x==="End"||x==="Home")p?.modify("move",x==="End"?"forward":"backward","lineboundary");else if(x==="Backspace")a.execCommand("delete");else{let y=x;for(;s.keys[0]?.length===1;)y+=s.keys.shift();a.execCommand("insertText",!1,y)}}else if(f())m=!0;else if(g<6&&performance.now()<c)h();else{i.current=null;return}w=requestAnimationFrame(b)}});return()=>cancelAnimationFrame(w)},[t,n,r])}var Vg,$ue,Gue,nZ=u(()=>{"use strict";Vg=l(B(),1),$ue=2e3,Gue=["End","Home","Backspace"]});function Jue({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?Yue:0,s=o?12:que,a=e*t+(e-1)*G1;return{inset:i,edge:s,overview:Math.min(.5,$1((r.width-i-s*2)/a)),focus:$1(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:Math.max(Bg,Math.min(1,(r.width-i-s-(o?s:lZ))/t))}}function cZ(e,t,n){let[o,r]=(0,An.useState)(null),[i,s]=(0,An.useState)({width:0,height:0}),[a,d]=(0,An.useState)(null),c=(0,iZ.useReducedMotion)(),{width:p,all:f}=e,{inset:m,edge:g,overview:h,focus:w,single:b}=Jue(e,i),x=a??(f?h:b),y=f?0:i.width-m-g-(e.aside&&!e.narrow?lZ:g),k=(0,An.useCallback)(T=>m+g+Math.max(0,(y-p*T)/2),[m,g,y,p]),v=k(x),R=(0,An.useRef)({zoom:0,start:0}),S=(0,An.useRef)(null),C=(0,An.useRef)(0),[P,M]=(0,An.useState)(0);(0,An.useEffect)(()=>{if(!o)return;let T=new ResizeObserver(()=>s({width:o.clientWidth,height:o.clientHeight}));return T.observe(o),()=>T.disconnect()},[o]);let A=(0,An.useCallback)((T,N)=>{R.current={zoom:T,start:N},o?.style.setProperty("--z",String(T)),o?.style.setProperty("--x",N+"px")},[o]);(0,An.useLayoutEffect)(()=>{if(!o||!i.width)return;let T={...R.current,left:o.scrollLeft,top:o.scrollTop},N=S.current;cancelAnimationFrame(C.current);let I=T.zoom===0;if(!I&&!N&&T.zoom===x&&T.start===v)return;let L=(H,V,U)=>{if(N&&"page"in N){let W=N.page*(p+G1)*x,K=N.at===void 0?0:Math.max(0,N.top?N.at*x+ki-rZ:N.at*x-(i.height-ki)/3);o.scrollTo(T.left+(W-T.left)*H,T.top+(K-T.top)*H)}else{let{x:W,y:K}=N?N.point:{x:v,y:ki};o.scrollTo((T.left+W-T.start)/T.zoom*V+U-W,(T.top+K-ki)/T.zoom*V+ki-K)}};if(I||c||N?.now){A(x,v),(!I||N)&&L(1,x,v),S.current=null;return}let j=performance.now(),D=H=>{let V=Math.min(1,Math.max(0,(H-j)/Zue)),U=1-(1-V)**3,W=T.zoom*(x/T.zoom)**U,K=T.start+(v-T.start)*U;A(W,K),L(U,W,K),V<1?C.current=requestAnimationFrame(D):S.current=null};return C.current=requestAnimationFrame(D),()=>cancelAnimationFrame(C.current)},[o,i.width,i.height,x,v,p,c,A,P]);let _=(0,An.useCallback)((T,N)=>{S.current=N,d(T),M(I=>I+1)},[]),O={x:i.width/2,y:i.height/2};return(0,An.useEffect)(()=>{if(!t||!o)return;let T=n?.ownerDocument.documentElement,N=n?.ownerDocument.defaultView?.frameElement,I=new AbortController,{signal:L}=I,j=()=>{S.current&&(cancelAnimationFrame(C.current),S.current=null,d(R.current.zoom))},D=(q,de,ie)=>{let ye=o.getBoundingClientRect(),Ce=q===T?N?.getBoundingClientRect():null,ce=Ce?R.current.zoom:1;return{x:(Ce?.left??0)+de*ce-ye.left,y:(Ce?.top??0)+ie*ce-ye.top}},H=q=>{if(!q.ctrlKey&&!q.metaKey)return j();q.preventDefault(),_($1(R.current.zoom*Math.exp(-q.deltaY/240)),{point:D(q.currentTarget,q.clientX,q.clientY),now:!0})},V,U=0,W,K=()=>{U=0,W?.(),W=void 0},z=q=>{if(j(),q.touches.length!==2||!R.current.zoom)return;let[de,ie]=q.touches,ye=Math.hypot(de.screenX-ie.screenX,de.screenY-ie.screenY);if(!ye)return;q.preventDefault();let{zoom:Ce,start:ce}=R.current,he=D(q.currentTarget,(de.clientX+ie.clientX)/2,(de.clientY+ie.clientY)/2),re=(o.scrollLeft+he.x-ce)/Ce,Se=(o.scrollTop+he.y-ki)/Ce;V=(ue,Y)=>{let fe=$1(Ce*Math.hypot(ue.screenX-Y.screenX,ue.screenY-Y.screenY)/ye),Q=(ue.screenX+Y.screenX-de.screenX-ie.screenX)/2,we=(ue.screenY+Y.screenY-de.screenY-ie.screenY)/2,Z=k(fe);A(fe,Z),o.scrollTo(re*fe+Z-he.x-Q,Se*fe+ki-he.y-we)}},G=q=>{if(!V||q.touches.length!==2)return;let[de,ie]=q.touches;W=()=>V?.(de,ie),U||=requestAnimationFrame(K)},J=()=>{V&&(cancelAnimationFrame(U),K(),V=void 0,d(R.current.zoom))};for(let q of[o,T])q?.addEventListener("wheel",H,{passive:!1,signal:L}),q?.addEventListener("touchstart",z,{passive:!1,signal:L}),q?.addEventListener("touchmove",G,{passive:!0,signal:L}),q?.addEventListener("touchend",J,{signal:L}),q?.addEventListener("touchcancel",J,{signal:L});return()=>{I.abort(),cancelAnimationFrame(U)}},[o,t,n,_,A,k]),{setStage:r,stage:o,room:i,zoom:x,narrow:e.narrow,tail:f&&x>=Bg?Math.max(g,i.width-v-p*x):g,editable:x>=Bg,inFit:a===null,fit:()=>_(null,f?{page:0}:{point:{x:v,y:ki}}),at:()=>Math.max(0,((o?.scrollTop??0)+rZ-ki)/(R.current.zoom||1)),step(T,N=O){let I=T>0?oZ.find(L=>L>x+.01):oZ.findLast(L=>L<x-.01);I&&_(I,{point:N})},show(T,N,I=!1){_(x>=Bg?a:f?Math.max(Bg,w):null,{page:f?T:0,at:N,top:I})},land:(T,N)=>_(a,{page:f?T:0,at:N,top:!0,now:!0}),reset:()=>_(null,{page:0,now:!0})}}var An,iZ,sZ,aZ,G1,ki,que,Yue,lZ,Bg,Kue,Xue,oZ,Zue,rZ,$1,dZ=u(()=>{"use strict";An=l(B(),1),iZ=l(or(),1),sZ=994,aZ=390,G1=94,ki=87,que=19,Yue=199,lZ=247,Bg=.4,Kue=.1,Xue=2,oZ=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],Zue=280,rZ=52,$1=e=>Math.min(Xue,Math.max(Kue,e))});import{unlock as Que}from"@spacepress-admin/admin-toolkit";function mZ(e,t){let n=Que(e.select(AP.store)).getUndoManager();if(!uZ.has(n)){uZ.add(n);let{undo:i,redo:s}=n,a=(d,c)=>d?.filter(({id:p})=>{if(typeof p=="string")return!0;let f=`${p.name}/${p.recordId}`;return p.kind!==pZ?!MP.get(f):(MP.set(f,(MP.get(f)??0)+c),!1)});n.undo=()=>a(i(),1),n.redo=()=>a(s(),-1)}e.dispatch(AP.store).__unstableCreateUndoLevel();let[,o,r]=/^(.+)\/([^/]+)$/.exec(t);n.addRecord([{id:{kind:pZ,name:o,recordId:r},changes:{text:{from:fZ,to:++fZ}}}])}var AP,pZ,uZ,MP,fZ,gZ=u(()=>{"use strict";AP=l(yt(),1),pZ="spacepress/theirs",uZ=new WeakSet,MP=new Map,fZ=0});import{errorMessage as efe}from"@spacepress-admin/admin-toolkit";function yZ(e,{page:t,access:n,others:o}){let r=(0,Zc.useRegistry)(),{createErrorNotice:i,createInfoNotice:s,createSuccessNotice:a,createWarningNotice:d,removeNotice:c}=(0,Zc.useDispatch)(xZ.store),[p,f]=(0,dt.useState)(null),[m,g]=(0,dt.useState)(!0),[h,w]=(0,dt.useState)(null),[b,x]=(0,dt.useState)(null),y=(0,dt.useRef)(!1),k=(0,Zc.useSelect)(Y=>Y(zo.store).__experimentalGetDirtyEntityRecords(),[]),v=k.filter(({kind:Y,name:fe,key:Q})=>Y==="postType"&&Q!==void 0&&Object.hasOwn(qp,fe)),R=k.length-v.length,S=e&&bu(),{postType:C,postId:P}=t,M=(0,dt.useCallback)(Y=>{if(!e)return null;if(!n)return"access";let fe=Y(zo.store),we=(S?[{name:C,id:P},...fe.__experimentalGetDirtyEntityRecords().flatMap(({kind:Z,name:me,key:Ae})=>Z==="postType"&&Ae!==void 0?[{name:me,id:Ae}]:[]),...ig().map(Z=>({name:cr(Z),id:Z.id}))]:[]).filter(({name:Z})=>kn(Z)).map(({name:Z,id:me})=>rP(fe,Z,me));return we.includes("disconnected")?"reconnecting":we.includes("connecting")?"syncing":Y(bZ.store).isPostSavingLocked()?"locked":null},[e,n,S,C,P]),A=(0,Zc.useSelect)(M,[M]),[_,O]=(0,dt.useState)(!1);(0,dt.useEffect)(()=>{if(A!=="locked")return O(!1);let Y=setTimeout(()=>O(!0),4e3);return()=>clearTimeout(Y)},[A]);let T=A==="locked"&&S&&!_?"syncing":A,N=(0,dt.useRef)({holdOf:M,company:!1,found:p});N.current.holdOf=M,N.current.found=p,N.current.company||=o;let I=(0,dt.useCallback)(()=>{let Y=N.current.holdOf(r.select);if(Y==="access")throw new Error((0,xt.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"));if(Y)throw new Error(Y==="reconnecting"?(0,xt.__)("Reconnecting. Your changes are still here.","spacepress-admin"):(0,xt.__)("This page is not ready to be saved yet. Your changes are still here.","spacepress-admin"))},[r]),L=(0,dt.useRef)(!1),j=(0,dt.useRef)(new Set),D=(0,dt.useCallback)(async()=>{let Y=await(0,Jr.default)({path:wa+"/versions"});return L.current&&(Y.draft?l1(r,Y.draft.items):sg(),f(Y)),Y},[r]);(0,dt.useEffect)(()=>{if(!e)return;let Y=!0;return L.current=!0,D().then(({draft:fe})=>{let Q=Y&&q1(fe);!fe||!Q||d((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),Q,fe.number),{id:"studio-stale"})}).catch(()=>{Y&&(g(!1),f(tfe))}),()=>{Y=!1,L.current=!1,sg(r)}},[e,D,r,d]);let H=(0,dt.useCallback)(()=>{let Y=r.select(zo.store);return Y.__experimentalGetDirtyEntityRecords().flatMap(({kind:fe,name:Q,key:we})=>{if(fe!=="postType"||we===void 0||!Object.hasOwn(qp,Q))return[];let Z=Y.getEntityRecordNonTransientEdits("postType",Q,we);if(!Object.keys(Z).length)return[];let me="content"in Z?{...Z,content:$c(r,Q,we,Z.content,kn(Q))}:Z;return[{name:Q,id:we,edits:Z,data:me}]})},[r]),V=(0,dt.useCallback)(()=>{for(let{kind:Y,name:fe,key:Q}of r.select(zo.store).__experimentalGetDirtyEntityRecords())Y==="postType"&&Q!==void 0&&Object.hasOwn(qp,fe)&&kn(fe)&&p1(r,fe,Q)},[r]);(0,dt.useEffect)(()=>{if(!S||!p)return;let Y=0,fe=()=>{Y||=window.setTimeout(()=>{Y=0,y.current||V()},250)};fe();let Q=r.subscribe(fe,zo.store);return()=>{Q(),clearTimeout(Y)}},[S,p,r,V]);let[U,W]=(0,dt.useState)(null),K=(0,dt.useCallback)(async(Y,fe=null)=>{let Q=r.select(zo.store),we=N.current.found?.draft??null,Z=new Map(ig().map(se=>[jn(cr(se),se.id),se])),me=new Map((Y.draft?.items??[]).map(se=>[jn(cr(se),se.id),se])),Ae=Array.from(me).filter(([se,te])=>!kn(cr(te))&&Y1(te)!==Y1(Z.get(se))&&Q.hasEditsForEntityRecord("postType",cr(te),te.id));if(Ae.length&&!fe){let se=Y.versions.find(({id:te})=>te===Y.draft.id);return W({version:se,next:Y,pages:Ae.map(([,{title:te}])=>`\u201C${te}\u201D`).join(", ")}),!1}let ze=Array.from(Z).filter(([se,te])=>me.get(se)?.base!==te.base&&Q.hasEntityRecord("postType",cr(te),te.id)),$=await Promise.all(ze.map(async([,se])=>({item:se,row:await FY(se)})));if(!L.current)return!1;let oe=we!==null&&Y.versions.find(({id:se})=>se===we.id)?.state==="published";return r.batch(()=>{sg();for(let{item:se,row:te}of $){let ge=cr(se),Ke=Q.getEntityRecord("postType",ge,se.id);oe&&typeof Ke?._rev=="string"&&typeof te._rev=="string"&&(ge==="sp_tsx_page"?window.spPageCopies?.became(Ke._rev,te._rev):window.spComponentText?.became?.(se.id,te._rev)),r.dispatch(zo.store).receiveEntityRecords("postType",ge,[te])}Y.draft&&l1(r,Y.draft.items);for(let se of new Set([...Z.keys(),...me.keys()])){let[te,ge]=se.split("/");kn(te)||Y1(me.get(se))===Y1(Z.get(se))||!Q.hasEntityRecord("postType",te,ge)||oe&&!me.has(se)||Q.hasEditsForEntityRecord("postType",te,ge)&&!(fe==="theirs"&&Ae.some(([We])=>We===se))||(r.dispatch(zo.store).clearEntityRecordEdits("postType",te,ge),mZ(r,se))}}),N.current.found=Y,f(Y),W(null),V(),!0},[r,V]),z=(0,dt.useRef)(!1),G=(0,dt.useCallback)(async()=>{if(!S||!N.current.found)return!0;if(y.current)return z.current=!0,!0;let Y=await(0,Jr.default)({path:wa+"/versions"});if(!L.current||y.current)return!0;let fe=N.current.found,Q=({versions:Ae})=>Ae.map(({id:ze,state:$})=>ze+$).join();if(Q(Y)===Q(fe)&&Y.live===fe.live)return!0;let we=new Map(fe.versions.map(({id:Ae,state:ze})=>[Ae,ze])),Z=Y.versions.find(({id:Ae,state:ze})=>we.get(Ae)!==ze),me=await K(Y);return me&&Z&&!Z.mine&&!we.has(Z.id)?s((0,xt.sprintf)((0,xt.__)("%1$s saved Version %2$d.","spacepress-admin"),Z.author,Z.number),{id:"studio-peer",type:"snackbar"}):me&&Z?.state==="published"&&s((0,xt.sprintf)((0,xt.__)("Version %d was published. Visitors see it now.","spacepress-admin"),Z.number),{id:"studio-peer",type:"snackbar"}),me},[S,K,s]),J=(0,dt.useCallback)(async()=>{if(!S)return;let Y=await(0,Jr.default)({path:wa+"/versions"});if(Y.draft?.id!==N.current.found?.draft?.id&&!await K(Y))throw new Error((0,xt.__)("Someone else saved a change to the same page. Choose which one to go on with first.","spacepress-admin"))},[S,K]),q=(0,dt.useCallback)(async()=>{let Y=r.select(zo.store);if(I(),S&&!await bI())throw new Error((0,xt.__)("Others are typing. Try again in a moment.","spacepress-admin"));V(),r.dispatch(hZ.store).__unstableMarkLastChangeAsPersistent();let fe=!!N.current.found?.documents,Q=H().map(se=>{let te=kn(se.name)?Y.getEntityRecord("postType",se.name,se.id):void 0;return{...se,extra:{...typeof te?.sp_base=="string"&&{sp_base:te.sp_base},...te&&fe&&{sp_document:xI(jn(se.name,se.id))}}}}),we=new Set(Q.map(({name:se,id:te})=>jn(se,te))),Z=ig(),{id:me}=await(0,Jr.default)({path:wa+"/reviews",method:"POST",data:{version:!0,...S&&{together:N.current.company}}}),Ae=(se,te,ge)=>(0,Jr.default)({path:`/wp/v2/${qp[se]}/${te}`,method:"POST",data:{...ge,sp_review:me}}),ze=0;for(let se of Z){let te=cr(se);if(we.has(jn(te,se.id)))continue;let{content:ge,_rev:Ke,...We}=se.params;await Ae(te,se.id,{...We,...te==="page"&&{sp_base:se.base},...Ke!==void 0&&{_rev:Ke},...ge!==void 0&&{content:Wc(String(ge),Ke)},...fe&&se.document&&{sp_document:se.document}}),ze++}for(let{name:se,id:te,data:ge,extra:Ke}of Q){let We=Z.find(Qe=>jn(cr(Qe),Qe.id)===jn(se,te))?.params;await Ae(se,te,{...We,...ge,...Ke}),ze++}I(),await(0,Jr.default)({path:`${wa}/reviews/${me}/seal`,method:"POST",data:{count:ze,...S&&{after:N.current.found?.draft?.id??0}}}),S&&b0();let $=await(0,Jr.default)({path:wa+"/versions"}),{draft:oe}=$;if(oe?.id!==me)throw new Error((0,xt.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return r.batch(()=>{l1(r,oe.items);for(let{name:se,id:te,edits:ge}of Q){let Ke=Y.getEntityRecord("postType",se,te);Ke&&r.dispatch(zo.store).receiveEntityRecords("postType",se,[Ke],void 0,!1,ge)}}),N.current.company=o,S?(N.current.found=$,f($),V()):await D(),oe},[r,H,D,I,S,V,o]),de=(0,dt.useCallback)(async()=>{await J();try{return await q()}catch(Y){if(Y.code!=="version_moved")throw Y;return await J(),q()}},[J,q]),[ie,ye]=(0,dt.useState)(null),Ce=(0,dt.useCallback)(async Y=>{let fe=r.select(zo.store);for(let Q of Y){let we=cr(Q),Z=fe.getEntityRecord("postType",we,Q.id);if(!Z)continue;let me=await(0,Jr.default)({path:`/wp/v2/${Q.rest}/${Q.id}?context=edit`});typeof Z._rev=="string"&&typeof me._rev=="string"&&(we==="sp_tsx_page"?window.spPageCopies?.became(Z._rev,me._rev):window.spComponentText?.became?.(Q.id,me._rev)),r.dispatch(zo.store).receiveEntityRecords("postType",we,[me])}},[r]),ce=(0,dt.useCallback)(async(Y,fe,Q)=>{if(y.current)return!1;y.current=!0,w(Y),c("studio-save");try{return await fe(),!0}catch(we){return i(efe(we,Q),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{y.current=!1,w(null),z.current&&(z.current=!1,G().catch(()=>{}))}},[i,c,G]),he=(0,dt.useCallback)(()=>ce("save",async()=>{if(I(),!H().length)return;let Y=p?.draft&&q1(p.draft),{number:fe}=await de();c("studio-stale"),a(Y?(0,xt.sprintf)((0,xt.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),fe,Y,p.draft.number):(0,xt.sprintf)((0,xt.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),fe),{id:"studio-save",type:"snackbar"})},(0,xt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[ce,p,H,de,I,a,c]),re=(0,dt.useCallback)(()=>ce("save",async()=>{if(I(),S){await J(),V();let me=N.current.found?.draft??null,Ae=q1(me);if(Ae&&!H().length)throw new Error((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Ae,me.number));if((H().length||me?.outdated)&&(me=await de()),!me)throw new Error((0,xt.__)("There is nothing to publish. Visitors see these pages.","spacepress-admin"));c("studio-stale"),ye(me);return}let Y=p?.draft??null,fe=await(0,Jr.default)({path:wa+"/versions"}),Q=fe.draft&&fe.draft.id!==Y?.id?fe.versions.find(({id:me})=>me===fe.draft.id):void 0;if(Q&&!j.current.has(Q.id))throw j.current.add(Q.id),f(me=>me&&{...me,versions:fe.versions}),new Error((0,xt.sprintf)((0,xt.__)("Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.","spacepress-admin"),Q.number,Q.author));if(Y&&fe.draft?.id===Y.id&&(Y=fe.draft),Y&&fe.versions.find(({id:me})=>me===Y.id)?.state!=="ready"&&!H().length)throw await D(),new Error((0,xt.sprintf)((0,xt.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),Y.number));let Z=q1(Y);if(Z)throw new Error((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Z,Y.number));(!Y||Y.outdated||H().length)&&(Y=await de()),c("studio-stale"),ye(Y)},(0,xt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[ce,p,D,H,de,c,I,S,J,V]),Se=(0,dt.useCallback)(async Y=>{let fe=S?ie:p?.draft;if(I(),y.current||fe?.id!==Y)throw new Error((0,xt.__)("This is no longer the version on these pages. Close this and review it again.","spacepress-admin"));y.current=!0,w("publish");try{let Q;await(0,Jr.default)({path:`${wa}/reviews/${Y}/publish`,method:"POST"}).catch($=>{Q=$});let we=await(0,Jr.default)({path:wa+"/versions"}),Z=we.versions.find($=>$.id===Y)?.state==="ready",me={...we,draft:Z?fe:null};if(S&&we.versions.find($=>$.id===Y)?.state==="published")b0(),await K(we);else if(we.live!==fe.number)throw S||f(me),Q??new Error((0,xt.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));S||(sg(),await Ce(fe.items),f(me));let Ae=r.select(zo.store),ze=fe.items.flatMap($=>($.rest==="pages"?Ae.getEntityRecord("postType","page",$.id)?.status:"publish")==="publish"?[]:[$.title]);x({number:fe.number,hidden:ze})}finally{y.current=!1,w(null)}},[p,ie,S,K,I,Ce,r]),ue=v.length>0;return(0,dt.useEffect)(()=>{ue&&x(null)},[ue]),{ready:p!==null,supported:m,busy:h,unsaved:ue,others:R,save:he,review:re,reviewing:ie,closeReview:()=>ye(null),publish:Se,announced:b,reload:D,collect:H,sync:G,hold:T,shared:S,open:v.map(({name:Y})=>Y),conflict:U,settleConflict:Y=>{U&&K(U.next,Y)},build:p?.build??null,draft:p?.draft??null,live:p?.live??null,versions:p?.versions??[],dismiss:()=>x(null)}}var dt,Jr,hZ,zo,Zc,bZ,xt,xZ,wa,q1,Y1,tfe,wZ=u(()=>{"use strict";dt=l(B(),1),Jr=l(ao(),1),hZ=l(en(),1),zo=l(yt(),1),Zc=l(Pe(),1),bZ=l($r(),1),xt=l(Ie(),1),xZ=l(bo(),1);Sr();lg();gZ();bg();c1();wa="/spacepress-admin/v1",q1=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",Y1=e=>{let{_rev:t,...n}=e?.params??{};return JSON.stringify(n)},tfe={draft:null,live:null,versions:[]}});function SZ({on:e,live:t,page:n,body:o,stage:r}){let i=(0,vZ.useRegistry)(),{at:s}=r,a=(0,Hg.useCallback)(()=>{if(!e||!t||!o||!r.editable)return;let c=i.select(K1.store),p=c.getSelectedBlockClientId(),f=c.getSelectionStart(),m=c.getSelectionEnd(),g={place:Xc(o.ownerDocument,s())};p&&(g.block={name:c.getBlockName(p)??"",path:[...c.getBlockParents(p),p].map(h=>c.getBlockIndex(h)),...f.clientId===p&&m.clientId===p&&f.attributeKey&&f.attributeKey===m.attributeKey&&f.offset!==void 0&&m.offset!==void 0&&{text:{key:f.attributeKey,start:f.offset,end:m.offset}}}),vl.set(n,g)},[e,t,o,r.editable,s,i,n]);(0,Hg.useEffect)(()=>e?wv(a):void 0,[e,a]);let d=(0,Hg.useCallback)(({block:c})=>{let p=i.select(K1.store);if(!c||p.getSelectedBlockClientId())return;let f="";for(let h of c.path)f=p.getBlockOrder(f)[h]??"gone";if(p.getBlockName(f)!==c.name)return;let{selectBlock:m,selectionChange:g}=i.dispatch(K1.store);c.text?g(f,c.text.key,c.text.start,c.text.end):m(f,null)},[i]);return{remember:a,reselect:d}}var Hg,K1,vZ,_Z=u(()=>{"use strict";Hg=l(B(),1),K1=l(en(),1),vZ=l(Pe(),1);is();W1()});var kZ=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='066c150ccb']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","066c150ccb"),e.appendChild(document.createTextNode(`.studio-off {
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

.studio[data-fields] .studio-inspector .studio-settings {
  display: block;
}

.studio[data-fields] .studio-inspector .studio-trail {
  isolation: isolate;
  z-index: 1;
  background: var(--studio-paper);
  border-block-end: 1px solid var(--studio-pressed);
  margin-block-start: calc(-1 * clamp(16px, 4vw, 36px));
  padding-block: 18px;
  font-size: 16px;
  position: sticky;
  top: calc(-1 * clamp(16px, 4vw, 36px));
}

.studio[data-fields] .studio-inspector .studio-fields {
  border: 0;
  margin: 0;
}

.studio[data-fields] .studio-inspector .sp-ui-content [data-active] {
  outline: 2px solid var(--sp-primary);
  outline-offset: 3px;
  border-radius: 9px;
  scroll-margin-block: 76px;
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
    inset: 104px 0 var(--studio-keyboard, 0px);
    width: 100%;
    border-radius: 16px 16px 0 0;
    padding-block-end: calc(20px + env(safe-area-inset-bottom));
  }

  .studio-space:has( + .studio-modes button:nth-child(3)) .studio-text > span {
    max-width: 52px;
  }

  .studio-modes .studio-pill {
    border-radius: 22px;
    height: 44px;
  }

  .studio-modes .studio-segments button {
    border-radius: 22px;
    min-width: 44px;
    height: 44px;
    padding-inline: 7px;
  }

  .studio-header {
    align-items: center;
  }
}
`)),document.head.appendChild(e)}});var EZ={};zt(EZ,{Studio:()=>ofe});import{unlock as nfe}from"@spacepress-admin/admin-toolkit";function ofe({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,Qr.useRegistry)(),s=(0,CZ.useViewportMatch)("medium","<"),{canvas:a}=kG(),[d,c]=(0,De.useState)(null),p=d?.postType===e&&d.postId===t?d:null,f=p?.body??null,m=lK({postType:e,postId:t},f,!!p?.layout,n,o),g=(0,De.useRef)(()=>{}),h=CK({on:m.enabled,postType:e,postId:t,onVersions:(0,De.useCallback)(()=>g.current(),[])}),{people:w}=h,b=yZ(m.enabled,{page:{postType:e,postId:t},access:h.access,others:w.length>0}),{sync:x}=b;g.current=()=>void x().catch(()=>{});let y=(0,Qr.useSelect)(le=>{let He=m.enabled&&le(Z1.store).getEntityRecord("postType",e,t);return!!He&&He.status==="auto-draft"},[m.enabled,e,t]),k=m.enabled&&b.supported&&!y,[v,R]=(0,De.useState)(null);(0,De.useEffect)(()=>{y&&R(!0)},[y]);let S=k&&!(v??!!p?.deck),{pages:C,key:P,capture:M}=m,A=C.findIndex(le=>le.key===P),_=Math.max(0,A),O=A>=0,T=C.find(le=>le.key===P),[N,I]=(0,De.useState)(s),[L,j]=(0,De.useState)(!1),[D,H]=(0,De.useState)(null),[V,U]=(0,De.useState)(!1),[W,K]=(0,De.useState)(!1),[z,G]=(0,De.useState)(null),[J,q]=(0,De.useState)(null),[de,ie]=(0,De.useState)(null),[ye,Ce]=(0,De.useState)(!1),ce=N?aZ:sZ,he=cZ({count:Math.max(1,C.length),width:ce,all:a,outline:L&&!D,narrow:s,aside:ye},S&&!D,f),re=AK(f,P,!!p?.layout,S),[Se,ue]=(0,De.useState)({}),Y=(0,De.useCallback)((le,He)=>ue(lt=>lt[le]===He?lt:{...lt,[le]:He}),[]),fe=Math.max(...(a?C:C.filter(le=>le.key===P)).map(le=>Se[le.key]??0),0),Q=(0,Qr.useSelect)(le=>{let He=le(Z1.store).getEntityRecord("root","__unstableBase",void 0);return He?.home?new URL(He.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:we}=b,Z=we&&!we.outdated&&!we.items.some(({stale:le})=>le)?we.id:null,me=le=>{let He=m.unsaved.has(le.key)?IG(le.key):void 0;return He?{html:He}:Z?{version:Z}:null};(0,De.useLayoutEffect)(()=>{if(S)return(0,lu.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!s),(0,lu.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,lu.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,lu.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[S,s]);let Ae=(0,Qr.useSelect)(le=>le(X1).getActiveComplementaryArea("core"),[]),ze=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{!S||!Ae||Ae===L1||(ze.current=Ae,i.dispatch(X1).disableComplementaryArea("core"))},[S,Ae,i]),(0,De.useEffect)(()=>{if(S)return()=>{ze.current&&i.dispatch(X1).enableComplementaryArea("core",ze.current),ze.current=null}},[S,i]);let{enableComplementaryArea:$}=(0,Qr.useDispatch)(X1),oe=le=>{H(null),R(!0),s||setTimeout(()=>void $("core",le))},{reload:se,save:te}=b;QX({ready:S&&b.ready,build:b.build,draft:b.draft,collect:b.collect});let ge=(0,De.useCallback)(()=>{R(!1),se()},[se]);(0,De.useEffect)(()=>{if(!S)return;let le=f?.ownerDocument,He=lt=>{lt.key.toLowerCase()!=="s"||!(lt.metaKey||lt.ctrlKey)||lt.shiftKey||lt.altKey||(lt.preventDefault(),lt.stopImmediatePropagation(),te())};return window.addEventListener("keydown",He,!0),le?.defaultView?.addEventListener("keydown",He,!0),()=>{window.removeEventListener("keydown",He,!0),le?.defaultView?.removeEventListener("keydown",He,!0)}},[S,f,te]),(0,De.useEffect)(()=>S?TG(te):void 0,[S,te]);let{zoom:Ke,stage:We,show:Qe,land:jt}=he;(0,De.useEffect)(()=>{f?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/Ke+"px")},[f,Ke]);let vn=(0,De.useRef)(P),no=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{vn.current===P||!O||(vn.current=P,S&&Qe(_,no.current?.key===P||a?void 0:vl.get(P)?.place.y,!0))},[P,_,O,S,Qe,a]);let $o=(0,De.useRef)(null),ct=S&&re.ready&&re.height!==void 0&&(O||!a);(0,De.useLayoutEffect)(()=>{if(!ct||!("activeViewTransition"in document))return;let le=document.activeViewTransition;le instanceof ViewTransition&&le.skipTransition()},[ct,P]),(0,De.useEffect)(()=>{if(!ct||!f||$o.current)return;$o.current=P;let le=i.select(va.store),He=le.getSelectedBlockClientId(),lt=He&&le.getBlockOrder().length>1?f.querySelector(`[data-block="${He}"]`):null;lt&&Qe(_,lt.getBoundingClientRect().top)},[ct,f,P,_,i,Qe]);let{remember:oo,reselect:ro}=SZ({on:S,live:ct,page:P,body:f,stage:he}),[Go,qt]=(0,De.useState)(!1),ko=(0,De.useCallback)(()=>a||s||ye?!1:(Ce(!0),!0),[a,s,ye]),io=yK({on:ct&&he.editable&&!D,stage:We,body:f,narrow:s,makeRoom:ko}),so=(0,Qr.useSelect)(le=>!!le(va.store).getSelectedBlockClientId(),[]);(0,De.useEffect)(()=>{if(so||!ye)return;let le=setTimeout(()=>Ce(!1),600);return()=>clearTimeout(le)},[so,ye]);let wr=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{if(!ct||!f){wr.current=null;return}if(wr.current===P)return;wr.current=P;let le=no.current?.key===P?no.current.place:void 0;no.current=null;let He=vl.get(P);if(le){$o.current??=P,io(),jt(_,su(f.ownerDocument,le));return}!He||a||(io(),jt(_,su(f.ownerDocument,He.place)),ro(He))},[ct,f,P,_,a,Go,jt,ro,io]),tZ({on:S&&he.editable&&!D,live:ct,page:P,stage:We,body:f});let Ye=ct&&he.editable&&!D,Yt=(0,Qr.useSelect)(le=>{let He=le(va.store),lt=He.getBlockOrder(),Co=He.getSelectedBlockClientId()??(lt.length===1?lt[0]:null),Ei=Co&&He.getBlockName(Co),Ca=Ei&&window.spContentBlocks?.[Ei];return Ca&&Object.keys(Ca.fields).length?Co:null},[]),[Sn,on]=(0,De.useState)(null),qo=(0,Qr.useSelect)(le=>le(Z1.store).getCurrentUser()?.id,[]),an=pX({on:S&&!D,postType:e,postId:t,body:ct?f:null}),On=!!Sn&&Sn===Yt&&so&&Ye&&!an.open;(0,De.useEffect)(()=>{On||on(null)},[On]);let et=le=>{le!==On&&(i.dispatch(va.store).__unstableMarkLastChangeAsPersistent(),le&&Yt?(j(!1),ie(null),so||i.dispatch(va.store).selectBlock(Yt,null),on(Yt)):on(null))},At=(0,Qr.useSelect)(le=>!!le(Oe).getDashboardContext()?.page_comments,[]),pn=w.some(le=>le.here);gX({on:Ye&&pn,page:P,body:f,stage:We});let _n=rX({people:S&&!D?w:[],me:qo,switcher:m,body:ct?f:null,live:ct,stage:he,index:_}),Ro=(le,He,lt)=>{oo(),Qe(He,lt),s&&j(!1),le.key!==P&&(vn.current=le.id===null||!a?vn.current:le.key,m.open(le))},ei=le=>{M(),oo();let He=ct&&f&&he.editable?Xc(f.ownerDocument,he.at()):vl.get(P)?.place;he.reset(),eT({canvas:le}),!le&&He&&(no.current={key:P,place:He},wr.current=null,qt(lt=>!lt))},Ci=le=>{le&&(M(),oo(),Ra.current=le.key===P&&ct&&f?Xc(f.ownerDocument,he.at()):vl.get(le.key)?.place??null,H(le))},Ra=(0,De.useRef)(null),Qc=(0,De.useRef)(null),Wg=()=>{let le=Qc.current?.();if(H(null),!le)return;let{page:He,place:lt}=le;if(He.key===P){lt&&f&&jt(_,su(f.ownerDocument,lt)),io();return}lt&&(no.current={key:He.key,place:lt}),m.open(He)},WJ=le=>{let He=new URL(le,window.location.origin).pathname;Ci(C.find(lt=>lt.path!==null&&dg(lt.path)===dg(He))??T)},XP=le=>{let He=i.select(va.store).getSelectedBlockClientId(),lt=ct&&f?.ownerDocument.defaultView?.frameElement,Co=He&&f?.querySelector(`[data-block="${He}"]`)?.getBoundingClientRect(),Ei=We?.getBoundingClientRect();if(!lt||!Co||!Ei)return he.step(le);let Ca=lt.getBoundingClientRect(),Ea={x:Ca.left-Ei.left+(Co.left+Co.width/2)*Ke,y:Ca.top-Ei.top+(Co.top+Math.min(Co.height,80)/2)*Ke};he.step(le,Ea.x>0&&Ea.x<Ei.width&&Ea.y>0&&Ea.y<Ei.height?Ea:void 0)},s0=(0,De.useRef)(null),$J=()=>{j(!1),document.querySelector("[data-studio-outline]")?.focus()};(0,De.useEffect)(()=>{if(!L||!s)return;s0.current?.querySelector("[aria-current]")?.focus({preventScroll:!0});let le=lt=>{let Co=lt.target;!s0.current?.contains(Co)&&!Co.closest?.("[data-studio-outline]")&&j(!1)},He=f?.ownerDocument;return document.addEventListener("pointerdown",le,!0),He?.addEventListener("pointerdown",le,!0),()=>{document.removeEventListener("pointerdown",le,!0),He?.removeEventListener("pointerdown",le,!0)}},[L,s,f]);let GJ=le=>{if(le.button!==0||le.pointerType==="touch"||!We||le.target!==le.currentTarget&&le.target!==le.currentTarget.firstElementChild)return;i.dispatch(va.store).clearSelectedBlock();let{clientX:He,clientY:lt}=le,{scrollLeft:Co,scrollTop:Ei}=We,Ca=QP=>We.scrollTo(Co-QP.clientX+He,Ei-QP.clientY+lt),Ea=()=>{We.removeAttribute("data-panning"),window.removeEventListener("pointermove",Ca),window.removeEventListener("pointerup",Ea)};We.setAttribute("data-panning",""),window.addEventListener("pointermove",Ca),window.addEventListener("pointerup",Ea)},ZP=(0,De.useCallback)(le=>c(le),[]),JP=(0,De.useMemo)(()=>C.flatMap(le=>le.path===null?[]:[le.link]),[C]),qJ=(0,De.useMemo)(()=>({on:S,available:k,body:f,data:On,links:JP,report:ZP,showStudio:ge,setField:q,whole:de,setWhole:ie,notesRoom:S?z:null}),[S,k,f,On,JP,ZP,ge,de,z]);return(0,Tt.jsx)(ST.Provider,{value:qJ,children:(0,Tt.jsxs)("div",{className:S?"studio":"studio-off","data-narrow":s||void 0,"data-fields":On||void 0,"data-previewing":D?"":void 0,style:{"--top":ki+"px","--w":ce,"--gap":G1,"--count":a?Math.max(1,C.length):1,"--tall":fe,"--tail":he.tail+"px"},children:[S&&(0,Tt.jsx)(kX,{data:On,setData:Ye&&Yt&&!an.open?et:void 0,back:(0,Tt.jsx)(_Y,{postType:e}),previewing:!!D,setPreviewing:le=>{le!==!!D&&(le?Ci(T):Wg())},phone:N,setPhone:I,outline:L,setOutline:j,all:a,setAll:ei,many:C.length>1,narrow:s,versions:b,liveUrl:T&&T.path!==null?T.link:void 0,shareable:b.unsaved&&!b.hold,share:()=>U(!0),people:w,pages:C,follow:_n,notes:an,chat:()=>K(!0),openTools:()=>oe(i.select(va.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,Tt.jsx)("div",{ref:he.setStage,className:S?"studio-stage":"studio-off",inert:S&&(D||On)?"true":void 0,onPointerDown:S?GJ:void 0,children:(0,Tt.jsxs)("div",{className:S?"studio-row-of-pages":"studio-off",children:[S&&(0,Tt.jsx)(VK,{switcher:m,homePath:Q,stage:he,all:a,width:ce,live:ct,editorHeight:ct?re.height:void 0,copyOf:me,people:w,onHeight:Y,open:Ro,preview:Ci,openTools:()=>oe("edit-post/document")}),(0,Tt.jsx)("div",{className:S?"studio-editor":"studio-off","data-live":ct||void 0,inert:S&&!Ye?"true":void 0,style:S?{"--i":a?_:0,"--h":re.height??640}:void 0,children:(!m.enabled||b.ready)&&r}),Ye&&f&&!s&&(0,Tt.jsx)(v1,{body:f,index:a?_:0,height:re.height})]})}),S&&L&&!D&&!On&&(0,Tt.jsx)(jX,{people:w,switcher:m,homePath:Q,body:ct?f:null,height:re.height,region:s0,close:$J,open:Ro,reveal:le=>{Qe(_,le),s&&j(!1)}}),S&&!D&&ct&&f&&We&&pn&&(0,Tt.jsx)(eX,{page:P,body:f,stage:We,me:qo}),S&&!D&&(0,Tt.jsx)(qK,{notes:an,room:G,comments:At&&T&&T.path!==null?T.link+"#spacefastPanel=comments":null}),S&&_n.following&&(0,Tt.jsx)("div",{className:"studio-following",role:"status",style:{"--person":_n.following.color,"--person-ink":Jp(_n.following.color)},children:(0,Tt.jsx)("button",{type:"button",onClick:()=>_n.follow(null),children:(0,_s.sprintf)((0,_s.__)("Following %s. Stop","spacepress-admin"),_n.following.name)})}),Ye&&f&&!an.open&&(0,Tt.jsx)(OX,{index:a?_:0,body:f,height:re.height,locked:!!p?.locked,field:J,narrow:s}),S&&D&&(0,Tt.jsx)(WX,{switcher:m,start:D,from:Ra.current,shown:Qc,phone:N,copyOf:me,exit:()=>H(null)},D.key),S&&!D&&!On&&(0,Tt.jsxs)("div",{role:"group","aria-label":(0,_s.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,Tt.jsx)(gt,{icon:kC,label:(0,_s.__)("Zoom out","spacepress-admin"),onClick:()=>XP(-1)}),(0,Tt.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,_s.__)("Fit to the window","spacepress-admin"),onClick:he.fit,children:[Math.round(Ke*100),"%"]}),(0,Tt.jsx)(gt,{icon:fc,label:(0,_s.__)("Zoom in","spacepress-admin"),onClick:()=>XP(1)}),C.length>1&&(0,Tt.jsx)(gt,{icon:Qf,label:a?(0,_s.__)("Edit one page","spacepress-admin"):(0,_s.__)("Show all pages","spacepress-admin"),pressed:a,onClick:()=>ei(!a)})]}),S&&(0,Tt.jsx)(VX,{versions:b}),S&&b.reviewing!==null&&(0,Tt.jsx)(GX,{id:b.reviewing.id,versions:b,close:b.closeReview,look:WJ},b.reviewing.id),W&&(0,Tt.jsx)(FK,{versions:b,close:()=>K(!1)}),V&&(0,Tt.jsx)(KY,{close:()=>U(!1)})]})})}var De,va,RZ,CZ,Z1,Qr,lu,_s,Tt,X1,TZ=u(()=>{"use strict";De=l(B(),1),va=l(en(),1),RZ=l($r(),1),CZ=l(or(),1),Z1=l(yt(),1),Qr=l(Pe(),1),lu=l(Ta(),1),_s=l(Ie(),1);Ge();XY();h1();cK();is();FT();eP();BK();sP();jK();aP();nX();iX();uX();bg();hX();Qn();cs();RX();LX();BX();zX();W1();$X();qX();eZ();ds();KT();nZ();dZ();wZ();_Z();kZ();Tt=l(E(),1),{interfaceStore:X1}=nfe(RZ.privateApis)});function IZ(e){return(0,PZ.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(TZ(),EZ)),import("@spacepress-admin/schema")]);return{default:o=>(0,OP.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,OP.jsx)(e,{...o})})}})}var PZ,OP,NZ=u(()=>{"use strict";PZ=l(B(),1),OP=l(E(),1)});function VZ(){let{on:e,notesRoom:t,body:n}=Hn(),[o]=(0,Al.useState)(()=>{let a=document.createElement("div");return a.className="studio-sidebar-room",a}),[r,i]=(0,Al.useState)(!1);(0,Al.useEffect)(()=>{t&&i(!0)},[t]);let s=(0,LZ.useSelect)(a=>[a(OZ.store).getSettings().isPreviewMode,a(DZ.store).get("core","distractionFree")].map(Boolean).join(),[]);return(0,Al.useLayoutEffect)(()=>{if(!r)return;let a=t??(e?null:n?.ownerDocument.defaultView?.frameElement?.closest(".interface-interface-skeleton")?.querySelector(".interface-interface-skeleton__sidebar"));a?a.append(o):o.remove()},[r,t,e,n,o,s]),(0,Al.useEffect)(()=>()=>o.remove(),[o]),r?(0,MZ.createPortal)((0,BZ.jsx)(AZ.Slot,{name:"ComplementaryArea/core"},s),o):null}var Al,MZ,AZ,OZ,LZ,DZ,BZ,HZ=u(()=>{"use strict";Al=l(B(),1),MZ=l(vr(),1),AZ=l(rt(),1),OZ=l(en(),1),LZ=l(Pe(),1),DZ=l(og(),1);cs();BZ=l(E(),1)});var FZ=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3370fc1746']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3370fc1746"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as rfe,privateApis as ife}from"@wordpress/route";import{unlock as sfe,useRouter as afe}from"@spacepress-admin/admin-toolkit";function jZ(e,t,n){let o=rfe(),r=afe(),i=lfe(),s=(0,Ol.useRef)(t?null:e??null);(0,Ol.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let a=(0,Ol.useCallback)(p=>{o({to:n(p.postType,p.postId)})},[o,n]),d=e&&!Tl(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),c=i&&d;return(0,Ol.useMemo)(()=>({onNavigateToEntityRecord:a,onNavigateToPreviousEntityRecord:c?r.history.back:void 0}),[a,c,r.history.back])}var Ol,lfe,zZ=u(()=>{"use strict";Ol=l(B(),1);h1();({useCanGoBack:lfe}=sfe(ife))});function cfe(){let e=(0,WZ.useSelect)(t=>t($Z.store).get("core","showIconLabels"),[]);(0,UZ.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var UZ,WZ,$Z,GZ,qZ=u(()=>{"use strict";UZ=l(B(),1),WZ=l(Pe(),1),$Z=l(og(),1);GZ=cfe});import{useNavigate as dfe}from"@wordpress/route";function XZ(e,t,n){let o=dfe(),r=(0,J1.useRef)(null),i=(0,YZ.useSelect)(s=>{let a=s(KZ.store).getEntityRecord("postType",e,t);return!a||!("status"in a)?null:String(a.status)},[e,t]);(0,J1.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var J1,YZ,KZ,ZZ=u(()=>{"use strict";J1=l(B(),1),YZ=l(Pe(),1),KZ=l(yt(),1)});function eJ(e,t){let n=(0,Q1.useSelect)(r=>{let i=r(QZ.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!pfe.includes(i.code))return null;let s=r(LP.store).getNotices().find(a=>a.id==="editor-save"&&a.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,Q1.useDispatch)(LP.store);(0,JZ.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var JZ,Q1,QZ,LP,pfe,tJ=u(()=>{"use strict";JZ=l(B(),1),Q1=l(Pe(),1),QZ=l(yt(),1),LP=l(bo(),1),pfe=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as ufe,useLinkProps as ffe}from"@wordpress/route";import{unlock as mfe,SiteIconBackButton as gfe}from"@spacepress-admin/admin-toolkit";function nJ(){let{permalink:e,label:t}=(0,Fg.useSelect)(o=>{let r=o(Sa.store),i=r.getCurrentPostType(),s=i?o(oJ.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Ft.jsx)(Sa.PluginMoreMenuItem,{icon:Yi,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,cu.__)("View post","spacepress-admin")}):null}function wfe({to:e}){let t=Pp(),n=(0,Ll.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,br.useEffect)(()=>{if(t)return U2(!0),()=>U2(!1)},[t]),t?.compact?(0,Ft.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,cu.__)("Dashboard","spacepress-admin"),children:[(0,Ft.jsx)(at,{variant:"minimal",tone:"neutral",icon:qi,label:(0,cu.__)("Go back","spacepress-admin"),onClick:()=>Ac("admin")}),(0,Ft.jsx)(Sa.PluginMoreMenuItem,{icon:mc,onClick:()=>Ac("palette"),children:(0,cu.__)("Search","spacepress-admin")}),n&&(0,Ft.jsx)(nJ,{})]}):(0,Ft.jsxs)(Ft.Fragment,{children:[!t&&(0,Ft.jsx)(gfe,{to:e,canRestore:()=>!yv()}),n&&(0,Ft.jsx)(nJ,{})]})}function vfe(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function Sfe({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);GZ(),XZ(t,n,i),eJ(t,n);let a=ufe(),d=(0,br.useRef)(),c=(0,Ll.useRefEffect)(N=>{N.inert=!0;function I(){r!==null&&a({to:s})}return N.parentElement?.addEventListener("click",I),()=>{N.parentElement?.removeEventListener("click",I),N.inert=!1}},[a,s,r]),{page:p,site:f,pageStyles:m,images:g,body:h,setBody:w,deck:b,styleRef:x,focusRef:y,revisionsRef:k}=MY(t,n,o),v=dY(h,t,n,o),{report:R}=Hn();(0,br.useEffect)(()=>R({postType:t,postId:n,body:f?h:null,layout:!!f?.layout,locked:v.mode==="content",deck:!!p&&b}),[R,t,n,h,f,p,v.mode,b]);let S=(0,Ll.useMergeRefs)([x,y,o?c:null,d,w]),C=(0,br.useRef)(null),P=ffe({to:s}),M=(0,Ll.usePrevious)(o)??o;(0,br.useEffect)(()=>{o!==M&&(o?C.current?.focus():d.current?.focus())},[o,M]);let A=jZ({postType:t,postId:n},o,i),_=(0,Fg.useSelect)(N=>N(Sa.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:O}=(0,Fg.useDispatch)(Sa.store);(0,br.useLayoutEffect)(()=>{_&&O("post-only")},[_,O]);let T=(0,br.useMemo)(()=>({...e,...A,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:v.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:v.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:v.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||v.mode==="interact"}),[e,o,A,v.mode]);return!t||!n?null:(0,Ft.jsxs)("div",{ref:k,className:"spacepress-admin-site-editor","data-fixed-page":v.fixed||void 0,"data-editor-mode":v.mode,children:[(0,Ft.jsxs)(hfe,{postType:t,postId:n,settings:T,styles:e.styles,forceDisableBlockTools:o,contentRef:S,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,Ft.jsx)(xfe,{children:(0,Ft.jsx)(AY,{canvas:v,page:p,site:f,pageStyles:m,body:h,deck:b,children:(0,Ft.jsx)(wfe,{to:vfe(t,n,s)})})}),f&&g.map((N,I)=>(0,Ft.jsx)(Qq,{postId:n,postType:t,slot:N,interact:v.mode==="interact"},n+":"+I)),(0,Ft.jsx)(yfe,{}),!o&&(0,Ft.jsx)(VZ,{})]}),v.fixed&&(0,Ft.jsx)(aq,{}),v.mode==="interact"&&(0,Ft.jsx)(uY,{body:h,exit:v.exit}),(0,Ft.jsx)(bfe,{isActive:!o}),o&&r!==null&&(0,Ft.jsx)("a",{...P,className:ee("spacepress-admin-site-editor__hyperlink",P.className),"aria-label":(0,cu.__)("Edit","spacepress-admin"),ref:C})]})}var br,oJ,Fg,Sa,cu,Ll,Ft,hfe,bfe,xfe,yfe,_fe,rJ,iJ=u(()=>{"use strict";Me();Gt();Ge();mv();br=l(B(),1),oJ=l(yt(),1),Fg=l(Pe(),1),Sa=l($r(),1),cu=l(Ie(),1),Ll=l(or(),1);kv();JG();eq();Cv();$q();eY();OY();DT();is();NZ();cs();HZ();FZ();zZ();qZ();ZZ();tJ();Ft=l(E(),1),{Editor:hfe,FullscreenMode:bfe,BackButton:xfe,PreferencesModal:yfe}=mfe(Sa.privateApis);_fe=(0,br.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,Ft.jsx)(Sfe,{...r,entityEditorPath:n})}return{default:t(e(o))}}),rJ=IZ(_fe)});function jg({children:e}){return(0,sJ.jsx)(xo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var sJ,DP=u(()=>{"use strict";ul();sJ=l(E(),1)});import{unlock as kfe}from"@spacepress-admin/admin-toolkit";function Cfe({settings:e,template:t,postType:n,postId:o}){let r=(0,e0.useRef)(null);return(0,_a.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,_a.jsx)(ks.BlockContextProvider,{value:{postId:o,postType:n},children:(0,_a.jsx)(Rfe,{value:t,settings:e,children:(0,_a.jsx)(ks.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,_a.jsxs)(aJ.Disabled,{children:[(0,_a.jsx)(ks.__unstableEditorStyles,{styles:e.styles}),(0,_a.jsx)(ks.BlockList,{renderAppender:!1})]})})})})})}var e0,aJ,ks,_a,Rfe,Efe,lJ,cJ=u(()=>{"use strict";e0=l(B(),1),aJ=l(rt(),1),ks=l(en(),1);kv();_a=l(E(),1),{ExperimentalBlockEditorProvider:Rfe}=kfe(ks.privateApis);Efe=(0,e0.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(Cfe))}}),lJ=Efe});function VP({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,pJ.jsx)("iframe",{src:t.toString(),title:(0,dJ.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var dJ,pJ,uJ=u(()=>{"use strict";dJ=l(Ie(),1),pJ=l(E(),1)});var mJ=bt((ynt,fJ)=>{"use strict";fJ.exports=window.wp.blockSerializationDefaultParser});function Tfe(e){let t=(0,ka.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,ka.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,ka.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,ka.createBlock)("core/html",{content:e})]}function gJ(e,t,n){if(!$g(e))return;let o=(0,t0.select)(BP.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,ka.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?Tfe(s.originalContent):[s]);(0,t0.dispatch)(BP.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var ka,BP,t0,hJ=u(()=>{"use strict";ka=l(bi(),1),BP=l(yt(),1),t0=l(Pe(),1);d0()});import{unlock as Pfe}from"@spacepress-admin/admin-toolkit";function*xJ(e){for(let t of e)yield t,t.innerBlocks&&(yield*xJ(t.innerBlocks))}function HP(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function bJ(e){return e?yJ((0,FP.parse)(e)):void 0}async function yJ(e){let t=[];for(let n of xJ(e))if(n.blockName==="core/navigation"){t.push((0,Uo.resolveSelect)(Wo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Uo.resolveSelect)(Wo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Uo.resolveSelect)(Wo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,Uo.resolveSelect)(Wo.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>bJ(HP(r)))):t.push(Pfe((0,Uo.resolveSelect)(Wo.store)).getNavigationFallbackId().then(r=>(0,Uo.resolveSelect)(Wo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>bJ(HP(i)))))}else n.blockName==="core/page-list"&&t.push((0,Uo.resolveSelect)(Wo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function Ife(e){if(e)return Promise.allSettled([(0,Uo.resolveSelect)(Wo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Uo.resolveSelect)(Wo.store).getEntityRecord("root","globalStyles",e)])}async function zg(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new du("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,Uo.resolveSelect)(Wo.store).getEntityRecord("postType",t,n).then(o=>{let r=HP(o),i=r?(0,FP.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&gJ(t,n,r),yJ(i)}),(0,Uo.resolveSelect)(Wo.store).canUser("update",{kind:"root",name:"site"}),(0,Uo.resolveSelect)(Wo.store).__experimentalGetCurrentGlobalStylesId().then(Ife),(0,Uo.resolveSelect)(Wo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Uo,Wo,FP,du,jP=u(()=>{"use strict";Uo=l(Pe(),1),Wo=l(yt(),1),FP=l(mJ(),1);hJ();du=class extends Error{}});var SJ={};zt(SJ,{default:()=>vJ});import{privateApis as Nfe}from"@wordpress/route";import{unlock as Mfe}from"@spacepress-admin/admin-toolkit";function Ofe(e){return"url"in e?(0,Jc.jsx)(VP,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,Jc.jsx)(lJ,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,Jc.jsx)(rJ,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function vJ({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=Afe({from:e})??{},[o,r]=(0,Ug.useState)(),[i,s]=(0,Ug.useState)({isLoaded:!1,template:[]});if((0,Ug.useEffect)(()=>{let c=!1;return t&&Lfe(t,n).then(p=>{c||s({isLoaded:!0,template:p.template})}).catch(p=>{if(p instanceof du){c||r(p);return}c||s({isLoaded:!0,template:void 0})}),()=>{c=!0}},[t,n]),o)throw o;if(!t)return null;let{component:a=Ofe,...d}=t;return i.isLoaded?(0,Jc.jsx)(a,{...d,template:i.template??[]}):(0,Jc.jsx)(jg,{children:(0,Jc.jsx)(wJ.ProgressBar,{})})}var Ug,wJ,Jc,Afe,Lfe,_J=u(()=>{"use strict";Ug=l(Ne(),1),wJ=l(rt(),1);iJ();DP();cJ();uJ();jP();Jc=l(E(),1),{useLoaderData:Afe}=Mfe(Nfe);Lfe=async(e,t)=>{try{await(t??zg(e))}catch(o){if(!t||!(o instanceof du))throw o;await zg(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var zJ=l(nI(),1),UJ=l(ao(),1);var aI=l(yt(),1),lI=l(Pe(),1),cI=l(c0(),1);d0();var dI=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,lI.select)(aI.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let a=i.getEntitiesConfig("postType").some(({baseURL:d,name:c})=>d===r[1]&&$g(c));return t(a?{...e,path:(0,cI.addQueryArgs)(n,{_embed:"author"})}:e)};var i0=l(B(),1),yr=l(Pe(),1),hot=l(ed(),1);Sr();import{privateApis as dme}from"@wordpress/route";import{unlock as pme}from"@spacepress-admin/admin-toolkit";var KP=l(B(),1),AJ=l(ed(),1);Me();var OJ=l(Ie(),1),GP=l(Pe(),1),qP=l(yt(),1);import{privateApis as Kfe}from"@wordpress/route";import{Page as Xfe,useColorPreference as Zfe,unlock as Jfe}from"@spacepress-admin/admin-toolkit";Me();var nn=l(B(),1);Gt();var n0=l(ed(),1);Ge();var Rs=l(rt(),1),RJ=l(yt(),1),pu=l(Ie(),1),o0=l(or(),1),CJ=l(Fw(),1),Ri=l(Pe(),1),r0=l(bo(),1),EJ=l(qE(),1);import{NavigableRegion as Dfe,useColorPreference as Vfe,Page as Bfe,unlock as Hfe,EntityValidityProvider as Ffe,formatDocumentTitle as kJ,useRouterState as UP,useSiteName as jfe}from"@spacepress-admin/admin-toolkit";import{speak as zfe}from"@wordpress/a11y";import{privateApis as Ufe}from"@wordpress/route";var Mc=l(B(),1);ul();var yl=l(Ie(),1),F2=l(Pe(),1);Ge();Qn();Me();Gt();var g$=l(rt(),1);Ge();var i$=l(B(),1),s$=l(rt(),1),a$=l(E(),1);import{privateApis as Zle}from"@wordpress/route";import{unlock as Jle}from"@spacepress-admin/admin-toolkit";var{createLink:Qle}=Jle(Zle);function ece(e,t){return(0,a$.jsx)(s$.__experimentalItem,{as:"a",ref:t,...e})}var tce=(0,i$.forwardRef)(ece),nce=Qle(tce),Qw=nce;var u$=l(B(),1);Gt();ul();var tv=l(rt(),1),f$=l(Ie(),1);Ge();Gt();var l$=l(E(),1);function b2({badge:e}){return e==null||e===""?null:(0,l$.jsx)(J5,{children:String(e)})}var m$=l(ae(),1);Ge();var ev={home:Ki,dashboard:Ki,page:nl,pages:nl,post:lp,verse:lp,book:tp,docs:tp,postContent:tp,postList:nw,list:nw,listView:Vy,table:pm,database:pm,grid:Zd,image:$s,media:$s,brush:el,calendar:NR,design:el,settings:ir,cog:ir,gear:ir,clock:mw,location:Hy,star:rp,person:Qy,mail:Sy,people:ol,pin:BC,users:ol,plugins:ep,postAuthor:Qy,comment:zs,comments:zs,commentContent:zs,envelope:Sy,store:gc,commerce:gc,cart:gc,products:gc,globe:Ws,globals:Ws,shield:op,starEmpty:rp,identity:op,lock:TC,mapMarker:Hy,key:wC,tool:rl,tools:rl,chartBar:tl,analytics:tl,layout:SC,box:ER,archive:Rf,bell:Tf,tag:a5,time:mw,category:oy,code:by,file:Ry,wordpress:xm,styles:ip,navigation:Wy,payment:Jd,paragraph:Gy,"admin-home":Ki,"admin-page":nl,"admin-post":lp,"admin-media":$s,"admin-comments":zs,"admin-appearance":el,"admin-plugins":ep,"admin-users":ol,"admin-tools":rl,"admin-settings":ir,"admin-generic":ir,"admin-site":Ws,"admin-site-alt3":Ws,"admin-network":Ws,"admin-customizer":ip,"admin-links":Wy,"book-alt":tp,"chart-bar":tl,"chart-area":tl,"chart-line":tl,"chart-pie":tl,"editor-code":by,"editor-table":pm,"grid-view":Zd,"list-view":Vy,"media-document":Ry,"media-archive":Rf,"shield-alt":op,"wordpress-alt":xm,groups:ol,networking:Ws,"products-alt":gc,money:Jd,"money-alt":Jd,art:el,category_icon:oy};function c$(e){let t=e.trim();if(t){if(Object.hasOwn(ev,t))return ev[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(ev,n))return ev[n]}}}var oce={dashboard:Ki,settings:ir,"settings-general":ir,"settings-users":ol,"settings-reading":Gy,"settings-discussion":zs,"settings-plugins":ep,"settings-tools":rl,"settings-deployments":Rf,"settings-experiments":rl,page:nl,post:lp,plugins:ep,attachment:$s,media:$s,comment:zs,comments:zs,globals:Ws,tools:rl,users:ol,"users-identity":op,classic:xm,finance:Jd};function d$(e){for(let[t,n]of Object.entries(oce))e(t,{icon:n})}var ns=l(E(),1);function p$(e){return(0,u$.isValidElement)(e)&&(e.type===m$.SVG||e.type==="svg")}function x2(e){if(p$(e))return(0,ns.jsx)(ut,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,ns.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=c$(e);if(p$(t))return(0,ns.jsx)(ut,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,ns.jsx)(tv.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function nv(){return(0,ns.jsx)(ut,{icon:(0,f$.isRTL)()?FR:UR})}function fl({icon:e,badge:t,trailing:n,children:o}){return(0,ns.jsxs)(xo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[x2(e),(0,ns.jsx)(tv.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,ns.jsx)(b2,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var vp=l(E(),1);function jm({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),a=(0,vp.jsx)(fl,{icon:t,badge:o,children:n});return s?(0,vp.jsxs)(g$.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:ee("spacepress-admin-sidebar-navigation-item",e),children:[a,i&&(0,vp.jsx)(ut,{icon:SR,size:20})]}):(0,vp.jsx)(Qw,{to:r,className:ee("spacepress-admin-sidebar-navigation-item",e),children:a})}Me();var h$=l(rt(),1);var ov=l(E(),1);function y2({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=a=>{a.preventDefault(),i({id:t,direction:"forward"})};return(0,ov.jsx)(h$.__experimentalItem,{className:ee("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,ov.jsx)(fl,{icon:n,badge:r,trailing:(0,ov.jsx)(nv,{}),children:o})})}Me();var b$=l(B(),1);Gt();var Sp=l(rt(),1);Ge();var x$=l(or(),1),y$=l(Pe(),1);Qn();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var Qs=l(E(),1),rce=.2;function w2({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let a=(0,y$.useSelect)(p=>p(Oe).getMenuItems(),[]),d=(0,b$.useMemo)(()=>a.filter(p=>p.parent===t),[a,t]),c=(0,x$.useReducedMotion)();return(0,Qs.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,Qs.jsx)(Sp.__experimentalItem,{className:ee("spacepress-admin-sidebar-navigation-item",e),onClick:p=>{p.preventDefault(),p.stopPropagation(),s()},onMouseDown:p=>p.preventDefault(),children:(0,Qs.jsx)(fl,{icon:n,badge:r,trailing:(0,Qs.jsx)(ut,{icon:VR,className:ee("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,Qs.jsx)(Sp.__unstableAnimatePresence,{initial:!1,children:i&&(0,Qs.jsx)(Sp.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:c?0:rce,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((p,f)=>(0,Qs.jsx)(jm,{to:p.to,badge:p.badge,icon:p.icon,children:p.label},f))})})]})}var rv=l(E(),1);function v2({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,rv.jsx)(Qw,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,rv.jsx)(fl,{icon:n,badge:r,trailing:(0,rv.jsx)(nv,{}),children:o})})}Gt();ul();var _p=l(rt(),1),iv=l(Ie(),1);Ge();var v$=l(or(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var ml=l(E(),1);import{useNavigate as ice}from"@wordpress/route";var sce=.3,w$=e=>({x:e==="forward"?100:-100,opacity:0}),ace={initial:w$,animate:{x:0,opacity:1},exit:w$};function S2({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:a}){let d=(0,iv.isRTL)()?Mf:uc,c=(0,v$.useReducedMotion)(),p=ice(),f=async m=>{m.preventDefault(),await p({to:r?.to??""}),a({id:i,direction:"backward"})};return(0,ml.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,ml.jsx)(_p.__unstableAnimatePresence,{initial:!1,children:(0,ml.jsxs)(_p.__unstableMotion.div,{custom:o,variants:ace,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:c?0:sce,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,ml.jsxs)(xo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,ml.jsx)(at,{icon:d,onClick:f,label:(0,iv.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,ml.jsx)(_p.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},s)})})}Gt();ul();var S$=l(rt(),1);Ge();var zm=l(Ie(),1),_$=l(Ne(),1),k$=l(Pe(),1),R$=l(yt(),1);Qn();import{Link as lce}from"@wordpress/route";import{unlock as cce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var Cn=l(E(),1),{Menu:Pc}=cce(S$.privateApis);function dce(){let{currentUser:e,logoutUrl:t}=(0,k$.useSelect)(i=>{let{getCurrentUser:s}=i(R$.store),{getDashboardContext:a}=i(Oe);return{currentUser:s(),logoutUrl:a().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,_$.useState)();return(0,Cn.jsx)(Tc.Provider,{delay:0,children:(0,Cn.jsxs)(Tc.Root,{children:[(0,Cn.jsxs)(Pc,{onOpenChange:()=>{},children:[(0,Cn.jsx)(Pc.TriggerButton,{render:(0,Cn.jsx)(Tc.Trigger,{"aria-label":(0,zm.__)("Account","spacepress-admin"),render:(0,Cn.jsx)(Jn,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,Cn.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,Cn.jsx)(ut,{size:22,icon:ZR})})}),(0,Cn.jsxs)(Pc.Popover,{children:[(0,Cn.jsx)(Pc.Item,{render:(0,Cn.jsx)(lce,{to:"/profile"}),children:(0,Cn.jsx)(Pc.ItemLabel,{children:(0,zm.__)("Profile","spacepress-admin")})}),(0,Cn.jsx)(Pc.Item,{render:(0,Cn.jsx)("a",{href:t}),children:(0,Cn.jsx)(Pc.ItemLabel,{children:(0,zm.__)("Log out","spacepress-admin")})})]})]}),(0,Cn.jsx)(Tc.Popup,{children:(0,zm.__)("Account","spacepress-admin")})]})})}var C$=dce;Me();Gt();var lv=l(Pe(),1),bl=l(Ie(),1),Z$=l(yt(),1),J$=l(sv(),1);Ge();var Ep=l(P$(),1),Q$=l(Fw(),1),L2=l(c0(),1);Wm();import{SiteIconLink as _ce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var os=l(E(),1),kce={displayShortcut:Ep.displayShortcut.primary("k"),ariaKeyShortcut:Ep.rawShortcut.primary("k"),label:Ep.shortcutAriaLabel.primary("k")};function Rce(){let{homeUrl:e,siteTitle:t}=(0,lv.useSelect)(a=>{let{getEntityRecord:d}=a(Z$.store),c=d("root","__unstableBase");return{homeUrl:c?.home,siteTitle:!c?.name&&c?.url?(0,L2.filterURLForDisplay)(c?.url):c?.name}},[]),{open:n}=(0,lv.useDispatch)(Q$.store),o=(0,bl.__)("Open command palette","spacepress-admin"),r=hl(),i,s;return r?r==="/"?(i={href:A2(e,r),"aria-label":(0,bl.__)("Back to site","spacepress-admin")},s=(0,bl.__)("\u2190 Back to site","spacepress-admin")):(i={href:A2(e,r),"aria-label":(0,bl.sprintf)((0,bl.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,L2.filterURLForDisplay)(e):"/"),(0,os.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,os.jsx)(_ce,{to:"/","aria-label":(0,bl.__)("Go to the Dashboard","spacepress-admin")}),(0,os.jsx)(vm,{...i,className:ee("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,os.jsxs)("span",{children:[(0,os.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,J$.decodeEntities)(t)}),(0,os.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,os.jsx)(Br,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,os.jsx)(at,{variant:"minimal",tone:"neutral",icon:mc,onClick:()=>n(),size:"compact",label:o,shortcut:kce})})]})}var eG=Rce;var $m=l(B(),1),oG=l(Pe(),1);Qn();import{useMatches as Ece}from"@spacepress-admin/admin-toolkit";var tG=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},Cce=(e,t,n)=>{if(!n||n===e)return!1;let o=tG(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},cv=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=tG(e),r=null,i=0;for(let s of t)s.to&&Cce(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Tp=(e,t)=>e?t.find(n=>n.id===e):void 0,D2=(e,t)=>{let n=Tp(Tp(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:D2(n.id,t)},nG=(e,t)=>{let n=Tp(Tp(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},V2=(e,t)=>{let n=Tp(e,t);if(n)return n.parent_type==="submenu"?n.id:V2(Tp(n.parent,t)?.id,t)};var Tce=(e,t)=>{if(e)return e.parent_type==="drilldown"?D2(e.id,t):V2(e.id,t)},B2=(e,t)=>{let n=cv(e,t);return[Tce(n,t),nG(n?.id,t)]};function rG(){let e=Ece(),t=(0,oG.useSelect)(a=>a(Oe).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,$m.useState)(()=>B2(n,t)[0]),[i,s]=(0,$m.useState)(()=>B2(n,t)[1]);return(0,$m.useEffect)(()=>{let[a,d]=B2(n,t);r(a),s(d)},[n,t]),[o,r,i,s]}Gt();var sG=l(rt(),1);Ge();var xl=l(Ie(),1);import{Link as Pce}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var ui=l(E(),1),Ice={info:xC,warning:AR,star:r5,bell:Tf},iG={primary:"solid",secondary:"outline",link:"minimal"},Nce={info:(0,xl.__)("Information","spacepress-admin"),warning:(0,xl.__)("Warning","spacepress-admin"),urgent:(0,xl.__)("Urgent","spacepress-admin"),error:(0,xl.__)("Error","spacepress-admin")},Mce={info:"info",warning:"warning",urgent:"error",error:"error"};function aG({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?Ice[e.icon]:void 0,n=e.action?.style&&iG[e.action.style]?iG[e.action.style]:"outline";return(0,ui.jsx)(sG.Notice,{status:Mce[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,ui.jsxs)(Br,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,ui.jsx)(ut,{icon:t,size:24,"aria-label":(0,xl.sprintf)((0,xl.__)("%s notification","spacepress-admin"),Nce[e.severity]||e.severity)}),(0,ui.jsxs)(Br,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,ui.jsxs)(Br,{direction:"column",children:[(0,ui.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,ui.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,ui.jsx)(Jn,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,ui.jsx)(Pce,{to:e.action.url}),children:e.action.text})]})]})})}var lG=l(B(),1);ul();var dv=l(Ie(),1),pv=l(rt(),1),Nc=l(E(),1);import{Page as Ace}from"@spacepress-admin/admin-toolkit";var na=class extends lG.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,Nc.jsx)(Ace,{title:(0,dv.__)("Something went wrong","spacepress-admin"),children:(0,Nc.jsxs)(xo,{direction:"column",gap:4,align:"flex-start",children:[(0,Nc.jsx)("div",{style:{width:"100%"},children:(0,Nc.jsx)(pv.Notice,{status:"error",isDismissible:!1,children:(0,dv.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Nc.jsx)(pv.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,dv.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var uv=l(B(),1);Gt();var cG=l(Pe(),1),fv=l(Ie(),1),dG=l(rt(),1);Qn();var dn=l(E(),1);import{Link as Oce,useNavigate as Lce}from"@wordpress/route";import{unlock as Dce}from"@spacepress-admin/admin-toolkit";var{Menu:zr}=Dce(dG.privateApis);function pG(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function uG(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!pG(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function Vce(e){if(!(e.callback||!e.to))return pG(e)?(0,dn.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,dn.jsx)(Oce,{to:e.to})}function Bce(e,t){return(0,dn.jsx)(zr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:uG(e,t),children:e.label?(0,dn.jsx)(zr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function Hce(e,t){return(0,dn.jsxs)(uv.default.Fragment,{children:[(0,dn.jsx)(zr.Separator,{}),(0,dn.jsxs)(zr.Group,{children:[e.label&&(0,dn.jsx)(zr.GroupLabel,{children:e.label}),H2(e.children,t)]})]},`group-${e.id}`)}function Fce(e,t){return(0,dn.jsxs)(zr,{children:[(0,dn.jsx)(zr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,dn.jsx)(zr.ItemLabel,{children:e.label})}),(0,dn.jsx)(zr.Popover,{children:H2(e.children,t)})]},`submenu-${e.id}`)}function H2(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?Hce({...n,children:o},t):Fce({...n,children:o},t):Bce(n,t)})}function jce({icon:e,item:t}){let[n,o]=(0,uv.useState)(!1),r=uG(t),i=s=>{let a=r(s);if(a instanceof Promise)return o(!0),a.finally(()=>{o(!1)})};return(0,dn.jsx)(at,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,fv.sprintf)((0,fv.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:Vce(t)})}function zce({parent:e,icon:t,label:n}){let o=(0,cG.useSelect)(s=>s(Oe).getMetaMenuItems(e),[e]),r=o.length,i=Lce();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,dn.jsx)(jce,{icon:t,item:o[0]}):(0,dn.jsxs)(zr,{children:[(0,dn.jsx)(zr.TriggerButton,{render:(0,dn.jsx)(at,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,dn.jsx)(zr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:H2(o,i)})]})}var fG=zce;var Qt=l(E(),1),mG=["home","content","commerce","data","site","extensions"],gG={content:(0,yl.__)("Content","spacepress-admin"),commerce:(0,yl.__)("Commerce","spacepress-admin"),data:(0,yl.__)("Data","spacepress-admin"),site:(0,yl.__)("Manage","spacepress-admin"),extensions:(0,yl.__)("Extensions","spacepress-admin"),system:(0,yl.__)("System","spacepress-admin")};function Uce(e,t){return t||(e in gG?gG[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function Wce(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let a=(i.section?.trim()||"home").toLowerCase();if(!n.has(a)){let d=a==="home"?null:Uce(a,i.sectionLabel);n.set(a,{key:a,label:d,items:[]}),!mG.includes(a)&&a!=="system"&&o.push(a)}n.get(a).items.push(i)}return[...mG,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function $ce(){let e=(0,F2.useSelect)(b=>b(Oe).getCurrentNudge(),[]),[t,n]=(0,Mc.useState)(),[o,r,i,s]=rG(),a=(0,F2.useSelect)(b=>b(Oe).getMenuItems(),[]),d=(0,Mc.useMemo)(()=>a.find(b=>b.id===o),[a,o]),c=d?`${d.parent_type}-${d.id}`:"root",p=({id:b,direction:x})=>{n(x),r(b)},f=b=>{s(i===b?void 0:b)},m=(0,Mc.useMemo)(()=>a.filter(b=>b.parent===o),[a,o]),g=(0,Mc.useMemo)(()=>d?.parent!==void 0?a.find(({id:b})=>b===d.parent):a[0],[d,a]),h=b=>b.parent_type==="dropdown"?(0,Qt.jsx)(w2,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>f(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,Qt.jsx)(y2,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:p,children:b.label},b.id):b.parent_type==="submenu"?(0,Qt.jsx)(v2,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:p,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,Qt.jsx)(jm,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),w=(0,Mc.useMemo)(()=>d?null:Wce(m),[d,m]);return(0,Qt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,Qt.jsx)(eG,{}),(0,Qt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,Qt.jsx)(S2,{isRoot:!d,title:d?d.label:"",backMenuItem:g,backLevelId:d?.parent&&g?.id,animationDirection:t,navigationKey:c,onNavigate:p,content:w?(0,Qt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:w.map(b=>(0,Qt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,Qt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,Qt.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,Qt.jsx)("div",{role:"list",children:m.map(h)})})}),e&&(0,Qt.jsx)(na,{children:(0,Qt.jsx)(aG,{nudge:e})}),(0,Qt.jsx)(xo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,Qt.jsxs)(xo,{direction:"row",align:"center",justify:"space-between",children:[(0,Qt.jsx)(C$,{}),(0,Qt.jsx)(xo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,Qt.jsx)(fG,{parent:"wp-logo",icon:$f,label:(0,yl.__)("Help","spacepress-admin")})})]})})]})}var j2=$ce;var Oc=l(Fw(),1),Lc=l(Ne(),1),Ip=l(Ie(),1);mv();var gv=l(Pe(),1);import{useNavigate as qce}from"@wordpress/route";Qn();function Yce(){let e=qce(),t=(0,gv.useSelect)(o=>o(Oe).getMenuItems(),[]);return{commands:(0,Lc.useMemo)(()=>{let o=new Map,r=new Map;for(let a of t)o.has(a.id)||o.set(a.id,a),a.parent&&!a.parent_type&&!r.has(a.parent)&&r.set(a.parent,a);let i=a=>{let d=a.parent?o.get(a.parent):void 0;return d?i(d).concat([a.label]):[a.label]},s=" "+(0,Ip._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(a=>!a.parent_type||r.has(a.id)).map(a=>({name:`spacepress-admin/navigate-${a.id}`,label:(0,Ip.sprintf)((0,Ip.__)("Go to %s","spacepress-admin"),i(a).join(s)),icon:x2(a.icon)??void 0,callback:({close:d})=>{let c=a.parent_type?r.get(a.id):void 0,p=c?c.to:a.to;/^https?:\/\//i.test(p)||p.startsWith("//")?window.location.assign(p):e({to:p}),d()}}))},[t,e])}}function xG(){return(0,Oc.useCommandLoader)({name:"spacepress-admin/navigate",hook:Yce}),null}function yG(){let e=(0,gv.useRegistry)(),t=Pp(),n=(0,Lc.useRef)(!1);(0,Lc.useLayoutEffect)(()=>bG(()=>{n.current=!0,e.dispatch(Oc.store).open()}),[e]),(0,Lc.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Oc.store).isOpen()?n.current||(e.dispatch(Oc.store).close(),Ac("palette")):n.current=!1},Oc.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var hv=l(Pe(),1),wG="core",W2=!1;async function $2(){if(!W2){W2=!0;try{await(0,hv.resolveSelect)(wG).getPostTypes({per_page:-1})}catch{W2=!1}}}function Kce(){try{let t=(0,hv.select)(wG)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var Xce=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function Zce(e,t){let n=t.filter(o=>o.slug!=="product");return Xce.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function Jce(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function Qce(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=Jce(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function G2(e,t){try{let n=Kce(),o=e.flatMap(i=>Zce(i.path,n));return{menuItems:Qce(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Qn();var q2=l(Ne(),1);ta();var vG=l(Pe(),1),SG=l(yt(),1);import{useEntityValidity as ede}from"@spacepress-admin/admin-toolkit";function bv(){let{isEntityValid:e,documentChanges:t}=ede(),n=(0,vG.useSelect)(i=>i(SG.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function Y2(){let{isDirty:e}=bv();return(0,q2.useEffect)(()=>{j$(e)},[e]),(0,q2.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Np=l(B(),1);import{unlock as tde}from"@spacepress-admin/admin-toolkit";import{privateApis as nde}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var K2=l(E(),1),{useRouterState:ode}=tde(nde),rde=150;function X2(){let{isLoading:e,isTransitioning:t}=ode({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,Np.useState)(0),[r,i]=(0,Np.useState)(!1);return(0,Np.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},rde);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Np.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(a=>a>=90?a+.5:a>=70?a+1:a+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,K2.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,K2.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}ta();Gt();ul();var nT=l(yt(),1),Dc=l(Pe(),1),AG=l(Ta(),1),Ur=l(Ie(),1);Ge();var OG=l(bo(),1),ss=l(B(),1);import{errorMessage as lde,getNoticeFromSettledResults as cde,saveDirtyEntitiesSettled as dde,useBlocker as pde,useRouter as ude}from"@spacepress-admin/admin-toolkit";is();var Wr=l(E(),1),fde={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function oT(){let e=ude(),t=(0,Dc.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=bv(),{clearEntityRecordEdits:s}=(0,Dc.useDispatch)(nT.store),{createErrorNotice:a}=(0,Dc.useDispatch)(OG.store),d=(0,Dc.useSelect)(P=>i.some(M=>P(nT.store).isSavingEntityRecord(M.kind,M.name,M.key)),[i]),[c,p]=(0,ss.useState)(!1),f=(0,ss.useRef)(!1),m=(0,ss.useRef)(!1),g=(0,ss.useRef)(i),h=(0,ss.useRef)(o);h.current=o;let w=(0,ss.useRef)(!1);w.current=n&&!r?.dirty;let b=c||d||!!r?.saving,x=pde({shouldBlockFn:({current:P,next:M})=>h.current&&P.pathname!==M.pathname&&!(w.current&&EG(P.pathname,M.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,ss.useEffect)(()=>e.subscribe("onResolved",({toLocation:P})=>{if(CG(P.pathname)||PG(),!!m.current){for(let M of g.current)M.key!==void 0&&s(M.kind,M.name,M.key);m.current=!1,g.current=[]}}),[s,e]);let y=n?(0,Ur.__)("Save changes before leaving?","spacepress-admin"):(0,Ur.__)("Fix errors before leaving?","spacepress-admin"),k=n?(0,Ur.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,Ur.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),v=(0,Ur.__)("Discard changes","spacepress-admin"),R=n?tT()?(0,Ur.__)("Save Version","spacepress-admin"):(0,Ur.__)("Save changes","spacepress-admin"):(0,Ur.__)("Continue editing","spacepress-admin"),S=P=>void a(P,{...fde,icon:(0,Wr.jsx)(ut,{icon:sC})}),C=()=>{m.current=!1,g.current=[],x.reset?.()};return x.status==="blocked"?(0,Wr.jsx)(Xs.Root,{open:!0,title:y,onOpenChange:P=>{P||C()},children:(0,Wr.jsxs)(Xs.Popup,{children:[(0,Wr.jsxs)(Xs.Header,{children:[(0,Wr.jsx)(Xs.Heading,{}),(0,Wr.jsx)(Xs.CloseIcon,{})]}),(0,Wr.jsx)("p",{children:k}),(0,Wr.jsxs)(Xs.Footer,{children:[(0,Wr.jsx)(Jn,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{m.current=!0,g.current=[...i],(0,AG.doAction)("spAdmin.unsavedChangesDiscarded"),x.proceed()},children:v}),(0,Wr.jsx)(Jn,{loading:n&&b,disabled:b,loadingAnnouncement:(0,Ur.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){C();return}if(!f.current){f.current=!0,p(!0),m.current=!1,g.current=[];try{let P=tT();if(P){await P()&&x.proceed();return}let M=await dde({registry:t,dirtyEntityRecords:i});if(r?.dirty&&M.push(...await Promise.allSettled([r.save()])),M.every(_=>_.status==="fulfilled")){x.proceed();return}let A=cde({results:M,messages:{error:(0,Ur.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});A.kind==="error"&&S(A.message)}catch(P){S(lde(P,(0,Ur.__)("Unable to save changes.","spacepress-admin")))}finally{f.current=!1,p(!1)}}},children:R})]})]})}):null}var Je=l(E(),1),Wfe=(0,nn.lazy)(()=>import("@spacepress-admin/ai-agent")),$fe=(0,nn.lazy)(()=>Promise.resolve().then(()=>(_J(),SJ))),{Outlet:zP,useLoaderData:TJ}=Hfe(Ufe),Gfe=.2,uu=(0,nn.createContext)("");function qfe(e){let t=(0,nn.useRef)(!1),n=UP({select:m=>m.location.pathname}),o=TJ({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=jfe(),a=typeof r=="string"?r:void 0,{labels:d,menuItems:c}=(0,Ri.useSelect)(m=>({labels:!a&&i?m(RJ.store).getPostType(i)?.labels:void 0,menuItems:m(Oe).getMenuItems()}),[a,i]),{fullTitle:p,leafTitle:f}=(0,nn.useMemo)(()=>{let m=a;!m&&i&&(m=n.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=cv(n,c);if(m){let w=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:kJ(m,w,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.parent?c.find(w=>w.id===g.parent)?.label:void 0;return{fullTitle:kJ(g.label,h,s),leafTitle:g.label}},[n,a,i,d,c,s]);(0,nn.useLayoutEffect)(()=>{p&&(document.title=p)},[p]),(0,nn.useEffect)(()=>{f&&F$(f)},[f]),(0,nn.useEffect)(()=>{if(!t.current){t.current=!0;return}f&&zfe(f,"assertive")},[f])}function Yfe(){let e=(0,Ri.useSelect)(b=>b(Oe).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Vfe(),n=(0,o0.useViewportMatch)("medium","<"),[o,r]=(0,nn.useState)(!1),i=(0,Rs.__unstableUseNavigateRegions)(),s=(0,o0.useReducedMotion)(),a=UP({select:b=>String(b.matches.at(-1)?.routeId??"")}),d=UP({select:b=>b.location.pathname});qfe(a),xG(),yG();let{createErrorNotice:c}=(0,Ri.useDispatch)(r0.store);function p(b){c((0,pu.sprintf)((0,pu.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:f}=TJ({from:a})??{};(0,nn.useEffect)(()=>{r(!1)},[d,n]);let m=pi(),g=f?.isPreview&&n&&!m;(0,nn.useEffect)(()=>{H$(d)},[d]),(0,nn.useEffect)(()=>{if(!e)return;let b=!0,x;return $2(),import("@spacepress-admin/ai-agent").then(({store:y})=>{b&&(x=y,(0,Ri.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>G2((0,Ri.select)(Oe).getRoutes(),(0,Ri.select)(Oe).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,x&&(0,Ri.dispatch)(x).removeContextEntry("sitemap")}},[e]);let h=(0,Je.jsx)(at,{variant:"minimal",tone:"neutral",icon:IC,onClick:()=>r(!0),label:(0,pu.__)("Open sidebar","spacepress-admin"),size:"compact"}),w={type:"tween",duration:s?0:Gfe,ease:"easeOut"};return(0,Je.jsx)(Rs.SlotFillProvider,{children:(0,Je.jsxs)(Ffe,{children:[(0,Je.jsxs)(n0.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Je.jsx)(X2,{}),(0,Je.jsxs)(n0.ThemeProvider,{color:t.sidebar,children:[n&&!m&&(0,Je.jsx)(Bfe.SidebarToggleFill,{children:h}),(0,Je.jsx)(Y2,{}),(0,Je.jsx)(oT,{}),(0,Je.jsx)(CJ.CommandMenu,{}),(0,Je.jsx)(r0.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Je.jsx)("div",{...i,ref:i.ref,className:ee("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":f&&!f.isPreview,"is-canvas-compact":f?.size==="compact"}),children:(0,Je.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Je.jsx)(Rs.__unstableAnimatePresence,{children:n&&o&&(0,Je.jsx)(Rs.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:w,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,Je.jsx)(Rs.__unstableAnimatePresence,{children:n&&o&&!m&&(0,Je.jsx)(Rs.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:w,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Je.jsx)(j2,{})})}),!n&&!m&&(0,Je.jsx)(Dfe,{ariaLabel:(0,pu.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Je.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Je.jsx)(j2,{})})}),(0,Je.jsx)(uu.Provider,{value:"base",children:(0,Je.jsx)(zP,{})}),(0,Je.jsx)(uu.Provider,{value:"stage",children:(0,Je.jsx)(zP,{})}),(0,Je.jsx)(uu.Provider,{value:"inspector",children:(0,Je.jsx)(zP,{})}),f&&(0,Je.jsx)(n0.ThemeProvider,{color:t.app,children:(0,Je.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,Je.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,Je.jsx)("div",{className:ee("spacepress-admin-layout__canvas",{"is-full-canvas":!f.isPreview,"has-mobile-drawer":g}),children:(0,Je.jsx)(na,{children:(0,Je.jsx)(nn.Suspense,{fallback:null,children:(0,Je.jsx)($fe,{currentRouteId:a})})})})]})})]})})]})]}),(0,Je.jsx)(EJ.PluginArea,{onError:p}),e&&(0,Je.jsx)(na,{children:(0,Je.jsx)(nn.Suspense,{fallback:null,children:(0,Je.jsx)(Wfe,{})})})]})})}var WP=Yfe;DP();jP();function PJ(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Rp();ta();Wm();var xr=l(E(),1),{createRootRoute:Qfe,createRoute:IJ,createRouter:eme,createLazyRoute:tme,createBrowserHistory:LJ,useLoaderData:nme,parseHref:DJ}=Jfe(Kfe),fu=e=>import(e);function YP({children:e,wrapperClassname:t}){let{themeColorSettings:n}=Zfe();return(0,xr.jsx)(AJ.ThemeProvider,{color:n.app,children:(0,xr.jsx)("div",{className:ee("spacepress-admin-layout__surface",t),children:(0,xr.jsx)(na,{children:e})})})}function ome(){let e=(0,KP.useContext)(uu);if(!e)return(0,xr.jsx)(WP,{});if(e==="stage")return(0,xr.jsx)(YP,{wrapperClassname:"is-stage",children:(0,xr.jsx)(Xfe,{children:(0,xr.jsx)(jg,{children:(0,xr.jsx)("h1",{children:(0,OJ.__)("Route not found","spacepress-admin")})})})})}var $P=Qfe({component:WP,loader:async()=>{await Promise.all([(0,GP.resolveSelect)(qP.store).getEntityRecord("root","__unstableBase"),(0,GP.resolveSelect)(qP.store).getCurrentUser()])}});function NJ(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,a;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(a=zg(s),a.catch(()=>{})));let d=i?await i:!0;await Promise.all(o);let c;if(r)try{c=await r}catch{}return{canvas:s,canvasLoaded:a,inspector:d,title:c}}}function rme(e,t){return function(){let{inspector:o}=nme({from:e})??{};switch((0,KP.useContext)(uu)){case"inspector":return t.inspector&&o?(0,xr.jsx)(YP,{wrapperClassname:"is-inspector",children:(0,xr.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,xr.jsx)(YP,{wrapperClassname:"is-stage",children:(0,xr.jsx)(t.stage,{})}):null}return null}}var MJ=({search:e})=>({search:e});function ime(e,t,n){return n?e.lazy(()=>fu(n).then(o=>tme(t)({component:rme(t,o)}))):e}var sme=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?IJ({getParentRoute:()=>$P,loaderDeps:MJ,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await fu(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await fu(o);if(s)return NJ({...n,...s})(i)}}):IJ({getParentRoute:()=>$P,loaderDeps:MJ,path:n.path,loader:NJ(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return ime(r,n.path,n.content_module)});return $P.addChildren(t)};function VJ(e){let t=hl();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),kp(n)}function ame(e){return LJ({parseLocation:()=>{let t=new URL(window.location.href),n=O2(T2(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return DJ(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of E2())o.set(r,i);return VJ(`${window.location.pathname}?${o}`)}})}function lme(){let e=pi();return LJ({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=O2(e?T2(t):t);return DJ(n,window.history.state)},createHref:e?B$:VJ})}function cme(e){if(!hl())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,av(i),s),e.replace=(r,i,s)=>o(r,av(i),s),e}var BJ=(e=[])=>{let t=sme(e),{mountPath:n}=Ic(),o=PJ(window.location.pathname,n)==="browser"?lme():ame(n),r=cme(o);return eme({context:{returnPath:hl()},history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:ome,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Rp();ta();Wm();Qn();var HJ=l(Pe(),1);Qn();var jJ=l(E(),1);function FJ(){let t=(0,HJ.useSelect)(r=>r(Oe).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,jJ.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var mu=l(E(),1),{RouterProvider:ume}=pme(dme);UJ.default.use(dI);function fme(){let e=(0,yr.useSelect)(n=>n(Oe).getRoutes(),[]),t=(0,i0.useMemo)(()=>BJ(e),[e]);return(0,mu.jsx)(ume,{router:t})}async function mme(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let a=r??{};$$(a),z$(a),X$(a),e=await Promise.all(e.map(async c=>{if(c.route_module&&c.before_load){let{route:p}=await fu(c.route_module);return{...c,...p}}return c})),e.forEach((0,yr.dispatch)(Oe).registerRoute),t.forEach(c=>{(0,yr.dispatch)(Oe).registerMenuItem(c.id,c)}),n.forEach(c=>{(0,yr.dispatch)(Oe).registerSiteHubHelpMenuItem(c.id,c)}),d$((0,yr.dispatch)(Oe).updateMenuItem),o?.length&&await Promise.all(o.map(async c=>{try{let p=await fu(c);typeof p.init=="function"&&await p.init()}catch(p){console.error(`Failed to load init module ${c}:`,p)}})),r?.dashboard_widget_types&&(0,yr.dispatch)(Oe).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,yr.dispatch)(Oe).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,yr.dispatch)(Oe).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,zJ.createRoot)(s);return d.render((0,mu.jsxs)(i0.StrictMode,{children:[(0,mu.jsx)(fme,{}),(0,mu.jsx)(FJ,{})]})),()=>{d.unmount();for(let c of e)(0,yr.dispatch)(Oe).unregisterRoute(c.path);for(let c of t)(0,yr.dispatch)(Oe).unregisterMenuItem(c.id);for(let c of n)(0,yr.dispatch)(Oe).unregisterSiteHubHelpMenuItem(c.id)}}var gme=mme;var Cs=l(Pe(),1);Qn();function hme(e,t){(0,Cs.dispatch)(Oe).updateMenuItem(e,t)}function bme(e){(0,Cs.dispatch)(Oe).unregisterSiteHubHelpMenuItem(e)}function xme(e){(0,Cs.dispatch)(Oe).setNudges(e)}function yme(e){(0,Cs.dispatch)(Oe).registerDashboardNotice(e)}function wme(e){(0,Cs.dispatch)(Oe).unregisterDashboardNotice(e)}function vme(e,t){(0,Cs.dispatch)(Oe).updateDashboardNotice(e,t)}function Sme(e){(0,Cs.dispatch)(Oe).registerModal(e)}function _me(e){(0,Cs.dispatch)(Oe).unregisterModal(e)}function kme(e){(0,Cs.dispatch)(Oe).setDashboardContext(e)}Qn();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Rp();ta();export{G2 as buildSitemapData,gme as init,pi as isEmbedded,$2 as preloadSitemapData,yme as registerDashboardNotice,Sme as registerModal,kme as setDashboardContext,xme as setNudges,Ic as siteConfig,Oe as store,wme as unregisterDashboardNotice,_me as unregisterModal,bme as unregisterSiteHubHelpMenuItem,vme as updateDashboardNotice,hme as updateMenuItem};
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
