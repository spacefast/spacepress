import '__i18n__';
var sY=Object.create;var Kv=Object.defineProperty;var aY=Object.getOwnPropertyDescriptor;var lY=Object.getOwnPropertyNames;var cY=Object.getPrototypeOf,dY=Object.prototype.hasOwnProperty;var d=(e,t)=>()=>(e&&(t=e(e=0)),t);var pt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Pt=(e,t)=>{for(var n in t)Kv(e,n,{get:t[n],enumerable:!0})},pY=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of lY(t))!dY.call(e,r)&&r!==n&&Kv(e,r,{get:()=>t[r],enumerable:!(o=aY(t,r))||o.enumerable});return e};var a=(e,t,n)=>(n=e!=null?sY(cY(e)):{},pY(t||!e||!e.__esModule?Kv(n,"default",{value:e,enumerable:!0}):n,e));var hr=pt((rce,sE)=>{"use strict";sE.exports=window.ReactDOM});var lE=pt(Xv=>{"use strict";var aE=hr();Xv.createRoot=aE.createRoot,Xv.hydrateRoot=aE.hydrateRoot;var ice});var br=pt((ace,cE)=>{"use strict";cE.exports=window.wp.apiFetch});var Rt=pt((lce,dE)=>{"use strict";dE.exports=window.wp.coreData});var Pe=pt((cce,pE)=>{"use strict";pE.exports=window.wp.data});var Zv=pt((dce,uE)=>{"use strict";uE.exports=window.wp.url});function mm(e){return e!=="attachment"&&!e.startsWith("wp_")}var Jv=d(()=>{"use strict"});var L=pt((mce,bE)=>{"use strict";bE.exports=window.React});var tc=pt((gce,xE)=>{"use strict";xE.exports=window.wp.theme});function yE(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=yE(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function uY(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=yE(e))&&(o&&(o+=" "),o+=t);return o}var K,_e=d(()=>{"use strict";K=uY});var ke=pt((bce,vE)=>{"use strict";vE.exports=window.wp.i18n});function st(e,t){let n=_E.useRef(wE);return n.current===wE&&(n.current=e(t)),n}var _E,wE,En=d(()=>{"use strict";"use client";_E=a(L(),1),wE={}});function oo(e,t,n,o){let r=st(RE).current;return fY(r,e,t,n,o)&&CE(r,[e,t,n,o]),r.callback}function SE(e){let t=st(RE).current;return mY(t,e)&&CE(t,e),t.callback}function RE(){return{callback:null,cleanup:null,refs:[]}}function fY(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function mY(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function CE(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Aa=d(()=>{"use strict";En()});function nc(e){return gY>=e}var kE,gY,gm=d(()=>{"use strict";kE=a(L(),1),gY=parseInt(kE.version,10)});function Qv(e){if(!EE.isValidElement(e))return null;let t=e,n=t.props;return(nc(19)?n?.ref:t.ref)??null}var EE,TE=d(()=>{"use strict";EE=a(L(),1);gm()});function ap(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var ew=d(()=>{"use strict"});function $e(){}var Bo,Ge,It=d(()=>{"use strict";Bo=Object.freeze([]),Ge=Object.freeze({})});function PE(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var IE=d(()=>{"use strict"});function NE(e,t){return typeof e=="function"?e(t):e}var ME=d(()=>{"use strict"});function AE(e,t){return typeof e=="function"?e(t):e}var OE=d(()=>{"use strict"});function gt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return hm(t);let i=hm(e);return t&&(i=lp(i,t)),n&&(i=lp(i,n)),o&&(i=lp(i,o)),r&&(i=lp(i,r)),i}function DE(e){if(e.length===0)return LE;if(e.length===1)return hm(e[0]);let t=hm(e[0]);for(let n=1;n<e.length;n+=1)t=lp(t,e[n]);return t}function hm(e){return HE(e)?{...e(LE)}:hY(e)}function lp(e,t){return HE(t)?t(e):bY(e,t)}function hY(e){let t={...e};for(let n in t){let o=t[n];VE(n,o)&&(t[n]=FE(o))}return t}function bY(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=ap(e.style,o);break}case"className":{e[n]=tw(e.className,o);break}default:VE(n,o)?e[n]=xY(e[n],o):e[n]=o}}return e}function VE(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function HE(e){return typeof e=="function"}function xY(e,t){return t?e?(...n)=>{let o=n[0];if(BE(o)){let i=o;cp(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:FE(t):e}function FE(e){return e&&((...t)=>{let n=t[0];return BE(n)&&cp(n),e(...t)})}function cp(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function tw(e,t){return t?e?t+" "+e:t:e}function BE(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var LE,zE=d(()=>{"use strict";ew();LE={}});var ks=d(()=>{"use strict";zE()});function ce(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=_Y(o));let r=yY(t,n,o);if(n.enabled===!1)return null;let i=n.state??Ge;return SY(e,o,r,i)}function yY(e,t,n){let{className:o,style:r}=e,{state:i=Ge,ref:s,props:l,stateAttributesMapping:p,enabled:c=!0}=t,f=c?NE(o,i):void 0,u=c?AE(r,i):void 0,m=c?PE(i,p):Ge,g=c&&l?vY(l):void 0,h=c?ap(m,g)??{}:Ge;return typeof document<"u"&&(c?Array.isArray(s)?h.ref=SE([h.ref,Qv(n),...s]):h.ref=oo(h.ref,Qv(n),s):oo(null,null)),c?(f!==void 0&&(h.className=tw(h.className,f)),u!==void 0&&(h.style=ap(h.style,u)),h):Ge}function vY(e){return Array.isArray(e)?DE(e):gt(void 0,e)}function _Y(e){if(e?.$$typeof!==wY)return e;let t=Es.Children.toArray(e)[0];return Es.isValidElement(t)?t:e}function SY(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=gt(n,t.props);return r.ref=n.ref,Es.cloneElement(t,r)}return RY(e,n)}function RY(e,t){return e==="button"?(0,nw.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,nw.createElement)("img",{alt:"",...t,key:t.key}):Es.createElement(e,t)}var Es,nw,wY,ze=d(()=>{"use strict";Es=a(L(),1);Aa();TE();ew();It();IE();ME();OE();ks();nw=a(L(),1);wY=Symbol.for("react.lazy")});function CY(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var kY,Ke,tn=d(()=>{"use strict";kY=CY("https://base-ui.com/production-error","Base UI"),Ke=kY});var S=pt((Uce,jE)=>{"use strict";jE.exports=window.ReactJSXRuntime});var EY,dp,ow=d(()=>{"use strict";EY=a(L(),1),dp={...EY}});function X(e){let t=st(PY).current;return t.next=e,TY(t.effect),t.trampoline}function PY(){let e={next:void 0,callback:IY,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function IY(){}var rw,TY,ot=d(()=>{"use strict";"use client";ow();En();rw=dp.useInsertionEffect,TY=rw&&rw!==dp.useLayoutEffect?rw:e=>e()});var UE,NY,q,Le=d(()=>{"use strict";"use client";UE=a(L(),1),NY=()=>{},q=typeof document<"u"?UE.useLayoutEffect:NY});function oc(e){WE.useEffect(e,Bo)}var WE,bm=d(()=>{"use strict";"use client";WE=a(L(),1);It()});function jn(){let e=st(zo.create).current;return oc(e.disposeEffect),e}var xm,Qce,iw,ym,zo,jr=d(()=>{"use strict";"use client";En();bm();xm=null,Qce=globalThis.requestAnimationFrame,iw=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},ym=new iw,zo=class e{static create(){return new e}static request(t){return ym.request(t)}static cancel(t){return ym.cancel(t)}currentId=xm;request(t){this.cancel(),this.currentId=ym.request(()=>{this.currentId=xm,t()})}cancel=()=>{this.currentId!==xm&&(ym.cancel(this.currentId),this.currentId=xm)};disposeEffect=()=>this.cancel}});function xr(e){return e==null?e:"current"in e?e.current:e}var sw=d(()=>{"use strict"});function aw(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var $E=d(()=>{"use strict"});var He={};Pt(He,{endingStyle:()=>pp,startingStyle:()=>Oa});var Oa,pp,vm=d(()=>{"use strict";Oa="data-starting-style",pp="data-ending-style"});function MY(e){if(!wm){let t=[];wm=t,queueMicrotask(()=>{wm=null,lw.flushSync(()=>{for(let n of t)n()})})}wm.push(e)}function rc(e,t=!1,n=!1){let o=jn();return X((r,i=null)=>{o.cancel();let s=xr(e);if(s==null)return;let l=s,p=()=>{if(!n){lw.flushSync(r);return}MY(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(aw(l).map(f=>f.finished.then($e))).then(()=>{i?.aborted||p()},()=>{if(i?.aborted)return;if(aw(l).some(u=>u.pending||u.playState!=="finished")){c();return}p()})}if(t){let f=Oa;if(!l.hasAttribute(f)){o.request(c);return}let u=new MutationObserver(()=>{l.hasAttribute(f)||(u.disconnect(),c())});u.observe(l,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}o.request(c)})}var lw,wm,_m=d(()=>{"use strict";"use client";lw=a(hr(),1);jr();ot();It();sw();$E();vm();wm=null});function ro(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=X(i),l=rc(o,n,r);GE.useEffect(()=>{if(!t)return;let p=new AbortController;return l(s,p.signal),()=>{p.abort()}},[t,n,s,l])}var GE,Ts=d(()=>{"use strict";"use client";GE=a(L(),1);ot();_m()});var AY,OY,io,qt=d(()=>{"use strict";vm();AY={[Oa]:""},OY={[pp]:""},io={transitionStatus(e){return e==="starting"?AY:e==="ending"?OY:null}}});function Ur(e,t=!1,n=!1,o=!1){let[r,i]=cw.useState(e&&t?"idle":void 0),[s,l]=cw.useState(e&&!o);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),q(()=>{if(!e&&s&&r!=="ending"&&n){let p=zo.request(()=>{i("ending")});return()=>{zo.cancel(p)}}},[e,s,r,n]),q(()=>{if(!e||t||r===void 0)return;let p=zo.request(()=>{i(void 0)});return()=>{zo.cancel(p)}},[t,e,r]),q(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let p=zo.request(()=>{i("idle")});return()=>{zo.cancel(p)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var cw,ic=d(()=>{"use strict";"use client";cw=a(L(),1);Le();jr()});var sc=d(()=>{"use strict";It()});function ht(){let e=st(Un.create).current;return oc(e.disposeEffect),e}var up,Un,Tn=d(()=>{"use strict";"use client";En();bm();up=0,Un=class e{static create(){return new e}currentId=up;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=up,n()},t)}isStarted(){return this.currentId!==up}clear=()=>{this.currentId!==up&&(clearTimeout(this.currentId),this.currentId=up)};disposeEffect=()=>this.clear}});var qE=d(()=>{"use strict"});var _de,Sde,YE=d(()=>{"use strict";qt();_de=He.startingStyle,Sde=He.endingStyle});var KE=d(()=>{"use strict";qE();YE()});var we=pt((Cde,XE)=>{"use strict";XE.exports=window.wp.element});function pw(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&HY(document)),e.__wpStyleRuntime}function VY(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${dw}]`))if(n.getAttribute(dw)===t)return!0;return!1}function ZE(e,t,n){if(!e.head)return;let o=pw(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(VY(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(dw,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function HY(e){let t=pw();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)ZE(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function FY(e,t){let n=pw();n.styles.set(e,t);for(let o of n.documents.keys())ZE(o,e,t)}var dw,Pn,Oi=d(()=>{"use strict";dw="data-wp-hash";typeof process>"u",FY("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");Pn={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function fw(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&zY(document)),e.__wpStyleRuntime}function BY(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${uw}]`))if(n.getAttribute(uw)===t)return!0;return!1}function JE(e,t,n){if(!e.head)return;let o=fw(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(BY(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(uw,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function zY(e){let t=fw();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)JE(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jY(e,t){let n=fw();n.styles.set(e,t);for(let o of n.documents.keys())JE(o,e,t)}var uw,nn,Wr=d(()=>{"use strict";uw="data-wp-hash";typeof process>"u",jY("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');nn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function Da({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=La.useRef(e!==void 0),[i,s]=La.useState(()=>t),l=r&&e!==void 0?e:i,p=La.useCallback(c=>{r||s(c)},[]);return[l,p]}var La,Sm=d(()=>{"use strict";"use client";La=a(L(),1)});function QE(){return Rm.useContext(mw)}var Rm,mw,gw=d(()=>{"use strict";"use client";Rm=a(L(),1),mw=Rm.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function Cm(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=X(r),[,s]=Li.useState(0),l=st(WY).current,p=st(UY).current,c=Li.useRef(0),f=Li.useRef(!0),u=Li.useRef(null),m=Li.useRef(null),g=X(()=>{f.current||(f.current=!0,s(_=>_+1))}),h=X((_,k)=>{p.set(_,k),g()}),v=X(_=>{p.delete(_),g()}),b=X(_=>{let k=new Map;return n.current.length=0,o&&(o.current.length=0),_.forEach(E=>{k.set(E.element,{...E.registration.metadata??{},index:E.index}),n.current[E.index]=E.element,o&&(o.current[E.index]=E.registration.label!==void 0?E.registration.label:E.registration.textRef?.current?.textContent??E.element.textContent)}),c.current=n.current.length,k});function y(_){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||_.length<2)return;let k=new MutationObserver(N=>{if(!qY(N))return;let I=null;for(let M of _)if(M.isConnected){if(I&&tT(I,M)>0){k.disconnect(),g();return}I=M}});m.current=k;let E=new Set;for(let N=1;N<_.length;N+=1){let I=GY(_[N-1],_[N]);I&&E.add(I)}E.forEach(N=>k.observe(N,{childList:!0}))}let x=X(()=>{let[_,k]=$Y(p),E=b(_),N=u.current,I=!N||N.length!==_.length||_.some((M,C)=>{let P=N[C];return M.index!==P.index||M.element!==P.element||M.registration.index!==P.registration.index||M.registration.metadata!==P.registration.metadata});y(k),u.current=_,f.current=!1,I&&(l.forEach(M=>M(E)),i(E))});q(()=>(!f.current&&u.current&&b(u.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),q(()=>{f.current&&x()}),q(()=>()=>{m.current?.disconnect(),f.current=!0},[]);let R=X(_=>(l.add(_),()=>{l.delete(_)})),w=Li.useMemo(()=>({register:h,unregister:v,subscribeMapChange:R,nextIndexRef:c}),[h,v,R,c]);return(0,eT.jsx)(mw.Provider,{value:w,children:t})}function UY(){return new Map}function WY(){return new Set}function $Y(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,p={index:l??-1,element:s,registration:i};l===null?o.push(p):l>=0&&(t.add(l),n.push(p))});let r=0;return o.sort((i,s)=>tT(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function GY(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function qY(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function tT(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Li,eT,hw=d(()=>{"use strict";"use client";Li=a(L(),1);En();ot();Le();gw();eT=a(S(),1)});function Em(){let[,e]=km.useState({});return km.useCallback(()=>{e({})},[])}var km,bw=d(()=>{"use strict";"use client";km=a(L(),1)});function YY(e,t="mui"){let n=Tm.useRef(void 0),o=Em(),r=e??n.current;return Tm.useEffect(()=>{n.current==null&&(nT+=1,n.current=`${t}-${nT}`,e==null&&o())},[e,t,o]),r}function Ps(e,t){if(oT!==void 0){let n=oT();return e??(t?`${t}-${n}`:n)}return YY(e,t)}var Tm,nT,oT,fp=d(()=>{"use strict";"use client";Tm=a(L(),1);ow();bw();nT=0;oT=dp.useId});function vt(e){return Ps(e,"base-ui")}var so=d(()=>{"use strict";"use client";fp()});function me(e,t,n,o){let r=!1,i=!1,s=o??Ge;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var Ct=d(()=>{"use strict";It()});var re={};Pt(re,{cancelOpen:()=>SK,chipRemovePress:()=>rK,clearPress:()=>oK,closePress:()=>tK,closeWatcher:()=>gK,decrementPress:()=>aK,disabled:()=>CK,drag:()=>yK,escapeKey:()=>mK,focusOut:()=>fK,imperativeAction:()=>TK,incrementPress:()=>sK,initial:()=>EK,inputBlur:()=>dK,inputChange:()=>lK,inputClear:()=>cK,inputPaste:()=>pK,inputPress:()=>uK,itemPress:()=>eK,keyboard:()=>bK,linkPress:()=>nK,listNavigation:()=>hK,missing:()=>kK,none:()=>KY,outsidePress:()=>QY,pointer:()=>xK,popupClose:()=>_K,scrub:()=>wK,siblingOpen:()=>RK,swipe:()=>PK,trackPress:()=>iK,triggerFocus:()=>JY,triggerHover:()=>ZY,triggerPress:()=>XY,wheel:()=>vK,windowResize:()=>IK});var KY,XY,ZY,JY,QY,eK,tK,nK,oK,rK,iK,sK,aK,lK,cK,dK,pK,uK,fK,mK,gK,hK,bK,xK,yK,vK,wK,_K,SK,RK,CK,kK,EK,TK,PK,IK,rT=d(()=>{"use strict";KY="none",XY="trigger-press",ZY="trigger-hover",JY="trigger-focus",QY="outside-press",eK="item-press",tK="close-press",nK="link-press",oK="clear-press",rK="chip-remove-press",iK="track-press",sK="increment-press",aK="decrement-press",lK="input-change",cK="input-clear",dK="input-blur",pK="input-paste",uK="input-press",fK="focus-out",mK="escape-key",gK="close-watcher",hK="list-navigation",bK="keyboard",xK="pointer",yK="drag",vK="wheel",wK="scrub",_K="popup-close",SK="cancel-open",RK="sibling-open",CK="disabled",kK="missing",EK="initial",TK="imperative-action",PK="swipe",IK="window-resize"});var kt=d(()=>{"use strict";rT()});function iT(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:p,nextIndexRef:c}=QE(),f=Va.useRef(-1),[u,m]=Va.useState(i==null&&t?()=>{if(f.current===-1){let b=c.current;c.current+=1,f.current=b}return f.current}:-1),g=i??u,h=Va.useRef(null),v=Va.useCallback(b=>{let y=h.current;y&&l(y),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,l,o,n,r]);return q(()=>{if(i==null)return p(b=>{let y=h.current?b.get(h.current)?.index:null;y!=null&&m(y)})},[i,p]),{ref:v,index:g}}var Va,sT=d(()=>{"use strict";"use client";Va=a(L(),1);Le();gw()});var Yde,Kde,aT=d(()=>{"use strict";qt();Yde=He.startingStyle,Kde=He.endingStyle});var lT=d(()=>{"use strict"});var cT=d(()=>{"use strict"});function Pm(){return typeof window<"u"}function Yt(e){return Im(e)?(e.nodeName||"").toLowerCase():"#document"}function qe(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Gr(e){var t;return(t=(Im(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Im(e){return Pm()?e instanceof Node||e instanceof qe(e).Node:!1}function De(e){return Pm()?e instanceof Element||e instanceof qe(e).Element:!1}function je(e){return Pm()?e instanceof HTMLElement||e instanceof qe(e).HTMLElement:!1}function xo(e){return!Pm()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof qe(e).ShadowRoot}function Fa(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=on(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function dT(e){return/^(table|td|th)$/.test(Yt(e))}function mp(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function Nm(e){let t=De(e)?on(e):e;return Ha(t.transform)||Ha(t.translate)||Ha(t.scale)||Ha(t.rotate)||Ha(t.perspective)||!Mm()&&(Ha(t.backdropFilter)||Ha(t.filter))||OK.test(t.willChange||"")||LK.test(t.contain||"")}function pT(e){let t=$r(e);for(;je(t)&&!qr(t);){if(Nm(t))return t;if(mp(t))return null;t=$r(t)}return null}function Mm(){return xw==null&&(xw=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),xw}function qr(e){return/^(html|body|#document)$/.test(Yt(e))}function on(e){return qe(e).getComputedStyle(e)}function gp(e){return De(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function $r(e){if(Yt(e)==="html")return e;let t=e.assignedSlot||e.parentNode||xo(e)&&e.host||Gr(e);return xo(t)?t.host:t}function uT(e){let t=$r(e);return qr(t)?(e.ownerDocument||e).body:je(t)&&Fa(t)?t:uT(t)}function Is(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=uT(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=qe(r);if(i){let l=Am(s);return t.concat(s,s.visualViewport||[],Fa(r)?r:[],l&&n?Is(l):[])}else return t.concat(r,Is(r,[],n))}function Am(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var OK,LK,Ha,xw,wt=d(()=>{"use strict";OK=/transform|translate|scale|rotate|perspective|filter/,LK=/paint|layout|strict|content/,Ha=e=>!!e&&e!=="none"});function fT(e=!1){let t=Om.useContext(yw);if(t===void 0&&!e)throw new Error(Ke(16));return t}var Om,yw,vw=d(()=>{"use strict";"use client";tn();Om=a(L(),1),yw=Om.createContext(void 0)});function gT(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,l=o&&t===!1;return{props:mT.useMemo(()=>{let c={onKeyDown(f){n&&t&&f.key!=="Tab"&&f.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||l)&&(c.disabled=n),c},[o,n,t,s,l,i,r])}}var mT,hT=d(()=>{"use strict";"use client";mT=a(L(),1)});function Ie(e){return e?.ownerDocument||document}var rn=d(()=>{"use strict";wt()});function ac(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(qe(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var ww=d(()=>{"use strict";rn()});function yo(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=lc.useRef(null),l=fT(!0),p=i??l!==void 0,{props:c}=gT({focusableWhenDisabled:n,disabled:t,composite:p,tabIndex:o,isNativeButton:r}),f=lc.useCallback(()=>{let g=s.current;_w(g)&&p&&t&&c.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,c.disabled,p]);q(f,[f]);let u=lc.useCallback((g={})=>{let{onClick:h,onMouseDown:v,onKeyUp:b,onKeyDown:y,onPointerDown:x,...R}=g;return gt({onClick(w){if(t){w.preventDefault();return}h?.(w)},onMouseDown(w){t||v?.(w)},onKeyDown(w){if(t||(cp(w),y?.(w),w.baseUIHandlerPrevented))return;let _=w.target===w.currentTarget,k=w.currentTarget,E=_w(k),N=!r&&DK(k),I=_&&(r?E:!N),M=w.key==="Enter",C=w.key===" ",P=k.getAttribute("role"),T=P?.startsWith("menuitem")||P==="option"||P==="gridcell";if(_&&p&&C){if(w.defaultPrevented&&T)return;w.preventDefault(),(!r||E)&&(w.preventBaseUIHandler(),ac(k,w));return}if(!I||r||!C&&!M){_&&N&&C&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),M&&(w.preventBaseUIHandler(),ac(k,w)))},onKeyUp(w){if(!t){if(cp(w),b?.(w),w.target===w.currentTarget&&r&&p&&_w(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!p&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),ac(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}x?.(w)}},r?{type:"button"}:{role:"button"},c,R)},[t,c,p,r]),m=X(g=>{s.current=g,f()});return{getButtonProps:u,buttonRef:m}}function _w(e){return je(e)&&e.tagName==="BUTTON"}function DK(e){return je(e)&&e.tagName==="A"&&!!e.href}var lc,Lm=d(()=>{"use strict";"use client";lc=a(L(),1);wt();ot();Le();ks();vw();hT();ww()});var hp=d(()=>{"use strict";Lm()});function Ne(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var Yr=d(()=>{"use strict"});function ut(e){let t=st(VK,e).current;return t.next=e,q(t.effect),t}function VK(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Ns=d(()=>{"use strict";"use client";Le();En()});var bT=d(()=>{"use strict"});var xT=d(()=>{"use strict"});var yT=d(()=>{"use strict"});var vT=d(()=>{"use strict"});var wT=d(()=>{"use strict"});var ype,vpe,_T=d(()=>{"use strict";qt();ype=He.startingStyle,vpe=He.endingStyle});var ST=d(()=>{"use strict";xT();yT();cT();vT();wT();bT();_T()});function WK(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var $K,GK,RT,Ba,za,Dm=d(()=>{"use strict";({userAgent:$K,platform:GK,maxTouchPoints:RT}=WK()),Ba=$K.toLowerCase(),za=GK.toLowerCase()});var Cw={};Pt(Cw,{android:()=>kT,apple:()=>Rw,ios:()=>Sw,linux:()=>YK,mac:()=>ET,windows:()=>qK});var Sw,CT,kT,ET,qK,YK,Rw,kw=d(()=>{"use strict";Dm();Sw=/^i(os$|p)/.test(za)||za==="macintel"&&RT>1,CT="android",kT=za===CT||Ba.includes(CT),ET=!Sw&&za.startsWith("mac"),qK=za.startsWith("win"),YK=!kT&&/^(linux|chrome os)/.test(za),Rw=ET||Sw});var Tw={};Pt(Tw,{blink:()=>XK,gecko:()=>KK,webkit:()=>Ew});var Ew,KK,XK,TT=d(()=>{"use strict";Dm();Ew=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),KK=!Ew&&Ba.includes("firefox"),XK=!Ew&&Ba.includes("chrom")});var Pw={};Pt(Pw,{voiceOver:()=>ZK});var ZK,PT=d(()=>{"use strict";kw();ZK=Rw});var Iw={};Pt(Iw,{jsdom:()=>JK});var JK,IT=d(()=>{"use strict";Dm();JK=/jsdom|happydom/.test(Ba)});var Nw={};Pt(Nw,{iOS:()=>QK});var QK,NT=d(()=>{"use strict";QK="@supports (-webkit-touch-callout: none)"});var ft={};Pt(ft,{engine:()=>Tw,env:()=>Iw,mediaQuery:()=>Nw,os:()=>Cw,screenReader:()=>Pw});var MT=d(()=>{"use strict";kw();TT();PT();IT();NT()});var jo=d(()=>{"use strict";MT()});function Vm(e,t){return Fa(e)?e:t}function DT(e,t,n){return/hidden|clip/.test(e.getComputedStyle(Vm(t,n)).overflowY)}function eX(e){if(typeof document>"u")return!1;let t=Ie(e);return qe(t).innerWidth-t.documentElement.clientWidth>0}function tX(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Ie(e),o=n.documentElement,r=n.body,i=Vm(o,r),s=i.style.overflowY,l=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let p=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=l,p===c}function nX(e){let t=Ie(e),n=t.documentElement,o=t.body,r=Vm(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function oX(e){let t=Ie(e),n=t.documentElement,o=t.body,r=qe(n),i=0,s=0,l=!1,p=zo.create();if(ft.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let g=r.getComputedStyle(n),h=r.getComputedStyle(o),y=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,AT={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},LT=n.style.scrollBehavior,OT={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let x=n.scrollHeight>n.clientHeight,R=n.scrollWidth>n.clientWidth,w=g.overflowY==="scroll"||h.overflowY==="scroll",_=g.overflowX==="scroll"||h.overflowX==="scroll",k=Math.max(0,r.innerWidth-o.clientWidth),E=Math.max(0,r.innerHeight-o.clientHeight),N=parseFloat(h.marginTop)+parseFloat(h.marginBottom),I=parseFloat(h.marginLeft)+parseFloat(h.marginRight),M=Vm(n,o);if(l=tX(e),l){n.style.scrollbarGutter=y,M.style.overflowY="hidden",M.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:y,overflowY:"hidden",overflowX:"hidden"}),(x||w)&&(n.style.overflowY="scroll"),(R||_)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:N||E?`calc(100dvh - ${N+E}px)`:"100dvh",width:I||k?`calc(100vw - ${I+k}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function f(){Object.assign(n.style,AT),Object.assign(o.style,OT),l||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=LT)}function u(){f(),p.request(c)}c();let m=Ne(r,"resize",u);return()=>{p.cancel(),f(),typeof r.removeEventListener=="function"&&m()}}function Hm(e=!0,t=null){q(()=>{if(e)return rX.acquire(t)},[e,t])}var AT,OT,LT,Mw,rX,Aw=d(()=>{"use strict";"use client";wt();Yr();jo();rn();Le();Tn();jr();AT={},OT={},LT="";Mw=class{lockCount=0;restore=null;timeoutLock=Un.create();timeoutUnlock=Un.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Ie(t),o=n.documentElement,r=n.body,i=qe(o);if(DT(i,o,r)){let l=new i.MutationObserver(()=>{DT(i,o,r)||(l.disconnect(),this.restore=null,this.lock(t))}),p={attributes:!0};l.observe(o,p),l.observe(r,p),this.restore=()=>l.disconnect();return}let s=ft.os.ios||!eX(t);this.restore=s?nX(t):oX(t)}},rX=new Mw});function ao(e){e.preventDefault(),e.stopPropagation()}function VT(e){return"nativeEvent"in e}function Kr(e){return e.pointerType===""&&e.isTrusted?!0:ft.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function cc(e){return ft.env.jsdom?!1:!ft.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(ft.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function vo(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function HT(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Uo=d(()=>{"use strict";jo()});function sn(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function ue(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&xo(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function yr(e,t){let n=e;for(;n;){if(De(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(xo(n)?n.host:null)}return null}function at(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var FT=d(()=>{"use strict";wt()});var bp,Ow,xp,yp,Lw,Fm,Bm=d(()=>{"use strict";bp="data-base-ui-focusable",Ow="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",xp="ArrowLeft",yp="ArrowRight",Lw="ArrowUp",Fm="ArrowDown"});var D={};Pt(D,{align:()=>lX,anchorHidden:()=>Hw,closed:()=>Vw,endingStyle:()=>sX,open:()=>Dw,side:()=>aX,startingStyle:()=>iX});var Dw,Vw,iX,sX,Hw,aX,lX,BT=d(()=>{"use strict";vm();Dw="data-open",Vw="data-closed",iX=Oa,sX=pp,Hw="data-anchor-hidden",aX="data-side",lX="data-align"});var Fe={};Pt(Fe,{popupOpen:()=>zm,pressed:()=>Fw});var zm,Fw,zT=d(()=>{"use strict";zm="data-popup-open",Fw="data-pressed"});var cX,dX,pX,uX,fX,dc,jT,vr,pc,ge=d(()=>{"use strict";qt();BT();zT();cX={[zm]:""},dX={[zm]:"",[Fw]:""},pX={[Dw]:""},uX={[Vw]:""},fX={[Hw]:""},dc={open(e){return e?cX:null}},jT={open(e){return e?dX:null}},vr={open(e){return e?pX:uX},anchorHidden(e){return e?fX:null}},pc={...vr,...io}});var Wpe,vp,jm=d(()=>{"use strict";ge();Wpe=Fe.popupOpen,vp="data-trigger-disabled"});function Ms(e,t){if(!De(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(vp);for(let[,o]of t.entries())if(ue(o,n))return!o.hasAttribute(vp);return!1}function Um(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function UT(e){return e.matches("html,body")}function Di(e){return je(e)&&e.matches(Ow)}function zw(e){return yr(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Ow}`)!=null}function wp(e){return e?e.getAttribute("role")==="combobox"&&Di(e):!1}function WT(e){if(!e||ft.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function ja(e){return e?e.hasAttribute(bp)?e:e.querySelector(`[${bp}]`)||e:null}var Wn=d(()=>{"use strict";wt();jo();FT();Bm();jm()});function mX(e,t){return t!=null&&!vo(t)?0:typeof e=="function"?e():e}function wr(e,t,n){let o=mX(e,n);return typeof o=="number"?o:o?.[t]}function jw(e){return typeof e=="function"?e():e}function Wm(e,t){return t||e==="click"||e==="mousedown"}function $T(e){return e?.includes("mouse")&&e!=="mousedown"}var _p=d(()=>{"use strict";Uo();Wn()});function gX(e,t){e.current=t.current}function Uw(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=$n.useRef(n),i=$n.useRef(n),s=$n.useRef(null),l=$n.useRef(null),p=ht();return q(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:wr(r.current,"open"),close:wr(n,"close")}},[n,s,r,i]),(0,GT.jsx)(qT.Provider,{value:$n.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:l,timeout:p}),[o,p]),children:t})}function Ww(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=$n.useContext(qT),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:p,currentContextRef:c,hasProvider:f,timeout:u}=r,[m,g]=$n.useState(!1),h=$n.useRef(n);return q(()=>{h.current=n},[n]),q(()=>{function v(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=p.current,u.clear()}if(i.current&&!n&&i.current===o){if(g(!1),l){let b=o;return u.start(l,()=>{e.select("open")||i.current&&i.current!==b||v()}),()=>{(h.current||i.current!==b)&&u.clear()}}v()}},[n,o,i,s,l,p,c,u,e]),q(()=>{if(!n)return;let v=c.current,b=i.current;u.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=o,s.current={open:0,close:wr(p.current,"close")},b!==null&&b!==o?(g(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,me(re.none))):(g(!1),v?.setIsInstantPhase(!1))},[n,o,e,i,s,p,c,u]),q(()=>()=>{if(i.current===o){if(c.current=null,!h.current)return;i.current=null,gX(s,p),u.clear()}},[c,i,s,o,p,u]),$n.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:m}),[i,f,s,m])}var $n,GT,qT,YT=d(()=>{"use strict";"use client";$n=a(L(),1);Tn();Le();_p();Ct();kt();GT=a(S(),1),qT=$n.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new Un,currentIdRef:{current:null},currentContextRef:{current:null}})});function In(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var Ua=d(()=>{"use strict"});var KT,uc,$m,Gm=d(()=>{"use strict";KT={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},uc={...KT,position:"fixed",margin:0,top:0,left:0},$m={...KT,position:"absolute"}});var qm,XT,fc,$w=d(()=>{"use strict";"use client";qm=a(L(),1);Le();jo();Gm();XT=a(S(),1),fc=qm.forwardRef(function(t,n){let[o,r]=qm.useState();return q(()=>{ft.screenReader.voiceOver&&ft.engine.webkit&&r("button")},[]),(0,XT.jsx)("span",{...t,ref:n,style:uc,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function Km(e,t,n){return _r(e,As(t,n))}function Zr(e,t){return typeof e=="function"?e(t):e}function yn(e){return e.split("-")[0]}function wo(e){return e.split("-")[1]}function Xm(e){return e==="x"?"y":"x"}function Cp(e){return e==="y"?"height":"width"}function lo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function kp(e){return Xm(lo(e))}function QT(e,t,n){n===void 0&&(n=!1);let o=wo(e),r=kp(e),i=Cp(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Sp(s)),[s,Sp(s)]}function eP(e){let t=Sp(e);return[Ym(e),t,Ym(t)]}function Ym(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function yX(e,t,n){switch(e){case"top":case"bottom":return n?t?JT:ZT:t?ZT:JT;case"left":case"right":return t?bX:xX;default:return[]}}function tP(e,t,n,o){let r=wo(e),i=yX(yn(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Ym)))),i}function Sp(e){let t=yn(e);return hX[t]+e.slice(t.length)}function vX(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Zm(e){return typeof e!="number"?vX(e):{top:e,right:e,bottom:e,left:e}}function Vi(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var As,_r,Os,Rp,Xr,hX,ZT,JT,bX,xX,Hi=d(()=>{"use strict";As=Math.min,_r=Math.max,Os=Math.round,Rp=Math.floor,Xr=e=>({x:e,y:e}),hX={left:"right",right:"left",bottom:"top",top:"bottom"};ZT=["left","right"],JT=["right","left"],bX=["top","bottom"],xX=["bottom","top"]});function Fi(e,t){return t<0||t>=e.length}function Wa(e,t){return Ls(e.current,{disabledIndices:t})}function mc(e,t){return Ls(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function nP(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:p}=n,c=()=>Ls(e,{startingIndex:t,decrement:o,disabledIndices:s}),f,u=!1;if(!r)f=o?Math.max(l,c()):Math.min(p,c());else if(o?t<=l:t>=p){let m=o?-1:e.length;i&&t!==m?f=-1:(f=o?p:l,u=!0)}else f=c();return{index:Fi(e,f)?-1:f,wrapped:u}}function Ls(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&Bi(e,i,o));return i}function Bi(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!$a(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function wX(e){return e.visibility==="hidden"||e.visibility==="collapse"}function $a(e,t=e?on(e):null){return!e||!e.isConnected||!t||wX(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var gc=d(()=>{"use strict";wt()});function SX(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return xo(n)?n.host:null}function qw(e){for(let t of Array.from(e.children))if(Yt(t)==="summary")return t;return null}function RX(e,t){let n=qw(t);return!!n&&(e===n||ue(n,e))}function oP(e){let t=e?Yt(e):"";return e!=null&&e.matches(_X)&&(t!=="summary"||e.parentElement!=null&&Yt(e.parentElement)==="details"&&qw(e.parentElement)===e)&&(t!=="details"||qw(e)==null)&&(t!=="input"||e.type!=="hidden")}function rP(e){if(!oP(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=SX(t)){let n=t!==e,o=Yt(t)==="slot";if(t.hasAttribute("inert")||n&&Yt(t)==="details"&&!t.open&&!RX(e,t)||t.hasAttribute("hidden")||!o&&!CX(t,n))return!1}return!0}function CX(e,t){let n=on(e);return t?n.display!=="none":$a(e,n)}function iP(e){let t=e.tabIndex;if(t<0){let n=Yt(e);if(n==="details"||n==="audio"||n==="video"||je(e)&&e.isContentEditable)return 0}return t}function Gw(e){if(Yt(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function kX(e,t){let n=Gw(e);if(!n)return!0;let o=t.find(r=>{let i=Gw(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=Gw(r);return i?.name===n.name&&i.form===n.form})===n}function sP(e){if(je(e)&&Yt(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return je(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function aP(e,t){sP(e).forEach(n=>{oP(n)&&t.push(n),aP(n,t)})}function lP(e,t,n){sP(e).forEach(o=>{je(o)&&o.matches(t)&&n.push(o),lP(o,t,n)})}function Jm(e){return rP(e)&&iP(e)>=0}function Yw(e){let t=[];return aP(e,t),t.filter(rP)}function Ep(e){let t=Yw(e);return t.filter(n=>iP(n)>=0&&kX(n,t))}function cP(e,t){let n=Ep(e),o=n.length;if(o===0)return;let r=sn(Ie(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Qm(e){return cP(Ie(e).body,1)||e}function eg(e){return cP(Ie(e).body,-1)||e}function Ga(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!ue(n,o)}function dP(e){Ep(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function Kw(e){let t=[];lP(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var _X,tg=d(()=>{"use strict";wt();rn();Wn();gc();_X='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Wo(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...Wo(e,r.id,n)])}function Xw(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var hc=d(()=>{"use strict"});function Jr(e){return`data-base-ui-${e}`}var Tp=d(()=>{"use strict"});function bc(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(ng);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),$e;let s=requestAnimationFrame(i);return ng=s,()=>{ng===s&&(cancelAnimationFrame(s),ng=0)}}var ng,Zw=d(()=>{"use strict";It();ng=0});function gP(e){return e?xo(e)?e.host:gP(e.parentNode):null}function EX(e,t,n,{mark:o=!0}){let r=uP(t,e),i=o?mP(t,fP(r),new Set(r)):[],s=[],l=[];if(n){let p=uP(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(p);mP(t,fP(c),new Set(c)).forEach(u=>{let m=u.getAttribute("aria-hidden"),g=m!==null&&m!=="false",h=(Pp.get(u)||0)+1;Pp.set(u,h),s.push(u),h===1&&g&&og.add(u),g||u.setAttribute("aria-hidden","true")})}return o&&i.forEach(p=>{let c=(Ip.get(p)||0)+1;Ip.set(p,c),l.push(p),c===1&&p.setAttribute(pP,"")}),Jw+=1,()=>{s.forEach(p=>{let c=(Pp.get(p)||0)-1;Pp.set(p,c),c||(og.has(p)||p.removeAttribute("aria-hidden"),og.delete(p))}),o&&l.forEach(p=>{let c=(Ip.get(p)||0)-1;Ip.set(p,c),c||p.removeAttribute(pP)}),Jw-=1,Jw||(Pp=new WeakMap,og=new WeakSet,Ip=new WeakMap)}}function Qw(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Ie(e[0]).body;return EX(e,r,n,{mark:o})}var pP,Pp,og,Ip,Jw,uP,fP,mP,hP=d(()=>{"use strict";wt();rn();pP="data-base-ui-inert",Pp=new WeakMap,og=new WeakSet,Ip=new WeakMap,Jw=0;uP=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=gP(n);return e.contains(o)?o:null}).filter(n=>n!=null),fP=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},mP=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{Yt(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var bP,rg,TX,PX,kue,Eue,xP,yP,vP,qa=d(()=>{"use strict";bP={style:{transition:"none"}},rg="data-base-ui-click-trigger",TX="data-base-ui-swipe-ignore",PX="data-swipe-ignore",kue=`[${TX}]`,Eue=`[${PX}]`,xP={fallbackAxisSide:"none"},yP={fallbackAxisSide:"end"},vP={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function ig(e={}){let{ref:t,container:n,componentProps:o=Ge,elementProps:r}=e,i=Ps(),l=t1()?.portalNode,[p,c]=Et.useState(null),[f,u]=Et.useState(null),m=X(b=>{b!==null&&u(b)}),g=Et.useRef(null);q(()=>{if(n===null){g.current&&(g.current=null,u(null),c(null));return}let b=(n&&(Im(n)?n:n.current))??l??document.body;if(b==null){g.current&&(g.current=null,u(null),c(null));return}g.current!==b&&(g.current=b,u(null),c(b))},[n,l]);let h=ce("div",o,{ref:[t,m],props:[{id:i,[IX]:""},r]}),v=p&&h?e1.createPortal(h,p):null;return{node:f,nodeId:Et.isValidElement(h)?h.props.id:void 0,subtree:v}}var Et,e1,Ya,wP,t1,IX,Np,sg=d(()=>{"use strict";"use client";Et=a(L(),1),e1=a(hr(),1);wt();Yr();Ua();fp();Le();ot();It();$w();tg();Ct();kt();Tp();ze();qa();Ya=a(S(),1),wP=Et.createContext(null),t1=()=>Et.useContext(wP),IX=Jr("portal");Np=Et.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:l,portalOwnerRole:p,...c}=t,{node:f,nodeId:u,subtree:m}=ig({container:l,ref:n,componentProps:t,elementProps:c}),g=Et.useRef(null),h=Et.useRef(null),v=Et.useRef(null),b=Et.useRef(null),[y,x]=Et.useState(null),R=Et.useRef(!1),w=y?.modal,_=y?.open,k=!!y&&!y.modal&&y.open&&!!f;Et.useEffect(()=>{if(!f||w)return;function N(I){f&&I.relatedTarget&&Ga(I)&&(I.type==="focusin"?R.current&&(Kw(f),R.current=!1):(dP(f),R.current=!0))}return In(Ne(f,"focusin",N,!0),Ne(f,"focusout",N,!0))},[f,w]),q(()=>{!f||_!==!0||!R.current||(Kw(f),R.current=!1)},[_,f]);let E=Et.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:h,beforeInsideRef:v,afterInsideRef:b,portalNode:f,setFocusManagerState:x}),[f]);return(0,Ya.jsxs)(Et.Fragment,{children:[m,(0,Ya.jsxs)(wP.Provider,{value:E,children:[k&&f&&(0,Ya.jsx)(fc,{"data-type":"outside",ref:g,onFocus:N=>{if(Ga(N,f))v.current?.focus();else{let I=y?y.domReference:null;eg(I)?.focus()}}}),k&&f&&(0,Ya.jsx)("span",{role:p,"aria-owns":u,style:vP}),f&&e1.createPortal(s,f),k&&f&&(0,Ya.jsx)(fc,{"data-type":"outside",ref:h,onFocus:N=>{if(Ga(N,f))b.current?.focus();else{let I=y?y.domReference:null;Qm(I)?.focus(),y?.closeOnFocusOut&&y?.onOpenChange(!1,me(re.focusOut,N.nativeEvent))}}})]})]})})});function _P(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var SP=d(()=>{"use strict"});var Ka,NX,MX,AX,Ds,$o,zi=d(()=>{"use strict";"use client";Ka=a(L(),1),NX=a(S(),1),MX=Ka.createContext(null),AX=Ka.createContext(null),Ds=()=>Ka.useContext(MX)?.id||null,$o=e=>{let t=Ka.useContext(AX);return e??t}});function OX(e,t){let n=qe(at(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Kr(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function n1(){Vs=Vs.filter(e=>e.deref()?.isConnected)}function CP(e){n1(),e&&Yt(e)!=="body"&&(Vs.push(new WeakRef(e)),Vs.length>RP&&(Vs=Vs.slice(-RP)))}function kP(){return n1(),Vs[Vs.length-1]?.deref()}function LX(e){return e?Jm(e)?e:Ep(e)[0]||e:null}function EP(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=Yw(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Jm(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Ap(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:p=!0,closeOnFocusOut:c=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:h,getInsideElements:v}=e,b=t.useState("open"),y=t.useState("domReferenceElement"),x=t.useState("floatingElement"),{events:R,dataRef:w}=t.context,_=X(()=>w.current.floatingContext?.nodeId),k=r===!1,E=wp(y)&&k,N=ut(r),I=ut(i),M=ut(s),C=ut(f),P=ut(b),T=$o(h),O=t1(),A=vn.useRef(!1),V=vn.useRef(!1),j=vn.useRef(!1),B=vn.useRef(null),H=vn.useRef(""),F=vn.useRef(""),U=vn.useRef(null),W=vn.useRef(null),$=oo(U,g,O?.beforeInsideRef),z=oo(W,O?.afterInsideRef),Y=ht(),J=ht(),Q=jn(),he=O!=null,oe=ja(x),be=X((ee=oe)=>ee?Ep(ee):[]),Se=X(()=>v?.().filter(ee=>ee!=null)??[]);vn.useEffect(()=>{if(o||!p)return;function ee(ae){ae.key==="Tab"&&ue(oe,sn(Ie(oe)))&&be().length===0&&!E&&ao(ae)}let xe=Ie(oe);return Ne(xe,"keydown",ee)},[o,oe,p,E,be]),vn.useEffect(()=>{if(o||!b)return;let ee=Ie(oe);function xe(){j.current=!1}function ae(Je){let de=at(Je),Ve=Se(),ne=ue(x,de)||ue(y,de)||ue(O?.portalNode,de)||Ve.some(Ae=>Ae===de||ue(Ae,de));j.current=!ne,F.current=Je.pointerType||"keyboard",yr(de,`[${rg}]`)&&(V.current=!0,J.start(0,()=>{V.current=!1}))}function Ee(){F.current="keyboard"}return In(Ne(ee,"pointerdown",ae,!0),Ne(ee,"pointerup",xe,!0),Ne(ee,"pointercancel",xe,!0),Ne(ee,"keydown",Ee,!0),xe)},[o,x,y,oe,b,O,J,Se]),vn.useEffect(()=>{if(o||!c)return;let ee=Ie(oe);function xe(){V.current=!0,J.start(0,()=>{V.current=!1})}function ae(Ve){let ne=at(Ve);Jm(ne)&&(B.current=ne)}function Ee(Ve){let ne=Ve.relatedTarget,Ae=Ve.currentTarget,Qe=at(Ve);p&&ne==null&&Qe!=null&&ue(x,Qe)&&CP(Qe),queueMicrotask(()=>{let dt=_(),G=t.context.triggerElements,Z=Se(),Oe=ne?.hasAttribute(Jr("focus-guard"))&&[U.current,W.current,O?.beforeInsideRef.current,O?.afterInsideRef.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,xr(m),xr(u)].includes(ne),ie=!(ue(y,ne)||ue(x,ne)||ue(ne,x)||ue(O?.portalNode,ne)||Z.some(fe=>fe===ne||ue(fe,ne))||G.hasMatchingElement(fe=>ue(fe,ne))||Oe||T&&(Wo(T.nodesRef.current,dt).find(fe=>ue(fe.context?.elements.floating,ne)||ue(fe.context?.elements.domReference,ne))||Xw(T.nodesRef.current,dt).find(fe=>[fe.context?.elements.floating,ja(fe.context?.elements.floating)].includes(ne)||fe.context?.elements.domReference===ne)));if(Ae===y&&oe&&EP(oe),l&&Ae!==y&&!$a(Qe)&&sn(ee)===ee.body){if(je(oe)&&(oe.focus(),l==="popup")){Q.request(()=>{oe.focus()});return}let fe=be(),Ot=B.current,yt=(Ot&&fe.includes(Ot)?Ot:null)||fe[fe.length-1]||oe;je(yt)&&yt.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(E||!p)&&ne&&ie&&!V.current&&(E||ne!==kP())&&(A.current=!0,t.setOpen(!1,me(re.focusOut,Ve)))})}function Je(){j.current||(w.current.insideReactTree=!0,Y.start(0,()=>{w.current.insideReactTree=!1}))}let de=je(y)?y:null;if(!(!x&&!de))return In(de&&Ne(de,"focusout",Ee),de&&Ne(de,"pointerdown",xe),x&&Ne(x,"focusin",ae),x&&Ne(x,"focusout",Ee),x&&O&&Ne(x,"focusout",Je,!0))},[o,y,x,oe,p,T,O,t,c,l,be,E,_,w,Y,J,Q,u,m,Se]),vn.useEffect(()=>{if(o||!x||!b)return;let ee=Array.from(O?.portalNode?.querySelectorAll(`[${Jr("portal")}]`)||[]),ae=(T?Xw(T.nodesRef.current,_()):[]).find(Ae=>wp(Ae.context?.elements.domReference||null))?.context?.elements.domReference,Je=[...[x,...ee,U.current,W.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,...Se()],ae,xr(m),xr(u),E?y:null].filter(Ae=>Ae!=null),de=Qw(Je,{ariaHidden:p||E,mark:!1}),Ve=[x,...ee].filter(Ae=>Ae!=null),ne=Qw(Ve);return()=>{ne(),de()}},[b,o,y,x,p,O,E,T,_,u,m,Se]),q(()=>{if(!b||o||!je(oe))return;H.current="",F.current="";let ee=Ie(oe),xe=sn(ee);queueMicrotask(()=>{let ae=N.current,Ee=typeof ae=="function"?ae(C.current||""):ae;if(Ee===void 0||Ee===!1||ue(oe,xe))return;let de=null,Ve=()=>(de==null&&(de=be(oe)),de[0]||oe),ne;Ee===!0||Ee===null?ne=Ve():ne=xr(Ee),ne=ne||Ve();let Ae=ue(oe,sn(ee)),Qe=w.current.openEvent,dt=Qe?.type==="mousedown"&&Kr(Qe);bc(ne,{sync:dt,preventScroll:ne===oe,shouldFocus(){if(!P.current)return!1;if(Ae)return!0;let G=sn(ee);return!(G!==ne&&ue(oe,G))}})})},[o,b,oe,be,N,C,P,w]);let le=vn.useRef(null);q(()=>{if(o||!oe){le.current=null;return}le.current&&(le.current.cancelled=!0,le.current=null);let ee=Ie(oe),xe=sn(ee),ae=C.current==null;CP(xe);function Ee(de){if(de.open||(H.current=OX(de.nativeEvent,F.current)),(de.reason===re.focusOut&&de.triggerElement?.hasAttribute(Jr("focus-guard"))||de.reason===re.triggerHover&&de.nativeEvent.type==="mouseleave")&&(A.current=!0),de.reason===re.outsidePress)if(de.nested)A.current=!1;else if(Kr(de.nativeEvent)||cc(de.nativeEvent))A.current=!1;else{let Ve=!1;Ie(oe).createElement("div").focus({get preventScroll(){return Ve=!0,!1}}),Ve?A.current=!1:A.current=!0}}R.on("openchange",Ee);function Je(de){let Ve=I.current,ne=typeof Ve=="function"?Ve(de):Ve;if(ne===void 0||ne===!1)return null;ne===null&&(ne=!0);let Ae=y?.isConnected?y:null,Qe=xe?.isConnected&&Yt(xe)!=="body"?xe:null,dt=ae?Qe||Ae:Ae||Qe;return dt||(dt=kP()||null),typeof ne=="boolean"?dt:xr(ne)||dt||null}return()=>{R.off("openchange",Ee);let de=sn(ee),Ve=Se(),ne=ue(x,de)||Ve.some(Z=>Z===de||ue(Z,de))||T&&Wo(T.nodesRef.current,_(),!1).some(Z=>ue(Z.context?.elements.floating,de)),Ae=I.current,Qe=H.current,dt=Je(Qe),G={cancelled:!1};le.current=G,queueMicrotask(()=>{le.current===G&&(le.current=null);let Z=LX(dt),Oe=M.current??typeof Ae!="boolean";if(!G.cancelled&&Ae&&!A.current&&je(Z)&&(!(!Oe&&Z!==de&&de!==ee.body)||ne)){let ie={preventScroll:!0};Qe==="keyboard"&&(ie.focusVisible=!0),Z.focus(ie)}A.current=!1})}},[o,x,oe,I,M,C,R,T,y,_,Se]),q(()=>{if(!ft.engine.webkit||b||!x)return;let ee=sn(Ie(x));!je(ee)||!Di(ee)||ue(x,ee)&&ee.blur()},[b,x]),q(()=>{if(!(o||!O))return O.setFocusManagerState({modal:p,closeOnFocusOut:c,open:b,onOpenChange:t.setOpen,domReference:y}),()=>{O.setFocusManagerState(null)}},[o,O,p,b,t,c,y]),q(()=>{if(!(o||!oe))return EP(oe),()=>{queueMicrotask(n1)}},[o,oe]);let ve=!o&&(p?!E:!0)&&(he||p);return(0,Mp.jsxs)(vn.Fragment,{children:[ve&&(0,Mp.jsx)(fc,{"data-type":"inside",ref:$,onFocus:ee=>{if(p){let xe=be();bc(xe[xe.length-1])}else O?.portalNode&&(A.current=!1,Ga(ee,O.portalNode)?Qm(y)?.focus():xr(m??O.beforeOutsideRef)?.focus())}}),n,ve&&(0,Mp.jsx)(fc,{"data-type":"inside",ref:z,onFocus:ee=>{p?bc(be()[0]):O?.portalNode&&(c&&(A.current=!0),Ga(ee,O.portalNode)?eg(y)?.focus():xr(u??O.afterOutsideRef)?.focus())}})]})}var vn,Mp,RP,Vs,TP=d(()=>{"use strict";"use client";vn=a(L(),1);wt();Yr();Ua();Aa();Ns();ot();Le();Tn();jo();jr();rn();$w();Wn();Uo();tg();hc();gc();Ct();kt();Tp();Zw();hP();sg();zi();qa();sw();Mp=a(S(),1);RP=20,Vs=[]});function Lp(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:p=re.triggerPress}=t,c=e.context.dataRef,f=Op.useRef(void 0),u=jn(),m=ht(),g=Op.useMemo(()=>{function h(b,y,x,R){let w=me(p,y,x);b&&R==="touch"&&l>0?m.start(l,()=>{e.setOpen(!0,w)}):e.setOpen(b,w)}function v(b,y,x){let R=c.current.openEvent,w=e.select("domReferenceElement")!==y;return b&&w||!b||!r?!0:R&&(typeof s=="function"?s():s)?!x(R.type):!1}return{onPointerDown(b){f.current=vo(b.pointerType,!0)&&cc(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let y=f.current,x=b.nativeEvent,R=e.select("open");if(b.button!==0||o==="click"||vo(y,!0)&&i)return;let w=v(R,b.currentTarget,N=>N==="click"||N==="mousedown"),_=at(x),k=Di(_);if(k||y==="virtual"){h(w,x,k?_:b.currentTarget,y);return}let E=b.currentTarget;u.request(()=>{h(w,x,E,y)})},onClick(b){if(o==="mousedown-only")return;let y=f.current;if(o==="mousedown"&&y){f.current=void 0;return}if(vo(y,!0)&&i)return;let x=e.select("open"),R=v(x,b.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");h(R,b.nativeEvent,b.currentTarget,y)},onKeyDown(){f.current=void 0}}},[c,o,i,p,e,s,r,u,m,l]);return Op.useMemo(()=>n?{reference:g}:Ge,[n,g])}var Op,PP=d(()=>{"use strict";"use client";Op=a(L(),1);jr();Tn();It();Wn();Uo();Ct();kt()});function DX(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",p=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,m=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&l&&(o=i.y-t.y),u-=n||0,m-=o||0,(!r||p)&&(u=s&&t.x!=null?t.x:u,m=l&&t.y!=null?t.y:m),r=!0,{width:c,height:f,x:u,y:m,top:m,right:u+c,bottom:m+f,left:u}}}}function IP(e){return e!=null&&e.clientX!=null}function o1(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,p=co.useRef(!1),c=co.useRef(null),[f,u]=co.useState(),[m,g]=co.useState([]),h=X(R=>{e.set("positionReference",R)}),v=X((R,w,_)=>{p.current||l.current.openEvent&&!IP(l.current.openEvent)||e.set("positionReference",DX(_??s,{x:R,y:w,axis:o,dataRef:l,pointerType:f}))}),b=X(R=>{r?c.current||(v(R.clientX,R.clientY,R.currentTarget),g([])):v(R.clientX,R.clientY,R.currentTarget)}),y=vo(f)?i:r;co.useEffect(()=>{if(!n){h(s);return}if(!y)return;function R(){c.current?.(),c.current=null}let w=qe(i);function _(k){let E=at(k);ue(i,E)?R():v(k.clientX,k.clientY)}return!l.current.openEvent||IP(l.current.openEvent)?c.current=Ne(w,"mousemove",_):h(s),R},[y,n,i,l,s,e,v,h,m]),co.useEffect(()=>()=>{e.set("positionReference",null)},[e]),co.useEffect(()=>{n&&!i&&(p.current=!1)},[n,i]),co.useEffect(()=>{!n&&r&&(p.current=!0)},[n,r]);let x=co.useMemo(()=>{function R(w){u(w.pointerType)}return{onPointerDown:R,onPointerEnter:R,onMouseMove:b,onMouseEnter:b}},[b]);return co.useMemo(()=>n?{reference:x,trigger:x}:{},[n,x])}var co,NP=d(()=>{"use strict";"use client";co=a(L(),1);Yr();ot();wt();Wn();Uo()});function VX(){return!1}function HX(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Xa(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=VX,bubbles:l,externalTree:p}=t,c=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:m}=e.context,g=$o(p),h=X(typeof r=="function"?r:()=>!1),v=typeof r=="function"?h:r,b=v!==!1,y=X(()=>i),{escapeKey:x,outsidePress:R}=HX(l),w=Nn.useRef(!1),_=Nn.useRef(!1),k=Nn.useRef(!1),E=Nn.useRef(!1),N=Nn.useRef(!1),I=Nn.useRef(""),M=Nn.useRef(null),C=ht(),P=ht(),T=ht(),O=X(()=>{P.clear(),u.current.insideReactTree=!1}),A=X(z=>{let Y=u.current.floatingContext?.nodeId;return(g?Wo(g.nodesRef.current,Y):[]).some(Q=>Q.context?.open&&!Q.context.dataRef.current[z])}),V=X(z=>Um(z,e.select("floatingElement"))||Um(z,e.select("domReferenceElement"))),j=X(z=>{s()&&e.setOpen(!1,me(re.triggerPress,z.nativeEvent))}),B=X(z=>{if(!c||!n||!o||z.key!=="Escape")return;let Y=VT(z)?z.nativeEvent:z;if(N.current||Y.isComposing||!x&&A("__escapeKeyBubbles"))return;let J=me(re.escapeKey,Y);e.setOpen(!1,J),J.isCanceled||z.preventDefault(),!x&&!J.isPropagationAllowed&&z.stopPropagation()}),H=X(()=>{u.current.insideReactTree=!0,P.start(0,O)}),F=X(z=>{if(!c||!n||z.button!==0)return;let Y=at(z.nativeEvent);ue(e.select("floatingElement"),Y)&&(w.current||(w.current=!0,_.current=!1))}),U=X(z=>{!c||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&w.current&&(_.current=!0)});Nn.useEffect(()=>{function z(Y){Y.open||(E.current=!1)}return m.on("openchange",z),()=>{m.off("openchange",z)}},[m]),Nn.useEffect(()=>O,[O]),Nn.useEffect(()=>{if(!c||!n)return c||(E.current=!1,N.current=!1,I.current="",M.current=null),O;u.current.__escapeKeyBubbles=x,u.current.__outsidePressBubbles=R;let z=new Un,Y=Ie(f);function J(){T.clear(),N.current=!0}function Q(){N.current=!0,T.start(ft.engine.webkit?5:0,()=>{N.current=!1})}function he(){k.current=!0,z.start(0,()=>{k.current=!1})}function oe(){w.current=!1,_.current=!1}function be(){let G=I.current,Z=G==="pen"||!G?"mouse":G,Oe=y(),ie=typeof Oe=="function"?Oe():Oe;return typeof ie=="string"?ie:ie[Z]}function Se(G){let Z=be();return Z==="intentional"&&G.type!=="click"||Z==="sloppy"&&G.type==="click"}function le(G){let Z=u.current.floatingContext?.nodeId,Oe=g&&Wo(g.nodesRef.current,Z).some(ie=>Um(G,ie.context?.elements.floating));return V(G)||Oe}function ve(G){if(Se(G)){G.type!=="click"&&!V(G)&&(z.clear(),k.current=!1),O();return}if(u.current.insideReactTree){O();return}let Z=at(G),Oe=`[${Jr("inert")}]`,ie=De(Z)?Z.getRootNode():null,fe=Array.from((xo(ie)?ie:Ie(e.select("floatingElement"))).querySelectorAll(Oe)),Ot=e.context.triggerElements;if(Z&&(Ot.hasElement(Z)||Ot.hasMatchingElement(lt=>ue(lt,Z))))return;let yt=De(Z)?Z:null;for(;yt&&!qr(yt);){let lt=$r(yt);if(qr(lt)||!De(lt))break;yt=lt}if(!(fe.length&&De(Z)&&!UT(Z)&&!ue(Z,e.select("floatingElement"))&&fe.every(lt=>!ue(yt,lt)))){if(je(Z)&&!("touches"in G)){let lt=qr(Z),Gt=on(Z),hn=/auto|scroll/,pe=lt||hn.test(Gt.overflowX),et=lt||hn.test(Gt.overflowY),tt=pe&&Z.clientWidth>0&&Z.scrollWidth>Z.clientWidth,bn=et&&Z.clientHeight>0&&Z.scrollHeight>Z.clientHeight,eo=Gt.direction==="rtl",to=bn&&(eo?G.offsetX<=Z.offsetWidth-Z.clientWidth:G.offsetX>Z.clientWidth),Lt=tt&&G.offsetY>Z.clientHeight;if(to||Lt)return}if(!le(G)){if(be()==="intentional"){if(G.detail!==0&&!Kr(G)&&!E.current)return;if(k.current){z.clear(),k.current=!1;return}}typeof v=="function"&&!v(G)||A("__outsidePressBubbles")||(e.setOpen(!1,me(re.outsidePress,G)),O())}}}function ee(G){be()!=="sloppy"||G.pointerType==="touch"||!e.select("open")||!n||V(G)||ve(G)}function xe(G){if(be()!=="sloppy"||!e.select("open")||!n||V(G))return;let Z=G.touches[0];Z&&(M.current={startTime:Date.now(),startX:Z.clientX,startY:Z.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},C.start(1e3,()=>{M.current&&(M.current.dismissOnTouchEnd=!1,M.current.dismissOnMouseDown=!1)}))}function ae(G,Z){let Oe=at(G);if(!Oe)return;let ie=Ne(Oe,G.type,()=>{Z(G),ie()})}function Ee(G){I.current="touch",ae(G,xe)}function Je(G){C.clear(),G.type==="pointerdown"&&(G.button===0&&(E.current=!0),I.current=G.pointerType),!(G.type==="mousedown"&&M.current&&!M.current.dismissOnMouseDown)&&ae(G,Z=>{Z.type==="pointerdown"?ee(Z):ve(Z)})}function de(G){if(G.type==="pointercancel"&&(E.current=!1),!w.current)return;let Z=_.current;if(oe(),be()==="intentional"){if(G.type==="pointercancel"){Z&&he();return}if(!le(G)){if(Z){he();return}typeof v=="function"&&!v(G)||(z.clear(),k.current=!0,O())}}}function Ve(G){if(be()!=="sloppy"||!M.current||V(G))return;let Z=G.touches[0];if(!Z)return;let Oe=Math.abs(Z.clientX-M.current.startX),ie=Math.abs(Z.clientY-M.current.startY),fe=Math.sqrt(Oe*Oe+ie*ie);fe>5&&(M.current.dismissOnTouchEnd=!0),fe>10&&(ve(G),C.clear(),M.current=null)}function ne(G){ae(G,Ve)}function Ae(G){be()!=="sloppy"||!M.current||V(G)||(M.current.dismissOnTouchEnd&&ve(G),C.clear(),M.current=null)}function Qe(G){ae(G,Ae)}let dt=In(o&&In(Ne(Y,"keydown",B),Ne(Y,"compositionstart",J),Ne(Y,"compositionend",Q)),b&&In(Ne(Y,"click",Je,!0),Ne(Y,"pointerdown",Je,!0),Ne(Y,"pointerup",de,!0),Ne(Y,"pointercancel",de,!0),Ne(Y,"mousedown",Je,!0),Ne(Y,"mouseup",de,!0),Ne(Y,"touchstart",Ee,{capture:!0,passive:!0}),Ne(Y,"touchmove",ne,{capture:!0,passive:!0}),Ne(Y,"touchend",Qe,{capture:!0,passive:!0})));return()=>{dt(),z.clear(),oe(),k.current=!1}},[u,f,o,b,v,c,n,x,R,B,O,y,A,V,g,e,C,T]);let W=Nn.useMemo(()=>({onKeyDown:B,onPointerDown:j,onClick:j}),[B,j]),$=Nn.useMemo(()=>({onKeyDown:B,onPointerDown:U,onMouseDown:U,onClickCapture:H,onMouseDownCapture(z){H(),F(z)},onPointerDownCapture(z){H(),F(z)},onMouseUpCapture:H,onTouchEndCapture:H,onTouchMoveCapture:H}),[B,H,F,U]);return Nn.useMemo(()=>n?{reference:W,floating:$,trigger:W}:{},[n,W,$])}var Nn,MP=d(()=>{"use strict";"use client";Nn=a(L(),1);Yr();Ua();rn();ot();Tn();wt();jo();zi();Ct();kt();Tp();Wn();Uo();hc()});var AP=d(()=>{"use strict"});var xc,ag=d(()=>{"use strict";tn();Ct();kt();xc=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(Ke(99,this.componentName,t,this.componentName));n.setOpen(!0,me(re.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,me(re.imperativeAction))}}});function OP(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),p=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),q(()=>{let u={open:l,floatingId:r,referenceElement:p,floatingElement:c};De(p)&&(u.domReferenceElement=p),o.state.positionReference===o.state.referenceElement&&(u.positionReference=p),o.update(u)},[l,r,p,c,o]),o.context.onOpenChange=f,o.context.nested=i,o}var LP=d(()=>{"use strict";"use client";Le();wt()});function lg(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=X(r),{mounted:p,setMounted:c,transitionStatus:f}=Ur(t,!1,!1,s),u=t?!1:o;q(()=>{t&&l(!1)},[t,l]);let m=r1.useRef(p),g=r1.useRef(!1),h=Em(),v=()=>{m.current=!1,c(!1),i()};q(()=>{m.current=p,g.current&&(g.current=!1,!t&&p&&v())});let b=X(()=>{if(m.current){if(t){g.current=!0,h();return}v()}});return ro({enabled:p&&!t&&!u,open:t,ref:n,onComplete(){t||b()}}),{mounted:p,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:b}}var r1,i1=d(()=>{"use strict";"use client";r1=a(L(),1);ot();Le();bw();ic();Ts()});function HP(e){return t=>t==="touch"?e.current:!0}function cg(e,t=!1){let n=Ps(),o=Ds()!=null,r=st(()=>e(n,o)).current;return OP({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function dg({handle:e,store:t}){return q(()=>e.attachStore(t),[e,t]),null}function DP(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function FX(e,t){let n=s1.useRef(null);return X(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),DP(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),DP(t))})}function a1(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function l1(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function FP(e,t,n,o={}){let r=n.reason,i=r===re.triggerHover,s=t&&r===re.triggerFocus,l=!t&&(r===re.triggerPress||r===re.escapeKey),p=l1(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let f=a1(e.state,t,n.trigger,p()),u={...o.extraState,...f};s?u.instantType="focus":l?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?VP.flushSync(c):c()}function pg(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=FX(e,n),s=X(p=>{let c=n.select("open"),f=n.select("activeTriggerId");if(f===e){let u={activeTriggerElement:p,...c?o:null};n.update(u);return}if(f==null&&c&&!n.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:p,...o};n.update(u)}}),l=X(p=>{i(p),p&&s(p)});return q(()=>(l(t.current),()=>l(null)),[l,t,n,e]),q(()=>{if(r){let p={activeTriggerElement:t.current,...o};n.update(p)}},[r,n,t,...Object.values(o)]),{registerTrigger:l,isMountedByThisTrigger:r}}function ug(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=s1.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");q(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let p=e.context.triggerElements.size,c={};e.state.triggerCount!==p&&(c.triggerCount=p);let f=e.select("activeTriggerId"),u=null;if(f){let m=e.context.triggerElements.getById(f);if(m)o.current=f,m!==e.state.activeTriggerElement&&(c.activeTriggerElement=m);else{for(let[g,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g;break}c.activeTriggerId===void 0&&(o.current===f?u=f:o.current=null)}}else o.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&p===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,h]=m.value;c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),u&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let m=me(re.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,n])}function fg(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=lg({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return st(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function mg(e,t){e.useSyncedValues(t),q(()=>()=>{e.update({activeTriggerProps:Ge,inactiveTriggerProps:Ge,popupProps:Ge})},[e])}function BP(e,t){q(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),q(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var s1,VP,yc,c1=d(()=>{"use strict";"use client";s1=a(L(),1),VP=a(hr(),1);It();fp();ot();Le();En();Bm();zi();LP();i1();Ct();kt();yc={tabIndex:-1,[bp]:""}});var Qr,zP=d(()=>{"use strict";Qr=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var jP=d(()=>{"use strict"});function Dp(){return{s:jX,v:void 0,o:null,p:null}}function UX(e){return e instanceof WP?e.deref():e}function WX(e,t={}){let n=Dp(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,p,c=0,f=!1;function u(){l>=r&&(s=n,n=Dp(),l=0)}function m(){let g=n,{length:h}=arguments;for(let y=0,x=h;y<x;y++){let R=arguments[y];if(typeof R=="function"||typeof R=="object"&&R!==null){let w=g.o;w===null&&(g.o=w=new WeakMap);let _=w.get(R);_===void 0?(g=Dp(),w.set(R,g)):g=_}else{let w=g.p;w===null&&(g.p=w=new Map);let _=w.get(R);_===void 0?(g=Dp(),w.set(R,g),l++):g=_}}if(g.s===gg)return g.v;if(s!==null){let y=s;for(let x=0,R=h;x<R;x++){let w=arguments[x],_;if(typeof w=="function"||typeof w=="object"&&w!==null){let k=y.o;_=k!==null?k.get(w):void 0}else{let k=y.p;_=k!==null?k.get(w):void 0}if(_===void 0){y=null;break}y=_}if(y!==null&&y.s===gg){let x=g;return x.s=gg,x.v=y.v,u(),y.v}}let v=g,b=e.apply(null,arguments);if(c++,o){let y=UX(p);y!=null&&o(y,b)&&(b=y,c!==0&&c--),p=typeof b=="object"&&b!==null||typeof b=="function"?new WP(b):b}return v.s=gg,v.v=b,i&&u(),b}return m.clearCache=()=>{n=Dp(),s=null,l=0,m.resetResultsCount()},m.resultsCount=()=>c,m.resetResultsCount=()=>{c=0},m}function $X(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function GX(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function qX(e){let t=Array.isArray(e[0])?e[0]:e;return GX(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function $P(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,l,p={},c=r.pop();typeof c=="object"&&(p=c,c=r.pop()),$X(c,`createSelector expects an output function after the inputs, but received: [${typeof c}]`);let f={...n,...p},{memoize:u,memoizeOptions:m=[],argsMemoize:g=WX,argsMemoizeOptions:h=[]}=f,v=UP(m),b=UP(h),y=qX(r),x=u(function(){return i++,c.apply(null,arguments)},...v),R=!0,w=g(function(){s++;let{length:k}=y,E=new Array(k);for(let N=0;N<k;N++)E[N]=y[N].apply(null,arguments);return l=x.apply(null,E),l},...b);return Object.assign(w,{resultFunc:c,memoizedResultFunc:x,dependencies:y,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:g})};return Object.assign(o,{withTypes:()=>o}),o}function YX(e){let t;return{get(n){return t&&e(t.key,n)?t.value:d1},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function KX(e,t){let n=[];function o(l){let p=n.findIndex(c=>t(c.key,l));if(p>-1){let c=n[p];return p>0&&(n.splice(p,1),n.unshift(c)),c.value}return d1}function r(l,p){n.unshift({key:l,value:p}),n.length>e&&n.pop()}function i(l,p){let c=n,{length:f}=c;for(let u=0;u<f;u++){let m=c[u];if(p(m.value,l))return m}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function ZX(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function p1(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=XX,maxSize:r=1,resultEqualityCheck:i}=n,s=ZX(o),l=0,p=r<=1?YX(s):KX(r,s);function c(){let f=p.get(arguments);if(f===d1){if(f=e.apply(null,arguments),l++,i){let u=p.findMatchingEntry(f,i);u&&(f=u.value,l!==0&&l--)}p.put(arguments,f)}return f}return c.clearCache=()=>{p.clear(),c.resetResultsCount()},c.resultsCount=()=>l,c.resetResultsCount=()=>{l=0},c}var BX,zX,WP,jX,gg,d1,UP,XX,u1=d(()=>{"use strict";BX=class{constructor(e){this.value=e}deref(){return this.value}},zX=()=>typeof WeakRef>"u"?BX:WeakRef,WP=zX(),jX=0,gg=1;d1=Symbol("NOT_FOUND");UP=e=>Array.isArray(e)?e:[e];XX=(e,t)=>e===t});var GP=d(()=>{"use strict";u1()});var qP,JX,QX,Pme,YP=d(()=>{"use strict";tn();u1();GP();qP={maxSize:1,equalityCheck:Object.is},JX=$P({memoize:p1,memoizeOptions:qP}),QX=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...qP,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],l=o.length===1?[u=>u,s]:o,p=l.length-1,c=s.length===0?0:s.length-p;if(c<0||c>3)throw new Error(Ke(2));return(u,m,g,h)=>{let v=u.__cacheKey__;v||(v={id:i},u.__cacheKey__=v,i+=1);let b=r.get(v);if(!b){let y=l,x=[void 0,void 0,void 0];switch(c){case 0:break;case 1:{y=[...l.slice(0,-1),()=>x[0],s];break}case 2:{y=[...l.slice(0,-1),()=>x[0],()=>x[1],s];break}default:{y=[...l.slice(0,-1),()=>x[0],()=>x[1],()=>x[2],s];break}}n&&(y=[...y,n]),b=JX(...y),b.selectorArgs=x,r.set(v,b)}switch(c){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=g;case 1:b.selectorArgs[0]=m;case 0:default:}switch(c){case 0:return b(u);case 1:return b(u,m);case 2:return b(u,m,g);default:return b(u,m,g,h)}}}},Pme=QX()});var XP=pt(KP=>{"use strict";var vc=L();function eZ(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var tZ=typeof Object.is=="function"?Object.is:eZ,nZ=vc.useState,oZ=vc.useEffect,rZ=vc.useLayoutEffect,iZ=vc.useDebugValue;function sZ(e,t){var n=t(),o=nZ({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return rZ(function(){r.value=n,r.getSnapshot=t,f1(r)&&i({inst:r})},[e,n,t]),oZ(function(){return f1(r)&&i({inst:r}),e(function(){f1(r)&&i({inst:r})})},[e]),iZ(n),n}function f1(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!tZ(e,n)}catch{return!0}}function aZ(e,t){return t()}var lZ=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?aZ:sZ;KP.useSyncExternalStore=vc.useSyncExternalStore!==void 0?vc.useSyncExternalStore:lZ});var Vp=pt((Mme,ZP)=>{"use strict";ZP.exports=XP()});var QP=pt(JP=>{"use strict";var hg=L(),cZ=Vp();function dZ(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var pZ=typeof Object.is=="function"?Object.is:dZ,uZ=cZ.useSyncExternalStore,fZ=hg.useRef,mZ=hg.useEffect,gZ=hg.useMemo,hZ=hg.useDebugValue;JP.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=fZ(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=gZ(function(){function p(g){if(!c){if(c=!0,f=g,g=o(g),r!==void 0&&s.hasValue){var h=s.value;if(r(h,g))return u=h}return u=g}if(h=u,pZ(f,g))return h;var v=o(g);return r!==void 0&&r(h,v)?(f=g,h):(f=g,u=v)}var c=!1,f,u,m=n===void 0?null:n;return[function(){return p(t())},m===null?void 0:function(){return p(m())}]},[t,n,o,r]);var l=uZ(e,i[0],i[1]);return mZ(function(){s.hasValue=!0,s.value=l},[l]),hZ(l),l}});var tI=pt((Ome,eI)=>{"use strict";eI.exports=QP()});function oI(){return g1}function rI(e){m1.push(e)}function Hp(e){let t=(n,o)=>{let r=st(bZ).current,i;try{g1=r;for(let s of m1)s.before(r);i=e(n,o);for(let s of m1)s.after(r);r.didInitialize=!0}finally{g1=void 0}return i};return t.displayName=e.displayName||e.name,t}function bg(e){return nI.forwardRef(Hp(e))}function bZ(){return{didInitialize:!1}}var nI,m1,g1,wc=d(()=>{"use strict";nI=a(L(),1);En();m1=[]});function xg(e,t,n,o,r){return yZ(e,t,n,o,r)}function vZ(e,t,n,o,r){let i=iI.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,h1.useSyncExternalStore)(e.subscribe,i,i)}function wZ(e,t,n,o,r){let i=oI();if(!i)return vZ(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,n)||!Object.is(l.a2,o)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=n,l.a2=o,l.a3=r,l.value=t(e.getSnapshot(),n,o,r))):(l={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(l)),l.value}function _Z(e,t,n,o,r){return(0,sI.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var iI,h1,sI,xZ,yZ,yg=d(()=>{"use strict";iI=a(L(),1),h1=a(Vp(),1),sI=a(tI(),1);gm();wc();xZ=nc(19),yZ=xZ?wZ:_Z;rI({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,h1.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var vg,b1=d(()=>{"use strict";yg();vg=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return xg(this,t,n,o,r)}}});var Za,Go,aI=d(()=>{"use strict";"use client";Za=a(L(),1);b1();yg();ot();Le();It();Go=class extends vg{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){Za.useDebugValue(t);let o=this;q(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;q(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);q(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){Za.useDebugValue(t);let o=this,r=n!==void 0;q(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return Za.useDebugValue(t),xg(this,this.selectors[t],n,o,r)}useContextCallback(t,n){Za.useDebugValue(t);let o=X(n??$e);this.context[t]=o}useStateSetter(t){let n=Za.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let l=r;r=s,n(s,l,this)}})}}});var wg,SZ,RZ,lI,cI=d(()=>{"use strict";"use client";wg=a(L(),1),SZ=a(hr(),1),RZ=a(Vp(),1),lI=a(S(),1)});var _c=d(()=>{"use strict";jP();YP();yg();b1();aI();cI()});var ji=d(()=>{"use strict";Wn();hc();Uo();gc();tg()});var CZ,Sc,x1=d(()=>{"use strict";_c();SP();ji();CZ={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Sc=class extends Go{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:_P(),nested:o,triggerElements:i},CZ),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&HT(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function Sg(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Sc({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Ge,inactiveTriggerProps:Ge,popupProps:Ge}}function pI(e,t){return t!==void 0&&_g(e)&&Fp(e)===t}function kZ(e,t){return pI(e,t)?!0:t!==void 0&&_g(e)&&Fp(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Fp,_g,dI,Rg,uI=d(()=>{"use strict";It();x1();Fp=e=>e.triggerIdProp??e.activeTriggerId,_g=e=>e.openProp??e.open,dI=e=>(e.popupElement?.id??e.floatingId)||void 0;Rg={open:_g,mounted:e=>e.mounted,transitionStatus:e=>_g(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Fp,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:dI,isTriggerActive:(e,t)=>t!==void 0&&Fp(e)===t,isOpenedByTrigger:(e,t)=>pI(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Fp(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>kZ(e,t)?dI(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function Cg(e){let t=y1.useCallback(o=>e===void 0?$e:e.subscribeStore(o),[e]),n=y1.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,fI.useSyncExternalStore)(t,n,()=>e?.serverStore)}var y1,fI,mI=d(()=>{"use strict";"use client";y1=a(L(),1),fI=a(Vp(),1);It()});var qo=d(()=>{"use strict";AP();ag();c1();zP();uI();mI()});function v1(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Ps(),i=Ds()!=null,s=st(()=>new Sc({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new Qr,floatingId:r,syncOnly:!1,nested:i})).current;return q(()=>{let l={open:t,floatingId:r};o.reference!==void 0&&(l.referenceElement=o.reference,l.domReferenceElement=De(o.reference)?o.reference:null),o.floating!==void 0&&(l.floatingElement=o.floating),s.update(l)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var gI=d(()=>{"use strict";"use client";wt();fp();Le();En();qo();zi();x1()});function _1(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=ei.useRef(!1),l=ei.useRef(null),p=ei.useRef(!0),c=ht();ei.useEffect(()=>{let u=e.select("domReferenceElement");if(!n)return;let m=qe(u);function g(){let b=e.select("domReferenceElement");!e.select("open")&&je(b)&&b===sn(Ie(b))&&(s.current=!0,l.current=b)}function h(){p.current=!0}function v(){p.current=!1}return In(Ne(m,"blur",g),w1&&Ne(m,"keydown",h,!0),w1&&Ne(m,"pointerdown",v,!0))},[e,n]),ei.useEffect(()=>{if(!n)return;function u(m){if(m.reason===re.triggerPress||m.reason===re.escapeKey){let g=e.select("domReferenceElement");De(g)&&(l.current=g,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,n,e]);let f=ei.useMemo(()=>{function u(){s.current=!1,l.current=null}return{onMouseLeave(){u()},onFocus(m){let g=m.currentTarget;if(s.current){if(l.current===g)return;u()}let h=at(m.nativeEvent);if(De(h)){if(w1&&!m.relatedTarget){if(!p.current&&!Di(h))return}else if(!WT(h))return}let v=Ms(m.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:y}=m;if(e.select("open")&&v||!o){e.setOpen(!0,me(re.triggerFocus,b,y));return}c.start(o,()=>{s.current||e.setOpen(!0,me(re.triggerFocus,b,y))})},onBlur(m){u();let g=m.relatedTarget,h=m.nativeEvent,v=De(g)&&g.hasAttribute(Jr("focus-guard"))&&g.getAttribute("data-type")==="outside";c.start(0,()=>{let b=e.select("domReferenceElement"),y=sn(Ie(b));!g&&y===b||ue(i.current.floatingContext?.refs.floating.current,y)||ue(b,y)||v||Ms(g??y,e.context.triggerElements)||e.setOpen(!1,me(re.triggerFocus,h))})}}},[i,o,e,c]);return ei.useMemo(()=>n?{reference:f,trigger:f}:{},[n,f])}var ei,w1,hI=d(()=>{"use strict";"use client";ei=a(L(),1);Yr();jo();Ua();rn();Tn();wt();Tp();Wn();Ct();kt();w1=ft.os.mac&&ft.engine.webkit});function Rc(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&kg.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),kg.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function Eg(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=kg.get(n);i&&i!==e&&Rc(i),Rc(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,kg.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Cc(e){let t=e.context.dataRef.current,n=st(()=>t.hoverInteractionState??S1.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),oc(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var S1,kg,Tg=d(()=>{"use strict";"use client";bm();En();Tn();ji();S1=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new Un;restTimeout=new Un;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},kg=new WeakMap});function C1(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:p}=e.context,c=$o(),f=Ds(),u=Cc(e),m=ht(),g=X(()=>Wm(p.current.openEvent?.type,u.interactedInside)),h=X(()=>$T(p.current.openEvent?.type)),v=X(()=>{Rc(u)});q(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,v())},[i,u,v]),R1.useEffect(()=>v,[v]),q(()=>{if(n&&i&&u.handleCloseOptions?.blockPointerEvents&&h()&&De(l)&&s){let b=l,y=s,x=Ie(s),R=c?.nodesRef.current.find(E=>E.id===f)?.context?.elements.floating;R&&(R.style.pointerEvents="");let w=u.pointerEventsScopeElement!==y?u.pointerEventsScopeElement:null,_=R!==y?R:null,k=u.handleCloseOptions?.getScope?.()??w??_??yr(b,"[data-rootownerid]")??x.body;return Eg(u,{scopeElement:k,referenceElement:b,floatingElement:y}),()=>{v()}}},[n,i,l,s,u,h,c,f,v]),R1.useEffect(()=>{if(!n)return;function b(){return!!(c&&f&&Wo(c.nodesRef.current,f).length>0)}function y(E){let N=wr(o,"close",u.pointerType),I=()=>{e.setOpen(!1,me(re.triggerHover,E)),c?.events.emit("floating.closed",E)};N?u.openChangeTimeout.start(N,I):(u.openChangeTimeout.clear(),I())}function x(E){let N=at(E);if(!zw(N)){u.interactedInside=!1;return}u.interactedInside=yr(N,"[aria-haspopup]")!=null}function R(){u.openChangeTimeout.clear(),m.clear(),c?.events.off("floating.closed",_),v()}function w(E){if(b()&&c){c.events.on("floating.closed",_);return}if(Ms(E.relatedTarget,e.context.triggerElements))return;let N=p.current.floatingContext?.nodeId??r,I=E.relatedTarget;if(!(c&&N&&De(I)&&Wo(c.nodesRef.current,N,!1).some(C=>ue(C.context?.elements.floating,I)))){if(u.handler){u.handler(E);return}v(),h()&&!g()&&y(E)}}function _(E){!c||!f||b()||m.start(0,()=>{c.events.off("floating.closed",_),e.setOpen(!1,me(re.triggerHover,E)),c.events.emit("floating.closed",E)})}let k=s;return In(k&&Ne(k,"mouseenter",R),k&&Ne(k,"mouseleave",w),k&&Ne(k,"pointerdown",x,!0),()=>{c?.events.off("floating.closed",_)})},[n,s,e,p,o,r,h,g,v,u,c,f,m])}var R1,bI=d(()=>{"use strict";"use client";R1=a(L(),1);Yr();Ua();Le();rn();ot();Tn();wt();Ct();kt();zi();Wn();hc();Tg();_p()});function k1(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:p=EZ,externalTree:c,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:m,shouldOpen:g,guardStaleOpen:h=!1}=t,{dataRef:v,events:b}=e.context,y=$o(c),x=Cc(e),R=Hs.useRef(!1),w=ut(r),_=ut(o),k=ut(s),E=ut(n),N=ut(g),I=ut(m),M=X(()=>Wm(v.current.openEvent?.type,x.interactedInside)),C=X(()=>N.current?.()!==!1),P=X((A,V,j)=>{let B=e.context.triggerElements;if(B.hasElement(V))return!A||!ue(A,V);if(!De(j))return!1;let H=j;return B.hasMatchingElement(F=>ue(F,H))&&(!A||!ue(A,H))}),T=X(()=>{if(!x.handler)return;Ie(e.select("domReferenceElement")).removeEventListener("mousemove",x.handler),x.handler=void 0}),O=X(()=>{Rc(x)});return f&&(x.handleCloseOptions=r?.__options),Hs.useEffect(()=>T,[T]),Hs.useEffect(()=>{if(!n)return;function A(V){V.open?R.current=!1:(R.current=V.reason===re.triggerHover,T(),x.openChangeTimeout.clear(),x.restTimeout.clear(),x.blockMouseMove=!0,x.restTimeoutPending=!1)}return b.on("openchange",A),()=>{b.off("openchange",A)}},[n,b,x,T]),Hs.useEffect(()=>{if(!n)return;function A(U,W=!0){let $=wr(_.current,"close",x.pointerType);$?x.openChangeTimeout.start($,()=>{e.setOpen(!1,me(re.triggerHover,U)),y?.events.emit("floating.closed",U)}):W&&(x.openChangeTimeout.clear(),e.setOpen(!1,me(re.triggerHover,U)),y?.events.emit("floating.closed",U))}let V=p.current??(f?e.select("domReferenceElement"):null);if(!De(V))return;function j(U){if(x.openChangeTimeout.clear(),x.blockMouseMove=!1,i&&!vo(x.pointerType))return;let W=jw(k.current),$=wr(_.current,"open",x.pointerType),z=at(U),Y=U.currentTarget??null,J=e.select("domReferenceElement"),Q=Y;if(De(z)&&!e.context.triggerElements.hasElement(z)){for(let ae of e.context.triggerElements.elements())if(ue(ae,z)){Q=ae;break}}De(Y)&&De(J)&&!e.context.triggerElements.hasElement(Y)&&ue(Y,J)&&(Q=J);let he=Q==null?!1:P(J,Q,z),oe=e.select("open"),be=I.current?.()??e.select("transitionStatus")==="ending",Se=!oe&&be&&R.current,le=!he&&De(Q)&&De(J)&&ue(J,Q)&&Se,ve=W>0&&!$,ee=he&&(oe||Se)||le,xe=!oe||he;if(ee){C()&&e.setOpen(!0,me(re.triggerHover,U,Q));return}ve||($?x.openChangeTimeout.start($,()=>{xe&&C()&&e.setOpen(!0,me(re.triggerHover,U,Q))}):xe&&C()&&e.setOpen(!0,me(re.triggerHover,U,Q)))}function B(U){if(M()){O();return}T();let W=e.select("domReferenceElement"),$=Ie(W);x.restTimeout.clear(),x.restTimeoutPending=!1;let z=v.current.floatingContext??u?.();if(Ms(U.relatedTarget,e.context.triggerElements))return;if(w.current&&z){e.select("open")||x.openChangeTimeout.clear();let J=p.current;x.handler=w.current({...z,tree:y,x:U.clientX,y:U.clientY,onClose(){O(),T(),E.current&&!M()&&J===e.select("domReferenceElement")&&A(U,!0)}}),$.addEventListener("mousemove",x.handler),x.handler(U);return}(x.pointerType==="touch"?!ue(e.select("floatingElement"),U.relatedTarget):!0)&&A(U)}function H(U){ue(V,U.relatedTarget)||(x.openChangeTimeout.clear(),x.restTimeout.clear(),x.restTimeoutPending=!1)}let F=h?Ne(V,"mouseout",H):void 0;return l?In(Ne(V,"mousemove",j,{once:!0}),Ne(V,"mouseenter",j),Ne(V,"mouseleave",B),F):In(Ne(V,"mouseenter",j),Ne(V,"mouseleave",B),F)},[T,O,v,_,e,n,w,x,f,P,M,i,l,k,p,y,E,u,I,C,h]),Hs.useMemo(()=>{if(!n)return;function A(V){x.pointerType=V.pointerType}return{onPointerDown:A,onPointerEnter:A,onMouseMove(V){let{nativeEvent:j}=V,B=V.currentTarget,H=e.select("domReferenceElement"),F=e.select("open"),U=P(H,B,V.target);if(i&&!vo(x.pointerType))return;if(F&&U&&x.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let Y=x.handleCloseOptions?.getScope?.()??B.ownerDocument.body;Eg(x,{scopeElement:Y,referenceElement:B,floatingElement:z})}}let W=jw(k.current);if(F&&!U||W===0||!U&&x.restTimeoutPending&&V.movementX**2+V.movementY**2<2)return;x.restTimeout.clear();function $(){if(x.restTimeoutPending=!1,M())return;let z=e.select("open");!x.blockMouseMove&&(!z||U)&&C()&&e.setOpen(!0,me(re.triggerHover,j,B))}x.pointerType==="touch"?xI.flushSync(()=>{$()}):U&&F?$():(x.restTimeoutPending=!0,x.restTimeout.start(W,$))}}},[n,x,M,P,i,e,k,C])}var Hs,xI,EZ,yI=d(()=>{"use strict";"use client";Hs=a(L(),1),xI=a(hr(),1);Yr();Ua();rn();ot();Ns();wt();Ct();kt();zi();Wn();Uo();Tg();_p();EZ={current:null}});function vI(e){return ft.engine.webkit&&e.movementX===0&&e.movementY===0}function Ig(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function Pg(e,t){return Ig(t,e===Lw||e===Fm,e===xp||e===yp)}function E1(e,t,n){return Ig(t,e===Fm,n?e===xp:e===yp)||e==="Enter"||e===" "||e===""}function TZ(e,t,n){return Ig(t,n?e===xp:e===yp,e===Fm)}function PZ(e,t,n,o){let r=n?e===yp:e===xp,i=e===Lw;return t==="both"||t==="horizontal"&&o?e==="Escape":Ig(t,r,i)}function T1(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:p=!1,nested:c=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:h=!0,disabledIndices:v=void 0,orientation:b="vertical",triggerOrientation:y=b,parentOrientation:x,id:R,resetOnPointerLeave:w=!0,externalTree:_,nestedReturnFocusRef:k,grid:E}=t,N=E!=null,I=e.useState("open"),M=e.useState("floatingElement"),C=e.useState("domReferenceElement"),P=e.context.dataRef,T=ja(M),O=wp(C),A=ut(T),V=Ds(),j=$o(_),B=wn.useRef(m),H=wn.useRef(s??-1),F=wn.useRef(null),U=wn.useRef(!0),W=X(G=>{r(H.current===-1?null:H.current,G)}),$=wn.useRef(!!M),z=wn.useRef(I),Y=wn.useRef(!1),J=wn.useRef(!1),Q=wn.useRef(null),he=ut(v),oe=ut(I),be=ut(s),Se=ut(w),le=jn(),ve=jn(),ee=X(()=>{le.cancel();function G(fe){u||(Q.current=bc(fe,{sync:Y.current,preventScroll:!0}))}let Z=n.current[H.current],Oe=J.current;Z&&G(Z),(Y.current?fe=>fe():fe=>le.request(fe))(()=>{let fe=n.current[H.current]||Z;if(!fe)return;Z||G(fe),Ve&&(Oe||!U.current)&&fe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});q(()=>{P.current.orientation=b},[P,b]),q(()=>{I||(F.current=null),(!I||m!=="auto")&&(B.current=m)},[I,m]),q(()=>{i&&(I&&M?(H.current=s??-1,B.current&&s!=null&&(J.current=!0,W())):$.current&&(H.current=-1,W()))},[i,I,M,s,W]),q(()=>{if(i){if(!I){Y.current=!1;return}if(M)if(o==null){if(Y.current=!1,be.current!=null)return;if($.current&&(H.current=-1,ee()),(!z.current||!$.current)&&B.current&&(F.current!=null||B.current===!0&&F.current==null)){let G=0,Z=()=>{n.current[0]==null?(G<2&&(G?ie=>ve.request(ie):queueMicrotask)(Z),G+=1):(H.current=F.current==null||E1(F.current,y,f)||c?Wa(n):mc(n),F.current=null,W())};Z()}}else Fi(n.current,o)||(H.current=o,ee(),J.current=!1)}},[i,I,M,o,be,c,n,y,f,W,ee,ve]),q(()=>{if(!i||M||!j||u||!$.current)return;let G=j.nodesRef.current,Z=G.find(fe=>fe.id===V)?.context?.elements.floating,Oe=sn(Ie(C??Z??null)),ie=G.some(fe=>fe.context&&ue(fe.context.elements.floating,Oe));Z&&!ie&&U.current&&Z.focus({preventScroll:!0})},[i,M,C,j,V,u]),q(()=>{z.current=I,$.current=!!M});let xe=o!=null,ae=X(G=>{if(!oe.current)return;let Z=n.current.indexOf(G.currentTarget);Z!==-1&&(H.current!==Z||o!==Z)&&(H.current=Z,W(G))}),Ee=X(()=>x??j?.nodesRef.current.find(G=>G.id===V)?.context?.dataRef?.current.orientation),Je=X(()=>Wa(n,he.current)),de=X(G=>{if(U.current=!1,Y.current=!0,G.which===229||!oe.current&&G.currentTarget===A.current)return;if(c&&PZ(G.key,b,f,N)){Pg(G.key,Ee())||ao(G),e.setOpen(!1,me(re.listNavigation,G.nativeEvent));let fe=k?.current??C;je(fe)&&fe.focus();return}o!=null&&o!==H.current&&!Fi(n.current,o)&&(H.current=o);let Z=H.current,Oe=Wa(n,v),ie=mc(n,v);if(O||(G.key==="Home"&&(ao(G),H.current=Oe,W(G)),G.key==="End"&&(ao(G),H.current=ie,W(G))),E!=null){let fe=E(G,H.current,n,b,p,f,v,Oe,ie);if(fe!=null&&fe!==H.current&&(H.current=fe,W(G)),b==="both")return}if(Pg(G.key,b)){ao(G);let fe=sn(G.currentTarget.ownerDocument);if(I&&!u&&ue(G.currentTarget,fe)&&!n.current.some(lt=>lt!=null&&ue(lt,fe))){H.current=E1(G.key,b,f)?Oe:ie,W(G),o===H.current&&ee();return}let{index:Ot,wrapped:yt}=nP(n.current,Z,{decrement:!E1(G.key,b,f),loopFocus:p,allowEscape:l,disabledIndices:v,minIndex:Oe,maxIndex:ie});yt&&(Y.current=!1),H.current=Ot,W(G)}}),Ve=wn.useMemo(()=>({onFocus(Z){Y.current=!0,ae(Z)},onClick({currentTarget:Z}){u||Z.focus({preventScroll:!0})},onMouseMove(Z){vI(Z)||(Y.current=!0,J.current=!1,g&&ae(Z))},onPointerLeave(Z){if(!oe.current||!U.current||Z.pointerType==="touch")return;Y.current=!0;let Oe=Z.relatedTarget;if(!(!g||n.current.includes(Oe))&&Se.current&&(Q.current?.(),Q.current=null,H.current=-1,W(Z),!u)){let ie=A.current,fe=sn(Ie(ie));ie&&ue(ie,fe)&&ie.focus({preventScroll:!0})}}}),[ae,oe,A,g,n,W,Se,u]),ne=wn.useMemo(()=>u&&I&&xe&&{"aria-activedescendant":`${R}-${o}`},[u,I,xe,R,o]),Ae=wn.useMemo(()=>({...O?{}:ne,onKeyDown(G){if(G.key==="Tab"&&G.shiftKey&&I&&!u){let Z=at(G.nativeEvent);if(Z&&!ue(A.current,Z))return;ao(G);let Oe=me(re.focusOut,G.nativeEvent);e.setOpen(!1,Oe);let ie=k?.current??C;!Oe.isCanceled&&je(ie)&&ie.focus();return}de(G)},onPointerMove(G){vI(G)||(U.current=!0)}}),[ne,de,A,O,e,I,u,C,k]),Qe=wn.useMemo(()=>{function G(ie){e.setOpen(!0,me(re.listNavigation,ie.nativeEvent,ie.currentTarget))}function Z(ie){m==="auto"&&Kr(ie.nativeEvent)&&(B.current=!u)}function Oe(ie){B.current=m,m==="auto"&&cc(ie.nativeEvent)&&(B.current=!0)}return{onKeyDown(ie){let fe=e.select("open");U.current=!1;let Ot=ie.key.startsWith("Arrow"),yt=TZ(ie.key,Ee(),f),lt=Pg(ie.key,fe?b:y),Gt=(c?yt:lt)||ie.key==="Enter"||ie.key.trim()==="";if(u&&fe&&(!c||Di(ie.currentTarget)))return de(ie);if(!(!fe&&!h&&Ot)){if(Gt){let hn=Pg(ie.key,Ee());F.current=c&&hn?null:ie.key}if(c){yt&&(ao(ie),fe?(H.current=Je(),W(ie),u&&A.current?.focus()):G(ie));return}lt&&(be.current!=null&&(H.current=be.current),ao(ie),!fe&&h?G(ie):de(ie),fe&&W(ie))}},onFocus(ie){ie.target===ie.currentTarget&&e.select("open")&&!u&&(H.current=-1,W(ie))},onPointerDown:Oe,onPointerEnter:Oe,onMouseDown:Z,onClick:Z}},[de,m,Je,c,W,e,h,b,y,Ee,f,be,u,A]),dt=wn.useMemo(()=>({...ne,...Qe}),[ne,Qe]);return wn.useMemo(()=>i?{reference:dt,floating:Ae,item:Ve,trigger:Qe}:{},[i,dt,Ae,Qe,Ve])}var wn,wI=d(()=>{"use strict";"use client";wn=a(L(),1);jr();Le();rn();ot();Ns();jo();wt();Ct();kt();zi();gc();Bm();Wn();Zw();Uo()});function P1(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:p=!0,resetMs:c=750,selectedIndex:f=null}=t,u=X(l),m=e.useState("open"),g=ht(),h=Ja.useRef(""),v=Ja.useRef(f??r??-1),b=Ja.useRef(null),y=X(w=>{function _(O){return o?.current[O]}function k(O){let A=_(O);return A&&!$a(A)||A?.matches(":disabled")?!1:s==null||!Bi(Bo,O,s)}function E(O,A,V=0){if(O.length===0)return-1;let j=(V%O.length+O.length)%O.length,B=A.toLowerCase();for(let H=0;H<O.length;H+=1){let F=(j+H)%O.length;if(!(!O[F]?.toLowerCase().startsWith(B)||!k(F)))return F}return-1}let N=n.current;if(h.current.length>0&&w.key===" "&&(ao(w),u?.(!0)),h.current.length>0&&h.current[0]!==" "&&E(N,h.current)===-1&&w.key!==" "&&u?.(!1),N==null||w.key.length!==1||w.ctrlKey||w.metaKey||w.altKey)return;m&&w.key!==" "&&(ao(w),u?.(!0));let I=h.current==="";I&&(v.current=f??r??-1),N.every((O,A)=>O&&k(A)?O[0]?.toLowerCase()!==O[1]?.toLowerCase():!0)&&h.current===w.key&&(h.current="",v.current=b.current),h.current+=w.key,g.start(c,()=>{h.current="",v.current=b.current,u?.(!1)});let P=((I?f??r??-1:v.current)??0)+1,T=E(N,h.current,P);T!==-1?(i?.(T,w),b.current=T):w.key!==" "&&(h.current="",u?.(!1))}),x=X(w=>{let _=w.relatedTarget,k=e.select("domReferenceElement"),E=e.select("floatingElement");ue(k,_)||ue(E,_)||(g.clear(),h.current="",v.current=b.current,u?.(!1))});q(()=>{!m&&f!==null||(g.clear(),b.current=null,h.current!==""&&(h.current="",u?.(!1)))},[m,f,g,u]);let R=Ja.useMemo(()=>({onKeyDown:y,onBlur:x}),[y,x]);return Ja.useMemo(()=>p?{reference:R,floating:R}:{},[p,R])}var Ja,_I=d(()=>{"use strict";"use client";Ja=a(L(),1);Le();ot();Tn();It();gc();Wn();Uo()});function Ng(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function Mg(e,t,n,o,r,i,s,l,p,c){let f=!1;return Ng(e,t,n,o,r,i)&&(f=!f),Ng(e,t,r,i,s,l)&&(f=!f),Ng(e,t,s,l,p,c)&&(f=!f),Ng(e,t,p,c,n,o)&&(f=!f),f}function NZ(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function Ag(e,t,n,o,r,i){let s=Math.min(n,r),l=Math.max(n,r),p=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=l&&t>=p&&t<=c}function I1(e={}){let{blockPointerEvents:t=!1}=e,n=new Un,o=({x:r,y:i,placement:s,elements:l,onClose:p,nodeId:c,tree:f})=>{let u=s?.split("-")[0],m=!1,g=null,h=null,v=typeof performance<"u"?performance.now():0;function b(x,R){let w=performance.now(),_=w-v;if(g===null||h===null||_===0)return g=x,h=R,v=w,!1;let k=x-g,E=R-h,N=k*k+E*E,I=_*_*IZ;return g=x,h=R,v=w,N<I}function y(){n.clear(),p()}return function(R){n.clear();let w=l.domReference,_=l.floating;if(!w||!_||u==null||r==null||i==null)return;let{clientX:k,clientY:E}=R,N=at(R),I=R.type==="mouseleave",M=ue(_,N),C=ue(w,N);if(M&&(m=!0,!I))return;if(C&&(m=!1,!I)){m=!0;return}if(I&&De(R.relatedTarget)&&ue(_,R.relatedTarget))return;function P(){return!!(f&&Wo(f.nodesRef.current,c).length>0)}function T(){P()||y()}if(P())return;let O=w.getBoundingClientRect(),A=_.getBoundingClientRect(),V=r>A.right-A.width/2,j=i>A.bottom-A.height/2,B=A.width>O.width,H=A.height>O.height,F=(B?O:A).left,U=(B?O:A).right,W=(H?O:A).top,$=(H?O:A).bottom;if(u==="top"&&i>=O.bottom-1||u==="bottom"&&i<=O.top+1||u==="left"&&r>=O.right-1||u==="right"&&r<=O.left+1){T();return}let z=!1;switch(u){case"top":z=Ag(k,E,F,O.top+1,U,A.bottom-1);break;case"bottom":z=Ag(k,E,F,A.top+1,U,O.bottom-1);break;case"left":z=Ag(k,E,A.right-1,$,O.left+1,W);break;case"right":z=Ag(k,E,O.right-1,$,A.left+1,W);break;default:}if(z)return;if(m&&!NZ(k,E,O)){T();return}if(!I&&b(k,E)){T();return}let Y=!1;switch(u){case"top":{let J=B?xt/2:xt*4,Q=B||V?r+J:r-J,he=B?r-J:V?r+J:r-J,oe=i+xt+1,be=V||B?A.bottom-xt:A.top,Se=V?B?A.bottom-xt:A.top:A.bottom-xt;Y=Mg(k,E,Q,oe,he,oe,A.left,be,A.right,Se);break}case"bottom":{let J=B?xt/2:xt*4,Q=B||V?r+J:r-J,he=B?r-J:V?r+J:r-J,oe=i-xt,be=V||B?A.top+xt:A.bottom,Se=V?B?A.top+xt:A.bottom:A.top+xt;Y=Mg(k,E,Q,oe,he,oe,A.left,be,A.right,Se);break}case"left":{let J=H?xt/2:xt*4,Q=H||j?i+J:i-J,he=H?i-J:j?i+J:i-J,oe=r+xt+1,be=j||H?A.right-xt:A.left,Se=j?H?A.right-xt:A.left:A.right-xt;Y=Mg(k,E,be,A.top,Se,A.bottom,oe,Q,oe,he);break}case"right":{let J=H?xt/2:xt*4,Q=H||j?i+J:i-J,he=H?i-J:j?i+J:i-J,oe=r-xt,be=j||H?A.left+xt:A.right,Se=j?H?A.left+xt:A.right:A.left+xt;Y=Mg(k,E,oe,Q,oe,he,be,A.top,Se,A.bottom);break}default:}Y?m||n.start(40,T):T()}};return o.__options={...e,blockPointerEvents:t},o}var SI,IZ,xt,RI=d(()=>{"use strict";wt();Tn();Wn();hc();SI=.1,IZ=SI*SI,xt=.5});function CI(e,t,n){let{reference:o,floating:r}=e,i=lo(t),s=kp(t),l=Cp(s),p=yn(t),c=i==="y",f=o.x+o.width/2-r.width/2,u=o.y+o.height/2-r.height/2,m=o[l]/2-r[l]/2,g;switch(p){case"top":g={x:f,y:o.y-r.height};break;case"bottom":g={x:f,y:o.y+o.height};break;case"right":g={x:o.x+o.width,y:u};break;case"left":g={x:o.x-r.width,y:u};break;default:g={x:o.x,y:o.y}}let h=wo(t);return h&&(g[s]+=m*(h==="end"?1:-1)*(n&&c?-1:1)),g}async function kI(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:l,strategy:p}=e,{boundary:c="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:m=!1,padding:g=0}=Zr(t,e),h=Zm(g),b=l[m?u==="floating"?"reference":"floating":u],y=Vi(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:c,rootBoundary:f,strategy:p})),x=u==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,R=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),w=await(i.isElement==null?void 0:i.isElement(R))&&await(i.getScale==null?void 0:i.getScale(R))||{x:1,y:1},_=Vi(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:x,offsetParent:R,strategy:p}):x);return{top:(y.top-_.top+h.top)/w.y,bottom:(_.bottom-y.bottom+h.bottom)/w.y,left:(y.left-_.left+h.left)/w.x,right:(_.right-y.right+h.right)/w.x}}async function AZ(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=yn(n),l=wo(n),p=lo(n)==="y",c=PI.has(s)?-1:1,f=i&&p?-1:1,u=Zr(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:h}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return l&&typeof h=="number"&&(g=l==="end"?h*-1:h),p?{x:g*f,y:m*c}:{x:m*c,y:g*f}}var MZ,EI,TI,PI,II,NI,MI,AI,OI=d(()=>{"use strict";Hi();Hi();MZ=50,EI=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,l=s.detectOverflow?s:{...s,detectOverflow:kI},p=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=CI(c,o,p),m=o,g=0,h={};for(let v=0;v<i.length;v++){let b=i[v];if(!b)continue;let{name:y,fn:x}=b,{x:R,y:w,data:_,reset:k}=await x({x:f,y:u,initialPlacement:o,placement:m,strategy:r,middlewareData:h,rects:c,platform:l,elements:{reference:e,floating:t}});f=R??f,u=w??u,h[y]={...h[y],..._},k&&g<MZ&&(g++,typeof k=="object"&&(k.placement&&(m=k.placement),k.rects&&(c=k.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):k.rects),{x:f,y:u}=CI(c,m,p)),v=-1)}return{x:f,y:u,placement:m,strategy:r,middlewareData:h}},TI=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:p,elements:c}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:v=!0,...b}=Zr(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let y=yn(r),x=lo(l),R=yn(l)===l,w=await(p.isRTL==null?void 0:p.isRTL(c.floating)),_=m||(R||!v?[Sp(l)]:eP(l)),k=h!=="none";!m&&k&&_.push(...tP(l,v,h,w));let E=[l,..._],N=await p.detectOverflow(t,b),I=[],M=((o=i.flip)==null?void 0:o.overflows)||[];if(f&&I.push(N[y]),u){let O=QT(r,s,w);I.push(N[O[0]],N[O[1]])}if(M=[...M,{placement:r,overflows:I}],!I.every(O=>O<=0)){var C,P;let O=(((C=i.flip)==null?void 0:C.index)||0)+1,A=E[O];if(A&&(!(u==="alignment"?x!==lo(A):!1)||M.every(B=>lo(B.placement)===x?B.overflows[0]>0:!0)))return{data:{index:O,overflows:M},reset:{placement:A}};let V=(P=M.filter(j=>j.overflows[0]<=0).sort((j,B)=>j.overflows[1]-B.overflows[1])[0])==null?void 0:P.placement;if(!V)switch(g){case"bestFit":{var T;let j=(T=M.filter(B=>{if(k){let H=lo(B.placement);return H===x||H==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(H=>H>0).reduce((H,F)=>H+F,0)]).sort((B,H)=>B[1]-H[1])[0])==null?void 0:T[0];j&&(V=j);break}case"initialPlacement":V=l;break}if(r!==V)return{reset:{placement:V}}}return{}}}},PI=new Set(["left","top"]);II=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:l}=t,p=await AZ(t,e);return s===((n=l.offset)==null?void 0:n.placement)&&(o=l.arrow)!=null&&o.alignmentOffset?{}:{x:r+p.x,y:i+p.y,data:{...p,placement:s}}}}},NI=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:p={fn:x=>{let{x:R,y:w}=x;return{x:R,y:w}}},...c}=Zr(e,t),f={x:n,y:o},u=await i.detectOverflow(t,c),m=lo(r),g=Xm(m),h=f[g],v=f[m],b=(x,R)=>Km(R+u[x==="y"?"top":"left"],R,R-u[x==="y"?"bottom":"right"]);s&&(h=b(g,h)),l&&(v=b(m,v));let y=p.fn({...t,[g]:h,[m]:v});return{...y,data:{x:y.x-n,y:y.y-o,enabled:{[g]:s,[m]:l}}}}}},MI=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:l,middlewareData:p}=t,{offset:c=0,mainAxis:f=!0,crossAxis:u=!0}=Zr(e,t),m={x:r,y:i},g=lo(s),h=Xm(g),v=m[h],b=m[g],y=Zr(c,t),x=typeof y=="number"?{mainAxis:y,crossAxis:0}:{mainAxis:(n=y.mainAxis)!=null?n:0,crossAxis:(o=y.crossAxis)!=null?o:0};if(f){let _=h==="y"?"height":"width",k=l.reference[h]-l.floating[_]+x.mainAxis,E=l.reference[h]+l.reference[_]-x.mainAxis;v<k?v=k:v>E&&(v=E)}if(u){var R,w;let _=h==="y"?"width":"height",k=PI.has(yn(s)),E=l.reference[g]-l.floating[_]+(k&&((R=p.offset)==null?void 0:R[g])||0)+(k?0:x.crossAxis),N=l.reference[g]+l.reference[_]+(k?0:((w=p.offset)==null?void 0:w[g])||0)-(k?x.crossAxis:0);b<E?b=E:b>N&&(b=N)}return{[h]:v,[g]:b}}}},AI=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...l}=Zr(e,t),p=await r.detectOverflow(t,l),c=yn(n),f=wo(n),u=lo(n)==="y",{width:m,height:g}=o.floating,h,v;c==="top"||c==="bottom"?(h=c,v=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=c,h=f==="end"?"top":"bottom");let b=g-p.top-p.bottom,y=m-p.left-p.right,x=As(g-p[h],b),R=As(m-p[v],y),w=t.middlewareData.shift,_=!w,k=x,E=R;w!=null&&w.enabled.x&&(E=y),w!=null&&w.enabled.y&&(k=b),_&&!f&&(u?E=m-2*_r(p.left,p.right):k=g-2*_r(p.top,p.bottom)),await s({...t,availableWidth:E,availableHeight:k});let N=await r.getDimensions(i.floating);return m!==N.width||g!==N.height?{reset:{rects:!0}}:{}}}}});function VI(e){let t=on(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=je(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,l=Os(n)!==i||Os(o)!==s;return l&&(n=i,o=s),{width:n,height:o,$:l}}function M1(e){return De(e)?e:e.contextElement}function kc(e){let t=M1(e);if(!je(t))return Xr(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=VI(t),s=(i?Os(n.width):n.width)/o,l=(i?Os(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function HI(e){let t=qe(e);return!Mm()||!t.visualViewport?OZ:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function LZ(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===qe(e)}function Qa(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=M1(e),s=Xr(1);t&&(o?De(o)&&(s=kc(o)):s=kc(e));let l=LZ(i,n,o)?HI(i):Xr(0),p=(r.left+l.x)/s.x,c=(r.top+l.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&o){let m=qe(i),g=De(o)?qe(o):o,h=m,v=Am(h);for(;v&&g!==h;){let b=kc(v),y=v.getBoundingClientRect(),x=on(v),R=y.left+(v.clientLeft+parseFloat(x.paddingLeft))*b.x,w=y.top+(v.clientTop+parseFloat(x.paddingTop))*b.y;p*=b.x,c*=b.y,f*=b.x,u*=b.y,p+=R,c+=w,h=qe(v),v=Am(h)}}return Vi({width:f,height:u,x:p,y:c})}function Og(e,t){let n=gp(e).scrollLeft;return t?t.left+n:Qa(Gr(e)).left+n}function FI(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-Og(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function DZ(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=Gr(o),l=t?mp(t.floating):!1;if(o===s||l&&i)return n;let p={scrollLeft:0,scrollTop:0},c=Xr(1),f=Xr(0),u=je(o);if((u||!i)&&((Yt(o)!=="body"||Fa(s))&&(p=gp(o)),u)){let g=Qa(o);c=kc(o),f.x=g.x+o.clientLeft,f.y=g.y+o.clientTop}let m=s&&!u&&!i?FI(s,p):Xr(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-p.scrollLeft*c.x+f.x+m.x,y:n.y*c.y-p.scrollTop*c.y+f.y+m.y}}function VZ(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function HZ(e){let t=gp(e),n=e.ownerDocument.body,o=_r(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=_r(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+Og(e),s=-t.scrollTop;return on(n).direction==="rtl"&&(i+=_r(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function BZ(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=qe(e),i=Gr(e),s=r.visualViewport,l=i.clientWidth,p=i.clientHeight,c=0,f=0;if(s){let m=!Mm()||t==="fixed";o?m||(c=-s.offsetLeft,f=-s.offsetTop):(l=s.width,p=s.height,m&&(c=s.offsetLeft,f=s.offsetTop))}if(Og(i)<=0){let m=i.ownerDocument,g=m.body,h=getComputedStyle(g),v=m.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-g.clientWidth-v),y=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;y<=FZ&&(l-=y)}return{width:l,height:p,x:c,y:f}}function zZ(e,t){let n=Qa(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=kc(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,p=r*i.x,c=o*i.y;return{width:s,height:l,x:p,y:c}}function LI(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=BZ(e,n,t);else if(t==="document")o=HZ(Gr(e));else if(De(t))o=zZ(t,n);else{let r=HI(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Vi(o)}function jZ(e,t){let n=t.get(e);if(n)return n;let o=Is(e,[],!1).filter(l=>De(l)&&Yt(l)!=="body"),r=null,i=on(e).position==="fixed",s=i?$r(e):e;for(;De(s)&&!qr(s);){let l=on(s),p=Nm(s),c=r?r.position:i?"fixed":"";!p&&(c==="fixed"||c==="absolute"&&l.position==="static")?o=o.filter(u=>u!==s):r=l,s=$r(s)}return t.set(e,o),o}function UZ(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?mp(t)?[]:jZ(t,this._c):[].concat(n),o],l=LI(t,s[0],r),p=l.top,c=l.right,f=l.bottom,u=l.left;for(let m=1;m<s.length;m++){let g=LI(t,s[m],r);p=_r(g.top,p),c=As(g.right,c),f=As(g.bottom,f),u=_r(g.left,u)}return{width:c-u,height:f-p,x:u,y:p}}function WZ(e){let{width:t,height:n}=VI(e);return{width:t,height:n}}function $Z(e,t,n){let o=je(t),r=Gr(t),i=n==="fixed",s=Qa(e,!0,i,t),l={scrollLeft:0,scrollTop:0},p=Xr(0);if((o||!i)&&((Yt(t)!=="body"||Fa(r))&&(l=gp(t)),o)){let m=Qa(t,!0,i,t);p.x=m.x+t.clientLeft,p.y=m.y+t.clientTop}!o&&r&&(p.x=Og(r));let c=r&&!o&&!i?FI(r,l):Xr(0),f=s.left+l.scrollLeft-p.x-c.x,u=s.top+l.scrollTop-p.y-c.y;return{x:f,y:u,width:s.width,height:s.height}}function N1(e){return on(e).position==="static"}function DI(e,t){if(!je(e)||on(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Gr(e)===n&&(n=n.ownerDocument.body),n}function BI(e,t){let n=qe(e);if(mp(e))return n;if(!je(e)){let r=$r(e);for(;r&&!qr(r);){if(De(r)&&!N1(r))return r;r=$r(r)}return n}let o=DI(e,t);for(;o&&dT(o)&&N1(o);)o=DI(o,t);return o&&qr(o)&&N1(o)&&!Nm(o)?n:o||pT(e)||n}function qZ(e){return on(e).direction==="rtl"}function zI(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function YZ(e,t,n){let o=null,r,i=Gr(e);function s(){var f;clearTimeout(r),(f=o)==null||f.disconnect(),o=null}function l(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let m=e.getBoundingClientRect(),{left:g,top:h,width:v,height:b}=m;if(f||t(),!v||!b)return;let y=Rp(h),x=Rp(i.clientWidth-(g+v)),R=Rp(i.clientHeight-(h+b)),w=Rp(g),k={rootMargin:-y+"px "+-x+"px "+-R+"px "+-w+"px",threshold:_r(0,As(1,u))||1},E=!0;function N(I){let M=I[0].intersectionRatio;if(!zI(m,e.getBoundingClientRect()))return l();if(M!==u){if(!E)return l();M?l(!1,M):r=setTimeout(()=>{l(!1,1e-7)},1e3)}E=!1}try{o=new IntersectionObserver(N,{...k,root:i.ownerDocument})}catch{o=new IntersectionObserver(N,k)}o.observe(e)}let p=qe(e),c=()=>l(n);return p.addEventListener("resize",c),l(!0),()=>{p.removeEventListener("resize",c),s()}}function zp(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:p=!1}=o,c=M1(e),f=r||i?[...c?Is(c):[],...t?Is(t):[]]:[];f.forEach(y=>{r&&y.addEventListener("scroll",n),i&&y.addEventListener("resize",n)});let u=c&&l?YZ(c,n,i):null,m=-1,g=null;s&&(g=new ResizeObserver(y=>{let[x]=y;x&&x.target===c&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var R;(R=g)==null||R.observe(t)})),n()}),c&&!p&&g.observe(c),t&&g.observe(t));let h,v=p?Qa(e):null;p&&b();function b(){let y=Qa(e);v&&!zI(v,y)&&n(),v=y,h=requestAnimationFrame(b)}return n(),()=>{var y;f.forEach(x=>{r&&x.removeEventListener("scroll",n),i&&x.removeEventListener("resize",n)}),u?.(),(y=g)==null||y.disconnect(),g=null,p&&cancelAnimationFrame(h)}}var OZ,FZ,GZ,Bp,jI,UI,WI,$I,GI,Lg,A1=d(()=>{"use strict";OI();Hi();wt();OZ=Xr(0);FZ=25;GZ=async function(e){let t=this.getOffsetParent||BI,n=this.getDimensions,o=await n(e.floating);return{reference:$Z(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};Bp={convertOffsetParentRelativeRectToViewportRelativeRect:DZ,getDocumentElement:Gr,getClippingRect:UZ,getOffsetParent:BI,getElementRects:GZ,getClientRects:VZ,getDimensions:WZ,getScale:kc,isElement:De,isRTL:qZ};jI=II,UI=NI,WI=TI,$I=AI,GI=MI,Lg=(e,t,n)=>{let o=new Map,r=n??{},i={...Bp,...r.platform,_c:o};return EI(e,t,{...r,platform:i})}});function Vg(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!Vg(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!Vg(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function XI(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function qI(e,t){let n=XI(e);return Math.round(t*n)/n}function O1(e){let t=Zt.useRef(e);return Dg(()=>{t.current=e}),t}function ZI(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:p,open:c}=e,[f,u]=Zt.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=Zt.useState(o);Vg(m,o)||g(o);let[h,v]=Zt.useState(null),[b,y]=Zt.useState(null),x=Zt.useCallback(B=>{B!==k.current&&(k.current=B,v(B))},[]),R=Zt.useCallback(B=>{B!==E.current&&(E.current=B,y(B))},[]),w=i||h,_=s||b,k=Zt.useRef(null),E=Zt.useRef(null),N=Zt.useRef(f),I=p!=null,M=O1(p),C=O1(r),P=O1(c),T=Zt.useCallback(()=>{if(!k.current||!E.current)return;let B={placement:t,strategy:n,middleware:m};C.current&&(B.platform=C.current),Lg(k.current,E.current,B).then(H=>{let F={...H,isPositioned:P.current!==!1};O.current&&!Vg(N.current,F)&&(N.current=F,KI.flushSync(()=>{u(F)}))})},[m,t,n,C,P]);Dg(()=>{c===!1&&N.current.isPositioned&&(N.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[c]);let O=Zt.useRef(!1);Dg(()=>(O.current=!0,()=>{O.current=!1}),[]),Dg(()=>{if(w&&(k.current=w),_&&(E.current=_),w&&_){if(M.current)return M.current(w,_,T);T()}},[w,_,T,M,I]);let A=Zt.useMemo(()=>({reference:k,floating:E,setReference:x,setFloating:R}),[x,R]),V=Zt.useMemo(()=>({reference:w,floating:_}),[w,_]),j=Zt.useMemo(()=>{let B={position:n,left:0,top:0};if(!V.floating)return B;let H=qI(V.floating,f.x),F=qI(V.floating,f.y);return l?{...B,transform:"translate("+H+"px, "+F+"px)",...XI(V.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:H,top:F}},[n,l,V.floating,f.x,f.y]);return Zt.useMemo(()=>({...f,update:T,refs:A,elements:V,floatingStyles:j}),[f,T,A,V,j])}var Zt,YI,KI,XZ,ZZ,Dg,L1,D1,V1,H1,F1,B1=d(()=>{"use strict";A1();A1();Zt=a(L(),1),YI=a(L(),1),KI=a(hr(),1),XZ=typeof document<"u",ZZ=function(){},Dg=XZ?YI.useLayoutEffect:ZZ;L1=(e,t)=>{let n=jI(e);return{name:n.name,fn:n.fn,options:[e,t]}},D1=(e,t)=>{let n=UI(e);return{name:n.name,fn:n.fn,options:[e,t]}},V1=(e,t)=>({fn:GI(e).fn,options:[e,t]}),H1=(e,t)=>{let n=WI(e);return{name:n.name,fn:n.fn,options:[e,t]}},F1=(e,t)=>{let n=$I(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var _o=d(()=>{"use strict";YT();TP();sg();PP();NP();MP();gI();hI();bI();yI();wI();_I();RI();B1()});function JI({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),p=e.useState("floatingRootContext"),[c,f]=z1.useState(0),[u,m]=z1.useState(0),g=c===0,h=Xa(p,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let b=at(v);if(g&&!i){if(s){let y=e.context.internalBackdropRef.current,x=e.context.backdropRef.current;return y||x?y===b||x===b||ue(b,l)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return Hm(o&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(v,b)=>{!e.select("open")&&!e.select("mounted")||(f(v),m(b))}),q(()=>{!o&&!r&&(f(0),m(0))},[o,r]),q(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,u+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,u,t]),mg(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:u}),null}var z1,QI=d(()=>{"use strict";"use client";z1=a(L(),1);Le();Aw();_o();ji();qo()});function dn(e){let t=Hg.useContext(j1);if(!e&&t===void 0)throw new Error(Ke(27));return t}var Hg,j1,ti=d(()=>{"use strict";"use client";tn();Hg=a(L(),1),j1=Hg.createContext(void 0)});var Ec,U1=d(()=>{"use strict";_c();Ec=class extends Go{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function t4(){let e=new Qr;return new Ec(Object.freeze(n4(void 0,e)),Object.freeze(o4(e)),e4)}function n4(e,t,n,o=!1){return{...Sg(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function o4(e){return{popupRef:Fg.createRef(),backdropRef:Fg.createRef(),internalBackdropRef:Fg.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Fg,e4,Bg,W1=d(()=>{"use strict";Fg=a(L(),1);_c();U1();qo();e4={...Rg,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Bg=class extends Go{constructor(t,n,o){let r=new Qr,i=n4(t,r,n,o);super(i,o4(r),e4)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(a1(this.state,t,n.trigger)))}}});function i4(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:p=!0,actionsRef:c,handle:f,triggerId:u,defaultTriggerId:m=null}=t,g=e==="drawer",h=e==="alert-dialog",v=h?!0:p,b=h||l,y=h?"alertdialog":"dialog",x=dn(!0),R=x!=null,w={modal:v,disablePointerDismissal:b,nested:R,role:y},_=cg((C,P)=>new Bg({open:r,openProp:o,activeTriggerId:m,triggerIdProp:u,...w},C,P),!0);_.useControlledProp("openProp",o),_.useControlledProp("triggerIdProp",u),_.useSyncedValues(w),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let k=_.useState("open"),E=_.useState("mounted"),N=_.useState("payload");BP(_,k),ug(_);let{forceUnmount:I}=fg(k,_);r4.useImperativeHandle(c,()=>({unmount:I,close:()=>_.setOpen(!1,me(re.imperativeAction))}),[I,_]);let M=k||E||f!=null;return(0,jp.jsxs)(j1.Provider,{value:_,children:[f&&(0,jp.jsx)(dg,{handle:f,store:_}),M&&(0,jp.jsx)(JI,{store:_,parentContext:x?.context,isDrawer:g}),typeof n=="function"?n({payload:N}):n]})}var r4,jp,s4=d(()=>{"use strict";"use client";r4=a(L(),1);QI();ti();W1();Ct();kt();qo();jp=a(S(),1)});var a4,l4,c4=d(()=>{"use strict";"use client";a4=a(L(),1);ti();ze();ge();l4=a4.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...l}=t,p=dn(),c=p.useState("open"),f=p.useState("nested"),u=p.useState("mounted"),m=p.useState("transitionStatus");return ce("div",t,{state:{open:c,transitionStatus:m},ref:[p.context.backdropRef,n],stateAttributesMapping:pc,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!f})})});var d4,p4,u4=d(()=>{"use strict";"use client";d4=a(L(),1);ti();ze();hp();Ct();kt();p4=d4.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...p}=t,c=dn(),f=c.useState("open"),{getButtonProps:u,buttonRef:m}=yo({disabled:s,native:l}),g={disabled:s};function h(v){f&&c.setOpen(!1,me(re.closePress,v.nativeEvent))}return ce("button",t,{state:g,ref:[n,m],props:[{onClick:h},p,u]})})});var f4,m4,g4=d(()=>{"use strict";"use client";f4=a(L(),1);ti();ze();so();m4=f4.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...l}=t,p=dn(),c=vt(s);return p.useSyncedValueWithCleanup("descriptionElementId",c),ce("p",t,{ref:n,props:[{id:c},l]})})});function jg(){let e=zg.useContext($1);if(e===void 0)throw new Error(Ke(26));return e}var zg,$1,Ug=d(()=>{"use strict";"use client";tn();zg=a(L(),1),$1=zg.createContext(void 0)});function JZ(e){return je(e)&&e.tagName==="INPUT"}function q1(e){return!!(JZ(e)&&e.selectionStart!=null||je(e)&&e.tagName==="TEXTAREA")}function Y1(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let p=h4(e,t,"left"),c=Wg(e),f=Wg(t);n==="ltr"&&(p+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight?r=p+t.offsetWidth+f.scrollMarginRight-e.clientWidth+c.scrollPaddingRight:p-f.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft&&(r=p-f.scrollMarginLeft-c.scrollPaddingLeft)),n==="rtl"&&(p-f.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft?r=p-f.scrollMarginLeft-c.scrollPaddingLeft:p+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight&&(r=p+t.offsetWidth+f.scrollMarginRight-e.clientWidth+c.scrollPaddingRight))}if(l&&o!=="horizontal"){let p=h4(e,t,"top"),c=Wg(e),f=Wg(t);p-f.scrollMarginTop<e.scrollTop+c.scrollPaddingTop?i=p-f.scrollMarginTop-c.scrollPaddingTop:p+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-c.scrollPaddingBottom&&(i=p+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+c.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function h4(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function Wg(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var $g,Gg,qg,Yg,Kg,Xg,Tc,G1,b4,Up=d(()=>{"use strict";wt();ji();$g="ArrowUp",Gg="ArrowDown",qg="ArrowLeft",Yg="ArrowRight",Kg="Home",Xg="End",Tc=new Set([$g,Gg,qg,Yg,Kg,Xg]),G1="Shift",b4=[G1,"Control","Alt","Meta"]});var x4,Zg=d(()=>{"use strict";x4="--nested-dialogs"});var Rxe,Cxe,kxe,Exe,y4,Jg=d(()=>{"use strict";ge();Rxe=D.open,Cxe=D.closed,kxe=D.startingStyle,Exe=D.endingStyle,y4="data-nested-dialog-open"});var Qg,Z1=d(()=>{"use strict";qt();ge();Jg();Qg={...vr,...io,nestedDialogOpen(e){return e?{[y4]:""}:null}}});var v4,w4,_4,S4=d(()=>{"use strict";"use client";v4=a(L(),1);_o();ti();ze();Ug();Ts();Up();qo();Zg();Z1();w4=a(S(),1),_4=v4.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:l,...p}=t,c=dn(),f=c.useState("descriptionElementId"),u=c.useState("disablePointerDismissal"),m=c.useState("floatingRootContext"),g=c.useState("popupProps"),h=c.useState("modal"),v=c.useState("mounted"),b=c.useState("nested"),y=c.useState("nestedOpenDialogCount"),x=c.useState("open"),R=c.useState("openMethod"),w=c.useState("titleElementId"),_=c.useState("transitionStatus"),k=c.useState("role"),E=m.useState("floatingId");jg(),ro({open:x,ref:c.context.popupRef,onComplete(){x&&c.context.onOpenChangeComplete?.(!0)}});let N=l===void 0?HP(c.context.popupRef):l,I=y>0,M=c.useStateSetter("popupElement"),P=ce("div",t,{state:{open:x,nested:b,transitionStatus:_,nestedDialogOpen:I},props:[g,{id:E,"aria-labelledby":w,"aria-describedby":f,role:k,...yc,hidden:!v,onKeyDown(T){Tc.has(T.key)&&T.stopPropagation()},style:{[x4]:y}},p],ref:[n,c.context.popupRef,M],stateAttributesMapping:Qg});return(0,w4.jsx)(Ap,{context:m,openInteractionType:R,disabled:!v,closeOnFocusOut:!u,initialFocus:N,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:P})})});function Pc(e){return nc(19)?e:e?"true":void 0}var eh=d(()=>{"use strict";gm()});var R4,C4,th,J1=d(()=>{"use strict";R4=a(L(),1),C4=a(S(),1),th=R4.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,C4.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var k4,Wp,E4,T4=d(()=>{"use strict";"use client";k4=a(L(),1);eh();_o();ti();Ug();J1();Wp=a(S(),1),E4=k4.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=dn(),s=i.useState("mounted"),l=i.useState("modal"),p=i.useState("open");return s||o?(0,Wp.jsx)($1.Provider,{value:o,children:(0,Wp.jsxs)(Np,{ref:n,...r,children:[s&&l===!0&&(0,Wp.jsx)(th,{ref:i.context.internalBackdropRef,inert:Pc(!p)}),t.children]})}):null})});var P4,I4,N4=d(()=>{"use strict";"use client";P4=a(L(),1);ti();ze();so();I4=P4.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...l}=t,p=dn(),c=vt(s);return p.useSyncedValueWithCleanup("titleElementId",c),ce("h2",t,{ref:n,props:[{id:c},l]})})});function M4(e){let t=$p.useRef(""),n=$p.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:$p.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var $p,A4=d(()=>{"use strict";"use client";$p=a(L(),1)});function ni(e,t){let n=O4.useRef(e),o=X(t);q(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var O4,Ic=d(()=>{"use strict";"use client";O4=a(L(),1);Le();ot()});function Q1(e,t){let n=X((i,s)=>{(typeof e=="function"?e():e)||t(s||(ft.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=M4(n);return Gp.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function L4(e){let[t,n]=Gp.useState(null),o=Q1(e,n);return ni(e,r=>{r&&!e&&n(null)}),Gp.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var Gp,e0=d(()=>{"use strict";"use client";Gp=a(L(),1);ot();A4();jo();Ic()});var D4,V4,H4=d(()=>{"use strict";"use client";tn();D4=a(L(),1);wc();ti();Lm();ze();ge();qa();qo();so();_o();e0();V4=bg(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:p,payload:c,handle:f,...u}=t,m=dn(!0),h=Cg(f)??m;if(!h)throw new Error(Ke(79));let v=vt(p),b=h.useState("floatingRootContext"),y=h.useState("isOpenedByTrigger",v),x=h.useState("triggerPopupId",v),R=D4.useRef(null),{registerTrigger:w,isMountedByThisTrigger:_}=pg(v,R,h,{payload:c}),{getButtonProps:k,buttonRef:E}=yo({disabled:s,native:l}),N=Lp(b),I=Q1(()=>h.select("open"),P=>{h.set("openMethod",P)}),M={disabled:s,open:y},C=h.useState("triggerProps",_);return ce("button",t,{state:M,ref:[E,n,w,R],props:[N.reference,C,I,{[rg]:"",id:v,"aria-haspopup":"dialog","aria-expanded":y,"aria-controls":x},u,k],stateAttributesMapping:dc})})});var F4,B4,z4=d(()=>{"use strict";"use client";F4=a(L(),1);ze();ti();Ug();Z1();B4=F4.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...l}=t,p=jg(),c=dn(),f=c.useState("open"),u=c.useState("nested"),m=c.useState("transitionStatus"),g=c.useState("nestedOpenDialogCount"),h=c.useState("mounted"),v=c.useStateSetter("viewportElement"),b=g>0;return ce("div",t,{enabled:p||h,state:{open:f,nested:u,transitionStatus:m,nestedDialogOpen:b},ref:[n,v],stateAttributesMapping:Qg,props:[{role:"presentation",hidden:!h,style:{pointerEvents:f?void 0:"none"},children:s},l]})})});function j4(){return new qp}var qp,U4=d(()=>{"use strict";W1();Ct();kt();ag();qp=class extends xc{constructor(){super(t4(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,me(re.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var W4=d(()=>{"use strict"});var Nye,Mye,Aye,Oye,t0=d(()=>{"use strict";ge();Nye=D.open,Mye=D.closed,Aye=D.startingStyle,Oye=D.endingStyle});var nh=d(()=>{"use strict"});var Dye,G4=d(()=>{"use strict";ge();Dye=Fe.popupOpen});var Hye,Fye,Bye,zye,o0=d(()=>{"use strict";ge();Hye=D.open,Fye=D.closed,Bye=D.startingStyle,zye=D.endingStyle});var Y4=d(()=>{"use strict";W4();t0();nh();Zg();Jg();G4();o0()});function X4(e){let t=K4.useRef(!0);t.current&&(t.current=!1,e())}var K4,Z4=d(()=>{"use strict";"use client";K4=a(L(),1)});function J4(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var Q4=d(()=>{"use strict"});function Ui(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function eN(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!J4(e,t,(o,r)=>Ui(o,r,n)):e!==t}function r0(e,t,n){return e?e.some(o=>o===void 0?!1:Ui(t,o,n)):!1}function Yp(e,t,n){return e?e.findIndex(o=>o===void 0?!1:Ui(o,t,n)):-1}function tJ(e,t){if(t!==i0)return o=>r0(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function s0(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(tJ(t,n)):Yp(e,t,n);return r===-1?null:r}function tN(e,t,n,o,r,i){return r0(o,t,r)?i!=null&&e>i&&r0(o,n[i],r)?i:e:e===i?s0(n,o,r,!0):i}function nN(e,t,n){return e.filter(o=>!Ui(t,o,n))}var i0,Kp=d(()=>{"use strict";Q4();i0=(e,t)=>Object.is(e,t)});function oh(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var oN=d(()=>{"use strict"});function nJ(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function sN(e){return nJ(e?.[0])}function oJ(e){return sN(e)?e.flatMap(t=>t.items):e}function aN(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(sN(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function a0(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return oh(e)}function Fs(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?oh(e.value):oh(e)}function l0(e,t,n){function o(){return a0(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=oJ(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function lN(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,iN.jsx)(rN.Fragment,{children:l0(r,t,n)},i)),o),[])}var rN,iN,rh=d(()=>{"use strict";"use client";rN=a(L(),1);oN();iN=a(S(),1)});var cN,dN,c0=d(()=>{"use strict";cN="data-valid",dN="data-invalid"});var el,rJ,uN,Jt,So=d(()=>{"use strict";c0();el={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},rJ={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},uN={disabled:!1,...rJ},Jt={valid(e){return e===null?null:e?{[cN]:""}:{[dN]:""}}}});function _t(e=!0){let t=ih.useContext(d0);if(t.setValidityData===$e&&!e)throw new Error(Ke(28));return t}var ih,iJ,d0,Gn=d(()=>{"use strict";"use client";tn();ih=a(L(),1);It();sc();So();iJ={invalid:void 0,name:void 0,validityData:{state:el,errors:[],error:"",value:"",initialValue:null},setValidityData:$e,disabled:void 0,setTouched:$e,setDirty:$e,setFilled:$e,setFocused:$e,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:uN,registerFieldControl:$e,validation:{getValidationProps:(e,t=Ge)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:$e,getInputControl:()=>null,commit:async()=>{},change:$e}},d0=ih.createContext(iJ)});function Bs(e,t,n,o,r=!0,i){let{registerFieldControl:s}=_t(),l=st(()=>Symbol());q(()=>{let p=l.current;if(!r){s(p,void 0);return}s(p,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,l,n]),q(()=>{let p=l.current;return()=>{s(p,void 0)}},[s,l])}var Xp=d(()=>{"use strict";"use client";Le();En();Gn()});function Mn(){return sh.useContext(sJ)}var sh,sJ,Wi=d(()=>{"use strict";"use client";sh=a(L(),1);sc();sJ=sh.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:$e,validationMode:"onSubmit",submitCountRef:{current:0}})});function Ft(){return ah.useContext(p0)}var ah,p0,Yo=d(()=>{"use strict";"use client";ah=a(L(),1);sc();p0=ah.createContext({controlId:void 0,registerControlId:$e,resetControlId:$e,labelId:void 0,setLabelId:$e,messageIds:[],setMessageIds:$e,getDescriptionProps:e=>e})});function zs(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Ft(),s=vt(),l=st(()=>Symbol()),p=u0.useRef(!1),c=u0.useRef(!1),f=X(()=>{!p.current||r===$e||(p.current=!1,r(l.current,void 0))});return q(()=>{if(!n||r===$e){f();return}let u;if(t!==void 0)c.current=!0,u=t;else if(c.current)u=s;else{i();return}if(u===void 0){f();return}p.current=!0,r(l.current,u)},[t,n,r,i,s,l,f]),q(()=>f,[f]),(n?o:void 0)??t??s}var u0,Zp=d(()=>{"use strict";"use client";u0=a(L(),1);Le();ot();En();sc();so();Yo()});function oi(){return lh.useContext(f0)?.direction??"ltr"}var lh,f0,Nc=d(()=>{"use strict";"use client";lh=a(L(),1),f0=lh.createContext(void 0)});var yve,vve,m0=d(()=>{"use strict";ge();yve=Fe.popupOpen,vve=Fe.pressed});function Mc(e,t,n){let{setFocused:o,focusOwnerRef:r}=_t(),i=X(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return q(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var ch=d(()=>{"use strict";"use client";Le();ot();Gn()});function mN(e,t){let n=aJ(t);return e.clientX>=n.left-dh&&e.clientX<=n.right+dh&&e.clientY>=n.top-dh&&e.clientY<=n.bottom+dh}function aJ(e){let t=e.getBoundingClientRect(),n=qe(e);if(ft.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,l=parseFloat(o.height)||0,p=parseFloat(r.width)||0,c=parseFloat(r.height)||0,f=Math.max(t.width,s,p),u=Math.max(t.height,l,c),m=f-t.width,g=u-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var dh,gN=d(()=>{"use strict";rn();jo();dh=5});function hN(e){return e==null?void 0:`${e}-label`}function bN(e,t){return e??t}var g0=d(()=>{"use strict";"use client"});function xN(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),l=o.useState("open"),p=o.useState("floatingId"),[c,f]=Ko.useState(null),u=Ko.useRef(null),m=$o(n),g=Ko.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=ZI({...e,elements:{...g,...c&&{reference:c}}}),v=Ko.useCallback(R=>{let w=De(R)?{getBoundingClientRect:()=>R.getBoundingClientRect(),getClientRects:()=>R.getClientRects(),contextElement:R}:R;f(w),h.refs.setReference(w)},[h.refs]),b=Ko.useMemo(()=>({...h.refs,setPositionReference:v,domReference:u}),[h.refs,v]),y=Ko.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),x=Ko.useMemo(()=>({...h,dataRef:o.context.dataRef,open:l,onOpenChange:o.setOpen,events:o.context.events,floatingId:p,refs:b,elements:y,nodeId:t,rootStore:o}),[h,b,y,t,o,l,p]);return q(()=>{s&&(u.current=s)},[s]),q(()=>{o.context.dataRef.current.floatingContext=x;let R=m?.nodesRef.current.find(w=>w.id===t);R&&(R.context=x)}),Ko.useMemo(()=>({...h,context:x,refs:b,elements:y,rootStore:o}),[h,b,y,x,o])}var Ko,yN=d(()=>{"use strict";"use client";Ko=a(L(),1);Le();B1();wt();zi()});var lJ,vN,wN=d(()=>{"use strict";Hi();lJ=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:l,middlewareData:p}=t,{element:c,padding:f=0}=Zr(e,t)||{};if(c==null)return{};let u=Zm(f),m={x:n,y:o},g=kp(r),h=Cp(g),v=await s.getDimensions(c),b=g==="y",y=b?"top":"left",x=b?"bottom":"right",R=b?"clientHeight":"clientWidth",w=i.reference[h]+i.reference[g]-m[g]-i.floating[h],_=m[g]-i.reference[g],k=l.floating[R]||i.floating[h],E=w/2-_/2,N=k/2-v[h]/2-1,I=Math.min(u[y],N),M=Math.min(u[x],N),C=I,P=k-v[h]-M,T=k/2-v[h]/2+E,O=Km(C,T,P),A=!p.arrow&&wo(r)!=null&&T!==O&&i.reference[h]/2-(T<C?I:M)-v[h]/2<0,V=A?T<C?T-C:T-P:0;return{[g]:m[g]+V,data:{[g]:O,centerOffset:T-O-V,...A&&{alignmentOffset:V}},reset:A}}}),vN=(e,t)=>{let{name:n,fn:o}=lJ(e);return{name:n,fn:o,options:[e,t]}}});var _N,SN=d(()=>{"use strict";_N={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Ac,h0=d(()=>{"use strict";Ac={sideX:"left",sideY:"top"}});var ph,uh,RN,CN,kN,EN,TN,b0=d(()=>{"use strict";ph="--available-width",uh="--available-height",RN="--anchor-width",CN="--anchor-height",kN="--transform-origin",EN="--positioner-width",TN="--positioner-height"});function ON(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function MN(e,t,n){let{rects:o,placement:r}=e;return{side:ON(t,yn(r),n),align:wo(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function fh(e){return cJ(e,xN)}function cJ(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:p,collisionPadding:c=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:m=!1,inline:g,keepMounted:h=!1,floatingRootContext:v,mounted:b,collisionAvoidance:y,shift:x,nodeId:R,adaptiveOrigin:w,lazyFlip:_=!1,externalTree:k}=e,E=y.side||"flip",N=y.align||"flip",I=y.fallbackAxisSide||"end",M=x?.crossAxis??!1,C=x?.rootBoundary,P=typeof n=="function"?n:void 0,T=X(P),O=P?T:n,A=ut(n),V=ut(b),B=oi()==="rtl",[H,F]=Ro.useState(null);!b&&H!==null&&F(null);let U=_==="placement",W=H?yn(H):null,$=H&&U?wo(H)||"center":null,z=W||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],Y=$||s,J=Y==="center"?z:`${z}-${Y}`,Q=c;typeof Q=="number"?Q={top:Q,right:Q,bottom:Q,left:Q}:Q&&(Q={top:Q.top||0,right:Q.right||0,bottom:Q.bottom||0,left:Q.left||0});let he=1,oe=r==="bottom"?he:0,be=r==="top"?he:0,Se=r==="right"?he:0,le=r==="left"?he:0,ve={boundary:p==="clipping-ancestors"?"clippingAncestors":p,padding:Q},ee=Ro.useRef(null),xe=ut(i),ae=ut(l),Ee=typeof i!="function"?i:0,Je=typeof l!="function"?l:0,de=[];g&&de.push(g),de.push(L1(nt=>{let Cn=MN(nt,r,B),zn=typeof xe.current=="function"?xe.current(Cn):xe.current,xn=typeof ae.current=="function"?ae.current(Cn):ae.current;return{mainAxis:zn,crossAxis:xn,alignmentAxis:xn}},[Ee,Je,B,r]));let Ve=N==="none"&&E!=="shift",ne=!Ve&&(f||M||E==="shift"),Ae=E==="none"?null:H1({...ve,padding:{top:Q.top+he+oe,right:Q.right+he+le,bottom:Q.bottom+he+be,left:Q.left+he+Se},mainAxis:!M&&E==="flip",crossAxis:N==="flip"?"alignment":!1,fallbackAxisSideDirection:I}),Qe=Ve?null:D1({...ve,rootBoundary:C,mainAxis:N!=="none",crossAxis:ne,limiter:f||M?void 0:V1(nt=>{if(!ee.current)return{};let{width:Cn,height:zn}=ee.current.getBoundingClientRect(),xn=lo(yn(nt.placement)),zr=xn==="y"?Cn:zn,no=xn==="y"?Q.left+Q.right:Q.top+Q.bottom;return{offset:zr/2+no/2}})},[ve,f,M,C,Q,N]);E==="shift"||N==="shift"||Y==="center"?de.push(Qe,Ae):de.push(Ae,Qe),de.push(F1({...ve,apply({elements:{floating:nt},availableWidth:Cn,availableHeight:zn,rects:xn}){if(!V.current)return;let zr=nt.style;zr.setProperty(IN,`${Cn}px`),zr.setProperty(NN,`${zn}px`);let no=qe(nt).devicePixelRatio||1,{x:Ql,y:Ye,width:Dt,height:kn}=xn.reference,mr=(Math.round((Ql+Dt)*no)-Math.round(Ql*no))/no,gr=(Math.round((Ye+kn)*no)-Math.round(Ye*no))/no;zr.setProperty(RN,`${mr}px`),zr.setProperty(CN,`${gr}px`)}}),vN(nt=>({element:ee.current||Ie(nt.elements.floating).createElement("div"),padding:ee.current?u:0}),[u]),{name:"transformOrigin",fn(nt){let{elements:{floating:Cn},middlewareData:zn,placement:xn,platform:zr,rects:no,y:Ql}=nt,Ye=yn(xn),Dt=wo(xn),kn=lo(Ye)==="y",mr=ee.current,gr=typeof i=="function"?i(MN(nt,r,B)):i,Cs;if(!mr&&Dt&&Math.abs(kn?zn.shift?.x||0:zn.shift?.y||0)<=1)Cs=Dt==="start"===(kn&&zr.isRTL?.(Cn)===!0)?"100%":"0%";else{let sp=kn?zn.arrow?.x||0:zn.arrow?.y||0,Yv=kn?mr?.clientWidth||0:mr?.clientHeight||0;Cs=`${sp+Yv/2}px`}let ec=Ye==="top"||Ye==="left"?`calc(100% + ${gr}px)`:`${-gr}px`;return ne&&kn&&Math.abs(zn.shift?.y||0)>gr&&(ec=`${no.reference.y+no.reference.height/2-Ql}px`),Cn.style.setProperty(kN,kn?`${Cs} ${ec}`:`${ec} ${Cs}`),{}}},_N,w),q(()=>{!b&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,v]);let dt=Ro.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:G,elements:Z,x:Oe,y:ie,middlewareData:fe,update:Ot,placement:yt,context:lt,isPositioned:Gt,floatingStyles:hn}=t({rootContext:v,open:h?b:void 0,placement:J,middleware:de,strategy:o,whileElementsMounted:h?void 0:(...nt)=>zp(...nt,dt),nodeId:R,externalTree:k}),{sideX:pe,sideY:et}=fe.adaptiveOrigin||Ac,tt=Gt?o:"fixed",bn=Ro.useMemo(()=>{let nt;return Gt?w?nt={position:tt,[pe]:Oe,[et]:ie}:nt={...hn,position:tt}:nt={position:tt,top:0,left:0},nt[IN]="100vw",nt[NN]="100vh",Gt||(nt.opacity=0),nt},[w,tt,pe,Oe,et,ie,hn,Gt]),eo=Ro.useRef(null);q(()=>{if(!b)return;let nt=A.current,Cn=typeof nt=="function"?nt():nt,xn=(AN(Cn)?Cn.current:Cn)||null||null;xn!==eo.current&&(G.setPositionReference(xn),eo.current=xn)},[b,G,O,A]),Ro.useEffect(()=>{if(!b)return;let nt=A.current;typeof nt!="function"&&AN(nt)&&nt.current!==eo.current&&(G.setPositionReference(nt.current),eo.current=nt.current)},[b,G,O,A]),Ro.useEffect(()=>{if(h&&b&&Z.reference&&Z.floating)return zp(Z.reference,Z.floating,Ot,dt)},[h,b,Z,Ot,dt]);let to=yn(yt),Lt=ON(r,to,B),Bn=wo(yt)||"center",Fr=!!fe.hide?.referenceHidden;q(()=>{_&&b&&Gt&&(to!==z||U&&Bn!==Y)&&F(yt)},[_,U,b,Gt,yt,to,Bn,z,Y]);let Br=Ro.useMemo(()=>({position:"absolute",top:fe.arrow?.y,left:fe.arrow?.x}),[fe.arrow]),Ma=fe.arrow?.centerOffset!==0;return Ro.useMemo(()=>({positionerStyles:bn,arrowStyles:Br,arrowRef:ee,arrowUncentered:Ma,side:Lt,align:Bn,physicalSide:to,anchorHidden:Fr,refs:G,context:lt,isPositioned:Gt,update:Ot}),[bn,Br,ee,Ma,Lt,Bn,to,Fr,G,lt,Gt,Ot])}function AN(e){return e!=null&&"current"in e}var Ro,IN,NN,x0=d(()=>{"use strict";"use client";Ro=a(L(),1);Hi();rn();Le();Ns();ot();_o();yN();Nc();wN();SN();h0();b0();IN=ph,NN=uh});function Oc(e){return e==="starting"?bP:Ge}var mh=d(()=>{"use strict";It();qa()});function gh(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:l=!1}){let p={...n};return l&&(p.pointerEvents="none"),ce("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:p},Oc(o),r],stateAttributesMapping:vr})}var y0=d(()=>{"use strict";"use client";ge();ze();mh()});function DN(e,t,n,o){let[r,i]=LN.useState(!1);q(()=>{if(!e||!t||n==null){i(!1);return}let s=Ie(n).documentElement.clientWidth,l=n.offsetWidth;i(s>0&&l>0&&l>=s-dJ)},[e,t,n]),Hm(e&&(!t||r),o)}var LN,dJ,VN=d(()=>{"use strict";"use client";LN=a(L(),1);rn();Aw();Le();dJ=20});var HN,FN,BN=d(()=>{"use strict";"use client";HN=a(L(),1);ze();FN=HN.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...l}=t;return ce("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},l]})})});var zN=d(()=>{"use strict"});var dwe,pwe,jN=d(()=>{"use strict";ge();dwe=Fe.popupOpen,pwe=Fe.pressed});var UN=d(()=>{"use strict"});var fwe,mwe,gwe,v0=d(()=>{"use strict";ge();fwe=Fe.popupOpen,mwe=D.startingStyle,gwe=D.endingStyle});var WN=d(()=>{"use strict";v0()});var xwe,ywe,vwe,wwe,w0=d(()=>{"use strict";ge();xwe=D.open,ywe=D.closed,vwe=D.startingStyle,wwe=D.endingStyle});var _0=d(()=>{"use strict"});var Swe,Rwe,Cwe,kwe,Ewe,S0=d(()=>{"use strict";ge();Swe=D.open,Rwe=D.closed,Cwe=D.anchorHidden,kwe=D.side,Ewe=D.align});var Pwe,Iwe,Nwe,Mwe,Awe,Owe,Lwe,R0=d(()=>{"use strict";ge();Pwe=D.open,Iwe=D.closed,Nwe=D.startingStyle,Mwe=D.endingStyle,Awe=D.side,Owe=D.align,Lwe=D.anchorHidden});var Vwe,Hwe,Fwe,Bwe,C0=d(()=>{"use strict";ge();Vwe=D.open,Hwe=D.closed,Fwe=D.side,Bwe=D.align});var XN=d(()=>{"use strict"});var ZN=d(()=>{"use strict"});var js=d(()=>{"use strict"});var JN=d(()=>{"use strict";zN();jN();m0();UN();WN();w0();_0();S0();R0();C0();ZN();js()});var QN,k0,eM=d(()=>{"use strict";"use client";QN=a(L(),1);Lm();ze();k0=QN.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:p,...c}=t,{getButtonProps:f,buttonRef:u}=yo({disabled:i,focusableWhenDisabled:s,native:l});return ce("button",t,{state:{disabled:i},ref:[n,u],props:[c,f]})})});var tM=d(()=>{"use strict"});var E0=d(()=>{"use strict";eM();tM()});var nM=d(()=>{"use strict"});function bh(){return hh.useContext(T0)}var hh,T0,xh=d(()=>{"use strict";"use client";hh=a(L(),1),T0=hh.createContext({disabled:!1})});function rM(e,t,n,o=!0,r,i){let[s,l]=oM.useState(),p=vt(r?`${r}-label`:void 0),c=!!i?.trim(),u=e??(c?void 0:t)??s;return q(()=>{let m=e||t||c||!o?void 0:vJ(n.current,p);s!==m&&l(m)}),u}function vJ(e,t){let n=wJ(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function wJ(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var oM,iM=d(()=>{"use strict";"use client";oM=a(L(),1);Le();so()});var sM=d(()=>{"use strict"});var Jwe,Qwe,aM=d(()=>{"use strict";qt();Jwe=He.startingStyle,Qwe=He.endingStyle});var lM=d(()=>{"use strict";sM();nM();aM()});function nl(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var yh=d(()=>{"use strict"});function N0(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function cM(e,t){let n=null;for(let o of e.keys())if(N0(o,t)){if(!o.validity.valid)return o;n??=o}return n}function dM(e){return{...el,valid:!e,customError:e}}function I0(e){return e&&e.validationMessage?[e.validationMessage]:[]}function pM(e){let{elementRef:t,formRef:n}=Mn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:p,state:c,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:h}=Ft(),v=ht(),b=$i.useRef(null),y=st(()=>new Map).current,x=$i.useRef(0),R=$i.useRef(null),w=$i.useCallback((I,M)=>(y.set(I,M),()=>{y.delete(I)}),[y]),_=X(()=>{let I=cM(y,t.current);return I&&y.get(I)?.controlRef.current||null}),k=X(async(I,M=!1)=>{x.current+=1;let C=x.current;function P(z,Y=l){let J=m.current??g;if(J==null)return;let Q=n.current.fields.get(J);if(!Q)return;let he=nl(z,Y);n.current.fields.set(J,{...Q,validityData:he})}function T(z,Y){let J=z.valid===!1?Y:[];return{value:I,state:z,error:J[0]??"",errors:J,initialValue:i.initialValue}}function O(z,Y){let J=z.validity.customError?z.validationMessage:"",Q=Y.replace(/\r\n?/g,`
`);z.setCustomValidity(Q),R.current=[z,Q,J]}function A(){let z=R.current;R.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function V(z,Y,J){let Q=T(z,Y);P(Q,J),o(Q)}function j(z){let Y=P0.reduce((Q,he)=>(Q[he]=z.validity[he],Q),{}),J=!1;for(let Q of P0)if(Q!=="valid"){if(Q==="valueMissing"&&Y[Q])J=!0;else if(Y[Q])return Y}return J&&!p.current&&(Y.valid=!0,Y.valueMissing=!1),Y}function B(){return y.size>0?cM(y,t.current):b.current}let H=B();function F(){return H=B(),H?.willValidate?j(H):dM(!1)}if(M){if(c.valid!==!1||!H)return;if(!H.validity.valueMissing){A();let z=B(),Y=z?.validity.customError?I0(z):[];V(dM(Y.length>0),Y,!1);return}for(let z of P0)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&H.validity[z])return}v.clear(),A();let U=F(),W=I0(H),$=f();if(W.length===0||$){let z=Array.from(n.current.fields.values()).reduce((Q,he)=>(he.name&&(Q[he.name]=he.getValue()),Q),{}),Y=r(I,z),J;if(typeof Y=="object"&&Y!==null&&"then"in Y){if(U.valid===!1?V(U,W):(u==="onSubmit"||!i.state.customError)&&(U.valid=null,V(U,W)),J=await Y,C!==x.current)return;U=F()}else J=Y;W=J?[].concat(J).filter(Boolean):[],W.length>0?(U.valid=!1,U.customError=!0,H?.willValidate&&O(H,W.join(`
`))):W=I0(H)}V(U,W)}),E=X((I,M=!1)=>{if(v.clear(),x.current+=1,M)return;let C=f();C&&I!==""&&s?v.start(s,()=>{k(I)}):k(I,!C)}),N=$i.useCallback((I,M={})=>gt(h(M),c.valid===!1&&!c.disabled&&!I?{"aria-invalid":!0}:Ge),[h,c.disabled,c.valid]);return $i.useMemo(()=>({getValidationProps:N,inputRef:b,registeredInputs:y,registerInput:w,getInputControl:_,commit:k,change:E}),[N,y,w,_,k,E])}var $i,P0,M0=d(()=>{"use strict";"use client";$i=a(L(),1);It();Tn();ot();En();Yo();ks();So();Wi();yh();P0=Object.keys(el)});var uM=d(()=>{"use strict"});var fM=d(()=>{"use strict";uM()});var mM=d(()=>{"use strict"});var gM=d(()=>{"use strict"});var m1e,g1e,hM=d(()=>{"use strict";qt();m1e=He.startingStyle,g1e=He.endingStyle});var bM=d(()=>{"use strict";gM();hM();lT();mM();aT()});function xM(e,t){let n=vt(e);return q(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var yM=d(()=>{"use strict";"use client";Le();so()});function vh(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=Ft(),p=X(g=>{l(g),r?.(g)}),c=xM(t,p),f=s??n;function u(g){if(i){i(g,f);return}if(!f)return;let h=TJ(g.currentTarget,f);je(h)&&PJ(h)}function m(g){let h=at(g.nativeEvent);yr(h,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!o&&u(g))}return o?{id:c,htmlFor:f,onMouseDown:m}:{id:c,onClick:m,onPointerDown(g){g.preventDefault()}}}function TJ(e,t){let n=e.getRootNode();for(;xo(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Ie(e).getElementById(t)}function PJ(e){e.focus({focusVisible:!0})}var A0=d(()=>{"use strict";"use client";wt();rn();ot();ji();yM();Yo()});var Lc,vM,wM=d(()=>{"use strict";"use client";Lc=a(L(),1);ic();Ts();ze();qt();vM=Lc.memo(Lc.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:l,...p}=t,c=Lc.useRef(null),{transitionStatus:f,setMounted:u}=Ur(l),g=ce("span",t,{ref:[n,c],state:{selected:l,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},p],stateAttributesMapping:io});return ro({batch:!0,enabled:!l,open:l,ref:c,onComplete(){l||u(!1)}}),g}))});var _M=d(()=>{"use strict"});var SM=d(()=>{"use strict"});var A1e,O1e,RM=d(()=>{"use strict";ge();A1e=Fe.popupOpen,O1e=Fe.pressed});var D1e,V1e,CM=d(()=>{"use strict";qt();D1e=He.startingStyle,V1e=He.endingStyle});var kM=d(()=>{"use strict";_M();m0();SM();RM();w0();_0();S0();R0();C0();XN();CM();v0();js()});var O0=d(()=>{"use strict"});function TM(e){let t=wh.useContext(OJ);if(t===void 0&&!e)throw new Error(Ke(69));return t}var wh,OJ,PM=d(()=>{"use strict";"use client";tn();wh=a(L(),1),OJ=wh.createContext(void 0)});function _h(e){let[t,n]=IM.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var IM,L0=d(()=>{"use strict";"use client";IM=a(L(),1)});function D0(e){let t=on(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=je(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(Os(n)!==i||Os(o)!==s)&&(n=i,o=s),{width:n,height:o}}var NM=d(()=>{"use strict";Hi();wt()});var Jp,Qp,V0=d(()=>{"use strict";Jp="--popup-width",Qp="--popup-height"});function OM(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:p}=e,c=rc(t,!0),f=jn(),u=Ch.useRef(null),m=X(i),g=X(s),h=Ch.useMemo(()=>LJ(l,p),[l,p]);q(()=>{if(!r){u.current=null;return}if(!t||!n)return;let v=AM(t,h);H0(t,"auto");let b=Rh(t,"position","static"),y=Rh(t,"transform","none"),x=Rh(t,"scale","1"),R=AM(n,{[ph]:"max-content",[uh]:"max-content"});function w(){b(),y(),R(),x()}if(m?.(),u.current===null){Sh(n,"max-content");let N=D0(t);return u.current=N,Sh(n,N),w(),g?.(null,N),v}Sh(n,"max-content");let _=u.current,k=D0(t);u.current=k,H0(t,_),w(),g?.(_,k),Sh(n,k);let E=new AbortController;return f.request(()=>{H0(t,k),c(()=>{t.style.setProperty(Jp,"auto"),t.style.setProperty(Qp,"auto")},E.signal)}),()=>{E.abort(),f.cancel(),v()}},[o,t,n,c,f,r,m,g,h])}function LJ(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?Ge:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function Rh(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function AM(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(Rh(e,o,r));return n.length?()=>{n.forEach(o=>o())}:$e}function H0(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(Jp,n),e.style.setProperty(Qp,o)}function Sh(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(EN,n),e.style.setProperty(TN,o)}var Ch,LM=d(()=>{"use strict";"use client";Ch=a(L(),1);jr();Le();ot();It();_m();NM();V0();b0()});var DM,VM,kh,HM=d(()=>{"use strict";"use client";DM=a(L(),1);Nc();VM=a(S(),1),kh=function(t){let{direction:n="ltr"}=t,o=DM.useMemo(()=>({direction:n}),[n]);return(0,VM.jsx)(f0.Provider,{value:o,children:t.children})}});var FM=d(()=>{"use strict";HM();Nc()});var Eh=d(()=>{"use strict";FM()});var BM,zM=d(()=>{"use strict";rn();Hi();h0();BM={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:l}=e,p=qe(r),c=p.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Ac};let u=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&p?.visualViewport)m={width:p.visualViewport.width,height:p.visualViewport.height};else if(u===p){let x=Ie(r);m={width:x.documentElement.clientWidth,height:x.documentElement.clientHeight}}else await i.isElement?.(u)&&(m=await i.getDimensions(u));let g=yn(l),h=t,v=n;g==="left"&&(h=m.width-(t+o.width)),g==="top"&&(v=m.height-(n+o.height));let b=g==="left"?"right":Ac.sideX,y=g==="top"?"bottom":Ac.sideY;return{x:h,y:v,data:{sideX:b,sideY:y}}}}});var jM,UM=d(()=>{"use strict";jM="data-activation-direction"});function qM(e){let{store:t,side:n,children:o}=e,r=oi(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),p=t.useState("payload"),c=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),m=_h(l?i:null),g=FJ(s,p),h=_n.useRef(null),[v,b]=_n.useState(null),[y,x]=_n.useState(null),R=_n.useRef(null),w=_n.useRef(null),_=rc(R,!0),k=jn(),E=_n.useRef(null),[N,I]=_n.useState(null),[M,C]=_n.useState(!1);q(()=>(t.set("adaptiveOrigin",BM),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let P=X(()=>{R.current?.style.setProperty("animation","none"),R.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),T=X(H=>{R.current?.style.removeProperty("animation"),R.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),H&&I(H)}),O=X(()=>{E.current?.abort();let H=new AbortController;E.current=H,_(()=>{b(null),I(null),h.current=null},H.signal)}),A=_n.useRef(null);q(()=>{(!l||!c)&&(A.current=null)},[l,c]),q(()=>{if(l&&i&&m&&i!==m&&A.current!==i&&h.current){b(h.current),C(!0);let H=HJ(m,i);x(H),A.current=i}},[l,i,m]),q(()=>{v!=null&&(E.current?.abort(),C(!0),k.request(()=>{$M.flushSync(()=>{C(!1)}),O()}))},[g,v,O,k]),q(()=>{let H=R.current;if(!H)return;let F=Ie(H).createElement("div");for(let U of Array.from(H.childNodes))F.appendChild(U.cloneNode(!0));h.current=F});let V=v!=null,j;V?j=(0,Dc.jsxs)(_n.Fragment,{children:[(0,Dc.jsx)("div",{"data-previous":!0,inert:Pc(!0),ref:w,style:{...N?{[Jp]:`${N.width}px`,[Qp]:`${N.height}px`}:null,position:"absolute"},"data-ending-style":M?void 0:""},"previous"),(0,Dc.jsx)("div",{"data-current":!0,ref:R,"data-starting-style":M?"":void 0,children:o},g)]}):j=(0,Dc.jsx)("div",{"data-current":!0,ref:R,children:o},g),q(()=>{let H=w.current;!H||!v||H.replaceChildren(...Array.from(v.childNodes))},[v]),OM({popupElement:f,positionerElement:u,mounted:c,content:p,onMeasureLayout:P,onMeasureLayoutComplete:T,side:n,direction:r});let B={activationDirection:VJ(y),transitioning:V};return{children:j,state:B}}function VJ(e){if(e)return`${WM(e.horizontal,5,"right","left")} ${WM(e.vertical,5,"down","up")}`}function WM(e,t,n,o){return e>t?n:e<-t?o:""}function HJ(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function FJ(e,t){let[n,o]=_n.useState(0),r=_n.useRef(e),i=_n.useRef(t),s=_n.useRef(!1);return q(()=>{let l=r.current,p=i.current,c=e!==l,f=t!==p;c?(o(u=>u+1),s.current=!f):s.current&&f&&(o(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var _n,$M,Dc,GM,YM=d(()=>{"use strict";"use client";_n=a(L(),1),$M=a(hr(),1);eh();jr();L0();Le();ot();rn();_m();LM();Eh();zM();V0();UM();Dc=a(S(),1),GM={activationDirection:e=>e?{[jM]:e}:null}});function Th(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var F0=d(()=>{"use strict"});var KM=d(()=>{"use strict"});var _0e,S0e,R0e,C0e,B0=d(()=>{"use strict";ge();_0e=D.open,S0e=D.closed,R0e=D.side,C0e=D.align});var E0e,T0e,P0e,I0e,z0=d(()=>{"use strict";ge();E0e=D.open,T0e=D.closed,P0e=D.startingStyle,I0e=D.endingStyle});var M0e,A0e,j0=d(()=>{"use strict";qt();M0e=He.startingStyle,A0e=He.endingStyle});var U0=d(()=>{"use strict"});var W0=d(()=>{"use strict"});var L0e,D0e,V0e,H0e,F0e,B0e,$0=d(()=>{"use strict";ge();L0e=D.open,D0e=D.closed,V0e=D.startingStyle,H0e=D.endingStyle,F0e=D.side,B0e=D.align});var G0=d(()=>{"use strict"});var j0e,U0e,W0e,$0e,G0e,q0=d(()=>{"use strict";ge();j0e=D.open,U0e=D.closed,W0e=D.anchorHidden,$0e=D.side,G0e=D.align});var Y0=d(()=>{"use strict"});var Y0e,K0e,K0=d(()=>{"use strict";qt();Y0e=He.startingStyle,K0e=He.endingStyle});var Z0e,J0e,sA=d(()=>{"use strict";ge();Z0e=Fe.popupOpen,J0e=Fe.pressed});var aA=d(()=>{"use strict"});var lA=d(()=>{"use strict"});var e_e,X0=d(()=>{"use strict";ge();e_e=Fe.popupOpen});var dA=d(()=>{"use strict"});var pA=d(()=>{"use strict"});var uA=d(()=>{"use strict";KM();B0();z0();O0();j0();U0();W0();$0();G0();q0();Y0();K0();sA();aA();lA();js();X0();dA();pA()});var fA=d(()=>{"use strict"});var o_e,r_e,mA=d(()=>{"use strict";ge();o_e=Fe.popupOpen,r_e=Fe.pressed});var gA=d(()=>{"use strict";fA();mA();z0();G0();q0();$0();B0();U0();O0();j0();W0();Y0();K0();X0();js()});function hA(){return Ph.useContext(YJ)??KJ}var Ph,YJ,KJ,bA=d(()=>{"use strict";"use client";Ph=a(L(),1),YJ=Ph.createContext(void 0),KJ={disableStyleElements:!1}});var xA=d(()=>{"use strict"});var yA,vA=d(()=>{"use strict";"use client";wc();s4();yA=Hp(function(t){return i4("dialog",t)})});var An={};Pt(An,{Backdrop:()=>l4,Close:()=>p4,Description:()=>m4,Handle:()=>qp,Popup:()=>_4,Portal:()=>E4,Root:()=>yA,Title:()=>I4,Trigger:()=>V4,Viewport:()=>B4,createHandle:()=>j4});var wA=d(()=>{"use strict";c4();u4();g4();S4();T4();vA();z4();N4();H4();U4()});var __e,Z0=d(()=>{"use strict";ge();__e=Fe.popupOpen});var Us=d(()=>{"use strict";wA();t0();nh();Zg();Jg();o0();Z0()});var SA=d(()=>{"use strict"});var RA=d(()=>{"use strict"});var C_e,k_e,E_e,T_e,CA=d(()=>{"use strict";ge();C_e=D.open,k_e=D.closed,E_e=D.startingStyle,T_e=D.endingStyle});function ol(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var J0=d(()=>{"use strict"});var N_e,M_e,kA=d(()=>{"use strict";ge();N_e=D.open,M_e=D.closed});var EA=d(()=>{"use strict"});var TA=d(()=>{"use strict"});var O_e,L_e,D_e,V_e,PA=d(()=>{"use strict";ge();O_e=D.open,L_e=D.closed,D_e=D.startingStyle,V_e=D.endingStyle});var F_e,B_e,z_e,j_e,IA=d(()=>{"use strict";ge();F_e=D.open,B_e=D.closed,z_e=D.startingStyle,j_e=D.endingStyle});var NA=d(()=>{"use strict";TA();RA();PA();SA();CA();kA();EA();IA();Z0();nh()});function Nh(e=!1){let t=Ih.useContext(rQ);if(!t&&!e)throw new Error(Ke(86));return t}var Ih,rQ,Q0=d(()=>{"use strict";"use client";tn();Ih=a(L(),1),rQ=Ih.createContext(void 0)});var Ws,MA,Mh,AA=d(()=>{"use strict";"use client";Ws=a(L(),1);ot();En();so();Yo();MA=a(S(),1),Mh=function(t){let n=vt(),[o,r]=Ws.useState(n),[i,s]=Ws.useState(),[l,p]=Ws.useState([]),c=o===void 0?n:o,f=st(()=>new Map),{messageIds:u}=Ft(),m=X((b,y)=>{let x=f.current;y===void 0?x.delete(b):x.set(b,y),r(R=>{if(x.size===0)return R;let w;for(let _ of x.values()){if(_===R)return R;w===void 0&&(w=_)}return w})}),g=X(()=>{f.current.size===0&&r(n)}),h=Ws.useCallback(b=>{let y=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return y.push(...u,...l),{...b,"aria-describedby":Array.from(new Set(y)).join(" ")||void 0}},[u,l]),v=Ws.useMemo(()=>({controlId:c,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:l,setMessageIds:p,getDescriptionProps:h}),[c,m,g,i,s,l,p,h]);return(0,MA.jsx)(p0.Provider,{value:v,children:t.children})}});var e_=d(()=>{"use strict";AA()});function OA(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:p,validityData:c}=e,{formRef:f}=Mn(),u=Ah.useRef(null),m=Ah.useRef(null),g=Ah.useRef(!1),h=X(()=>{let _=m.current;if(_)return _.getValue?_.getValue():_.value});function v(_){return _.value===void 0?h():_.value}let b=X(()=>{let _=m.current;if(r.current=!0,!_){n(c.value);return}n(v(_))});function y(){let _=m.current;!_||!_.id||f.current.fields.set(_.id,{getValue:h,name:i??_.name,controlRef:_.controlRef,validityData:nl(c,o),validate:b})}function x(_=m.current?.id){_&&f.current.fields.delete(_)}function R(_){if(g.current)return;g.current=!0;let k=v(_);p(E=>E.initialValue===k?E:{...E,initialValue:k})}q(()=>{let _=m.current;!_||!_.id||(s(i?void 0:_.name),f.current.fields.set(_.id,{getValue:h,name:i??_.name,controlRef:_.controlRef,validityData:nl(c,o),validate:b}))},[f,h,o,i,s,b,c]),q(()=>{let _=f.current.fields;return()=>{let k=m.current?.id;k&&_.delete(k)}},[f]);let w=X((_,k)=>{if(!k){u.current===_&&(u.current=null,t(void 0,!0),x(),m.current=null,s(void 0),l.current=void 0);return}let E=m.current?.id,N=u.current;N&&N!==_&&t(void 0,!0),u.current=_,m.current=k,i||s(k.name),l.current=k.id,E&&E!==k.id&&x(E),R(k),y()});return[b,w]}var Ah,LA=d(()=>{"use strict";"use client";Ah=a(L(),1);Le();ot();yh();Wi()});var an,Oh,iQ,DA,VA=d(()=>{"use strict";"use client";an=a(L(),1);Le();ot();Gn();So();Q0();Wi();e_();ze();M0();LA();Oh=a(S(),1),iQ=an.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Mn(),{render:s,className:l,validate:p,validationDebounceTime:c=0,validationMode:f=r,name:u,disabled:m=!1,invalid:g,dirty:h,touched:v,actionsRef:b,style:y,...x}=t,R=Nh(!0)?.disabled,w=X(p||(()=>null)),_=R||m,[k,E]=an.useState(!1),[N,I]=an.useState(!1),[M,C]=an.useState(!1),[P,T]=an.useState(!1),O=an.useRef(void 0),A=h??N,V=v??k,j=an.useRef(A),B=an.useRef(void 0),[H,F]=an.useState(),U=u??H;q(()=>{h!==void 0&&(j.current=h)},[h]);let W=X(Ee=>{h===void 0&&(Ee&&(j.current=!0),I(Ee))}),$=X(Ee=>{v===void 0&&E(Ee)}),z=X(()=>f==="onChange"||f==="onSubmit"&&i.current>0),Y=U&&Object.hasOwn(o,U)?o[U]:null,J=!!(Array.isArray(Y)?Y.length:Y),Q=g===!0||J,[he,oe]=an.useState({state:el,error:"",errors:[],value:null,initialValue:null}),be=!Q&&(_?null:he.state.valid),Se=an.useMemo(()=>({disabled:_,touched:V,dirty:A,valid:be,filled:M,focused:P}),[_,V,A,be,M,P]),le=pM({setValidityData:oe,validate:w,validityData:he,validationDebounceTime:c,invalid:Q,markedDirtyRef:j,state:Se,shouldValidateOnChange:z,validationMode:f,registeredFieldIdRef:B}),[ve,ee]=OA({change:le.change,commit:le.commit,invalid:Q,markedDirtyRef:j,name:u,setRegisteredFieldName:F,registeredFieldIdRef:B,setValidityData:oe,validityData:he});an.useImperativeHandle(b,()=>({validate:ve}),[ve]);let xe=an.useMemo(()=>({invalid:Q,name:U,validityData:he,setValidityData:oe,disabled:_,setTouched:$,setDirty:W,setFilled:C,setFocused:T,focusOwnerRef:O,validationMode:f,shouldValidateOnChange:z,state:Se,registerFieldControl:ee,validation:le}),[Q,U,he,_,$,W,C,T,f,z,Se,ee,le]),ae=ce("div",t,{ref:n,state:Se,props:x,stateAttributesMapping:Jt});return(0,Oh.jsx)(d0.Provider,{value:xe,children:ae})}),DA=an.forwardRef(function(t,n){return(0,Oh.jsx)(Mh,{children:(0,Oh.jsx)(iQ,{...t,ref:n})})})});var eu,HA,FA=d(()=>{"use strict";"use client";eu=a(L(),1);Gn();So();ze();Yo();A0();xh();HA=eu.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:l=!0,...p}=t,c=_t(!1),f=bh(),{labelId:u}=Ft(),m={...c.state,disabled:c.disabled||f.disabled},g=eu.useRef(null),h=vh({id:u??s,native:l});return ce("label",t,{ref:[n,g],state:m,props:[h,p],stateAttributesMapping:Jt})})});var rl,t_,sQ,BA,zA=d(()=>{"use strict";"use client";rl=a(L(),1);Le();Gn();Yo();So();Wi();ze();so();Ts();qt();ic();t_=a(S(),1),sQ={...Jt,...io},BA=rl.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:l,...p}=t,c=vt(r),{validityData:f,state:u,name:m}=_t(!1),{setMessageIds:g}=Ft(),{errors:h}=Mn(),v=m&&Object.hasOwn(h,m)?h[m]:null,b=!!(Array.isArray(v)?v.length:v),y=typeof s=="string",x=!1;s===!0?x=!0:u.disabled?x=!1:y?x=!!f.state[s]:x=b||f.state.valid===!1;let{mounted:R,transitionStatus:w,setMounted:_}=Ur(x);q(()=>{if(!(!x||!c))return g(V=>V.concat(c)),()=>{g(V=>V.filter(j=>j!==c))}},[x,c,g]);let k=rl.useRef(null),[E,N]=rl.useState(null),[I,M]=rl.useState(null),C=f.error;!y&&b?C=v:f.errors.length>1&&(C=f.errors);let P=C;Array.isArray(C)&&(P=C.length>1?(0,t_.jsx)("ul",{children:C.map(V=>(0,t_.jsx)("li",{children:V},V))}):C[0]);let T=Array.isArray(C)?JSON.stringify(C):C;x&&T!==I&&(M(T),N(P)),ro({open:x,ref:k,onComplete(){x||_(!1)}});let O={...u,transitionStatus:w},A=ce("div",t,{ref:[n,k],state:O,props:[{id:c,children:x?P:E},p],stateAttributesMapping:sQ,enabled:R});return R?A:null})});var jA,UA,WA=d(()=>{"use strict";"use client";jA=a(L(),1);Le();Gn();Yo();So();so();ze();xh();UA=jA.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...l}=t,p=vt(r),c=_t(!1),f=bh(),{setMessageIds:u}=Ft(),m={...c.state,disabled:c.disabled||f.disabled};return q(()=>{if(p)return u(h=>h.concat(p)),()=>{u(h=>h.filter(v=>v!==p))}},[p,u]),ce("p",t,{ref:n,state:m,props:[{id:p},l],stateAttributesMapping:Jt})})});var Lh,$A,GA=d(()=>{"use strict";"use client";Lh=a(L(),1);Le();ot();Tn();Gn();ch();Xp();Wi();Yo();Zp();So();ze();Ic();Ct();kt();$A=Lh.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:l,disabled:p=!1,onValueChange:c,defaultValue:f,autoFocus:u=!1,style:m,...g}=t,{state:h,name:v,disabled:b,setTouched:y,setDirty:x,validityData:R,setFilled:w,validationMode:_,validation:k}=_t(),{clearErrors:E,elementRef:N,submitCountRef:I}=Mn(),M=b||p,C=v??s,P={...h,disabled:M},{labelId:T}=Ft(),O=zs({id:i}),A=l!==void 0,V=l==null?void 0:String(l),j=X(()=>k.inputRef.current?.value);Bs(k.inputRef,O,V,j,!M,s),q(()=>{let W=V??k.inputRef.current?.value;W!==void 0&&w(W!=="")},[V,f,k.inputRef,w]),ni(V,()=>{V!==void 0&&(E(C),x(V!==(R.initialValue??"")),k.change(V))});let B=Lh.useRef(null),H=Mc(M,B),F=ht();return ce("input",t,{ref:[n,B],state:P,props:[{id:O,disabled:M,name:C,ref:k.inputRef,"aria-labelledby":T,autoFocus:u,...A?{value:l}:{defaultValue:f},onChange(W){let $=W.currentTarget.value,z=me(re.none,W.nativeEvent);c?.($,z),!A&&(x($!==(R.initialValue??"")),w($!==""),!W.nativeEvent.defaultPrevented&&!z.isCanceled&&(E(C),k.change($)))},onFocus(){H(!0)},onBlur(W){if(y(!0),H(!1),_==="onBlur"){let $=W.currentTarget.value;k.commit($),A&&queueMicrotask(()=>{let z=k.inputRef.current?.value;z!==void 0&&z!==$&&z!==(R.initialValue??"")&&k.commit(z)})}},onKeyDown(W){if(W.currentTarget.tagName==="INPUT"&&W.key==="Enter"){y(!0);let $=W.currentTarget.value,z=W.currentTarget.form;if(z&&z===N.current&&!W.defaultPrevented){let Y=W.currentTarget,J=I.current;F.start(0,()=>{I.current===J&&k.commit(Y.value)})}else k.commit($)}}},g,W=>k.getValidationProps(M,W)],stateAttributesMapping:Jt})})});var tu,qA,YA,KA=d(()=>{"use strict";"use client";tu=a(L(),1);Gn();yh();ic();qA=a(S(),1),YA=function(t){let{children:n}=t,{validityData:o,invalid:r}=_t(!1),i=tu.useMemo(()=>nl(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:l}=Ur(s),p=tu.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,qA.jsx)(tu.Fragment,{children:n(p)})}});var Dh,n_,XA,ZA=d(()=>{"use strict";"use client";Dh=a(L(),1);Gn();So();ze();xh();e_();n_=a(S(),1),XA=Dh.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...l}=t,{state:p,disabled:c}=_t(!1),f=c||s,u={...p,disabled:f},m=Dh.useMemo(()=>({disabled:f}),[f]),g=ce("div",t,{ref:n,state:u,props:l,stateAttributesMapping:Jt});return(0,n_.jsx)(Mh,{children:(0,n_.jsx)(T0.Provider,{value:m,children:g})})})});var Bt={};Pt(Bt,{Control:()=>$A,Description:()=>UA,Error:()=>BA,Item:()=>XA,Label:()=>HA,Root:()=>DA,Validity:()=>YA});var JA=d(()=>{"use strict";VA();FA();zA();WA();GA();KA();ZA()});var QA=d(()=>{"use strict"});var e6=d(()=>{"use strict"});var vRe,wRe,t6=d(()=>{"use strict";qt();vRe=He.startingStyle,wRe=He.endingStyle});var n6=d(()=>{"use strict"});var o6=d(()=>{"use strict"});var Xo=d(()=>{"use strict";JA();QA();e6();t6();n6();c0();o6()});var r6=d(()=>{"use strict"});var i6=d(()=>{"use strict"});var s6=d(()=>{"use strict";r6();i6()});var a6=d(()=>{"use strict"});var l6,c6,nu,d6=d(()=>{"use strict";"use client";l6=a(L(),1);Xo();c6=a(S(),1),nu=l6.forwardRef(function(t,n){return(0,c6.jsx)(Bt.Control,{ref:n,...t})})});var p6=d(()=>{"use strict"});var Vh=d(()=>{"use strict";d6();p6()});var o_,u6=d(()=>{"use strict";o_="data-composite-item-active"});function f6(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:p,enableHomeAndEndKeys:c=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:m=Bo}=e,[g,h]=il.useState(0),v=o!=null,b=il.useRef(null),y=oo(b,p),x=il.useRef([]),R=il.useRef(!1),w=il.useRef(null),_=s??g,k=X((C,P=!1)=>{if(w.current=x.current[C]??null,(l??h)(C),P){let T=x.current[C];Y1(b.current,T,i,n)}}),E=X(C=>{if(C.size===0)return;if(R.current){let A=x.current,V=A.indexOf(w.current);if(V===-1){let j=A[_];!j||Bi(A,_,u)?k(gQ(A,u)):w.current=j}else V!==_&&k(V);return}R.current=!0;let P=Array.from(C.keys()),T=P.find(A=>A?.hasAttribute(o_))??null,O=T?C.get(T)?.index??-1:-1;if(O!==-1)k(O);else if(Bi(P,_,u)){let A=Ls(P,{disabledIndices:u});Fi(P,A)||k(A)}Y1(b.current,T,i,n)});q(()=>{if(u==null||s!=null||!R.current)return;let C=x.current;if(Bi(C,_,u)){let P=Ls(C,{disabledIndices:u});Fi(C,P)||k(P)}},[u,s,_,x,k]);let N=X((C,P,T)=>r?r(C,P,T,x):T),I=X(C=>{let P=C.key===Kg||C.key===Xg;if(!Tc.has(C.key)||!c&&P||hQ(C,m)||!b.current)return;let O=i==="rtl",A=O?qg:Yg,V=O?Yg:qg,j=n==="vertical"?Gg:A,B=n==="vertical"?$g:V,H=at(C.nativeEvent);if(H!=null&&q1(H)&&!Th(H)){let Y=H.selectionStart,J=H.selectionEnd,Q=H.value;if(Y==null||C.shiftKey||Y!==J||C.key!==B&&Y<Q.length||C.key!==j&&Y>0)return}let F=_,U=Wa(x,u),W=mc(x,u);o!=null&&(F=o({disabledIndices:u,elementsRef:x,event:C,highlightedIndex:_,loopFocus:t,maxIndex:W,minIndex:U,onLoop:N,orientation:n,rtl:O}));let $=n!=="vertical"&&C.key===A||n!=="horizontal"&&C.key===Gg,z=n!=="vertical"&&C.key===V||n!=="horizontal"&&C.key===$g;c&&(C.key===Kg?F=U:C.key===Xg&&(F=W)),F===_&&($||z)&&(t&&F===W&&$?(F=U,r&&(F=r(C,_,F,x))):t&&F===U&&z?(F=W,r&&(F=r(C,_,F,x))):F=Ls(x.current,{startingIndex:F,decrement:z,disabledIndices:u})),F!==_&&!Fi(x.current,F)&&(f&&C.stopPropagation(),(v||P||$||z)&&C.preventDefault(),k(F,!0),queueMicrotask(()=>{x.current[F]?.focus()}))});return{props:{ref:y,onFocus(C){let P=b.current,T=at(C.nativeEvent);!P||T==null||!q1(T)||T.setSelectionRange(0,T.value.length)},onKeyDown:I},highlightedIndex:_,onHighlightedIndexChange:k,elementsRef:x,onMapChange:E,relayKeyboardEvent:I}}function gQ(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||Bi(e,o,t))){if(r.hasAttribute(o_))return o;n===-1&&(n=o)}}return Math.max(n,0)}function hQ(e,t){for(let n of b4)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var il,m6=d(()=>{"use strict";"use client";il=a(L(),1);F0();ot();Aa();Le();It();Up();u6();ji()});function h6(e){let{render:t,className:n,style:o,refs:r=Bo,props:i=Bo,state:s=Ge,stateAttributesMapping:l,highlightedIndex:p,onHighlightedIndexChange:c,orientation:f,grid:u,loopFocus:m,onLoop:g,enableHomeAndEndKeys:h,onMapChange:v,stopEventPropagation:b=!0,rootRef:y,disabledIndices:x,modifierKeys:R,highlightItemOnHover:w=!1,tag:_="div",...k}=e,E=oi(),{props:N,highlightedIndex:I,onHighlightedIndexChange:M,elementsRef:C,onMapChange:P,relayKeyboardEvent:T}=f6({grid:u,loopFocus:m,onLoop:g,orientation:f,highlightedIndex:p,onHighlightedIndexChange:c,rootRef:y,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:E,disabledIndices:x,modifierKeys:R}),O=ce(_,e,{state:s,ref:r,props:[N,...i,k],stateAttributesMapping:l}),A=g6.useMemo(()=>({highlightedIndex:I,onHighlightedIndexChange:M,highlightItemOnHover:w,relayKeyboardEvent:T}),[I,M,w,T]);return(0,r_.jsx)(yw.Provider,{value:A,children:(0,r_.jsx)(Cm,{elementsRef:C,onMapChange:V=>{v?.(V),P(V)},children:O})})}var g6,r_,b6=d(()=>{"use strict";"use client";g6=a(L(),1);It();hw();m6();vw();ze();Nc();r_=a(S(),1)});var x6=d(()=>{"use strict"});var y6=d(()=>{"use strict";x6()});var v6=d(()=>{"use strict"});var w6=d(()=>{"use strict";v6()});var _6=d(()=>{"use strict"});var S6=d(()=>{"use strict"});var KRe,XRe,ZRe,JRe,R6=d(()=>{"use strict";ge();KRe=D.open,XRe=D.closed,ZRe=D.startingStyle,JRe=D.endingStyle});var C6=d(()=>{"use strict"});var eCe,tCe,k6=d(()=>{"use strict";ge();eCe=Fe.popupOpen,tCe=Fe.pressed});var oCe,rCe,iCe,sCe,aCe,E6=d(()=>{"use strict";ge();oCe=D.open,rCe=D.closed,iCe=D.anchorHidden,sCe=D.side,aCe=D.align});var cCe,dCe,pCe,uCe,T6=d(()=>{"use strict";ge();cCe=D.open,dCe=D.closed,pCe=D.startingStyle,uCe=D.endingStyle});var mCe,gCe,hCe,bCe,xCe,yCe,vCe,P6=d(()=>{"use strict";ge();mCe=D.open,gCe=D.closed,hCe=D.startingStyle,bCe=D.endingStyle,xCe=D.anchorHidden,yCe=D.side,vCe=D.align});var _Ce,SCe,RCe,CCe,I6=d(()=>{"use strict";ge();_Ce=D.open,SCe=D.closed,RCe=D.side,CCe=D.align});var N6=d(()=>{"use strict"});var ECe,M6=d(()=>{"use strict";ge();ECe=Fe.popupOpen});var A6=d(()=>{"use strict";C6();R6();k6();_6();E6();T6();S6();P6();I6();N6();M6()});var O6=d(()=>{"use strict"});var L6=d(()=>{"use strict"});var D6=d(()=>{"use strict"});var V6=d(()=>{"use strict"});var H6=d(()=>{"use strict"});var F6=d(()=>{"use strict"});var B6=d(()=>{"use strict"});var z6=d(()=>{"use strict"});var j6=d(()=>{"use strict";O6();L6();D6();V6();H6();F6();B6();z6()});var U6=d(()=>{"use strict"});var W6=d(()=>{"use strict"});var $6=d(()=>{"use strict"});var G6=d(()=>{"use strict";U6();W6();$6();js()});var q6=d(()=>{"use strict"});var MCe,ACe,Y6=d(()=>{"use strict";ge();MCe=Fe.popupOpen,ACe=Fe.pressed});var K6=d(()=>{"use strict"});var LCe,DCe,VCe,HCe,FCe,X6=d(()=>{"use strict";ge();LCe=D.open,DCe=D.closed,VCe=D.anchorHidden,HCe=D.side,FCe=D.align});var Z6=d(()=>{"use strict"});var zCe,jCe,UCe,WCe,$Ce,GCe,J6=d(()=>{"use strict";ge();zCe=D.open,jCe=D.closed,UCe=D.startingStyle,WCe=D.endingStyle,$Ce=D.side,GCe=D.align});var YCe,KCe,XCe,ZCe,Q6=d(()=>{"use strict";ge();YCe=D.open,KCe=D.closed,XCe=D.side,ZCe=D.align});var QCe,eke,tke,nke,e7=d(()=>{"use strict";ge();QCe=D.open,eke=D.closed,tke=D.startingStyle,nke=D.endingStyle});var t7=d(()=>{"use strict"});var n7=d(()=>{"use strict"});var o7=d(()=>{"use strict";q6();Y6();K6();X6();Z6();J6();Q6();e7();t7();n7()});var Hh,r7,i7,s7,a7=d(()=>{"use strict";"use client";Hh=a(L(),1),r7=a(hr(),1);sg();i7=a(S(),1),s7=Hh.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:l,...p}=t,{node:c,subtree:f}=ig({container:r,ref:n,componentProps:t,elementProps:p});return!f&&!c?null:(0,i7.jsxs)(Hh.Fragment,{children:[f,c&&r7.createPortal(o,c)]})})});var l7=d(()=>{"use strict"});var ake,c7=d(()=>{"use strict";ge();ake=Fe.popupOpen});var d7=d(()=>{"use strict"});var cke,dke,pke,uke,fke,p7=d(()=>{"use strict";ge();cke=D.open,dke=D.closed,pke=D.anchorHidden,uke=D.side,fke=D.align});var gke,hke,bke,xke,yke,vke,u7=d(()=>{"use strict";ge();gke=D.open,hke=D.closed,bke=D.startingStyle,xke=D.endingStyle,yke=D.side,vke=D.align});var _ke,Ske,Rke,Cke,f7=d(()=>{"use strict";ge();_ke=D.open,Ske=D.closed,Rke=D.side,Cke=D.align});var Eke,Tke,Pke,Ike,m7=d(()=>{"use strict";ge();Eke=D.open,Tke=D.closed,Pke=D.startingStyle,Ike=D.endingStyle});var g7=d(()=>{"use strict"});var h7=d(()=>{"use strict"});var b7=d(()=>{"use strict";l7();c7();d7();p7();u7();f7();m7();g7();h7()});var x7=d(()=>{"use strict"});var y7=d(()=>{"use strict"});var v7=d(()=>{"use strict"});var w7=d(()=>{"use strict"});var _7=d(()=>{"use strict"});var S7=d(()=>{"use strict"});var R7=d(()=>{"use strict";y7();x7();v7();w7();_7();S7()});var C7=d(()=>{"use strict"});var i_,k7,E7=d(()=>{"use strict";"use client";i_=a(L(),1),k7=i_.createContext(void 0)});var T7=d(()=>{"use strict"});var Lke,Dke,P7=d(()=>{"use strict";qt();Lke=He.startingStyle,Dke=He.endingStyle});var I7=d(()=>{"use strict";T7();C7();P7()});var Sr,s_,gee,a_,N7=d(()=>{"use strict";"use client";Sr=a(L(),1);Sm();Le();Aa();ot();so();ji();Up();b6();Gn();Xp();So();M0();Q0();Wi();Yo();Ic();E7();s_=a(S(),1),gee=[G1],a_=Sr.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:l,onValueChange:p,value:c,defaultValue:f,form:u,name:m,inputRef:g,id:h,style:v,...b}=t,{setTouched:y,setFocused:x,validationMode:R,name:w,disabled:_,state:k,validation:E,setDirty:N,setFilled:I,validityData:M}=_t(),{labelId:C}=Ft(),{clearErrors:P,elementRef:T}=Mn(),O=Nh(!0),A=_||i,V=w??m,j=vt(h),[B,H]=Da({controlled:c,default:f,name:"RadioGroup",state:"value"}),[F,U]=Sr.useState(!1),W=X((ae,Ee)=>{p?.(ae,Ee),!Ee.isCanceled&&H(ae)}),$=E.getInputControl,z=Sr.useMemo(()=>({get current(){return $()}}),[$]),Y=Sr.useRef(null),J=Sr.useRef(null),Q=oo(Y,g),he=Sr.useRef(Q),oe=X(ae=>{Y.current===ae&&he.current===Q||(he.current=Q,Q?.(ae))});q(()=>{oe(Y.current)},[Q,oe]);let be=X(ae=>{if(ae){if(!ae.disabled){J.current||(J.current=ae);let Ee=Y.current;(ae.checked||Ee==null||Ee.disabled)&&oe(ae)}return()=>{J.current===ae&&(J.current=null),Y.current===ae&&oe(null)}}}),Se=X(()=>{let ae=T.current;if(!ae)return B??null;for(let Ee of E.registeredInputs.keys())if(Ee.checked&&N0(Ee,ae))return B??null;return null});Bs(z,j,B??null,Se,!A,m),ni(B,()=>{P(V),N(B!==M.initialValue),I(B!=null),E.change(B);let ae=J.current;B==null&&ae&&!ae.disabled&&oe(ae)});let le=C??O?.legendId,ve={...k,disabled:A??!1,required:l??!1,readOnly:s??!1},ee=Sr.useMemo(()=>({checkedValue:B,disabled:A,form:u,validation:E,name:V,readOnly:s,registerInputRef:be,required:l,setCheckedValue:W,setTouched:U,touched:F}),[B,A,u,E,V,s,be,l,W,U,F]),xe={id:h,role:"radiogroup","aria-required":l||void 0,"aria-disabled":A||void 0,"aria-readonly":s||void 0,"aria-labelledby":le,onBlur(ae){ue(ae.currentTarget,ae.relatedTarget)||(U(!1),y(!0),x(!1),R==="onBlur"&&E.commit(B))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&U(!0)}};return(0,s_.jsx)(k7.Provider,{value:ee,children:(0,s_.jsx)(h6,{render:o,className:r,style:v,state:ve,props:[xe,b,ae=>E.getValidationProps(A??!1,ae)],refs:[n],stateAttributesMapping:Jt,enableHomeAndEndKeys:!1,modifierKeys:gee})})})});var M7=d(()=>{"use strict"});var l_=d(()=>{"use strict";N7();M7()});var A7,Fh,ou,c_=d(()=>{"use strict";A7=a(S(),1),Fh="base-ui-disable-scrollbar",ou={className:Fh,getElement(e){return(0,A7.jsx)("style",{nonce:e,href:Fh,precedence:"base-ui:low",children:`.${Fh}{scrollbar-width:none}.${Fh}::-webkit-scrollbar{display:none}`})}}});var O7=d(()=>{"use strict"});var L7=d(()=>{"use strict"});var D7=d(()=>{"use strict"});function Vc(e,t){return Math.max(0,e-t)}function Hc(e,t){if(t<=0)return 0;let n=ol(e,0,t),o=n,r=t-n,i=o<=Co,s=r<=Co;return i&&s?o<=r?0:t:i?0:s?t:n}var Co,Bh=d(()=>{"use strict";J0();Co=1});var V7=d(()=>{"use strict"});var H7=d(()=>{"use strict"});var F7=d(()=>{"use strict"});var B7=d(()=>{"use strict"});var z7=d(()=>{"use strict"});var j7=d(()=>{"use strict"});var U7=d(()=>{"use strict";F7();L7();O7();V7();B7();H7();D7();z7();j7()});function St(){let e=Fc.useContext(d_);if(e===void 0)throw new Error(Ke(60));return e}function zh(){let e=Fc.useContext(p_);if(e===void 0)throw new Error(Ke(61));return e}var Fc,d_,p_,qn=d(()=>{"use strict";"use client";tn();Fc=a(L(),1),d_=Fc.createContext(void 0),p_=Fc.createContext(void 0)});var W7,$7=d(()=>{"use strict";Kp();rh();W7={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:Fs(t,o)!==""},hasNullItemLabel:(e,t)=>t?aN(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>Ui(t,r,n)):Ui(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function G7(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:p,form:c,autoComplete:f,disabled:u=!1,readOnly:m=!1,required:g=!1,modal:h=!0,actionsRef:v,inputRef:b,onOpenChangeComplete:y,items:x,multiple:R=!1,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:k=i0,highlightItemOnHover:E=!0,children:N}=e,{clearErrors:I}=Mn(),{setDirty:M,setTouched:C,setFocused:P,validityData:T,setFilled:O,name:A,disabled:V,validation:j,validationMode:B}=_t(),H=zs({id:t}),F=V||u,U=A??p,[W,$]=Da({controlled:n,default:R?o??Bo:o,name:"Select",state:"value"}),[z,Y]=Da({controlled:i,default:s,name:"Select",state:"open"}),J=Tt.useRef([]),Q=Tt.useRef([]),he=Tt.useRef(null),oe=Tt.useRef(null),be=Tt.useRef(0),Se=Tt.useRef(null),le=Tt.useRef([]),ve=Tt.useRef(!1),ee=Tt.useRef(null),xe=Tt.useRef(null),ae=Tt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Ee=Tt.useRef(!1),Je=Tt.useRef(W),{openMethod:de,triggerProps:Ve}=L4(z),ne=st(()=>new Go({id:H,labelId:void 0,modal:h,multiple:R,disabled:F,readOnly:m,required:g,highlightItemOnHover:E,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:k,value:W,open:z,mounted:z,transitionStatus:void 0,items:x,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Ge,triggerProps:Ge,itemRoot:{props:Ge,multiple:R,disabled:F,readOnly:m,isItemEqualToValue:k},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:$e,setOpen:$e,handleScrollArrowVisibility:$e,onOpenChangeComplete:$e,listRef:J,popupRef:he,scrollHandlerRef:oe,scrollArrowsMountedCountRef:be,valueRef:Se,valuesRef:le,labelsRef:Q,typingRef:ve,selectionRef:ae,firstItemTextRef:ee,selectedItemTextRef:xe,alignItemWithTriggerActiveRef:Ee,initialValueRef:Je},W7)).current,[Ae,Qe]=Tt.useState(!1),{mounted:dt,transitionStatus:G,forceUnmount:Z}=lg({open:z,ref:he,preventUnmountOnClose:Ae,setPreventUnmountOnClose:Qe,onUnmount(){ne.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),y?.(!1)}}),Oe=ne.useState("activeIndex"),ie=ne.useState("selectedIndex"),fe=ne.useState("triggerElement"),Ot=ne.useState("positionerElement"),yt=_h(de),lt=de??yt,Gt=Tt.useMemo(()=>R?"":Fs(W,_),[R,W,_]),hn=Tt.useMemo(()=>R&&Array.isArray(W)?W.map(Ye=>Fs(Ye,_)):Fs(W,_),[R,W,_]),pe=ut(fe),et=X(()=>hn);Bs(pe,H,W,et,!F,p);let tt=R?Array.isArray(W)&&W.length>0:W!=null&&Gt!=="";q(()=>{O(tt)},[tt,O]),q(function(){let Dt=s0(le.current,W,k,R);Dt===null&&(xe.current=null),!z&&ne.set("selectedIndex",Dt)},[R,z,W,k,ne]),ni(W,()=>{I(U),M(eN(W,T.initialValue,k)),j.change(W)});let bn=X((Ye,Dt)=>{let kn=Dt,mr=l1(kn);l?.(Ye,kn),!Dt.isCanceled&&(Ye||Qe(mr()),Y(Ye),!Ye&&(Dt.reason===re.focusOut||Dt.reason===re.outsidePress)&&(C(!0),P(!1),B==="onBlur"&&j.commit(W)))});Tt.useImperativeHandle(v,()=>({unmount:Z,close:()=>{ne.state.open&&bn(!1,me(re.imperativeAction))}}),[Z,bn,ne]);let eo=X((Ye,Dt)=>{r?.(Ye,Dt),!Dt.isCanceled&&$(Ye)}),to=X(Ye=>{let Dt=Vc(Ye.scrollHeight,Ye.clientHeight),kn=Hc(Ye.scrollTop,Dt),mr=kn>0,gr=kn<Dt;ne.set("scrollUpArrowVisible",mr),ne.set("scrollDownArrowVisible",gr)}),Lt=v1({open:z,onOpenChange:bn,elements:{reference:fe,floating:Ot}}),Bn=Lp(Lt,{enabled:!F,event:"mousedown"}),Fr=Xa(Lt),Br=T1(Lt,{enabled:!F,listRef:J,activeIndex:Oe,selectedIndex:ie,disabledIndices:Bo,onNavigate(Ye){Ye===null&&!z||ne.set("activeIndex",Ye)},focusItemOnHover:E}),Ma=P1(Lt,{enabled:!F&&(z||!m&&!R),listRef:Q,activeIndex:Oe,selectedIndex:ie,disabledIndices:Ye=>Th(J.current[Ye]),onMatch(Ye){z?ne.set("activeIndex",Ye):eo(le.current[Ye],me(re.none))},onTyping(Ye){ve.current=Ye}}),nt=Tt.useMemo(()=>gt(Ma.reference,Br.reference,Fr.reference,Bn.reference,Ve),[Bn.reference,Ma.reference,Br.reference,Fr.reference,Ve]),Cn=Tt.useMemo(()=>gt(yc,Ma.floating,Br.floating,Fr.floating),[Ma.floating,Br.floating,Fr.floating]),zn=Br.item??Ge,xn=Tt.useMemo(()=>({props:zn,multiple:R,disabled:F,readOnly:m,isItemEqualToValue:k}),[zn,R,F,m,k]);ne.useContextCallback("setValue",eo),ne.useContextCallback("setOpen",bn),ne.useContextCallback("handleScrollArrowVisibility",to),ne.useContextCallback("onOpenChangeComplete",y),X4(()=>{ne.update({popupProps:Cn,triggerProps:nt,itemRoot:xn})}),ne.useSyncedValues({id:H,modal:h,multiple:R,disabled:F,readOnly:m,required:g,highlightItemOnHover:E,value:W,open:z,mounted:dt,transitionStatus:G,popupProps:Cn,triggerProps:nt,itemRoot:xn,items:x,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:k,openMethod:lt});let zr=oo(b,j.inputRef),no=R?void 0:U,Ql=Tt.useMemo(()=>!R||!Array.isArray(W)||!U?null:W.map(Ye=>{let Dt=Fs(Ye,_);return(0,Bc.jsx)("input",{type:"hidden",form:c,name:U,value:Dt,disabled:F},Dt)}),[R,W,c,U,_,F]);return(0,Bc.jsxs)(d_.Provider,{value:ne,children:[(0,Bc.jsx)(p_.Provider,{value:Lt,children:N}),(0,Bc.jsx)("input",{...j.getValidationProps(F,{onFocus(){ne.state.triggerElement?.focus({focusVisible:!0})},onChange(Ye){if(Ye.nativeEvent.defaultPrevented||F||m)return;let Dt=Ye.currentTarget.value,kn=me(re.none,Ye.nativeEvent);function mr(){if(R)return;let gr=Dt.toLowerCase(),Cs=le.current.findIndex(sp=>Fs(sp,_).toLowerCase()===gr||a0(sp,w).toLowerCase()===gr);Cs===-1&&(Cs=le.current.findIndex((sp,Yv)=>{let iE=Q.current[Yv];return iE!=null&&iE.toLowerCase()===gr}));let ec=le.current[Cs];ec!=null&&eo(ec,kn)}ne.set("forceMount",!0),queueMicrotask(mr)}}),id:H&&no==null?`${H}-hidden-input`:void 0,form:c,name:no,autoComplete:f,value:Gt,disabled:F,required:g&&!(R&&tt),readOnly:m,ref:zr,style:U?$m:uc,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Ql]})}var Tt,Bc,q7=d(()=>{"use strict";"use client";Tt=a(L(),1);Gm();Aa();En();Z4();L0();F0();Sm();Le();ot();Ns();_c();It();_o();qn();Gn();Xp();Zp();i1();$7();Ct();kt();c1();Wi();rh();Kp();Ic();e0();Bh();qo();ks();sc();Bc=a(S(),1)});var Y7,K7,X7=d(()=>{"use strict";"use client";Y7=a(L(),1);ze();Gn();So();A0();g0();qn();K7=Y7.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l=s;delete l.id;let p=_t(),c=St(),f=c.useState("triggerElement"),u=c.useState("id"),m=hN(u),g=vh({id:m,fallbackControlId:f?.id??u,setLabelId(h){let v=typeof h=="function"?h(c.state.labelId):h;c.set("labelId",v)}});return ce("div",t,{ref:n,state:p.state,props:[g,s],stateAttributesMapping:Jt})})});var Q5e,e2e,Z7,u_=d(()=>{"use strict";ge();Q5e=Fe.popupOpen,e2e=Fe.pressed,Z7="data-popup-side"});var zc,kee,Eee,Q7,e8=d(()=>{"use strict";"use client";zc=a(L(),1);rn();Tn();Ns();qn();Gn();ch();Yo();ge();So();ze();gN();ji();ks();hp();Ct();kt();Zp();g0();u_();kee=400,Eee={...jT,...Jt,popupSide:e=>e?{[Z7]:e}:null,value:()=>null},Q7=zc.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:p,...c}=t,{setTouched:f,validationMode:u,validation:m,state:g,disabled:h}=_t(),{labelId:v}=Ft(),b=St(),y=b.useState("readOnly"),x=b.useState("required"),R=b.useState("disabled"),w=h||R||s,_=b.useState("open"),k=b.useState("mounted"),E=b.useState("value"),N=b.useState("triggerProps"),I=b.useState("positionerElement"),M=b.useState("listElement"),C=b.useState("popupSide"),P=b.useState("id"),T=b.useState("labelId"),O=b.useState("hasSelectedValue"),A=k&&I?C:null,V=i??P,j=bN(v,T);zs({id:i});let B=ut(I),H=zc.useRef(null),F=Mc(w,H),{getButtonProps:U,buttonRef:W}=yo({disabled:w,native:l}),$=b.useStateSetter("triggerElement"),z=ht(),Y=ht(),J=ht();zc.useEffect(()=>{if(_)return J.start(kee,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{J.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},Y.clear()},[_,b,Y,J]);let Q=gt(N,{id:V,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?M?.id??ja(I)?.id:void 0,"aria-labelledby":j,"aria-readonly":y||void 0,"aria-required":x||void 0,tabIndex:w?-1:0,onFocus(be){F(!0),_&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,me(re.none,be.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(be){ue(I,be.relatedTarget)||(f(!0),F(!1),u==="onBlur"&&m.commit(E))},onMouseDown(be){if(_)return;let Se=Ie(be.currentTarget);function le(ve){if(!H.current)return;let ee=ve.target;ue(H.current,ee)||ue(B.current,ee)||mN(ve,H.current)||b.context.setOpen(!1,me(re.cancelOpen,ve))}Y.start(0,()=>{Se.addEventListener("mouseup",le,{once:!0})})}},c,U),he=m.getValidationProps(w,Q);he.role="combobox";let oe={...g,open:_,disabled:w,value:E,readOnly:y,popupSide:A,placeholder:!O};return ce("button",t,{ref:[n,H,W,$],state:oe,stateAttributesMapping:Eee,props:he})})});var t8,Tee,n8,o8=d(()=>{"use strict";"use client";t8=a(L(),1);ze();qn();rh();Tee={value:()=>null},n8=t8.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:l,...p}=t,c=St(),f=c.useState("value"),u=c.useState("items"),m=c.useState("itemToStringLabel"),g=c.useState("hasSelectedValue"),h=!g&&s!=null&&i==null,v=c.useState("hasNullItemLabel",h),b={value:f,placeholder:!g},y=null;return typeof i=="function"?y=i(f):i!=null?y=i:h&&!v?y=s:Array.isArray(f)?y=lN(f,u,m):y=l0(f,u,m),ce("span",t,{state:b,ref:[n,c.context.valueRef],props:[{children:y},p],stateAttributesMapping:Tee})})});var r8,i8,s8=d(()=>{"use strict";"use client";r8=a(L(),1);ze();qn();ge();i8=r8.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,c={open:St().useState("open")};return ce("span",t,{state:c,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:dc})})});var a8,l8,c8,d8=d(()=>{"use strict";"use client";a8=a(L(),1);_o();qn();l8=a(S(),1),c8=a8.forwardRef(function(t,n){let o=St(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,l8.jsx)(Np,{ref:n,...t}):null})});var p8,Pee,u8,f8=d(()=>{"use strict";"use client";p8=a(L(),1);qn();ge();qt();ze();Pee={...vr,...io},u8=p8.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l=St(),p=l.useState("open"),c=l.useState("mounted"),f=l.useState("transitionStatus");return ce("div",t,{state:{open:p,transitionStatus:f},ref:n,props:[{role:"presentation",hidden:!c,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:Pee})})});function $s(){let e=jh.useContext(f_);if(!e)throw new Error(Ke(59));return e}var jh,f_,jc=d(()=>{"use strict";"use client";tn();jh=a(L(),1),f_=jh.createContext(void 0)});function Uc(e,t){e&&Object.assign(e.style,t)}var Uh,Wh=d(()=>{"use strict";Uh={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var Zo,ru,Iee,m8,g8=d(()=>{"use strict";"use client";Zo=a(L(),1);eh();Le();ot();qn();hw();x0();jc();J1();qa();Wh();Ct();kt();Kp();y0();VN();ru=a(S(),1),Iee={position:"fixed"},m8=Zo.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:l,align:p,sideOffset:c,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:h,disableAnchorTracking:v,alignItemWithTrigger:b=!0,collisionAvoidance:y=xP,style:x,...R}=t,w=St(),_=zh(),k=w.useState("open"),E=w.useState("mounted"),N=w.useState("modal"),I=w.useState("value"),M=w.useState("openMethod"),C=w.useState("positionerElement"),P=w.useState("triggerElement"),T=w.useState("isItemEqualToValue"),O=w.useState("transitionStatus"),A=Zo.useRef(null),V=Zo.useRef(null),[j,B]=Zo.useState(b),H=E&&j&&M!=="touch";!E&&j!==b&&B(b),Zo.useImperativeHandle(w.context.alignItemWithTriggerActiveRef,()=>H),DN((H||N)&&k,M==="touch",C,P);let F=fh({anchor:o,floatingRootContext:_,positionMethod:s,mounted:E,side:l,sideOffset:c,align:p,alignOffset:f,arrowPadding:g,collisionBoundary:u,collisionPadding:m,sticky:h,disableAnchorTracking:v??H,collisionAvoidance:y,keepMounted:!0}),U=H?"none":F.side,W=H?Iee:F.positionerStyles,$={open:k,side:U,align:F.align,anchorHidden:F.anchorHidden};q(()=>{w.set("popupSide",F.side)},[w,F.side]);let z=w.useStateSetter("positionerElement"),Y=gh(t,$,{styles:W,transitionStatus:O,props:R,refs:[n,z],hidden:!E,inert:!k}),J=Zo.useRef(0),Q=X(oe=>{if(w.context.valuesRef.current.length===0)return;let be=J.current;J.current=oe.size;let Se=me(re.none);if(be!==0&&!w.state.multiple&&I!==null&&Yp(w.context.valuesRef.current,I,T)===-1){let ve=w.context.initialValueRef.current,xe=ve!=null&&Yp(w.context.valuesRef.current,ve,T)!==-1?ve:null;w.context.setValue(xe,Se),xe===null&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null)}if(be!==0&&w.state.multiple&&Array.isArray(I)){let le=I.filter(ve=>Yp(w.context.valuesRef.current,ve,T)!==-1);le.length!==I.length&&(w.context.setValue(le,Se),le.length===0&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null))}if(k&&H){w.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let le={height:""};Uc(C,le),Uc(w.context.popupRef.current,le)}}),he=Zo.useMemo(()=>({...F,side:U,alignItemWithTriggerActive:H,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:A,scrollDownArrowRef:V}),[F,U,H,B]);return(0,ru.jsx)(Cm,{elementsRef:w.context.listRef,labelsRef:w.context.labelsRef,onMapChange:Q,children:(0,ru.jsxs)(f_.Provider,{value:he,children:[E&&N&&(0,ru.jsx)(th,{inert:Pc(!k),cutout:P}),Y]})})})});var m_,g_=d(()=>{"use strict";m_="--transform-origin"});function b8(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function $h(e){return Vc(e.scrollHeight,e.clientHeight)}function x8(e){return Bp.getScale(e)}function iu(e,t,n){return e/n[t]}function Gh(e,t){return Vi({x:iu(e.x,"x",t),y:iu(e.y,"y",t),width:iu(e.width,"x",t),height:iu(e.height,"y",t)})}function Mee(e){let{style:t}=e,n={};for(let[o,r]of y8)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of y8){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var Jo,qh,Nee,v8,y8,w8=d(()=>{"use strict";"use client";Jo=a(L(),1);Hi();Yr();jo();ot();rn();Le();jr();J0();_o();qn();ge();jc();c_();qt();Ts();ze();Wh();Ct();kt();PM();Up();mh();Bh();bA();Nc();g_();qh=a(S(),1),Nee={...vr,...io},v8=Jo.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...l}=t,p=St(),c=p.useState("multiple"),f=p.useState("readOnly"),u=p.useState("highlightItemOnHover"),m=zh(),{side:g,align:h,alignItemWithTriggerActive:v,isPositioned:b,setControlledAlignItemWithTrigger:y}=$s(),x=TM(!0)!=null,R=oi(),{nonce:w,disableStyleElements:_}=hA(),k=p.useState("id"),E=p.useState("open"),N=p.useState("openMethod"),I=p.useState("mounted"),M=p.useState("popupProps"),C=p.useState("transitionStatus"),P=p.useState("triggerElement"),T=p.useState("positionerElement"),O=p.useState("listElement"),A=Jo.useRef(!1),V=Jo.useRef(!1),j=Jo.useRef({}),B=jn(),H=X($=>{if(!T||!p.context.popupRef.current||!V.current)return;let z=T.style.top==="0px",Y=T.style.bottom==="0px";if(A.current||!v||!z&&!Y){p.context.handleScrollArrowVisibility($);return}let J=x8(T),Q=iu(T.getBoundingClientRect().height,"y",J),he=Ie(T),oe=qe(T),be=oe.getComputedStyle(T),Se=parseFloat(be.marginTop),le=parseFloat(be.marginBottom),ve=b8(oe.getComputedStyle(p.context.popupRef.current)),ee=Math.min(he.documentElement.clientHeight-Se-le,ve),xe=$.scrollTop,ae=$h($),Ee=null,Je=Ae=>{T.style.height=`${Ae}px`},de=z?ae-xe:xe,Ve=Math.min(Q+de,ee);if(de<=Co){let Ae=ol(de,0,ee-Q);Ae>0&&Je(Q+Ae),$.scrollTop=z?ae:0,ee-(Q+Ae)<=Co&&(A.current=!0),p.context.handleScrollArrowVisibility($);return}if(ee-Ve>Co)Ee=z?1/0:0;else if(Y&&xe<ae){let Ae=Q+de-ee;Ee=xe-(de-Ae)}let ne=Math.ceil(Ve);if(ne!==0&&Je(ne),Ee!=null){let Ae=ol(Ee,0,$h($));Math.abs($.scrollTop-Ae)>Co&&($.scrollTop=Ae)}ne>=ee-Co&&(A.current=!0),p.context.handleScrollArrowVisibility($)});Jo.useImperativeHandle(p.context.scrollHandlerRef,()=>H,[H]),ro({open:E,ref:p.context.popupRef,onComplete(){E&&p.context.onOpenChangeComplete(!0)}});let F={open:E,transitionStatus:C,side:g,align:h};q(()=>{!T||!p.context.popupRef.current||Object.keys(j.current).length||(j.current={top:T.style.top||"0",left:T.style.left||"0",right:T.style.right,height:T.style.height,bottom:T.style.bottom,minHeight:T.style.minHeight,maxHeight:T.style.maxHeight,marginTop:T.style.marginTop,marginBottom:T.style.marginBottom})},[p,T]),q(()=>{E||v||(V.current=!1,A.current=!1,Uc(T,j.current))},[E,v,T]),q(()=>{let $=p.context.popupRef.current;if(!E||!P||!T||!$||v&&!b||p.state.transitionStatus==="ending")return;if(V.current=!0,$.style.removeProperty(m_),!v){B.request(()=>p.context.handleScrollArrowVisibility(O||$));return}let z=Mee($);try{let Y=p.context.selectedItemTextRef.current;Y?.isConnected||(Y=!p.select("hasSelectedValue")&&p.context.firstItemTextRef.current?.isConnected?p.context.firstItemTextRef.current:null);let J=p.context.valueRef.current,Q=qe(T),he=Q.getComputedStyle(T),oe=Q.getComputedStyle($),be=Ie(P),Se=x8(P),le=Gh(P.getBoundingClientRect(),Se),ve=Gh(T.getBoundingClientRect(),Se),ee=le.height,xe=O||$,ae=xe.scrollHeight,Ee=parseFloat(oe.borderBottomWidth),Je=parseFloat(he.marginTop)||10,de=parseFloat(he.marginBottom)||10,Ve=parseFloat(he.minHeight)||100,ne=b8(oe),Ae=5,Qe=5,dt=20,G=be.documentElement.clientHeight-Je-de,Z=be.documentElement.clientWidth,Oe=G-le.bottom+ee,ie,fe=R==="rtl"?le.right-ve.width:le.left,Ot=0;if(Y&&J){let Lt=Gh(J.getBoundingClientRect(),Se);ie=Gh(Y.getBoundingClientRect(),Se),fe=ve.left+(R==="rtl"?Lt.right-ie.right:Lt.left-ie.left);let Bn=Lt.top-le.top+Lt.height/2;Ot=ie.top-ve.top+ie.height/2-Bn}let yt=Oe+Ot+de+Ee,lt=Math.min(G,yt),Gt=G-Je-de,hn=yt-lt,pe=Z-Qe;T.style.left=`${ol(fe,Ae,pe-ve.width)}px`,T.style.height=`${lt}px`,T.style.maxHeight="none",T.style.marginTop=`${Je}px`,T.style.marginBottom=`${de}px`,$.style.height="100%";let et=$h(xe),tt=hn>=et-Co;tt&&(lt=Math.min(G,ve.height)-(hn-et));let bn=le.top<dt||le.bottom>G-dt||Math.ceil(lt)+Co<Math.min(ae,Ve),eo=(Q.visualViewport?.scale??1)!==1&&ft.engine.webkit;if(bn||eo){Uc(T,j.current),y(!1);return}let to=Math.max(Ve,lt);if(tt){let Lt=Math.max(0,G-yt);T.style.top=ve.height>=Gt?"0":`${Lt}px`,T.style.height=`${lt}px`,xe.scrollTop=$h(xe)}else T.style.bottom="0",xe.scrollTop=hn;if(ie){let Lt=ve.top,Bn=ve.height,Fr=ie.top+ie.height/2,Br=ol(Bn>0?(Fr-Lt)/Bn*100:50,0,100);$.style.setProperty(m_,`50% ${Br}%`)}(to===G||lt>=ne)&&(A.current=!0),p.context.handleScrollArrowVisibility(xe),u&&p.state.selectedIndex===null&&p.state.activeIndex===null&&p.context.listRef.current[0]!=null&&p.set("activeIndex",0)}finally{z()}},[p,E,T,P,v,y,B,O,u,R,b]),Jo.useEffect(()=>{if(!v||!T||!E)return;let $=qe(T);function z(Y){p.context.setOpen(!1,me(re.windowResize,Y))}return Ne($,"resize",z)},[p,v,T,E]);let U={...O?{role:"presentation"}:{role:"listbox","aria-multiselectable":c||void 0,"aria-readonly":f||void 0,id:`${k}-list`},onKeyDown($){x&&Tc.has($.key)&&$.stopPropagation()},onScroll($){O||H($.currentTarget)},...v&&{style:O?{height:"100%"}:Uh},className:!O&&v?ou.className:void 0},W=ce("div",t,{ref:[n,p.context.popupRef],state:F,stateAttributesMapping:Nee,props:[M,U,Oc(C),l]});return(0,qh.jsxs)(Jo.Fragment,{children:[!_&&ou.getElement(w),(0,qh.jsx)(Ap,{context:m,modal:!1,disabled:!I,openInteractionType:N,returnFocus:s,restoreFocus:!0,children:W})]})});y8=[["transform","none"],["scale","1"],["translate","0 0"]]});var _8,S8,R8=d(()=>{"use strict";"use client";_8=a(L(),1);qn();jc();ze();c_();Wh();S8=_8.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l=St(),p=l.useState("multiple"),c=l.useState("readOnly"),{alignItemWithTriggerActive:f}=$s(),u=l.useState("hasScrollArrows"),m=l.useState("openMethod"),h={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":c||void 0,onScroll(b){l.context.scrollHandlerRef.current?.(b.currentTarget)},...f&&{style:Uh},className:u&&m!=="touch"?ou.className:void 0},v=l.useStateSetter("listElement");return ce("div",t,{ref:[n,v],props:[h,s]})})});function Kh(){let e=Yh.useContext(h_);if(!e)throw new Error(Ke(57));return e}var Yh,h_,Xh=d(()=>{"use strict";"use client";tn();Yh=a(L(),1),h_=Yh.createContext(void 0)});var Rr,C8,k8,E8=d(()=>{"use strict";"use client";Rr=a(L(),1);Le();qn();sT();ze();Xh();hp();Ct();kt();Kp();Uo();C8=a(S(),1),k8=Rr.memo(Rr.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:l,disabled:p=!1,nativeButton:c=!1,...f}=t,u=Rr.useRef(null),m=iT({guess:!0,label:l,textRef:u}),g=St(),{props:h,multiple:v,disabled:b,readOnly:y,isItemEqualToValue:x}=g.useState("itemRoot"),R=b||p,w=g.useState("isActive",m.index),_=g.useState("open"),k=g.useState("isSelected",s),E=g.useState("isSelectedByFocus",m.index),N=m.index,I=Rr.useRef(null);q(()=>{let F=g.context.valuesRef.current;return F[N]=s,()=>{delete F[N]}},[N,s,g]),q(()=>{let F=g.state.value,U=g.state.selectedIndex,W=U,$;v&&Array.isArray(F)?(W=tN(N,s,g.context.valuesRef.current,F,x,U),$=W===N,N===U&&!$&&(g.context.selectedItemTextRef.current=null)):($=F!==void 0&&Ui(s,F,x),$&&(W=N)),g.set("selectedIndex",W),$&&u.current&&(g.context.selectedItemTextRef.current=u.current)},[N,v,x,g,s]);let M=Rr.useRef("mouse"),C=Rr.useRef(!1),{getButtonProps:P,buttonRef:T}=yo({disabled:R,focusableWhenDisabled:!0,native:c,composite:!0}),O={disabled:R,selected:k,highlighted:w};function A(F){if(b||y)return;let U=g.state.value;if(v){let W=Array.isArray(U)?U:[],$=k?nN(W,s,x):[...W,s];g.context.setValue($,me(re.itemPress,F))}else g.context.setValue(s,me(re.itemPress,F)),g.context.setOpen(!1,me(re.itemPress,F))}function V(){g.context.selectionRef.current.dragY=0}let j={role:"option","aria-selected":k,tabIndex:_&&w?0:-1,onKeyDown(F){g.set("activeIndex",N),F.key===" "&&g.context.typingRef.current&&F.preventDefault()},onClick(F){let U=M.current!=="touch",W=F.nativeEvent.pointerType,$=U&&Kr(F.nativeEvent)&&(W!==void 0||w),z=U&&!$&&!C.current;C.current=!1,!(R||z)&&A(F.nativeEvent)},onPointerEnter(F){M.current=F.pointerType},onPointerMove(F){if(F.pointerType==="mouse"&&F.buttons===1){let U=g.context.selectionRef.current;U.dragY+=F.movementY,U.dragY**2>=64&&(U.allowUnselectedMouseUp=!0)}},onPointerDown(F){M.current=F.pointerType,C.current=!0,V()},onMouseUp(){if(V(),R||M.current==="touch"||C.current)return;let F=!g.context.selectionRef.current.allowSelectedMouseUp&&k,U=!g.context.selectionRef.current.allowUnselectedMouseUp&&!k;F||U||(C.current=!0,I.current?.click(),C.current=!1)}},B=ce("div",t,{ref:[T,n,m.ref,I],state:O,props:[h,j,f,P]}),H=Rr.useMemo(()=>({selected:k,index:N,textRef:u,selectedByFocus:E}),[k,N,u,E]);return(0,C8.jsx)(h_.Provider,{value:H,children:B})}))});var T8,P8,I8,N8=d(()=>{"use strict";"use client";T8=a(L(),1);Xh();wM();P8=a(S(),1),I8=T8.forwardRef(function(t,n){let{selected:o}=Kh();return t.keepMounted||o?(0,P8.jsx)(vM,{...t,selected:o,ref:n}):null})});var Wc,M8,A8=d(()=>{"use strict";"use client";Wc=a(L(),1);qn();Xh();ze();M8=Wc.memo(Wc.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=Kh(),s=St(),{render:l,className:p,style:c,...f}=t,u=Wc.useCallback(g=>{g&&(o===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,o,i]);return ce("div",t,{ref:[u,n,r],props:f})}))});var O8,L8,D8=d(()=>{"use strict";"use client";O8=a(L(),1);jc();qn();ge();ze();L8=O8.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l=St(),{side:p,align:c,arrowRef:f,arrowStyles:u,arrowUncentered:m,alignItemWithTriggerActive:g}=$s(),v={open:l.useState("open"),side:p,align:c,uncentered:m},b=ce("div",t,{state:v,ref:[f,n],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:pc});return g?null:b})});function Aee(e,t,n,o,r,i){if(t){let f=0,u=n+r-Co;for(let h=0;h<e.length;h+=1){let v=e[h];if(v&&v.offsetTop>=u){f=h;break}}let m=Math.max(0,f-1),g=e[m];return m<f&&g?Hc(g.offsetTop-r,i):0}let s=e.length-1,l=n+o-r+Co;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>l){s=Math.max(0,f-1);break}}let p=Math.min(e.length-1,s+1),c=e[p];return p>s&&c?Hc(c.offsetTop+c.offsetHeight-o+r,i):i}var V8,Zh,b_=d(()=>{"use strict";"use client";V8=a(L(),1);Tn();Le();qn();jc();ic();Ts();ze();qt();Bh();Zh=V8.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:l,...p}=t,c=s==="up",f=St(),{side:u,scrollDownArrowRef:m,scrollUpArrowRef:g}=$s(),h=c?"scrollUpArrowVisible":"scrollDownArrowVisible",v=f.useState(h),b=f.useState("openMethod"),y=v&&b!=="touch",x=ht(),R=c?g:m,{mounted:w,transitionStatus:_,setMounted:k}=Ur(y);q(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),ro({open:y,ref:R,onComplete(){y||k(!1)}});let I=ce("div",t,{ref:[n,R],state:{direction:s,visible:y,side:u,transitionStatus:_},props:[{"aria-hidden":!0,children:c?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(C){if(C.movementX===0&&C.movementY===0||x.isStarted())return;f.set("activeIndex",null);function P(){let T=f.state.listElement??f.context.popupRef.current;if(!T)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(T);let O=Vc(T.scrollHeight,T.clientHeight),A=Hc(T.scrollTop,O),V=A===(c?0:O),j=f.context.listRef.current;if(A!==T.scrollTop&&(T.scrollTop=A),V){x.clear();return}if(j.length>0){let B=R.current?.offsetHeight||0;T.scrollTop=Aee(j,c,A,T.clientHeight,B,O)}x.start(40,P)}x.start(40,P)},onMouseLeave(){x.clear()}},p],stateAttributesMapping:io});return w||l?I:null})});var H8,F8,B8,z8=d(()=>{"use strict";"use client";H8=a(L(),1);b_();F8=a(S(),1),B8=H8.forwardRef(function(t,n){return(0,F8.jsx)(Zh,{...t,ref:n,direction:"down"})})});var j8,U8,W8,$8=d(()=>{"use strict";"use client";j8=a(L(),1);b_();U8=a(S(),1),W8=j8.forwardRef(function(t,n){return(0,U8.jsx)(Zh,{...t,ref:n,direction:"up"})})});function G8(){let e=Jh.useContext(x_);if(e===void 0)throw new Error(Ke(56));return e}var Jh,x_,y_=d(()=>{"use strict";"use client";tn();Jh=a(L(),1),x_=Jh.createContext(void 0)});var $c,q8,Y8,K8=d(()=>{"use strict";"use client";$c=a(L(),1);y_();ze();q8=a(S(),1),Y8=$c.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[l,p]=$c.useState(),c=$c.useMemo(()=>({labelId:l,setLabelId:p}),[l,p]),f=ce("div",t,{ref:n,props:[{role:"group","aria-labelledby":l},s]});return(0,q8.jsx)(x_.Provider,{value:c,children:f})})});var X8,Z8,J8=d(()=>{"use strict";"use client";X8=a(L(),1);Le();so();y_();ze();Z8=X8.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...l}=t,{setLabelId:p}=G8(),c=vt(s);return q(()=>(p(c),()=>{p(u=>u===c?void 0:u)}),[c,p]),ce("div",t,{ref:n,props:[{id:c,"aria-hidden":!0},l]})})});var Q8,e9=d(()=>{"use strict";"use client";BN();Q8=FN});var Xe={};Pt(Xe,{Arrow:()=>L8,Backdrop:()=>u8,Group:()=>Y8,GroupLabel:()=>Z8,Icon:()=>i8,Item:()=>k8,ItemIndicator:()=>I8,ItemText:()=>M8,Label:()=>K7,List:()=>S8,Popup:()=>v8,Portal:()=>c8,Positioner:()=>m8,Root:()=>G7,ScrollDownArrow:()=>B8,ScrollUpArrow:()=>W8,Separator:()=>Q8,Trigger:()=>Q7,Value:()=>n8});var t9=d(()=>{"use strict";q7();X7();e8();o8();s8();d8();f8();g8();w8();R8();E8();N8();A8();D8();z8();$8();K8();J8();e9()});var n9=d(()=>{"use strict"});var XTe,o9=d(()=>{"use strict";ge();XTe=Fe.popupOpen});var JTe,QTe,ePe,tPe,r9=d(()=>{"use strict";ge();JTe=D.open,QTe=D.closed,ePe=D.startingStyle,tPe=D.endingStyle});var oPe,rPe,iPe,sPe,aPe,i9=d(()=>{"use strict";ge();oPe=D.open,rPe=D.closed,iPe=D.anchorHidden,sPe=D.side,aPe=D.align});var cPe,dPe,pPe,uPe,fPe,mPe,s9=d(()=>{"use strict";ge();cPe=D.open,dPe=D.closed,pPe=D.startingStyle,uPe=D.endingStyle,fPe=D.side,mPe=D.align});var a9=d(()=>{"use strict"});var hPe,bPe,l9=d(()=>{"use strict";qt();hPe=He.startingStyle,bPe=He.endingStyle});var yPe,vPe,wPe,_Pe,c9=d(()=>{"use strict";ge();yPe=D.open,vPe=D.closed,wPe=D.side,_Pe=D.align});var RPe,CPe,kPe,d9=d(()=>{"use strict";ge();RPe=D.startingStyle,CPe=D.endingStyle,kPe=D.side});var TPe,PPe,IPe,p9=d(()=>{"use strict";ge();TPe=D.startingStyle,PPe=D.endingStyle,IPe=D.side});var On=d(()=>{"use strict";t9();u_();n9();o9();r9();g_();i9();s9();a9();l9();c9();d9();p9();js()});var u9=d(()=>{"use strict";js()});var f9=d(()=>{"use strict"});var m9=d(()=>{"use strict"});var g9=d(()=>{"use strict"});var h9=d(()=>{"use strict"});var b9=d(()=>{"use strict"});var x9=d(()=>{"use strict"});var y9=d(()=>{"use strict"});var v9=d(()=>{"use strict";m9();g9();h9();b9();x9();f9();y9()});function w9(){let e=Qh.useContext(v_);if(e===void 0)throw new Error(Ke(63));return e}var Qh,v_,w_=d(()=>{"use strict";"use client";tn();Qh=a(L(),1),v_=Qh.createContext(void 0)});var _9,S9,__=d(()=>{"use strict";_9="data-checked",S9="data-unchecked"});var eb,S_=d(()=>{"use strict";So();__();eb={...Jt,checked(e){return e?{[_9]:""}:{[S9]:""}}}});var sl,su,C9,k9=d(()=>{"use strict";"use client";sl=a(L(),1);Sm();Aa();Le();Gm();It();ze();so();hp();w_();S_();ww();Gn();ch();Xp();Wi();Yo();iM();Zp();Ct();kt();Ic();su=a(S(),1),C9=sl.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:l,id:p,inputRef:c,name:f,nativeButton:u=!1,onCheckedChange:m,readOnly:g=!1,required:h=!1,disabled:v=!1,render:b,uncheckedValue:y,value:x,style:R,...w}=t,{clearErrors:_}=Mn(),{state:k,setTouched:E,setDirty:N,validityData:I,setFilled:M,validationMode:C,disabled:P,name:T,validation:O}=_t(),{labelId:A}=Ft(),V=P||v,j=T??f,B=sl.useRef(null),H=oo(B,c,O.inputRef),F=sl.useRef(null),U=Mc(V,F),W=vt(),$=zs({id:p}),z=u?void 0:$,[Y,J]=Da({controlled:o,default:!!i,name:"Switch",state:"checked"});Bs(F,W,Y,void 0,!V,f),q(()=>{M(Y)},[Y,M]),ni(Y,()=>{_(j),N(Y!==I.initialValue),O.change(Y)});let{getButtonProps:Q,buttonRef:he}=yo({disabled:V,native:u}),oe=rM(s,A,B,!u,z,w["aria-label"]),be={id:u?$:W,role:"switch","aria-checked":Y,"aria-readonly":g||void 0,"aria-required":h||void 0,"aria-labelledby":oe,onFocus(){U(!0)},onBlur(){let ee=B.current;!ee||V||(E(!0),U(!1),C==="onBlur"&&O.commit(ee.checked))},onClick(ee){if(g||V)return;ee.preventDefault();let xe=B.current;xe&&ac(xe,ee)}},Se={...O.getValidationProps(V),checked:Y,disabled:V,form:l,id:z,name:j,required:h,style:j?$m:uc,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:H,onChange(ee){if(ee.nativeEvent.defaultPrevented)return;if(g){ee.preventDefault();return}let xe=ee.currentTarget.checked,ae=me(re.none,ee.nativeEvent);m?.(xe,ae),!ae.isCanceled&&J(xe)},onClick(ee){ee.stopPropagation()},onFocus(){F.current?.focus()},...x!==void 0?{value:x}:Ge},le=sl.useMemo(()=>({...k,checked:Y,disabled:V,readOnly:g,required:h}),[k,Y,V,g,h]),ve=ce("span",t,{state:le,ref:[n,F,he],props:[be,w,Q,ee=>O.getValidationProps(V,ee)],stateAttributesMapping:eb});return(0,su.jsxs)(v_.Provider,{value:le,children:[ve,!Y&&j&&y!==void 0&&(0,su.jsx)("input",{type:"hidden",form:l,name:j,value:y,disabled:V}),(0,su.jsx)("input",{...Se,suppressHydrationWarning:!0})]})})});var E9,T9,P9=d(()=>{"use strict";"use client";E9=a(L(),1);w_();ze();S_();T9=E9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l=w9();return ce("span",t,{state:l,ref:n,stateAttributesMapping:eb,props:s})})});var au={};Pt(au,{Root:()=>C9,Thumb:()=>T9});var I9=d(()=>{"use strict";k9();P9()});var N9=d(()=>{"use strict"});var R_=d(()=>{"use strict";I9();__();N9()});var M9=d(()=>{"use strict"});var A9=d(()=>{"use strict"});var mIe,gIe,O9=d(()=>{"use strict";qt();mIe=He.startingStyle,gIe=He.endingStyle});var L9=d(()=>{"use strict"});var D9=d(()=>{"use strict"});var V9=d(()=>{"use strict"});var H9=d(()=>{"use strict"});var F9=d(()=>{"use strict";L9();M9();D9();A9();V9();O9();H9()});var B9=d(()=>{"use strict"});var z9=d(()=>{"use strict"});var xIe,yIe,j9=d(()=>{"use strict";qt();xIe=He.startingStyle,yIe=He.endingStyle});var U9=d(()=>{"use strict"});var W9=d(()=>{"use strict"});var $9=d(()=>{"use strict"});var G9=d(()=>{"use strict"});var q9=d(()=>{"use strict"});var Y9=d(()=>{"use strict"});var K9=d(()=>{"use strict"});var X9=d(()=>{"use strict"});var wIe,_Ie,SIe,Z9=d(()=>{"use strict";ge();wIe=D.anchorHidden,_Ie=D.side,SIe=D.align});var CIe,kIe,J9=d(()=>{"use strict";ge();CIe=D.side,kIe=D.align});var Q9=d(()=>{"use strict";U9();B9();W9();z9();j9();$9();G9();q9();Y9();K9();X9();Z9();J9()});var eO=d(()=>{"use strict"});var tO=d(()=>{"use strict";eO()});var nO=d(()=>{"use strict"});var oO=d(()=>{"use strict";nO()});var rO=d(()=>{"use strict"});var iO=d(()=>{"use strict"});var sO=d(()=>{"use strict"});var aO=d(()=>{"use strict"});var lO=d(()=>{"use strict"});var cO=d(()=>{"use strict"});var dO=d(()=>{"use strict"});var pO=d(()=>{"use strict";rO();iO();sO();aO();lO();cO();dO()});function Qo(e){let t=tb.useContext(C_);if(t===void 0&&!e)throw new Error(Ke(72));return t}var tb,C_,Gs=d(()=>{"use strict";"use client";tn();tb=a(L(),1),C_=tb.createContext(void 0)});function mO(){let e=new Qr,t=new Ec(Object.freeze(gO(void 0,e)),Object.freeze(hO(e)),fO);return Object.assign(t,{setOpen:$e,cancelPendingOpen:$e})}function gO(e,t,n,o=!1){return{...Sg(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function hO(e){return{popupRef:uO.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var uO,fO,nb,k_=d(()=>{"use strict";uO=a(L(),1);_c();It();Ct();kt();U1();qo();fO={...Rg,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},nb=class extends Go{constructor(t,n,o){let r=new Qr;super(gO(t,r,n,o),hO(r),fO)}setOpen=(t,n)=>{FP(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,me(re.triggerPress,t))}}});function Ete({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=Xa(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=o1(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=Gc.useMemo(()=>gt(i.reference,r.reference),[i.reference,r.reference]);return mg(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Ge}),null}var Gc,lu,bO,xO=d(()=>{"use strict";"use client";Gc=a(L(),1);wc();It();Le();Gs();_o();Ct();qo();ks();k_();kt();lu=a(S(),1),bO=Hp(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:p,onOpenChangeComplete:c,handle:f,triggerId:u,defaultTriggerId:m=null,children:g}=t,h=cg((C,P)=>new nb({open:o,openProp:r,activeTriggerId:m,triggerIdProp:u},C,P));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",u),h.useContextCallback("onOpenChange",p),h.useContextCallback("onOpenChangeComplete",c);let v=h.useState("open"),b=!n&&v,y=h.useState("activeTriggerId"),x=h.useState("mounted"),R=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),ug(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:_}=fg(b,h),k=h.useState("isInstantPhase"),E=h.useState("instantType"),N=h.useState("lastOpenChangeReason"),I=Gc.useRef(null);q(()=>{v&&n&&h.setOpen(!1,me(re.disabled))},[v,n,h]),q(()=>{_==="ending"&&N===re.none||_!=="ending"&&k?(E!=="delay"&&(I.current=E),h.set("instantType","delay")):I.current!==null&&(h.set("instantType",I.current),I.current=null)},[_,k,N,E,h]),q(()=>{b&&y==null&&h.set("payload",void 0)},[h,y,b]),Gc.useImperativeHandle(l,()=>({unmount:w,close:()=>h.setOpen(!1,me(re.imperativeAction))}),[w,h]);let M=b||x||!n&&s!=="none";return(0,lu.jsxs)(C_.Provider,{value:h,children:[f&&(0,lu.jsx)(dg,{handle:f,store:h}),M&&(0,lu.jsx)(Ete,{store:h,disabled:n,trackCursorAxis:s}),typeof g=="function"?g({payload:R}):g]})})});function yO(){return ob.useContext(E_)}var ob,E_,T_=d(()=>{"use strict";"use client";ob=a(L(),1),E_=ob.createContext(void 0)});function wO(e){let t=at(e);return De(t)?t:null}var rb,vO,_O,SO=d(()=>{"use strict";"use client";tn();rb=a(L(),1);wt();wc();Tn();Ns();Gs();ge();ze();qo();so();T_();_o();Wn();Uo();Ct();kt();Tg();_p();jm();vO="data-base-ui-tooltip-trigger";_O=bg(function(t,n){let{render:o,className:r,style:i,handle:s,payload:l,disabled:p,delay:c,closeOnClick:f=!0,closeDelay:u,id:m,...g}=t,h=Qo(!0),b=Cg(s)??h;if(!b)throw new Error(Ke(82));let y=vt(m),x=b.useState("isTriggerActive",y),R=b.useState("isOpenedByTrigger",y),w=b.useState("floatingRootContext"),_=rb.useRef(null),k=u??0,{registerTrigger:E,isMountedByThisTrigger:N}=pg(y,_,b,{payload:l,closeOnClick:f,closeDelay:k}),I=yO(),{activeIdRef:M,delayRef:C,isInstantPhase:P,hasProvider:T}=Ww(w,{open:R}),O=Cc(w);b.useSyncedValue("isInstantPhase",P);let A=b.useState("disabled"),V=p??A,j=ut(V),B=b.useState("trackCursorAxis"),H=b.useState("disableHoverablePopup"),F=rb.useRef(!1),U=ht(),W=rb.useRef(void 0);function $(){return T&&M.current!=null?0:c??I??600}function z(le){let ve=_.current;if(!ve||!le)return!1;let ee=yr(le,`[${vO}]`);return ee!==null&&ee!==ve&&ue(ve,ee)}function Y(le){let ve=z(le);return F.current=ve,ve&&(O.openChangeTimeout.clear(),O.restTimeout.clear(),O.restTimeoutPending=!1,U.clear()),ve}let J=k1(w,{enabled:!V,mouseOnly:!0,move:!1,handleClose:!H&&B!=="both"?I1():null,restMs:$,delay(){return u==null&&T?{close:wr(C.current,"close")}:{close:k}},triggerElementRef:_,isActiveTrigger:x,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!F.current}}),Q=_1(w,{enabled:!V}).reference,he=le=>{let ve=F.current,ee=wO(le),xe=Y(ee),ae=_.current,Ee=ae&&ee&&ue(ae,ee);if(xe&&b.select("open")&&b.select("lastOpenChangeReason")===re.triggerHover){b.setOpen(!1,me(re.triggerHover,le));return}if(ve&&!xe&&Ee&&!j.current&&!b.select("open")&&ae&&vo(W.current)){let Je=()=>{!F.current&&!j.current&&!b.select("open")&&b.setOpen(!0,me(re.triggerHover,le,ae))},de=$();de===0?(U.clear(),Je()):U.start(de,Je)}},oe=b.useState("appliedTriggerProps",N||B!=="none");return ce("button",t,{state:{open:R},ref:[n,E,_],props:[J,Q,oe,{onMouseOver(le){he(le.nativeEvent)},onFocus(le){z(wO(le.nativeEvent))&&le.preventBaseUIHandler()},onMouseLeave(){F.current=!1,U.clear(),W.current=void 0},onPointerEnter(le){W.current=le.pointerType},onPointerDown(le){W.current=le.pointerType,b.set("closeOnClick",f),f&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},onClick(le){f&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},id:y,[vp]:V?"":void 0,[vO]:V?void 0:""},g],stateAttributesMapping:dc})})});function RO(){let e=ib.useContext(P_);if(e===void 0)throw new Error(Ke(70));return e}var ib,P_,I_=d(()=>{"use strict";"use client";tn();ib=a(L(),1),P_=ib.createContext(void 0)});var CO,N_,kO,EO=d(()=>{"use strict";"use client";CO=a(L(),1);Gs();I_();a7();N_=a(S(),1),kO=CO.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Qo().useState("mounted")||o?(0,N_.jsx)(P_.Provider,{value:o,children:(0,N_.jsx)(s7,{ref:n,...r})}):null})});function qc(){let e=sb.useContext(M_);if(e===void 0)throw new Error(Ke(71));return e}var sb,M_,cu=d(()=>{"use strict";"use client";tn();sb=a(L(),1),M_=sb.createContext(void 0)});var ab,TO,PO,IO=d(()=>{"use strict";"use client";ab=a(L(),1);Gs();cu();x0();I_();qa();y0();TO=a(S(),1),PO=ab.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:p="center",sideOffset:c=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:h=!1,disableAnchorTracking:v=!1,collisionAvoidance:b=yP,style:y,...x}=t,R=Qo(),w=RO(),_=R.useState("open"),k=R.useState("mounted"),E=R.useState("trackCursorAxis"),N=R.useState("disableHoverablePopup"),I=R.useState("floatingRootContext"),M=R.useState("instantType"),C=R.useState("transitionStatus"),P=R.useState("adaptiveOrigin"),T=fh({anchor:i,positionMethod:s,floatingRootContext:I,mounted:k,side:l,sideOffset:c,align:p,alignOffset:f,collisionBoundary:u,collisionPadding:m,sticky:h,arrowPadding:g,disableAnchorTracking:v,keepMounted:w,collisionAvoidance:b,adaptiveOrigin:P}),O=ab.useMemo(()=>({open:_,side:T.side,align:T.align,anchorHidden:T.anchorHidden,instant:E!=="none"?"tracking-cursor":M}),[_,T.side,T.align,T.anchorHidden,E,M]),A=gh(t,O,{styles:T.positionerStyles,transitionStatus:C,props:x,refs:[n,R.useStateSetter("positionerElement")],hidden:!k,inert:!_||E==="both"||N});return(0,TO.jsx)(M_.Provider,{value:T,children:A})})});var NO,MO,AO=d(()=>{"use strict";"use client";NO=a(L(),1);Gs();cu();ge();Ts();ze();mh();_o();qo();MO=NO.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l=Qo(),{side:p,align:c}=qc(),f=l.useState("open"),u=l.useState("instantType"),m=l.useState("transitionStatus"),g=l.useState("popupProps"),h=l.useState("floatingRootContext"),v=l.useState("disabled"),b=l.useState("closeDelay");ro({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}}),C1(h,{enabled:!v,closeDelay:b});let y=l.useStateSetter("popupElement");return ce("div",t,{state:{open:f,side:p,align:c,instant:u,transitionStatus:m},ref:[n,l.context.popupRef,y],props:[yc,g,Oc(m),s],stateAttributesMapping:pc})})});var OO,LO,DO=d(()=>{"use strict";"use client";OO=a(L(),1);cu();ge();ze();Gs();LO=OO.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l=Qo(),{arrowRef:p,side:c,align:f,arrowUncentered:u,arrowStyles:m}=qc(),g=l.useState("open"),h=l.useState("instantType");return ce("div",t,{state:{open:g,side:c,align:f,uncentered:u,instant:h},ref:[n,p],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:vr})})});var VO,A_,HO,FO=d(()=>{"use strict";"use client";VO=a(L(),1);_o();T_();A_=a(S(),1),HO=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=VO.useMemo(()=>({open:n,close:o}),[n,o]);return(0,A_.jsx)(E_.Provider,{value:n,children:(0,A_.jsx)(Uw,{delay:i,timeoutMs:r,children:t.children})})}});var BO,zO,jO=d(()=>{"use strict";"use client";BO=a(L(),1);Gs();cu();ze();YM();zO=BO.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...l}=t,p=Qo(),c=qc(),f=p.useState("instantType"),{children:u,state:m}=qM({store:p,side:c.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:f};return ce("div",t,{state:g,ref:n,props:[l,{children:u}],stateAttributesMapping:GM})})});function UO(){return new du}var du,WO=d(()=>{"use strict";k_();ag();du=class extends xc{constructor(){super(mO(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var zt={};Pt(zt,{Arrow:()=>LO,Handle:()=>du,Popup:()=>MO,Portal:()=>kO,Positioner:()=>PO,Provider:()=>HO,Root:()=>bO,Trigger:()=>_O,Viewport:()=>zO,createHandle:()=>UO});var $O=d(()=>{"use strict";xO();SO();EO();IO();AO();DO();FO();jO();WO()});var GO=d(()=>{"use strict"});var mNe,gNe,hNe,bNe,xNe,qO=d(()=>{"use strict";ge();mNe=D.open,gNe=D.closed,hNe=D.anchorHidden,bNe=D.side,xNe=D.align});var vNe,wNe,_Ne,SNe,RNe,CNe,YO=d(()=>{"use strict";ge();vNe=D.open,wNe=D.closed,_Ne=D.startingStyle,SNe=D.endingStyle,RNe=D.side,CNe=D.align});var ENe,TNe,PNe,INe,KO=d(()=>{"use strict";ge();ENe=D.open,TNe=D.closed,PNe=D.side,INe=D.align});var XO=d(()=>{"use strict"});var ZO=d(()=>{"use strict"});var Cr=d(()=>{"use strict";$O();jm();GO();qO();YO();KO();XO();ZO()});function Ln(e){return ce(e.defaultTagName??"div",e,e)}var JO=d(()=>{"use strict";ze()});var QO=d(()=>{"use strict";JO()});var ri=d(()=>{"use strict";ST();Y4();JN();KE();E0();lM();fM();bM();kM();gA();xA();Us();Eh();NA();Xo();s6();a6();Vh();uA();y6();ks();w6();A6();j6();G6();o7();b7();R7();I7();l_();U7();On();u9();v9();R_();F9();Q9();tO();oO();pO();Cr();QO();});var ko=pt((CMe,eL)=>{"use strict";eL.exports=window.wp.compose});function L_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Lte(document)),e.__wpStyleRuntime}function Ote(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${O_}]`))if(n.getAttribute(O_)===t)return!0;return!1}function tL(e,t,n){if(!e.head)return;let o=L_(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Ote(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(O_,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Lte(e){let t=L_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)tL(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Dte(e,t){let n=L_();n.styles.set(e,t);for(let o of n.documents.keys())tL(o,e,t)}var O_,D_,nL=d(()=>{"use strict";O_="data-wp-hash";typeof process>"u",Dte("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");D_={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var oL,V_,H_,rL=d(()=>{"use strict";_e();oL=a(we(),1);nL();V_=a(S(),1),H_=(0,oL.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,V_.jsx)("svg",{className:K(D_.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,V_.jsx)("path",{className:D_.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var F_=d(()=>{"use strict";rL()});function z_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Hte(document)),e.__wpStyleRuntime}function Vte(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${B_}]`))if(n.getAttribute(B_)===t)return!0;return!1}function iL(e,t,n){if(!e.head)return;let o=z_(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Vte(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B_,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Hte(e){let t=z_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)iL(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Fte(e,t){let n=z_();n.styles.set(e,t);for(let o of n.documents.keys())iL(o,e,t)}var B_,po,lb=d(()=>{"use strict";B_="data-wp-hash";typeof process>"u",Fte("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');po={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function U_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&zte(document)),e.__wpStyleRuntime}function Bte(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${j_}]`))if(n.getAttribute(j_)===t)return!0;return!1}function sL(e,t,n){if(!e.head)return;let o=U_(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Bte(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(j_,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function zte(e){let t=U_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)sL(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jte(e,t){let n=U_();n.styles.set(e,t);for(let o of n.documents.keys())sL(o,e,t)}var j_,qs,pu=d(()=>{"use strict";j_="data-wp-hash";typeof process>"u",jte("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");qs={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as Ute}from"@wordpress/a11y";var cb,aL,db,lL,cL=d(()=>{"use strict";E0();_e();cb=a(we(),1),aL=a(ke(),1);F_();lb();Oi();pu();Wr();db=a(S(),1),lL=(0,cb.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:p=(0,aL.__)("Loading"),children:c,...f},u){let m=K(nn.button,Pn["box-sizing"],qs["outset-ring--focus-except-active"],n!=="unstyled"&&po.button,po[`is-${t}`],po[`is-${n}`],po[`is-${o}`],l&&po["is-loading"],r);return(0,cb.useEffect)(()=>{l&&p&&Ute(p)},[l,p]),(0,db.jsxs)(k0,{ref:u,className:m,focusableWhenDisabled:i,disabled:s??l,...f,children:[c,l&&n!=="unstyled"&&(0,db.jsx)(H_,{className:po.spinner})]})})});var te=pt((UMe,dL)=>{"use strict";dL.exports=window.wp.primitives});var pL,uL,fL,rt,mL=d(()=>{"use strict";pL=a(we(),1),uL=a(te(),1),fL=a(S(),1),rt=(0,pL.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,fL.jsx)(uL.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var Ys=d(()=>{"use strict";mL()});var gL,hL,uu,W_=d(()=>{"use strict";_e();gL=a(we(),1);Ys();lb();hL=a(S(),1),uu=(0,gL.forwardRef)(function({className:t,icon:n,...o},r){return(0,hL.jsx)(rt,{ref:r,icon:n,className:K(po.icon,t),size:24,...o})})});var Dn,$_=d(()=>{"use strict";cL();W_();uu.displayName="Button.Icon";Dn=Object.assign(lL,{Icon:uu})});var pb,G_,q_,bL=d(()=>{"use strict";pb=a(te(),1),G_=a(S(),1),q_=(0,G_.jsx)(pb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,G_.jsx)(pb.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var ub,Y_,K_,xL=d(()=>{"use strict";ub=a(te(),1),Y_=a(S(),1),K_=(0,Y_.jsx)(ub.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Y_.jsx)(ub.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var fb,X_,Z_,yL=d(()=>{"use strict";fb=a(te(),1),X_=a(S(),1),Z_=(0,X_.jsx)(fb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,X_.jsx)(fb.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var mb,J_,fu,vL=d(()=>{"use strict";mb=a(te(),1),J_=a(S(),1),fu=(0,J_.jsx)(mb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,J_.jsx)(mb.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var gb,Q_,ii,wL=d(()=>{"use strict";gb=a(te(),1),Q_=a(S(),1),ii=(0,Q_.jsx)(gb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q_.jsx)(gb.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var hb,eS,si,_L=d(()=>{"use strict";hb=a(te(),1),eS=a(S(),1),si=(0,eS.jsx)(hb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,eS.jsx)(hb.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var bb,tS,nS,SL=d(()=>{"use strict";bb=a(te(),1),tS=a(S(),1),nS=(0,tS.jsx)(bb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tS.jsx)(bb.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var xb,oS,er,RL=d(()=>{"use strict";xb=a(te(),1),oS=a(S(),1),er=(0,oS.jsx)(xb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,oS.jsx)(xb.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var yb,rS,iS,CL=d(()=>{"use strict";yb=a(te(),1),rS=a(S(),1),iS=(0,rS.jsx)(yb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rS.jsx)(yb.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var mu,gu,hu,kL=d(()=>{"use strict";mu=a(te(),1),gu=a(S(),1),hu=(0,gu.jsxs)(mu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gu.jsx)(mu.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,gu.jsx)(mu.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var vb,sS,aS,EL=d(()=>{"use strict";vb=a(te(),1),sS=a(S(),1),aS=(0,sS.jsx)(vb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sS.jsx)(vb.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var wb,lS,Ks,TL=d(()=>{"use strict";wb=a(te(),1),lS=a(S(),1),Ks=(0,lS.jsx)(wb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,lS.jsx)(wb.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var _b,cS,dS,PL=d(()=>{"use strict";_b=a(te(),1),cS=a(S(),1),dS=(0,cS.jsx)(_b.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,cS.jsx)(_b.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var bu,xu,pS,IL=d(()=>{"use strict";bu=a(te(),1),xu=a(S(),1),pS=(0,xu.jsxs)(bu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,xu.jsx)(bu.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,xu.jsx)(bu.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var al,ll,Sb,NL=d(()=>{"use strict";al=a(te(),1),ll=a(S(),1),Sb=(0,ll.jsxs)(al.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ll.jsx)(al.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,ll.jsx)(al.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,ll.jsx)(al.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,ll.jsx)(al.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var Rb,uS,fS,ML=d(()=>{"use strict";Rb=a(te(),1),uS=a(S(),1),fS=(0,uS.jsx)(Rb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uS.jsx)(Rb.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var Cb,mS,Xs,AL=d(()=>{"use strict";Cb=a(te(),1),mS=a(S(),1),Xs=(0,mS.jsx)(Cb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mS.jsx)(Cb.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var kb,gS,yu,OL=d(()=>{"use strict";kb=a(te(),1),gS=a(S(),1),yu=(0,gS.jsx)(kb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gS.jsx)(kb.Path,{d:"M7 12L10 15L17 8"})})});var Eb,hS,bS,LL=d(()=>{"use strict";Eb=a(te(),1),hS=a(S(),1),bS=(0,hS.jsx)(Eb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hS.jsx)(Eb.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var Tb,xS,Eo,DL=d(()=>{"use strict";Tb=a(te(),1),xS=a(S(),1),Eo=(0,xS.jsx)(Tb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xS.jsx)(Tb.Path,{d:"M7 11L12 15L17 11"})})});var Pb,yS,vS,VL=d(()=>{"use strict";Pb=a(te(),1),yS=a(S(),1),vS=(0,yS.jsx)(Pb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yS.jsx)(Pb.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var Ib,wS,cl,HL=d(()=>{"use strict";Ib=a(te(),1),wS=a(S(),1),cl=(0,wS.jsx)(Ib.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wS.jsx)(Ib.Path,{d:"M14 6.5L9 12L14 17.5"})})});var Nb,_S,SS,FL=d(()=>{"use strict";Nb=a(te(),1),_S=a(S(),1),SS=(0,_S.jsx)(Nb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_S.jsx)(Nb.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var Mb,RS,vu,BL=d(()=>{"use strict";Mb=a(te(),1),RS=a(S(),1),vu=(0,RS.jsx)(Mb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RS.jsx)(Mb.Path,{d:"M10 6.5L15 12L10 17.5"})})});var Ab,CS,dl,zL=d(()=>{"use strict";Ab=a(te(),1),CS=a(S(),1),dl=(0,CS.jsx)(Ab.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CS.jsx)(Ab.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var Ob,kS,ES,jL=d(()=>{"use strict";Ob=a(te(),1),kS=a(S(),1),ES=(0,kS.jsx)(Ob.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kS.jsx)(Ob.Path,{d:"M5 19L19 5M19 19L5 5"})})});var Lb,TS,PS,UL=d(()=>{"use strict";Lb=a(te(),1),TS=a(S(),1),PS=(0,TS.jsx)(Lb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TS.jsx)(Lb.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var Db,IS,Vb,WL=d(()=>{"use strict";Db=a(te(),1),IS=a(S(),1),Vb=(0,IS.jsx)(Db.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IS.jsx)(Db.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var Yc,Kc,NS,$L=d(()=>{"use strict";Yc=a(te(),1),Kc=a(S(),1),NS=(0,Kc.jsxs)(Yc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kc.jsx)(Yc.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,Kc.jsx)(Yc.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,Kc.jsx)(Yc.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var Hb,MS,Gi,GL=d(()=>{"use strict";Hb=a(te(),1),MS=a(S(),1),Gi=(0,MS.jsx)(Hb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MS.jsx)(Hb.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var wu,_u,qi,qL=d(()=>{"use strict";wu=a(te(),1),_u=a(S(),1),qi=(0,_u.jsxs)(wu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,_u.jsx)(wu.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,_u.jsx)(wu.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var Yn,Kn,AS,YL=d(()=>{"use strict";Yn=a(te(),1),Kn=a(S(),1),AS=(0,Kn.jsxs)(Yn.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kn.jsx)(Yn.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,Kn.jsx)(Yn.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,Kn.jsx)(Yn.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,Kn.jsx)(Yn.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,Kn.jsx)(Yn.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,Kn.jsx)(Yn.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,Kn.jsx)(Yn.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,Kn.jsx)(Yn.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,Kn.jsx)(Yn.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,Kn.jsx)(Yn.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,Kn.jsx)(Yn.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,Kn.jsx)(Yn.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var Fb,OS,LS,KL=d(()=>{"use strict";Fb=a(te(),1),OS=a(S(),1),LS=(0,OS.jsx)(Fb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OS.jsx)(Fb.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var Bb,DS,zb,XL=d(()=>{"use strict";Bb=a(te(),1),DS=a(S(),1),zb=(0,DS.jsx)(Bb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DS.jsx)(Bb.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var jb,VS,HS,ZL=d(()=>{"use strict";jb=a(te(),1),VS=a(S(),1),HS=(0,VS.jsx)(jb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VS.jsx)(jb.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Ub,FS,pl,JL=d(()=>{"use strict";Ub=a(te(),1),FS=a(S(),1),pl=(0,FS.jsx)(Ub.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FS.jsx)(Ub.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Su,Ru,Wb,QL=d(()=>{"use strict";Su=a(te(),1),Ru=a(S(),1),Wb=(0,Ru.jsxs)(Su.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ru.jsx)(Su.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Ru.jsx)(Su.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Cu,ku,BS,eD=d(()=>{"use strict";Cu=a(te(),1),ku=a(S(),1),BS=(0,ku.jsxs)(Cu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ku.jsx)(Cu.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,ku.jsx)(Cu.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var Eu,Tu,zS,tD=d(()=>{"use strict";Eu=a(te(),1),Tu=a(S(),1),zS=(0,Tu.jsxs)(Eu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Tu.jsx)(Eu.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,Tu.jsx)(Eu.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var $b,jS,US,nD=d(()=>{"use strict";$b=a(te(),1),jS=a(S(),1),US=(0,jS.jsx)($b.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jS.jsx)($b.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Gb,WS,Yi,oD=d(()=>{"use strict";Gb=a(te(),1),WS=a(S(),1),Yi=(0,WS.jsx)(Gb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WS.jsx)(Gb.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var qb,$S,Xc,rD=d(()=>{"use strict";qb=a(te(),1),$S=a(S(),1),Xc=(0,$S.jsx)(qb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$S.jsx)(qb.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Pu,Iu,GS,iD=d(()=>{"use strict";Pu=a(te(),1),Iu=a(S(),1),GS=(0,Iu.jsxs)(Pu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Iu.jsx)(Pu.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Iu.jsx)(Pu.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Nu,Mu,Au,sD=d(()=>{"use strict";Nu=a(te(),1),Mu=a(S(),1),Au=(0,Mu.jsxs)(Nu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Mu.jsx)(Nu.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Mu.jsx)(Nu.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Yb,qS,ai,aD=d(()=>{"use strict";Yb=a(te(),1),qS=a(S(),1),ai=(0,qS.jsx)(Yb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qS.jsx)(Yb.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Kb,YS,Ki,lD=d(()=>{"use strict";Kb=a(te(),1),YS=a(S(),1),Ki=(0,YS.jsx)(Kb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YS.jsx)(Kb.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Xb,KS,XS,cD=d(()=>{"use strict";Xb=a(te(),1),KS=a(S(),1),XS=(0,KS.jsx)(Xb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KS.jsx)(Xb.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Zb,ZS,JS,dD=d(()=>{"use strict";Zb=a(te(),1),ZS=a(S(),1),JS=(0,ZS.jsx)(Zb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZS.jsx)(Zb.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Jb,QS,eR,pD=d(()=>{"use strict";Jb=a(te(),1),QS=a(S(),1),eR=(0,QS.jsx)(Jb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QS.jsx)(Jb.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Qb,tR,nR,uD=d(()=>{"use strict";Qb=a(te(),1),tR=a(S(),1),nR=(0,tR.jsx)(Qb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tR.jsx)(Qb.Path,{d:"M5 12H19"})})});var ex,oR,Ou,fD=d(()=>{"use strict";ex=a(te(),1),oR=a(S(),1),Ou=(0,oR.jsx)(ex.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,oR.jsx)(ex.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var tx,rR,nx,mD=d(()=>{"use strict";tx=a(te(),1),rR=a(S(),1),nx=(0,rR.jsx)(tx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rR.jsx)(tx.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var ox,iR,sR,gD=d(()=>{"use strict";ox=a(te(),1),iR=a(S(),1),sR=(0,iR.jsx)(ox.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,iR.jsx)(ox.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Lu,Du,rx,hD=d(()=>{"use strict";Lu=a(te(),1),Du=a(S(),1),rx=(0,Du.jsxs)(Lu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Du.jsx)(Lu.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Du.jsx)(Lu.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var ix,aR,lR,bD=d(()=>{"use strict";ix=a(te(),1),aR=a(S(),1),lR=(0,aR.jsx)(ix.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,aR.jsx)(ix.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var sx,cR,dR,xD=d(()=>{"use strict";sx=a(te(),1),cR=a(S(),1),dR=(0,cR.jsx)(sx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,cR.jsx)(sx.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var Xi,Zi,pR,yD=d(()=>{"use strict";Xi=a(te(),1),Zi=a(S(),1),pR=(0,Zi.jsxs)(Xi.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zi.jsx)(Xi.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,Zi.jsx)(Xi.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,Zi.jsx)(Xi.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,Zi.jsx)(Xi.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,Zi.jsx)(Xi.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,Zi.jsx)(Xi.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var ax,uR,lx,vD=d(()=>{"use strict";ax=a(te(),1),uR=a(S(),1),lx=(0,uR.jsx)(ax.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uR.jsx)(ax.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Vu,Hu,cx,wD=d(()=>{"use strict";Vu=a(te(),1),Hu=a(S(),1),cx=(0,Hu.jsxs)(Vu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hu.jsx)(Vu.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Hu.jsx)(Vu.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var dx,fR,Zs,_D=d(()=>{"use strict";dx=a(te(),1),fR=a(S(),1),Zs=(0,fR.jsx)(dx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fR.jsx)(dx.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Fu,Bu,zu,SD=d(()=>{"use strict";Fu=a(te(),1),Bu=a(S(),1),zu=(0,Bu.jsxs)(Fu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Bu.jsx)(Fu.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,Bu.jsx)(Fu.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var ju,Uu,px,RD=d(()=>{"use strict";ju=a(te(),1),Uu=a(S(),1),px=(0,Uu.jsxs)(ju.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Uu.jsx)(ju.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,Uu.jsx)(ju.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var Wu,$u,Zc,CD=d(()=>{"use strict";Wu=a(te(),1),$u=a(S(),1),Zc=(0,$u.jsxs)(Wu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,$u.jsx)(Wu.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,$u.jsx)(Wu.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var ux,mR,Js,kD=d(()=>{"use strict";ux=a(te(),1),mR=a(S(),1),Js=(0,mR.jsx)(ux.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mR.jsx)(ux.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var fx,gR,hR,ED=d(()=>{"use strict";fx=a(te(),1),gR=a(S(),1),hR=(0,gR.jsx)(fx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gR.jsx)(fx.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var mx,bR,Jc,TD=d(()=>{"use strict";mx=a(te(),1),bR=a(S(),1),Jc=(0,bR.jsx)(mx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bR.jsx)(mx.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var gx,xR,Qc,PD=d(()=>{"use strict";gx=a(te(),1),xR=a(S(),1),Qc=(0,xR.jsx)(gx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xR.jsx)(gx.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var Gu,qu,yR,ID=d(()=>{"use strict";Gu=a(te(),1),qu=a(S(),1),yR=(0,qu.jsxs)(Gu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qu.jsx)(Gu.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,qu.jsx)(Gu.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var hx,vR,ul,ND=d(()=>{"use strict";hx=a(te(),1),vR=a(S(),1),ul=(0,vR.jsx)(hx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vR.jsx)(hx.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var bx,wR,xx,MD=d(()=>{"use strict";bx=a(te(),1),wR=a(S(),1),xx=(0,wR.jsx)(bx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wR.jsx)(bx.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var yx,_R,ed,AD=d(()=>{"use strict";yx=a(te(),1),_R=a(S(),1),ed=(0,_R.jsx)(yx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_R.jsx)(yx.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var vx,SR,wx,OD=d(()=>{"use strict";vx=a(te(),1),SR=a(S(),1),wx=(0,SR.jsx)(vx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,SR.jsx)(vx.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var _x,RR,CR,LD=d(()=>{"use strict";_x=a(te(),1),RR=a(S(),1),CR=(0,RR.jsx)(_x.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RR.jsx)(_x.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var Sx,kR,fl,DD=d(()=>{"use strict";Sx=a(te(),1),kR=a(S(),1),fl=(0,kR.jsx)(Sx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kR.jsx)(Sx.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var td,Yu,ER,VD=d(()=>{"use strict";td=a(te(),1),Yu=a(S(),1),ER=(0,Yu.jsxs)(td.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Yu.jsx)(td.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,Yu.jsx)(td.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var Rx,TR,To,HD=d(()=>{"use strict";Rx=a(te(),1),TR=a(S(),1),To=(0,TR.jsx)(Rx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TR.jsx)(Rx.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var Cx,PR,IR,FD=d(()=>{"use strict";Cx=a(te(),1),PR=a(S(),1),IR=(0,PR.jsx)(Cx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,PR.jsx)(Cx.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var kx,NR,nd,BD=d(()=>{"use strict";kx=a(te(),1),NR=a(S(),1),nd=(0,NR.jsx)(kx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NR.jsx)(kx.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var Ex,MR,AR,zD=d(()=>{"use strict";Ex=a(te(),1),MR=a(S(),1),AR=(0,MR.jsx)(Ex.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MR.jsx)(Ex.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var Tx,OR,od,jD=d(()=>{"use strict";Tx=a(te(),1),OR=a(S(),1),od=(0,OR.jsx)(Tx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OR.jsx)(Tx.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var Px,LR,DR,UD=d(()=>{"use strict";Px=a(te(),1),LR=a(S(),1),DR=(0,LR.jsx)(Px.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LR.jsx)(Px.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var Ix,VR,ml,WD=d(()=>{"use strict";Ix=a(te(),1),VR=a(S(),1),ml=(0,VR.jsx)(Ix.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VR.jsx)(Ix.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var Ku,Xu,rd,$D=d(()=>{"use strict";Ku=a(te(),1),Xu=a(S(),1),rd=(0,Xu.jsxs)(Ku.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Xu.jsx)(Ku.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,Xu.jsx)(Ku.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Zu,Ju,Nx,GD=d(()=>{"use strict";Zu=a(te(),1),Ju=a(S(),1),Nx=(0,Ju.jsxs)(Zu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ju.jsx)(Zu.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,Ju.jsx)(Zu.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var Mx,HR,Qu,qD=d(()=>{"use strict";Mx=a(te(),1),HR=a(S(),1),Qu=(0,HR.jsx)(Mx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HR.jsx)(Mx.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var ef,tf,FR,YD=d(()=>{"use strict";ef=a(te(),1),tf=a(S(),1),FR=(0,tf.jsxs)(ef.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tf.jsx)(ef.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,tf.jsx)(ef.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var nf,of,Ax,KD=d(()=>{"use strict";nf=a(te(),1),of=a(S(),1),Ax=(0,of.jsxs)(nf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,of.jsx)(nf.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,of.jsx)(nf.Path,{d:"M15 15L11.75 12.25V8"})]})});var Ox,BR,Qs,XD=d(()=>{"use strict";Ox=a(te(),1),BR=a(S(),1),Qs=(0,BR.jsx)(Ox.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BR.jsx)(Ox.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var Lx,zR,gl,ZD=d(()=>{"use strict";Lx=a(te(),1),zR=a(S(),1),gl=(0,zR.jsx)(Lx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zR.jsx)(Lx.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var rf,sf,jR,JD=d(()=>{"use strict";rf=a(te(),1),sf=a(S(),1),jR=(0,sf.jsxs)(rf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sf.jsx)(rf.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,sf.jsx)(rf.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var Dx,UR,WR,QD=d(()=>{"use strict";Dx=a(te(),1),UR=a(S(),1),WR=(0,UR.jsx)(Dx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UR.jsx)(Dx.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var Vx,$R,GR,e3=d(()=>{"use strict";Vx=a(te(),1),$R=a(S(),1),GR=(0,$R.jsx)(Vx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$R.jsx)(Vx.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var id,sd,ad,t3=d(()=>{"use strict";id=a(te(),1),sd=a(S(),1),ad=(0,sd.jsxs)(id.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sd.jsx)(id.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,sd.jsx)(id.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,sd.jsx)(id.Path,{d:"M5 19.25H12"})]})});var Hx,qR,af,n3=d(()=>{"use strict";Hx=a(te(),1),qR=a(S(),1),af=(0,qR.jsx)(Hx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,qR.jsx)(Hx.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var o3=d(()=>{"use strict";bL();xL();yL();vL();wL();_L();SL();RL();CL();kL();EL();TL();PL();IL();NL();ML();AL();OL();LL();DL();VL();HL();FL();BL();zL();jL();UL();WL();$L();GL();qL();YL();KL();XL();ZL();JL();QL();eD();tD();nD();oD();rD();iD();sD();aD();lD();cD();dD();pD();uD();fD();mD();gD();hD();bD();xD();yD();vD();wD();_D();SD();RD();CD();kD();ED();TD();PD();ID();ND();MD();AD();OD();LD();DD();VD();HD();FD();BD();zD();jD();UD();WD();$D();GD();qD();YD();KD();XD();ZD();JD();QD();e3();t3();n3()});var Ue=d(()=>{"use strict";o3()});function KR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$te(document)),e.__wpStyleRuntime}function Wte(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${YR}]`))if(n.getAttribute(YR)===t)return!0;return!1}function r3(e,t,n){if(!e.head)return;let o=KR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Wte(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(YR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function $te(e){let t=KR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)r3(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Gte(e,t){let n=KR();n.styles.set(e,t);for(let o of n.documents.keys())r3(o,e,t)}var YR,i3,s3=d(()=>{"use strict";YR="data-wp-hash";typeof process>"u",Gte("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");i3={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var a3,hl,l3=d(()=>{"use strict";ri();a3=a(we(),1);s3();hl=(0,a3.forwardRef)(function({render:t,...n},o){return Ln({render:t,ref:o,props:gt({className:i3["visually-hidden"]},n,{"data-visually-hidden":""})})})});var lf=d(()=>{"use strict";l3()});function c3({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,cf.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var cf,Bx,Fx,d3,p3,u3=d(()=>{"use strict";cf=a(we(),1),Bx=a(ke(),1);lf();Fx=a(S(),1);d3=(0,cf.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,Fx.jsx)(hl,{id:t,"aria-hidden":"true",render:(0,Fx.jsx)("span",{ref:o}),children:(0,Bx.sprintf)((0,Bx.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),p3=(0,cf.forwardRef)(function({className:t,shortcut:n},o){return(0,Fx.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function f3(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=Po.Children.toArray(e),s=(0,Po.isValidElement)(r)&&r.type===t,l=i.filter(p=>(0,Po.isValidElement)(p)&&p.type===n);if(qte&&(!s||l.length!==i.length))throw new Error(o);return{descriptionIds:l.map(p=>p.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function XR(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,Po.useId)(),s=(0,Po.useId)(),{descriptionIds:l,hasLabel:p,labelId:c}=f3(e,t),f=p?c??i:void 0,u=l.map((y,x)=>y??`${s}-${x}`),m=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),g=0,{Label:h,Description:v,descriptionValidationToken:b}=t;return{contentChildren:Po.Children.map(e,y=>{if(!(0,Po.isValidElement)(y))return y;if(y.type===h)return y.props.id===f?y:(0,Po.cloneElement)(y,{id:f});if(y.type!==v)return y;let x=u[g++];return!b&&y.props.id===x?y:(0,Po.cloneElement)(y,{id:x,...b&&{validationToken:b}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:f)}}}var Po,qte,m3=d(()=>{"use strict";Po=a(we(),1),qte=!1});var g3=d(()=>{"use strict";m3()});function JR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Kte(document)),e.__wpStyleRuntime}function Yte(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ZR}]`))if(n.getAttribute(ZR)===t)return!0;return!1}function h3(e,t,n){if(!e.head)return;let o=JR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Yte(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ZR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Kte(e){let t=JR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)h3(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Xte(e,t){let n=JR();n.styles.set(e,t);for(let o of n.documents.keys())h3(o,e,t)}var ZR,QR,b3=d(()=>{"use strict";ZR="data-wp-hash";typeof process>"u",Xte("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');QR={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var x3,Ji,y3=d(()=>{"use strict";ri();_e();x3=a(we(),1);b3();Wr();Ji=(0,x3.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return Ln({render:n,defaultTagName:"span",ref:i,props:gt(r,{className:K(QR.text,nn.heading,nn.p,QR[t],o)})})})});var ld=d(()=>{"use strict";y3()});function cd(e,t,n){return(0,v3.cloneElement)(e??t,{children:n})}var v3,eC=d(()=>{"use strict";v3=a(we(),1)});function nC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Jte(document)),e.__wpStyleRuntime}function Zte(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${tC}]`))if(n.getAttribute(tC)===t)return!0;return!1}function w3(e,t,n){if(!e.head)return;let o=nC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Zte(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(tC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Jte(e){let t=nC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)w3(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Qte(e,t){let n=nC();n.styles.set(e,t);for(let o of n.documents.keys())w3(o,e,t)}var tC,bt,li=d(()=>{"use strict";tC="data-wp-hash";typeof process>"u",Qte("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');bt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function _3(e="anchor"){switch(e){case"available":return bt["is-width-available"];case"content":return bt["is-width-content"];case"lg":return bt["is-width-lg"];case"md":return bt["is-width-md"];case"sm":return bt["is-width-sm"];case"anchor":return bt["is-width-anchor"];default:return!1}}var S3=d(()=>{"use strict";li()});function rC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&tne(document)),e.__wpStyleRuntime}function ene(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${oC}]`))if(n.getAttribute(oC)===t)return!0;return!1}function R3(e,t,n){if(!e.head)return;let o=rC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(ene(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(oC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function tne(e){let t=rC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)R3(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function nne(e,t){let n=rC();n.styles.set(e,t);for(let o of n.documents.keys())R3(o,e,t)}var oC,iC,C3=d(()=>{"use strict";oC="data-wp-hash";typeof process>"u",nne("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");iC={slot:"_9e7887c25dedb459__slot"}});function one(){return typeof document>"u"?null:document}function rne(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function sC(e){return e.setAttribute("aria-hidden","false"),e}function ine(e){let t=e.createElement("div");return t.setAttribute(k3,""),iC.slot&&t.classList.add(iC.slot),e.body.appendChild(t),t}function zx(){if(typeof window>"u"||!rne()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=one();if(!e||!e.body)return;if(ci&&ci.ownerDocument===e&&ci.isConnected)return sC(ci);let t=e.querySelector(`[${k3}]`);return t instanceof HTMLDivElement?(ci=sC(t),ci):(ci?.isConnected&&ci.remove(),ci=sC(ine(e)),ci)}var k3,ci,aC=d(()=>{"use strict";C3();k3="data-wp-compat-overlay-slot";ci=null});var E3,T3=d(()=>{"use strict";E3={align:"start",sideOffset:8,collisionPadding:12}});function jx({children:e}){return(0,I3.jsx)(kh,{direction:(0,P3.isRTL)()?"rtl":"ltr",children:e})}var P3,I3,lC=d(()=>{"use strict";Eh();P3=a(ke(),1),I3=a(S(),1)});function N3({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,dd.useRef)(null),i=e??r,[s,l]=(0,dd.useState)(t??!1),p=o??s;return(0,dd.useEffect)(()=>{if(!p)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[p,i]),{actionsRef:i,onOpenChange(c,f){n?.(c,f),f.isCanceled||l(c)}}}var dd,M3=d(()=>{"use strict";dd=a(we(),1)});var A3,O3,L3,D3=d(()=>{"use strict";Cr();A3=a(we(),1);aC();O3=a(S(),1),L3=(0,A3.forwardRef)(function({container:t,...n},o){return(0,O3.jsx)(zt.Portal,{container:t===void 0?zx():t,...n,ref:o})})});function dC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ane(document)),e.__wpStyleRuntime}function sne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${cC}]`))if(n.getAttribute(cC)===t)return!0;return!1}function V3(e,t,n){if(!e.head)return;let o=dC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(sne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(cC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ane(e){let t=dC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)V3(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function lne(e,t){let n=dC();n.styles.set(e,t);for(let o of n.documents.keys())V3(o,e,t)}var cC,Ux,pC=d(()=>{"use strict";cC="data-wp-hash";typeof process>"u",lne("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');Ux={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var H3,F3,B3,z3=d(()=>{"use strict";_e();Cr();H3=a(we(),1);Oi();pC();F3=a(S(),1),B3=(0,H3.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,F3.jsx)(zt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:K(Pn["box-sizing"],Ux.positioner,n)})})});var j3,Wx,uC,U3=d(()=>{"use strict";_e();Cr();j3=a(we(),1);D3();z3();eC();pC();Wx=a(S(),1),uC=(0,j3.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let l=(0,Wx.jsx)(zt.Popup,{ref:s,className:K(Ux.popup,r),...i,children:o}),p=cd(n,(0,Wx.jsx)(B3,{}),l);return cd(t,(0,Wx.jsx)(L3,{}),p)})});var W3,$3,fC,G3=d(()=>{"use strict";Cr();W3=a(we(),1),$3=a(S(),1),fC=(0,W3.forwardRef)(function(t,n){return(0,$3.jsx)(zt.Trigger,{ref:n,...t})})});function gC(e){return(0,mC.jsx)(jx,{children:(0,mC.jsx)(zt.Root,{...e})})}var mC,q3=d(()=>{"use strict";Cr();lC();mC=a(S(),1)});var Y3=d(()=>{"use strict";U3();G3();q3()});function bC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pne(document)),e.__wpStyleRuntime}function dne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${hC}]`))if(n.getAttribute(hC)===t)return!0;return!1}function K3(e,t,n){if(!e.head)return;let o=bC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(dne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(hC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function pne(e){let t=bC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)K3(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function une(e,t){let n=bC();n.styles.set(e,t);for(let o of n.documents.keys())K3(o,e,t)}var hC,bl,X3=d(()=>{"use strict";hC="data-wp-hash";typeof process>"u",une("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');bl={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var Z3,J3,xl,df,Q3=d(()=>{"use strict";ri();_e();Z3=a(we(),1),J3=a(ke(),1);Oi();pu();X3();Wr();xl=a(S(),1),df=(0,Z3.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:l,...p},c){let f=r||/^_blank$/i.test(i??"");return Ln({render:s,defaultTagName:"a",ref:c,props:gt(p,{className:K(nn.a,Pn["box-sizing"],qs["outset-ring--focus-except-active"],n!=="unstyled"&&bl.link,n!=="unstyled"&&f&&bl["link-with-icon"],n!=="unstyled"&&bl[`is-${o}`],n==="unstyled"&&bl["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,xl.jsxs)(xl.Fragment,{children:[f&&n!=="unstyled"?(0,xl.jsx)("span",{className:bl["link-contents"],children:t}):t,f&&(0,xl.jsx)("span",{className:bl["link-icon"],role:"img","aria-label":(0,J3.__)("(opens in a new tab)")})]})})})})});var xC=d(()=>{"use strict";Q3()});function vC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mne(document)),e.__wpStyleRuntime}function fne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${yC}]`))if(n.getAttribute(yC)===t)return!0;return!1}function eV(e,t,n){if(!e.head)return;let o=vC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(fne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(yC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function mne(e){let t=vC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)eV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function gne(e,t){let n=vC();n.styles.set(e,t);for(let o of n.documents.keys())eV(o,e,t)}var yC,tV,nV=d(()=>{"use strict";yC="data-wp-hash";typeof process>"u",gne("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");tV={stack:"_8e8e79c1a2eec43b__stack"}});var oV,hne,tr,rV=d(()=>{"use strict";ri();oV=a(we(),1);nV();hne={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},tr=(0,oV.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...l},p){let c={gap:n&&hne[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return Ln({render:s,ref:p,props:gt(l,{style:c,className:tV.stack})})})});var $x=d(()=>{"use strict";rV()});function _C(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&xne(document)),e.__wpStyleRuntime}function bne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${wC}]`))if(n.getAttribute(wC)===t)return!0;return!1}function iV(e,t,n){if(!e.head)return;let o=_C(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(bne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(wC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function xne(e){let t=_C();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)iV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function yne(e,t){let n=_C();n.styles.set(e,t);for(let o of n.documents.keys())iV(o,e,t)}var wC,SC,sV=d(()=>{"use strict";wC="data-wp-hash";typeof process>"u",yne("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");SC={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var aV,nr,Ze,lV=d(()=>{"use strict";_e();aV=a(we(),1);$_();Ys();Y3();u3();sV();nr=a(S(),1),Ze=(0,aV.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:p,positioner:c,"aria-describedby":f,"aria-keyshortcuts":u,...m},g){let h=K(SC["icon-button"],n),{descriptionId:v,targetProps:b}=c3({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:p});return(0,nr.jsxs)(gC,{children:[(0,nr.jsxs)(fC,{ref:g,...b,disabled:r&&!i,render:(0,nr.jsx)(Dn,{...m,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,nr.jsx)(rt,{icon:s,size:24,className:SC.icon}),p&&v&&(0,nr.jsx)(d3,{descriptionId:v,shortcut:p})]}),(0,nr.jsxs)(uC,{positioner:c,children:[t,p&&(0,nr.jsxs)(nr.Fragment,{children:[" ",(0,nr.jsx)(p3,{shortcut:p})]})]})]})})});var RC=d(()=>{"use strict";lV()});function kC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&wne(document)),e.__wpStyleRuntime}function vne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${CC}]`))if(n.getAttribute(CC)===t)return!0;return!1}function cV(e,t,n){if(!e.head)return;let o=kC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(vne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(CC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function wne(e){let t=kC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)cV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function _ne(e,t){let n=kC();n.styles.set(e,t);for(let o of n.documents.keys())cV(o,e,t)}var CC,dV,pV=d(()=>{"use strict";CC="data-wp-hash";typeof process>"u",_ne("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");dV={"button-link":"_536f317cc24e88ad__button-link"}});var uV,fV,mV,gV=d(()=>{"use strict";_e();uV=a(we(),1);xC();lb();pV();fV=a(S(),1),mV=(0,uV.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},l){return(0,fV.jsx)(df,{ref:l,variant:"unstyled",className:K(dV["button-link"],n!=="unstyled"&&po.button,po[`is-${t}`],po[`is-${n}`],po[`is-${o}`],r),...s,children:i})})});var hV,bV,EC,xV=d(()=>{"use strict";hV=a(we(),1);W_();bV=a(S(),1),EC=(0,hV.forwardRef)(function(t,n){return(0,bV.jsx)(uu,{ref:n,...t})})});var dOe,yV=d(()=>{"use strict";gV();xV();EC.displayName="ButtonLink.Icon";dOe=Object.assign(mV,{Icon:EC})});function PC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Rne(document)),e.__wpStyleRuntime}function Sne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${TC}]`))if(n.getAttribute(TC)===t)return!0;return!1}function vV(e,t,n){if(!e.head)return;let o=PC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Sne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(TC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Rne(e){let t=PC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)vV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Cne(e,t){let n=PC();n.styles.set(e,t);for(let o of n.documents.keys())vV(o,e,t)}var TC,pd,wV=d(()=>{"use strict";TC="data-wp-hash";typeof process>"u",Cne("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');pd={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var _V,yl,IC,SV=d(()=>{"use strict";_e();_V=a(we(),1);Ue();wV();ld();Ys();Wr();yl=a(S(),1),IC=(0,_V.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},l){let p=(0,yl.jsxs)(Ji,{ref:l,className:K(pd.badge,pd[`is-${t}-intent`],n),...s,render:r?(0,yl.jsx)(r.popover.Trigger,{className:K(pd["infotip-trigger"],nn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,yl.jsx)("span",{className:pd.label,children:o}),r&&(0,yl.jsx)(rt,{icon:Au,size:16,"aria-hidden":"true",className:pd["infotip-icon"]})]});return r?(0,yl.jsxs)(r.popover.Root,{children:[p,r.popup]}):p})});var RV=d(()=>{"use strict";SV()});var CV=d(()=>{"use strict"});function MC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ene(document)),e.__wpStyleRuntime}function kne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${NC}]`))if(n.getAttribute(NC)===t)return!0;return!1}function kV(e,t,n){if(!e.head)return;let o=MC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(kne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(NC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ene(e){let t=MC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)kV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Tne(e,t){let n=MC();n.styles.set(e,t);for(let o of n.documents.keys())kV(o,e,t)}var NC,AC,EV=d(()=>{"use strict";NC="data-wp-hash";typeof process>"u",Tne("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");AC={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function LC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ine(document)),e.__wpStyleRuntime}function Pne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${OC}]`))if(n.getAttribute(OC)===t)return!0;return!1}function TV(e,t,n){if(!e.head)return;let o=LC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Pne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(OC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ine(e){let t=LC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)TV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Nne(e,t){let n=LC();n.styles.set(e,t);for(let o of n.documents.keys())TV(o,e,t)}var OC,di,DC=d(()=>{"use strict";OC="data-wp-hash";typeof process>"u",Nne("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');di={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var pf,uf,PV,IV=d(()=>{"use strict";_e();pf=a(we(),1);Wr();Oi();DC();uf=a(S(),1),PV=(0,pf.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:l,...p},c){return(0,uf.jsxs)("div",{ref:c,className:K(nn.div,Pn["box-sizing"],di["input-layout"],di[`is-size-${r}`],o&&di["is-disabled"],i&&di["is-borderless"],t),...p,children:[pf.Children.count(s)>0&&(0,uf.jsx)("div",{className:di["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,pf.Children.count(l)>0&&(0,uf.jsx)("div",{className:di["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var NV,MV,VC,AV=d(()=>{"use strict";_e();NV=a(we(),1);DC();MV=a(S(),1),VC=(0,NV.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,MV.jsx)("div",{ref:r,className:K(di["input-layout-slot"],di[`is-padding-${t}`],n),...o})});VC.displayName="InputLayout.Slot"});var kr,ud=d(()=>{"use strict";IV();AV();kr=Object.assign(PV,{Slot:VC})});function OV(e){return e==null?"":String(e)}function LV(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,l=s&&n===void 0,p=(0,fd.useRef)(null),[c,f]=(0,fd.useState)(()=>OV(o));(0,fd.useEffect)(()=>{let g=p.current;if(!l||!g)return;f(g.value);let h=b=>{b.target===g.form&&setTimeout(()=>f(g.value))},{ownerDocument:v}=g;return v.addEventListener("reset",h),()=>v.removeEventListener("reset",h)},[l]);let u=(g,h)=>{l&&f(g),i?.(g,h)},m=l?c:OV(n);return{ref:p,"aria-valuetext":s?m||void 0:r,onValueChange:u}}var fd,DV=d(()=>{"use strict";fd=a(we(),1)});var VV,HV,HC,ea,FV=d(()=>{"use strict";Vh();_e();VV=a(ko(),1),HV=a(we(),1);Wr();pu();EV();ud();DV();HC=a(S(),1),ea=(0,HV.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:l,...p},c){let{ref:f,...u}=LV({type:p.type,value:p.value,defaultValue:p.defaultValue,"aria-valuetext":s,onValueChange:l}),m=(0,VV.useMergeRefs)([c,f]);return(0,HC.jsx)(kr,{className:K(AC.layout,qs["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:p.disabled,prefix:o,suffix:r,children:(0,HC.jsx)(nu,{ref:m,className:K(nn.input,AC.input),...u,...p})})})});var Gx=d(()=>{"use strict";FV()});function BC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ane(document)),e.__wpStyleRuntime}function Mne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${FC}]`))if(n.getAttribute(FC)===t)return!0;return!1}function BV(e,t,n){if(!e.head)return;let o=BC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Mne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(FC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ane(e){let t=BC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)BV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function One(e,t){let n=BC();n.styles.set(e,t);for(let o of n.documents.keys())BV(o,e,t)}var FC,zV,jV=d(()=>{"use strict";FC="data-wp-hash";typeof process>"u",One("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");zV={"search-icon":"c77daded24059704__search-icon"}});function jC(){return(0,zC.jsx)(kr.Slot,{padding:"minimal",children:(0,zC.jsx)(rt,{icon:fl,className:zV["search-icon"]})})}var zC,UV=d(()=>{"use strict";Ue();Ys();ud();jV();zC=a(S(),1)});var WV=d(()=>{"use strict";UV()});function WC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dne(document)),e.__wpStyleRuntime}function Lne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${UC}]`))if(n.getAttribute(UC)===t)return!0;return!1}function $V(e,t,n){if(!e.head)return;let o=WC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Lne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(UC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Dne(e){let t=WC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)$V(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Vne(e,t){let n=WC();n.styles.set(e,t);for(let o of n.documents.keys())$V(o,e,t)}var UC,vl,GV=d(()=>{"use strict";UC="data-wp-hash";typeof process>"u",Vne("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");vl={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var qV,$C,Hne,YV,KV=d(()=>{"use strict";_e();Xo();qV=a(we(),1);Oi();$x();$C=a(S(),1),Hne=e=>(0,$C.jsx)(tr,{...e,direction:"column",gap:"sm"}),YV=(0,qV.forwardRef)(function({className:t,render:n=Hne,...o},r){return(0,$C.jsx)(Bt.Root,{ref:r,className:K(Pn["box-sizing"],t),render:n,...o})})});var XV,ZV,JV,QV=d(()=>{"use strict";Xo();XV=a(we(),1),ZV=a(S(),1),JV=(0,XV.forwardRef)(function(t,n){return(0,ZV.jsx)(Bt.Item,{ref:n,...t})})});function qC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Bne(document)),e.__wpStyleRuntime}function Fne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${GC}]`))if(n.getAttribute(GC)===t)return!0;return!1}function eH(e,t,n){if(!e.head)return;let o=qC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Fne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(GC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Bne(e){let t=qC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)eH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function zne(e,t){let n=qC();n.styles.set(e,t);for(let o of n.documents.keys())eH(o,e,t)}var GC,pi,ff=d(()=>{"use strict";GC="data-wp-hash";typeof process>"u",zne("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');pi={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var tH,YC,nH,oH=d(()=>{"use strict";_e();Xo();tH=a(we(),1);ff();lf();YC=a(S(),1),nH=(0,tH.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,YC.jsx)(Bt.Label,{ref:i,className:K(pi.label,o&&pi[`is-${o}`],t),...r});return n?(0,YC.jsx)(hl,{render:s}):s})});var rH,iH,sH,aH=d(()=>{"use strict";_e();Xo();rH=a(we(),1);Wr();ff();iH=a(S(),1),sH=(0,rH.forwardRef)(function({className:t,...n},o){return(0,iH.jsx)(Bt.Description,{ref:o,className:K(nn.p,pi.description,t),...n})})});var lH,cH,ta,dH,pH=d(()=>{"use strict";_e();Xo();lH=a(we(),1),cH=a(ke(),1);ff();lf();ta=a(S(),1),dH=(0,lH.forwardRef)(function({className:t,...n},o){return(0,ta.jsxs)(ta.Fragment,{children:[(0,ta.jsx)(hl,{render:(0,ta.jsx)(Bt.Description,{}),children:(0,cH.__)("More details follow the field.")}),(0,ta.jsx)("div",{ref:o,className:K(pi.description,t),...n})]})})});var uH,fH,mH,gH=d(()=>{"use strict";Xo();uH=a(we(),1),fH=a(S(),1),mH=(0,uH.forwardRef)(function(t,n){return(0,fH.jsx)(Bt.Control,{ref:n,...t})})});var hH,KC,bH=d(()=>{"use strict";ri();_e();hH=a(we(),1);ff();KC=(0,hH.forwardRef)(function({className:t,render:n,variant:o,...r},i){return Ln({defaultTagName:"span",render:n,ref:i,props:gt(r,{className:K(pi.label,o&&pi[`is-${o}`],t)})})});KC.displayName="Field.VisualLabel"});var jt={};Pt(jt,{Control:()=>mH,Description:()=>sH,Details:()=>dH,Item:()=>JV,Label:()=>nH,Root:()=>YV,VisualLabel:()=>KC});var xH=d(()=>{"use strict";KV();QV();oH();aH();pH();gH();bH()});var yH,vH,mf,XC=d(()=>{"use strict";On();_e();yH=a(we(),1);li();vH=a(S(),1),mf=(0,yH.forwardRef)(function({className:t,children:n,...o},r){return(0,vH.jsx)(Xe.Group,{className:K(bt.group,t),ref:r,...o,children:n})})});var wH,ZC,gf,JC=d(()=>{"use strict";On();_e();wH=a(we(),1);ld();li();ZC=a(S(),1),gf=(0,wH.forwardRef)(function({className:t,children:n,...o},r){return(0,ZC.jsx)(Ji,{variant:"heading-sm",className:K(bt["group-label"],t),render:(0,ZC.jsx)(Xe.GroupLabel,{ref:r,...o}),children:n})})});var _H,SH,RH,wl,qx=d(()=>{"use strict";_e();_H=a(we(),1);ld();li();SH=a(S(),1),RH=Symbol(),wl=(0,_H.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,SH.jsx)(Ji,{ref:n,variant:"body-sm",className:K(bt["item-description"],o),...i})})});var CH,QC,_l,Yx=d(()=>{"use strict";On();_e();CH=a(we(),1);ld();li();QC=a(S(),1),_l=(0,CH.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,QC.jsx)(Ji,{ref:i,variant:"body-md",render:(0,QC.jsx)(Xe.ItemText,{render:o}),className:K(bt["item-label"],n),...r,children:t})})});var kH,md,jne,EH,TH=d(()=>{"use strict";On();_e();kH=a(we(),1);Ue();g3();Wr();li();Oi();Ys();qx();Yx();md=a(S(),1),jne={Label:_l,Description:wl,descriptionValidationToken:RH,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},EH=(0,kH.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...p},c){let{contentChildren:f,itemAriaProps:u}=XR(r,jne,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,md.jsxs)(Xe.Item,{className:K(nn.div,Pn["box-sizing"],bt.item,o==="small"&&bt["is-size-small"],t),value:n,ref:c,...u,...p,children:[(0,md.jsx)("span",{className:bt["item-icon"],children:(0,md.jsx)(rt,{icon:yu,className:bt["item-indicator-icon"],size:20})}),(0,md.jsx)("div",{className:bt["item-text"],children:f})]})})});var PH,IH,Kx,ek=d(()=>{"use strict";On();PH=a(we(),1);aC();IH=a(S(),1),Kx=(0,PH.forwardRef)(function({container:t,...n},o){return(0,IH.jsx)(Xe.Portal,{container:t===void 0?zx():t,...n,ref:o})})});function nk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Wne(document)),e.__wpStyleRuntime}function Une(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${tk}]`))if(n.getAttribute(tk)===t)return!0;return!1}function NH(e,t,n){if(!e.head)return;let o=nk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Une(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(tk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Wne(e){let t=nk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)NH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function $ne(e,t){let n=nk();n.styles.set(e,t);for(let o of n.documents.keys())NH(o,e,t)}var tk,Xx,ok=d(()=>{"use strict";tk="data-wp-hash";typeof process>"u",$ne("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Xx={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var MH,AH,Zx,rk=d(()=>{"use strict";_e();On();MH=a(we(),1);Oi();li();ok();T3();AH=a(S(),1),Zx=(0,MH.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,AH.jsx)(Xe.Positioner,{...E3,...o,alignItemWithTrigger:n,ref:r,className:K(Pn["box-sizing"],Xx.positioner,n&&bt["is-align-item-with-trigger"],t)})})});var OH,hf,LH,DH=d(()=>{"use strict";On();_e();OH=a(we(),1);ek();rk();eC();li();S3();ok();hf=a(S(),1),LH=(0,OH.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},l){let p=(0,hf.jsx)(Xe.Popup,{ref:l,className:K(bt.popup,_3(r),t),...s,children:(0,hf.jsx)(Xe.List,{className:K(bt["list-chrome"],bt["list-scroller"],Xx.list),children:i})}),c=cd(o,(0,hf.jsx)(Zx,{}),p);return cd(n,(0,hf.jsx)(Kx,{}),c)})});function VH(e){let t=N3(e);return(0,ik.jsx)(jx,{children:(0,ik.jsx)(Xe.Root,{...e,...t})})}var ik,HH=d(()=>{"use strict";On();lC();M3();ik=a(S(),1)});var FH,BH,Jx,sk=d(()=>{"use strict";On();_e();FH=a(we(),1);li();BH=a(S(),1),Jx=(0,FH.forwardRef)(function({className:t,orientation:n,...o},r){return(0,BH.jsx)(Xe.Separator,{ref:r,className:K(bt.separator,t),...o})})});var zH,jH,gd,UH,WH=d(()=>{"use strict";On();_e();zH=a(we(),1);Ue();jH=a(ke(),1);pu();GV();ud();Ys();gd=a(S(),1),UH=(0,zH.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,jH.__)("Select"),...s},l){return(0,gd.jsx)(kr,{className:K(qs["outset-ring--focus-within-except-active"],vl["trigger-wrapper"],o==="minimal"&&vl["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,gd.jsxs)(Xe.Trigger,{...s,className:K(vl.trigger,o==="minimal"&&vl["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,gd.jsx)(Xe.Value,{placeholder:i,className:vl["trigger-value"],children:r}),(0,gd.jsx)(rt,{className:vl["trigger-caret"],icon:Eo,size:18})]})})})});var Er={};Pt(Er,{Group:()=>mf,GroupLabel:()=>gf,Item:()=>EH,ItemDescription:()=>wl,ItemLabel:()=>_l,Popup:()=>LH,Portal:()=>Kx,Positioner:()=>Zx,Root:()=>VH,Separator:()=>Jx,Trigger:()=>UH});var $H=d(()=>{"use strict";XC();JC();TH();qx();Yx();DH();ek();rk();HH();sk();WH()});function lk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&qne(document)),e.__wpStyleRuntime}function Gne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ak}]`))if(n.getAttribute(ak)===t)return!0;return!1}function GH(e,t,n){if(!e.head)return;let o=lk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Gne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ak,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function qne(e){let t=lk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)GH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Yne(e,t){let n=lk();n.styles.set(e,t);for(let o of n.documents.keys())GH(o,e,t)}var ak,ck,qH=d(()=>{"use strict";ak="data-wp-hash";typeof process>"u",Yne("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");ck={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function Kne(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var ey,hd,Qx,bf,ty,YH=d(()=>{"use strict";_e();ey=a(ko(),1),hd=a(we(),1),Qx=a(ke(),1);Ue();RC();Gx();ud();WV();qH();bf=a(S(),1);ty=(0,hd.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,Qx.__)("Search"),autoComplete:r="off",...i},s){let l=(0,hd.useRef)(null),p=(0,ey.useMergeRefs)([l,s]),[c,f]=(0,hd.useState)(!1);(0,ey.useIsomorphicLayoutEffect)(()=>{f(!!l.current?.labels?.length)});let u=()=>{let m=l.current;m&&(m.focus(),Kne(m))};return(0,bf.jsx)(ea,{ref:p,type:"search",className:K(ck["search-input"],t),"aria-label":n??(c?void 0:(0,Qx.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,bf.jsx)(jC,{}),suffix:(0,bf.jsx)(kr.Slot,{padding:"minimal",className:ck["clear-slot"],children:(0,bf.jsx)(Ze,{icon:dl,label:(0,Qx.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var KH=d(()=>{"use strict";YH()});function pk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Zne(document)),e.__wpStyleRuntime}function Xne(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${dk}]`))if(n.getAttribute(dk)===t)return!0;return!1}function XH(e,t,n){if(!e.head)return;let o=pk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Xne(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(dk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Zne(e){let t=pk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)XH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Jne(e,t){let n=pk();n.styles.set(e,t);for(let o of n.documents.keys())XH(o,e,t)}var dk,na,ZH=d(()=>{"use strict";dk="data-wp-hash";typeof process>"u",Jne("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');na={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var JH,Sl,Qi,Qne,eoe,ny,QH=d(()=>{"use strict";R_();_e();JH=a(we(),1),Sl=a(te(),1);Oi();ZH();Qi=a(S(),1),Qne=(0,Qi.jsx)(Sl.SVG,{className:K(na.label,na["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qi.jsx)(Sl.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),eoe=(0,Qi.jsx)(Sl.SVG,{className:K(na.label,na["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qi.jsx)(Sl.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),ny=(0,JH.forwardRef)(function({className:t,...n},o){return(0,Qi.jsxs)(au.Root,{ref:o,className:K(Pn["box-sizing"],na.root,t),...n,children:[(0,Qi.jsxs)("span",{className:na.labels,children:[Qne,eoe]}),(0,Qi.jsx)(au.Thumb,{className:na.thumb})]})})});var eF=d(()=>{"use strict";QH()});function fk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&noe(document)),e.__wpStyleRuntime}function toe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${uk}]`))if(n.getAttribute(uk)===t)return!0;return!1}function tF(e,t,n){if(!e.head)return;let o=fk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(toe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(uk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function noe(e){let t=fk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)tF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ooe(e,t){let n=fk();n.styles.set(e,t);for(let o of n.documents.keys())tF(o,e,t)}var uk,mk,nF=d(()=>{"use strict";uk="data-wp-hash";typeof process>"u",ooe("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");mk={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var hk,gk,roe,oy,oF=d(()=>{"use strict";ri();_e();hk=a(we(),1);nF();Gx();Wr();gk=a(S(),1),roe=(0,hk.forwardRef)(function({render:t,...n},o){return Ln({render:t,defaultTagName:"textarea",ref:o,props:n})}),oy=(0,hk.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:l,value:p,...c},f){return(0,gk.jsx)(ea,{ref:f,className:K(mk.wrapper,t),style:l,render:(0,gk.jsx)(roe,{className:K(nn.textarea,mk.textarea),rows:s,...c,render:i}),value:p,defaultValue:n,onValueChange:r,disabled:o})})});var rF=d(()=>{"use strict";oF()});var oa=d(()=>{"use strict";xH();Gx();ud();$H();KH();eF();rF()});var iF=d(()=>{"use strict"});function xk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&soe(document)),e.__wpStyleRuntime}function ioe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${bk}]`))if(n.getAttribute(bk)===t)return!0;return!1}function sF(e,t,n){if(!e.head)return;let o=xk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(ioe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(bk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function soe(e){let t=xk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)sF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function aoe(e,t){let n=xk();n.styles.set(e,t);for(let o of n.documents.keys())sF(o,e,t)}var bk,aF,lF=d(()=>{"use strict";bk="data-wp-hash";typeof process>"u",aoe("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");aF={root:"df5861c8fb684609__root"}});var cF,Rl,xf,dF=d(()=>{"use strict";_e();cF=a(we(),1);oa();lF();Rl=a(S(),1),xf=(0,cF.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},l){return(0,Rl.jsxs)(jt.Root,{className:K(aF.root,t),children:[(0,Rl.jsx)(jt.Label,{hideFromVision:i,children:n}),(0,Rl.jsx)(ea,{ref:l,...s}),o&&(0,Rl.jsx)(jt.Description,{children:o}),r&&(0,Rl.jsx)(jt.Details,{children:r})]})})});var pF=d(()=>{"use strict";dF()});var uF=d(()=>{"use strict"});var fF,mF,yf,yk=d(()=>{"use strict";fF=a(we(),1);oa();mF=a(S(),1),yf=(0,fF.forwardRef)(function(t,n){return(0,mF.jsx)(Er.Item,{ref:n,...t})})});var gF,hF,vf,vk=d(()=>{"use strict";gF=a(we(),1);oa();hF=a(S(),1),vf=(0,gF.forwardRef)(function(t,n){return(0,hF.jsx)(Er.Trigger,{ref:n,...t})})});var bF,or,loe,xF,yF=d(()=>{"use strict";ri();bF=a(we(),1);oa();yk();vk();or=a(S(),1),loe=(0,or.jsx)(vf,{}),xF=(0,bF.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:p,popupWidth:c="content",size:f="default",trigger:u,...m},g){let h=Ln({render:u??loe,ref:g,props:{placeholder:p,size:f}});return(0,or.jsxs)(jt.Root,{className:t,children:[(0,or.jsx)(jt.Label,{hideFromVision:l,children:r}),(0,or.jsxs)(Er.Root,{items:o,...m,children:[h,(0,or.jsx)(Er.Popup,{width:c,children:n!==void 0?n:o?.map(v=>(0,or.jsxs)(yf,{value:v,label:v.label,disabled:v.disabled,children:[(0,or.jsx)(Er.ItemLabel,{children:v.label}),v.description?(0,or.jsx)(Er.ItemDescription,{children:v.description}):null]},v.value??"null"))})]}),i&&(0,or.jsx)(jt.Description,{children:i}),s&&(0,or.jsx)(jt.Details,{children:s})]})})});var vF,wF=d(()=>{"use strict";yF();XC();JC();qx();Yx();sk();yk();vk();vf.displayName="SelectControl.Trigger";mf.displayName="SelectControl.Group";gf.displayName="SelectControl.GroupLabel";yf.displayName="SelectControl.Item";_l.displayName="SelectControl.ItemLabel";wl.displayName="SelectControl.ItemDescription";vF=Object.assign(xF,{Trigger:vf,Group:mf,GroupLabel:gf,Item:yf,ItemLabel:_l,ItemDescription:wl,Separator:Jx})});function _k(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&doe(document)),e.__wpStyleRuntime}function coe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${wk}]`))if(n.getAttribute(wk)===t)return!0;return!1}function _F(e,t,n){if(!e.head)return;let o=_k(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(coe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(wk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function doe(e){let t=_k();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)_F(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function poe(e,t){let n=_k();n.styles.set(e,t);for(let o of n.documents.keys())_F(o,e,t)}var wk,wf,SF=d(()=>{"use strict";wk="data-wp-hash";typeof process>"u",poe("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");wf={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var ry,rr,uoe,foe,Sk,RF=d(()=>{"use strict";_e();ry=a(we(),1);oa();$x();SF();rr=a(S(),1),uoe=(0,rr.jsx)(tr,{gap:"sm",align:"start"}),foe=({isStack:e,...t})=>e?(0,rr.jsx)(tr,{direction:"column",gap:"xs",...t}):(0,rr.jsx)(ry.Fragment,{...t}),Sk=(0,ry.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...l},p){let c=!!n||!!o;return(0,rr.jsxs)(jt.Root,{name:s,className:K(wf.root,i),render:uoe,children:[(0,rr.jsx)("div",{className:wf["switch-wrapper"],children:(0,rr.jsx)(ny,{ref:p,className:wf.switch,...l})}),(0,rr.jsxs)(foe,{isStack:c,children:[(0,rr.jsx)(jt.Label,{variant:"plain",hideFromVision:r,className:wf.label,children:t}),n&&(0,rr.jsx)(jt.Description,{children:n}),o&&(0,rr.jsx)(jt.Details,{children:o})]})]})})});var CF=d(()=>{"use strict";RF()});var kF,Cl,Rk,EF=d(()=>{"use strict";kF=a(we(),1);oa();Cl=a(S(),1),Rk=(0,kF.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},l){return(0,Cl.jsxs)(jt.Root,{className:t,children:[(0,Cl.jsx)(jt.Label,{hideFromVision:i,children:n}),(0,Cl.jsx)(oy,{ref:l,...s}),o&&(0,Cl.jsx)(jt.Description,{children:o}),r&&(0,Cl.jsx)(jt.Details,{children:r})]})})});var TF=d(()=>{"use strict";EF()});var PF=d(()=>{"use strict"});var IF=d(()=>{"use strict"});var NF=d(()=>{"use strict";PF();IF()});var MF=d(()=>{"use strict";oa();iF();pF();uF();wF();CF();TF();NF()});var AF=d(()=>{"use strict"});var Vt=d(()=>{"use strict";RV();$_();yV();CV();MF();Ys();RC();xC();AF();F_();$x();ld();lf()});var ct=pt((eHe,OF)=>{"use strict";OF.exports=window.wp.components});var iy=pt((tHe,LF)=>{"use strict";LF.exports=window.wp.commands});var Tr=pt((nHe,DF)=>{"use strict";DF.exports=window.wp.notices});var Ck=pt((oHe,VF)=>{"use strict";VF.exports=window.wp.plugins});var HF,bd,sy=d(()=>{"use strict";HF=a(L(),1),bd=(0,HF.createContext)({})});function BF({title:e,...t}){let n=(0,FF.useMemo)(()=>({title:e}),[e]);return(0,kk.jsx)(An.Root,{...t,children:(0,kk.jsx)(bd.Provider,{value:n,children:t.children})})}var FF,kk,zF=d(()=>{"use strict";Us();FF=a(L(),1);sy();kk=a(S(),1)});var jF,WF,UF,$F=d(()=>{"use strict";jF=a(L(),1);Us();WF=a(S(),1),UF=(0,jF.forwardRef)(function(t,n){return(0,WF.jsx)(An.Trigger,{ref:n,...t})})});var ui,_f=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ui={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var ay,Sf,GF,qF=d(()=>{"use strict";ay=a(L(),1);_e();Us();_f();sy();Sf=a(S(),1),GF=(0,ay.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,ay.useContext)(bd);return(0,Sf.jsxs)(An.Portal,{children:[(0,Sf.jsx)(An.Backdrop,{className:ui.backdrop}),(0,Sf.jsx)(An.Popup,{ref:i,className:K(ui.popup,t,n&&ui[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var YF,XF,KF,ZF=d(()=>{"use strict";YF=a(L(),1);_e();_f();XF=a(S(),1),KF=(0,YF.forwardRef)(function({className:t,...n},o){return(0,XF.jsx)("div",{ref:o,className:K(ui.header,t),...n})})});var ly,QF,JF,eB=d(()=>{"use strict";ly=a(L(),1);Us();_f();sy();QF=a(S(),1),JF=(0,ly.forwardRef)(function(t,n){let{title:o}=(0,ly.useContext)(bd);return(0,QF.jsx)(An.Title,{ref:n,className:ui.heading,...t,children:o})})});var tB,nB,Ek,oB,rB=d(()=>{"use strict";tB=a(L(),1);Us();Ue();nB=a(ke(),1);Vt();Ek=a(S(),1),oB=(0,tB.forwardRef)(function(t,n){return(0,Ek.jsx)(An.Close,{ref:n,render:(0,Ek.jsx)(Ze,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:ES,label:(0,nB.__)("Close","wpds")})})})});var iB,Tk,sB,aB=d(()=>{"use strict";iB=a(L(),1);Us();Vt();Tk=a(S(),1),sB=(0,iB.forwardRef)(function({render:t,...n},o){return(0,Tk.jsx)(An.Close,{ref:o,render:(0,Tk.jsx)(Dn,{render:t}),...n})})});var lB,dB,cB,pB=d(()=>{"use strict";lB=a(L(),1);_e();_f();dB=a(S(),1),cB=(0,lB.forwardRef)(function({className:t,children:n,...o},r){return(0,dB.jsx)("div",{ref:r,className:K(ui.footer,t),...o,children:n})})});var es={};Pt(es,{Action:()=>sB,CloseIcon:()=>oB,Footer:()=>cB,Header:()=>KF,Heading:()=>JF,Popup:()=>GF,Root:()=>BF,Trigger:()=>UF});var uB=d(()=>{"use strict";zF();$F();qF();ZF();eB();rB();aB();pB()});var fB=d(()=>{"use strict"});var fi,xd=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}fi={"box-sizing":"kgxacW-box-sizing"}});var cy,Pk=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}cy={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var mB=d(()=>{"use strict"});var ts,Ik=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ts={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var gB,hB=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}gB={input:"d-Zr1W-input"}});var ns,Nk=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ns={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function xB(){return(0,dy.useContext)(bB)}function Mk({type:e,children:t}){return t==null?null:(0,yB.jsx)(bB.Provider,{value:e,children:t})}var dy,yB,bB,Ak=d(()=>{"use strict";dy=a(L(),1),yB=a(S(),1),bB=(0,dy.createContext)(null)});var vB,Rf,wB,_B=d(()=>{"use strict";_e();vB=a(L(),1);xd();Nk();Ak();Rf=a(S(),1),wB=(0,vB.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:l,...p},c){return(0,Rf.jsxs)("div",{ref:c,className:K(fi["box-sizing"],ns["input-layout"],ns[`is-size-${r}`],o&&ns["is-disabled"],i&&ns["is-borderless"],t),...p,children:[(0,Rf.jsx)(Mk,{type:"prefix",children:s}),n,(0,Rf.jsx)(Mk,{type:"suffix",children:l})]})})});var SB,RB,Ok,CB=d(()=>{"use strict";_e();SB=a(L(),1);Nk();Ak();RB=a(S(),1),Ok=(0,SB.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=xB(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,RB.jsx)("div",{ref:i,className:K(ns["input-layout-slot"],ns[`is-${l}`],n!=="default"&&ns[`is-padding-${n}`],o),...r})});Ok.displayName="InputLayout.Slot"});var py,uy=d(()=>{"use strict";_B();CB();py=Object.assign(wB,{Slot:Ok})});var kB,Lk,Dk,EB=d(()=>{"use strict";Vh();_e();kB=a(L(),1);Pk();hB();uy();Lk=a(S(),1),Dk=(0,kB.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},l){return(0,Lk.jsx)(py,{className:K(cy["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,Lk.jsx)(nu,{ref:l,className:gB.input,...s})})})});var Vk=d(()=>{"use strict";EB()});var TB,PB=d(()=>{"use strict";TB=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var ra,IB=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ra={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var NB=d(()=>{"use strict"});var fy,MB=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}fy={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var AB,hoe,Xn,OB=d(()=>{"use strict";AB=a(L(),1);ri();_e();MB();hoe=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,Xn=(0,AB.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...l},p){let c=K(fy.stack,fy[`is-direction-${t}`],fy[`is-${i}`]),f={"--wp-ui-stack-gap":hoe(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return Ln({render:s,ref:p,props:gt({style:f,className:c},l)})})});var Hk=d(()=>{"use strict";OB()});var LB,Fk,boe,DB,VB=d(()=>{"use strict";_e();Xo();LB=a(L(),1);xd();Hk();Fk=a(S(),1),boe=e=>(0,Fk.jsx)(Xn,{...e,direction:"column",gap:2}),DB=(0,LB.forwardRef)(function({className:t,render:n=boe,...o},r){return(0,Fk.jsx)(Bt.Root,{ref:r,className:K(fi["box-sizing"],t),render:n,...o})})});var Cf,Bk=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Cf={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var HB,BB,FB,zB=d(()=>{"use strict";_e();Xo();HB=a(L(),1);Bk();BB=a(S(),1),FB=(0,HB.forwardRef)(function({className:t,variant:n,...o},r){return(0,BB.jsx)(Bt.Label,{ref:r,className:K(Cf.label,n&&Cf[`is-${n}`],t),...o})})});var jB,WB,UB,$B=d(()=>{"use strict";_e();Xo();jB=a(L(),1);Bk();WB=a(S(),1),UB=(0,jB.forwardRef)(function({className:t,...n},o){return(0,WB.jsx)(Bt.Description,{ref:o,className:K(Cf.description,t),...n})})});var GB=d(()=>{"use strict"});var qB=d(()=>{"use strict"});var YB=d(()=>{"use strict"});var KB,XB,FFe,ZB=d(()=>{"use strict";l_();KB=a(L(),1),XB=a(S(),1),FFe=(0,KB.forwardRef)(function(t,n){return(0,XB.jsx)(a_,{ref:n,...t})})});var JB,kf,QB,ez=d(()=>{"use strict";On();_e();JB=a(L(),1);Ue();Vt();Ik();xd();kf=a(S(),1),QB=(0,JB.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,kf.jsxs)(Xe.Item,{className:K(fi["box-sizing"],ts.item,ts["is-default"],ts[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,kf.jsx)(rt,{icon:yu,className:K(ts["item-indicator-icon"]),size:o==="small"?20:24}),(0,kf.jsx)(Xe.ItemText,{children:r})]})})});var tz,nz=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}tz={positioner:"wLaC4W-positioner"}});var oz,rz,kl,iz,sz=d(()=>{"use strict";On();_e();oz=a(L(),1),rz=a(tc(),1);Ik();xd();nz();PB();kl=a(S(),1),iz=(0,oz.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,kl.jsx)(Xe.Portal,{children:(0,kl.jsx)(Xe.Positioner,{...TB,alignItemWithTrigger:!1,style:o,className:K(fi["box-sizing"],tz.positioner,t),children:(0,kl.jsx)(rz.ThemeProvider,{children:(0,kl.jsx)(Xe.Popup,{ref:i,className:ts.popup,...r,children:(0,kl.jsx)(Xe.List,{className:ts.list,children:(0,kl.jsx)("div",{className:ts["list-scrollable-container"],children:n})})})})})})})});function az(e){return(0,lz.jsx)(Xe.Root,{...e})}var lz,cz=d(()=>{"use strict";On();lz=a(S(),1)});var dz,yd,pz,uz=d(()=>{"use strict";On();_e();dz=a(L(),1);Ue();Vt();Pk();IB();uy();yd=a(S(),1),pz=(0,dz.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,yd.jsx)(py,{className:K(cy["outset-ring--focus-within-except-active"],ra["trigger-wrapper"],o==="minimal"&&ra["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,yd.jsxs)(Xe.Trigger,{...i,className:K(ra.trigger,o==="minimal"&&ra["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,yd.jsx)(Xe.Value,{className:l=>K(ra["trigger-value"],l.value===""&&ra["is-placeholder"]),children:r}),(0,yd.jsx)(rt,{className:ra["trigger-caret"],icon:Eo,size:18})]})})})});var ia={};Pt(ia,{Item:()=>QB,Popup:()=>iz,Root:()=>az,Trigger:()=>pz});var fz=d(()=>{"use strict";ez();sz();cz();uz()});var zk,mz=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}zk={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var my,jk,voe,wBe,gz=d(()=>{"use strict";_e();my=a(L(),1);ri();mz();Vk();jk=a(S(),1),voe=(e,t)=>function(o){return typeof e=="function"?e(gt(o,t)):(0,my.cloneElement)(e,gt(o,t))},wBe=(0,my.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:l,value:p,...c},f){return(0,jk.jsx)(Dk,{className:K(zk.wrapper,t),style:l,render:voe(i||(u=>(0,jk.jsx)("textarea",{...u})),{className:zk.textarea,ref:f,rows:s,...c}),value:p,defaultValue:n,onValueChange:r,disabled:o})})});var gy=d(()=>{"use strict";mB();NB();GB();qB();Vk();uy();YB();ZB();fz();gz()});var hz=d(()=>{"use strict"});function bz({className:e,label:t,description:n,children:o}){return(0,Ef.jsxs)(DB,{className:e,children:[(0,Ef.jsx)(FB,{children:t}),o,n&&(0,Ef.jsx)(UB,{children:n})]})}var Ef,xz=d(()=>{"use strict";VB();zB();$B();Ef=a(S(),1)});var yz=d(()=>{"use strict"});var vz=d(()=>{"use strict"});var hy,Uk,wz,Wk=d(()=>{"use strict";hy=a(L(),1),Uk=(0,hy.createContext)(void 0),wz=()=>(0,hy.useContext)(Uk)});var _z,Sz,Tf,$k=d(()=>{"use strict";_z=a(L(),1);gy();Wk();Sz=a(S(),1),Tf=(0,_z.forwardRef)(function({size:t,...n},o){let r=wz(),i=t??r;return(0,Sz.jsx)(ia.Item,{size:i,ref:o,...n})})});var Rz,sa,Cz,kz=d(()=>{"use strict";Rz=a(L(),1);gy();xz();Wk();$k();sa=a(S(),1),Cz=(0,Rz.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:l,...p},c){return(0,sa.jsx)(bz,{className:t,label:r,description:i,children:(0,sa.jsxs)(ia.Root,{items:o,inputRef:c,...p,children:[(0,sa.jsx)(ia.Trigger,{size:s,children:l}),(0,sa.jsx)(ia.Popup,{children:(0,sa.jsx)(Uk.Provider,{value:s,children:n||o?.map(f=>(0,sa.jsx)(Tf,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var YBe,Ez=d(()=>{"use strict";kz();$k();Tf.displayName="SelectControl.Item";YBe=Object.assign(Cz,{Item:Tf})});var Tz=d(()=>{"use strict"});var Pz=d(()=>{"use strict";gy();hz();yz();vz();Ez();Tz()});var Iz=d(()=>{"use strict"});var Gk,Nz=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Gk={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var Mz,Az,Pf,Oz,Lz=d(()=>{"use strict";Mz=a(L(),1);_e();Cr();Az=a(tc(),1);xd();Nz();Pf=a(S(),1),Oz=(0,Mz.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...l},p){return(0,Pf.jsx)(zt.Portal,{children:(0,Pf.jsx)(zt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:K(fi["box-sizing"],i,Gk.positioner),children:(0,Pf.jsx)(Az.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Pf.jsx)(zt.Popup,{ref:p,className:Gk.popup,...l,children:r})})})})})});var Dz,Hz,Vz,Fz=d(()=>{"use strict";Dz=a(L(),1);Cr();Hz=a(S(),1),Vz=(0,Dz.forwardRef)(function({children:t,...n},o){return(0,Hz.jsx)(zt.Trigger,{ref:o,...n,children:t})})});function Bz(e){return(0,zz.jsx)(zt.Root,{...e})}var zz,jz=d(()=>{"use strict";Cr();zz=a(S(),1)});function Uz({children:e,...t}){return(0,Wz.jsx)(zt.Provider,{...t,children:e})}var Wz,$z=d(()=>{"use strict";Cr();Wz=a(S(),1)});var El={};Pt(El,{Popup:()=>Oz,Provider:()=>Uz,Root:()=>Bz,Trigger:()=>Vz});var Gz=d(()=>{"use strict";Lz();Fz();jz();$z()});var aa=d(()=>{"use strict";uB();fB();Pz();Hk();Iz();Gz()});function _oe(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function Soe(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Roe(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function Coe(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function koe(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function Eoe(e=qz,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...qz,...t.context}}return e}function Toe(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function Poe(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Ioe(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var Yz,qz,Kz,Xz=d(()=>{"use strict";Yz=a(Pe(),1);qz={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};Kz=(0,Yz.combineReducers)({routes:_oe,menuItems:Soe,metaMenuItems:Roe,dashboardWidgetTypes:Coe,dashboardDefaultLayout:koe,dashboardContext:Eoe,nudges:Toe,dashboardNotices:Poe,modals:Ioe})});var qk={};Pt(qk,{registerDashboardNotice:()=>zoe,registerMenuItem:()=>Aoe,registerModal:()=>$oe,registerRoute:()=>Noe,registerSiteHubHelpMenuItem:()=>Ooe,setDashboardContext:()=>Foe,setDashboardDefaultLayout:()=>Woe,setDashboardWidgetTypes:()=>Hoe,setNudges:()=>Boe,unregisterDashboardNotice:()=>joe,unregisterMenuItem:()=>Doe,unregisterModal:()=>Goe,unregisterRoute:()=>Moe,unregisterSiteHubHelpMenuItem:()=>Loe,updateDashboardNotice:()=>Uoe,updateMenuItem:()=>Voe});function Noe(e){return{type:"REGISTER_ROUTE",route:e}}function Moe(e){return{type:"UNREGISTER_ROUTE",path:e}}function Aoe(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function Ooe(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function Loe(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function Doe(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function Voe(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function Hoe(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function Foe(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function Boe(e){return{type:"SET_NUDGES",nudges:e}}function zoe(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function joe(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function Uoe(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function Woe(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function $oe(e){return{type:"REGISTER_MODAL",modal:e}}function Goe(e){return{type:"UNREGISTER_MODAL",id:e}}var Zz=d(()=>{"use strict"});function Jz(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var Qz=d(()=>{"use strict"});var Yk={};Pt(Yk,{getCurrentNudge:()=>Qoe,getDashboardContext:()=>Xoe,getDashboardDefaultLayout:()=>Zoe,getDashboardNotices:()=>rre,getDashboardWidgetTypes:()=>Koe,getMenuItems:()=>Yoe,getMetaMenuItems:()=>nre,getModals:()=>ire,getNudgeByType:()=>ere,getNudges:()=>Joe,getRoutes:()=>qoe,getSettingsRoute:()=>ore});function qoe(e){return e.routes}function Yoe(e){return e.menuItems}function Koe(e){return e.dashboardWidgetTypes}function Xoe(e){return e.dashboardContext}function Zoe(e){return e.dashboardDefaultLayout}function Joe(e){return e.nudges}function Qoe(e){return e.nudges[0]??null}function ere(e,t){return e.nudges?.find(o=>o.type===t)??null}function ore(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function rre(e){return e.dashboardNotices}function ire(e){return e.modals}var ej,tre,nre,tj=d(()=>{"use strict";ej=a(Pe(),1);Qz();tre=[],nre=(0,ej.createSelector)((e,t)=>Jz(e.metaMenuItems).find(({id:r})=>r===t)?.children??tre,e=>[e.metaMenuItems])});var by,sre,are,Me,uo=d(()=>{"use strict";by=a(Pe(),1);Xz();Zz();tj();sre="spacepress-admin",are={reducer:Kz,actions:qk,selectors:Yk},Me=(0,by.createReduxStore)(sre,are);(0,by.register)(Me)});var Cy=pt((_je,Rj)=>{"use strict";Rj.exports=window.wp.htmlEntities});var kj=pt((Sje,Cj)=>{"use strict";Cj.exports=window.wp.keycodes});function t5(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(Ej);for(let o of Object.values(Ej)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function n5(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function Tj(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function rs(e,t,n=4.5){let o=Tj(n5(e,t)),r=Tj(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function Pj(e){let t=t5();if(!t){e();return}let n=!1;for(let u of["primary","destructive"]){let m=t[u+"-fg"],g=t[u];((g[3]??1)<1||!rs(m,g)||!rs(m,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(n=!0))}let o=n?t5():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=u=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let h=n5(u[m],g);return!rs(u.fg,h)||!rs(u["muted-fg"],h)})),s=i(o),l=u=>r.every(m=>rs(u["muted-fg"],m)),p=r.every(u=>(u[3]??1)===1&&rs(o.fg,u)&&rs(o.ring,u,3));if(p&&(s.length||!l(o))){e("muted-foreground",...s);let u=t5();p=!!u&&l(u)&&!i(u).length}let c=u=>r.every(m=>{let g=o[u+"-text"];return rs(g,m)&&rs(g,n5(o[u+"-soft"],m))}),f=!c("destructive");f&&e("destructive-text","destructive-soft"),(!p||!c("warning")||f&&!c("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var Ej,Ij=d(()=>{"use strict";Ej={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as _re,setHostThemeColorSettings as Sre}from"@spacepress-admin/admin-toolkit";function Pr(){return da}function Sd(e){return`${e.pathname}${e.search}${e.hash}`}function Mj(e){return e==="light"||e==="dark"?e:void 0}function Cre(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function Aj(e,t){r5=e,Sre(e?_re[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;o5.delete(i)&&n.style.removeProperty(i)};for(let r of Nj){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;Cre(s)?(n.style.setProperty(i,s),o5.add(i)):o(r)}o5.size&&Pj((...r)=>{for(let i of r.length?r:Nj)o(i)})}function i5(){let e=new URLSearchParams;return da&&(e.set("embed","1"),r5&&e.set("theme",r5)),e}function Lj(e){if(!da)return e;let t=new URL(e,window.location.origin);for(let[n,o]of i5())t.searchParams.set(n,o);return Sd(t)}function s5(e){let t=new URL(e,window.location.origin);for(let n of Rre)t.searchParams.delete(n);return Sd(t)}function a5(e){window.parent!==window&&window.parent.postMessage(e,"*")}function Dj(e){da&&(a5({type:Oj?"spacepress:route":"spacepress:ready",route:e}),Oj=!0)}function Vj(e){da&&a5({type:"spacepress:title",title:e})}function Hj(e){da&&a5({type:"spacepress:dirty",dirty:e})}function Fj(e){da=e.embed===!0,da&&(document.documentElement.classList.add("is-embedded"),Aj(Mj(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=Mj(o);i&&Aj(i,r)}))}var Rre,Nj,da,r5,o5,Oj,is=d(()=>{"use strict";Ij();Rre=["embed","theme"],Nj=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],da=!1,o5=new Set;Oj=!1});function zj(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function kre(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function jj(e){let t=zj();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=kre(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}Bj=t}function Mf(){return Bj??zj()}var Bj,Af=d(()=>{"use strict"});function c5(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function $j(e){try{return decodeURIComponent(e)}catch{return e}}function Pre(e,t){let n=c5($j(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function Ire(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Mf();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function Gj(e){return Ire().some(t=>Pre(e,t))}function d5(e){return e&&typeof e=="object"?e:{}}function Of(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>Ere||!t.startsWith("/")||t.startsWith("//")||Uj.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(Tre.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return Wj.test(n)||Wj.test(o)||Uj.test(o)||Gj(c5(o))?null:t}function Nre(e){let t=new URLSearchParams(e),n=Of(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return Of(r.searchParams.get("return"))}catch{return null}return null}function Mre(){return Of(d5(window.history.state)[l5])}function ky(e,t=Rd){return t?{...d5(e),[l5]:t}:e}function Are(e=Rd){if(e)try{let t=window.history.state;if(d5(t)[l5]===e)return;window.history.replaceState(ky(t,e),"")}catch{}}function qj(e={}){if(Pr()){Rd=null;return}let t=Of(e.return_path)??Nre(window.location.search);if(t){Rd=t,Are(t);return}Rd=Mre()}function Pl(){return Rd}function p5(e,t){let n=e??"/",o=Of(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=c5($j(i.pathname));return Gj(s)?n:i.href}catch{return n}}function u5(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Sd(t)):e}var l5,Ere,Uj,Tre,Wj,Rd,Lf=d(()=>{"use strict";is();Af();l5="spAdminReturnPath",Ere=1024,Uj=/[\\\x00-\x20\x7f]/,Tre=/%(?![0-9a-fA-F]{2})/,Wj=/(?:^|\/)\.\.(?:\/|$)/,Rd=null});function oie(e){return v5.add(e),()=>v5.delete(e)}function Ed(){return(0,fU.useSyncExternalStore)(oie,()=>ma)}function Ml(e){ma&&window.parent.postMessage({type:"spacepress:navigate",action:e},ma.origin)}function w5(e){ma&&window.parent.postMessage({type:"spacepress:editor",active:e},ma.origin)}function mU(e){if(!Pr()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){ma={origin:n.origin,compact:o.compact};for(let r of v5)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&ma?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),ma=void 0}}var fU,ma,v5,Ay=d(()=>{"use strict";fU=a(L(),1);is();v5=new Set});var Id=pt((DUe,vU)=>{"use strict";vU.exports=window.wp.hooks});function hie(e){return I5.add(e),()=>I5.delete(e)}function _U(){return(0,wU.useSyncExternalStore)(hie,()=>P5)}function N5(e){P5={...P5,...e};for(let t of I5)t()}function SU(...e){for(let t of e)Nd.add(t)}function CU(e,t){return!Nd.has(e)||!Nd.has(t)?!1:(Vy?.(),!0)}function kU(e){return Vy=e,()=>{Vy===e&&(Vy=void 0)}}function EU(e){return Hy=e,()=>{Hy===e&&(Hy=void 0)}}function TU(){Nd.clear(),as.clear(),Vf.clear(),N5({canvas:!1})}function IU(e,t){Vf.get(e)?.edits!==t&&Vf.delete(e)}function NU(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=c=>Array.from(c.querySelectorAll('link[rel="stylesheet"], style')),l=s(i);s(r).forEach(({sheet:c},f)=>{c?.disabled&&l[f].remove()});for(let c of i.querySelectorAll(bie))c.remove();for(let c of xie)for(let f of i.querySelectorAll("."+c))f.classList.remove(c);for(let c of i.querySelectorAll("[data-block]")){let f=o(c.getAttribute("data-block")??""),u=f&&c.querySelector(".wp-block-button__link");if(!u)continue;let m=r.createElement("a");for(let{name:g,value:h}of Array.from(u.attributes))m.setAttribute(g,h);m.setAttribute("href",f),m.append(...Array.from(u.childNodes)),u.replaceWith(m)}for(let c of i.querySelectorAll("a[data-sp-href]"))c.setAttribute("href",c.getAttribute("data-sp-href")??"");for(let c of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let f of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])c.removeAttribute(f);for(let c of i.querySelectorAll("*"))for(let{name:f}of Array.from(c.attributes))(f==="contenteditable"||f==="inert"||f==="data-studio-chosen"||f==="draggable"||f==="tabindex"||f==="role"&&c.getAttribute(f)==="textbox"||f.startsWith("data-sp-edit")||f.startsWith("on"))&&c.removeAttribute(f);i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let p=r.createElement("style");p.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(p),Vf.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var wU,hi,P5,I5,Nd,Vy,Fy,RU,Hy,M5,as,Vf,PU,bie,xie,ga=d(()=>{"use strict";wU=a(L(),1),hi=(e,t)=>`${e}/${t}`,P5={canvas:!1},I5=new Set;Nd=new Set;Fy=()=>Nd.size>1,RU=e=>Nd.has(e);M5=()=>Hy;as=new Map;Vf=new Map,PU=e=>Vf.get(e)?.html;bie="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder]",xie=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing"]});var xi=pt(($Ue,OU)=>{"use strict";OU.exports=window.wp.editor});var DU=pt((GUe,LU)=>{"use strict";LU.exports=window.wp.mediaUtils});var VU=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as Cie,viewToQuery as kie}from"@spacepress-admin/admin-toolkit";function Eie(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function Nie({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,By.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[p,c]=(0,Io.useState)(e),f=(0,zy.useRegistry)(),{record:u,hasResolved:m}=(0,Dl.useEntityRecord)("root","postType",t),g=(0,zy.useSelect)(M=>M(Dl.store).canUser("create",{kind:"postType",name:t}),[t]),[h,v]=(0,Io.useState)();(0,Io.useEffect)(()=>{if(m&&!h){let M=u?.default_view??HU;v({...M,type:"pickerGrid",layout:{}})}},[u?.default_view,m,h]);let b=(0,Io.useMemo)(()=>h?kie(h,t):{},[t,h]),y=(0,Io.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:x,fields:R}=s({postType:t}),{records:w,totalItems:_,totalPages:k,hasResolved:E}=Pie("postType",t,y,{enabled:m&&!!h}),N=(0,Io.useMemo)(()=>[{id:"select",label:(0,By.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(p.length===0)return;let M={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:p,per_page:p.length,page:1},P=await f.resolveSelect(Dl.store).getEntityRecords("postType",t,M),T=r?P:P?.[0];T&&o(T)},supportsBulk:!!r}],[r,o,f,p,t,n]),I=(0,Io.useCallback)(M=>{m&&v(M)},[v,m]);return(0,ha.jsxs)(ha.Fragment,{children:[g&&u&&"import_handler"in u&&(0,ha.jsx)(FU.DropZone,{onFilesDrop:M=>{let C=M,P=n?.media_type;if(P){let T=Array.isArray(P)?P:P.split(",");C=M.filter(O=>T.some(A=>O.type===A||O.type.startsWith(A.replace("*",""))))}C.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(T=>{Eie(T)&&T.default(f,C)}).catch(T=>{console.error("Error loading import handler:",T)})},label:(0,By.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,ha.jsx)(l,{data:w??[],fields:R,view:h??HU,actions:N,defaultLayouts:{pickerGrid:{}},onChangeView:I,isLoading:!m||!E||x,paginationInfo:{totalItems:_??0,totalPages:k??0},selection:p,onChangeSelection:c,getItemId:Iie,itemListLabel:i})]})}var Io,Dl,By,FU,zy,ha,Tie,Pie,Iie,HU,Mie,BU,zU=d(()=>{"use strict";Io=a(L(),1),Dl=a(Rt(),1),By=a(ke(),1),FU=a(ct(),1),zy=a(Pe(),1);VU();ha=a(S(),1);Tie=Cie(Dl.privateApis),Pie=Tie.useEntityRecordsWithPermissions,Iie=e=>e.id.toString(),HU={type:"pickerGrid",page:1,search:""};Mie=(0,Io.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,ha.jsx)(Nie,{...o,usePostFields:e,DataViewsPicker:t})}}}),BU=Mie});var jU=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function L5({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,jy.useState)(!1),l=(0,qU.useRegistry)(),p=(0,jy.useMemo)(()=>r?Array.isArray(r)?r.map(c=>c.toString()):[r.toString()]:[],[r]);return(0,yi.jsxs)(yi.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,yi.jsx)(Md.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Hf.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,yi.jsx)(Md.FormFileUpload,{accept:n?n.map(c=>`${c}/*`).join(","):"*",onChange:c=>{let f=c.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(l,u)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,Hf.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(YU.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:c})=>(0,yi.jsx)(Md.Button,{icon:GR,onClick:c,children:(0,Hf.__)("Upload","spacepress-admin")})}),children:(0,yi.jsx)(WU.Suspense,{fallback:null,children:(0,yi.jsx)(BU,{currentSelection:p,onSelect:c=>{t(Array.isArray(c)?c.map(UU):UU(c)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,Hf.__)("Media list","spacepress-admin")})})})]})}var WU,$U,Md,jy,GU,Hf,qU,YU,yi,Aie,UU,Uy=d(()=>{"use strict";WU=a(L(),1),$U=a(Id(),1),Md=a(ct(),1),jy=a(we(),1),GU=a(DU(),1),Hf=a(ke(),1);Ue();qU=a(Pe(),1),YU=a(Tr(),1);zU();jU();yi=a(S(),1),Aie=e=>({...(0,GU.transformAttachment)(e),type:e.media_type}),UU=e=>Aie(e);(0,$U.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>L5,10)});import{useEntityValidity as Oie}from"@spacepress-admin/admin-toolkit";import{useParams as KU}from"@wordpress/route";function Lie(){let e=KU({from:"/collections/$collection/$slug",shouldThrow:!1}),t=KU({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Ad.useSelect)(i=>{let s=i(Ff.store),l=s.getCurrentPostId(),p=s.getCurrentPostType();return{postId:l,postType:p,creating:!!l&&p===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,Vl.jsx)(vi.Suspense,{fallback:null,children:(0,Vl.jsx)(Vie,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function Die({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:p,allowed:c,bootstrap:f,collectionSpec:u,defaults:m,fromNative:g,toNative:h,useLoad:v,object:b,map:y}=r,[x]=(0,vi.useState)(()=>new i),{setIsEntityValid:R}=Oie(),{lockPostSaving:w,unlockPostSaving:_,lockPostAutosaving:k,unlockPostAutosaving:E}=(0,Ad.useDispatch)(Ff.store),N=v(()=>u(e),[e]),{base:I,edited:M,pending:C}=(0,Ad.useSelect)(B=>{let H=B(D5.store);return{base:H.getEntityRecord("postType",t,n),edited:H.getEditedEntityRecord("postType",t,n),pending:H.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:P}=(0,Ad.useDispatch)(D5.store),{record:T,values:O,omit:A}=(0,vi.useMemo)(()=>{let B=I&&M&&{...M,meta:{...y(b(I).meta??{}),...y(b(M).meta??{})}},H=N.kind==="ready"&&B?g(N.value,B):void 0;if(!o&&N.kind==="ready"&&H){let{role:U}=f(),W=m(N.value.columns,z=>c(z.create,U)),$=g(N.value,C??{});for(let[z,Y]of Object.entries(W))H[z]==null&&!(z in $)&&(H[z]=Y)}let F=N.kind==="ready"?[N.value.primaryKey,N.value.title??"",N.value.content??"",N.value.slug??"","status","publishedAt"]:[];return{record:B,values:H,omit:F}},[N,I,M,C,o,c,f,m,g,y,b]),V=l(N.kind==="ready"&&O?{fields:N.value.columns,values:O,objects:x,omit:A,editing:o}:void 0),j=V.valid;return(0,vi.useEffect)(()=>{let B=`spacepress-fields:${e}/${n}`;return R(j),j||(w(B),k(B)),()=>{_(B),E(B),R(!0)}},[j,e,n,R,w,_,k,E]),T?(0,Vl.jsx)(Ff.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:N.kind!=="ready"?(0,Vl.jsx)(p,{state:N}):(0,Vl.jsx)(s,{fields:N.value.columns,editing:o,values:O??{},objects:x,jsonDrafts:V,omit:A,onChange:(B,H)=>{let F=h(N.value,{[B]:H});P("postType",t,n,{...F,...F.meta?{meta:{...y(b(C??{}).meta??{}),...b(F.meta??{})}}:{}})}})}):null}var vi,XU,Ff,Ad,D5,Vl,Vie,ZU=d(()=>{"use strict";vi=a(L(),1),XU=a(Ck(),1),Ff=a(xi(),1),Ad=a(Pe(),1),D5=a(Rt(),1),Vl=a(S(),1);Vie=(0,vi.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,Vl.jsx)(Die,{...n,collection:o,schemaMod:e})}}});(0,XU.registerPlugin)("spacepress-admin-content-fields",{render:Lie})});import{unlock as Hie}from"@spacepress-admin/admin-toolkit";var JU,QU=d(()=>{"use strict";JU=a(Id(),1);(0,JU.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=Hie(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});var ls=d(()=>{"use strict"});var Bie,pWe,ba=d(()=>{"use strict";ls();Bie=new Map([["published","publish"],["scheduled","future"]]),pWe=new Map([...Bie].map(([e,t])=>[t,e]))});var nW,zie,xa=d(()=>{"use strict";nW=a(S(),1),zie=a(L(),1)});var oW,Od,hWe,Hl=d(()=>{"use strict";oW=a(S(),1),Od=a(L(),1);ba();xa();hWe=(0,Od.createContext)(null)});function ln(e,t="default",n){return{...jie[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var jie,Nr=d(()=>{"use strict";jie={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var rW,iW,vWe,F5=d(()=>{"use strict";rW=a(S(),1),iW=a(L(),1);Nr();vWe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var z5,cs,IWe,j5=d(()=>{"use strict";z5=a(S(),1),cs=a(L(),1);Nr();ba();ls();Hl();F5();xa();IWe=(0,cs.createContext)(null)});function U5(e,t){return t?t.kind==="text"?ds(e).trim()?[ds(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>U5(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>U5(e[n],o)):[]:[]}function aW(e,t,n,o){let r=e.map(s=>({title:s.some(l=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[l]?.label??"")),text:s.flatMap(l=>U5(n[l],t[l])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function qie({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,l=Array.isArray(n)?n:[],p=t.item??{kind:"text"},c=u=>{let m=l.slice();u(m),r(e,m)},f=(u,m)=>c(g=>g.splice(m,0,...g.splice(u,1)));return(0,ye.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,ye.jsx)("legend",{children:t.label}),l.map((u,m)=>{let g=`${e}.${m}`,h=`${t.label??"Item"} ${m+1}`,v=s===g||s?.startsWith(g+".");return(0,ye.jsxs)("div",{className:"sp-ui-content-item","data-active":v||void 0,children:[(0,ye.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,ye.jsx)("span",{children:m+1}),(0,ye.jsx)(Ze,{...ln("ghost","compact"),icon:er,label:`Move ${h} up`,disabled:m===0,onClick:()=>f(m,m-1)}),(0,ye.jsx)(Ze,{...ln("ghost","compact"),icon:ii,label:`Move ${h} down`,disabled:m===l.length-1,onClick:()=>f(m,m+1)}),(0,ye.jsx)(Ze,{...ln("ghost","compact"),icon:qi,label:`Duplicate ${h}`,onClick:()=>c(b=>b.splice(m+1,0,structuredClone(u)))}),(0,ye.jsx)(Ze,{...ln("ghost","compact"),icon:gl,label:`Remove ${h}`,disabled:l.length<=(t.minItems??0),onClick:()=>c(b=>b.splice(m,1))})]}),(0,ye.jsx)(W5,{...o,path:g,field:{...p,label:p.label||h},value:u,hideLabel:p.kind!=="object",required:!0})]},m)}),(0,ye.jsxs)(Dn,{...ln("secondary","compact"),onClick:()=>c(u=>u.push(i(p))),children:[(0,ye.jsx)(Dn.Icon,{icon:ul})," Add"]})]})}function W5({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:l,activePath:p}=i,c=t.label||e,f={label:c,hideLabelFromVision:r,className:"sp-ui-field","data-active":p===e||void 0};switch(t.kind){case"list":return(0,ye.jsx)(qie,{...i,path:e,field:t,value:n});case"object":return(0,ye.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":c,children:Object.entries(t.fields??{}).map(([u,m])=>(0,ye.jsx)(W5,{...i,path:`${e}.${u}`,field:{...m,label:m.label||u},value:n?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,ye.jsx)(Sk,{label:c,checked:!!n,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(h=>({label:h,value:h})),m=o?u:[{label:"Not set",value:null},...u],g=ds(n)||(o?t.options?.[0]:null)||null;return(0,ye.jsx)(vF,{...f,items:m,value:m.find(h=>h.value===g)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,ye.jsxs)("div",{className:"sp-ui-content-media",children:[l({value:ds(n),label:c,onSelect:u=>s(e,u)}),(0,ye.jsx)(xf,{...f,label:`${c} address`,value:ds(n),onValueChange:u=>s(e,u)})]});case"number":return(0,ye.jsx)(xf,{...f,type:"number",value:ds(n),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,ye.jsx)(xf,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:ds(n),onValueChange:u=>s(e,u)});default:return(0,ye.jsx)(Rk,{...f,rows:1,value:ds(n),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function Yie({keys:e,label:t,values:n,onChange:o,activePath:r}){let i=(0,Zn.useId)();return(0,ye.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,ye.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,ye.jsx)(kr,{role:"group","aria-labelledby":i,children:(0,ye.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,l)=>(0,ye.jsx)("textarea",{rows:1,value:ds(n[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${l+1} of ${e.length}`,onChange:p=>o(s,p.target.value),onKeyDown:p=>{p.key==="Enter"&&!p.nativeEvent.isComposing&&p.preventDefault()}},s))})})]})}function Kie({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(l=>t[l]?.kind==="text"&&!/ alt$/i.test(t[l]?.label??"")),s=i.length>1;return(0,ye.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,ye.jsx)(Yie,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(l=>t[l]&&!(s&&i.includes(l))).map(l=>(0,ye.jsx)(W5,{...r,path:l,field:t[l],value:n[l],required:o?.includes(l)},l))]})}function Xie(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,l=n.at(-1);l&&l.shared?.name===s?.name?r?l.lines.at(-1).push(i):l.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function Zie({shared:e,actions:t,children:n}){let o=(0,Zn.useId)(),{where:r,pages:i}=e.all??e;return(0,ye.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,ye.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,ye.jsx)(rt,{icon:Nx,size:20}),(0,ye.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,ye.jsxs)("details",{children:[(0,ye.jsx)("summary",{children:r}),(0,ye.jsx)("ul",{children:i.map(s=>(0,ye.jsx)("li",{children:s},s))})]}):(0,ye.jsx)("p",{children:r})]}),n]})}function Gy({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onReveal:l,createItem:p,renderMedia:c,renderShared:f}){let u=(0,Zn.useMemo)(()=>{let I=(t??[]).map(P=>P.map(T=>T.filter(O=>e[O])).filter(T=>T.length)).filter(P=>P.length),M=new Set(I.flat(2)),C=Object.keys(e).filter(P=>!M.has(P)).map(P=>[P]);return C.length?[...I,C]:I},[e,t]),[m,g]=(0,Zn.useState)(null),[h,v]=(0,Zn.useState)(""),b=(0,Zn.useRef)(null),y=(0,Zn.useRef)(null),x=u.length<2,R=x?0:m;(0,Zn.useEffect)(()=>{i?.path===null&&g(null);let I=i?.path;if(!I)return;let M=u.findIndex(C=>C.flat().includes(Gie(I)));M>=0&&g(M)},[i,u]),(0,Zn.useEffect)(()=>{i&&b.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,R]),(0,Zn.useEffect)(()=>{y.current&&(b.current?.querySelector(y.current)?.focus(),y.current=null)},[R]);let w=r?.map(I=>(0,ye.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",I," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},I));if(!u.length)return w?.length?(0,ye.jsx)("div",{className:"sp-ui-content",children:w}):null;let _={onChange:s,createItem:p,renderMedia:c,activePath:i?.path??void 0},k=(0,ye.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function E(I){g(I),l?.(u[I].flat())}if(R===null||!u[R]){let I=h.trim().toLowerCase(),M=u.map((C,P)=>({index:P,shared:C.flat().every(T=>e[T]?.shared)&&C.flat().some(T=>!e[T].shared.alone),...aW(C,e,o,P)})).filter(C=>C.search.includes(I));return(0,ye.jsxs)("div",{ref:b,className:"sp-ui-content",children:[w,k,u.length>8&&(0,ye.jsx)(ty,{"aria-label":"Search page content",placeholder:"Search",value:h,onValueChange:v}),(0,ye.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:M.map(C=>(0,ye.jsx)("li",{children:(0,ye.jsxs)("button",{type:"button","data-section":C.index,onClick:()=>{y.current="h2",E(C.index)},children:[(0,ye.jsx)("span",{children:C.title}),C.shared&&(0,ye.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,ye.jsx)(rt,{icon:Nx,size:20})}),C.summary&&(0,ye.jsx)("small",{children:C.summary})]})},C.index))}),!M.length&&(0,ye.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let N=u[R];return(0,ye.jsxs)("div",{ref:b,className:"sp-ui-content",children:[w,k,!x&&(0,ye.jsxs)("div",{className:"sp-ui-content-head",children:[(0,ye.jsx)(Ze,{...ln("ghost","compact"),icon:cl,label:"All sections",onClick:()=>{y.current=`[data-section="${R}"]`,g(null)}}),(0,ye.jsx)("h2",{tabIndex:-1,children:aW(N,e,o,R).title}),(0,ye.jsx)(Ze,{...ln("ghost","compact"),icon:er,label:"Previous section",disabled:R===0,onClick:()=>E(R-1)}),(0,ye.jsx)(Ze,{...ln("ghost","compact"),icon:ii,label:"Next section",disabled:R===u.length-1,onClick:()=>E(R+1)})]}),(0,ye.jsx)("div",{className:"sp-ui-content-fields",children:Xie(N,e).map(I=>{let M=I.lines.map(C=>(0,ye.jsx)(Kie,{..._,keys:C,fields:e,values:o,required:n},C[0]));return I.shared?(0,ye.jsx)(Zie,{shared:I.shared,actions:f?.(I.shared),children:M},I.lines[0][0]):M})},R)]})}var ye,Zn,Gie,ds,lW=d(()=>{"use strict";ye=a(S(),1);Vt();Ue();Zn=a(L(),1);Nr();Gie=e=>e.split(".")[0],ds=e=>typeof e=="string"||typeof e=="number"?String(e):""});var $5,jf,qy=d(()=>{"use strict";$5=a(S(),1),jf=a(L(),1);Nr();ba();ls();F5();j5();Hl();xa()});var G5=d(()=>{"use strict";ls()});var q5,Uf,a$e,pW=d(()=>{"use strict";q5=a(S(),1),Uf=a(L(),1);Nr();G5();ba();ls();Hl();xa();a$e=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var Y5,ase,K5=d(()=>{"use strict";Y5=a(S(),1),ase=a(L(),1);ba();ls();qy();Nr();G5();Hl();xa()});var X5,Yy,uW=d(()=>{"use strict";X5=a(S(),1),Yy=a(L(),1);Nr();ba();ls();qy();K5();Hl();xa()});var fW,mW=d(()=>{"use strict";fW=a(S(),1);Nr();xa()});var gW,hW=d(()=>{"use strict";gW=a(S(),1);Nr()});var Z5=d(()=>{"use strict";ls();ba();Hl();Nr();j5();lW();qy();pW();uW();K5();mW();hW()});var No=pt((X$e,bW)=>{"use strict";bW.exports=window.wp.blockEditor});import{unlock as lse}from"@spacepress-admin/admin-toolkit";function _W({postId:e,current:t}){let n=(0,$f.useSelect)(r=>{let i=r(J5.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=lse((0,$f.useDispatch)(J5.store));return(0,fo.jsx)(lr.DropdownMenu,{icon:PS,label:(0,Vn.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,fo.jsx)(lr.MenuGroup,{label:(0,Vn.sprintf)((0,Vn.__)("Current build %s","spacepress-admin"),t),children:(0,fo.jsx)(RW,{path:cse(e),infoOf:wW,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function SW({id:e,name:t}){let{createInfoNotice:n}=(0,$f.useDispatch)(vW.store),o=i=>!xW(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(xW(i))),n((0,Vn.sprintf)((0,Vn.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,fo.jsx)(lr.DropdownMenu,{icon:iS,label:(0,Vn.sprintf)((0,Vn.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,fo.jsx)(lr.MenuGroup,{label:(0,Vn.__)("Bring back text from","spacepress-admin"),children:(0,fo.jsx)(RW,{path:dse(e),isDisabled:o,infoOf:s=>o(s)?(0,Vn.__)("Made for earlier code","spacepress-admin"):s.versionId?wW(s):void 0,onChoose:s=>{i(),r(s)}})})})}function RW({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,Wf.useState)(null),[s,l]=(0,Wf.useState)(!1);return(0,Wf.useEffect)(()=>{let p=new AbortController;return(0,yW.default)({path:e,signal:p.signal}).then(c=>{p.signal.aborted||(Array.isArray(c)?i(c):l(!0))}).catch(()=>{p.signal.aborted||l(!0)}),()=>p.abort()},[e]),s?(0,fo.jsx)(lr.MenuItem,{disabled:!0,children:(0,Vn.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,fo.jsx)(fo.Fragment,{children:r.map(p=>(0,fo.jsx)(lr.MenuItem,{disabled:n(p),info:t(p),onClick:()=>o(p),children:new Date(p.date).toLocaleString()},p.id))}):(0,fo.jsx)(lr.MenuItem,{disabled:!0,children:(0,Vn.__)("No saved revisions yet.","spacepress-admin")}):(0,fo.jsx)(lr.Spinner,{})}var Wf,yW,lr,$f,J5,Vn,vW,fo,wW,cse,dse,xW,Q5=d(()=>{"use strict";Wf=a(L(),1),yW=a(br(),1),lr=a(ct(),1),$f=a(Pe(),1),J5=a(xi(),1),Vn=a(ke(),1);Ue();vW=a(Tr(),1),fo=a(S(),1),wW=({versionId:e})=>e?(0,Vn.sprintf)((0,Vn.__)("Build %s","spacepress-admin"),e):(0,Vn.__)("Build unknown","spacepress-admin"),cse=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",dse=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",xW=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var Ky,pse,e2,Jn,ps=d(()=>{"use strict";Ky=a(L(),1),pse={on:!1,available:!1,body:null,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:!1,setWhole:()=>{}},e2=(0,Ky.createContext)(pse),Jn=()=>(0,Ky.useContext)(e2)});function CW(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function fse(e){let[t,n]=(0,ya.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>CW(r.contentDocument,window.location.origin))),[o]=(0,ya.useState)(e);return(0,ya.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,use).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?CW(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function Jy({value:e,choose:t,back:n}){let o=fse(Jn().links),[r,i]=(0,ya.useState)(!1),{createErrorNotice:s}=(0,Zy.useDispatch)(TW.store),{library:l,upload:p}=(0,Zy.useSelect)(g=>({library:g(kW.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:g(EW.store).getSettings().mediaUpload}),[]),c=g=>URL.canParse(g,window.location.origin)?new URL(g,window.location.origin).pathname:g,f=(0,ya.useMemo)(()=>{let g=new Map;for(let h of l??[])g.set(c(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...o.map(h=>[c(h.url),g.get(c(h.url))??h]),...g]).values())},[o,l]),u=e&&c(e);function m(g){!g?.length||!p||(i(!0),p({allowedTypes:["image"],filesList:g,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(i(!1),t({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{i(!1),s((typeof h=="string"?h:h.message)||(0,cr.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,Nt.jsxs)("div",{className:"studio-pictures",children:[(0,Nt.jsxs)("header",{children:[(0,Nt.jsx)("button",{type:"button",className:"studio-tool","aria-label":(0,cr.__)("Back","spacepress-admin"),onClick:n,children:(0,Nt.jsx)(Xy.Icon,{icon:si,size:18})}),(0,Nt.jsx)("h2",{children:(0,cr.__)("Pictures","spacepress-admin")}),p&&(0,Nt.jsx)(Xy.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:r,onChange:g=>m(g.currentTarget.files),children:r?(0,cr.__)("Uploading","spacepress-admin"):(0,cr.__)("Upload","spacepress-admin")})]}),(0,Nt.jsx)("ul",{children:f.map(({thumb:g,...h})=>(0,Nt.jsx)("li",{children:(0,Nt.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":c(h.url)===u,onClick:()=>t(h),children:(0,Nt.jsx)("img",{src:g,alt:"",loading:"lazy"})})},h.url))}),!f.length&&l!==null&&(0,Nt.jsx)("p",{className:"studio-hint",children:(0,cr.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function Gf({url:e,alt:t,replace:n,remove:o,describe:r}){return(0,Nt.jsxs)(Nt.Fragment,{children:[e&&(0,Nt.jsx)("div",{className:"studio-picture",children:(0,Nt.jsx)("img",{src:e,alt:""})}),(0,Nt.jsxs)("div",{className:"studio-pair",children:[(0,Nt.jsx)("button",{type:"button",className:"studio-action",onClick:n,children:e?(0,cr.__)("Replace","spacepress-admin"):(0,cr.__)("Choose picture","spacepress-admin")}),e&&o&&(0,Nt.jsx)("button",{type:"button",className:"studio-action",onClick:o,children:(0,cr.__)("Remove","spacepress-admin")})]}),e&&r&&(0,Nt.jsxs)("label",{className:"studio-row",children:[(0,Nt.jsx)("span",{children:(0,cr.__)("Describe","spacepress-admin")}),(0,Nt.jsx)("input",{type:"text",value:t??"",placeholder:(0,cr.__)("What it shows","spacepress-admin"),onChange:i=>r(i.target.value)})]})]})}var ya,Xy,kW,Zy,EW,cr,TW,Nt,use,t2=d(()=>{"use strict";ya=a(L(),1),Xy=a(ct(),1),kW=a(Rt(),1),Zy=a(Pe(),1),EW=a(No(),1),cr=a(ke(),1);Ue();TW=a(Tr(),1);ps();Nt=a(S(),1),use=12});function Ld({label:e,className:t,children:n}){return(0,mo.jsx)("div",{role:"group","aria-label":e,className:K("studio-pill",t),children:n})}function Fl({label:e,value:t,options:n,onChange:o,className:r}){return(0,mo.jsx)("div",{role:"group","aria-label":e,className:K("studio-segments",r),children:n.map(i=>(0,mo.jsx)("button",{type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var PW,Qy,mo,IW,NW,MW,mt,us=d(()=>{"use strict";PW=a(L(),1);_e();Qy=a(ct(),1),mo=a(S(),1),IW=(0,mo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,mo.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),NW=(0,mo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,mo.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),MW=(0,mo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,mo.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),mt=(0,PW.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...l},p){return(0,mo.jsx)(Qy.Tooltip,{text:n,delay:500,children:(0,mo.jsxs)("button",{ref:p,type:"button",...l,className:K("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,mo.jsx)(Qy.Icon,{icon:t,size:o}),s]})})})});function AW({fields:e,values:t},n){let o=window.spInline?.alt?.(e,n);if(o)return o;let r=n.split(".").slice(0,-1).join("."),i=r?n2(e,r)?.fields:e,s=Object.entries(i??{}).filter(([l,p])=>p.kind==="text"&&/^(alt|description|describe)$/i.test(l)&&typeof Bl(t,[r,l].filter(Boolean).join("."))!="object");return s.length===1?[r,s[0][0]].filter(Boolean).join("."):null}function OW({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,Qn.__)("On","spacepress-admin"),l=(0,Qn.__)("Off","spacepress-admin"),p=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:l}]:(t.options??[]).map(u=>({value:u,label:u})),c=t.kind==="boolean"?n?"true":"":String(n||p[0]?.value),f=u=>o(t.kind==="boolean"?!!u:u);return(0,Be.jsxs)("div",{className:"studio-row",children:[(0,Be.jsx)("span",{"aria-hidden":"true",children:r}),(0,Be.jsx)("div",{children:p.length<=3?(0,Be.jsx)(Fl,{label:r,value:c,onChange:f,options:p.map(u=>({...u,content:u.label}))}):(0,Be.jsx)("select",{"aria-label":r,value:c,onChange:u=>f(u.target.value),children:p.map(u=>(0,Be.jsx)("option",{value:u.value,children:u.label},u.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,Be.jsxs)("label",{className:"studio-row is-tall",children:[(0,Be.jsx)("span",{children:r}),(0,Be.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,Be.jsxs)("label",{className:"studio-row",children:[(0,Be.jsx)("span",{children:r}),(0,Be.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?Number(s.target.value)||0:s.target.value)})]})}function mse({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,Be.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,Be.jsxs)("header",{children:[(0,Be.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,Be.jsxs)("details",{children:[(0,Be.jsx)("summary",{children:n}),(0,Be.jsx)("ul",{children:o.map(r=>(0,Be.jsx)("li",{children:r},r))})]}):(0,Be.jsx)("p",{children:n})]})}function gse({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(f=>/^\d+$/.test(f));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),s=Bl(t.values,r);if(!Array.isArray(s)||!(i in s))return null;let l=n2(t.fields,r)?.minItems??0,p=f=>{let u=s.slice();f(u),t.onChange(r,u)},c=f=>p(u=>u.splice(f,0,...u.splice(i,1)));return(0,Be.jsxs)("div",{className:"studio-row",children:[(0,Be.jsx)("span",{"aria-hidden":"true",children:(0,Qn.sprintf)((0,Qn.__)("Item %1$d of %2$d","spacepress-admin"),i+1,s.length)}),(0,Be.jsxs)("div",{role:"group","aria-label":(0,Qn.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,Be.jsx)(mt,{icon:er,label:(0,Qn.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>c(i-1)}),(0,Be.jsx)(mt,{icon:ii,label:(0,Qn.__)("Move item down","spacepress-admin"),disabled:i===s.length-1,onClick:()=>c(i+1)}),(0,Be.jsx)(mt,{icon:qi,label:(0,Qn.__)("Duplicate item","spacepress-admin"),onClick:()=>p(f=>f.splice(i+1,0,structuredClone(f[i])))}),(0,Be.jsx)(mt,{icon:gl,label:(0,Qn.__)("Remove item","spacepress-admin"),disabled:s.length<=l,onClick:()=>p(f=>f.splice(i,1))})]})]})}function LW(e){let{body:t,active:n,fields:o,values:r,onChange:i,...s}=e,{setField:l,whole:p,setWhole:c}=Jn(),f=p?null:n,[u,m]=(0,fs.useState)(null),[g,h]=(0,fs.useState)(!1),v=(0,fs.useRef)(n);(0,fs.useEffect)(()=>{v.current!==n&&(m(null),h(!1),c(!1)),v.current=n},[n,c]);let b=f?.path??null,y=b?n2(o,b):void 0,x=y&&y.kind!=="list"&&y.kind!=="object"?y:void 0,R=x?x.label??null:null;if((0,fs.useEffect)(()=>(l(R),()=>l(null)),[l,R]),(0,fs.useEffect)(()=>{if(!b||!t)return;let M=CSS.escape(b),C=()=>{let T=t.querySelector(`[data-sp-edit-media="${M}"], [data-sp-edit="${M}"], [data-sp-edit-url="${M}"]`);T&&!T.hasAttribute("data-studio-chosen")&&T.setAttribute("data-studio-chosen","")};C();let P=new MutationObserver(C);return P.observe(t,{childList:!0,subtree:!0}),()=>{P.disconnect();for(let T of t.querySelectorAll("[data-studio-chosen]"))T.removeAttribute("data-studio-chosen")}},[b,t]),u)return(0,Be.jsx)(Jy,{value:String(Bl(r,u.path)??u.value),back:()=>m(null),choose:({url:M,alt:C})=>{u.choose(M);let P=AW(e,u.path);P&&C&&!Bl(r,P)&&i(P,C)}});let w=(M,C,P)=>m({path:P,choose:C,value:M}),_=(0,Be.jsx)(Gy,{...s,active:f,fields:o,values:r,onChange:i,renderMedia:({value:M,label:C,onSelect:P})=>(0,Be.jsx)(Gf,{url:M||void 0,replace:()=>w(M,P,C)})}),k=Object.entries(o).filter(([M,C])=>(C.kind==="choice"||C.kind==="boolean")&&M!==b),E=Object.keys(o).length-(x?1:k.length);if(!x&&(f?.path===null||(e.sections?.length??0)>1))return _;let N=b&&x?.kind==="media"?AW(e,b):null,I=b&&x?.kind==="media"?String(Bl(r,b)??""):"";return(0,Be.jsxs)(Be.Fragment,{children:[e.held?.length?(0,Be.jsx)("p",{className:"studio-hint",children:(0,Qn.sprintf)((0,Qn.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,b&&x&&(x.kind==="media"?(0,Be.jsx)(Gf,{url:I||void 0,alt:N?String(Bl(r,N)??""):void 0,replace:()=>w(I,M=>i(b,M),b),remove:()=>i(b,""),describe:N?M=>i(N,M):void 0}):(0,Be.jsx)(OW,{path:b,field:x,value:Bl(r,b),change:M=>i(b,M)})),b&&(0,Be.jsx)(gse,{path:b,props:e}),x?.shared&&!x.shared.alone&&(0,Be.jsx)(mse,{shared:x.shared,children:e.renderShared?.(x.shared)}),!x&&k.map(([M,C])=>(0,Be.jsx)(OW,{path:M,field:C,value:r[M],change:P=>i(M,P)},M)),E>0&&(0,Be.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":g,onClick:()=>h(!g),children:g?(0,Qn.__)("Hide other fields","spacepress-admin"):(0,Qn.__)("All fields of this section","spacepress-admin")}),g&&_]})}var fs,Qn,Be,Bl,n2,DW=d(()=>{"use strict";fs=a(L(),1);Z5();Qn=a(ke(),1);Ue();ps();t2();us();Be=a(S(),1),Bl=(e,t)=>t.split(".").reduce((n,o)=>n?.[o],e),n2=(e,t)=>t.split(".").reduce((n,o)=>n?.kind==="list"?n.item:n?.fields?.[o],{kind:"object",fields:e})});function xse(e){let{on:t,body:n}=Jn(),o={...e,renderMedia:hse,renderShared:bse};return t?(0,Mo.jsx)(LW,{...o,body:n}):(0,Mo.jsx)(Gy,{...o})}var tv,o2,ev,VW,HW,Mo,hse,bse,FW=d(()=>{"use strict";Z5();tv=a(No(),1),o2=a(Id(),1),ev=a(ke(),1),VW=a(Pe(),1),HW=a(xi(),1);Vt();Q5();DW();ps();Mo=a(S(),1),hse=({value:e,onSelect:t})=>(0,Mo.jsxs)(Mo.Fragment,{children:[e&&(0,Mo.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,Mo.jsx)(tv.MediaUploadCheck,{children:(0,Mo.jsx)(tv.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,Mo.jsx)(Dn,{...ln("secondary","compact"),onClick:n,children:e?(0,ev.__)("Replace image","spacepress-admin"):(0,ev.__)("Choose image","spacepress-admin")})})})]}),bse=({id:e,name:t})=>e?(0,Mo.jsx)(SW,{id:e,name:t},e):null;(0,o2.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,VW.select)(HW.store).getCurrentPostType()==="sp_tsx_page"?(0,ev.__)("Content","spacepress-admin"):e);(0,o2.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,Mo.jsx)(xse,{...t}))});function BW(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function yse(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),BW(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),BW(r,i),o.append(i)}return o}function nv(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function WW(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return yse(e,n);if(!UW.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let l=nv(n.getAttribute("src"));if(!l&&!n.hasAttribute("data-sp-image-field"))return null;l?r.setAttribute("src",l):r.hidden=!0;for(let p of["alt","width","height"]){let c=n.getAttribute(p);c&&r.setAttribute(p,c)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let l of Array.from(n.childNodes)){let p=WW(e,l);p&&r.append(p)}return r}function $W(e){return Array.from(e.attributes).filter(({name:t})=>vse.test(t))}function zW(e,t,n=!0){let o=new Set,r=new Map;for(let p of t)for(let{name:c,value:f}of $W(p))c==="class"?p.classList.forEach(u=>o.add(u)):c.startsWith("data-")&&!e.hasAttribute(c)&&r.set(c,f);let i=Array.from(o).filter(p=>!e.classList.contains(p));function s(){for(let p of i)e.classList.contains(p)||e.classList.add(p)}s(),r.forEach((p,c)=>e.setAttribute(c,p)),n&&(e.dataset.spNested="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((p,c)=>e.removeAttribute(c)),delete e.dataset.spNested}}function r2(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function jW(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let l=e.querySelector(t);l&&(r?.(),o=l,r=n(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function i2(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:l=0,focusNode:p,focusOffset:c=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&p&&e.contains(s)&&e.contains(p)&&i?.setBaseAndExtent(s,l,p,c)}function wse(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function _se(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),l=new Set;for(let c=r[0].parentElement;c;c=c.parentElement)l.add(c);function p(c,f){for(let u of Array.from(c.childNodes))if(u===r[0])f.append(s);else if(l.has(u)){let m=u,g=e.createElement(UW.has(m.localName)?m.localName:"div");for(let{name:h,value:v}of $W(m))g.setAttribute(h,v);f.append(g),p(m,g)}else if(!n){let m=WW(e,u);m&&f.append(m)}}return p(o.content,i),{root:i,page:s}}function Sse(e,t,n,o){let r=e.ownerDocument,i=_se(r,t,n);if(!i)return;let{root:s,page:l}=i,p=[l],c=s.querySelectorAll("h1[data-sp-title]"),f=c.length===1?c[0]:null,u=r.createElement("div");u.hidden=!0,f?f.replaceWith(u):l.before(u),p.push(u);let m=r2(u,s),g=r2(l,s),h=[];if(o)for(let w of s.querySelectorAll("[data-sp-image-field]")){let _=w.dataset.spImageField;if(!_||!Object.hasOwn(o.fields,_))continue;let k=r.createElement("span");k.style.display="contents",w.replaceWith(k),h.push({target:k,field:_,kind:o.fields[_],original:{src:w.getAttribute("src"),alt:w.getAttribute("alt")??"",className:w.className}}),p.push(k)}let v=new Set([s]);for(let w of p){v.add(w);for(let _ of r2(w,s))v.add(_)}for(let w of v)if(!p.includes(w))for(let _ of Array.from(w.children))v.has(_)||_.setAttribute("inert",""),_!==l&&_.setAttribute(_.contains(l)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,y=wse(e,b);function x(w,_,k){return jW(e,w,E=>{let N=r.createComment("");E.before(N),b.set(E,N),_===l?i2(E,l,null):i2(E,_.parentNode,_);let I=zW(E,k.slice(-1));return()=>{I(),b.delete(E),e.contains(E)&&i2(E,e,N),N.remove()}})}let R=[x(".is-root-container",l,g),x(".editor-visual-editor__post-title-wrapper",u,m)];return f&&R.push(jW(e,".editor-visual-editor__post-title-wrapper > h1",w=>zW(w,[f],!1))),o&&o.mount(h),()=>{R.forEach(w=>w()),y(),s.remove()}}function Cse(e){let{documentElement:t,body:n,defaultView:o}=e,r=i=>{let s=o?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(n)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function Ese(e){let t=[];for(let{sheet:n}of e.querySelectorAll(kse))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function ov(e,t,n,o=!1,r){let i=s2(e,n);return i?.render(t,o,r),i?.dispose}function s2(e,t){let n=e.ownerDocument;if(n===document)return;let o,r=t.length,i;function s(y,x=!1,R){i=()=>{o?.();let w=y?Sse(e,y,x,R):void 0,_=Cse(n);o=()=>{_(),w?.()}},p()}let l=!1;function p(){r||l||(i?.(),i=void 0)}function c(){r--,p()}function f(y){l=y.type==="compositionstart",l||setTimeout(p)}n.addEventListener("compositionstart",f),n.addEventListener("compositionend",f);let u=n.createElement("style");u.textContent=Rse+`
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
	`,t.length>0&&(u.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(u);let m,g=t.map(y=>{let x=n.createElement("link");return x.rel="stylesheet",x.href=y,x.onload=()=>{m??=Ese(n),c()},x.onerror=c,n.head.append(x),x}),h=t.length>0&&!e.classList.contains("spacepress-app");h&&e.classList.add("spacepress-app");function v(){n.removeEventListener("compositionstart",f),n.removeEventListener("compositionend",f),i=void 0,o?.(),u.remove(),m?.(),h&&e.classList.remove("spacepress-app");for(let y of g)y.onload=y.onerror=null,y.remove()}function b(y,x){return y===e&&x.length===t.length&&x.every((R,w)=>R===t[w])}return{matches:b,render:s,dispose:v}}function rv(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let l=new MutationObserver(p);function p(){let c=s?.querySelector("body.editor-styles-wrapper");c&&(l.disconnect(),o=n(c))}o=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),p()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var UW,vse,Rse,kse,iv=d(()=>{"use strict";UW=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));vse=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;Rse=`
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
`;kse=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function l2(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function qf(e){return l2(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function Tse(e){return l2(e)?qf({...qf(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function qW({postType:e,postId:t,slot:n,interact:o}){let r=(0,cv.useRegistry)(),{field:i,kind:s,target:l,original:p}=n,{value:c,attachment:f,writable:u,loaded:m}=(0,cv.useSelect)(b=>{let y=b(sv.store),x=y.getEntityRecord("postType",e,t),R=y.getEntityRecordEdits("postType",e,t)?.meta,w=x&&"meta"in x&&l2(x.meta)?x.meta:void 0,_=R&&Object.hasOwn(R,i)?R[i]:w?.[i],k=s==="media"&&typeof _=="number"&&_>0?y.getEntityRecord("postType","attachment",_):null;return{loaded:!!w,value:_,attachment:k,writable:!!w&&Object.hasOwn(w,i)&&y.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?Tse(f):qf(c):qf(p),h=nv(g.src),v=h&&(0,lv.jsx)("img",{className:p.className,src:h,alt:g.alt??"",width:g.width,height:g.height});return!u||o?(0,a2.createPortal)(v,l):(0,lv.jsx)(L5,{allowedTypes:["image"],render:({open:b})=>(0,a2.createPortal)((0,lv.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,av.__)("Replace image","spacepress-admin"):(0,av.__)("Add image","spacepress-admin"),children:v||(0,av.__)("Add image","spacepress-admin")}),l),onSelect:b=>{let y=Array.isArray(b)?b[0]:b;if(!y||y.media_type!=="image"||!nv(y.url))return;let x=r.select(GW.store),R=r.select(sv.store);if(!l.isConnected||x.getCurrentPostType()!==e||String(x.getCurrentPostId())!==t||R.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let w=R.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:k}=qf(y.media_details),E=s==="media"?y.id:{src:y.url,alt:y.alt??"",...typeof _=="number"&&{width:_},...typeof k=="number"&&{height:k}};r.dispatch(sv.store).editEntityRecord("postType",e,t,{meta:{...w,[i]:E}})}})}var a2,cv,sv,GW,av,lv,YW=d(()=>{"use strict";a2=a(we(),1),cv=a(Pe(),1),sv=a(Rt(),1),GW=a(xi(),1),av=a(ke(),1);Uy();iv();lv=a(S(),1)});import{speak as XW}from"@wordpress/a11y";function c2(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function Vd(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(c=>c&&e.areInnerBlocksControlled(c)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!c2(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(n),p=i>l?i-1:i;return p===l?null:{root:r,marker:i,index:p}}function Pse({target:e,source:t,position:n,finish:o}){let r=(0,dr.useSelect)(wi.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:p}=(0,dr.useDispatch)(wi.store),{setIsInserterOpened:c}=(0,dr.useDispatch)(dv.store),f=(0,dr.useSelect)(v=>Vd(v(wi.store),e,t,n),[e,t,n]);if(!f)return null;function u(){let v=Vd(r,e,t,n);v&&(o(),t?(l([t],r.getBlockRootClientId(t),v.root,v.index),p(t),XW((0,un.__)("Block moved.","spacepress-admin"))):c({rootClientId:v.root,insertionIndex:v.index}))}let m=()=>void s(f.root,f.marker),g=()=>void i(),h={before:t?(0,un.__)("Move before","spacepress-admin"):(0,un.__)("Insert before","spacepress-admin"),inside:t?(0,un.__)("Move inside","spacepress-admin"):(0,un.__)("Insert inside","spacepress-admin"),after:t?(0,un.__)("Move after","spacepress-admin"):(0,un.__)("Insert after","spacepress-admin")};return(0,Sn.jsx)(Mr.MenuItem,{icon:{before:er,inside:GS,after:ii}[n],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:u,children:h[n]})}function KW({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,dr.useDispatch)(wi.store),i=(0,dr.useSelect)(p=>p(wi.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,Dd.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let l=()=>void o(e,!1);return(0,Sn.jsxs)(Mr.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,un.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Sn.jsx)(wi.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function ZW(){let[e,t]=(0,Dd.useState)(null),[n,o]=(0,Dd.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,dr.useDispatch)(wi.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,dr.useDispatch)(dv.store),p=(0,dr.useSelect)(y=>y(dv.store).isInserterOpened(),[]),{target:c,parent:f,children:u,canMove:m,validSource:g}=(0,dr.useSelect)(y=>{let x=y(wi.store),R=x.getSelectedBlockClientId(),w=k=>x.getBlockEditingMode(k)!=="disabled",_=R&&w(R)?R:null;return{target:_,parent:_&&x.getBlockParents(_,!0).find(w),children:_&&n&&!x.areInnerBlocksControlled(_)?x.getBlockOrder(_):null,canMove:n&&_&&c2(x,_),validSource:!e||c2(x,e)}},[e,n]);(0,Dd.useEffect)(()=>{g?e&&c&&c!==e&&o(!0):t(null)},[e,c,g]);function h(){i(),o(!1)}function v(){t(null),h()}function b(y){h(),r(y)}return(0,Sn.jsx)(Mr.DropdownMenu,{label:e?(0,un.__)("Place block","spacepress-admin"):(0,un.__)("Block placement","spacepress-admin"),text:e?(0,un.__)("Place","spacepress-admin"):void 0,icon:lx,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:y=>{if(!y)return h();p&&l(!1),o(!0)},children:()=>(0,Sn.jsxs)(Sn.Fragment,{children:[c&&c!==e&&(0,Sn.jsxs)(Mr.MenuGroup,{children:[["before","inside","after"].map(y=>(0,Sn.jsx)(Pse,{target:c,source:e,position:y,finish:v},y)),!e&&m&&(0,Sn.jsx)(Mr.MenuItem,{icon:lx,info:(0,un.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(c),XW((0,un.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,un.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Sn.jsx)(Mr.MenuItem,{onClick:()=>{v(),r(e)},children:(0,un.__)("Cancel move","spacepress-admin")}),(0,Sn.jsxs)(Mr.MenuGroup,{label:(0,un.__)("Select","spacepress-admin"),children:[f&&(0,Sn.jsx)(KW,{id:f,choose:b}),u?.map((y,x)=>(0,Sn.jsx)(KW,{id:y,index:x,choose:b},y)),(0,Sn.jsx)(Mr.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,un.__)("Open List View","spacepress-admin")})]})]})})}var Dd,wi,Mr,dr,dv,un,Sn,d2=d(()=>{"use strict";Dd=a(L(),1),wi=a(No(),1),Mr=a(ct(),1),dr=a(Pe(),1),dv=a(xi(),1),un=a(ke(),1);Ue();Sn=a(S(),1)});var ms=pt((RGe,JW)=>{"use strict";JW.exports=window.wp.blocks});function Ise(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function QW({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,Hd.useState)(null),[s,l]=(0,Hd.useState)(null),p=(0,Fd.useSelect)(pv.store),{selectBlock:c,duplicateBlocks:f,mergeBlocks:u}=(0,Fd.useDispatch)(pv.store),{setIsListViewOpened:m}=(0,Fd.useDispatch)(p2.store),{order:g,current:h,multiple:v,canDuplicate:b,listOpen:y}=(0,Fd.useSelect)(w=>{let _=w(pv.store),k=_.getBlockOrder(),E=_.getSelectedBlockClientId(),I=[E&&_.getBlockHierarchyRootClientId(E),s,k[n??0],k[0]].find(C=>C!=null&&k.includes(C)),M=I&&_.getBlockName(I);return{order:k,current:I,multiple:_.hasMultiSelection(),canDuplicate:M&&_.getBlockEditingMode(I)==="default"&&(0,uv.hasBlockSupport)(M,"multiple",!0)&&_.canInsertBlockType(M,""),listOpen:w(p2.store).isListViewOpened()}},[s,n]),x=(r??t)&&!v;if((0,Hd.useLayoutEffect)(()=>{h&&l(h)},[h]),(0,Hd.useLayoutEffect)(()=>{if(!x||!h)return;let w=e.ownerDocument,_=w.createElement("style"),k='[data-block="'+CSS.escape(h)+'"]';_.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			.is-root-container:has(> ${k}) > [data-block]:not(${k}) { display: none !important }
			.is-root-container > ${k} { margin-block: 0 !important }
		`,t&&(_.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${k} ),
				.is-root-container:has(> ${k}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${k} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${k}) { min-height: 100dvh !important; align-content: center !important }
				.is-root-container > ${k} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),w.head.append(_),e.dataset.spFocus=t?"deck":"section";let E=N=>{if(N.defaultPrevented||N.isComposing||N.key!=="Backspace"&&N.key!=="Delete")return;let I=N.key==="Backspace",M=I?-1:1;if(!p.getAdjacentBlockClientId(h,M))return;let C=Ise(w,I);if(!C||C!==h&&p.getBlockRootClientId(C)!==h)return;let P=C!==h&&p.getAdjacentBlockClientId(C,M);if(P&&I)return;N.preventDefault();let T=p.getBlockName(C);P&&T&&p.canRemoveBlock(C)&&p.canRemoveBlock(P)&&(0,uv.getBlockType)(T)?.merge&&u(C,P)};return e.addEventListener("keydown",E,!0),w.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",E,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+k)?.scrollIntoView({block:"center"})}},[e,h,x,t,p,u]),!h||g.length<2&&!x&&!t)return null;let R=g.indexOf(h);return(0,pr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,pr.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:US,label:t?(0,_i.__)("Focus slide","spacepress-admin"):(0,_i.__)("Focus section","spacepress-admin"),"aria-pressed":x,disabled:v,onClick:()=>i(!x)}),x&&(0,pr.jsxs)(pr.Fragment,{children:[(0,pr.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:cl,label:t?(0,_i.__)("Previous slide","spacepress-admin"):(0,_i.__)("Previous section","spacepress-admin"),disabled:R===0,onClick:()=>void c(g[R-1],null)}),(0,pr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,_i.__)("Toggle List View","spacepress-admin"),"aria-pressed":y,onClick:()=>void m(!y),children:(0,pr.jsxs)("span",{"aria-live":"polite",children:[R+1," / ",g.length]})}),(0,pr.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:vu,label:t?(0,_i.__)("Next slide","spacepress-admin"):(0,_i.__)("Next section","spacepress-admin"),disabled:R===g.length-1,onClick:()=>void c(g[R+1],null)}),o&&b&&(0,pr.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:yR,label:t?(0,_i.__)("Duplicate slide","spacepress-admin"):(0,_i.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([h])})]})]})}var Hd,pv,uv,Fd,p2,_i,pr,e$=d(()=>{"use strict";Hd=a(L(),1),pv=a(No(),1),uv=a(ms(),1),Fd=a(Pe(),1),p2=a(xi(),1),_i=a(ke(),1);Ue();Vt();pr=a(S(),1)});var fv=pt((TGe,t$)=>{"use strict";t$.exports=window.wp.preferences});function hv(e){return(0,gv.useSelect)(t=>!!t(u2.store).get(zd,e),[e])}function r$(e,t,n,o){let[r,i]=(0,hs.useState)("design"),[s,l]=(0,hs.useState)(!1);(0,hs.useLayoutEffect)(()=>{i("design"),l(!1)},[t,n,o]);let p=t==="sp_tsx_page",c=p?"content":s?"interact":r;function f(m){m!=="interact"&&i(m),l(m==="interact")}(0,hs.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=c;let m=p?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,o,c,p]),(0,hs.useLayoutEffect)(()=>{if(!e||o)return;let m=e.ownerDocument.createElement("style");return m.textContent=Nse,e.ownerDocument.head.append(m),()=>m.remove()},[e,o]);let u=hv("markFields");return(0,hs.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",u&&c==="content")},[e,o,u,c]),{mode:c,fixed:p,choose:f,exit:()=>l(!1)}}function i$({mode:e,choose:t}){let n={content:{icon:jR,title:(0,gs.__)("Content","spacepress-admin"),info:(0,gs.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Ks,title:(0,gs.__)("Design","spacepress-admin"),info:(0,gs.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:Jc,title:(0,gs.__)("Interact","spacepress-admin"),info:(0,gs.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,Bd.jsx)(va.DropdownMenu,{label:(0,gs.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:Eo,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,Bd.jsx)(va.MenuGroup,{children:["content","design","interact"].map(r=>(0,Bd.jsx)(va.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function s$({body:e,exit:t}){return(0,hs.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,Bd.jsx)("div",{className:"spacepress-interact-exit",children:(0,Bd.jsx)(va.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,gs.__)("Back to editing","spacepress-admin")})})}var hs,va,gs,gv,u2,Bd,zd,zl,n$,o$,mv,Nse,f2=d(()=>{"use strict";hs=a(L(),1),va=a(ct(),1),gs=a(ke(),1);Ue();gv=a(Pe(),1),u2=a(fv(),1),Bd=a(S(),1),zd="spacepress-admin";(0,gv.dispatch)(u2.store).setDefaults(zd,{markFields:!0,pageStyles:!0});zl=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",n$="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",o$="[data-sp-shared][data-sp-shared]",mv=":not(:focus-visible, :hover, [data-sp-revealed])",Nse=`
	${zl} [data-sp-edit] { cursor: text }
	${zl} :is([data-sp-edit], [data-sp-edit-media], ${n$}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${zl} :is([data-sp-edit], [data-sp-edit-media])${mv},
	body[data-sp-mark-fields] ${zl} ${n$}${mv} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${zl} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${mv} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${zl} ${o$}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${zl} ${o$}${mv} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function m2(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function d$(e,t){return t.isValid&&m2(e,t.clientId)&&(0,go.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>d$(e,n))}function a$(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>m2(e,i)))return{};let o=new Set(t.filter(i=>(0,go.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,go.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&d$(e,s)&&e.getBlockParents(i).every(l=>m2(e,l))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function l$(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,go.createBlock)(e,o)}function p$(e){let[t,n]=(0,jl.useState)(!1),[o]=(0,jl.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,cn.jsxs)(cn.Fragment,{children:[(0,cn.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:Xc,label:(0,bs.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,cn.jsx)(Mse,{names:o,...e,close:()=>n(!1)})]}):null}function Mse({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,jl.useState)(""),[s,l]=(0,jl.useState)(),p=(0,Yf.useSelect)(jd.store),{insertBlocks:c}=(0,Yf.useDispatch)(jd.store),f=(0,Yf.useSelect)(b=>a$(b(jd.store),e),[e]),u=Object.entries(f).flatMap(([b,y])=>{let x=(0,go.getBlockType)(b);if(!x)return[];let R=y&&(go.getBlockLabel??go.__experimentalGetBlockLabel)(x,y.attributes,"list-view"),w=x.title;return[w,R].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:w,label:R,block:y}]:[]}),m=u.find(b=>b.name===s)??u[0],g=(0,jl.useMemo)(()=>m&&l$(m.name,m.block),[m?.name,m?.block]),h=(0,c$.useRefEffect)(b=>rv(b,".block-editor-block-preview__content iframe",y=>ov(y,t,n,!0)),[t,n]);function v(){let b=a$(p,e);if(!m||!Object.hasOwn(b,m.name))return;let{index:y,rootClientId:x}=p.getBlockInsertionPoint(),R=l$(m.name,b[m.name]);o(),c([(0,go.cloneSanitizedBlock)(R)],y,x,!0,null)}return(0,cn.jsx)(Ud.Modal,{title:(0,bs.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,cn.jsxs)("div",{className:"spacepress-components",children:[(0,cn.jsxs)("div",{className:"spacepress-components__browse",children:[(0,cn.jsx)(Ud.SearchControl,{label:(0,bs.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,cn.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:b,title:y,label:x})=>(0,cn.jsxs)("button",{type:"button","aria-pressed":m.name===b,onClick:()=>l(b),children:[y,x&&x!==y&&(0,cn.jsx)("span",{children:x})]},b))})]}),g?(0,cn.jsxs)("div",{className:"spacepress-components__detail",children:[(0,cn.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,cn.jsx)(jd.BlockPreview,{blocks:g},m.name)}),(0,cn.jsx)(Ud.Button,{variant:"primary",onClick:v,children:(0,bs.sprintf)((0,bs.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,cn.jsx)("p",{role:"status",children:r?(0,bs.__)("No matching components.","spacepress-admin"):(0,bs.__)("No components can be inserted here.","spacepress-admin")})]})})}var jl,jd,go,c$,Ud,Yf,bs,cn,u$=d(()=>{"use strict";jl=a(L(),1),jd=a(No(),1),go=a(ms(),1),c$=a(ko(),1);iv();Ud=a(ct(),1),Yf=a(Pe(),1),bs=a(ke(),1);Ue();Vt();cn=a(S(),1)});import{errorMessage as Ase}from"@spacepress-admin/admin-toolkit";function m$({postId:e,postType:t}){let[n,o]=(0,Ul.useState)(!1);return t!=="page"?null:(0,fn.jsxs)(fn.Fragment,{children:[(0,fn.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:qi,label:(0,ur.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,fn.jsx)(Ose,{postId:e,close:()=>o(!1)},e)]})}function Ose({postId:e,close:t}){let[n,o]=(0,Ul.useState)(""),[r,i]=(0,Ul.useState)(""),[s,l]=(0,Ul.useState)(!1),[p,c]=(0,Ul.useState)(""),[f,u]=(0,Ul.useState)("");async function m(){if(!(s||!n.trim())){l(!0),c("");try{let g=await(0,f$.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});u(g.edit)}catch(g){c(Ase(g,(0,ur.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,fn.jsx)(Si.Modal,{title:f?(0,ur.__)("Draft created","spacepress-admin"):(0,ur.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,fn.jsxs)(fn.Fragment,{children:[(0,fn.jsx)("p",{children:(0,ur.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,fn.jsx)(Si.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,ur.__)("Open draft in a new tab","spacepress-admin")})]}):(0,fn.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,fn.jsx)("p",{children:(0,ur.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),p&&(0,fn.jsx)(Si.Notice,{status:"error",isDismissible:!1,children:p}),(0,fn.jsx)(Si.TextControl,{label:(0,ur.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,fn.jsx)(Si.TextControl,{label:(0,ur.__)("Slug","spacepress-admin"),disabled:s,help:(0,ur.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,fn.jsx)(Si.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,ur.__)("Create draft","spacepress-admin")})]})})}var Ul,f$,Si,ur,fn,g$=d(()=>{"use strict";Ul=a(L(),1),f$=a(br(),1),Si=a(ct(),1);Ue();ur=a(ke(),1);Vt();fn=a(S(),1)});import{SiteIconBackButton as Lse}from"@spacepress-admin/admin-toolkit";function h2(){if(Pr()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(Pl()??"/")}function b$({postType:e}){let t=Ed();return(0,h$.useSelect)(o=>!!o(Me).getDashboardContext().inplace,[])?(0,bv.jsx)(mt,{icon:si,label:(0,g2.__)("Back to page","spacepress-admin"),onClick:h2}):t?t.compact?(0,bv.jsx)(mt,{icon:si,label:(0,g2.__)("Go back","spacepress-admin"),onClick:()=>Ml("admin")}):null:(0,bv.jsx)(Lse,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!Fy()})}var h$,g2,bv,b2=d(()=>{"use strict";h$=a(Pe(),1),g2=a(ke(),1);Ue();is();Ay();Lf();uo();ga();us();bv=a(S(),1)});import{unlock as _$}from"@spacepress-admin/admin-toolkit";function C$(e,t,n,o){let r=new MutationObserver(i);function i(){let p=t();if(p){for(let c of e.querySelectorAll(".sp-inline-block .components-spinner"))if(p.contains(c)||c.compareDocumentPosition(p)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),n?.(p),p.scrollIntoView({block:"center"})}}function s(){l(),o?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function y$(e,t){return C$(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function k$(e,t,n){let o=(0,Ri.useSelect)(V=>V(Me).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,mn.useState)(null),[l,p]=(0,mn.useState)(null),c=hv("pageStyles"),[f,u]=(0,mn.useState)(null),m=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:h}=(0,Ri.useSelect)(V=>{let j=m&&V(S$.store).getEntityRecord("postType",e,t);return{status:j&&"status"in j?j.status:void 0,slug:j&&"slug"in j?j.slug:void 0}},[m,e,t]),v=m&&f?.postId===t&&f.postType===e?f:null,b=(0,mn.useMemo)(()=>v?.styles.length?v.styles:r?.styles??Hse,[v,r]);(0,mn.useEffect)(()=>{if(!m)return;let V=new AbortController;return(0,v$.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:V.signal}).then(j=>{V.signal.aborted||u(j)}).catch(()=>{V.signal.aborted||u({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>V.abort()},[t,e,m,g,h]);let y=(0,mn.useRef)(null),x=(0,Ri.useSelect)(V=>{if(r?.block==null||y.current===r)return null;let j=V(Ar.store);return j.getCurrentPostType()!==e||String(j.getCurrentPostId())!==t?null:V(xv.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:R}=(0,Ri.useDispatch)(xv.store),w=(0,Ri.useSelect)(V=>{let j=V(xv.store);return!n&&e==="sp_tsx_page"&&!j.hasSelectedBlock()?j.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:_}=(0,Ri.useDispatch)(Dse),{on:k}=Jn(),E=(0,mn.useRef)(null);(0,mn.useEffect)(()=>{!w||E.current===t||(E.current=t,R(w,null),!k&&window.matchMedia("(min-width: 782px)").matches&&_("core","edit-post/block"))},[w,t,R,_,k]);let[N,I]=(0,mn.useState)([]),M=(0,mn.useRef)(void 0);(0,mn.useLayoutEffect)(()=>{if(I([]),!i||!c||!v&&!r){M.current?.dispose(),M.current=void 0;return}M.current?.matches(i,b)||(M.current?.dispose(),M.current=s2(i,b)),M.current?.render(v?.layout,!1,v?.imageFields?{fields:v.imageFields,mount:I}:void 0)},[i,r,v,c,b]);let C=(0,mn.useRef)(null),P=(0,mn.useRef)(null),T=(0,Wd.useRefEffect)(V=>()=>{M.current?.dispose(),M.current=void 0;let B=Array.from(V.querySelectorAll(".is-root-container > [data-block]")).findIndex(H=>H.matches(".is-selected, .has-child-selected"));P.current=B<0?null:B},[]),O=(0,Wd.useRefEffect)(V=>{if(!(!v&&!r))return rv(V,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',j=>{let B=c?ov(j,v?.layout,b):void 0,H=P.current??r?.block??null;C.current=H;let F=H===null?void 0:y$(j,H);return()=>{F?.(),B?.()}})},[c,r,v,b]),A=(0,Wd.useRefEffect)(V=>{let j=C.current;if(j!=null)return C.current=null,y$(V,j);if(r?.block==null||y.current===r)return;let B=()=>{y.current=r};return C$(V,()=>v&&x?V.querySelector('[data-block="'+x+'"]'):null,H=>{H.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&p(r),B(),x&&R(x,null)},B)},[r,v,x,R]);return{page:r,site:v,pageStyles:b,images:N,body:i,setBody:s,deck:l===r,styleRef:T,focusRef:A,revisionsRef:O}}function E$({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let l=Jn(),p=(0,Wd.useViewportMatch)("medium"),c=(0,Ri.useSelect)(g=>_$(g(Ar.store)).isRevisionsMode(),[]),f=hv("pageStyles"),{toggle:u}=(0,Ri.useDispatch)(R$.store),m=!!t?.layout||n.length>0;return(0,Mt.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,wa.__)("Page editing","spacepress-admin"),children:[e?(0,Mt.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:si,label:(0,wa.__)("Back to page","spacepress-admin"),onClick:h2}):s,l.available&&!c&&(p?(0,Mt.jsx)(w$.Button,{size:"compact",onClick:l.showStudio,children:(0,wa.__)("Close editing tools","spacepress-admin")}):(0,Mt.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:dl,label:(0,wa.__)("Close editing tools","spacepress-admin"),onClick:l.showStudio})),o&&!i.fixed&&(0,Mt.jsx)(i$,{...i}),!p&&!c&&(0,Mt.jsxs)(Mt.Fragment,{children:[(0,Mt.jsx)(Ar.EditorHistoryUndo,{size:"compact"}),(0,Mt.jsx)(Ar.EditorHistoryRedo,{size:"compact"})]}),(0,Mt.jsxs)(Vse,{children:[i.mode==="content"&&(0,Mt.jsx)(x$,{scope:zd,name:"markFields",label:(0,wa.__)("Mark editable text","spacepress-admin")}),m&&(0,Mt.jsx)(x$,{scope:zd,name:"pageStyles",label:(0,wa.__)("Use page styles","spacepress-admin")})]}),c&&m&&(0,Mt.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:rd,label:(0,wa.__)("Use page styles","spacepress-admin"),"aria-pressed":f,onClick:()=>void u(zd,"pageStyles")}),e&&o&&!i.fixed&&(0,Mt.jsx)(QW,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Mt.jsxs)(Mt.Fragment,{children:[o&&(0,Mt.jsx)(p$,{layout:t?.layout,styles:n}),(0,Mt.jsx)(ZW,{})]}),t?.canCopyPage&&(0,Mt.jsx)(m$,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Mt.jsx)(_W,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Mt.jsx)(Ar.PostLastRevision,{})]})}var mn,v$,w$,Ar,xv,Ri,S$,Wd,wa,R$,Mt,Dse,x$,Vse,Hse,T$=d(()=>{"use strict";mn=a(L(),1),v$=a(br(),1);iv();d2();e$();f2();u$();Q5();g$();b2();ps();w$=a(ct(),1);Vt();Ue();Ar=a(xi(),1),xv=a(No(),1),Ri=a(Pe(),1),S$=a(Rt(),1),Wd=a(ko(),1),wa=a(ke(),1),R$=a(fv(),1);uo();Mt=a(S(),1),{interfaceStore:Dse,MoreMenuPreferenceItem:x$,ViewMoreMenuGroup:Vse}=_$(Ar.privateApis);Hse=[]});import{useNavigate as Fse}from"@wordpress/route";import{errorMessage as Bse}from"@spacepress-admin/admin-toolkit";function N$({close:e}){let t=(0,$d.useRegistry)(),n=Fse(),{clearEntityRecordEdits:o}=(0,$d.useDispatch)(wv.store),r=(0,$d.useSelect)(h=>h(wv.store).__experimentalGetDirtyEntityRecords(),[]),i=r.flatMap(({kind:h,name:v,key:b,title:y})=>h==="postType"&&b!==void 0&&Object.hasOwn(P$,v)?[{name:v,key:b,title:y||(0,fr.__)("(no title)","spacepress-admin")}]:[]),s=r.length-i.length,[l,p]=(0,yv.useState)(""),[c,f]=(0,yv.useState)(!1),[u,m]=(0,yv.useState)("");async function g(){if(!(c||!i.length)){f(!0),m("");try{let h=t.select(wv.store),{id:v}=await(0,vv.default)({path:I$,method:"POST",data:{title:l.trim()}});for(let{name:b,key:y}of i){let x=h.getEntityRecordNonTransientEdits("postType",b,y),{content:R}=x,w=typeof R=="function"?{...x,content:R(h.getEditedEntityRecord("postType",b,y))}:x;await(0,vv.default)({path:`/wp/v2/${P$[b]}/${y}`,method:"POST",data:{...w,sp_review:v}})}await(0,vv.default)({path:`${I$}/${v}/seal`,method:"POST",data:{count:i.length}}),t.batch(()=>{for(let{name:b,key:y}of i)as.delete(b+"/"+y),o("postType",b,y)}),e(),await new Promise(b=>setTimeout(b)),await n({to:"/reviews/"+v})}catch(h){m(Bse(h,(0,fr.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,Or.jsx)(_a.Modal,{title:(0,fr.__)("Share for review","spacepress-admin"),onRequestClose:()=>{c||e()},isDismissible:!c,children:(0,Or.jsxs)("form",{className:"spacepress-share-review",onSubmit:h=>{h.preventDefault(),g()},children:[(0,Or.jsx)("p",{children:(0,fr.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,Or.jsx)("ul",{children:i.map(h=>(0,Or.jsx)("li",{children:h.title},h.name+h.key))}),s>0&&(0,Or.jsx)("p",{children:(0,fr.sprintf)((0,fr._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",s,"spacepress-admin"),s)}),u&&(0,Or.jsx)(_a.Notice,{status:"error",isDismissible:!1,children:u}),(0,Or.jsx)(_a.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,fr.__)("Name","spacepress-admin"),value:l,onChange:p,placeholder:(0,fr.__)("June programme","spacepress-admin"),disabled:c}),(0,Or.jsx)(_a.Button,{type:"submit",variant:"primary",isBusy:c,disabled:c||!i.length,children:(0,fr.__)("Share","spacepress-admin")})]})})}var yv,vv,_a,wv,$d,fr,Or,P$,I$,M$=d(()=>{"use strict";yv=a(L(),1),vv=a(br(),1),_a=a(ct(),1),wv=a(Rt(),1),$d=a(Pe(),1),fr=a(ke(),1);ga();Or=a(S(),1),P$={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},I$="/spacepress-admin/v1/reviews"});import{unlock as zse}from"@spacepress-admin/admin-toolkit";function H$(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function O$(e){let t=String(e.id);return{key:hi("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,D$.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,V$.__)("(no title)","spacepress-admin"),path:H$(e.link,e.status),saved:e.modified_gmt??""}}function F$({postType:e,postId:t},n,o){let r=n&&Wl(e),i=(0,Gd.useRegistry)(),[s,l]=(0,Ao.useState)(1),[p,c]=(0,Ao.useState)(""),f=hi(e,t),{records:u,more:m,loading:g}=(0,Gd.useSelect)(E=>{let N=[];if(!r)return{records:N,more:!1,loading:!1};let I=E(Kf.store),M=A=>["postType","page",A],C=x2,P=!1;for(let A=1;A<=s;A++)C={...x2,page:A,...p&&{search:p}},N.push(...I.getEntityRecords(...M(C))??[]),P||=!I.hasFinishedResolution("getEntityRecords",M(C));let T=new Set(N.map(({id:A})=>A));for(let A of[f,...o]){let V=A.startsWith("page/")?Number(A.slice(5)):0,j=V&&!T.has(V)&&I.getEntityRecord("postType","page",V);j&&N.push(j)}let O=zse(I).getEntityRecordsPermissions("postType","page",N.map(({id:A})=>A));return{records:N.filter((A,V)=>O[V]?.update),more:(I.getEntityRecordsTotalPages(...M(C))??1)>s,loading:P}},[r,s,p,f,o]),[{react:h,unused:v},b]=(0,Ao.useState)({react:[],unused:[]}),[y,x]=(0,Ao.useState)(0);(0,Ao.useEffect)(()=>{if(!r)return;let E=new AbortController;return(0,y2.default)({path:"/spacepress-admin/v1/pages",signal:E.signal}).then(({react:N,unused:I})=>b({react:N,unused:I}),()=>{}),()=>E.abort()},[r,y]);let R=(0,Gd.useSelect)(E=>{let N=Wl(e)&&E(Kf.store).getEntityRecord("postType",e,t);return N&&"modified_gmt"in N?String(N.modified_gmt):""},[e,t]),w=(0,Ao.useMemo)(()=>{let E=[];for(let N of u)v.includes(N.id)||E.push(O$(N));for(let{path:N,title:I,id:M,link:C}of h)E.push({key:M===null?"route:"+N:hi(_v,M),postType:_v,id:M===null?null:String(M),title:I,link:C,path:H$(C,"publish"),status:"publish",saved:""});return E.map(N=>N.key===f&&R?{...N,saved:R}:N).sort(Use)},[u,h,v,f,R]),_=(0,Ao.useCallback)(async E=>{if(E.id!==null)return{postType:E.postType,postId:E.id};let N=h.find(({link:M})=>M===E.link)?.path,I=await(0,y2.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:N}});return x(M=>M+1),{postType:I.postType,postId:String(I.id)}},[h]),k=(0,Ao.useCallback)(async E=>{let N=P=>P.path!==null&&A$(P.path)===A$(E),I=w.find(N),M=E.split("/").filter(Boolean).pop();return I||!M?I:(await i.resolveSelect(Kf.store).getEntityRecords("postType","page",{...x2,slug:M}))?.map(O$).find(N)},[w,i]);return{pages:w,resolve:_,find:k,loading:g,more:m,loadMore:()=>l(E=>E+1),search:(0,L$.useDebounce)(E=>{c(E),l(1)},250)}}function B$(){let e=(0,Gd.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(Kf.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?hi(_v,s):hi(r,i))}return Array.from(n).sort().join("|")},[]);return(0,Ao.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var Ao,y2,Kf,Gd,L$,D$,V$,_v,Wl,jse,x2,A$,Use,v2=d(()=>{"use strict";Ao=a(L(),1),y2=a(br(),1),Kf=a(Rt(),1),Gd=a(Pe(),1),L$=a(ko(),1),D$=a(Cy(),1),V$=a(ke(),1);ga();_v="sp_tsx_page",Wl=e=>e==="page"||e===_v,jse=50,x2={per_page:jse,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};A$=e=>e.replace(/\/*$/,"/"),Use=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as Wse}from"@wordpress/route";import{errorMessage as $se,useRouter as Gse}from"@spacepress-admin/admin-toolkit";function qse(e,t,n){let o=(0,$l.useRegistry)(),r=(0,Lr.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,Lr.useEffect)(()=>{if(!e)return;let i=o.select(Xf.store),s=(c,f)=>Object.keys({...c,...f}).every(u=>c[u]===f[u]||typeof c[u]=="function"&&typeof f[u]=="string"),l=({name:c,id:f})=>{let{selection:u,...m}=i.getEntityRecordEdits("postType",c,f)??{};return{edits:m,saved:i.getRawEntityRecord("postType",c,f)}};for(let c of as.values())Object.assign(c,l(c.record));let p=()=>{for(let{kind:c,name:f,key:u}of i.__experimentalGetDirtyEntityRecords()){if(c!=="postType"||u===void 0||$$(f)||as.has(f+"/"+u))continue;let m={name:f,id:u},g=l(m);as.set(f+"/"+u,{record:m,...g,base:z$(g.saved)})}for(let c of as.values()){let{edits:f,saved:u}=c,m=l(c.record),g=i.isSavingEntityRecord("postType",c.record.name,c.record.id);if(Object.assign(c,m),(g||!i.hasEditsForEntityRecord("postType",c.record.name,c.record.id))&&(c.base=z$(m.saved)),!(s(f,m.edits)||u!==m.saved||g)&&!r.current.isShown(c.record))return r.current.onStep(c.record)}};return p(),o.subscribe(p,Xf.store)},[e,o])}function G$(e,t,n,o,r){let{postType:i,postId:s}=e,l=!o&&Wl(i),p=B$(),c=F$(e,l,p),{pages:f,resolve:u}=c,[m,g]=(0,Lr.useState)(null),h=(0,$l.useRegistry)(),v=Gse(),b=Wse(),{createErrorNotice:y,createInfoNotice:x}=(0,$l.useDispatch)(W$.store),R=hi(i,s),w=(0,Lr.useCallback)(async I=>{let M=r(I.postType,I.postId);SU(v.state.location.pathname,v.buildLocation({to:M}).pathname),await b({to:M,viewTransition:!1})},[r,b,v]),_=(0,Lr.useCallback)(async I=>{if(I.key!==R){g(I.key);try{await w(await u(I))}catch(M){y($se(M,(0,Zf.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{g(null)}}},[R,w,u,y]),k=(0,Lr.useCallback)(()=>{let I=h.select(Xf.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return IU(R,I);let M=h.select(U$.store);NU(R,t,I,C=>{let P=M.getBlockAttributes(C)?.url;return typeof P=="string"?P:void 0})},[t,R,i,s,n,h]);(0,Lr.useEffect)(()=>l?kU(k):void 0,[l,k]);let E=({name:I,id:M})=>{if(I!=="sp_tsx_text")return Wl(I)?{postType:I,postId:String(M)}:null;let C=window.spComponentText?.page?.(Number(M));return C?{postType:"sp_tsx_page",postId:String(C)}:null},N=(0,$l.useSelect)(I=>{let M=l&&I(Xf.store).getEntityRecord("postType",i,s);return M&&typeof M=="object"&&"tsxShared"in M&&Array.isArray(M.tsxShared)?M.tsxShared:void 0},[l,i,s]);return qse(l,I=>{if(I.name==="sp_tsx_text"&&N?.some(({id:C})=>C===Number(I.id)))return!0;let M=E(I);return!M||hi(M.postType,M.postId)===R},I=>{let M=E(I);if(!M)return;let C=f.find(P=>P.key===hi(M.postType,M.postId))?.title;w(M).then(()=>{C&&x((0,Zf.sprintf)((0,Zf.__)("Showing the change on %s","spacepress-admin"),C),{type:"snackbar",id:"sp-undo-page"})})}),{...c,enabled:l,unsaved:p,key:R,opening:m,open:_,capture:k}}var Lr,j$,U$,Xf,$l,Zf,W$,z$,$$,q$=d(()=>{"use strict";Lr=a(L(),1),j$=a(br(),1),U$=a(No(),1),Xf=a(Rt(),1),$l=a(Pe(),1),Zf=a(ke(),1),W$=a(Tr(),1);v2();ga();z$=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0,$$=e=>{let t=window._wpCollaborationDisabledPostTypes;return!!window.__experimentalEnableRealTimeCollaboration&&!(Array.isArray(t)&&t.includes(e))};j$.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!$$("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&as.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});function qd(e,t,n){let[o,...r]=t,i={...e},s=r.length?qd(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function Y$(e){let n=Object.values((0,Oo.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,Oo.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,Oo.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,Oo.hasBlockSupport)(e,"typography.textAlign"),color:(0,Oo.hasBlockSupport)(e,"color")&&(0,Oo.hasBlockSupport)(e,"color.text",!0),background:(0,Oo.hasBlockSupport)(e,"color")&&(0,Oo.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,Oo.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,Oo.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:w2(e,"spacing.padding","top"),sides:w2(e,"spacing.padding","left"),gap:w2(e,"spacing.margin","bottom")}}function K$(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=S2.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function R2(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=l=>n.getActiveFormat({...o,start:r,end:i},l);return{active:s,toggle:(l,p)=>n.toHTMLString({value:!p&&s(l)?n.removeFormat(o,l,r,i):n.applyFormat(o,{type:l,...p&&{attributes:p}},r,i)})}}var Oo,Jf,w2,_2,xs,S2,X$=d(()=>{"use strict";Oo=a(ms(),1);Jf=(e,t)=>t.reduce((n,o)=>n?.[o],e),w2=(e,t,n)=>{let o=(0,Oo.hasBlockSupport)(e,t)&&Jf(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};_2=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,xs={bold:"core/bold",italic:"core/italic",link:"core/link"},S2=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function Qf(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function J$(e){let t=e.ownerDocument.defaultView,n=new Map,o=(l,p)=>{l&&n.set(l,(n.get(l)??0)+p)};for(let l of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,Yse)){let p=l.getBoundingClientRect();if(!p.width||!p.height||!t||l.closest(Kse))continue;let c=t.getComputedStyle(l);o(Qf(c.backgroundColor),Math.sqrt(p.width*p.height)),Array.from(l.childNodes).some(f=>f.nodeType===Node.TEXT_NODE&&f.nodeValue?.trim())&&o(Qf(c.color),parseFloat(c.fontSize)*8)}for(let l of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let p of l.sheet?.cssRules??[])for(let[c]of p.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(c.startsWith("#")?c.toLowerCase():Qf(c),1)}catch{}let r=(l,p)=>[1,3,5].every(c=>Math.abs(parseInt(l.slice(c,c+2),16)-parseInt(p.slice(c,c+2),16))<10),i=[];for(let[l]of Array.from(n).sort((p,c)=>c[1]-p[1]))i.some(p=>r(p,l))||i.push(l);let s=i.slice(0,Z$);return s.includes("#ffffff")||s.splice(Z$-1,1,"#ffffff"),s}function k2({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,Sa.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,Sa.jsx)("button",{type:"button",className:"is-none","aria-label":(0,C2.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,Sa.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,Sa.jsx)(Sv.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:l})=>(0,Sa.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,C2.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:l}),renderContent:()=>(0,Sa.jsx)(Sv.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var Sv,C2,Sa,Yse,Kse,Z$,Q$=d(()=>{"use strict";Sv=a(ct(),1),C2=a(ke(),1),Sa=a(S(),1),Yse=400,Kse='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',Z$=5});function Ra({label:e,children:t}){return(0,se.jsxs)("div",{className:"studio-row",children:[(0,se.jsx)("span",{"aria-hidden":"true",children:e}),(0,se.jsx)("div",{children:t})]})}function em({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,Hn.useState)(null),l=Math.max(o,t),p=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,se.jsx)(Ra,{label:e,children:(0,se.jsxs)("div",{className:"studio-length",children:[(0,se.jsx)("input",{type:"range","aria-label":e,min:n,max:l,value:t,style:{"--at":(t-n)/(l-n||1)},onChange:c=>r(Number(c.target.value))}),(0,se.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,Te.__)("pixels","spacepress-admin"),value:i??String(t),onChange:c=>s(c.target.value),onBlur:p,onKeyDown:c=>{c.key==="Enter"&&p()}})]})})}function Zse({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,Gl.useSelect)(g=>{let h=g(Dr.store).getSelectionStart(),v=g(Dr.store).getSelectionEnd();return h.clientId===e&&v.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&v.offset!==void 0?{start:Math.min(h.offset,v.offset),end:Math.max(h.offset,v.offset)}:null},[e,r]),[s,l]=(0,Hn.useState)(null),p=String(n[r]??""),c=R2(p,i);if(!c||!tG(t,r))return null;let f=t==="core/button",u=f?String(n.url??""):c.active(xs.link)?.attributes?.url??"",m=g=>{if(f)return o({url:g});let h=R2(p,s);g?o({[r]:h.toggle(xs.link,{url:g})}):h.active(xs.link)&&o({[r]:h.toggle(xs.link)})};return(0,se.jsx)(Ra,{label:(0,Te.__)("Words","spacepress-admin"),children:(0,se.jsxs)("div",{role:"group","aria-label":(0,Te.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:g=>g.preventDefault(),children:[(0,se.jsx)("button",{type:"button","aria-label":(0,Te.__)("Bold","spacepress-admin"),"aria-pressed":!!c.active(xs.bold),onClick:()=>o({[r]:c.toggle(xs.bold)}),children:(0,se.jsx)(Ci.Icon,{icon:BS,size:18})}),(0,se.jsx)("button",{type:"button","aria-label":(0,Te.__)("Italic","spacepress-admin"),"aria-pressed":!!c.active(xs.italic),onClick:()=>o({[r]:c.toggle(xs.italic)}),children:(0,se.jsx)(Ci.Icon,{icon:zS,size:18})}),(0,se.jsx)(Ci.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:g=>{g&&l(i)},renderToggle:({isOpen:g,onToggle:h})=>(0,se.jsx)("button",{type:"button","aria-label":(0,Te.__)("Link","spacepress-admin"),"aria-pressed":!!u,"aria-expanded":g,onClick:h,children:(0,se.jsx)(Ci.Icon,{icon:Ou,size:17})}),renderContent:({onClose:g})=>(0,se.jsx)(Dr.LinkControl,{value:u?{url:u}:void 0,settings:[],forceIsEditingLink:!u,onChange:h=>{m(h?.url??void 0),g()},onRemove:()=>{m(void 0),g()}})})]})})}function Jse({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=tG(e,o)&&K$(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,se.jsx)(Ra,{label:(0,Te.__)("Icon","spacepress-admin"),children:(0,se.jsxs)("div",{className:"studio-pair is-small",children:[(0,se.jsx)(Ci.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:l})=>(0,se.jsx)("button",{type:"button",className:"studio-action","aria-label":r.current?(0,Te.__)("Change icon","spacepress-admin"):(0,Te.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:l,children:r.current??(0,Te.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,se.jsx)("div",{className:"studio-symbols",children:S2.map(l=>(0,se.jsx)("button",{type:"button",className:"studio-action","aria-pressed":r.current===l,onClick:()=>{i(l),s()},children:l},l))})}),r.current&&(0,se.jsx)("button",{type:"button",className:"studio-action","aria-label":(0,Te.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,Te.__)("Remove","spacepress-admin")})]})})}function Qse({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,Gl.useDispatch)(Dr.store),l=C=>void s(e,C),p=(0,Hn.useMemo)(()=>Y$(t),[t]),[c,f]=(0,Hn.useState)([]);(0,Hn.useEffect)(()=>f(J$(o)),[o,e]);let[u,m]=(0,Hn.useState)({}),{style:g}=n;(0,Hn.useEffect)(()=>{let C=()=>{let T=o.querySelector(`[data-block="${e}"]`),O=o.ownerDocument.defaultView;if(!T||!O)return;let A=O.getComputedStyle(_2(T,t)),V=O.getComputedStyle(t==="core/image"||t==="core/button"?T:_2(T,t));m({size:A.fontSize,weight:A.fontWeight,align:A.textAlign,color:A.color,background:A.backgroundColor,corners:A.borderTopLeftRadius,vertical:A.paddingTop,sides:A.paddingLeft,gap:V.marginBottom})};C();let P=setTimeout(C,120);return()=>clearTimeout(P)},[o,e,t,n,r]);let h=(...C)=>l({style:C.reduce((P,[T,O])=>qd(P,T,O),g)}),v=C=>Math.max(0,Math.round(parseFloat(C??"")||0)),b=(...C)=>P=>h(...C.map(T=>[T,P+"px"])),y=(C,P)=>{let T=Jf(g,C);return typeof T=="string"&&/^#[\da-f]{6}$/i.test(T)?T.toLowerCase():Qf(P??"")},x=(C,P,T)=>l({[P]:void 0,style:qd(g,["color",C],T)}),R=Number(u.weight)<450?"400":Number(u.weight)<600?"500":"700",w=u.align==="center"?"center":u.align==="right"||u.align==="end"?"right":"left",_=Jf(g,["background","backgroundImage"]),k=!!g||!!n.textColor||!!n.backgroundColor||!!n.fontSize,E=p.align&&(0,se.jsx)(Ra,{label:(0,Te.__)("Align","spacepress-admin"),children:(0,se.jsx)(Fl,{label:(0,Te.__)("Align","spacepress-admin"),value:w,onChange:C=>h([["typography","textAlign"],C]),options:[{value:"left",label:(0,Te.__)("Left","spacepress-admin"),content:(0,se.jsx)(Ci.Icon,{icon:K_,size:18})},{value:"center",label:(0,Te.__)("Center","spacepress-admin"),content:(0,se.jsx)(Ci.Icon,{icon:q_,size:18})},{value:"right",label:(0,Te.__)("Right","spacepress-admin"),content:(0,se.jsx)(Ci.Icon,{icon:Z_,size:18})}]})}),N=p.color&&(0,se.jsx)(Ra,{label:(0,Te.__)("Color","spacepress-admin"),children:(0,se.jsx)(k2,{label:(0,Te.__)("Color","spacepress-admin"),value:y(["color","text"],u.color),colors:c,onChange:C=>x("text","textColor",C)})}),{text:I}=p,M=p.align||p.color||p.background||p.picture||p.corners||p.vertical||p.sides;return(0,se.jsxs)(se.Fragment,{children:[I&&(0,se.jsxs)("div",{className:"studio-group",children:[p.size&&(0,se.jsx)(em,{label:(0,Te.__)("Size","spacepress-admin"),min:10,max:120,value:v(u.size),onChange:C=>l({fontSize:void 0,style:qd(g,["typography","fontSize"],C+"px")})}),p.weight&&(0,se.jsx)(Ra,{label:(0,Te.__)("Weight","spacepress-admin"),children:(0,se.jsx)(Fl,{label:(0,Te.__)("Weight","spacepress-admin"),value:R,onChange:C=>h([["typography","fontWeight"],C]),options:[{value:"400",label:(0,Te.__)("Regular","spacepress-admin"),content:(0,se.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,Te.__)("Medium","spacepress-admin"),content:(0,se.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,Te.__)("Bold weight","spacepress-admin"),content:(0,se.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),E,(0,se.jsx)(Zse,{clientId:e,name:t,attributes:n,update:l}),N,(0,se.jsx)(Jse,{name:t,attributes:n,update:l})]}),M&&(0,se.jsxs)("div",{className:"studio-group",children:[p.background&&(0,se.jsx)(Ra,{label:(0,Te.__)("Background","spacepress-admin"),children:(0,se.jsx)(k2,{none:!0,label:(0,Te.__)("Background","spacepress-admin"),value:y(["color","background"],u.background),colors:c,onChange:C=>x("background","backgroundColor",C)})}),p.picture&&(0,se.jsx)(Ra,{label:(0,Te.__)("Picture","spacepress-admin"),children:(0,se.jsxs)("div",{className:"studio-pair is-small",children:[(0,se.jsx)("button",{type:"button",className:"studio-action",onClick:i,children:_?.url?(0,Te.__)("Replace","spacepress-admin"):(0,Te.__)("Add","spacepress-admin")}),_?.url&&(0,se.jsx)("button",{type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,Te.__)("Remove","spacepress-admin")})]})}),!I&&N,!I&&E,p.corners&&(0,se.jsx)(em,{label:(0,Te.__)("Corners","spacepress-admin"),max:60,value:v(u.corners),onChange:b(["border","radius"])}),p.vertical&&(0,se.jsx)(em,{label:(0,Te.__)("Top, bottom","spacepress-admin"),max:160,value:v(u.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),p.sides&&(0,se.jsx)(em,{label:(0,Te.__)("Sides","spacepress-admin"),max:160,value:v(u.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),p.gap&&(0,se.jsx)("div",{className:"studio-group",children:(0,se.jsx)(em,{label:(0,Te.__)("Gap below","spacepress-admin"),max:200,value:v(u.gap),onChange:b(["spacing","margin","bottom"])})}),k&&(I||M||p.gap)&&(0,se.jsx)("div",{className:"studio-group",children:(0,se.jsx)("button",{type:"button",className:"studio-reset",onClick:()=>l({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,Te.__)("Reset Style","spacepress-admin")})})]})}function nG({body:e,height:t,locked:n,field:o,narrow:r}){let{selectBlock:i,clearSelectedBlock:s,moveBlocksUp:l,moveBlocksDown:p,duplicateBlocks:c,removeBlock:f,updateBlockAttributes:u}=(0,Gl.useDispatch)(Dr.store),m=(0,Gl.useSelect)(C=>{let P=C(Dr.store),T=P.getSelectedBlockClientId(),O=T&&P.getBlock(T);if(!O)return null;let A=P.getBlockRootClientId(T),V=P.getBlockOrder(A??""),j=V.indexOf(T),B=P.getBlockEditingMode(T)==="default";return{clientId:T,block:O,free:B,up:B&&j>0&&P.canMoveBlock(T),down:B&&j<V.length-1&&P.canMoveBlock(T),remove:B&&P.canRemoveBlock(T),duplicate:B&&(0,tm.hasBlockSupport)(O.name,"multiple",!0)&&P.canInsertBlockType(O.name,A??void 0)}},[]),g=m?.clientId,h=(0,Gl.useSelect)(C=>{let P=C(Dr.store);return g?P.getBlockParents(g).map(T=>T+"|"+P.getBlockName(T)).join(" "):""},[g]),[v,b]=(0,Hn.useState)(!1),[y,x]=(0,Hn.useState)(!r),{setWhole:R}=Jn();if((0,Hn.useEffect)(()=>()=>R(!1),[g,R]),(0,Hn.useEffect)(()=>b(!1),[g]),(0,Hn.useEffect)(()=>{o&&x(!0)},[o]),(0,Hn.useEffect)(()=>{let C=e.ownerDocument.defaultView?.frameElement,P=document.querySelector(".studio-stage");if(!g||!C||!P)return;let T=r?P.parentElement?.querySelector(".studio-inspector"):null,O=()=>{let j=e.querySelector(`[data-block="${g}"]`)?.getBoundingClientRect();if(!j)return;let B=T?.getBoundingClientRect().top,H=C.getBoundingClientRect(),F=H.width/(C.offsetWidth||1),U=r?104:62,W=(B??P.getBoundingClientRect().bottom)-U-24,$=H.top+j.top*F,z=Math.min(j.height*F,W);if(Math.min($+z,U+W)-Math.max($,U)>=z-2)return;let J=r||window.matchMedia("(prefers-reduced-motion: reduce)").matches;P.scrollBy({top:$<U?$-U:$+z-U-W,behavior:J?"instant":"smooth"})},A=new ResizeObserver(O);T&&A.observe(T);let V=requestAnimationFrame(O);return()=>{cancelAnimationFrame(V),A.disconnect()}},[e,g,y,o,r]),!m)return null;let{block:w}=m,{name:_}=w,k=w.attributes,E=h.split(" ").filter(Boolean).map(C=>C.split("|")),N=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,_),I=({id:C,url:P,alt:T})=>{u(w.clientId,_==="core/image"?{id:C,url:P,alt:String(k.alt||T)}:{style:qd(k.style,["background","backgroundImage"],{id:C,url:P,source:"file"})})},M=_==="core/image"?k.url:Jf(k.style,["background","backgroundImage"])?.url;return(0,se.jsx)("aside",{className:"studio-panel studio-inspector","data-open":y||void 0,"aria-label":(0,Te.__)("Selected block","spacepress-admin"),children:v?(0,se.jsx)(Jy,{value:M,choose:I,back:()=>b(!1)}):(0,se.jsxs)(se.Fragment,{children:[(0,se.jsxs)("div",{className:"studio-trail",children:[(0,se.jsx)("nav",{"aria-label":(0,Te.__)("Where the block is","spacepress-admin"),children:(0,se.jsx)("ol",{children:[(0,se.jsx)("button",{type:"button",onClick:()=>void s(),children:(0,Te.__)("Content","spacepress-admin")},"page"),...E.map(([C,P])=>(0,se.jsx)("button",{type:"button",onClick:()=>void i(C,null),children:Yd(P,C===E[0][0])},C)),...o?[(0,se.jsx)("button",{type:"button",onClick:()=>R(!0),children:Yd(_,!E.length)},"block"),o]:[Yd(_,!E.length)]].slice(-3).map((C,P,T)=>(0,se.jsx)("li",{"aria-current":P===T.length-1?"true":void 0,children:C},P))})}),r&&(0,se.jsx)(mt,{icon:Eo,className:"studio-sheet-toggle",label:y?(0,Te.__)("Hide settings","spacepress-admin"):(0,Te.__)("Show settings","spacepress-admin"),"aria-expanded":y,onClick:()=>x(!y)})]}),!n&&(m.up||m.down||m.remove||m.duplicate)&&(0,se.jsxs)("div",{role:"group","aria-label":(0,Te.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[(0,se.jsx)(mt,{icon:er,label:(0,Te.__)("Move up","spacepress-admin"),disabled:!m.up,onClick:()=>void l([w.clientId],eG(E))}),(0,se.jsx)(mt,{icon:ii,label:(0,Te.__)("Move down","spacepress-admin"),disabled:!m.down,onClick:()=>void p([w.clientId],eG(E))}),(0,se.jsx)(mt,{icon:qi,label:(0,Te.__)("Duplicate","spacepress-admin"),disabled:!m.duplicate,onClick:()=>void c([w.clientId])}),(0,se.jsx)(mt,{icon:gl,label:(0,Te.__)("Remove","spacepress-admin"),disabled:!m.remove,onClick:()=>void f(w.clientId)})]}),(0,se.jsxs)("div",{className:"studio-settings",children:[_==="core/image"&&(0,se.jsx)("div",{className:"studio-group",children:(0,se.jsx)(Gf,{url:k.url,alt:k.alt,replace:()=>b(!0),remove:()=>void u(w.clientId,{id:void 0,url:void 0,alt:""}),describe:C=>void u(w.clientId,{alt:C})})}),N&&(0,se.jsx)("div",{className:"studio-group studio-fields",children:(0,se.jsx)(Dr.InspectorControls.Slot,{})}),m.free&&!n&&!o&&(0,se.jsx)(Qse,{clientId:w.clientId,name:_,attributes:k,body:e,height:t,choosePicture:()=>b(!0)},w.clientId)]})]})})}var Hn,Dr,tm,Ci,Gl,Te,se,Xse,Yd,tG,eG,E2=d(()=>{"use strict";Hn=a(L(),1),Dr=a(No(),1),tm=a(ms(),1),Ci=a(ct(),1),Gl=a(Pe(),1),Te=a(ke(),1);Ue();X$();Q$();ps();t2();us();se=a(S(),1),Xse={"core/paragraph":()=>(0,Te.__)("Text","spacepress-admin"),"core/image":()=>(0,Te.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,Te.__)("Buttons","spacepress-admin")},Yd=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,Te.__)("Section","spacepress-admin"):Xse[e]?.()??(0,tm.getBlockType)(e)?.title??e;tG=(e,t)=>(0,tm.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";eG=e=>e.at(-1)?.[0]??""});function tae(e,t,n){let[o,r]=(0,ki.useState)(null),i=(0,Ei.useSelect)(s=>t?s(ql.store).getBlocks():null,[t]);return(0,ki.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let l=()=>{let{left:f,top:u,width:m,height:g}=s.getBoundingClientRect();r(h=>h&&h.x===f&&h.y===u&&h.width===m&&h.height===g?h:{x:f,y:u,width:m,height:g})};l();let p=setTimeout(l,260),c=new(e.ownerDocument.defaultView??window).ResizeObserver(l);return c.observe(s),()=>{clearTimeout(p),c.disconnect()}},[e,t,n,i]),o}function nae(e,t){let n=e.ownerDocument,o=performance.now()+1200,r=0,i=()=>{r=3};window.addEventListener("pointerdown",i,{capture:!0,once:!0}),n.addEventListener("pointerdown",i,{capture:!0,once:!0});let s=()=>{let l=e.querySelector(`[data-block="${t}"]`),p=l?.isContentEditable?l:l?.querySelector('[contenteditable="true"]');p&&document.activeElement===n.defaultView?.frameElement&&p.contains(n.getSelection()?.anchorNode??null)?r++:p&&r<3&&(r=0,n.defaultView?.focus(),p.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(p,0,p,0)),r<3&&performance.now()<o?requestAnimationFrame(s):(window.removeEventListener("pointerdown",i,!0),n.removeEventListener("pointerdown",i,!0))};requestAnimationFrame(s)}function oae({body:e,clientId:t,close:n}){let o=(0,Ei.useSelect)(ql.store),{insertBlock:r}=(0,Ei.useDispatch)(ql.store),i=o.getBlockRootClientId(t)??"",s=c=>!!(0,ys.getBlockType)(c)&&o.canInsertBlockType(c==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":c,i),l=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function p(c){n();let f=window.spContentBlocks?.[c],u=c==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,ys.createBlock)("core/buttons",{},[(0,ys.createBlock)("core/button")]):c==="core/group"?(0,ys.createBlock)(c,{layout:{type:"default"}},[(0,ys.createBlock)("core/heading"),(0,ys.createBlock)("core/paragraph")]):(0,ys.createBlock)(c,f&&window.spInline?.empty({...f,kind:"object"}));r(u,o.getBlockIndex(t)+1,i,!0,0),nae(e,u.innerBlocks[0]?.clientId??u.clientId)}return(0,Kt.jsxs)(Lo.NavigableMenu,{role:"menu","aria-label":(0,Vr.__)("Add below","spacepress-admin"),children:[(0,Kt.jsx)(Lo.MenuGroup,{children:eae.filter(({name:c,top:f})=>s(c)&&(!f||!i)).map(({name:c,label:f,icon:u})=>(0,Kt.jsx)(Lo.MenuItem,{icon:u,iconPosition:"left",onClick:()=>p(c),children:f()},c))}),l.length>0&&(0,Kt.jsx)(Lo.MenuGroup,{label:(0,Vr.__)("Sections of this Space","spacepress-admin"),children:l.map(c=>(0,Kt.jsx)(Lo.MenuItem,{onClick:()=>p(c),children:Yd(c)},c))})]})}function rae(e,t,n,o){let r=m=>t.querySelector(`[data-block="${m}"]`)?.getBoundingClientRect(),i=e.getBlockName(n)??"";if(e.getBlockRootClientId(n)===""&&(i==="core/group"||Object.hasOwn(window.spContentBlocks??{},i))){let m=e.getBlockOrder(),g=m.find(v=>{let b=r(v);return b&&o<b.top+b.height/2}),h=g?{target:g,position:"before"}:{target:m[m.length-1],position:"after"};return Vd(e,h.target,n,h.position)?h:null}if(!e.isBlockInsertionPointVisible())return null;let{rootClientId:s="",index:l=0,operation:p}=e.getBlockInsertionPoint(),c=e.getBlockOrder(s),f=p==="group"?r(c[l]):void 0,u=c.length?f?{target:c[l],position:o<f.top+f.height/2?"before":"after"}:c[l]?{target:c[l],position:"before"}:{target:c[c.length-1],position:"after"}:{target:s,position:"inside"};return u.target&&Vd(e,u.target,n,u.position)?u:null}function iae({body:e,index:t,drop:n}){let o=e.querySelector(`[data-block="${n.target}"]`)?.getBoundingClientRect();if(!o)return null;let r=n.position==="before"?o.top-6:n.position==="after"?o.bottom+6:o.top+o.height/2;return(0,Kt.jsx)("div",{className:"studio-drop",style:oG(t,{x:o.left,y:Math.max(2,r),width:o.width,height:0})})}function sae({body:e,index:t,clientId:n,label:o}){let r=(0,Ei.useRegistry)(),i=(0,Ei.useSelect)(ql.store),{startDraggingBlocks:s,stopDraggingBlocks:l,hideInsertionPoint:p,moveBlocksToPosition:c,selectBlock:f}=(0,Ei.useDispatch)(ql.store),[u,m]=(0,ki.useState)(!1),[g,h]=(0,ki.useState)(null),v=(0,ki.useRef)(null),b=(0,ki.useRef)(null);(0,ki.useEffect)(()=>{if(!u)return;let x=document.querySelector(".studio-stage"),R=e.ownerDocument,w=R.defaultView?.frameElement,_=0,k=requestAnimationFrame(function P(){_&&x?.scrollBy(0,_),k=requestAnimationFrame(P)}),E=(P,T)=>{let{clientX:O,clientY:A}=P;if(T&&w){let B=w.getBoundingClientRect(),H=B.width/w.offsetWidth,F=rae(i,e,n,A);(F?.target!==b.current?.target||F?.position!==b.current?.position)&&h(F),b.current=F,O=B.left+O*H,A=B.top+A*H}v.current&&(v.current.style.transform=`translate(${O}px, ${A}px)`);let{top:V=0,bottom:j=0}=x?.getBoundingClientRect()??{};_=A<V+70?-9:A>j-50?9:0},N=P=>{P.preventDefault(),P.stopImmediatePropagation();let T=b.current,O=T&&Vd(i,T.target,n,T.position);I(),O&&(c([n],i.getBlockRootClientId(n)??"",O.root,O.index),f(n,null))},I=()=>{r.batch(()=>{l(),p()}),m(!1),h(null),b.current=null},M=P=>E(P,!0),C=P=>{P.target!==w&&E(P,!1)};return R.addEventListener("dragover",M,!0),window.addEventListener("dragover",C,!0),R.addEventListener("drop",N,!0),window.addEventListener("dragend",I),()=>{cancelAnimationFrame(k),R.removeEventListener("dragover",M,!0),window.removeEventListener("dragover",C,!0),R.removeEventListener("drop",N,!0),window.removeEventListener("dragend",I)}},[u,e,i,n,r,l,p,c,f]);function y(x){x.dataTransfer.setData("wp-blocks",JSON.stringify({type:"block",srcClientIds:[n],srcRootClientId:i.getBlockRootClientId(n)??""})),x.dataTransfer.effectAllowed="move",x.dataTransfer.setDragImage(new Image,0,0),requestAnimationFrame(()=>{s([n]),m(!0)})}return(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("button",{type:"button",draggable:!0,"aria-label":(0,Vr.__)("Drag to move","spacepress-admin"),onDragStart:y,children:(0,Kt.jsx)(Lo.Icon,{icon:AS,size:16})}),u&&(0,T2.createPortal)((0,Kt.jsx)("div",{ref:v,className:"studio-chip",children:o}),document.querySelector(".studio")??document.body),g&&(0,T2.createPortal)((0,Kt.jsx)(iae,{body:e,index:t,drop:g}),document.querySelector(".studio-row-of-pages")??document.body)]})}function rG({body:e,index:t,height:n}){let{clientId:o,root:r,name:i,movable:s,addable:l}=(0,Ei.useSelect)(f=>{let u=f(ql.store),m=u.getSelectedBlockClientId(),g=!!m&&u.getBlockEditingMode(m)==="default",h=m?u.getBlockRootClientId(m):null;return{clientId:m,root:h,name:m?u.getBlockName(m):null,movable:g&&u.canMoveBlock(m),addable:g&&u.hasInserterItems(h??void 0)}},[]),p=tae(e,o,n);if(!o||!p||!s&&!l)return null;let c=Yd(i,r==="");return(0,Kt.jsxs)("div",{role:"toolbar","aria-label":c,className:"studio-block-tools",style:oG(t,p),children:[l&&(0,Kt.jsx)(Lo.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:f,onToggle:u})=>(0,Kt.jsx)("button",{type:"button","aria-label":(0,Vr.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":f,onClick:u,children:(0,Kt.jsx)(Lo.Icon,{icon:ul,size:16})}),renderContent:({onClose:f})=>(0,Kt.jsx)(oae,{body:e,clientId:o,close:f})}),s&&(0,Kt.jsx)(sae,{body:e,index:t,clientId:o,label:c},o)]})}var ki,T2,ql,ys,Lo,Ei,Vr,Kt,oG,eae,iG=d(()=>{"use strict";ki=a(L(),1),T2=a(hr(),1),ql=a(No(),1),ys=a(ms(),1),Lo=a(ct(),1),Ei=a(Pe(),1),Vr=a(ke(),1);Ue();d2();E2();us();Kt=a(S(),1),oG=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height}),eae=[{name:"core/heading",label:()=>(0,Vr.__)("Heading","spacepress-admin"),icon:NW,top:!1},{name:"core/paragraph",label:()=>(0,Vr.__)("Text","spacepress-admin"),icon:MW,top:!1},{name:"core/button",label:()=>(0,Vr.__)("Button","spacepress-admin"),icon:dS,top:!1},{name:"core/image",label:()=>(0,Vr.__)("Picture","spacepress-admin"),icon:Ki,top:!1},{name:"core/group",label:()=>(0,Vr.__)("Section","spacepress-admin"),icon:AR,top:!0},{name:"core/icon",label:()=>(0,Vr.__)("Icon","spacepress-admin"),icon:od,top:!1}]});function Rv(){return(0,aG.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,sG.__)("Unsaved changes","spacepress-admin")})}function aae(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function Cv({page:e,copy:t,onLoad:n,...o}){let r=t&&"html"in t;return(0,lG.createElement)("iframe",{...o,key:r?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...r?{srcDoc:t.html}:{src:aae(e,t)},onLoad:i=>n?.(i.currentTarget)})}var sG,aG,lG,kv=d(()=>{"use strict";sG=a(ke(),1),aG=a(S(),1),lG=a(L(),1)});function dae(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let l=i.getPropertyValue(s);if(!l.includes("vh"))continue;let p=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,l,p)),i.setProperty(s,l.replace(cae,(c,f)=>Number(f)*Ev/100+"px"),p)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function pae(e){let t=e.contentDocument?.documentElement;if(!t)return Ev;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(lae,Math.max(120,Math.ceil(o)))}function P2(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,dae(n,i),t(pae(e))},l=()=>{r||=requestAnimationFrame(s)},p=new o.ResizeObserver(l);p.observe(n.body);let c=new WeakSet,f=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))c.has(h)||(c.add(h),p.observe(h))},u=new MutationObserver(f);u.observe(n.body,{childList:!0,subtree:!0}),f();let m=new MutationObserver(l);m.observe(n.head,{childList:!0});let g=h=>{(h.target.localName==="link"||h.target.localName==="img")&&l()};return n.addEventListener("load",g,!0),s(),()=>{cancelAnimationFrame(r),p.disconnect(),m.disconnect(),u.disconnect(),n.removeEventListener("load",g,!0);for(let h of i.reverse())h()}}function cG(e,t,n,o){let[r,i]=(0,nm.useState)(null),[s,l]=(0,nm.useState)(null);return(0,nm.useEffect)(()=>{let p=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!p)return;let c=e.ownerDocument,f=c.createElement("style");f.dataset.studio="",f.textContent=uae,c.head.append(f);let u=P2(p,b=>i(y=>y?.page===t&&y.height===b?y:{page:t,height:b})),m=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),g=()=>{h.disconnect(),clearTimeout(v),l(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{m()&&g()}),v=setTimeout(g,6e3);return m()?g():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(v),u(),f.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var nm,Ev,lae,cae,Ca,uae,I2=d(()=>{"use strict";nm=a(L(),1),Ev=640,lae=2e4,cae=/(-?\d*\.?\d+)[sld]?vh\b/g;Ca="var(--studio-line, 1.5px)",uae=`
	:root { --studio-blue: #2f62d6; --wp-admin-theme-color: #2f62d6; --wp-admin-theme-color--rgb: 47, 98, 214; }
	/* The frame is as tall as the page. A body with a height of its own must not cut the rest off. */
	html { overflow: hidden !important; }
	body.editor-styles-wrapper { overflow: visible !important; }
	/* Gutenberg's room to scroll past the last block. The page ends where a visitor sees it end. */
	body.editor-styles-wrapper::after { content: none !important; }
	.is-root-container .block-editor-block-list__block::after { box-shadow: none !important; outline: 0 !important; }
	.is-root-container .block-editor-block-list__block.is-selected {
		outline: ${Ca} solid var(--studio-blue) !important; outline-offset: calc(${Ca} * 2) !important;
	}
	.is-root-container .block-editor-block-list__block:hover:not(.is-selected, :has(.block-editor-block-list__block:hover), :has([data-sp-edit]:hover, [data-sp-edit-media]:hover, [data-sp-edit-url]:hover)) {
		outline: calc(${Ca} * .8) solid rgb(47 98 214 / .5); outline-offset: calc(${Ca} * 2);
	}
	.is-root-container [data-sp-edit]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-media]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-url]:not([data-sp-shared]):is(:hover, :focus-visible) {
		outline: calc(${Ca} * .8) solid rgb(47 98 214 / .55) !important; outline-offset: calc(${Ca} * 2) !important;
	}
	/* The page looks as visitors see it. What can be changed shows under the pointer. */
	.is-root-container :is([data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]):not(:hover, :focus-visible, [data-sp-revealed], [data-studio-chosen]) { outline-color: transparent !important; }
	/* A React page is one block, so its frame says nothing. */
	body[data-sp-editor-mode="content"] .is-root-container > .block-editor-block-list__block:only-child:is(.is-selected, :hover) { outline: 0 !important; }
	.components-resizable-box__handle { display: none !important; }
	/* Its own button to add a block, except where a page or a section has none yet. */
	.block-list-appender:not(:only-child) { display: none !important; }
	.is-root-container [data-studio-chosen] { outline: ${Ca} solid var(--studio-blue) !important; outline-offset: calc(${Ca} * 2) !important; }
	.is-root-container [data-studio-chosen][data-sp-shared] { outline-color: var(--wp-block-synced-color) !important; }
	/* The picture or text that was chosen says more than the frame of the whole section. */
	.is-root-container .is-selected:has([data-studio-chosen]) { outline: 0 !important; }
	::selection { background: rgb(47 98 214 / .22); }
`});function mae({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,pG.useDispatch)(uG.store),r=e.path===null?"":e.link,i=(0,dG.useCopyToClipboard)(r,()=>void o((0,Fn.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,At.jsxs)("div",{className:"studio-board__tools",children:[(0,At.jsx)(mt,{icon:Jc,size:16,label:(0,Fn.sprintf)((0,Fn.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,At.jsx)(mt,{ref:i,icon:Ou,size:16,label:(0,Fn.sprintf)((0,Fn.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,At.jsx)(Ti.DropdownMenu,{icon:pR,label:(0,Fn.sprintf)((0,Fn.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,At.jsxs)(Ti.MenuGroup,{children:[r&&(0,At.jsx)(Ti.MenuItem,{icon:pl,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,Fn.__)("Open live page","spacepress-admin")}),(0,At.jsx)(Ti.MenuItem,{icon:Jc,iconPosition:"left",onClick:()=>{s(),t()},children:(0,Fn.__)("Preview","spacepress-admin")}),n&&(0,At.jsx)(Ti.MenuItem,{icon:To,iconPosition:"left",onClick:()=>{s(),n()},children:(0,Fn.__)("Page settings","spacepress-admin")})]})})]})}function gae({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:l,unsaved:p,onHeight:c,open:f,preview:u,openTools:m}){let[g,h]=(0,ka.useState)(Ev),v=(0,ka.useRef)(void 0);(0,ka.useEffect)(()=>()=>v.current?.(),[]);let b=s??g;return(0,ka.useEffect)(()=>c(e.key,b),[c,e.key,b]),(0,At.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:fae(t,b),"aria-label":e.title,children:[(0,At.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,At.jsx)(Ti.Icon,{icon:ai,size:15}),(0,At.jsx)("span",{className:"studio-board__name",children:e.title}),p&&(0,At.jsx)(Rv,{}),e.path===null&&(0,At.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,Fn.__)("Scheduled","spacepress-admin"):(0,Fn.__)("Draft","spacepress-admin")}),(0,At.jsx)(mae,{page:e,preview:u,openTools:i?m:void 0})]}),(0,At.jsxs)("div",{className:"studio-board__sheet",children:[(0,At.jsx)(Cv,{page:e,copy:n,inert:"true","aria-hidden":!0,style:{width:r,height:g},onLoad:y=>{v.current?.(),v.current=P2(y,h)}}),(!i||!l)&&(0,At.jsx)("button",{type:"button",onClick:y=>{let x=y.currentTarget.getBoundingClientRect();f(y.detail?(y.clientY-x.top)/x.height*b:0)},"aria-label":(0,Fn.sprintf)((0,Fn.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function fG({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:l,onHeight:p,open:c,preview:f,openTools:u}){let{pages:m,key:g,unsaved:h}=e,v=(0,ka.useRef)(new Map),b=y=>((!i||y.key!==g||!v.current.has(y.key))&&v.current.set(y.key,l(y)),v.current.get(y.key)??null);return(0,At.jsx)(At.Fragment,{children:m.map((y,x)=>(o||y.key===g)&&(0,At.jsx)(gae,{page:y,index:o?x:0,copy:b(y),home:y.path!==null&&y.path===t,width:r,active:y.key===g,editorHeight:y.key===g?s:void 0,editable:n.editable,unsaved:h.has(y.key),onHeight:p,open:R=>c(y,x,R),preview:()=>f(y),openTools:u},y.key))})}var ka,Ti,dG,pG,Fn,uG,At,fae,mG=d(()=>{"use strict";ka=a(L(),1),Ti=a(ct(),1),dG=a(ko(),1),pG=a(Pe(),1),Fn=a(ke(),1);Ue();uG=a(Tr(),1);kv();I2();us();At=a(S(),1),fae=(e,t)=>({"--i":e,"--h":t})});import{useNavigate as hae}from"@wordpress/route";function bG({close:e}){let t=hae(),[n,o]=(0,Tv.useState)([]);return(0,Tv.useEffect)(()=>{let r=new AbortController;return(0,gG.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,N2.jsx)(Pv.MenuGroup,{label:(0,hG.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,N2.jsx)(Pv.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var Tv,gG,Pv,hG,N2,xG=d(()=>{"use strict";Tv=a(L(),1),gG=a(br(),1),Pv=a(ct(),1),hG=a(ke(),1),N2=a(S(),1)});import{useNavigate as bae}from"@wordpress/route";function A2({label:e,children:t}){return(0,Ce.jsx)(Wt.NavigableMenu,{role:"menu","aria-label":e,children:t})}function xae({versions:e,liveUrl:t}){let n=bae(),{draft:o,live:r,unsaved:i,versions:s}=e,l=o?.number??r,p=i?"unsaved":o?"saved":"live",c=l?yG(l):(0,Re.__)("Live","spacepress-admin"),f={unsaved:(0,Re.__)("Unsaved changes","spacepress-admin"),saved:(0,Re.__)("Saved, not published","spacepress-admin"),live:(0,Re.__)("What visitors see","spacepress-admin")}[p];return(0,Ce.jsxs)(Ld,{label:(0,Re.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Ce.jsx)(Wt.Dropdown,{popoverProps:{...M2,placement:"bottom-end"},renderToggle:({isOpen:u,onToggle:m})=>(0,Ce.jsxs)("button",{type:"button",className:"studio-text",onClick:m,"aria-haspopup":"true","aria-expanded":u,"aria-label":`${c}, ${f}`,children:[(0,Ce.jsx)("i",{className:"studio-status","data-state":p}),c,(0,Ce.jsx)(Wt.Icon,{icon:Eo,size:16})]}),renderContent:({onClose:u})=>(0,Ce.jsx)(A2,{label:(0,Re.__)("Page versions","spacepress-admin"),children:(0,Ce.jsxs)(Wt.MenuGroup,{label:f,children:[s.map(m=>(0,Ce.jsx)(Wt.MenuItem,{info:[m.number===r?(0,Re.__)("Live","spacepress-admin"):m.state==="published"?(0,Re.__)("Published earlier","spacepress-admin"):(0,Re.__)("Not published","spacepress-admin"),m.author,new Date(m.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})].filter(Boolean).join(", "),onClick:()=>{u(),n({to:"/reviews/"+m.id})},children:yG(m.number)},m.id)),!s.length&&(0,Ce.jsx)("p",{className:"studio-hint",children:(0,Re.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),t&&(0,Ce.jsx)(mt,{icon:ER,label:(0,Re.__)("View live page","spacepress-admin"),onClick:()=>window.open(t,"_blank","noopener")})]})}function yae({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,im.useDispatch)(om.store),{hasUndo:r,hasRedo:i}=(0,im.useSelect)(y=>({hasUndo:y(om.store).hasUndo(),hasRedo:y(om.store).hasRedo()}),[]),{unsaved:s,busy:l,draft:p,announced:c,save:f,publish:u,dismiss:m}=e,g=(0,rm.useRef)(null),h=(0,rm.useRef)(null);(0,rm.useEffect)(()=>{c&&h.current?.focus({preventScroll:!0})},[c]);let v=l==="save"?(0,Re.__)("Saving","spacepress-admin"):l==="publish"?(0,Re.__)("Publishing","spacepress-admin"):s?(0,Re.__)("Save Version","spacepress-admin"):p?(0,Re.__)("Saved","spacepress-admin"):c?(0,Re.__)("Live","spacepress-admin"):(0,Re.__)("Save Version","spacepress-admin"),b=()=>t&&window.open(t,"_blank","noopener");return(0,Ce.jsxs)("div",{ref:g,className:"studio-save",children:[(0,Ce.jsxs)(Ld,{label:(0,Re.__)("Changes","spacepress-admin"),children:[(0,Ce.jsx)(mt,{icon:WR,label:(0,Re.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Ce.jsx)(mt,{icon:CR,label:(0,Re.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Ce.jsx)("span",{className:"studio-rule"}),(0,Ce.jsxs)("div",{className:"studio-split","data-state":l||s?"on":p?"saved":c?"live":void 0,children:[(0,Ce.jsx)("button",{type:"button","aria-busy":!!l,disabled:!!l||!s&&(!!p||!c),onClick:()=>s?void f():b(),children:v}),(0,Ce.jsx)(Wt.Dropdown,{popoverProps:{...M2,placement:"bottom-end"},renderToggle:({isOpen:y,onToggle:x})=>(0,Ce.jsx)("button",{type:"button","aria-label":(0,Re.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":y,disabled:!!l,onClick:x,children:(0,Ce.jsx)(Wt.Icon,{icon:Eo,size:16})}),renderContent:({onClose:y})=>(0,Ce.jsxs)(A2,{label:(0,Re.__)("More ways to save","spacepress-admin"),children:[(0,Ce.jsx)(Wt.MenuItem,{icon:er,iconPosition:"left",disabled:!s&&!p,onClick:()=>{y(),u()},children:p&&!s?(0,Re.sprintf)((0,Re.__)("Publish Version %d","spacepress-admin"),p.number):(0,Re.__)("Save & Publish","spacepress-admin")}),(0,Ce.jsx)(Wt.MenuItem,{icon:pl,iconPosition:"left",disabled:!t,onClick:()=>{y(),b()},children:(0,Re.__)("Open Live Space","spacepress-admin")})]})})]})]}),c&&(0,Ce.jsxs)(Wt.Popover,{anchor:g.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:m,focusOnMount:!1,children:[(0,Ce.jsxs)("div",{role:"status",children:[(0,Ce.jsx)("strong",{children:(0,Re.sprintf)((0,Re.__)("Version %d is live","spacepress-admin"),c.number)}),(0,Ce.jsx)("p",{children:c.hidden.length?(0,Re.sprintf)((0,Re.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),c.hidden.join(", ")):(0,Re.__)("This is what visitors see.","spacepress-admin")})]}),(0,Ce.jsx)("button",{ref:h,type:"button",className:"studio-action",onClick:b,children:(0,Re.__)("Open","spacepress-admin")})]})]})}function wG({back:e,previewing:t,setPreviewing:n,phone:o,setPhone:r,outline:i,setOutline:s,all:l,setAll:p,many:c,versions:f,liveUrl:u,shareable:m,share:g,openTools:h}){let v=(0,im.useSelect)(y=>y(om.store).getEntityRecord("root","__unstableBase",void 0),[]),b=(0,vG.decodeEntities)(v?.name??"")||(0,Re.__)("Pages","spacepress-admin");return(0,Ce.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,Re.__)("Page tools","spacepress-admin"),children:[(0,Ce.jsxs)(Ld,{label:(0,Re.__)("Space","spacepress-admin"),className:"studio-space",children:[e,(0,Ce.jsx)(Wt.Dropdown,{popoverProps:M2,renderToggle:({isOpen:y,onToggle:x})=>(0,Ce.jsxs)("button",{type:"button",className:"studio-text",onClick:x,"aria-haspopup":"true","aria-expanded":y,children:[(0,Ce.jsx)("span",{children:b}),(0,Ce.jsx)(Wt.Icon,{icon:Eo,size:16})]}),renderContent:({onClose:y})=>{let x=R=>()=>{y(),R()};return(0,Ce.jsxs)(A2,{label:b,children:[(0,Ce.jsxs)(Wt.MenuGroup,{children:[c&&(0,Ce.jsx)(Wt.MenuItem,{icon:zu,iconPosition:"left",onClick:x(()=>p(!l)),children:l?(0,Re.__)("Edit one page","spacepress-admin"):(0,Re.__)("Show all pages","spacepress-admin")}),(0,Ce.jsx)(Wt.MenuItem,{icon:IR,iconPosition:"left",disabled:!m,onClick:x(g),children:(0,Re.__)("Share for review","spacepress-admin")}),(0,Ce.jsx)(Wt.MenuItem,{icon:To,iconPosition:"left",onClick:x(h),children:(0,Re.__)("Editing tools","spacepress-admin")})]}),(0,Ce.jsx)(bG,{close:y})]})}}),(0,Ce.jsx)(mt,{icon:LS,label:(0,Re.__)("Pages and sections","spacepress-admin"),pressed:i,disabled:t,onClick:()=>s(!i)})]}),(0,Ce.jsxs)("div",{className:"studio-modes",children:[(0,Ce.jsx)(Ld,{label:(0,Re.__)("Mode","spacepress-admin"),children:(0,Ce.jsx)(Fl,{label:(0,Re.__)("Mode","spacepress-admin"),value:t?"preview":"edit",onChange:y=>n(y==="preview"),options:[{value:"edit",label:(0,Re.__)("Edit","spacepress-admin"),content:(0,Re.__)("Edit","spacepress-admin")},{value:"preview",label:(0,Re.__)("Preview","spacepress-admin"),content:(0,Re.__)("Preview","spacepress-admin")}]})}),(0,Ce.jsxs)(Ld,{label:(0,Re.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Ce.jsx)(mt,{icon:IW,label:(0,Re.__)("Desktop","spacepress-admin"),pressed:!o,onClick:()=>r(!1)}),(0,Ce.jsx)(mt,{icon:dR,label:(0,Re.__)("Phone","spacepress-admin"),pressed:o,onClick:()=>r(!0)})]})]}),(0,Ce.jsx)("span",{className:"studio-space-between"}),f.supported&&(0,Ce.jsx)(xae,{versions:f,liveUrl:u}),(0,Ce.jsx)(yae,{versions:f,homeUrl:v?.home})]})}var rm,Wt,om,im,vG,Re,Ce,M2,yG,_G=d(()=>{"use strict";rm=a(L(),1),Wt=a(ct(),1),om=a(Rt(),1),im=a(Pe(),1),vG=a(Cy(),1),Re=a(ke(),1);Ue();xG();us();Ce=a(S(),1),M2={placement:"bottom-start",offset:6,className:"studio-menu"};yG=e=>(0,Re.sprintf)((0,Re.__)("Version %d","spacepress-admin"),e)});function RG(){let e=(0,Iv.useSelect)(n=>n(O2.store).getNotices(),[]).filter(({type:n})=>n!=="snackbar"),{removeNotice:t}=(0,Iv.useDispatch)(O2.store);return e.length?(0,Ea.jsx)("div",{className:"studio-notices",children:e.map(({id:n,status:o,content:r,actions:i,isDismissible:s})=>(0,Ea.jsxs)("div",{role:o==="error"?"alert":"status","data-status":o,children:[(0,Ea.jsx)("p",{children:r}),i?.map(({label:l,url:p,onClick:c})=>p?(0,Ea.jsx)("a",{className:"studio-action",href:p,children:l},l):(0,Ea.jsx)("button",{type:"button",className:"studio-action",onClick:c,children:l},l)),s!==!1&&(0,Ea.jsx)(mt,{icon:dl,label:(0,SG.__)("Dismiss","spacepress-admin"),onClick:()=>void t(n)})]},n))}):null}var Iv,SG,O2,Ea,CG=d(()=>{"use strict";Iv=a(Pe(),1),SG=a(ke(),1);Ue();O2=a(Tr(),1);us();Ea=a(S(),1)});function vae(e){let{attributes:t,innerBlocks:n,name:o}=e,r=[t.title,t.heading,t.headline].map(Mv).find(Boolean);if(r)return r;let i=(p,c)=>{for(let f of c){let u=p(f)?f:i(p,f.innerBlocks);if(u)return u}},l=(o==="core/heading"?e:i(p=>p.name==="core/heading",n))??i(p=>!!Mv(p.attributes.content??p.attributes.text),[e]);return Mv(l?.attributes.content??l?.attributes.text)||(0,TG.getBlockType)(o)?.title||(0,Kd.__)("Section","spacepress-admin")}function wae(e){let t=e.querySelector(".sp-inline-preview, .sp-react-island-canvas");for(;t?.children.length===1&&!/^h\d$/.test(t.children[0].localName);)t=t.children[0];let n=Array.from(t?.children??[]).filter(r=>r.getBoundingClientRect().height>0),o=n.filter(r=>r.matches(Nv)||r.querySelector(Nv));return(o.length?o:n).flatMap((r,i)=>{let s=Mv((r.matches(Nv)?r:r.querySelector(Nv)??r.querySelector("[data-sp-edit]")??r).textContent);return s?[{key:"drawn"+i,name:s,at:()=>L2(r)}]:[]})}function _ae(e,t){let n=(0,sm.useSelect)(o=>o(Av.store).getBlocks(),[]);return(0,kG.useMemo)(()=>{if(!e)return[];let o=(i,s)=>{let l=e.querySelector(`[data-sp-layout] ${i}`);return l?[{key:i,name:s,at:()=>L2(l)}]:[]},r=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > .sp-inline-block:only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Kd.__)("Header","spacepress-admin")),...r&&n.length===1&&!n[0].innerBlocks.length?wae(e):n.map(i=>({key:i.clientId,clientId:i.clientId,name:vae(i),at:()=>L2(e.querySelector(`[data-block="${i.clientId}"]`))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Kd.__)("Footer","spacepress-admin"))]},[e,n,t])}function PG({switcher:e,homePath:t,body:n,height:o,open:r,reveal:i}){let{pages:s,key:l,unsaved:p,opening:c,more:f,loading:u,loadMore:m}=e,{selectBlock:g,clearSelectedBlock:h}=(0,sm.useDispatch)(Av.store),v=(0,sm.useSelect)(x=>{let R=x(Av.store),w=R.getSelectedBlockClientId();return w&&R.getBlockHierarchyRootClientId(w)},[]),b=_ae(n,o),{setWhole:y}=Jn();return(0,Do.jsxs)("nav",{className:"studio-panel studio-outline","aria-label":(0,Kd.__)("Pages and sections","spacepress-admin"),children:[(0,Do.jsx)("ul",{children:s.map((x,R)=>(0,Do.jsxs)("li",{children:[(0,Do.jsxs)("button",{type:"button","aria-current":x.key===l?"page":void 0,"aria-busy":c===x.key,onClick:()=>r(x,R),children:[(0,Do.jsx)(EG.Icon,{icon:x.path!==null&&x.path===t?ai:Zs,size:16}),(0,Do.jsx)("span",{children:x.title}),p.has(x.key)&&(0,Do.jsx)(Rv,{})]}),x.key===l&&b.length>0&&(0,Do.jsx)("ul",{children:b.map(w=>(0,Do.jsx)("li",{children:(0,Do.jsx)("button",{type:"button","aria-current":w.clientId&&w.clientId===v?"true":void 0,onClick:()=>{y(!0),w.clientId?g(w.clientId,null):h(),i(w.at())},children:w.name})},w.key))})]},x.path??x.key))}),f&&(0,Do.jsx)("button",{type:"button",className:"studio-action",disabled:u,onClick:m,children:(0,Kd.__)("Show more pages","spacepress-admin")})]})}var kG,EG,TG,Av,sm,Kd,Do,Mv,L2,Nv,IG=d(()=>{"use strict";kG=a(L(),1),EG=a(ct(),1),TG=a(ms(),1),Av=a(No(),1),sm=a(Pe(),1),Kd=a(ke(),1);Ue();ps();kv();Do=a(S(),1),Mv=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},L2=e=>e?.getBoundingClientRect().top??0;Nv="h1, h2, h3, h4"});function NG({switcher:e,start:t,phone:n,copyOf:o,exit:r}){let[i,s]=(0,vs.useState)(t),[l,p]=(0,vs.useState)(""),c=(0,vs.useRef)(r);c.current=r;let f=(0,vs.useRef)(null);(0,vs.useEffect)(()=>f.current?.focus({preventScroll:!0}),[]);async function u(h,v){let b=h.getAttribute("href"),y=new URL(v.link,window.location.origin);if(!b||!URL.canParse(b,y))return;let x=new URL(b,y),R=x.origin===window.location.origin?await e.find(x.pathname):void 0;R?(p(""),s(R)):p((0,am.sprintf)((0,am.__)("Links to %s open only on the live site.","spacepress-admin"),x.origin===window.location.origin?x.pathname:x.host||x.href))}function m(h){h.key==="Escape"&&!h.defaultPrevented&&c.current()}(0,vs.useEffect)(()=>(document.addEventListener("keydown",m),()=>document.removeEventListener("keydown",m)),[]);function g(h){let v=h.contentDocument;v&&(v.addEventListener("click",b=>{let y=b.target.closest("a[href], area[href]");!y||y.getAttribute("href")?.startsWith("#")||(b.preventDefault(),u(y,i))},!0),v.addEventListener("auxclick",b=>b.preventDefault(),!0),v.addEventListener("keydown",m))}return(0,lm.jsxs)("section",{ref:f,tabIndex:-1,className:"studio-preview","data-phone":n||void 0,"aria-label":(0,am.__)("Preview","spacepress-admin"),children:[(0,lm.jsx)(Cv,{page:i,copy:o(i),onLoad:g},i.key),(0,lm.jsx)("p",{role:"status",hidden:!l,children:l})]})}var vs,am,lm,MG=d(()=>{"use strict";vs=a(L(),1),am=a(ke(),1);kv();lm=a(S(),1)});function Tae({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?Rae:0,s=o?12:Sae,l=e*t+(e-1)*Lv;return{inset:i,edge:s,overview:Math.min(.5,Ov((r.width-i-s*2)/l)),focus:Ov(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:Ov(Math.min(1,(r.width-i-s-(o?s:VG))/t))}}function HG(e){let[t,n]=(0,Rn.useState)(null),[o,r]=(0,Rn.useState)({width:0,height:0}),[i,s]=(0,Rn.useState)(null),l=(0,OG.useReducedMotion)(),{width:p,all:c}=e,{inset:f,edge:u,overview:m,focus:g,single:h}=Tae(e,o),v=i??(c?m:h),b=c?0:o.width-f-u-(e.narrow?u:VG)-p*v,y=f+u+Math.max(0,b/2),x=(0,Rn.useRef)({zoom:0,start:0}),R=(0,Rn.useRef)(null),w=(0,Rn.useRef)(0),[_,k]=(0,Rn.useState)(0);(0,Rn.useEffect)(()=>{if(!t)return;let C=new ResizeObserver(()=>r({width:t.clientWidth,height:t.clientHeight}));C.observe(t);let P=()=>{R.current&&(cancelAnimationFrame(w.current),R.current=null,k(T=>T+1))};return t.addEventListener("wheel",P,{passive:!0}),()=>{C.disconnect(),t.removeEventListener("wheel",P)}},[t]);let E=(0,Rn.useCallback)((C,P)=>{x.current={zoom:C,start:P},t?.style.setProperty("--z",String(C)),t?.style.setProperty("--x",P+"px")},[t]);(0,Rn.useLayoutEffect)(()=>{if(!t||!o.width)return;let C={...x.current,left:t.scrollLeft,top:t.scrollTop},P=R.current;cancelAnimationFrame(w.current);let T=C.zoom===0;if(!T&&!P&&C.zoom===v&&C.start===y)return;let O=(j,B,H)=>{if(P&&"page"in P){let F=P.page*(p+Lv)*v,U=P.at===void 0?0:Math.max(0,P.at*v-(o.height-Yl)/3);t.scrollTo(C.left+(F-C.left)*j,C.top+(U-C.top)*j)}else{let{x:F,y:U}=P?P.point:{x:y,y:Yl};t.scrollTo((C.left+F-C.start)/C.zoom*B+H-F,(C.top+U-Yl)/C.zoom*B+Yl-U)}};if(T||l||P?.now){E(v,y),(!T||P)&&O(1,v,y),R.current=null;return}let A=performance.now(),V=j=>{let B=Math.min(1,Math.max(0,(j-A)/Eae)),H=1-(1-B)**3,F=C.zoom*(v/C.zoom)**H,U=C.start+(y-C.start)*H;E(F,U),O(H,F,U),B<1?w.current=requestAnimationFrame(V):R.current=null};return w.current=requestAnimationFrame(V),()=>cancelAnimationFrame(w.current)},[t,o.width,o.height,v,y,p,l,E,_]);let N=(0,Rn.useCallback)((C,P)=>{R.current=P,s(C),k(T=>T+1)},[]),I={x:o.width/2,y:o.height/2},M=(0,Rn.useCallback)((C,P)=>{if(!t||!C.ctrlKey&&!C.metaKey)return;C.preventDefault();let T=t.getBoundingClientRect(),O=P?.getBoundingClientRect(),A=O?O.left+C.clientX*x.current.zoom:C.clientX,V=O?O.top+C.clientY*x.current.zoom:C.clientY;N(Ov(x.current.zoom*Math.exp(-C.deltaY/240)),{point:{x:A-T.left,y:V-T.top},now:!0})},[t,N]);return{setStage:n,stage:t,room:o,zoom:v,wheel:M,narrow:e.narrow,tail:c&&v>=D2?Math.max(u,o.width-y-p*v):u,editable:v>=D2,inFit:i===null,fit:()=>N(null,c?{page:0}:{point:{x:y,y:Yl}}),step(C){let P=C>0?AG.find(T=>T>v+.01):AG.findLast(T=>T<v-.01);P&&N(P,{point:I})},show(C,P){N(c?v>=D2?i:g:i,{page:c?C:0,at:P})},reset:()=>s(null)}}var Rn,OG,LG,DG,Lv,Yl,Sae,Rae,VG,D2,Cae,kae,AG,Eae,Ov,FG=d(()=>{"use strict";Rn=a(L(),1),OG=a(ko(),1),LG=994,DG=390,Lv=94,Yl=87,Sae=19,Rae=199,VG=247,D2=.4,Cae=.1,kae=2,AG=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],Eae=280,Ov=e=>Math.min(kae,Math.max(Cae,e))});function Kl(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?ws.get(Pi(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>Kl("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;for(let[i,s]of Object.entries(n.params))if(UG.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let l=i==="content"?F2(String(s),r):s;o[i]={...t[i],raw:l,rendered:l}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function Nae(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>UG.includes(i)||i.startsWith("c_"))?ws.set(Pi(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):ws.delete(Pi(e,t.id))}function B2(e,t){ws.clear();let n=e.select(Xd.store);for(let o of t){if(!o.params||o.stale)continue;let r=Zd(o);ws.set(Pi(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(Xd.store).receiveEntityRecords("postType",r,[Kl(r,i)])}}function Vv(e){let t=H2();if(ws.clear(),!e)return;let n=e.select(Xd.store);for(let o of t){let r=Zd(o);n.hasEntityRecord("postType",r,o.id)&&(0,V2.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(Xd.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(Xd.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var V2,Dv,Xd,cm,zG,Pae,jG,UG,ws,Pi,H2,Zd,F2,BG,Iae,WG=d(()=>{"use strict";V2=a(br(),1),Dv=a(ms(),1),Xd=a(Rt(),1),cm={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},zG=Object.fromEntries(Object.entries(cm).map(([e,t])=>[t,e])),Pae=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,jG=/"_rev":"(?:[^"\\]|\\.)*"/,UG=["title","content","excerpt"],ws=new Map,Pi=(e,t)=>e+"/"+t,H2=()=>Array.from(ws.values()),Zd=e=>zG[e.rest],F2=(e,t)=>typeof t=="string"?e.replace(jG,()=>'"_rev":'+JSON.stringify(t)):e;BG=e=>(0,Dv.serialize)((0,Dv.parse)(e.replace(jG,'"_rev":""'))),Iae=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||BG(e)===BG(t));V2.default.use((e,t)=>{let n=ws.size?Pae.exec(e.path??""):null;if(!n)return t(e);let o=zG[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async l=>{if(!(l instanceof Response))return Array.isArray(l)?l.map(f=>Kl(o,f)):Kl(o,l);let p=await l.clone().json(),c=Array.isArray(p)?p.map(f=>Kl(o,f)):Kl(o,p);return new Response(JSON.stringify(c),{status:l.status,headers:l.headers})});let i=e.data??{},s=n[2]?ws.get(Pi(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if(Iae(i.content,s.params?.content)){let{content:l,...p}=i;i=p,e={...e,data:i}}return t(e).then(l=>!l||typeof l!="object"||l instanceof Response?l:(Nae(o,s,i,l),Kl(o,l)))})});import{errorMessage as Mae}from"@spacepress-admin/admin-toolkit";function GG(e){let t=(0,Jd.useRegistry)(),{createErrorNotice:n,createSuccessNotice:o,createWarningNotice:r,removeNotice:i}=(0,Jd.useDispatch)($G.store),[s,l]=(0,en.useState)(null),[p,c]=(0,en.useState)(!0),[f,u]=(0,en.useState)(null),[m,g]=(0,en.useState)(null),h=(0,en.useRef)(!1),v=(0,Jd.useSelect)(P=>P(Ta.store).__experimentalGetDirtyEntityRecords(),[]),b=v.filter(({kind:P,name:T,key:O})=>P==="postType"&&O!==void 0&&Object.hasOwn(cm,T)),y=v.length-b.length,x=(0,en.useRef)(!1),R=(0,en.useRef)(new Set),w=(0,en.useCallback)(async()=>{let P=await(0,Ii.default)({path:Xl+"/versions"});return x.current&&(P.draft?B2(t,P.draft.items):Vv(),l(P)),P},[t]);(0,en.useEffect)(()=>{if(!e)return;let P=!0;return x.current=!0,w().then(({draft:T})=>{let O=P&&z2(T);!T||!O||r((0,gn.sprintf)((0,gn.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),O,T.number),{id:"studio-stale"})}).catch(()=>{P&&(c(!1),l(Aae))}),()=>{P=!1,x.current=!1,Vv(t)}},[e,w,t,r]);let _=(0,en.useCallback)(()=>{let P=t.select(Ta.store);return P.__experimentalGetDirtyEntityRecords().flatMap(({kind:T,name:O,key:A})=>{if(T!=="postType"||A===void 0||!Object.hasOwn(cm,O))return[];let V=P.getEntityRecordNonTransientEdits("postType",O,A),{content:j}=V,B=typeof j=="function"?{...V,content:j(P.getEditedEntityRecord("postType",O,A))}:V;return[{name:O,id:A,edits:V,data:B}]})},[t]),k=(0,en.useCallback)(async()=>{let P=t.select(Ta.store),T=_(),O=new Set(T.map(({name:F,id:U})=>Pi(F,U))),A=H2(),{id:V}=await(0,Ii.default)({path:Xl+"/reviews",method:"POST",data:{version:!0}}),j=(F,U,W)=>(0,Ii.default)({path:`/wp/v2/${cm[F]}/${U}`,method:"POST",data:{...W,sp_review:V}}),B=0;for(let F of A){let U=Zd(F);if(O.has(Pi(U,F.id)))continue;let{content:W,_rev:$,...z}=F.params;await j(U,F.id,{...z,...U==="page"&&{sp_base:F.base},...$!==void 0&&{_rev:$},...W!==void 0&&{content:F2(String(W),$)}}),B++}for(let{name:F,id:U,data:W}of T){let $=A.find(z=>Pi(Zd(z),z.id)===Pi(F,U))?.params;await j(F,U,{...$,...W}),B++}await(0,Ii.default)({path:`${Xl}/reviews/${V}/seal`,method:"POST",data:{count:B}});let{draft:H}=await(0,Ii.default)({path:Xl+"/versions"});if(H?.id!==V)throw new Error((0,gn.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return t.batch(()=>{B2(t,H.items);for(let{name:F,id:U,edits:W}of T){let $=P.getEntityRecord("postType",F,U);$&&t.dispatch(Ta.store).receiveEntityRecords("postType",F,[$],void 0,!1,W)}}),await w(),H},[t,_,w]),E=(0,en.useCallback)(async P=>{let T=t.select(Ta.store);for(let O of P){let A=Zd(O),V=T.getEntityRecord("postType",A,O.id);if(!V)continue;let j=await(0,Ii.default)({path:`/wp/v2/${O.rest}/${O.id}?context=edit`});typeof V._rev=="string"&&typeof j._rev=="string"&&(A==="sp_tsx_page"?window.spPageCopies?.became(V._rev,j._rev):window.spComponentText?.became?.(O.id,j._rev)),t.dispatch(Ta.store).receiveEntityRecords("postType",A,[j])}},[t]),N=(0,en.useCallback)(async(P,T,O)=>{if(h.current)return!1;h.current=!0,u(P),i("studio-save");try{return await T(),!0}catch(A){return n(Mae(A,O),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{h.current=!1,u(null)}},[n,i]),I=(0,en.useCallback)(()=>N("save",async()=>{if(!_().length)return;let P=s?.draft&&z2(s.draft),{number:T}=await k();i("studio-stale"),o(P?(0,gn.sprintf)((0,gn.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),T,P,s.draft.number):(0,gn.sprintf)((0,gn.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),T),{id:"studio-save",type:"snackbar"})},(0,gn.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[N,s,_,k,o,i]),M=(0,en.useCallback)(()=>N("publish",async()=>{let P=s?.draft??null,T=await(0,Ii.default)({path:Xl+"/versions"}),O=T.draft&&T.draft.id!==P?.id?T.versions.find(({id:$})=>$===T.draft.id):void 0;if(O&&!R.current.has(O.id))throw R.current.add(O.id),l($=>$&&{...$,versions:T.versions}),new Error((0,gn.sprintf)((0,gn.__)("Nothing was published. Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then publish yours if it is still right.","spacepress-admin"),O.number,O.author));if(P&&T.draft?.id===P.id&&(P=T.draft),P&&T.versions.find(({id:$})=>$===P.id)?.state!=="ready"&&!_().length)throw await w(),new Error((0,gn.sprintf)((0,gn.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),P.number));let V=z2(P);if(V)throw new Error((0,gn.sprintf)((0,gn.__)("%1$s was saved elsewhere since Version %2$d, so nothing was published. Make the change again and save a new version.","spacepress-admin"),V,P.number));(!P||P.outdated||_().length)&&(P=await k());let j;await(0,Ii.default)({path:`${Xl}/reviews/${P.id}/publish`,method:"POST"}).catch($=>{j=$});let B=await(0,Ii.default)({path:Xl+"/versions"}),H=B.versions.find(({id:$})=>$===P.id)?.state==="ready",F={...B,draft:H?P:null};if(B.live!==P.number)throw l(F),j??new Error((0,gn.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));Vv(),await E(P.items),l(F);let U=t.select(Ta.store),W=P.items.flatMap($=>($.rest==="pages"?U.getEntityRecord("postType","page",$.id)?.status:"publish")==="publish"?[]:[$.title]);g({number:P.number,hidden:W})},(0,gn.__)("Nothing was published. Your changes are still here.","spacepress-admin")),[N,s,w,_,k,E,t]),C=b.length>0;return(0,en.useEffect)(()=>{C&&g(null)},[C]),{ready:s!==null,supported:p,busy:f,unsaved:C,others:y,save:I,publish:M,announced:m,reload:w,draft:s?.draft??null,live:s?.live??null,versions:s?.versions??[],dismiss:()=>g(null)}}var en,Ii,Ta,Jd,gn,$G,Xl,z2,Aae,qG=d(()=>{"use strict";en=a(L(),1),Ii=a(br(),1),Ta=a(Rt(),1),Jd=a(Pe(),1),gn=a(ke(),1),$G=a(Tr(),1);WG();Xl="/spacepress-admin/v1",z2=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",Aae={draft:null,live:null,versions:[]}});var YG=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a6a72a4e63']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a6a72a4e63"),e.appendChild(document.createTextNode(`.studio-off {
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

.studio-split:is([data-state="live"], [data-state="saved"]) button {
  color: var(--sp-fg);
  background: light-dark(#dff9e5, #1d4a2a);
}

.studio-split:is([data-state="live"], [data-state="saved"]) button:disabled {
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
  transform: translateX(max(-100% - 8px, var(--bx) * var(--z, 1) * -1px - 14px));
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

.studio-block-tools > button {
  cursor: grab;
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

.studio-outline button span:not(.spacepress-unsaved-dot) {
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

.studio-trail li:last-child {
  text-overflow: ellipsis;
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

.studio-notices [data-status="error"] p {
  color: var(--sp-destructive-text);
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

  .studio-version {
    order: 2;
  }

  .studio-save {
    order: 3;
  }

  .studio-rule {
    margin-inline: 2px;
  }

  .studio-split button {
    padding-inline: 9px;
  }

  .studio-space-between, .studio-sizes {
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
    inset-block-start: 40px;
  }

  .studio:has(.studio-inspector[data-open]) .studio-stage {
    padding-block-end: 52dvh;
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
    width: auto;
    max-height: 52%;
    padding: 8px 14px calc(12px + env(safe-area-inset-bottom));
    z-index: 6;
    border-radius: 18px 18px 0 0;
    inset: auto 0 0;
  }

  .studio-inspector:not([data-open]) .studio-settings {
    display: none;
  }

  .studio-inspector .studio-trail {
    align-items: center;
  }

  .studio-inspector .studio-sheet-toggle {
    transform: rotate(180deg);
  }

  .studio-inspector[data-open] .studio-sheet-toggle {
    transform: none;
  }

  .studio:has(.studio-inspector) .studio-zoom {
    display: none;
  }
}
`)),document.head.appendChild(e)}});var ZG={};Pt(ZG,{Studio:()=>Lae});import{unlock as Oae}from"@spacepress-admin/admin-toolkit";function Lae({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,Pa.useRegistry)(),s=(0,XG.useViewportMatch)("medium","<"),{canvas:l}=_U(),[p,c]=(0,it.useState)(null),f=p?.postType===e&&p.postId===t?p:null,u=f?.body??null,m=G$({postType:e,postId:t},u,!!f?.layout,n,o),g=GG(m.enabled),h=(0,Pa.useSelect)(pe=>{let et=m.enabled&&pe(j2.store).getEntityRecord("postType",e,t);return!!et&&et.status==="auto-draft"},[m.enabled,e,t]),v=m.enabled&&g.supported&&!h,[b,y]=(0,it.useState)(null);(0,it.useEffect)(()=>{h&&y(!0)},[h]);let x=v&&!(b??!!f?.deck),{pages:R,key:w,capture:_}=m,k=R.findIndex(pe=>pe.key===w),E=Math.max(0,k),N=k>=0,I=R.find(pe=>pe.key===w),[M,C]=(0,it.useState)(s),[P,T]=(0,it.useState)(!1),[O,A]=(0,it.useState)(null),[V,j]=(0,it.useState)(!1),[B,H]=(0,it.useState)(null),[F,U]=(0,it.useState)(!1),W=M?DG:LG,$=HG({count:Math.max(1,R.length),width:W,all:l,outline:P&&!O,narrow:s}),z=cG(u,w,!!f?.layout,x),[Y,J]=(0,it.useState)({}),Q=(0,it.useCallback)((pe,et)=>J(tt=>tt[pe]===et?tt:{...tt,[pe]:et}),[]),he=Math.max(...(l?R:R.filter(pe=>pe.key===w)).map(pe=>Y[pe.key]??0),0),oe=(0,Pa.useSelect)(pe=>{let et=pe(j2.store).getEntityRecord("root","__unstableBase",void 0);return et?.home?new URL(et.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:be}=g,Se=be&&!be.outdated&&!be.items.some(({stale:pe})=>pe)?be.id:null,le=pe=>{let et=m.unsaved.has(pe.key)?PU(pe.key):void 0;return et?{html:et}:Se?{version:Se}:null};(0,it.useLayoutEffect)(()=>{if(x)return(0,Qd.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!s),(0,Qd.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,Qd.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,Qd.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[x,s]);let ve=(0,Pa.useSelect)(pe=>pe(Hv).getActiveComplementaryArea("core"),[]),ee=(0,it.useRef)(null);(0,it.useLayoutEffect)(()=>{!x||!ve||(ee.current=ve,i.dispatch(Hv).disableComplementaryArea("core"))},[x,ve,i]),(0,it.useEffect)(()=>{if(x)return()=>{ee.current&&i.dispatch(Hv).enableComplementaryArea("core",ee.current),ee.current=null}},[x,i]);let{enableComplementaryArea:xe}=(0,Pa.useDispatch)(Hv),ae=pe=>{A(null),y(!0),s||setTimeout(()=>void xe("core",pe))},{reload:Ee,save:Je}=g,de=(0,it.useCallback)(()=>{y(!1),Ee()},[Ee]);(0,it.useEffect)(()=>{if(!x)return;let pe=u?.ownerDocument,et=tt=>{tt.key.toLowerCase()!=="s"||!(tt.metaKey||tt.ctrlKey)||tt.shiftKey||tt.altKey||(tt.preventDefault(),tt.stopImmediatePropagation(),Je())};return window.addEventListener("keydown",et,!0),pe?.defaultView?.addEventListener("keydown",et,!0),()=>{window.removeEventListener("keydown",et,!0),pe?.defaultView?.removeEventListener("keydown",et,!0)}},[x,u,Je]),(0,it.useEffect)(()=>x?EU(Je):void 0,[x,Je]);let{zoom:Ve,stage:ne,wheel:Ae,show:Qe}=$;(0,it.useEffect)(()=>{u?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/Ve+"px")},[u,Ve]),(0,it.useEffect)(()=>{if(!x||!ne)return;let pe=bn=>Ae(bn),et=u?.ownerDocument.defaultView?.frameElement,tt=bn=>Ae(bn,et);return ne.addEventListener("wheel",pe,{passive:!1}),u?.ownerDocument.addEventListener("wheel",tt,{passive:!1}),()=>{ne.removeEventListener("wheel",pe),u?.ownerDocument.removeEventListener("wheel",tt)}},[x,ne,u,Ae]);let dt=(0,it.useRef)(w);(0,it.useLayoutEffect)(()=>{dt.current===w||!N||(dt.current=w,x&&Qe(E))},[w,E,N,x,Qe]);let G=(0,it.useRef)(null),Z=x&&z.ready&&z.height!==void 0&&(N||!l);(0,it.useLayoutEffect)(()=>{if(!Z||!("activeViewTransition"in document))return;let pe=document.activeViewTransition;pe instanceof ViewTransition&&pe.skipTransition()},[Z,w]),(0,it.useEffect)(()=>{if(!Z||!u||G.current)return;G.current=w;let pe=i.select(Fv.store),et=pe.getSelectedBlockClientId(),tt=et&&pe.getBlockOrder().length>1?u.querySelector(`[data-block="${et}"]`):null;tt&&Qe(E,tt.getBoundingClientRect().top)},[Z,u,w,E,i,Qe]);let Oe=(pe,et,tt)=>{Qe(et,tt),pe.key!==w&&(dt.current=pe.id===null?dt.current:pe.key,m.open(pe))},ie=pe=>{_(),$.reset(),N5({canvas:pe})},fe=pe=>{pe&&(_(),A(pe))},Ot=pe=>{if(pe.button!==0||pe.pointerType==="touch"||!ne||pe.target!==pe.currentTarget&&pe.target!==pe.currentTarget.firstElementChild)return;i.dispatch(Fv.store).clearSelectedBlock();let{clientX:et,clientY:tt}=pe,{scrollLeft:bn,scrollTop:eo}=ne,to=Bn=>ne.scrollTo(bn-Bn.clientX+et,eo-Bn.clientY+tt),Lt=()=>{ne.removeAttribute("data-panning"),window.removeEventListener("pointermove",to),window.removeEventListener("pointerup",Lt)};ne.setAttribute("data-panning",""),window.addEventListener("pointermove",to),window.addEventListener("pointerup",Lt)},yt=(0,it.useCallback)(pe=>c(pe),[]),lt=(0,it.useMemo)(()=>R.flatMap(pe=>pe.path===null?[]:[pe.link]),[R]),Gt=(0,it.useMemo)(()=>({on:x,available:v,body:u,links:lt,report:yt,showStudio:de,setField:H,whole:F,setWhole:U}),[x,v,u,lt,yt,de,F]),hn=Z&&$.editable&&!O;return(0,Xt.jsx)(e2.Provider,{value:Gt,children:(0,Xt.jsxs)("div",{className:x?"studio":"studio-off","data-narrow":s||void 0,"data-previewing":O?"":void 0,style:{"--top":Yl+"px","--w":W,"--gap":Lv,"--count":l?Math.max(1,R.length):1,"--tall":he,"--tail":$.tail+"px"},children:[x&&(0,Xt.jsx)(wG,{back:(0,Xt.jsx)(b$,{postType:e}),previewing:!!O,setPreviewing:pe=>pe?fe(I):A(null),phone:M,setPhone:C,outline:P,setOutline:T,all:l,setAll:ie,many:R.length>1,versions:g,liveUrl:I&&I.path!==null?I.link:void 0,shareable:g.unsaved,share:()=>j(!0),openTools:()=>ae(i.select(Fv.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,Xt.jsx)("div",{ref:$.setStage,className:x?"studio-stage":"studio-off",inert:x&&O?"true":void 0,onPointerDown:x?Ot:void 0,children:(0,Xt.jsxs)("div",{className:x?"studio-row-of-pages":"studio-off",children:[x&&(0,Xt.jsx)(fG,{switcher:m,homePath:oe,stage:$,all:l,width:W,live:Z,editorHeight:Z?z.height:void 0,copyOf:le,onHeight:Q,open:Oe,preview:fe,openTools:()=>ae("edit-post/document")}),(0,Xt.jsx)("div",{className:x?"studio-editor":"studio-off","data-live":Z||void 0,inert:x&&!hn?"true":void 0,style:x?{"--i":l?E:0,"--h":z.height??640}:void 0,children:(!m.enabled||g.ready)&&r}),hn&&u&&(0,Xt.jsx)(rG,{body:u,index:l?E:0,height:z.height})]})}),x&&P&&!O&&(0,Xt.jsx)(PG,{switcher:m,homePath:oe,body:Z?u:null,height:z.height,open:Oe,reveal:pe=>{Qe(E,pe),s&&T(!1)}}),hn&&u&&(0,Xt.jsx)(nG,{body:u,height:z.height,locked:!!f?.locked,field:B,narrow:s}),x&&O&&(0,Xt.jsx)(NG,{switcher:m,start:O,phone:M,copyOf:le,exit:()=>A(null)},O.key),x&&!O&&(0,Xt.jsxs)("div",{role:"group","aria-label":(0,Zl.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,Xt.jsx)(mt,{icon:nR,label:(0,Zl.__)("Zoom out","spacepress-admin"),onClick:()=>$.step(-1)}),(0,Xt.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,Zl.__)("Fit to the window","spacepress-admin"),onClick:$.fit,children:[Math.round(Ve*100),"%"]}),(0,Xt.jsx)(mt,{icon:ul,label:(0,Zl.__)("Zoom in","spacepress-admin"),onClick:()=>$.step(1)}),R.length>1&&(0,Xt.jsx)(mt,{icon:zu,label:l?(0,Zl.__)("Edit one page","spacepress-admin"):(0,Zl.__)("Show all pages","spacepress-admin"),pressed:l,onClick:()=>ie(!l)})]}),x&&(0,Xt.jsx)(RG,{}),V&&(0,Xt.jsx)(N$,{close:()=>j(!1)})]})})}var it,Fv,KG,XG,j2,Pa,Qd,Zl,Xt,Hv,JG=d(()=>{"use strict";it=a(L(),1),Fv=a(No(),1),KG=a(xi(),1),XG=a(ko(),1),j2=a(Rt(),1),Pa=a(Pe(),1),Qd=a(Id(),1),Zl=a(ke(),1);Ue();M$();q$();ga();b2();iG();mG();I2();ps();_G();E2();CG();IG();MG();us();FG();qG();YG();Xt=a(S(),1),{interfaceStore:Hv}=Oae(KG.privateApis)});function eq(e){return(0,QG.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(JG(),ZG)),import("@spacepress-admin/schema")]);return{default:o=>(0,U2.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,U2.jsx)(e,{...o})})}})}var QG,U2,tq=d(()=>{"use strict";QG=a(L(),1),U2=a(S(),1)});var nq=d(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='01f5a2e810']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","01f5a2e810"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as Dae,privateApis as Vae}from"@wordpress/route";import{unlock as Hae,useRouter as Fae}from"@spacepress-admin/admin-toolkit";function oq(e,t,n){let o=Dae(),r=Fae(),i=Bae(),s=(0,Ia.useRef)(t?null:e??null);(0,Ia.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,Ia.useCallback)(f=>{o({to:n(f.postType,f.postId)})},[o,n]),p=e&&!Wl(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),c=i&&p;return(0,Ia.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:c?r.history.back:void 0}),[l,c,r.history.back])}var Ia,Bae,rq=d(()=>{"use strict";Ia=a(L(),1);v2();({useCanGoBack:Bae}=Hae(Vae))});function zae(){let e=(0,sq.useSelect)(t=>t(aq.store).get("core","showIconLabels"),[]);(0,iq.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var iq,sq,aq,lq,cq=d(()=>{"use strict";iq=a(L(),1),sq=a(Pe(),1),aq=a(fv(),1);lq=zae});import{useNavigate as jae}from"@wordpress/route";function uq(e,t,n){let o=jae(),r=(0,Bv.useRef)(null),i=(0,dq.useSelect)(s=>{let l=s(pq.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,Bv.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var Bv,dq,pq,fq=d(()=>{"use strict";Bv=a(L(),1),dq=a(Pe(),1),pq=a(Rt(),1)});function hq(e,t){let n=(0,zv.useSelect)(r=>{let i=r(gq.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!Uae.includes(i.code))return null;let s=r(W2.store).getNotices().find(l=>l.id==="editor-save"&&l.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,zv.useDispatch)(W2.store);(0,mq.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var mq,zv,gq,W2,Uae,bq=d(()=>{"use strict";mq=a(L(),1),zv=a(Pe(),1),gq=a(Rt(),1),W2=a(Tr(),1),Uae=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as Wae,useLinkProps as $ae}from"@wordpress/route";import{unlock as Gae,SiteIconBackButton as qae}from"@spacepress-admin/admin-toolkit";function xq(){let{permalink:e,label:t}=(0,dm.useSelect)(o=>{let r=o(_s.store),i=r.getCurrentPostType(),s=i?o(yq.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Ht.jsx)(_s.PluginMoreMenuItem,{icon:pl,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,ep.__)("View post","spacepress-admin")}):null}function Jae({to:e}){let t=Ed(),n=(0,Na.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Vo.useEffect)(()=>{if(t)return w5(!0),()=>w5(!1)},[t]),t?.compact?(0,Ht.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,ep.__)("Dashboard","spacepress-admin"),children:[(0,Ht.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:si,label:(0,ep.__)("Go back","spacepress-admin"),onClick:()=>Ml("admin")}),(0,Ht.jsx)(_s.PluginMoreMenuItem,{icon:fl,onClick:()=>Ml("palette"),children:(0,ep.__)("Search","spacepress-admin")}),n&&(0,Ht.jsx)(xq,{})]}):(0,Ht.jsxs)(Ht.Fragment,{children:[!t&&(0,Ht.jsx)(qae,{to:e,canRestore:()=>!Fy()}),n&&(0,Ht.jsx)(xq,{})]})}function Qae(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function ele({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);lq(),uq(t,n,i),hq(t,n);let l=Wae(),p=(0,Vo.useRef)(),c=(0,Na.useRefEffect)(O=>{O.inert=!0;function A(){r!==null&&l({to:s})}return O.parentElement?.addEventListener("click",A),()=>{O.parentElement?.removeEventListener("click",A),O.inert=!1}},[l,s,r]),{page:f,site:u,pageStyles:m,images:g,body:h,setBody:v,deck:b,styleRef:y,focusRef:x,revisionsRef:R}=k$(t,n,o),w=r$(h,t,n,o),{report:_}=Jn();(0,Vo.useEffect)(()=>_({postType:t,postId:n,body:u?h:null,layout:!!u?.layout,locked:w.mode==="content",deck:!!f&&b}),[_,t,n,h,u,f,w.mode,b]);let k=(0,Na.useMergeRefs)([y,x,o?c:null,p,v]),E=(0,Vo.useRef)(null),N=$ae({to:s}),I=(0,Na.usePrevious)(o)??o;(0,Vo.useEffect)(()=>{o!==I&&(o?E.current?.focus():p.current?.focus())},[o,I]);let M=oq({postType:t,postId:n},o,i),C=(0,dm.useSelect)(O=>O(_s.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:P}=(0,dm.useDispatch)(_s.store);(0,Vo.useLayoutEffect)(()=>{C&&P("post-only")},[C,P]);let T=(0,Vo.useMemo)(()=>({...e,...M,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:w.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:w.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:w.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||w.mode==="interact"}),[e,o,M,w.mode]);return!t||!n?null:(0,Ht.jsxs)("div",{ref:R,className:"spacepress-admin-site-editor","data-fixed-page":w.fixed||void 0,"data-editor-mode":w.mode,children:[(0,Ht.jsxs)(Yae,{postType:t,postId:n,settings:T,styles:e.styles,forceDisableBlockTools:o,contentRef:k,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,Ht.jsx)(Xae,{children:(0,Ht.jsx)(E$,{canvas:w,page:f,site:u,pageStyles:m,body:h,deck:b,children:(0,Ht.jsx)(Jae,{to:Qae(t,n,s)})})}),u&&g.map((O,A)=>(0,Ht.jsx)(qW,{postId:n,postType:t,slot:O,interact:w.mode==="interact"},n+":"+A)),(0,Ht.jsx)(Zae,{})]}),w.mode==="interact"&&(0,Ht.jsx)(s$,{body:h,exit:w.exit}),(0,Ht.jsx)(Kae,{isActive:!o}),o&&r!==null&&(0,Ht.jsx)("a",{...N,className:K("spacepress-admin-site-editor__hyperlink",N.className),"aria-label":(0,ep.__)("Edit","spacepress-admin"),ref:E})]})}var Vo,yq,dm,_s,ep,Na,Ht,Yae,Kae,Xae,Zae,tle,vq,wq=d(()=>{"use strict";_e();Vt();Ue();Ay();Vo=a(L(),1),yq=a(Rt(),1),dm=a(Pe(),1),_s=a(xi(),1),ep=a(ke(),1),Na=a(ko(),1);Uy();ZU();QU();FW();YW();T$();f2();ga();tq();ps();nq();rq();cq();fq();bq();Ht=a(S(),1),{Editor:Yae,FullscreenMode:Kae,BackButton:Xae,PreferencesModal:Zae}=Gae(_s.privateApis);tle=(0,Vo.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,Ht.jsx)(ele,{...r,entityEditorPath:n})}return{default:t(e(o))}}),vq=eq(tle)});function pm({children:e}){return(0,_q.jsx)(Xn,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var _q,$2=d(()=>{"use strict";aa();_q=a(S(),1)});import{unlock as nle}from"@spacepress-admin/admin-toolkit";function rle({settings:e,template:t,postType:n,postId:o}){let r=(0,jv.useRef)(null);return(0,Ss.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,Ss.jsx)(Ni.BlockContextProvider,{value:{postId:o,postType:n},children:(0,Ss.jsx)(ole,{value:t,settings:e,children:(0,Ss.jsx)(Ni.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,Ss.jsxs)(Sq.Disabled,{children:[(0,Ss.jsx)(Ni.__unstableEditorStyles,{styles:e.styles}),(0,Ss.jsx)(Ni.BlockList,{renderAppender:!1})]})})})})})}var jv,Sq,Ni,Ss,ole,ile,Rq,Cq=d(()=>{"use strict";jv=a(L(),1),Sq=a(ct(),1),Ni=a(No(),1);Uy();Ss=a(S(),1),{ExperimentalBlockEditorProvider:ole}=nle(Ni.privateApis);ile=(0,jv.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(rle))}}),Rq=ile});function G2({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,Eq.jsx)("iframe",{src:t.toString(),title:(0,kq.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var kq,Eq,Tq=d(()=>{"use strict";kq=a(ke(),1),Eq=a(S(),1)});var Iq=pt((dKe,Pq)=>{"use strict";Pq.exports=window.wp.blockSerializationDefaultParser});function sle(e){let t=(0,Rs.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,Rs.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,Rs.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,Rs.createBlock)("core/html",{content:e})]}function Nq(e,t,n){if(!mm(e))return;let o=(0,Uv.select)(q2.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,Rs.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?sle(s.originalContent):[s]);(0,Uv.dispatch)(q2.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Rs,q2,Uv,Mq=d(()=>{"use strict";Rs=a(ms(),1),q2=a(Rt(),1),Uv=a(Pe(),1);Jv()});import{unlock as ale}from"@spacepress-admin/admin-toolkit";function*Oq(e){for(let t of e)yield t,t.innerBlocks&&(yield*Oq(t.innerBlocks))}function Y2(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function Aq(e){return e?Lq((0,K2.parse)(e)):void 0}async function Lq(e){let t=[];for(let n of Oq(e))if(n.blockName==="core/navigation"){t.push((0,ho.resolveSelect)(bo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,ho.resolveSelect)(bo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,ho.resolveSelect)(bo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,ho.resolveSelect)(bo.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>Aq(Y2(r)))):t.push(ale((0,ho.resolveSelect)(bo.store)).getNavigationFallbackId().then(r=>(0,ho.resolveSelect)(bo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>Aq(Y2(i)))))}else n.blockName==="core/page-list"&&t.push((0,ho.resolveSelect)(bo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function lle(e){if(e)return Promise.allSettled([(0,ho.resolveSelect)(bo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,ho.resolveSelect)(bo.store).getEntityRecord("root","globalStyles",e)])}async function um(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new tp("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,ho.resolveSelect)(bo.store).getEntityRecord("postType",t,n).then(o=>{let r=Y2(o),i=r?(0,K2.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&Nq(t,n,r),Lq(i)}),(0,ho.resolveSelect)(bo.store).canUser("update",{kind:"root",name:"site"}),(0,ho.resolveSelect)(bo.store).__experimentalGetCurrentGlobalStylesId().then(lle),(0,ho.resolveSelect)(bo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var ho,bo,K2,tp,X2=d(()=>{"use strict";ho=a(Pe(),1),bo=a(Rt(),1),K2=a(Iq(),1);Mq();tp=class extends Error{}});var Hq={};Pt(Hq,{default:()=>Vq});import{privateApis as cle}from"@wordpress/route";import{unlock as dle}from"@spacepress-admin/admin-toolkit";function ule(e){return"url"in e?(0,Jl.jsx)(G2,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,Jl.jsx)(Rq,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,Jl.jsx)(vq,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function Vq({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=ple({from:e})??{},[o,r]=(0,fm.useState)(),[i,s]=(0,fm.useState)({isLoaded:!1,template:[]});if((0,fm.useEffect)(()=>{let c=!1;return t&&fle(t,n).then(f=>{c||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof tp){c||r(f);return}c||s({isLoaded:!0,template:void 0})}),()=>{c=!0}},[t,n]),o)throw o;if(!t)return null;let{component:l=ule,...p}=t;return i.isLoaded?(0,Jl.jsx)(l,{...p,template:i.template??[]}):(0,Jl.jsx)(pm,{children:(0,Jl.jsx)(Dq.ProgressBar,{})})}var fm,Dq,Jl,ple,fle,Fq=d(()=>{"use strict";fm=a(we(),1),Dq=a(ct(),1);wq();$2();Cq();Tq();X2();Jl=a(S(),1),{useLoaderData:ple}=dle(cle);fle=async(e,t)=>{try{await(t??um(e))}catch(o){if(!t||!(o instanceof tp))throw o;await um(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var rY=a(lE(),1),iY=a(br(),1);var fE=a(Rt(),1),mE=a(Pe(),1),gE=a(Zv(),1);Jv();var hE=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,mE.select)(fE.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:p,name:c})=>p===r[1]&&mm(c));return t(l?{...e,path:(0,gE.addQueryArgs)(n,{_embed:"author"})}:e)};var qv=a(L(),1),Fo=a(Pe(),1),aXe=a(tc(),1);import{privateApis as jle}from"@wordpress/route";import{unlock as Ule}from"@spacepress-admin/admin-toolkit";var rE=a(L(),1),Kq=a(tc(),1);_e();var Xq=a(ke(),1),tE=a(Pe(),1),nE=a(Rt(),1);import{privateApis as Ele}from"@wordpress/route";import{Page as Tle,useColorPreference as Ple,unlock as Ile}from"@spacepress-admin/admin-toolkit";_e();var $t=a(L(),1);Vt();var Wv=a(tc(),1);Ue();var Mi=a(ct(),1),zq=a(Rt(),1),np=a(ke(),1),$v=a(ko(),1),jq=a(iy(),1),Hr=a(Pe(),1),Gv=a(Tr(),1),Uq=a(Ck(),1);import{NavigableRegion as mle,useColorPreference as gle,Page as hle,unlock as ble,EntityValidityProvider as xle,formatDocumentTitle as Bq,useRouterState as J2,useSiteName as yle}from"@spacepress-admin/admin-toolkit";import{speak as vle}from"@wordpress/a11y";import{privateApis as wle}from"@wordpress/route";var Nl=a(L(),1);aa();var fa=a(ke(),1),x5=a(Pe(),1);Ue();uo();_e();Vt();var uj=a(ct(),1);Ue();var nj=a(L(),1),oj=a(ct(),1),rj=a(S(),1);import{privateApis as lre}from"@wordpress/route";import{unlock as cre}from"@spacepress-admin/admin-toolkit";var{createLink:dre}=cre(lre);function pre(e,t){return(0,rj.jsx)(oj.__experimentalItem,{as:"a",ref:t,...e})}var ure=(0,nj.forwardRef)(pre),fre=dre(ure),xy=fre;var cj=a(L(),1);Vt();aa();var vy=a(ct(),1),dj=a(ke(),1);Ue();Vt();var ij=a(S(),1);function Kk({badge:e}){return e==null||e===""?null:(0,ij.jsx)(IC,{children:String(e)})}var pj=a(te(),1);Ue();var yy={home:ai,dashboard:ai,page:Zs,pages:Zs,post:ad,verse:ad,book:ed,docs:ed,postContent:ed,postList:wx,list:wx,listView:nx,table:Qu,database:Qu,grid:Xc,image:Ki,media:Ki,brush:Ks,calendar:pS,design:Ks,settings:To,cog:To,gear:To,clock:Ax,location:rx,star:od,person:xx,mail:zb,people:Js,pin:hR,users:Js,plugins:Qc,postAuthor:xx,comment:Gi,comments:Gi,commentContent:Gi,envelope:zb,store:ml,commerce:ml,cart:ml,products:ml,globe:Yi,globals:Yi,shield:nd,starEmpty:od,identity:nd,lock:sR,mapMarker:rx,key:JS,tool:Qs,tools:Qs,chartBar:Xs,analytics:Xs,layout:eR,box:aS,archive:fu,bell:hu,tag:FR,time:Ax,category:Sb,code:Vb,file:Wb,wordpress:af,styles:rd,navigation:cx,payment:Zc,paragraph:px,"admin-home":ai,"admin-page":Zs,"admin-post":ad,"admin-media":Ki,"admin-comments":Gi,"admin-appearance":Ks,"admin-plugins":Qc,"admin-users":Js,"admin-tools":Qs,"admin-settings":To,"admin-generic":To,"admin-site":Yi,"admin-site-alt3":Yi,"admin-network":Yi,"admin-customizer":rd,"admin-links":cx,"book-alt":ed,"chart-bar":Xs,"chart-area":Xs,"chart-line":Xs,"chart-pie":Xs,"editor-code":Vb,"editor-table":Qu,"grid-view":Xc,"list-view":nx,"media-document":Wb,"media-archive":fu,"shield-alt":nd,"wordpress-alt":af,groups:Js,networking:Yi,"products-alt":ml,money:Zc,"money-alt":Zc,art:Ks,category_icon:Sb};function sj(e){let t=e.trim();if(t){if(Object.hasOwn(yy,t))return yy[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(yy,n))return yy[n]}}}var mre={dashboard:ai,settings:To,"settings-general":To,"settings-users":Js,"settings-reading":px,"settings-discussion":Gi,"settings-plugins":Qc,"settings-tools":Qs,"settings-deployments":fu,"settings-experiments":Qs,page:Zs,post:ad,plugins:Qc,attachment:Ki,media:Ki,comment:Gi,comments:Gi,globals:Yi,tools:Qs,users:Js,"users-identity":nd,classic:af,finance:Zc};function aj(e){for(let[t,n]of Object.entries(mre))e(t,{icon:n})}var mi=a(S(),1);function lj(e){return(0,cj.isValidElement)(e)&&(e.type===pj.SVG||e.type==="svg")}function Xk(e){if(lj(e))return(0,mi.jsx)(rt,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,mi.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=sj(e);if(lj(t))return(0,mi.jsx)(rt,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,mi.jsx)(vy.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function wy(){return(0,mi.jsx)(rt,{icon:(0,dj.isRTL)()?vS:SS})}function la({icon:e,badge:t,trailing:n,children:o}){return(0,mi.jsxs)(Xn,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[Xk(e),(0,mi.jsx)(vy.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,mi.jsx)(Kk,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var vd=a(S(),1);function If({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,vd.jsx)(la,{icon:t,badge:o,children:n});return s?(0,vd.jsxs)(uj.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:K("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,vd.jsx)(rt,{icon:nS,size:20})]}):(0,vd.jsx)(xy,{to:r,className:K("spacepress-admin-sidebar-navigation-item",e),children:l})}_e();var fj=a(ct(),1);var _y=a(S(),1);function Zk({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,_y.jsx)(fj.__experimentalItem,{className:K("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,_y.jsx)(la,{icon:n,badge:r,trailing:(0,_y.jsx)(wy,{}),children:o})})}_e();var mj=a(L(),1);Vt();var wd=a(ct(),1);Ue();var gj=a(ko(),1),hj=a(Pe(),1);uo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var os=a(S(),1),gre=.2;function Jk({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let l=(0,hj.useSelect)(f=>f(Me).getMenuItems(),[]),p=(0,mj.useMemo)(()=>l.filter(f=>f.parent===t),[l,t]),c=(0,gj.useReducedMotion)();return(0,os.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,os.jsx)(wd.__experimentalItem,{className:K("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,os.jsx)(la,{icon:n,badge:r,trailing:(0,os.jsx)(rt,{icon:bS,className:K("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,os.jsx)(wd.__unstableAnimatePresence,{initial:!1,children:i&&(0,os.jsx)(wd.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:c?0:gre,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:p.map((f,u)=>(0,os.jsx)(If,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var Sy=a(S(),1);function Qk({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,Sy.jsx)(xy,{to:i,className:e,onClick:p=>{s({id:t,direction:"forward"})},children:(0,Sy.jsx)(la,{icon:n,badge:r,trailing:(0,Sy.jsx)(wy,{}),children:o})})}Vt();aa();var _d=a(ct(),1),Ry=a(ke(),1);Ue();var xj=a(ko(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var ca=a(S(),1);import{useNavigate as hre}from"@wordpress/route";var bre=.3,bj=e=>({x:e==="forward"?100:-100,opacity:0}),xre={initial:bj,animate:{x:0,opacity:1},exit:bj};function e5({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,navigationKey:i,onNavigate:s}){let l=(0,Ry.isRTL)()?vu:cl,p=(0,xj.useReducedMotion)(),c=hre(),f=async u=>{u.preventDefault(),await c({to:r?.to??""}),s({id:r?.id,direction:"backward"})};return(0,ca.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,ca.jsx)(_d.__unstableAnimatePresence,{initial:!1,children:(0,ca.jsxs)(_d.__unstableMotion.div,{custom:o,variants:xre,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:p?0:bre,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,ca.jsxs)(Xn,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,ca.jsx)(Ze,{icon:l,onClick:f,label:(0,Ry.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,ca.jsx)(_d.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},i)})})}Vt();aa();var yj=a(ct(),1);Ue();var Nf=a(ke(),1),vj=a(we(),1),wj=a(Pe(),1),_j=a(Rt(),1);uo();import{Link as yre}from"@wordpress/route";import{unlock as vre}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var pn=a(S(),1),{Menu:Tl}=vre(yj.privateApis);function wre(){let{currentUser:e,logoutUrl:t}=(0,wj.useSelect)(i=>{let{getCurrentUser:s}=i(_j.store),{getDashboardContext:l}=i(Me);return{currentUser:s(),logoutUrl:l().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,vj.useState)();return(0,pn.jsx)(El.Provider,{delay:0,children:(0,pn.jsxs)(El.Root,{children:[(0,pn.jsxs)(Tl,{onOpenChange:()=>{},children:[(0,pn.jsx)(Tl.TriggerButton,{render:(0,pn.jsx)(El.Trigger,{"aria-label":(0,Nf.__)("Account","spacepress-admin"),render:(0,pn.jsx)(Dn,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,pn.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,pn.jsx)(rt,{size:22,icon:NS})})}),(0,pn.jsxs)(Tl.Popover,{children:[(0,pn.jsx)(Tl.Item,{render:(0,pn.jsx)(yre,{to:"/profile"}),children:(0,pn.jsx)(Tl.ItemLabel,{children:(0,Nf.__)("Profile","spacepress-admin")})}),(0,pn.jsx)(Tl.Item,{render:(0,pn.jsx)("a",{href:t}),children:(0,pn.jsx)(Tl.ItemLabel,{children:(0,Nf.__)("Log out","spacepress-admin")})})]})]}),(0,pn.jsx)(El.Popup,{children:(0,Nf.__)("Account","spacepress-admin")})]})})}var Sj=wre;_e();Vt();var Ey=a(Pe(),1),pa=a(ke(),1),Yj=a(Rt(),1),Kj=a(Cy(),1);Ue();var Cd=a(kj(),1),Xj=a(iy(),1),f5=a(Zv(),1);Lf();import{SiteIconLink as Ore}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var gi=a(S(),1),Lre={displayShortcut:Cd.displayShortcut.primary("k"),ariaKeyShortcut:Cd.rawShortcut.primary("k"),label:Cd.shortcutAriaLabel.primary("k")};function Dre(){let{homeUrl:e,siteTitle:t}=(0,Ey.useSelect)(l=>{let{getEntityRecord:p}=l(Yj.store),c=p("root","__unstableBase");return{homeUrl:c?.home,siteTitle:!c?.name&&c?.url?(0,f5.filterURLForDisplay)(c?.url):c?.name}},[]),{open:n}=(0,Ey.useDispatch)(Xj.store),o=(0,pa.__)("Open command palette","spacepress-admin"),r=Pl(),i,s;return r?r==="/"?(i={href:p5(e,r),"aria-label":(0,pa.__)("Back to site","spacepress-admin")},s=(0,pa.__)("\u2190 Back to site","spacepress-admin")):(i={href:p5(e,r),"aria-label":(0,pa.sprintf)((0,pa.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,f5.filterURLForDisplay)(e):"/"),(0,gi.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,gi.jsx)(Ore,{to:"/","aria-label":(0,pa.__)("Go to the Dashboard","spacepress-admin")}),(0,gi.jsx)(df,{...i,className:K("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,gi.jsxs)("span",{children:[(0,gi.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,Kj.decodeEntities)(t)}),(0,gi.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,gi.jsx)(tr,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,gi.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:fl,onClick:()=>n(),size:"compact",label:o,shortcut:Lre})})]})}var Zj=Dre;var Df=a(L(),1),eU=a(Pe(),1);uo();import{useMatches as Hre}from"@spacepress-admin/admin-toolkit";var Jj=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},Vre=(e,t,n)=>{if(!n||n===e)return!1;let o=Jj(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},Ty=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=Jj(e),r=null,i=0;for(let s of t)s.to&&Vre(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},kd=(e,t)=>e?t.find(n=>n.id===e):void 0,m5=(e,t)=>{let n=kd(kd(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:m5(n.id,t)},Qj=(e,t)=>{let n=kd(kd(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},g5=(e,t)=>{let n=kd(e,t);if(n)return n.parent_type==="submenu"?n.id:g5(kd(n.parent,t)?.id,t)};var Fre=(e,t)=>{if(e)return e.parent_type==="drilldown"?m5(e.id,t):g5(e.id,t)},h5=(e,t)=>{let n=Ty(e,t);return[Fre(n,t),Qj(n?.id,t)]};function tU(){let e=Hre(),t=(0,eU.useSelect)(l=>l(Me).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,Df.useState)(()=>h5(n,t)[0]),[i,s]=(0,Df.useState)(()=>h5(n,t)[1]);return(0,Df.useEffect)(()=>{let[l,p]=h5(n,t);r(l),s(p)},[n,t]),[o,r,i,s]}Vt();var oU=a(ct(),1);Ue();var ua=a(ke(),1);import{Link as Bre}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var Ir=a(S(),1),zre={info:XS,warning:fS,star:DR,bell:hu},nU={primary:"solid",secondary:"outline",link:"minimal"},jre={info:(0,ua.__)("Information","spacepress-admin"),warning:(0,ua.__)("Warning","spacepress-admin"),urgent:(0,ua.__)("Urgent","spacepress-admin"),error:(0,ua.__)("Error","spacepress-admin")},Ure={info:"info",warning:"warning",urgent:"error",error:"error"};function rU({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?zre[e.icon]:void 0,n=e.action?.style&&nU[e.action.style]?nU[e.action.style]:"outline";return(0,Ir.jsx)(oU.Notice,{status:Ure[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,Ir.jsxs)(tr,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,Ir.jsx)(rt,{icon:t,size:24,"aria-label":(0,ua.sprintf)((0,ua.__)("%s notification","spacepress-admin"),jre[e.severity]||e.severity)}),(0,Ir.jsxs)(tr,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,Ir.jsxs)(tr,{direction:"column",children:[(0,Ir.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,Ir.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,Ir.jsx)(Dn,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,Ir.jsx)(Bre,{to:e.action.url}),children:e.action.text})]})]})})}var iU=a(L(),1);aa();var Py=a(ke(),1),Iy=a(ct(),1),Il=a(S(),1);import{Page as Wre}from"@spacepress-admin/admin-toolkit";var ss=class extends iU.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,Il.jsx)(Wre,{title:(0,Py.__)("Something went wrong","spacepress-admin"),children:(0,Il.jsxs)(Xn,{direction:"column",gap:4,align:"flex-start",children:[(0,Il.jsx)("div",{style:{width:"100%"},children:(0,Il.jsx)(Iy.Notice,{status:"error",isDismissible:!1,children:(0,Py.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Il.jsx)(Iy.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,Py.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var Ny=a(L(),1);Vt();var sU=a(Pe(),1),My=a(ke(),1),aU=a(ct(),1);uo();var Qt=a(S(),1);import{Link as $re,useNavigate as Gre}from"@wordpress/route";import{unlock as qre}from"@spacepress-admin/admin-toolkit";var{Menu:ir}=qre(aU.privateApis);function lU(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function cU(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!lU(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function Yre(e){if(!(e.callback||!e.to))return lU(e)?(0,Qt.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,Qt.jsx)($re,{to:e.to})}function Kre(e,t){return(0,Qt.jsx)(ir.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:cU(e,t),children:e.label?(0,Qt.jsx)(ir.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function Xre(e,t){return(0,Qt.jsxs)(Ny.default.Fragment,{children:[(0,Qt.jsx)(ir.Separator,{}),(0,Qt.jsxs)(ir.Group,{children:[e.label&&(0,Qt.jsx)(ir.GroupLabel,{children:e.label}),b5(e.children,t)]})]},`group-${e.id}`)}function Zre(e,t){return(0,Qt.jsxs)(ir,{children:[(0,Qt.jsx)(ir.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,Qt.jsx)(ir.ItemLabel,{children:e.label})}),(0,Qt.jsx)(ir.Popover,{children:b5(e.children,t)})]},`submenu-${e.id}`)}function b5(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?Xre({...n,children:o},t):Zre({...n,children:o},t):Kre(n,t)})}function Jre({icon:e,item:t}){let[n,o]=(0,Ny.useState)(!1),r=cU(t),i=s=>{let l=r(s);if(l instanceof Promise)return o(!0),l.finally(()=>{o(!1)})};return(0,Qt.jsx)(Ze,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,My.sprintf)((0,My.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:Yre(t)})}function Qre({parent:e,icon:t,label:n}){let o=(0,sU.useSelect)(s=>s(Me).getMetaMenuItems(e),[e]),r=o.length,i=Gre();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,Qt.jsx)(Jre,{icon:t,item:o[0]}):(0,Qt.jsxs)(ir,{children:[(0,Qt.jsx)(ir.TriggerButton,{render:(0,Qt.jsx)(Ze,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,Qt.jsx)(ir.Popover,{className:"spacepress-admin-site-hub_help-menu",children:b5(o,i)})]})}var dU=Qre;var Ut=a(S(),1),pU=["home","content","commerce","data","site","extensions"],uU={content:(0,fa.__)("Content","spacepress-admin"),commerce:(0,fa.__)("Commerce","spacepress-admin"),data:(0,fa.__)("Data","spacepress-admin"),site:(0,fa.__)("Manage","spacepress-admin"),extensions:(0,fa.__)("Extensions","spacepress-admin"),system:(0,fa.__)("System","spacepress-admin")};function eie(e,t){return t||(e in uU?uU[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function tie(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!n.has(l)){let p=l==="home"?null:eie(l,i.sectionLabel);n.set(l,{key:l,label:p,items:[]}),!pU.includes(l)&&l!=="system"&&o.push(l)}n.get(l).items.push(i)}return[...pU,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function nie(){let e=(0,x5.useSelect)(b=>b(Me).getCurrentNudge(),[]),[t,n]=(0,Nl.useState)(),[o,r,i,s]=tU(),l=(0,x5.useSelect)(b=>b(Me).getMenuItems(),[]),p=(0,Nl.useMemo)(()=>l.find(b=>b.id===o),[l,o]),c=p?`${p.parent_type}-${p.id}`:"root",f=({id:b,direction:y})=>{n(y),r(b)},u=b=>{s(i===b?void 0:b)},m=(0,Nl.useMemo)(()=>l.filter(b=>b.parent===o),[l,o]),g=(0,Nl.useMemo)(()=>p?.parent!==void 0?l.find(({id:b})=>b===p.parent):l[0],[p,l]),h=b=>b.parent_type==="dropdown"?(0,Ut.jsx)(Jk,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>u(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,Ut.jsx)(Zk,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:f,children:b.label},b.id):b.parent_type==="submenu"?(0,Ut.jsx)(Qk,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,Ut.jsx)(If,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),v=(0,Nl.useMemo)(()=>p?null:tie(m),[p,m]);return(0,Ut.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,Ut.jsx)(Zj,{}),(0,Ut.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,Ut.jsx)(e5,{isRoot:!p,title:p?p.label:"",backMenuItem:g,animationDirection:t,navigationKey:c,onNavigate:f,content:v?(0,Ut.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:v.map(b=>(0,Ut.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,Ut.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,Ut.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,Ut.jsx)("div",{role:"list",children:m.map(h)})})}),e&&(0,Ut.jsx)(ss,{children:(0,Ut.jsx)(rU,{nudge:e})}),(0,Ut.jsx)(Xn,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,Ut.jsxs)(Xn,{direction:"row",align:"center",justify:"space-between",children:[(0,Ut.jsx)(Sj,{}),(0,Ut.jsx)(Xn,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,Ut.jsx)(dU,{parent:"wp-logo",icon:Au,label:(0,fa.__)("Help","spacepress-admin")})})]})})]})}var y5=nie;var Al=a(iy(),1),Ol=a(we(),1),Td=a(ke(),1);Ay();var Oy=a(Pe(),1);import{useNavigate as rie}from"@wordpress/route";uo();function iie(){let e=rie(),t=(0,Oy.useSelect)(o=>o(Me).getMenuItems(),[]);return{commands:(0,Ol.useMemo)(()=>{let o=new Map,r=new Map;for(let l of t)o.has(l.id)||o.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let p=l.parent?o.get(l.parent):void 0;return p?i(p).concat([l.label]):[l.label]},s=" "+(0,Td._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,Td.sprintf)((0,Td.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:Xk(l.icon)??void 0,callback:({close:p})=>{let c=l.parent_type?r.get(l.id):void 0,f=c?c.to:l.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),p()}}))},[t,e])}}function gU(){return(0,Al.useCommandLoader)({name:"spacepress-admin/navigate",hook:iie}),null}function hU(){let e=(0,Oy.useRegistry)(),t=Ed(),n=(0,Ol.useRef)(!1);(0,Ol.useLayoutEffect)(()=>mU(()=>{n.current=!0,e.dispatch(Al.store).open()}),[e]),(0,Ol.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Al.store).isOpen()?n.current||(e.dispatch(Al.store).close(),Ml("palette")):n.current=!1},Al.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var Ly=a(Pe(),1),bU="core",_5=!1;async function S5(){if(!_5){_5=!0;try{await(0,Ly.resolveSelect)(bU).getPostTypes({per_page:-1})}catch{_5=!1}}}function sie(){try{let t=(0,Ly.select)(bU)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var aie=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function lie(e,t){let n=t.filter(o=>o.slug!=="product");return aie.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function cie(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function die(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=cie(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function R5(e,t){try{let n=sie(),o=e.flatMap(i=>lie(i.path,n));return{menuItems:die(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}uo();var C5=a(we(),1);is();var xU=a(Pe(),1),yU=a(Rt(),1);import{useEntityValidity as pie}from"@spacepress-admin/admin-toolkit";function Dy(){let{isEntityValid:e,documentChanges:t}=pie(),n=(0,xU.useSelect)(i=>i(yU.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function k5(){let{isDirty:e}=Dy();return(0,C5.useEffect)(()=>{Hj(e)},[e]),(0,C5.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Pd=a(L(),1);import{unlock as uie}from"@spacepress-admin/admin-toolkit";import{privateApis as fie}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var E5=a(S(),1),{useRouterState:mie}=uie(fie),gie=150;function T5(){let{isLoading:e,isTransitioning:t}=mie({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,Pd.useState)(0),[r,i]=(0,Pd.useState)(!1);return(0,Pd.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},gie);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Pd.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,E5.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,E5.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}is();Vt();aa();var A5=a(Rt(),1),Ll=a(Pe(),1),MU=a(Id(),1),sr=a(ke(),1);Ue();var AU=a(Tr(),1),bi=a(L(),1);import{errorMessage as yie,getNoticeFromSettledResults as vie,saveDirtyEntitiesSettled as wie,useBlocker as _ie,useRouter as Sie}from"@spacepress-admin/admin-toolkit";ga();var ar=a(S(),1),Rie={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function O5(){let e=Sie(),t=(0,Ll.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=Dy(),{clearEntityRecordEdits:s}=(0,Ll.useDispatch)(A5.store),{createErrorNotice:l}=(0,Ll.useDispatch)(AU.store),p=(0,Ll.useSelect)(N=>i.some(I=>N(A5.store).isSavingEntityRecord(I.kind,I.name,I.key)),[i]),[c,f]=(0,bi.useState)(!1),u=(0,bi.useRef)(!1),m=(0,bi.useRef)(!1),g=(0,bi.useRef)(i),h=(0,bi.useRef)(o);h.current=o;let v=(0,bi.useRef)(!1);v.current=n&&!r?.dirty;let b=c||p||!!r?.saving,y=_ie({shouldBlockFn:({current:N,next:I})=>h.current&&N.pathname!==I.pathname&&!(v.current&&CU(N.pathname,I.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,bi.useEffect)(()=>e.subscribe("onResolved",({toLocation:N})=>{if(RU(N.pathname)||TU(),!!m.current){for(let I of g.current)I.key!==void 0&&s(I.kind,I.name,I.key);m.current=!1,g.current=[]}}),[s,e]);let x=n?(0,sr.__)("Save changes before leaving?","spacepress-admin"):(0,sr.__)("Fix errors before leaving?","spacepress-admin"),R=n?(0,sr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,sr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),w=(0,sr.__)("Discard changes","spacepress-admin"),_=n?M5()?(0,sr.__)("Save Version","spacepress-admin"):(0,sr.__)("Save changes","spacepress-admin"):(0,sr.__)("Continue editing","spacepress-admin"),k=N=>void l(N,{...Rie,icon:(0,ar.jsx)(rt,{icon:HS})}),E=()=>{m.current=!1,g.current=[],y.reset?.()};return y.status==="blocked"?(0,ar.jsx)(es.Root,{open:!0,title:x,onOpenChange:N=>{N||E()},children:(0,ar.jsxs)(es.Popup,{children:[(0,ar.jsxs)(es.Header,{children:[(0,ar.jsx)(es.Heading,{}),(0,ar.jsx)(es.CloseIcon,{})]}),(0,ar.jsx)("p",{children:R}),(0,ar.jsxs)(es.Footer,{children:[(0,ar.jsx)(Dn,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{m.current=!0,g.current=[...i],(0,MU.doAction)("spAdmin.unsavedChangesDiscarded"),y.proceed()},children:w}),(0,ar.jsx)(Dn,{loading:n&&b,disabled:b,loadingAnnouncement:(0,sr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){E();return}if(!u.current){u.current=!0,f(!0),m.current=!1,g.current=[];try{let N=M5();if(N){await N()&&y.proceed();return}let I=await wie({registry:t,dirtyEntityRecords:i});if(r?.dirty&&I.push(...await Promise.allSettled([r.save()])),I.every(C=>C.status==="fulfilled")){y.proceed();return}let M=vie({results:I,messages:{error:(0,sr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});M.kind==="error"&&k(M.message)}catch(N){k(yie(N,(0,sr.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:_})]})]})}):null}var We=a(S(),1),_le=(0,$t.lazy)(()=>import("@spacepress-admin/ai-agent")),Sle=(0,$t.lazy)(()=>Promise.resolve().then(()=>(Fq(),Hq))),{Outlet:Z2,useLoaderData:Wq}=ble(wle),Rle=.2,op=(0,$t.createContext)("");function Cle(e){let t=(0,$t.useRef)(!1),n=J2({select:m=>m.location.pathname}),o=Wq({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=yle(),l=typeof r=="string"?r:void 0,{labels:p,menuItems:c}=(0,Hr.useSelect)(m=>({labels:!l&&i?m(zq.store).getPostType(i)?.labels:void 0,menuItems:m(Me).getMenuItems()}),[l,i]),{fullTitle:f,leafTitle:u}=(0,$t.useMemo)(()=>{let m=l;!m&&i&&(m=n.endsWith("/new")?p?.add_new_item:p?.edit_item);let g=Ty(n,c);if(m){let v=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:Bq(m,v,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.parent?c.find(v=>v.id===g.parent)?.label:void 0;return{fullTitle:Bq(g.label,h,s),leafTitle:g.label}},[n,l,i,p,c,s]);(0,$t.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,$t.useEffect)(()=>{u&&Vj(u)},[u]),(0,$t.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&vle(u,"assertive")},[u])}function kle(){let e=(0,Hr.useSelect)(b=>b(Me).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=gle(),n=(0,$v.useViewportMatch)("medium","<"),[o,r]=(0,$t.useState)(!1),i=(0,Mi.__unstableUseNavigateRegions)(),s=(0,$v.useReducedMotion)(),l=J2({select:b=>String(b.matches.at(-1)?.routeId??"")}),p=J2({select:b=>b.location.pathname});Cle(l),gU(),hU();let{createErrorNotice:c}=(0,Hr.useDispatch)(Gv.store);function f(b){c((0,np.sprintf)((0,np.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:u}=Wq({from:l})??{};(0,$t.useEffect)(()=>{r(!1)},[p,n]);let m=Pr(),g=u?.isPreview&&n&&!m;(0,$t.useEffect)(()=>{Dj(p)},[p]),(0,$t.useEffect)(()=>{if(!e)return;let b=!0,y;return S5(),import("@spacepress-admin/ai-agent").then(({store:x})=>{b&&(y=x,(0,Hr.dispatch)(x).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>R5((0,Hr.select)(Me).getRoutes(),(0,Hr.select)(Me).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,y&&(0,Hr.dispatch)(y).removeContextEntry("sitemap")}},[e]);let h=(0,We.jsx)(Ze,{variant:"minimal",tone:"neutral",icon:lR,onClick:()=>r(!0),label:(0,np.__)("Open sidebar","spacepress-admin"),size:"compact"}),v={type:"tween",duration:s?0:Rle,ease:"easeOut"};return(0,We.jsx)(Mi.SlotFillProvider,{children:(0,We.jsxs)(xle,{children:[(0,We.jsxs)(Wv.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,We.jsx)(T5,{}),(0,We.jsxs)(Wv.ThemeProvider,{color:t.sidebar,children:[n&&!m&&(0,We.jsx)(hle.SidebarToggleFill,{children:h}),(0,We.jsx)(k5,{}),(0,We.jsx)(O5,{}),(0,We.jsx)(jq.CommandMenu,{}),(0,We.jsx)(Gv.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,We.jsx)("div",{...i,ref:i.ref,className:K("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,We.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,We.jsx)(Mi.__unstableAnimatePresence,{children:n&&o&&(0,We.jsx)(Mi.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:v,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,We.jsx)(Mi.__unstableAnimatePresence,{children:n&&o&&!m&&(0,We.jsx)(Mi.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:v,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,We.jsx)(y5,{})})}),!n&&!m&&(0,We.jsx)(mle,{ariaLabel:(0,np.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,We.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,We.jsx)(y5,{})})}),(0,We.jsx)(op.Provider,{value:"base",children:(0,We.jsx)(Z2,{})}),(0,We.jsx)(op.Provider,{value:"stage",children:(0,We.jsx)(Z2,{})}),(0,We.jsx)(op.Provider,{value:"inspector",children:(0,We.jsx)(Z2,{})}),u&&(0,We.jsx)(Wv.ThemeProvider,{color:t.app,children:(0,We.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,We.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,We.jsx)("div",{className:K("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":g}),children:(0,We.jsx)(ss,{children:(0,We.jsx)($t.Suspense,{fallback:null,children:(0,We.jsx)(Sle,{currentRouteId:l})})})})]})})]})})]})]}),(0,We.jsx)(Uq.PluginArea,{onError:f}),e&&(0,We.jsx)(ss,{children:(0,We.jsx)($t.Suspense,{fallback:null,children:(0,We.jsx)(_le,{})})})]})})}var Q2=kle;$2();X2();function $q(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Af();is();Lf();var Ho=a(S(),1),{createRootRoute:Nle,createRoute:Gq,createRouter:Mle,createLazyRoute:Ale,createBrowserHistory:Zq,useLoaderData:Ole,parseHref:Jq}=Ile(Ele),rp=e=>import(e);function oE({children:e,wrapperClassname:t}){let{themeColorSettings:n}=Ple();return(0,Ho.jsx)(Kq.ThemeProvider,{color:n.app,children:(0,Ho.jsx)("div",{className:K("spacepress-admin-layout__surface",t),children:(0,Ho.jsx)(ss,{children:e})})})}function Lle(){let e=(0,rE.useContext)(op);if(!e)return(0,Ho.jsx)(Q2,{});if(e==="stage")return(0,Ho.jsx)(oE,{wrapperClassname:"is-stage",children:(0,Ho.jsx)(Tle,{children:(0,Ho.jsx)(pm,{children:(0,Ho.jsx)("h1",{children:(0,Xq.__)("Route not found","spacepress-admin")})})})})}var eE=Nle({component:Q2,loader:async()=>{await Promise.all([(0,tE.resolveSelect)(nE.store).getEntityRecord("root","__unstableBase"),(0,tE.resolveSelect)(nE.store).getCurrentUser()])}});function qq(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(l=um(s),l.catch(()=>{})));let p=i?await i:!0;await Promise.all(o);let c;if(r)try{c=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:p,title:c}}}function Dle(e,t){return function(){let{inspector:o}=Ole({from:e})??{};switch((0,rE.useContext)(op)){case"inspector":return t.inspector&&o?(0,Ho.jsx)(oE,{wrapperClassname:"is-inspector",children:(0,Ho.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,Ho.jsx)(oE,{wrapperClassname:"is-stage",children:(0,Ho.jsx)(t.stage,{})}):null}return null}}var Yq=({search:e})=>({search:e});function Vle(e,t,n){return n?e.lazy(()=>rp(n).then(o=>Ale(t)({component:Dle(t,o)}))):e}var Hle=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?Gq({getParentRoute:()=>eE,loaderDeps:Yq,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await rp(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await rp(o);if(s)return qq({...n,...s})(i)}}):Gq({getParentRoute:()=>eE,loaderDeps:Yq,path:n.path,loader:qq(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return Vle(r,n.path,n.content_module)});return eE.addChildren(t)};function Qq(e){let t=Pl();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),Sd(n)}function Fle(e){return Zq({parseLocation:()=>{let t=new URL(window.location.href),n=u5(s5(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return Jq(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of i5())o.set(r,i);return Qq(`${window.location.pathname}?${o}`)}})}function Ble(){let e=Pr();return Zq({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=u5(e?s5(t):t);return Jq(n,window.history.state)},createHref:e?Lj:Qq})}function zle(e){if(!Pl())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,ky(i),s),e.replace=(r,i,s)=>o(r,ky(i),s),e}var eY=(e=[])=>{let t=Hle(e),{mountPath:n}=Mf(),o=$q(window.location.pathname,n)==="browser"?Ble():Fle(n),r=zle(o);return Mle({history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:Lle,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Af();is();Lf();uo();var tY=a(Pe(),1);uo();var oY=a(S(),1);function nY(){let t=(0,tY.useSelect)(r=>r(Me).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,oY.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var ip=a(S(),1),{RouterProvider:Wle}=Ule(jle);iY.default.use(hE);function $le(){let e=(0,Fo.useSelect)(n=>n(Me).getRoutes(),[]),t=(0,qv.useMemo)(()=>eY(e),[e]);return(0,ip.jsx)(Wle,{router:t})}async function Gle(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};jj(l),Fj(l),qj(l),e=await Promise.all(e.map(async c=>{if(c.route_module&&c.before_load){let{route:f}=await rp(c.route_module);return{...c,...f}}return c})),e.forEach((0,Fo.dispatch)(Me).registerRoute),t.forEach(c=>{(0,Fo.dispatch)(Me).registerMenuItem(c.id,c)}),n.forEach(c=>{(0,Fo.dispatch)(Me).registerSiteHubHelpMenuItem(c.id,c)}),aj((0,Fo.dispatch)(Me).updateMenuItem),o?.length&&await Promise.all(o.map(async c=>{try{let f=await rp(c);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${c}:`,f)}})),r?.dashboard_widget_types&&(0,Fo.dispatch)(Me).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Fo.dispatch)(Me).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Fo.dispatch)(Me).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let p=(0,rY.createRoot)(s);return p.render((0,ip.jsxs)(qv.StrictMode,{children:[(0,ip.jsx)($le,{}),(0,ip.jsx)(nY,{})]})),()=>{p.unmount();for(let c of e)(0,Fo.dispatch)(Me).unregisterRoute(c.path);for(let c of t)(0,Fo.dispatch)(Me).unregisterMenuItem(c.id);for(let c of n)(0,Fo.dispatch)(Me).unregisterSiteHubHelpMenuItem(c.id)}}var qle=Gle;var Ai=a(Pe(),1);uo();function Yle(e,t){(0,Ai.dispatch)(Me).updateMenuItem(e,t)}function Kle(e){(0,Ai.dispatch)(Me).unregisterSiteHubHelpMenuItem(e)}function Xle(e){(0,Ai.dispatch)(Me).setNudges(e)}function Zle(e){(0,Ai.dispatch)(Me).registerDashboardNotice(e)}function Jle(e){(0,Ai.dispatch)(Me).unregisterDashboardNotice(e)}function Qle(e,t){(0,Ai.dispatch)(Me).updateDashboardNotice(e,t)}function ece(e){(0,Ai.dispatch)(Me).registerModal(e)}function tce(e){(0,Ai.dispatch)(Me).unregisterModal(e)}function nce(e){(0,Ai.dispatch)(Me).setDashboardContext(e)}uo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Af();is();export{R5 as buildSitemapData,qle as init,Pr as isEmbedded,S5 as preloadSitemapData,Zle as registerDashboardNotice,ece as registerModal,nce as setDashboardContext,Xle as setNudges,Mf as siteConfig,Me as store,Jle as unregisterDashboardNotice,tce as unregisterModal,Kle as unregisterSiteHubHelpMenuItem,Qle as updateDashboardNotice,Yle as updateMenuItem};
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
