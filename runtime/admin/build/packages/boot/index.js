import '__i18n__';
var Ij=Object.create;var Yb=Object.defineProperty;var Nj=Object.getOwnPropertyDescriptor;var Aj=Object.getOwnPropertyNames;var Mj=Object.getPrototypeOf,Oj=Object.prototype.hasOwnProperty;var a=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ze=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),yt=(e,t)=>{for(var o in t)Yb(e,o,{get:t[o],enumerable:!0})},Dj=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Aj(t))!Oj.call(e,r)&&r!==o&&Yb(e,r,{get:()=>t[r],enumerable:!(n=Nj(t,r))||n.enumerable});return e};var c=(e,t,o)=>(o=e!=null?Ij(Mj(e)):{},Dj(t||!e||!e.__esModule?Yb(o,"default",{value:e,enumerable:!0}):o,e));var Zn=Ze((bte,XR)=>{"use strict";XR.exports=window.ReactDOM});var JR=Ze(Kb=>{"use strict";var ZR=Zn();Kb.createRoot=ZR.createRoot,Kb.hydrateRoot=ZR.hydrateRoot;var xte});var xl=Ze((wte,QR)=>{"use strict";QR.exports=window.wp.apiFetch});var Jt=Ze((vte,eC)=>{"use strict";eC.exports=window.wp.coreData});var Be=Ze((_te,tC)=>{"use strict";tC.exports=window.wp.data});var Xb=Ze((Ste,oC)=>{"use strict";oC.exports=window.wp.url});function tu(e){return e!=="attachment"&&!e.startsWith("wp_")}var Zb=a(()=>{"use strict"});var P=Ze((Ete,aC)=>{"use strict";aC.exports=window.React});var Ra=Ze((Tte,cC)=>{"use strict";cC.exports=window.wp.theme});function lC(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=lC(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function Lj(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=lC(e))&&(n&&(n+=" "),n+=t);return n}var G,ye=a(()=>{"use strict";G=Lj});var $e=Ze((Ite,dC)=>{"use strict";dC.exports=window.wp.i18n});function qe(e,t){let o=uC.useRef(pC);return o.current===pC&&(o.current=e(t)),o}var uC,pC,so=a(()=>{"use strict";"use client";uC=c(P(),1),pC={}});function ko(e,t,o,n){let r=qe(mC).current;return Vj(r,e,t,o,n)&&gC(r,[e,t,o,n]),r.callback}function fC(e){let t=qe(mC).current;return Fj(t,e)&&gC(t,e),t.callback}function mC(){return{callback:null,cleanup:null,refs:[]}}function Vj(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function Fj(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function gC(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var gs=a(()=>{"use strict";so()});function Ca(e){return Hj>=e}var hC,Hj,ou=a(()=>{"use strict";hC=c(P(),1),Hj=parseInt(hC.version,10)});function Jb(e){if(!bC.isValidElement(e))return null;let t=e,o=t.props;return(Ca(19)?o?.ref:t.ref)??null}var bC,xC=a(()=>{"use strict";bC=c(P(),1);ou()});function yl(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var Qb=a(()=>{"use strict"});function Le(){}var tn,Ve,bt=a(()=>{"use strict";tn=Object.freeze([]),Ve=Object.freeze({})});function yC(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var wC=a(()=>{"use strict"});function vC(e,t){return typeof e=="function"?e(t):e}var _C=a(()=>{"use strict"});function SC(e,t){return typeof e=="function"?e(t):e}var RC=a(()=>{"use strict"});function ot(e,t,o,n,r){if(!o&&!n&&!r&&!e)return nu(t);let i=nu(e);return t&&(i=wl(i,t)),o&&(i=wl(i,o)),n&&(i=wl(i,n)),r&&(i=wl(i,r)),i}function kC(e){if(e.length===0)return CC;if(e.length===1)return nu(e[0]);let t=nu(e[0]);for(let o=1;o<e.length;o+=1)t=wl(t,e[o]);return t}function nu(e){return TC(e)?{...e(CC)}:Bj(e)}function wl(e,t){return TC(t)?t(e):jj(e,t)}function Bj(e){let t={...e};for(let o in t){let n=t[o];EC(o,n)&&(t[o]=PC(n))}return t}function jj(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=yl(e.style,n);break}case"className":{e[o]=ex(e.className,n);break}default:EC(o,n)?e[o]=zj(e[o],n):e[o]=n}}return e}function EC(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function TC(e){return typeof e=="function"}function zj(e,t){return t?e?(...o)=>{let n=o[0];if(IC(n)){let i=n;vl(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:PC(t):e}function PC(e){return e&&((...t)=>{let o=t[0];return IC(o)&&vl(o),e(...t)})}function vl(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function ex(e,t){return t?e?t+" "+e:t:e}function IC(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var CC,NC=a(()=>{"use strict";Qb();CC={}});var wi=a(()=>{"use strict";NC()});function ie(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=Gj(n));let r=Uj(t,o,n);if(o.enabled===!1)return null;let i=o.state??Ve;return qj(e,n,r,i)}function Uj(e,t,o){let{className:n,style:r}=e,{state:i=Ve,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,f=p?vC(n,i):void 0,u=p?SC(r,i):void 0,m=p?yC(i,d):Ve,h=p&&l?Wj(l):void 0,b=p?yl(m,h)??{}:Ve;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=fC([b.ref,Jb(o),...s]):b.ref=ko(b.ref,Jb(o),s):ko(null,null)),p?(f!==void 0&&(b.className=ex(b.className,f)),u!==void 0&&(b.style=yl(b.style,u)),b):Ve}function Wj(e){return Array.isArray(e)?kC(e):ot(void 0,e)}function Gj(e){if(e?.$$typeof!==$j)return e;let t=vi.Children.toArray(e)[0];return vi.isValidElement(t)?t:e}function qj(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=ot(o,t.props);return r.ref=o.ref,vi.cloneElement(t,r)}return Yj(e,o)}function Yj(e,t){return e==="button"?(0,tx.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,tx.createElement)("img",{alt:"",...t,key:t.key}):vi.createElement(e,t)}var vi,tx,$j,Me=a(()=>{"use strict";vi=c(P(),1);gs();xC();Qb();bt();wC();_C();RC();wi();tx=c(P(),1);$j=Symbol.for("react.lazy")});function Kj(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var Xj,je,Ft=a(()=>{"use strict";Xj=Kj("https://base-ui.com/production-error","Base UI"),je=Xj});var S=Ze((ooe,AC)=>{"use strict";AC.exports=window.ReactJSXRuntime});var Zj,_l,ox=a(()=>{"use strict";Zj=c(P(),1),_l={...Zj}});function q(e){let t=qe(Qj).current;return t.next=e,Jj(t.effect),t.trampoline}function Qj(){let e={next:void 0,callback:ez,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function ez(){}var nx,Jj,Ge=a(()=>{"use strict";"use client";ox();so();nx=_l.useInsertionEffect,Jj=nx&&nx!==_l.useLayoutEffect?nx:e=>e()});var MC,tz,j,Ce=a(()=>{"use strict";"use client";MC=c(P(),1),tz=()=>{},j=typeof document<"u"?MC.useLayoutEffect:tz});function ka(e){OC.useEffect(e,tn)}var OC,ru=a(()=>{"use strict";"use client";OC=c(P(),1);bt()});function xo(){let e=qe(on.create).current;return ka(e.disposeEffect),e}var iu,uoe,rx,su,on,Jn=a(()=>{"use strict";"use client";so();ru();iu=null,uoe=globalThis.requestAnimationFrame,rx=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},su=new rx,on=class e{static create(){return new e}static request(t){return su.request(t)}static cancel(t){return su.cancel(t)}currentId=iu;request(t){this.cancel(),this.currentId=su.request(()=>{this.currentId=iu,t()})}cancel=()=>{this.currentId!==iu&&(su.cancel(this.currentId),this.currentId=iu)};disposeEffect=()=>this.cancel}});function In(e){return e==null?e:"current"in e?e.current:e}var ix=a(()=>{"use strict"});function sx(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var DC=a(()=>{"use strict"});var Pe={};yt(Pe,{endingStyle:()=>Sl,startingStyle:()=>hs});var hs,Sl,au=a(()=>{"use strict";hs="data-starting-style",Sl="data-ending-style"});function oz(e){if(!cu){let t=[];cu=t,queueMicrotask(()=>{cu=null,ax.flushSync(()=>{for(let o of t)o()})})}cu.push(e)}function Ea(e,t=!1,o=!1){let n=xo();return q((r,i=null)=>{n.cancel();let s=In(e);if(s==null)return;let l=s,d=()=>{if(!o){ax.flushSync(r);return}oz(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(sx(l).map(f=>f.finished.then(Le))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(sx(l).some(u=>u.pending||u.playState!=="finished")){p();return}d()})}if(t){let f=hs;if(!l.hasAttribute(f)){n.request(p);return}let u=new MutationObserver(()=>{l.hasAttribute(f)||(u.disconnect(),p())});u.observe(l,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}n.request(p)})}var ax,cu,lu=a(()=>{"use strict";"use client";ax=c(Zn(),1);Jn();Ge();bt();ix();DC();au();cu=null});function Eo(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=q(i),l=Ea(n,o,r);LC.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var LC,_i=a(()=>{"use strict";"use client";LC=c(P(),1);Ge();lu()});var nz,rz,To,It=a(()=>{"use strict";au();nz={[hs]:""},rz={[Sl]:""},To={transitionStatus(e){return e==="starting"?nz:e==="ending"?rz:null}}});function Qn(e,t=!1,o=!1,n=!1){let[r,i]=cx.useState(e&&t?"idle":void 0),[s,l]=cx.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),j(()=>{if(!e&&s&&r!=="ending"&&o){let d=on.request(()=>{i("ending")});return()=>{on.cancel(d)}}},[e,s,r,o]),j(()=>{if(!e||t||r===void 0)return;let d=on.request(()=>{i(void 0)});return()=>{on.cancel(d)}},[t,e,r]),j(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=on.request(()=>{i("idle")});return()=>{on.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var cx,Ta=a(()=>{"use strict";"use client";cx=c(P(),1);Ce();Jn()});var Pa=a(()=>{"use strict";bt()});function nt(){let e=qe(yo.create).current;return ka(e.disposeEffect),e}var Rl,yo,ao=a(()=>{"use strict";"use client";so();ru();Rl=0,yo=class e{static create(){return new e}currentId=Rl;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Rl,o()},t)}isStarted(){return this.currentId!==Rl}clear=()=>{this.currentId!==Rl&&(clearTimeout(this.currentId),this.currentId=Rl)};disposeEffect=()=>this.clear}});var VC=a(()=>{"use strict"});var Doe,Loe,FC=a(()=>{"use strict";It();Doe=Pe.startingStyle,Loe=Pe.endingStyle});var HC=a(()=>{"use strict";VC();FC()});var xe=Ze((Foe,BC)=>{"use strict";BC.exports=window.wp.element});function dx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&cz(document)),e.__wpStyleRuntime}function az(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${lx}]`))if(o.getAttribute(lx)===t)return!0;return!1}function jC(e,t,o){if(!e.head)return;let n=dx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(az(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(lx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function cz(e){let t=dx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)jC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function lz(e,t){let o=dx();o.styles.set(e,t);for(let n of o.documents.keys())jC(n,e,t)}var lx,co,Lr=a(()=>{"use strict";lx="data-wp-hash";typeof process>"u",lz("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");co={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function ux(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pz(document)),e.__wpStyleRuntime}function dz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${px}]`))if(o.getAttribute(px)===t)return!0;return!1}function zC(e,t,o){if(!e.head)return;let n=ux(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(dz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(px,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function pz(e){let t=ux();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)zC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function uz(e,t){let o=ux();o.styles.set(e,t);for(let n of o.documents.keys())zC(n,e,t)}var px,Ht,er=a(()=>{"use strict";px="data-wp-hash";typeof process>"u",uz("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');Ht={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function xs({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=bs.useRef(e!==void 0),[i,s]=bs.useState(()=>t),l=r&&e!==void 0?e:i,d=bs.useCallback(p=>{r||s(p)},[]);return[l,d]}var bs,du=a(()=>{"use strict";"use client";bs=c(P(),1)});function UC(){return pu.useContext(fx)}var pu,fx,mx=a(()=>{"use strict";"use client";pu=c(P(),1),fx=pu.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function uu(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=q(r),[,s]=Vr.useState(0),l=qe(mz).current,d=qe(fz).current,p=Vr.useRef(0),f=Vr.useRef(!0),u=Vr.useRef(null),m=Vr.useRef(null),h=q(()=>{f.current||(f.current=!0,s(_=>_+1))}),b=q((_,R)=>{d.set(_,R),h()}),v=q(_=>{d.delete(_),h()}),g=q(_=>{let R=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(k=>{R.set(k.element,{...k.registration.metadata??{},index:k.index}),o.current[k.index]=k.element,n&&(n.current[k.index]=k.registration.label!==void 0?k.registration.label:k.registration.textRef?.current?.textContent??k.element.textContent)}),p.current=o.current.length,R});function x(_){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||_.length<2)return;let R=new MutationObserver(E=>{if(!bz(E))return;let N=null;for(let O of _)if(O.isConnected){if(N&&$C(N,O)>0){R.disconnect(),h();return}N=O}});m.current=R;let k=new Set;for(let E=1;E<_.length;E+=1){let N=hz(_[E-1],_[E]);N&&k.add(N)}k.forEach(E=>R.observe(E,{childList:!0}))}let y=q(()=>{let[_,R]=gz(d),k=g(_),E=u.current,N=!E||E.length!==_.length||_.some((O,M)=>{let $=E[M];return O.index!==$.index||O.element!==$.element||O.registration.index!==$.registration.index||O.registration.metadata!==$.registration.metadata});x(R),u.current=_,f.current=!1,N&&(l.forEach(O=>O(k)),i(k))});j(()=>(!f.current&&u.current&&g(u.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,g]),j(()=>{f.current&&y()}),j(()=>()=>{m.current?.disconnect(),f.current=!0},[]);let C=q(_=>(l.add(_),()=>{l.delete(_)})),w=Vr.useMemo(()=>({register:b,unregister:v,subscribeMapChange:C,nextIndexRef:p}),[b,v,C,p]);return(0,WC.jsx)(fx.Provider,{value:w,children:t})}function fz(){return new Map}function mz(){return new Set}function gz(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>$C(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function hz(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function bz(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function $C(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Vr,WC,gx=a(()=>{"use strict";"use client";Vr=c(P(),1);so();Ge();Ce();mx();WC=c(S(),1)});function mu(){let[,e]=fu.useState({});return fu.useCallback(()=>{e({})},[])}var fu,hx=a(()=>{"use strict";"use client";fu=c(P(),1)});function xz(e,t="mui"){let o=gu.useRef(void 0),n=mu(),r=e??o.current;return gu.useEffect(()=>{o.current==null&&(GC+=1,o.current=`${t}-${GC}`,e==null&&n())},[e,t,n]),r}function Si(e,t){if(qC!==void 0){let o=qC();return e??(t?`${t}-${o}`:o)}return xz(e,t)}var gu,GC,qC,Cl=a(()=>{"use strict";"use client";gu=c(P(),1);ox();hx();GC=0;qC=_l.useId});function at(e){return Si(e,"base-ui")}var Po=a(()=>{"use strict";"use client";Cl()});function ue(e,t,o,n){let r=!1,i=!1,s=n??Ve;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ut=a(()=>{"use strict";bt()});var te={};yt(te,{cancelOpen:()=>qz,chipRemovePress:()=>Tz,clearPress:()=>Ez,closePress:()=>Cz,closeWatcher:()=>Hz,decrementPress:()=>Nz,disabled:()=>Kz,drag:()=>Uz,escapeKey:()=>Fz,focusOut:()=>Vz,imperativeAction:()=>Jz,incrementPress:()=>Iz,initial:()=>Zz,inputBlur:()=>Oz,inputChange:()=>Az,inputClear:()=>Mz,inputPaste:()=>Dz,inputPress:()=>Lz,itemPress:()=>Rz,keyboard:()=>jz,linkPress:()=>kz,listNavigation:()=>Bz,missing:()=>Xz,none:()=>yz,outsidePress:()=>Sz,pointer:()=>zz,popupClose:()=>Gz,scrub:()=>$z,siblingOpen:()=>Yz,swipe:()=>Qz,trackPress:()=>Pz,triggerFocus:()=>_z,triggerHover:()=>vz,triggerPress:()=>wz,wheel:()=>Wz,windowResize:()=>eU});var yz,wz,vz,_z,Sz,Rz,Cz,kz,Ez,Tz,Pz,Iz,Nz,Az,Mz,Oz,Dz,Lz,Vz,Fz,Hz,Bz,jz,zz,Uz,Wz,$z,Gz,qz,Yz,Kz,Xz,Zz,Jz,Qz,eU,YC=a(()=>{"use strict";yz="none",wz="trigger-press",vz="trigger-hover",_z="trigger-focus",Sz="outside-press",Rz="item-press",Cz="close-press",kz="link-press",Ez="clear-press",Tz="chip-remove-press",Pz="track-press",Iz="increment-press",Nz="decrement-press",Az="input-change",Mz="input-clear",Oz="input-blur",Dz="input-paste",Lz="input-press",Vz="focus-out",Fz="escape-key",Hz="close-watcher",Bz="list-navigation",jz="keyboard",zz="pointer",Uz="drag",Wz="wheel",$z="scrub",Gz="popup-close",qz="cancel-open",Yz="sibling-open",Kz="disabled",Xz="missing",Zz="initial",Jz="imperative-action",Qz="swipe",eU="window-resize"});var ft=a(()=>{"use strict";YC()});function KC(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=UC(),f=ys.useRef(-1),[u,m]=ys.useState(i==null&&t?()=>{if(f.current===-1){let g=p.current;p.current+=1,f.current=g}return f.current}:-1),h=i??u,b=ys.useRef(null),v=ys.useCallback(g=>{let x=b.current;x&&l(x),b.current=g,g&&s(g,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return j(()=>{if(i==null)return d(g=>{let x=b.current?g.get(b.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:v,index:h}}var ys,XC=a(()=>{"use strict";"use client";ys=c(P(),1);Ce();mx()});var ane,cne,ZC=a(()=>{"use strict";It();ane=Pe.startingStyle,cne=Pe.endingStyle});var JC=a(()=>{"use strict"});var QC=a(()=>{"use strict"});function hu(){return typeof window<"u"}function Nt(e){return bu(e)?(e.nodeName||"").toLowerCase():"#document"}function Fe(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function or(e){var t;return(t=(bu(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function bu(e){return hu()?e instanceof Node||e instanceof Fe(e).Node:!1}function Ee(e){return hu()?e instanceof Element||e instanceof Fe(e).Element:!1}function Oe(e){return hu()?e instanceof HTMLElement||e instanceof Fe(e).HTMLElement:!1}function Bo(e){return!hu()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Fe(e).ShadowRoot}function vs(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Bt(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function ek(e){return/^(table|td|th)$/.test(Nt(e))}function kl(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function xu(e){let t=Ee(e)?Bt(e):e;return ws(t.transform)||ws(t.translate)||ws(t.scale)||ws(t.rotate)||ws(t.perspective)||!yu()&&(ws(t.backdropFilter)||ws(t.filter))||rU.test(t.willChange||"")||iU.test(t.contain||"")}function tk(e){let t=tr(e);for(;Oe(t)&&!nr(t);){if(xu(t))return t;if(kl(t))return null;t=tr(t)}return null}function yu(){return bx==null&&(bx=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),bx}function nr(e){return/^(html|body|#document)$/.test(Nt(e))}function Bt(e){return Fe(e).getComputedStyle(e)}function El(e){return Ee(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function tr(e){if(Nt(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Bo(e)&&e.host||or(e);return Bo(t)?t.host:t}function ok(e){let t=tr(e);return nr(t)?(e.ownerDocument||e).body:Oe(t)&&vs(t)?t:ok(t)}function Ri(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=ok(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Fe(r);if(i){let l=wu(s);return t.concat(s,s.visualViewport||[],vs(r)?r:[],l&&o?Ri(l):[])}else return t.concat(r,Ri(r,[],o))}function wu(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var rU,iU,ws,bx,ct=a(()=>{"use strict";rU=/transform|translate|scale|rotate|perspective|filter/,iU=/paint|layout|strict|content/,ws=e=>!!e&&e!=="none"});function nk(e=!1){let t=vu.useContext(xx);if(t===void 0&&!e)throw new Error(je(16));return t}var vu,xx,yx=a(()=>{"use strict";"use client";Ft();vu=c(P(),1),xx=vu.createContext(void 0)});function ik(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:rk.useMemo(()=>{let p={onKeyDown(f){o&&t&&f.key!=="Tab"&&f.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var rk,sk=a(()=>{"use strict";"use client";rk=c(P(),1)});function ve(e){return e?.ownerDocument||document}var jt=a(()=>{"use strict";ct()});function Ia(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(Fe(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var wx=a(()=>{"use strict";jt()});function jo(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=Na.useRef(null),l=nk(!0),d=i??l!==void 0,{props:p}=ik({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),f=Na.useCallback(()=>{let h=s.current;vx(h)&&d&&t&&p.disabled===void 0&&h.disabled&&(h.disabled=!1)},[t,p.disabled,d]);j(f,[f]);let u=Na.useCallback((h={})=>{let{onClick:b,onMouseDown:v,onKeyUp:g,onKeyDown:x,onPointerDown:y,...C}=h;return ot({onClick(w){if(t){w.preventDefault();return}b?.(w)},onMouseDown(w){t||v?.(w)},onKeyDown(w){if(t||(vl(w),x?.(w),w.baseUIHandlerPrevented))return;let _=w.target===w.currentTarget,R=w.currentTarget,k=vx(R),E=!r&&sU(R),N=_&&(r?k:!E),O=w.key==="Enter",M=w.key===" ",$=R.getAttribute("role"),A=$?.startsWith("menuitem")||$==="option"||$==="gridcell";if(_&&d&&M){if(w.defaultPrevented&&A)return;w.preventDefault(),(!r||k)&&(w.preventBaseUIHandler(),Ia(R,w));return}if(!N||r||!M&&!O){_&&E&&M&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),O&&(w.preventBaseUIHandler(),Ia(R,w)))},onKeyUp(w){if(!t){if(vl(w),g?.(w),w.target===w.currentTarget&&r&&d&&vx(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!d&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),Ia(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}y?.(w)}},r?{type:"button"}:{role:"button"},p,C)},[t,p,d,r]),m=q(h=>{s.current=h,f()});return{getButtonProps:u,buttonRef:m}}function vx(e){return Oe(e)&&e.tagName==="BUTTON"}function sU(e){return Oe(e)&&e.tagName==="A"&&!!e.href}var Na,_u=a(()=>{"use strict";"use client";Na=c(P(),1);ct();Ge();Ce();wi();yx();sk();wx()});var Tl=a(()=>{"use strict";_u()});function _e(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var rr=a(()=>{"use strict"});function Je(e){let t=qe(aU,e).current;return t.next=e,j(t.effect),t}function aU(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Ci=a(()=>{"use strict";"use client";Ce();so()});var ak=a(()=>{"use strict"});var ck=a(()=>{"use strict"});var lk=a(()=>{"use strict"});var dk=a(()=>{"use strict"});var pk=a(()=>{"use strict"});var Ane,Mne,uk=a(()=>{"use strict";It();Ane=Pe.startingStyle,Mne=Pe.endingStyle});var fk=a(()=>{"use strict";ck();lk();QC();dk();pk();ak();uk()});function mU(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var gU,hU,mk,_s,Ss,Su=a(()=>{"use strict";({userAgent:gU,platform:hU,maxTouchPoints:mk}=mU()),_s=gU.toLowerCase(),Ss=hU.toLowerCase()});var Rx={};yt(Rx,{android:()=>hk,apple:()=>Sx,ios:()=>_x,linux:()=>xU,mac:()=>bk,windows:()=>bU});var _x,gk,hk,bk,bU,xU,Sx,Cx=a(()=>{"use strict";Su();_x=/^i(os$|p)/.test(Ss)||Ss==="macintel"&&mk>1,gk="android",hk=Ss===gk||_s.includes(gk),bk=!_x&&Ss.startsWith("mac"),bU=Ss.startsWith("win"),xU=!hk&&/^(linux|chrome os)/.test(Ss),Sx=bk||_x});var Ex={};yt(Ex,{blink:()=>wU,gecko:()=>yU,webkit:()=>kx});var kx,yU,wU,xk=a(()=>{"use strict";Su();kx=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),yU=!kx&&_s.includes("firefox"),wU=!kx&&_s.includes("chrom")});var Tx={};yt(Tx,{voiceOver:()=>vU});var vU,yk=a(()=>{"use strict";Cx();vU=Sx});var Px={};yt(Px,{jsdom:()=>_U});var _U,wk=a(()=>{"use strict";Su();_U=/jsdom|happydom/.test(_s)});var Ix={};yt(Ix,{iOS:()=>SU});var SU,vk=a(()=>{"use strict";SU="@supports (-webkit-touch-callout: none)"});var Qe={};yt(Qe,{engine:()=>Ex,env:()=>Px,mediaQuery:()=>Ix,os:()=>Rx,screenReader:()=>Tx});var _k=a(()=>{"use strict";Cx();xk();yk();wk();vk()});var nn=a(()=>{"use strict";_k()});function Ru(e,t){return vs(e)?e:t}function kk(e,t,o){return/hidden|clip/.test(e.getComputedStyle(Ru(t,o)).overflowY)}function RU(e){if(typeof document>"u")return!1;let t=ve(e);return Fe(t).innerWidth-t.documentElement.clientWidth>0}function CU(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=ve(e),n=o.documentElement,r=o.body,i=Ru(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function kU(e){let t=ve(e),o=t.documentElement,n=t.body,r=Ru(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function EU(e){let t=ve(e),o=t.documentElement,n=t.body,r=Fe(o),i=0,s=0,l=!1,d=on.create();if(Qe.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let h=r.getComputedStyle(o),b=r.getComputedStyle(n),x=(h.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,Sk={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},Ck=o.style.scrollBehavior,Rk={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let y=o.scrollHeight>o.clientHeight,C=o.scrollWidth>o.clientWidth,w=h.overflowY==="scroll"||b.overflowY==="scroll",_=h.overflowX==="scroll"||b.overflowX==="scroll",R=Math.max(0,r.innerWidth-n.clientWidth),k=Math.max(0,r.innerHeight-n.clientHeight),E=parseFloat(b.marginTop)+parseFloat(b.marginBottom),N=parseFloat(b.marginLeft)+parseFloat(b.marginRight),O=Ru(o,n);if(l=CU(e),l){o.style.scrollbarGutter=x,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||w)&&(o.style.overflowY="scroll"),(C||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:E||k?`calc(100dvh - ${E+k}px)`:"100dvh",width:N||R?`calc(100vw - ${N+R}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function f(){Object.assign(o.style,Sk),Object.assign(n.style,Rk),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=Ck)}function u(){f(),d.request(p)}p();let m=_e(r,"resize",u);return()=>{d.cancel(),f(),typeof r.removeEventListener=="function"&&m()}}function Cu(e=!0,t=null){j(()=>{if(e)return TU.acquire(t)},[e,t])}var Sk,Rk,Ck,Nx,TU,Ax=a(()=>{"use strict";"use client";ct();rr();nn();jt();Ce();ao();Jn();Sk={},Rk={},Ck="";Nx=class{lockCount=0;restore=null;timeoutLock=yo.create();timeoutUnlock=yo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=ve(t),n=o.documentElement,r=o.body,i=Fe(n);if(kk(i,n,r)){let l=new i.MutationObserver(()=>{kk(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=Qe.os.ios||!RU(t);this.restore=s?kU(t):EU(t)}},TU=new Nx});function Io(e){e.preventDefault(),e.stopPropagation()}function Ek(e){return"nativeEvent"in e}function ir(e){return e.pointerType===""&&e.isTrusted?!0:Qe.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Aa(e){return Qe.env.jsdom?!1:!Qe.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(Qe.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function zo(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function Tk(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var rn=a(()=>{"use strict";nn()});function zt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Bo(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function Nn(e,t){let o=e;for(;o;){if(Ee(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Bo(o)?o.host:null)}return null}function Ye(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var Pk=a(()=>{"use strict";ct()});var Pl,Mx,Il,Nl,Ox,ku,Eu=a(()=>{"use strict";Pl="data-base-ui-focusable",Mx="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Il="ArrowLeft",Nl="ArrowRight",Ox="ArrowUp",ku="ArrowDown"});var T={};yt(T,{align:()=>AU,anchorHidden:()=>Vx,closed:()=>Lx,endingStyle:()=>IU,open:()=>Dx,side:()=>NU,startingStyle:()=>PU});var Dx,Lx,PU,IU,Vx,NU,AU,Ik=a(()=>{"use strict";au();Dx="data-open",Lx="data-closed",PU=hs,IU=Sl,Vx="data-anchor-hidden",NU="data-side",AU="data-align"});var Ne={};yt(Ne,{popupOpen:()=>Tu,pressed:()=>Fx});var Tu,Fx,Nk=a(()=>{"use strict";Tu="data-popup-open",Fx="data-pressed"});var MU,OU,DU,LU,VU,Ma,Ak,An,Oa,fe=a(()=>{"use strict";It();Ik();Nk();MU={[Tu]:""},OU={[Tu]:"",[Fx]:""},DU={[Dx]:""},LU={[Lx]:""},VU={[Vx]:""},Ma={open(e){return e?MU:null}},Ak={open(e){return e?OU:null}},An={open(e){return e?DU:LU},anchorHidden(e){return e?VU:null}},Oa={...An,...To}});var nre,Al,Pu=a(()=>{"use strict";fe();nre=Ne.popupOpen,Al="data-trigger-disabled"});function ki(e,t){if(!Ee(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Al);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(Al);return!1}function Iu(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function Mk(e){return e.matches("html,body")}function Fr(e){return Oe(e)&&e.matches(Mx)}function Bx(e){return Nn(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Mx}`)!=null}function Ml(e){return e?e.getAttribute("role")==="combobox"&&Fr(e):!1}function Ok(e){if(!e||Qe.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Rs(e){return e?e.hasAttribute(Pl)?e:e.querySelector(`[${Pl}]`)||e:null}var wo=a(()=>{"use strict";ct();nn();Pk();Eu();Pu()});function FU(e,t){return t!=null&&!zo(t)?0:typeof e=="function"?e():e}function Mn(e,t,o){let n=FU(e,o);return typeof n=="number"?n:n?.[t]}function jx(e){return typeof e=="function"?e():e}function Nu(e,t){return t||e==="click"||e==="mousedown"}function Dk(e){return e?.includes("mouse")&&e!=="mousedown"}var Ol=a(()=>{"use strict";rn();wo()});function HU(e,t){e.current=t.current}function zx(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=vo.useRef(o),i=vo.useRef(o),s=vo.useRef(null),l=vo.useRef(null),d=nt();return j(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:Mn(r.current,"open"),close:Mn(o,"close")}},[o,s,r,i]),(0,Lk.jsx)(Vk.Provider,{value:vo.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function Ux(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=vo.useContext(Vk),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:f,timeout:u}=r,[m,h]=vo.useState(!1),b=vo.useRef(o);return j(()=>{b.current=o},[o]),j(()=>{function v(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,u.clear()}if(i.current&&!o&&i.current===n){if(h(!1),l){let g=n;return u.start(l,()=>{e.select("open")||i.current&&i.current!==g||v()}),()=>{(b.current||i.current!==g)&&u.clear()}}v()}},[o,n,i,s,l,d,p,u,e]),j(()=>{if(!o)return;let v=p.current,g=i.current;u.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:h},i.current=n,s.current={open:0,close:Mn(d.current,"close")},g!==null&&g!==n?(h(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,ue(te.none))):(h(!1),v?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,u]),j(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,HU(s,d),u.clear()}},[p,i,s,n,d,u]),vo.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:m}),[i,f,s,m])}var vo,Lk,Vk,Fk=a(()=>{"use strict";"use client";vo=c(P(),1);ao();Ce();Ol();ut();ft();Lk=c(S(),1),Vk=vo.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new yo,currentIdRef:{current:null},currentContextRef:{current:null}})});function lo(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Cs=a(()=>{"use strict"});var Hk,Da,Au,Mu=a(()=>{"use strict";Hk={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Da={...Hk,position:"fixed",margin:0,top:0,left:0},Au={...Hk,position:"absolute"}});var Ou,Bk,La,Wx=a(()=>{"use strict";"use client";Ou=c(P(),1);Ce();nn();Mu();Bk=c(S(),1),La=Ou.forwardRef(function(t,o){let[n,r]=Ou.useState();return j(()=>{Qe.screenReader.voiceOver&&Qe.engine.webkit&&r("button")},[]),(0,Bk.jsx)("span",{...t,ref:o,style:Da,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function Lu(e,t,o){return On(e,Ei(t,o))}function ar(e,t){return typeof e=="function"?e(t):e}function Qt(e){return e.split("-")[0]}function Uo(e){return e.split("-")[1]}function Vu(e){return e==="x"?"y":"x"}function Vl(e){return e==="y"?"height":"width"}function No(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Fl(e){return Vu(No(e))}function Uk(e,t,o){o===void 0&&(o=!1);let n=Uo(e),r=Fl(e),i=Vl(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Dl(s)),[s,Dl(s)]}function Wk(e){let t=Dl(e);return[Du(e),t,Du(t)]}function Du(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function UU(e,t,o){switch(e){case"top":case"bottom":return o?t?zk:jk:t?jk:zk;case"left":case"right":return t?jU:zU;default:return[]}}function $k(e,t,o,n){let r=Uo(e),i=UU(Qt(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Du)))),i}function Dl(e){let t=Qt(e);return BU[t]+e.slice(t.length)}function WU(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function Fu(e){return typeof e!="number"?WU(e):{top:e,right:e,bottom:e,left:e}}function Hr(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var Ei,On,Ti,Ll,sr,BU,jk,zk,jU,zU,Br=a(()=>{"use strict";Ei=Math.min,On=Math.max,Ti=Math.round,Ll=Math.floor,sr=e=>({x:e,y:e}),BU={left:"right",right:"left",bottom:"top",top:"bottom"};jk=["left","right"],zk=["right","left"],jU=["top","bottom"],zU=["bottom","top"]});function jr(e,t){return t<0||t>=e.length}function ks(e,t){return Pi(e.current,{disabledIndices:t})}function Va(e,t){return Pi(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function Gk(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>Pi(e,{startingIndex:t,decrement:n,disabledIndices:s}),f,u=!1;if(!r)f=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let m=n?-1:e.length;i&&t!==m?f=-1:(f=n?d:l,u=!0)}else f=p();return{index:jr(e,f)?-1:f,wrapped:u}}function Pi(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&zr(e,i,n));return i}function zr(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!Es(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function $U(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Es(e,t=e?Bt(e):null){return!e||!e.isConnected||!t||$U(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Fa=a(()=>{"use strict";ct()});function qU(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Bo(o)?o.host:null}function Gx(e){for(let t of Array.from(e.children))if(Nt(t)==="summary")return t;return null}function YU(e,t){let o=Gx(t);return!!o&&(e===o||de(o,e))}function qk(e){let t=e?Nt(e):"";return e!=null&&e.matches(GU)&&(t!=="summary"||e.parentElement!=null&&Nt(e.parentElement)==="details"&&Gx(e.parentElement)===e)&&(t!=="details"||Gx(e)==null)&&(t!=="input"||e.type!=="hidden")}function Yk(e){if(!qk(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=qU(t)){let o=t!==e,n=Nt(t)==="slot";if(t.hasAttribute("inert")||o&&Nt(t)==="details"&&!t.open&&!YU(e,t)||t.hasAttribute("hidden")||!n&&!KU(t,o))return!1}return!0}function KU(e,t){let o=Bt(e);return t?o.display!=="none":Es(e,o)}function Kk(e){let t=e.tabIndex;if(t<0){let o=Nt(e);if(o==="details"||o==="audio"||o==="video"||Oe(e)&&e.isContentEditable)return 0}return t}function $x(e){if(Nt(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function XU(e,t){let o=$x(e);if(!o)return!0;let n=t.find(r=>{let i=$x(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=$x(r);return i?.name===o.name&&i.form===o.form})===o}function Xk(e){if(Oe(e)&&Nt(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Oe(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function Zk(e,t){Xk(e).forEach(o=>{qk(o)&&t.push(o),Zk(o,t)})}function Jk(e,t,o){Xk(e).forEach(n=>{Oe(n)&&n.matches(t)&&o.push(n),Jk(n,t,o)})}function Hu(e){return Yk(e)&&Kk(e)>=0}function qx(e){let t=[];return Zk(e,t),t.filter(Yk)}function Hl(e){let t=qx(e);return t.filter(o=>Kk(o)>=0&&XU(o,t))}function Qk(e,t){let o=Hl(e),n=o.length;if(n===0)return;let r=zt(ve(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function Bu(e){return Qk(ve(e).body,1)||e}function ju(e){return Qk(ve(e).body,-1)||e}function Ts(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function eE(e){Hl(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function Yx(e){let t=[];Jk(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var GU,zu=a(()=>{"use strict";ct();jt();wo();Fa();GU='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function sn(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...sn(e,r.id,o)])}function Kx(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var Ha=a(()=>{"use strict"});function cr(e){return`data-base-ui-${e}`}var Bl=a(()=>{"use strict"});function Ba(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(Uu);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Le;let s=requestAnimationFrame(i);return Uu=s,()=>{Uu===s&&(cancelAnimationFrame(s),Uu=0)}}var Uu,Xx=a(()=>{"use strict";bt();Uu=0});function iE(e){return e?Bo(e)?e.host:iE(e.parentNode):null}function ZU(e,t,o,{mark:n=!0}){let r=oE(t,e),i=n?rE(t,nE(r),new Set(r)):[],s=[],l=[];if(o){let d=oE(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);rE(t,nE(p),new Set(p)).forEach(u=>{let m=u.getAttribute("aria-hidden"),h=m!==null&&m!=="false",b=(jl.get(u)||0)+1;jl.set(u,b),s.push(u),b===1&&h&&Wu.add(u),h||u.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(zl.get(d)||0)+1;zl.set(d,p),l.push(d),p===1&&d.setAttribute(tE,"")}),Zx+=1,()=>{s.forEach(d=>{let p=(jl.get(d)||0)-1;jl.set(d,p),p||(Wu.has(d)||d.removeAttribute("aria-hidden"),Wu.delete(d))}),n&&l.forEach(d=>{let p=(zl.get(d)||0)-1;zl.set(d,p),p||d.removeAttribute(tE)}),Zx-=1,Zx||(jl=new WeakMap,Wu=new WeakSet,zl=new WeakMap)}}function Jx(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=ve(e[0]).body;return ZU(e,r,o,{mark:n})}var tE,jl,Wu,zl,Zx,oE,nE,rE,sE=a(()=>{"use strict";ct();jt();tE="data-base-ui-inert",jl=new WeakMap,Wu=new WeakSet,zl=new WeakMap,Zx=0;oE=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=iE(o);return e.contains(n)?n:null}).filter(o=>o!=null),nE=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},rE=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{Nt(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var aE,$u,JU,QU,Hre,Bre,cE,lE,dE,Ps=a(()=>{"use strict";aE={style:{transition:"none"}},$u="data-base-ui-click-trigger",JU="data-base-ui-swipe-ignore",QU="data-swipe-ignore",Hre=`[${JU}]`,Bre=`[${QU}]`,cE={fallbackAxisSide:"none"},lE={fallbackAxisSide:"end"},dE={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Gu(e={}){let{ref:t,container:o,componentProps:n=Ve,elementProps:r}=e,i=Si(),l=ey()?.portalNode,[d,p]=mt.useState(null),[f,u]=mt.useState(null),m=q(g=>{g!==null&&u(g)}),h=mt.useRef(null);j(()=>{if(o===null){h.current&&(h.current=null,u(null),p(null));return}let g=(o&&(bu(o)?o:o.current))??l??document.body;if(g==null){h.current&&(h.current=null,u(null),p(null));return}h.current!==g&&(h.current=g,u(null),p(g))},[o,l]);let b=ie("div",n,{ref:[t,m],props:[{id:i,[eW]:""},r]}),v=d&&b?Qx.createPortal(b,d):null;return{node:f,nodeId:mt.isValidElement(b)?b.props.id:void 0,subtree:v}}var mt,Qx,Is,pE,ey,eW,Ul,qu=a(()=>{"use strict";"use client";mt=c(P(),1),Qx=c(Zn(),1);ct();rr();Cs();Cl();Ce();Ge();bt();Wx();zu();ut();ft();Bl();Me();Ps();Is=c(S(),1),pE=mt.createContext(null),ey=()=>mt.useContext(pE),eW=cr("portal");Ul=mt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:f,nodeId:u,subtree:m}=Gu({container:l,ref:o,componentProps:t,elementProps:p}),h=mt.useRef(null),b=mt.useRef(null),v=mt.useRef(null),g=mt.useRef(null),[x,y]=mt.useState(null),C=mt.useRef(!1),w=x?.modal,_=x?.open,R=!!x&&!x.modal&&x.open&&!!f;mt.useEffect(()=>{if(!f||w)return;function E(N){f&&N.relatedTarget&&Ts(N)&&(N.type==="focusin"?C.current&&(Yx(f),C.current=!1):(eE(f),C.current=!0))}return lo(_e(f,"focusin",E,!0),_e(f,"focusout",E,!0))},[f,w]),j(()=>{!f||_!==!0||!C.current||(Yx(f),C.current=!1)},[_,f]);let k=mt.useMemo(()=>({beforeOutsideRef:h,afterOutsideRef:b,beforeInsideRef:v,afterInsideRef:g,portalNode:f,setFocusManagerState:y}),[f]);return(0,Is.jsxs)(mt.Fragment,{children:[m,(0,Is.jsxs)(pE.Provider,{value:k,children:[R&&f&&(0,Is.jsx)(La,{"data-type":"outside",ref:h,onFocus:E=>{if(Ts(E,f))v.current?.focus();else{let N=x?x.domReference:null;ju(N)?.focus()}}}),R&&f&&(0,Is.jsx)("span",{role:d,"aria-owns":u,style:dE}),f&&Qx.createPortal(s,f),R&&f&&(0,Is.jsx)(La,{"data-type":"outside",ref:b,onFocus:E=>{if(Ts(E,f))g.current?.focus();else{let N=x?x.domReference:null;Bu(N)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ue(te.focusOut,E.nativeEvent))}}})]})]})})});function uE(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var fE=a(()=>{"use strict"});var Ns,tW,oW,nW,Ii,an,Ur=a(()=>{"use strict";"use client";Ns=c(P(),1),tW=c(S(),1),oW=Ns.createContext(null),nW=Ns.createContext(null),Ii=()=>Ns.useContext(oW)?.id||null,an=e=>{let t=Ns.useContext(nW);return e??t}});function rW(e,t){let o=Fe(Ye(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(ir(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function ty(){Ni=Ni.filter(e=>e.deref()?.isConnected)}function gE(e){ty(),e&&Nt(e)!=="body"&&(Ni.push(new WeakRef(e)),Ni.length>mE&&(Ni=Ni.slice(-mE)))}function hE(){return ty(),Ni[Ni.length-1]?.deref()}function iW(e){return e?Hu(e)?e:Hl(e)[0]||e:null}function bE(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=qx(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Hu(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function $l(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:m,beforeContentFocusGuardRef:h,externalTree:b,getInsideElements:v}=e,g=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:C,dataRef:w}=t.context,_=q(()=>w.current.floatingContext?.nodeId),R=r===!1,k=Ml(x)&&R,E=Je(r),N=Je(i),O=Je(s),M=Je(f),$=Je(g),A=an(b),L=ey(),I=eo.useRef(!1),D=eo.useRef(!1),X=eo.useRef(!1),B=eo.useRef(null),V=eo.useRef(""),H=eo.useRef(""),Y=eo.useRef(null),W=eo.useRef(null),Q=ko(Y,h,L?.beforeInsideRef),F=ko(W,L?.afterInsideRef),U=nt(),Z=nt(),K=xo(),me=L!=null,oe=Rs(y),he=q((ee=oe)=>ee?Hl(ee):[]),we=q(()=>v?.().filter(ee=>ee!=null)??[]);eo.useEffect(()=>{if(n||!d)return;function ee(ae){ae.key==="Tab"&&de(oe,zt(ve(oe)))&&he().length===0&&!k&&Io(ae)}let ge=ve(oe);return _e(ge,"keydown",ee)},[n,oe,d,k,he]),eo.useEffect(()=>{if(n||!g)return;let ee=ve(oe);function ge(){X.current=!1}function ae(Xe){let le=Ye(Xe),Ae=we(),ne=de(y,le)||de(x,le)||de(L?.portalNode,le)||Ae.some(Ie=>Ie===le||de(Ie,le));X.current=!ne,H.current=Xe.pointerType||"keyboard",Nn(le,`[${$u}]`)&&(D.current=!0,Z.start(0,()=>{D.current=!1}))}function Re(){H.current="keyboard"}return lo(_e(ee,"pointerdown",ae,!0),_e(ee,"pointerup",ge,!0),_e(ee,"pointercancel",ge,!0),_e(ee,"keydown",Re,!0),ge)},[n,y,x,oe,g,L,Z,we]),eo.useEffect(()=>{if(n||!p)return;let ee=ve(oe);function ge(){D.current=!0,Z.start(0,()=>{D.current=!1})}function ae(Ae){let ne=Ye(Ae);Hu(ne)&&(B.current=ne)}function Re(Ae){let ne=Ae.relatedTarget,Ie=Ae.currentTarget,it=Ye(Ae);d&&ne==null&&it!=null&&de(y,it)&&gE(it),queueMicrotask(()=>{let pt=_(),z=t.context.triggerElements,J=we(),Te=ne?.hasAttribute(cr("focus-guard"))&&[Y.current,W.current,L?.beforeInsideRef.current,L?.afterInsideRef.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,In(m),In(u)].includes(ne),re=!(de(x,ne)||de(y,ne)||de(ne,y)||de(L?.portalNode,ne)||J.some(pe=>pe===ne||de(pe,ne))||z.hasMatchingElement(pe=>de(pe,ne))||Te||A&&(sn(A.nodesRef.current,pt).find(pe=>de(pe.context?.elements.floating,ne)||de(pe.context?.elements.domReference,ne))||Kx(A.nodesRef.current,pt).find(pe=>[pe.context?.elements.floating,Rs(pe.context?.elements.floating)].includes(ne)||pe.context?.elements.domReference===ne)));if(Ie===x&&oe&&bE(oe),l&&Ie!==x&&!Es(it)&&zt(ee)===ee.body){if(Oe(oe)&&(oe.focus(),l==="popup")){K.request(()=>{oe.focus()});return}let pe=he(),Pt=B.current,ht=(Pt&&pe.includes(Pt)?Pt:null)||pe[pe.length-1]||oe;Oe(ht)&&ht.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(k||!d)&&ne&&re&&!D.current&&(k||ne!==hE())&&(I.current=!0,t.setOpen(!1,ue(te.focusOut,Ae)))})}function Xe(){X.current||(w.current.insideReactTree=!0,U.start(0,()=>{w.current.insideReactTree=!1}))}let le=Oe(x)?x:null;if(!(!y&&!le))return lo(le&&_e(le,"focusout",Re),le&&_e(le,"pointerdown",ge),y&&_e(y,"focusin",ae),y&&_e(y,"focusout",Re),y&&L&&_e(y,"focusout",Xe,!0))},[n,x,y,oe,d,A,L,t,p,l,he,k,_,w,U,Z,K,u,m,we]),eo.useEffect(()=>{if(n||!y||!g)return;let ee=Array.from(L?.portalNode?.querySelectorAll(`[${cr("portal")}]`)||[]),ae=(A?Kx(A.nodesRef.current,_()):[]).find(Ie=>Ml(Ie.context?.elements.domReference||null))?.context?.elements.domReference,Xe=[...[y,...ee,Y.current,W.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,...we()],ae,In(m),In(u),k?x:null].filter(Ie=>Ie!=null),le=Jx(Xe,{ariaHidden:d||k,mark:!1}),Ae=[y,...ee].filter(Ie=>Ie!=null),ne=Jx(Ae);return()=>{ne(),le()}},[g,n,x,y,d,L,k,A,_,u,m,we]),j(()=>{if(!g||n||!Oe(oe))return;V.current="",H.current="";let ee=ve(oe),ge=zt(ee);queueMicrotask(()=>{let ae=E.current,Re=typeof ae=="function"?ae(M.current||""):ae;if(Re===void 0||Re===!1||de(oe,ge))return;let le=null,Ae=()=>(le==null&&(le=he(oe)),le[0]||oe),ne;Re===!0||Re===null?ne=Ae():ne=In(Re),ne=ne||Ae();let Ie=de(oe,zt(ee)),it=w.current.openEvent,pt=it?.type==="mousedown"&&ir(it);Ba(ne,{sync:pt,preventScroll:ne===oe,shouldFocus(){if(!$.current)return!1;if(Ie)return!0;let z=zt(ee);return!(z!==ne&&de(oe,z))}})})},[n,g,oe,he,E,M,$,w]);let ce=eo.useRef(null);j(()=>{if(n||!oe){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ee=ve(oe),ge=zt(ee),ae=M.current==null;gE(ge);function Re(le){if(le.open||(V.current=rW(le.nativeEvent,H.current)),(le.reason===te.focusOut&&le.triggerElement?.hasAttribute(cr("focus-guard"))||le.reason===te.triggerHover&&le.nativeEvent.type==="mouseleave")&&(I.current=!0),le.reason===te.outsidePress)if(le.nested)I.current=!1;else if(ir(le.nativeEvent)||Aa(le.nativeEvent))I.current=!1;else{let Ae=!1;ve(oe).createElement("div").focus({get preventScroll(){return Ae=!0,!1}}),Ae?I.current=!1:I.current=!0}}C.on("openchange",Re);function Xe(le){let Ae=N.current,ne=typeof Ae=="function"?Ae(le):Ae;if(ne===void 0||ne===!1)return null;ne===null&&(ne=!0);let Ie=x?.isConnected?x:null,it=ge?.isConnected&&Nt(ge)!=="body"?ge:null,pt=ae?it||Ie:Ie||it;return pt||(pt=hE()||null),typeof ne=="boolean"?pt:In(ne)||pt||null}return()=>{C.off("openchange",Re);let le=zt(ee),Ae=we(),ne=de(y,le)||Ae.some(J=>J===le||de(J,le))||A&&sn(A.nodesRef.current,_(),!1).some(J=>de(J.context?.elements.floating,le)),Ie=N.current,it=V.current,pt=Xe(it),z={cancelled:!1};ce.current=z,queueMicrotask(()=>{ce.current===z&&(ce.current=null);let J=iW(pt),Te=O.current??typeof Ie!="boolean";if(!z.cancelled&&Ie&&!I.current&&Oe(J)&&(!(!Te&&J!==le&&le!==ee.body)||ne)){let re={preventScroll:!0};it==="keyboard"&&(re.focusVisible=!0),J.focus(re)}I.current=!1})}},[n,y,oe,N,O,M,C,A,x,_,we]),j(()=>{if(!Qe.engine.webkit||g||!y)return;let ee=zt(ve(y));!Oe(ee)||!Fr(ee)||de(y,ee)&&ee.blur()},[g,y]),j(()=>{if(!(n||!L))return L.setFocusManagerState({modal:d,closeOnFocusOut:p,open:g,onOpenChange:t.setOpen,domReference:x}),()=>{L.setFocusManagerState(null)}},[n,L,d,g,t,p,x]),j(()=>{if(!(n||!oe))return bE(oe),()=>{queueMicrotask(ty)}},[n,oe]);let be=!n&&(d?!k:!0)&&(me||d);return(0,Wl.jsxs)(eo.Fragment,{children:[be&&(0,Wl.jsx)(La,{"data-type":"inside",ref:Q,onFocus:ee=>{if(d){let ge=he();Ba(ge[ge.length-1])}else L?.portalNode&&(I.current=!1,Ts(ee,L.portalNode)?Bu(x)?.focus():In(m??L.beforeOutsideRef)?.focus())}}),o,be&&(0,Wl.jsx)(La,{"data-type":"inside",ref:F,onFocus:ee=>{d?Ba(he()[0]):L?.portalNode&&(p&&(I.current=!0),Ts(ee,L.portalNode)?ju(x)?.focus():In(u??L.afterOutsideRef)?.focus())}})]})}var eo,Wl,mE,Ni,xE=a(()=>{"use strict";"use client";eo=c(P(),1);ct();rr();Cs();gs();Ci();Ge();Ce();ao();nn();Jn();jt();Wx();wo();rn();zu();Ha();Fa();ut();ft();Bl();Xx();sE();qu();Ur();Ps();ix();Wl=c(S(),1);mE=20,Ni=[]});function ql(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=te.triggerPress}=t,p=e.context.dataRef,f=Gl.useRef(void 0),u=xo(),m=nt(),h=Gl.useMemo(()=>{function b(g,x,y,C){let w=ue(d,x,y);g&&C==="touch"&&l>0?m.start(l,()=>{e.setOpen(!0,w)}):e.setOpen(g,w)}function v(g,x,y){let C=p.current.openEvent,w=e.select("domReferenceElement")!==x;return g&&w||!g||!r?!0:C&&(typeof s=="function"?s():s)?!y(C.type):!1}return{onPointerDown(g){f.current=zo(g.pointerType,!0)&&Aa(g.nativeEvent)?"virtual":g.pointerType},onMouseDown(g){let x=f.current,y=g.nativeEvent,C=e.select("open");if(g.button!==0||n==="click"||zo(x,!0)&&i)return;let w=v(C,g.currentTarget,E=>E==="click"||E==="mousedown"),_=Ye(y),R=Fr(_);if(R||x==="virtual"){b(w,y,R?_:g.currentTarget,x);return}let k=g.currentTarget;u.request(()=>{b(w,y,k,x)})},onClick(g){if(n==="mousedown-only")return;let x=f.current;if(n==="mousedown"&&x){f.current=void 0;return}if(zo(x,!0)&&i)return;let y=e.select("open"),C=v(y,g.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");b(C,g.nativeEvent,g.currentTarget,x)},onKeyDown(){f.current=void 0}}},[p,n,i,d,e,s,r,u,m,l]);return Gl.useMemo(()=>o?{reference:h}:Ve,[o,h])}var Gl,yE=a(()=>{"use strict";"use client";Gl=c(P(),1);Jn();ao();bt();wo();rn();ut();ft()});function sW(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,m=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),u-=o||0,m-=n||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,m=l&&t.y!=null?t.y:m),r=!0,{width:p,height:f,x:u,y:m,top:m,right:u+p,bottom:m+f,left:u}}}}function wE(e){return e!=null&&e.clientX!=null}function oy(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=Ao.useRef(!1),p=Ao.useRef(null),[f,u]=Ao.useState(),[m,h]=Ao.useState([]),b=q(C=>{e.set("positionReference",C)}),v=q((C,w,_)=>{d.current||l.current.openEvent&&!wE(l.current.openEvent)||e.set("positionReference",sW(_??s,{x:C,y:w,axis:n,dataRef:l,pointerType:f}))}),g=q(C=>{r?p.current||(v(C.clientX,C.clientY,C.currentTarget),h([])):v(C.clientX,C.clientY,C.currentTarget)}),x=zo(f)?i:r;Ao.useEffect(()=>{if(!o){b(s);return}if(!x)return;function C(){p.current?.(),p.current=null}let w=Fe(i);function _(R){let k=Ye(R);de(i,k)?C():v(R.clientX,R.clientY)}return!l.current.openEvent||wE(l.current.openEvent)?p.current=_e(w,"mousemove",_):b(s),C},[x,o,i,l,s,e,v,b,m]),Ao.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Ao.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),Ao.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let y=Ao.useMemo(()=>{function C(w){u(w.pointerType)}return{onPointerDown:C,onPointerEnter:C,onMouseMove:g,onMouseEnter:g}},[g]);return Ao.useMemo(()=>o?{reference:y,trigger:y}:{},[o,y])}var Ao,vE=a(()=>{"use strict";"use client";Ao=c(P(),1);rr();Ge();ct();wo();rn()});function aW(){return!1}function cW(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function As(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=aW,bubbles:l,externalTree:d}=t,p=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:m}=e.context,h=an(d),b=q(typeof r=="function"?r:()=>!1),v=typeof r=="function"?b:r,g=v!==!1,x=q(()=>i),{escapeKey:y,outsidePress:C}=cW(l),w=po.useRef(!1),_=po.useRef(!1),R=po.useRef(!1),k=po.useRef(!1),E=po.useRef(!1),N=po.useRef(""),O=po.useRef(null),M=nt(),$=nt(),A=nt(),L=q(()=>{$.clear(),u.current.insideReactTree=!1}),I=q(F=>{let U=u.current.floatingContext?.nodeId;return(h?sn(h.nodesRef.current,U):[]).some(K=>K.context?.open&&!K.context.dataRef.current[F])}),D=q(F=>Iu(F,e.select("floatingElement"))||Iu(F,e.select("domReferenceElement"))),X=q(F=>{s()&&e.setOpen(!1,ue(te.triggerPress,F.nativeEvent))}),B=q(F=>{if(!p||!o||!n||F.key!=="Escape")return;let U=Ek(F)?F.nativeEvent:F;if(E.current||U.isComposing||!y&&I("__escapeKeyBubbles"))return;let Z=ue(te.escapeKey,U);e.setOpen(!1,Z),Z.isCanceled||F.preventDefault(),!y&&!Z.isPropagationAllowed&&F.stopPropagation()}),V=q(()=>{u.current.insideReactTree=!0,$.start(0,L)}),H=q(F=>{if(!p||!o||F.button!==0)return;let U=Ye(F.nativeEvent);de(e.select("floatingElement"),U)&&(w.current||(w.current=!0,_.current=!1))}),Y=q(F=>{!p||!o||(F.defaultPrevented||F.nativeEvent.defaultPrevented)&&w.current&&(_.current=!0)});po.useEffect(()=>{function F(U){U.open||(k.current=!1)}return m.on("openchange",F),()=>{m.off("openchange",F)}},[m]),po.useEffect(()=>L,[L]),po.useEffect(()=>{if(!p||!o)return p||(k.current=!1,E.current=!1,N.current="",O.current=null),L;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=C;let F=new yo,U=ve(f);function Z(){A.clear(),E.current=!0}function K(){E.current=!0,A.start(Qe.engine.webkit?5:0,()=>{E.current=!1})}function me(){R.current=!0,F.start(0,()=>{R.current=!1})}function oe(){w.current=!1,_.current=!1}function he(){let z=N.current,J=z==="pen"||!z?"mouse":z,Te=x(),re=typeof Te=="function"?Te():Te;return typeof re=="string"?re:re[J]}function we(z){let J=he();return J==="intentional"&&z.type!=="click"||J==="sloppy"&&z.type==="click"}function ce(z){let J=u.current.floatingContext?.nodeId,Te=h&&sn(h.nodesRef.current,J).some(re=>Iu(z,re.context?.elements.floating));return D(z)||Te}function be(z){if(we(z)){z.type!=="click"&&!D(z)&&(F.clear(),R.current=!1),L();return}if(u.current.insideReactTree){L();return}let J=Ye(z),Te=`[${cr("inert")}]`,re=Ee(J)?J.getRootNode():null,pe=Array.from((Bo(re)?re:ve(e.select("floatingElement"))).querySelectorAll(Te)),Pt=e.context.triggerElements;if(J&&(Pt.hasElement(J)||Pt.hasMatchingElement(tt=>de(tt,J))))return;let ht=Ee(J)?J:null;for(;ht&&!nr(ht);){let tt=tr(ht);if(nr(tt)||!Ee(tt))break;ht=tt}if(!(pe.length&&Ee(J)&&!Mk(J)&&!de(J,e.select("floatingElement"))&&pe.every(tt=>!de(ht,tt)))){if(Oe(J)&&!("touches"in z)){let tt=nr(J),Vt=Bt(J),Fo=/auto|scroll/,xi=tt||Fo.test(Vt.overflowX),Dr=tt||Fo.test(Vt.overflowY),Ho=xi&&J.clientWidth>0&&J.scrollWidth>J.clientWidth,kn=Dr&&J.clientHeight>0&&J.scrollHeight>J.clientHeight,Qo=Vt.direction==="rtl",En=kn&&(Qo?z.offsetX<=J.offsetWidth-J.clientWidth:z.offsetX>J.clientWidth),Mt=Ho&&z.offsetY>J.clientHeight;if(En||Mt)return}if(!ce(z)){if(he()==="intentional"){if(z.detail!==0&&!ir(z)&&!k.current)return;if(R.current){F.clear(),R.current=!1;return}}typeof v=="function"&&!v(z)||I("__outsidePressBubbles")||(e.setOpen(!1,ue(te.outsidePress,z)),L())}}}function ee(z){he()!=="sloppy"||z.pointerType==="touch"||!e.select("open")||!o||D(z)||be(z)}function ge(z){if(he()!=="sloppy"||!e.select("open")||!o||D(z))return;let J=z.touches[0];J&&(O.current={startTime:Date.now(),startX:J.clientX,startY:J.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},M.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function ae(z,J){let Te=Ye(z);if(!Te)return;let re=_e(Te,z.type,()=>{J(z),re()})}function Re(z){N.current="touch",ae(z,ge)}function Xe(z){M.clear(),z.type==="pointerdown"&&(z.button===0&&(k.current=!0),N.current=z.pointerType),!(z.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&ae(z,J=>{J.type==="pointerdown"?ee(J):be(J)})}function le(z){if(z.type==="pointercancel"&&(k.current=!1),!w.current)return;let J=_.current;if(oe(),he()==="intentional"){if(z.type==="pointercancel"){J&&me();return}if(!ce(z)){if(J){me();return}typeof v=="function"&&!v(z)||(F.clear(),R.current=!0,L())}}}function Ae(z){if(he()!=="sloppy"||!O.current||D(z))return;let J=z.touches[0];if(!J)return;let Te=Math.abs(J.clientX-O.current.startX),re=Math.abs(J.clientY-O.current.startY),pe=Math.sqrt(Te*Te+re*re);pe>5&&(O.current.dismissOnTouchEnd=!0),pe>10&&(be(z),M.clear(),O.current=null)}function ne(z){ae(z,Ae)}function Ie(z){he()!=="sloppy"||!O.current||D(z)||(O.current.dismissOnTouchEnd&&be(z),M.clear(),O.current=null)}function it(z){ae(z,Ie)}let pt=lo(n&&lo(_e(U,"keydown",B),_e(U,"compositionstart",Z),_e(U,"compositionend",K)),g&&lo(_e(U,"click",Xe,!0),_e(U,"pointerdown",Xe,!0),_e(U,"pointerup",le,!0),_e(U,"pointercancel",le,!0),_e(U,"mousedown",Xe,!0),_e(U,"mouseup",le,!0),_e(U,"touchstart",Re,{capture:!0,passive:!0}),_e(U,"touchmove",ne,{capture:!0,passive:!0}),_e(U,"touchend",it,{capture:!0,passive:!0})));return()=>{pt(),F.clear(),oe(),R.current=!1}},[u,f,n,g,v,p,o,y,C,B,L,x,I,D,h,e,M,A]);let W=po.useMemo(()=>({onKeyDown:B,onPointerDown:X,onClick:X}),[B,X]),Q=po.useMemo(()=>({onKeyDown:B,onPointerDown:Y,onMouseDown:Y,onClickCapture:V,onMouseDownCapture(F){V(),H(F)},onPointerDownCapture(F){V(),H(F)},onMouseUpCapture:V,onTouchEndCapture:V,onTouchMoveCapture:V}),[B,V,H,Y]);return po.useMemo(()=>o?{reference:W,floating:Q,trigger:W}:{},[o,W,Q])}var po,_E=a(()=>{"use strict";"use client";po=c(P(),1);rr();Cs();jt();Ge();ao();ct();nn();Ur();ut();ft();Bl();wo();rn();Ha()});var SE=a(()=>{"use strict"});var ja,Yu=a(()=>{"use strict";Ft();ut();ft();ja=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(je(99,this.componentName,t,this.componentName));o.setOpen(!0,ue(te.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ue(te.imperativeAction))}}});function RE(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),j(()=>{let u={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ee(d)&&(u.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(u.positionReference=d),n.update(u)},[l,r,d,p,n]),n.context.onOpenChange=f,n.context.nested=i,n}var CE=a(()=>{"use strict";"use client";Ce();ct()});function Ku(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=q(r),{mounted:d,setMounted:p,transitionStatus:f}=Qn(t,!1,!1,s),u=t?!1:n;j(()=>{t&&l(!1)},[t,l]);let m=ny.useRef(d),h=ny.useRef(!1),b=mu(),v=()=>{m.current=!1,p(!1),i()};j(()=>{m.current=d,h.current&&(h.current=!1,!t&&d&&v())});let g=q(()=>{if(m.current){if(t){h.current=!0,b();return}v()}});return Eo({enabled:d&&!t&&!u,open:t,ref:o,onComplete(){t||g()}}),{mounted:d,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:g}}var ny,ry=a(()=>{"use strict";"use client";ny=c(P(),1);Ge();Ce();hx();Ta();_i()});function TE(e){return t=>t==="touch"?e.current:!0}function Xu(e,t=!1){let o=Si(),n=Ii()!=null,r=qe(()=>e(o,n)).current;return RE({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function Zu({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function kE(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function lW(e,t){let o=iy.useRef(null);return q(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),kE(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),kE(t))})}function sy(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function ay(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function PE(e,t,o,n={}){let r=o.reason,i=r===te.triggerHover,s=t&&r===te.triggerFocus,l=!t&&(r===te.triggerPress||r===te.escapeKey),d=ay(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let f=sy(e.state,t,o.trigger,d()),u={...n.extraState,...f};s?u.instantType="focus":l?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?EE.flushSync(p):p()}function Ju(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=lW(e,o),s=q(d=>{let p=o.select("open"),f=o.select("activeTriggerId");if(f===e){let u={activeTriggerElement:d,...p?n:null};o.update(u);return}if(f==null&&p&&!o.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(u)}}),l=q(d=>{i(d),d&&s(d)});return j(()=>(l(t.current),()=>l(null)),[l,t,o,e]),j(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function Qu(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=iy.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");j(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let f=e.select("activeTriggerId"),u=null;if(f){let m=e.context.triggerElements.getById(f);if(m)n.current=f,m!==e.state.activeTriggerElement&&(p.activeTriggerElement=m);else{for(let[h,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h;break}p.activeTriggerId===void 0&&(n.current===f?u=f:n.current=null)}}else n.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[h,b]=m.value;p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),u&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let m=ue(te.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function ef(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=Ku({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return qe(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function tf(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve})},[e])}function IE(e,t){j(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),j(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var iy,EE,za,cy=a(()=>{"use strict";"use client";iy=c(P(),1),EE=c(Zn(),1);bt();Cl();Ge();Ce();so();Eu();Ur();CE();ry();ut();ft();za={tabIndex:-1,[Pl]:""}});var lr,NE=a(()=>{"use strict";lr=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var AE=a(()=>{"use strict"});function Yl(){return{s:uW,v:void 0,o:null,p:null}}function fW(e){return e instanceof OE?e.deref():e}function mW(e,t={}){let o=Yl(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,f=!1;function u(){l>=r&&(s=o,o=Yl(),l=0)}function m(){let h=o,{length:b}=arguments;for(let x=0,y=b;x<y;x++){let C=arguments[x];if(typeof C=="function"||typeof C=="object"&&C!==null){let w=h.o;w===null&&(h.o=w=new WeakMap);let _=w.get(C);_===void 0?(h=Yl(),w.set(C,h)):h=_}else{let w=h.p;w===null&&(h.p=w=new Map);let _=w.get(C);_===void 0?(h=Yl(),w.set(C,h),l++):h=_}}if(h.s===of)return h.v;if(s!==null){let x=s;for(let y=0,C=b;y<C;y++){let w=arguments[y],_;if(typeof w=="function"||typeof w=="object"&&w!==null){let R=x.o;_=R!==null?R.get(w):void 0}else{let R=x.p;_=R!==null?R.get(w):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===of){let y=h;return y.s=of,y.v=x.v,u(),x.v}}let v=h,g=e.apply(null,arguments);if(p++,n){let x=fW(d);x!=null&&n(x,g)&&(g=x,p!==0&&p--),d=typeof g=="object"&&g!==null||typeof g=="function"?new OE(g):g}return v.s=of,v.v=g,i&&u(),g}return m.clearCache=()=>{o=Yl(),s=null,l=0,m.resetResultsCount()},m.resultsCount=()=>p,m.resetResultsCount=()=>{p=0},m}function gW(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function hW(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function bW(e){let t=Array.isArray(e[0])?e[0]:e;return hW(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function DE(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),gW(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let f={...o,...d},{memoize:u,memoizeOptions:m=[],argsMemoize:h=mW,argsMemoizeOptions:b=[]}=f,v=ME(m),g=ME(b),x=bW(r),y=u(function(){return i++,p.apply(null,arguments)},...v),C=!0,w=h(function(){s++;let{length:R}=x,k=new Array(R);for(let E=0;E<R;E++)k[E]=x[E].apply(null,arguments);return l=y.apply(null,k),l},...g);return Object.assign(w,{resultFunc:p,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}function xW(e){let t;return{get(o){return t&&e(t.key,o)?t.value:ly},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function yW(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return ly}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:f}=p;for(let u=0;u<f;u++){let m=p[u];if(d(m.value,l))return m}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function vW(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function dy(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=wW,maxSize:r=1,resultEqualityCheck:i}=o,s=vW(n),l=0,d=r<=1?xW(s):yW(r,s);function p(){let f=d.get(arguments);if(f===ly){if(f=e.apply(null,arguments),l++,i){let u=d.findMatchingEntry(f,i);u&&(f=u.value,l!==0&&l--)}d.put(arguments,f)}return f}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var dW,pW,OE,uW,of,ly,ME,wW,py=a(()=>{"use strict";dW=class{constructor(e){this.value=e}deref(){return this.value}},pW=()=>typeof WeakRef>"u"?dW:WeakRef,OE=pW(),uW=0,of=1;ly=Symbol("NOT_FOUND");ME=e=>Array.isArray(e)?e:[e];wW=(e,t)=>e===t});var LE=a(()=>{"use strict";py()});var VE,_W,SW,zse,FE=a(()=>{"use strict";Ft();py();LE();VE={maxSize:1,equalityCheck:Object.is},_W=DE({memoize:dy,memoizeOptions:VE}),SW=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...VE,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[u=>u,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(je(2));return(u,m,h,b)=>{let v=u.__cacheKey__;v||(v={id:i},u.__cacheKey__=v,i+=1);let g=r.get(v);if(!g){let x=l,y=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{x=[...l.slice(0,-1),()=>y[0],s];break}case 2:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}o&&(x=[...x,o]),g=_W(...x),g.selectorArgs=y,r.set(v,g)}switch(p){case 3:g.selectorArgs[2]=b;case 2:g.selectorArgs[1]=h;case 1:g.selectorArgs[0]=m;case 0:default:}switch(p){case 0:return g(u);case 1:return g(u,m);case 2:return g(u,m,h);default:return g(u,m,h,b)}}}},zse=SW()});var BE=Ze(HE=>{"use strict";var Ua=P();function RW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var CW=typeof Object.is=="function"?Object.is:RW,kW=Ua.useState,EW=Ua.useEffect,TW=Ua.useLayoutEffect,PW=Ua.useDebugValue;function IW(e,t){var o=t(),n=kW({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return TW(function(){r.value=o,r.getSnapshot=t,uy(r)&&i({inst:r})},[e,o,t]),EW(function(){return uy(r)&&i({inst:r}),e(function(){uy(r)&&i({inst:r})})},[e]),PW(o),o}function uy(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!CW(e,o)}catch{return!0}}function NW(e,t){return t()}var AW=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?NW:IW;HE.useSyncExternalStore=Ua.useSyncExternalStore!==void 0?Ua.useSyncExternalStore:AW});var Kl=Ze(($se,jE)=>{"use strict";jE.exports=BE()});var UE=Ze(zE=>{"use strict";var nf=P(),MW=Kl();function OW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var DW=typeof Object.is=="function"?Object.is:OW,LW=MW.useSyncExternalStore,VW=nf.useRef,FW=nf.useEffect,HW=nf.useMemo,BW=nf.useDebugValue;zE.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=VW(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=HW(function(){function d(h){if(!p){if(p=!0,f=h,h=n(h),r!==void 0&&s.hasValue){var b=s.value;if(r(b,h))return u=b}return u=h}if(b=u,DW(f,h))return b;var v=n(h);return r!==void 0&&r(b,v)?(f=h,b):(f=h,u=v)}var p=!1,f,u,m=o===void 0?null:o;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,o,n,r]);var l=LW(e,i[0],i[1]);return FW(function(){s.hasValue=!0,s.value=l},[l]),BW(l),l}});var $E=Ze((qse,WE)=>{"use strict";WE.exports=UE()});function qE(){return my}function YE(e){fy.push(e)}function Xl(e){let t=(o,n)=>{let r=qe(jW).current,i;try{my=r;for(let s of fy)s.before(r);i=e(o,n);for(let s of fy)s.after(r);r.didInitialize=!0}finally{my=void 0}return i};return t.displayName=e.displayName||e.name,t}function rf(e){return GE.forwardRef(Xl(e))}function jW(){return{didInitialize:!1}}var GE,fy,my,Wa=a(()=>{"use strict";GE=c(P(),1);so();fy=[]});function sf(e,t,o,n,r){return UW(e,t,o,n,r)}function WW(e,t,o,n,r){let i=KE.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,gy.useSyncExternalStore)(e.subscribe,i,i)}function $W(e,t,o,n,r){let i=qE();if(!i)return WW(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function GW(e,t,o,n,r){return(0,XE.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var KE,gy,XE,zW,UW,af=a(()=>{"use strict";KE=c(P(),1),gy=c(Kl(),1),XE=c($E(),1);ou();Wa();zW=Ca(19),UW=zW?$W:GW;YE({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,gy.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var cf,hy=a(()=>{"use strict";af();cf=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return sf(this,t,o,n,r)}}});var Ms,cn,ZE=a(()=>{"use strict";"use client";Ms=c(P(),1);hy();af();Ge();Ce();bt();cn=class extends cf{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){Ms.useDebugValue(t);let n=this;j(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;j(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);j(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){Ms.useDebugValue(t);let n=this,r=o!==void 0;j(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return Ms.useDebugValue(t),sf(this,this.selectors[t],o,n,r)}useContextCallback(t,o){Ms.useDebugValue(t);let n=q(o??Le);this.context[t]=n}useStateSetter(t){let o=Ms.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var lf,qW,YW,JE,QE=a(()=>{"use strict";"use client";lf=c(P(),1),qW=c(Zn(),1),YW=c(Kl(),1),JE=c(S(),1)});var $a=a(()=>{"use strict";AE();FE();af();hy();ZE();QE()});var Wr=a(()=>{"use strict";wo();Ha();rn();Fa();zu()});var KW,Ga,by=a(()=>{"use strict";$a();fE();Wr();KW={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Ga=class extends cn{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:uE(),nested:n,triggerElements:i},KW),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&Tk(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function pf(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Ga({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve}}function t5(e,t){return t!==void 0&&df(e)&&Zl(e)===t}function XW(e,t){return t5(e,t)?!0:t!==void 0&&df(e)&&Zl(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Zl,df,e5,uf,o5=a(()=>{"use strict";bt();by();Zl=e=>e.triggerIdProp??e.activeTriggerId,df=e=>e.openProp??e.open,e5=e=>(e.popupElement?.id??e.floatingId)||void 0;uf={open:df,mounted:e=>e.mounted,transitionStatus:e=>df(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Zl,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:e5,isTriggerActive:(e,t)=>t!==void 0&&Zl(e)===t,isOpenedByTrigger:(e,t)=>t5(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Zl(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>XW(e,t)?e5(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function ff(e){let t=xy.useCallback(n=>e===void 0?Le:e.subscribeStore(n),[e]),o=xy.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,n5.useSyncExternalStore)(t,o,()=>e?.serverStore)}var xy,n5,r5=a(()=>{"use strict";"use client";xy=c(P(),1),n5=c(Kl(),1);bt()});var ln=a(()=>{"use strict";SE();Yu();cy();NE();o5();r5()});function yy(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=Si(),i=Ii()!=null,s=qe(()=>new Ga({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new lr,floatingId:r,syncOnly:!1,nested:i})).current;return j(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ee(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var i5=a(()=>{"use strict";"use client";ct();Cl();Ce();so();ln();Ur();by()});function vy(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=dr.useRef(!1),l=dr.useRef(null),d=dr.useRef(!0),p=nt();dr.useEffect(()=>{let u=e.select("domReferenceElement");if(!o)return;let m=Fe(u);function h(){let g=e.select("domReferenceElement");!e.select("open")&&Oe(g)&&g===zt(ve(g))&&(s.current=!0,l.current=g)}function b(){d.current=!0}function v(){d.current=!1}return lo(_e(m,"blur",h),wy&&_e(m,"keydown",b,!0),wy&&_e(m,"pointerdown",v,!0))},[e,o]),dr.useEffect(()=>{if(!o)return;function u(m){if(m.reason===te.triggerPress||m.reason===te.escapeKey){let h=e.select("domReferenceElement");Ee(h)&&(l.current=h,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,o,e]);let f=dr.useMemo(()=>{function u(){s.current=!1,l.current=null}return{onMouseLeave(){u()},onFocus(m){let h=m.currentTarget;if(s.current){if(l.current===h)return;u()}let b=Ye(m.nativeEvent);if(Ee(b)){if(wy&&!m.relatedTarget){if(!d.current&&!Fr(b))return}else if(!Ok(b))return}let v=ki(m.relatedTarget,e.context.triggerElements),{nativeEvent:g,currentTarget:x}=m;if(e.select("open")&&v||!n){e.setOpen(!0,ue(te.triggerFocus,g,x));return}p.start(n,()=>{s.current||e.setOpen(!0,ue(te.triggerFocus,g,x))})},onBlur(m){u();let h=m.relatedTarget,b=m.nativeEvent,v=Ee(h)&&h.hasAttribute(cr("focus-guard"))&&h.getAttribute("data-type")==="outside";p.start(0,()=>{let g=e.select("domReferenceElement"),x=zt(ve(g));!h&&x===g||de(i.current.floatingContext?.refs.floating.current,x)||de(g,x)||v||ki(h??x,e.context.triggerElements)||e.setOpen(!1,ue(te.triggerFocus,b))})}}},[i,n,e,p]);return dr.useMemo(()=>o?{reference:f,trigger:f}:{},[o,f])}var dr,wy,s5=a(()=>{"use strict";"use client";dr=c(P(),1);rr();nn();Cs();jt();ao();ct();Bl();wo();ut();ft();wy=Qe.os.mac&&Qe.engine.webkit});function qa(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&mf.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),mf.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function gf(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=mf.get(o);i&&i!==e&&qa(i),qa(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,mf.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Ya(e){let t=e.context.dataRef.current,o=qe(()=>t.hoverInteractionState??_y.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),ka(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var _y,mf,hf=a(()=>{"use strict";"use client";ru();so();ao();Wr();_y=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new yo;restTimeout=new yo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},mf=new WeakMap});function Ry(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=an(),f=Ii(),u=Ya(e),m=nt(),h=q(()=>Nu(d.current.openEvent?.type,u.interactedInside)),b=q(()=>Dk(d.current.openEvent?.type)),v=q(()=>{qa(u)});j(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,v())},[i,u,v]),Sy.useEffect(()=>v,[v]),j(()=>{if(o&&i&&u.handleCloseOptions?.blockPointerEvents&&b()&&Ee(l)&&s){let g=l,x=s,y=ve(s),C=p?.nodesRef.current.find(k=>k.id===f)?.context?.elements.floating;C&&(C.style.pointerEvents="");let w=u.pointerEventsScopeElement!==x?u.pointerEventsScopeElement:null,_=C!==x?C:null,R=u.handleCloseOptions?.getScope?.()??w??_??Nn(g,"[data-rootownerid]")??y.body;return gf(u,{scopeElement:R,referenceElement:g,floatingElement:x}),()=>{v()}}},[o,i,l,s,u,b,p,f,v]),Sy.useEffect(()=>{if(!o)return;function g(){return!!(p&&f&&sn(p.nodesRef.current,f).length>0)}function x(k){let E=Mn(n,"close",u.pointerType),N=()=>{e.setOpen(!1,ue(te.triggerHover,k)),p?.events.emit("floating.closed",k)};E?u.openChangeTimeout.start(E,N):(u.openChangeTimeout.clear(),N())}function y(k){let E=Ye(k);if(!Bx(E)){u.interactedInside=!1;return}u.interactedInside=Nn(E,"[aria-haspopup]")!=null}function C(){u.openChangeTimeout.clear(),m.clear(),p?.events.off("floating.closed",_),v()}function w(k){if(g()&&p){p.events.on("floating.closed",_);return}if(ki(k.relatedTarget,e.context.triggerElements))return;let E=d.current.floatingContext?.nodeId??r,N=k.relatedTarget;if(!(p&&E&&Ee(N)&&sn(p.nodesRef.current,E,!1).some(M=>de(M.context?.elements.floating,N)))){if(u.handler){u.handler(k);return}v(),b()&&!h()&&x(k)}}function _(k){!p||!f||g()||m.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,ue(te.triggerHover,k)),p.events.emit("floating.closed",k)})}let R=s;return lo(R&&_e(R,"mouseenter",C),R&&_e(R,"mouseleave",w),R&&_e(R,"pointerdown",y,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,h,v,u,p,f,m])}var Sy,a5=a(()=>{"use strict";"use client";Sy=c(P(),1);rr();Cs();Ce();jt();Ge();ao();ct();ut();ft();Ur();wo();Ha();hf();Ol()});function Cy(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=ZW,externalTree:p,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:m,shouldOpen:h,guardStaleOpen:b=!1}=t,{dataRef:v,events:g}=e.context,x=an(p),y=Ya(e),C=Ai.useRef(!1),w=Je(r),_=Je(n),R=Je(s),k=Je(o),E=Je(h),N=Je(m),O=q(()=>Nu(v.current.openEvent?.type,y.interactedInside)),M=q(()=>E.current?.()!==!1),$=q((I,D,X)=>{let B=e.context.triggerElements;if(B.hasElement(D))return!I||!de(I,D);if(!Ee(X))return!1;let V=X;return B.hasMatchingElement(H=>de(H,V))&&(!I||!de(I,V))}),A=q(()=>{if(!y.handler)return;ve(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),L=q(()=>{qa(y)});return f&&(y.handleCloseOptions=r?.__options),Ai.useEffect(()=>A,[A]),Ai.useEffect(()=>{if(!o)return;function I(D){D.open?C.current=!1:(C.current=D.reason===te.triggerHover,A(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return g.on("openchange",I),()=>{g.off("openchange",I)}},[o,g,y,A]),Ai.useEffect(()=>{if(!o)return;function I(Y,W=!0){let Q=Mn(_.current,"close",y.pointerType);Q?y.openChangeTimeout.start(Q,()=>{e.setOpen(!1,ue(te.triggerHover,Y)),x?.events.emit("floating.closed",Y)}):W&&(y.openChangeTimeout.clear(),e.setOpen(!1,ue(te.triggerHover,Y)),x?.events.emit("floating.closed",Y))}let D=d.current??(f?e.select("domReferenceElement"):null);if(!Ee(D))return;function X(Y){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!zo(y.pointerType))return;let W=jx(R.current),Q=Mn(_.current,"open",y.pointerType),F=Ye(Y),U=Y.currentTarget??null,Z=e.select("domReferenceElement"),K=U;if(Ee(F)&&!e.context.triggerElements.hasElement(F)){for(let ae of e.context.triggerElements.elements())if(de(ae,F)){K=ae;break}}Ee(U)&&Ee(Z)&&!e.context.triggerElements.hasElement(U)&&de(U,Z)&&(K=Z);let me=K==null?!1:$(Z,K,F),oe=e.select("open"),he=N.current?.()??e.select("transitionStatus")==="ending",we=!oe&&he&&C.current,ce=!me&&Ee(K)&&Ee(Z)&&de(Z,K)&&we,be=W>0&&!Q,ee=me&&(oe||we)||ce,ge=!oe||me;if(ee){M()&&e.setOpen(!0,ue(te.triggerHover,Y,K));return}be||(Q?y.openChangeTimeout.start(Q,()=>{ge&&M()&&e.setOpen(!0,ue(te.triggerHover,Y,K))}):ge&&M()&&e.setOpen(!0,ue(te.triggerHover,Y,K)))}function B(Y){if(O()){L();return}A();let W=e.select("domReferenceElement"),Q=ve(W);y.restTimeout.clear(),y.restTimeoutPending=!1;let F=v.current.floatingContext??u?.();if(ki(Y.relatedTarget,e.context.triggerElements))return;if(w.current&&F){e.select("open")||y.openChangeTimeout.clear();let Z=d.current;y.handler=w.current({...F,tree:x,x:Y.clientX,y:Y.clientY,onClose(){L(),A(),k.current&&!O()&&Z===e.select("domReferenceElement")&&I(Y,!0)}}),Q.addEventListener("mousemove",y.handler),y.handler(Y);return}(y.pointerType==="touch"?!de(e.select("floatingElement"),Y.relatedTarget):!0)&&I(Y)}function V(Y){de(D,Y.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let H=b?_e(D,"mouseout",V):void 0;return l?lo(_e(D,"mousemove",X,{once:!0}),_e(D,"mouseenter",X),_e(D,"mouseleave",B),H):lo(_e(D,"mouseenter",X),_e(D,"mouseleave",B),H)},[A,L,v,_,e,o,w,y,f,$,O,i,l,R,d,x,k,u,N,M,b]),Ai.useMemo(()=>{if(!o)return;function I(D){y.pointerType=D.pointerType}return{onPointerDown:I,onPointerEnter:I,onMouseMove(D){let{nativeEvent:X}=D,B=D.currentTarget,V=e.select("domReferenceElement"),H=e.select("open"),Y=$(V,B,D.target);if(i&&!zo(y.pointerType))return;if(H&&Y&&y.handleCloseOptions?.blockPointerEvents){let F=e.select("floatingElement");if(F){let U=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;gf(y,{scopeElement:U,referenceElement:B,floatingElement:F})}}let W=jx(R.current);if(H&&!Y||W===0||!Y&&y.restTimeoutPending&&D.movementX**2+D.movementY**2<2)return;y.restTimeout.clear();function Q(){if(y.restTimeoutPending=!1,O())return;let F=e.select("open");!y.blockMouseMove&&(!F||Y)&&M()&&e.setOpen(!0,ue(te.triggerHover,X,B))}y.pointerType==="touch"?c5.flushSync(()=>{Q()}):Y&&H?Q():(y.restTimeoutPending=!0,y.restTimeout.start(W,Q))}}},[o,y,O,$,i,e,R,M])}var Ai,c5,ZW,l5=a(()=>{"use strict";"use client";Ai=c(P(),1),c5=c(Zn(),1);rr();Cs();jt();Ge();Ci();ct();ut();ft();Ur();wo();rn();hf();Ol();ZW={current:null}});function d5(e){return Qe.engine.webkit&&e.movementX===0&&e.movementY===0}function xf(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function bf(e,t){return xf(t,e===Ox||e===ku,e===Il||e===Nl)}function ky(e,t,o){return xf(t,e===ku,o?e===Il:e===Nl)||e==="Enter"||e===" "||e===""}function JW(e,t,o){return xf(t,o?e===Il:e===Nl,e===ku)}function QW(e,t,o,n){let r=o?e===Nl:e===Il,i=e===Ox;return t==="both"||t==="horizontal"&&n?e==="Escape":xf(t,r,i)}function Ey(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:m="auto",focusItemOnHover:h=!0,openOnArrowKeyDown:b=!0,disabledIndices:v=void 0,orientation:g="vertical",triggerOrientation:x=g,parentOrientation:y,id:C,resetOnPointerLeave:w=!0,externalTree:_,nestedReturnFocusRef:R,grid:k}=t,E=k!=null,N=e.useState("open"),O=e.useState("floatingElement"),M=e.useState("domReferenceElement"),$=e.context.dataRef,A=Rs(O),L=Ml(M),I=Je(A),D=Ii(),X=an(_),B=to.useRef(m),V=to.useRef(s??-1),H=to.useRef(null),Y=to.useRef(!0),W=q(z=>{r(V.current===-1?null:V.current,z)}),Q=to.useRef(!!O),F=to.useRef(N),U=to.useRef(!1),Z=to.useRef(!1),K=to.useRef(null),me=Je(v),oe=Je(N),he=Je(s),we=Je(w),ce=xo(),be=xo(),ee=q(()=>{ce.cancel();function z(pe){u||(K.current=Ba(pe,{sync:U.current,preventScroll:!0}))}let J=o.current[V.current],Te=Z.current;J&&z(J),(U.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[V.current]||J;if(!pe)return;J||z(pe),Ae&&(Te||!Y.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});j(()=>{$.current.orientation=g},[$,g]),j(()=>{N||(H.current=null),(!N||m!=="auto")&&(B.current=m)},[N,m]),j(()=>{i&&(N&&O?(V.current=s??-1,B.current&&s!=null&&(Z.current=!0,W())):Q.current&&(V.current=-1,W()))},[i,N,O,s,W]),j(()=>{if(i){if(!N){U.current=!1;return}if(O)if(n==null){if(U.current=!1,he.current!=null)return;if(Q.current&&(V.current=-1,ee()),(!F.current||!Q.current)&&B.current&&(H.current!=null||B.current===!0&&H.current==null)){let z=0,J=()=>{o.current[0]==null?(z<2&&(z?re=>be.request(re):queueMicrotask)(J),z+=1):(V.current=H.current==null||ky(H.current,x,f)||p?ks(o):Va(o),H.current=null,W())};J()}}else jr(o.current,n)||(V.current=n,ee(),Z.current=!1)}},[i,N,O,n,he,p,o,x,f,W,ee,be]),j(()=>{if(!i||O||!X||u||!Q.current)return;let z=X.nodesRef.current,J=z.find(pe=>pe.id===D)?.context?.elements.floating,Te=zt(ve(M??J??null)),re=z.some(pe=>pe.context&&de(pe.context.elements.floating,Te));J&&!re&&Y.current&&J.focus({preventScroll:!0})},[i,O,M,X,D,u]),j(()=>{F.current=N,Q.current=!!O});let ge=n!=null,ae=q(z=>{if(!oe.current)return;let J=o.current.indexOf(z.currentTarget);J!==-1&&(V.current!==J||n!==J)&&(V.current=J,W(z))}),Re=q(()=>y??X?.nodesRef.current.find(z=>z.id===D)?.context?.dataRef?.current.orientation),Xe=q(()=>ks(o,me.current)),le=q(z=>{if(Y.current=!1,U.current=!0,z.which===229||!oe.current&&z.currentTarget===I.current)return;if(p&&QW(z.key,g,f,E)){bf(z.key,Re())||Io(z),e.setOpen(!1,ue(te.listNavigation,z.nativeEvent));let pe=R?.current??M;Oe(pe)&&pe.focus();return}n!=null&&n!==V.current&&!jr(o.current,n)&&(V.current=n);let J=V.current,Te=ks(o,v),re=Va(o,v);if(L||(z.key==="Home"&&(Io(z),V.current=Te,W(z)),z.key==="End"&&(Io(z),V.current=re,W(z))),k!=null){let pe=k(z,V.current,o,g,d,f,v,Te,re);if(pe!=null&&pe!==V.current&&(V.current=pe,W(z)),g==="both")return}if(bf(z.key,g)){Io(z);let pe=zt(z.currentTarget.ownerDocument);if(N&&!u&&de(z.currentTarget,pe)&&!o.current.some(tt=>tt!=null&&de(tt,pe))){V.current=ky(z.key,g,f)?Te:re,W(z),n===V.current&&ee();return}let{index:Pt,wrapped:ht}=Gk(o.current,J,{decrement:!ky(z.key,g,f),loopFocus:d,allowEscape:l,disabledIndices:v,minIndex:Te,maxIndex:re});ht&&(U.current=!1),V.current=Pt,W(z)}}),Ae=to.useMemo(()=>({onFocus(J){U.current=!0,ae(J)},onClick({currentTarget:J}){u||J.focus({preventScroll:!0})},onMouseMove(J){d5(J)||(U.current=!0,Z.current=!1,h&&ae(J))},onPointerLeave(J){if(!oe.current||!Y.current||J.pointerType==="touch")return;U.current=!0;let Te=J.relatedTarget;if(!(!h||o.current.includes(Te))&&we.current&&(K.current?.(),K.current=null,V.current=-1,W(J),!u)){let re=I.current,pe=zt(ve(re));re&&de(re,pe)&&re.focus({preventScroll:!0})}}}),[ae,oe,I,h,o,W,we,u]),ne=to.useMemo(()=>u&&N&&ge&&{"aria-activedescendant":`${C}-${n}`},[u,N,ge,C,n]),Ie=to.useMemo(()=>({...L?{}:ne,onKeyDown(z){if(z.key==="Tab"&&z.shiftKey&&N&&!u){let J=Ye(z.nativeEvent);if(J&&!de(I.current,J))return;Io(z);let Te=ue(te.focusOut,z.nativeEvent);e.setOpen(!1,Te);let re=R?.current??M;!Te.isCanceled&&Oe(re)&&re.focus();return}le(z)},onPointerMove(z){d5(z)||(Y.current=!0)}}),[ne,le,I,L,e,N,u,M,R]),it=to.useMemo(()=>{function z(re){e.setOpen(!0,ue(te.listNavigation,re.nativeEvent,re.currentTarget))}function J(re){m==="auto"&&ir(re.nativeEvent)&&(B.current=!u)}function Te(re){B.current=m,m==="auto"&&Aa(re.nativeEvent)&&(B.current=!0)}return{onKeyDown(re){let pe=e.select("open");Y.current=!1;let Pt=re.key.startsWith("Arrow"),ht=JW(re.key,Re(),f),tt=bf(re.key,pe?g:x),Vt=(p?ht:tt)||re.key==="Enter"||re.key.trim()==="";if(u&&pe&&(!p||Fr(re.currentTarget)))return le(re);if(!(!pe&&!b&&Pt)){if(Vt){let Fo=bf(re.key,Re());H.current=p&&Fo?null:re.key}if(p){ht&&(Io(re),pe?(V.current=Xe(),W(re),u&&I.current?.focus()):z(re));return}tt&&(he.current!=null&&(V.current=he.current),Io(re),!pe&&b?z(re):le(re),pe&&W(re))}},onFocus(re){re.target===re.currentTarget&&e.select("open")&&!u&&(V.current=-1,W(re))},onPointerDown:Te,onPointerEnter:Te,onMouseDown:J,onClick:J}},[le,m,Xe,p,W,e,b,g,x,Re,f,he,u,I]),pt=to.useMemo(()=>({...ne,...it}),[ne,it]);return to.useMemo(()=>i?{reference:pt,floating:Ie,item:Ae,trigger:it}:{},[i,pt,Ie,it,Ae])}var to,p5=a(()=>{"use strict";"use client";to=c(P(),1);Jn();Ce();jt();Ge();Ci();nn();ct();ut();ft();Ur();Fa();Eu();wo();Xx();rn()});function Ty(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:f=null}=t,u=q(l),m=e.useState("open"),h=nt(),b=Os.useRef(""),v=Os.useRef(f??r??-1),g=Os.useRef(null),x=q(w=>{function _(L){return n?.current[L]}function R(L){let I=_(L);return I&&!Es(I)||I?.matches(":disabled")?!1:s==null||!zr(tn,L,s)}function k(L,I,D=0){if(L.length===0)return-1;let X=(D%L.length+L.length)%L.length,B=I.toLowerCase();for(let V=0;V<L.length;V+=1){let H=(X+V)%L.length;if(!(!L[H]?.toLowerCase().startsWith(B)||!R(H)))return H}return-1}let E=o.current;if(b.current.length>0&&w.key===" "&&(Io(w),u?.(!0)),b.current.length>0&&b.current[0]!==" "&&k(E,b.current)===-1&&w.key!==" "&&u?.(!1),E==null||w.key.length!==1||w.ctrlKey||w.metaKey||w.altKey)return;m&&w.key!==" "&&(Io(w),u?.(!0));let N=b.current==="";N&&(v.current=f??r??-1),E.every((L,I)=>L&&R(I)?L[0]?.toLowerCase()!==L[1]?.toLowerCase():!0)&&b.current===w.key&&(b.current="",v.current=g.current),b.current+=w.key,h.start(p,()=>{b.current="",v.current=g.current,u?.(!1)});let $=((N?f??r??-1:v.current)??0)+1,A=k(E,b.current,$);A!==-1?(i?.(A,w),g.current=A):w.key!==" "&&(b.current="",u?.(!1))}),y=q(w=>{let _=w.relatedTarget,R=e.select("domReferenceElement"),k=e.select("floatingElement");de(R,_)||de(k,_)||(h.clear(),b.current="",v.current=g.current,u?.(!1))});j(()=>{!m&&f!==null||(h.clear(),g.current=null,b.current!==""&&(b.current="",u?.(!1)))},[m,f,h,u]);let C=Os.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return Os.useMemo(()=>d?{reference:C,floating:C}:{},[d,C])}var Os,u5=a(()=>{"use strict";"use client";Os=c(P(),1);Ce();Ge();ao();bt();Fa();wo();rn()});function yf(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function wf(e,t,o,n,r,i,s,l,d,p){let f=!1;return yf(e,t,o,n,r,i)&&(f=!f),yf(e,t,r,i,s,l)&&(f=!f),yf(e,t,s,l,d,p)&&(f=!f),yf(e,t,d,p,o,n)&&(f=!f),f}function t$(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function vf(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function Py(e={}){let{blockPointerEvents:t=!1}=e,o=new yo,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:f})=>{let u=s?.split("-")[0],m=!1,h=null,b=null,v=typeof performance<"u"?performance.now():0;function g(y,C){let w=performance.now(),_=w-v;if(h===null||b===null||_===0)return h=y,b=C,v=w,!1;let R=y-h,k=C-b,E=R*R+k*k,N=_*_*e$;return h=y,b=C,v=w,E<N}function x(){o.clear(),d()}return function(C){o.clear();let w=l.domReference,_=l.floating;if(!w||!_||u==null||r==null||i==null)return;let{clientX:R,clientY:k}=C,E=Ye(C),N=C.type==="mouseleave",O=de(_,E),M=de(w,E);if(O&&(m=!0,!N))return;if(M&&(m=!1,!N)){m=!0;return}if(N&&Ee(C.relatedTarget)&&de(_,C.relatedTarget))return;function $(){return!!(f&&sn(f.nodesRef.current,p).length>0)}function A(){$()||x()}if($())return;let L=w.getBoundingClientRect(),I=_.getBoundingClientRect(),D=r>I.right-I.width/2,X=i>I.bottom-I.height/2,B=I.width>L.width,V=I.height>L.height,H=(B?L:I).left,Y=(B?L:I).right,W=(V?L:I).top,Q=(V?L:I).bottom;if(u==="top"&&i>=L.bottom-1||u==="bottom"&&i<=L.top+1||u==="left"&&r>=L.right-1||u==="right"&&r<=L.left+1){A();return}let F=!1;switch(u){case"top":F=vf(R,k,H,L.top+1,Y,I.bottom-1);break;case"bottom":F=vf(R,k,H,I.top+1,Y,L.bottom-1);break;case"left":F=vf(R,k,I.right-1,Q,L.left+1,W);break;case"right":F=vf(R,k,L.right-1,Q,I.left+1,W);break;default:}if(F)return;if(m&&!t$(R,k,L)){A();return}if(!N&&g(R,k)){A();return}let U=!1;switch(u){case"top":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i+st+1,he=D||B?I.bottom-st:I.top,we=D?B?I.bottom-st:I.top:I.bottom-st;U=wf(R,k,K,oe,me,oe,I.left,he,I.right,we);break}case"bottom":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i-st,he=D||B?I.top+st:I.bottom,we=D?B?I.top+st:I.bottom:I.top+st;U=wf(R,k,K,oe,me,oe,I.left,he,I.right,we);break}case"left":{let Z=V?st/2:st*4,K=V||X?i+Z:i-Z,me=V?i-Z:X?i+Z:i-Z,oe=r+st+1,he=X||V?I.right-st:I.left,we=X?V?I.right-st:I.left:I.right-st;U=wf(R,k,he,I.top,we,I.bottom,oe,K,oe,me);break}case"right":{let Z=V?st/2:st*4,K=V||X?i+Z:i-Z,me=V?i-Z:X?i+Z:i-Z,oe=r-st,he=X||V?I.left+st:I.right,we=X?V?I.left+st:I.right:I.left+st;U=wf(R,k,oe,K,oe,me,he,I.top,we,I.bottom);break}default:}U?m||o.start(40,A):A()}};return n.__options={...e,blockPointerEvents:t},n}var f5,e$,st,m5=a(()=>{"use strict";ct();ao();wo();Ha();f5=.1,e$=f5*f5,st=.5});function g5(e,t,o){let{reference:n,floating:r}=e,i=No(t),s=Fl(t),l=Vl(s),d=Qt(t),p=i==="y",f=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,m=n[l]/2-r[l]/2,h;switch(d){case"top":h={x:f,y:n.y-r.height};break;case"bottom":h={x:f,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:u};break;case"left":h={x:n.x-r.width,y:u};break;default:h={x:n.x,y:n.y}}let b=Uo(t);return b&&(h[s]+=m*(b==="end"?1:-1)*(o&&p?-1:1)),h}async function h5(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:m=!1,padding:h=0}=ar(t,e),b=Fu(h),g=l[m?u==="floating"?"reference":"floating":u],x=Hr(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(g)))==null||o?g:g.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:f,strategy:d})),y=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,C=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),w=await(i.isElement==null?void 0:i.isElement(C))&&await(i.getScale==null?void 0:i.getScale(C))||{x:1,y:1},_=Hr(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:C,strategy:d}):y);return{top:(x.top-_.top+b.top)/w.y,bottom:(_.bottom-x.bottom+b.bottom)/w.y,left:(x.left-_.left+b.left)/w.x,right:(_.right-x.right+b.right)/w.x}}async function n$(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=Qt(o),l=Uo(o),d=No(o)==="y",p=y5.has(s)?-1:1,f=i&&d?-1:1,u=ar(t,e),{mainAxis:m,crossAxis:h,alignmentAxis:b}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return l&&typeof b=="number"&&(h=l==="end"?b*-1:b),d?{x:h*f,y:m*p}:{x:m*p,y:h*f}}var o$,b5,x5,y5,w5,v5,_5,S5,R5=a(()=>{"use strict";Br();Br();o$=50,b5=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:h5},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=g5(p,n,d),m=n,h=0,b={};for(let v=0;v<i.length;v++){let g=i[v];if(!g)continue;let{name:x,fn:y}=g,{x:C,y:w,data:_,reset:R}=await y({x:f,y:u,initialPlacement:n,placement:m,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});f=C??f,u=w??u,b[x]={...b[x],..._},R&&h<o$&&(h++,typeof R=="object"&&(R.placement&&(m=R.placement),R.rects&&(p=R.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):R.rects),{x:f,y:u}=g5(p,m,d)),v=-1)}return{x:f,y:u,placement:m,strategy:r,middlewareData:b}},x5=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:m,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:v=!0,...g}=ar(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let x=Qt(r),y=No(l),C=Qt(l)===l,w=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=m||(C||!v?[Dl(l)]:Wk(l)),R=b!=="none";!m&&R&&_.push(...$k(l,v,b,w));let k=[l,..._],E=await d.detectOverflow(t,g),N=[],O=((n=i.flip)==null?void 0:n.overflows)||[];if(f&&N.push(E[x]),u){let L=Uk(r,s,w);N.push(E[L[0]],E[L[1]])}if(O=[...O,{placement:r,overflows:N}],!N.every(L=>L<=0)){var M,$;let L=(((M=i.flip)==null?void 0:M.index)||0)+1,I=k[L];if(I&&(!(u==="alignment"?y!==No(I):!1)||O.every(B=>No(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:L,overflows:O},reset:{placement:I}};let D=($=O.filter(X=>X.overflows[0]<=0).sort((X,B)=>X.overflows[1]-B.overflows[1])[0])==null?void 0:$.placement;if(!D)switch(h){case"bestFit":{var A;let X=(A=O.filter(B=>{if(R){let V=No(B.placement);return V===y||V==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(V=>V>0).reduce((V,H)=>V+H,0)]).sort((B,V)=>B[1]-V[1])[0])==null?void 0:A[0];X&&(D=X);break}case"initialPlacement":D=l;break}if(r!==D)return{reset:{placement:D}}}return{}}}},y5=new Set(["left","top"]);w5=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await n$(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},v5=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:y=>{let{x:C,y:w}=y;return{x:C,y:w}}},...p}=ar(e,t),f={x:o,y:n},u=await i.detectOverflow(t,p),m=No(r),h=Vu(m),b=f[h],v=f[m],g=(y,C)=>Lu(C+u[y==="y"?"top":"left"],C,C-u[y==="y"?"bottom":"right"]);s&&(b=g(h,b)),l&&(v=g(m,v));let x=d.fn({...t,[h]:b,[m]:v});return{...x,data:{x:x.x-o,y:x.y-n,enabled:{[h]:s,[m]:l}}}}}},_5=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:f=!0,crossAxis:u=!0}=ar(e,t),m={x:r,y:i},h=No(s),b=Vu(h),v=m[b],g=m[h],x=ar(p,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(o=x.mainAxis)!=null?o:0,crossAxis:(n=x.crossAxis)!=null?n:0};if(f){let _=b==="y"?"height":"width",R=l.reference[b]-l.floating[_]+y.mainAxis,k=l.reference[b]+l.reference[_]-y.mainAxis;v<R?v=R:v>k&&(v=k)}if(u){var C,w;let _=b==="y"?"width":"height",R=y5.has(Qt(s)),k=l.reference[h]-l.floating[_]+(R&&((C=d.offset)==null?void 0:C[h])||0)+(R?0:y.crossAxis),E=l.reference[h]+l.reference[_]+(R?0:((w=d.offset)==null?void 0:w[h])||0)-(R?y.crossAxis:0);g<k?g=k:g>E&&(g=E)}return{[b]:v,[h]:g}}}},S5=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=ar(e,t),d=await r.detectOverflow(t,l),p=Qt(o),f=Uo(o),u=No(o)==="y",{width:m,height:h}=n.floating,b,v;p==="top"||p==="bottom"?(b=p,v=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=p,b=f==="end"?"top":"bottom");let g=h-d.top-d.bottom,x=m-d.left-d.right,y=Ei(h-d[b],g),C=Ei(m-d[v],x),w=t.middlewareData.shift,_=!w,R=y,k=C;w!=null&&w.enabled.x&&(k=x),w!=null&&w.enabled.y&&(R=g),_&&!f&&(u?k=m-2*On(d.left,d.right):R=h-2*On(d.top,d.bottom)),await s({...t,availableWidth:k,availableHeight:R});let E=await r.getDimensions(i.floating);return m!==E.width||h!==E.height?{reset:{rects:!0}}:{}}}}});function E5(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=Ti(o)!==i||Ti(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function Ny(e){return Ee(e)?e:e.contextElement}function Ka(e){let t=Ny(e);if(!Oe(t))return sr(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=E5(t),s=(i?Ti(o.width):o.width)/n,l=(i?Ti(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function T5(e){let t=Fe(e);return!yu()||!t.visualViewport?r$:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function i$(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Fe(e)}function Ds(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=Ny(e),s=sr(1);t&&(n?Ee(n)&&(s=Ka(n)):s=Ka(e));let l=i$(i,o,n)?T5(i):sr(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&n){let m=Fe(i),h=Ee(n)?Fe(n):n,b=m,v=wu(b);for(;v&&h!==b;){let g=Ka(v),x=v.getBoundingClientRect(),y=Bt(v),C=x.left+(v.clientLeft+parseFloat(y.paddingLeft))*g.x,w=x.top+(v.clientTop+parseFloat(y.paddingTop))*g.y;d*=g.x,p*=g.y,f*=g.x,u*=g.y,d+=C,p+=w,b=Fe(v),v=wu(b)}}return Hr({width:f,height:u,x:d,y:p})}function _f(e,t){let o=El(e).scrollLeft;return t?t.left+o:Ds(or(e)).left+o}function P5(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-_f(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function s$(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=or(n),l=t?kl(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=sr(1),f=sr(0),u=Oe(n);if((u||!i)&&((Nt(n)!=="body"||vs(s))&&(d=El(n)),u)){let h=Ds(n);p=Ka(n),f.x=h.x+n.clientLeft,f.y=h.y+n.clientTop}let m=s&&!u&&!i?P5(s,d):sr(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+f.x+m.x,y:o.y*p.y-d.scrollTop*p.y+f.y+m.y}}function a$(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function c$(e){let t=El(e),o=e.ownerDocument.body,n=On(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=On(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+_f(e),s=-t.scrollTop;return Bt(o).direction==="rtl"&&(i+=On(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function d$(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Fe(e),i=or(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,f=0;if(s){let m=!yu()||t==="fixed";n?m||(p=-s.offsetLeft,f=-s.offsetTop):(l=s.width,d=s.height,m&&(p=s.offsetLeft,f=s.offsetTop))}if(_f(i)<=0){let m=i.ownerDocument,h=m.body,b=getComputedStyle(h),v=m.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,g=Math.abs(i.clientWidth-h.clientWidth-v),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?g/2:g;x<=l$&&(l-=x)}return{width:l,height:d,x:p,y:f}}function p$(e,t){let o=Ds(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=Ka(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function C5(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=d$(e,o,t);else if(t==="document")n=c$(or(e));else if(Ee(t))n=p$(t,o);else{let r=T5(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Hr(n)}function u$(e,t){let o=t.get(e);if(o)return o;let n=Ri(e,[],!1).filter(l=>Ee(l)&&Nt(l)!=="body"),r=null,i=Bt(e).position==="fixed",s=i?tr(e):e;for(;Ee(s)&&!nr(s);){let l=Bt(s),d=xu(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(u=>u!==s):r=l,s=tr(s)}return t.set(e,n),n}function f$(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?kl(t)?[]:u$(t,this._c):[].concat(o),n],l=C5(t,s[0],r),d=l.top,p=l.right,f=l.bottom,u=l.left;for(let m=1;m<s.length;m++){let h=C5(t,s[m],r);d=On(h.top,d),p=Ei(h.right,p),f=Ei(h.bottom,f),u=On(h.left,u)}return{width:p-u,height:f-d,x:u,y:d}}function m$(e){let{width:t,height:o}=E5(e);return{width:t,height:o}}function g$(e,t,o){let n=Oe(t),r=or(t),i=o==="fixed",s=Ds(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=sr(0);if((n||!i)&&((Nt(t)!=="body"||vs(r))&&(l=El(t)),n)){let m=Ds(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!n&&r&&(d.x=_f(r));let p=r&&!n&&!i?P5(r,l):sr(0),f=s.left+l.scrollLeft-d.x-p.x,u=s.top+l.scrollTop-d.y-p.y;return{x:f,y:u,width:s.width,height:s.height}}function Iy(e){return Bt(e).position==="static"}function k5(e,t){if(!Oe(e)||Bt(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return or(e)===o&&(o=o.ownerDocument.body),o}function I5(e,t){let o=Fe(e);if(kl(e))return o;if(!Oe(e)){let r=tr(e);for(;r&&!nr(r);){if(Ee(r)&&!Iy(r))return r;r=tr(r)}return o}let n=k5(e,t);for(;n&&ek(n)&&Iy(n);)n=k5(n,t);return n&&nr(n)&&Iy(n)&&!xu(n)?o:n||tk(e)||o}function b$(e){return Bt(e).direction==="rtl"}function N5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function x$(e,t,o){let n=null,r,i=or(e);function s(){var f;clearTimeout(r),(f=n)==null||f.disconnect(),n=null}function l(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let m=e.getBoundingClientRect(),{left:h,top:b,width:v,height:g}=m;if(f||t(),!v||!g)return;let x=Ll(b),y=Ll(i.clientWidth-(h+v)),C=Ll(i.clientHeight-(b+g)),w=Ll(h),R={rootMargin:-x+"px "+-y+"px "+-C+"px "+-w+"px",threshold:On(0,Ei(1,u))||1},k=!0;function E(N){let O=N[0].intersectionRatio;if(!N5(m,e.getBoundingClientRect()))return l();if(O!==u){if(!k)return l();O?l(!1,O):r=setTimeout(()=>{l(!1,1e-7)},1e3)}k=!1}try{n=new IntersectionObserver(E,{...R,root:i.ownerDocument})}catch{n=new IntersectionObserver(E,R)}n.observe(e)}let d=Fe(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function Ql(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=Ny(e),f=r||i?[...p?Ri(p):[],...t?Ri(t):[]]:[];f.forEach(x=>{r&&x.addEventListener("scroll",o),i&&x.addEventListener("resize",o)});let u=p&&l?x$(p,o,i):null,m=-1,h=null;s&&(h=new ResizeObserver(x=>{let[y]=x;y&&y.target===p&&h&&t&&(h.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var C;(C=h)==null||C.observe(t)})),o()}),p&&!d&&h.observe(p),t&&h.observe(t));let b,v=d?Ds(e):null;d&&g();function g(){let x=Ds(e);v&&!N5(v,x)&&o(),v=x,b=requestAnimationFrame(g)}return o(),()=>{var x;f.forEach(y=>{r&&y.removeEventListener("scroll",o),i&&y.removeEventListener("resize",o)}),u?.(),(x=h)==null||x.disconnect(),h=null,d&&cancelAnimationFrame(b)}}var r$,l$,h$,Jl,A5,M5,O5,D5,L5,Sf,Ay=a(()=>{"use strict";R5();Br();ct();r$=sr(0);l$=25;h$=async function(e){let t=this.getOffsetParent||I5,o=this.getDimensions,n=await o(e.floating);return{reference:g$(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};Jl={convertOffsetParentRelativeRectToViewportRelativeRect:s$,getDocumentElement:or,getClippingRect:f$,getOffsetParent:I5,getElementRects:h$,getClientRects:a$,getDimensions:m$,getScale:Ka,isElement:Ee,isRTL:b$};A5=w5,M5=v5,O5=x5,D5=S5,L5=_5,Sf=(e,t,o)=>{let n=new Map,r=o??{},i={...Jl,...r.platform,_c:n};return b5(e,t,{...r,platform:i})}});function Cf(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!Cf(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!Cf(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function B5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function V5(e,t){let o=B5(e);return Math.round(t*o)/o}function My(e){let t=Ot.useRef(e);return Rf(()=>{t.current=e}),t}function j5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[f,u]=Ot.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[m,h]=Ot.useState(n);Cf(m,n)||h(n);let[b,v]=Ot.useState(null),[g,x]=Ot.useState(null),y=Ot.useCallback(B=>{B!==R.current&&(R.current=B,v(B))},[]),C=Ot.useCallback(B=>{B!==k.current&&(k.current=B,x(B))},[]),w=i||b,_=s||g,R=Ot.useRef(null),k=Ot.useRef(null),E=Ot.useRef(f),N=d!=null,O=My(d),M=My(r),$=My(p),A=Ot.useCallback(()=>{if(!R.current||!k.current)return;let B={placement:t,strategy:o,middleware:m};M.current&&(B.platform=M.current),Sf(R.current,k.current,B).then(V=>{let H={...V,isPositioned:$.current!==!1};L.current&&!Cf(E.current,H)&&(E.current=H,H5.flushSync(()=>{u(H)}))})},[m,t,o,M,$]);Rf(()=>{p===!1&&E.current.isPositioned&&(E.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[p]);let L=Ot.useRef(!1);Rf(()=>(L.current=!0,()=>{L.current=!1}),[]),Rf(()=>{if(w&&(R.current=w),_&&(k.current=_),w&&_){if(O.current)return O.current(w,_,A);A()}},[w,_,A,O,N]);let I=Ot.useMemo(()=>({reference:R,floating:k,setReference:y,setFloating:C}),[y,C]),D=Ot.useMemo(()=>({reference:w,floating:_}),[w,_]),X=Ot.useMemo(()=>{let B={position:o,left:0,top:0};if(!D.floating)return B;let V=V5(D.floating,f.x),H=V5(D.floating,f.y);return l?{...B,transform:"translate("+V+"px, "+H+"px)",...B5(D.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:V,top:H}},[o,l,D.floating,f.x,f.y]);return Ot.useMemo(()=>({...f,update:A,refs:I,elements:D,floatingStyles:X}),[f,A,I,D,X])}var Ot,F5,H5,w$,v$,Rf,Oy,Dy,Ly,Vy,Fy,Hy=a(()=>{"use strict";Ay();Ay();Ot=c(P(),1),F5=c(P(),1),H5=c(Zn(),1),w$=typeof document<"u",v$=function(){},Rf=w$?F5.useLayoutEffect:v$;Oy=(e,t)=>{let o=A5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Dy=(e,t)=>{let o=M5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Ly=(e,t)=>({fn:L5(e).fn,options:[e,t]}),Vy=(e,t)=>{let o=O5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Fy=(e,t)=>{let o=D5(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var Wo=a(()=>{"use strict";Fk();xE();qu();yE();vE();_E();i5();s5();a5();l5();p5();u5();m5();Hy()});function z5({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,f]=By.useState(0),[u,m]=By.useState(0),h=p===0,b=As(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let g=Ye(v);if(h&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===g||y===g||de(g,l)&&!g?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:h});return Cu(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(v,g)=>{!e.select("open")&&!e.select("mounted")||(f(v),m(g))}),j(()=>{!n&&!r&&(f(0),m(0))},[n,r]),j(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,u+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,u,t]),tf(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:u}),null}var By,U5=a(()=>{"use strict";"use client";By=c(P(),1);Ce();Ax();Wo();Wr();ln()});function Gt(e){let t=kf.useContext(jy);if(!e&&t===void 0)throw new Error(je(27));return t}var kf,jy,pr=a(()=>{"use strict";"use client";Ft();kf=c(P(),1),jy=kf.createContext(void 0)});var Xa,zy=a(()=>{"use strict";$a();Xa=class extends cn{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function $5(){let e=new lr;return new Xa(Object.freeze(G5(void 0,e)),Object.freeze(q5(e)),W5)}function G5(e,t,o,n=!1){return{...pf(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function q5(e){return{popupRef:Ef.createRef(),backdropRef:Ef.createRef(),internalBackdropRef:Ef.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Ef,W5,Tf,Uy=a(()=>{"use strict";Ef=c(P(),1);$a();zy();ln();W5={...uf,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Tf=class extends cn{constructor(t,o,n){let r=new lr,i=G5(t,r,o,n);super(i,q5(r),W5)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(sy(this.state,t,o.trigger)))}}});function K5(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:f,triggerId:u,defaultTriggerId:m=null}=t,h=e==="drawer",b=e==="alert-dialog",v=b?!0:d,g=b||l,x=b?"alertdialog":"dialog",y=Gt(!0),C=y!=null,w={modal:v,disablePointerDismissal:g,nested:C,role:x},_=Xu((M,$)=>new Tf({open:r,openProp:n,activeTriggerId:m,triggerIdProp:u,...w},M,$),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",u),_.useSyncedValues(w),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let R=_.useState("open"),k=_.useState("mounted"),E=_.useState("payload");IE(_,R),Qu(_);let{forceUnmount:N}=ef(R,_);Y5.useImperativeHandle(p,()=>({unmount:N,close:()=>_.setOpen(!1,ue(te.imperativeAction))}),[N,_]);let O=R||k||f!=null;return(0,ed.jsxs)(jy.Provider,{value:_,children:[f&&(0,ed.jsx)(Zu,{handle:f,store:_}),O&&(0,ed.jsx)(z5,{store:_,parentContext:y?.context,isDrawer:h}),typeof o=="function"?o({payload:E}):o]})}var Y5,ed,X5=a(()=>{"use strict";"use client";Y5=c(P(),1);U5();pr();Uy();ut();ft();ln();ed=c(S(),1)});var Z5,J5,Q5=a(()=>{"use strict";"use client";Z5=c(P(),1);pr();Me();fe();J5=Z5.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Gt(),p=d.useState("open"),f=d.useState("nested"),u=d.useState("mounted"),m=d.useState("transitionStatus");return ie("div",t,{state:{open:p,transitionStatus:m},ref:[d.context.backdropRef,o],stateAttributesMapping:Oa,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!f})})});var e2,t2,o2=a(()=>{"use strict";"use client";e2=c(P(),1);pr();Me();Tl();ut();ft();t2=e2.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Gt(),f=p.useState("open"),{getButtonProps:u,buttonRef:m}=jo({disabled:s,native:l}),h={disabled:s};function b(v){f&&p.setOpen(!1,ue(te.closePress,v.nativeEvent))}return ie("button",t,{state:h,ref:[o,m],props:[{onClick:b},d,u]})})});var n2,r2,i2=a(()=>{"use strict";"use client";n2=c(P(),1);pr();Me();Po();r2=n2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),ie("p",t,{ref:o,props:[{id:p},l]})})});function If(){let e=Pf.useContext(Wy);if(e===void 0)throw new Error(je(26));return e}var Pf,Wy,Nf=a(()=>{"use strict";"use client";Ft();Pf=c(P(),1),Wy=Pf.createContext(void 0)});function _$(e){return Oe(e)&&e.tagName==="INPUT"}function Gy(e){return!!(_$(e)&&e.selectionStart!=null||Oe(e)&&e.tagName==="TEXTAREA")}function qy(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=s2(e,t,"left"),p=Af(e),f=Af(t);o==="ltr"&&(d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-f.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-f.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=s2(e,t,"top"),p=Af(e),f=Af(t);d-f.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-f.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function s2(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function Af(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Mf,Of,Df,Lf,Vf,Ff,Za,$y,a2,td=a(()=>{"use strict";ct();Wr();Mf="ArrowUp",Of="ArrowDown",Df="ArrowLeft",Lf="ArrowRight",Vf="Home",Ff="End",Za=new Set([Mf,Of,Df,Lf,Vf,Ff]),$y="Shift",a2=[$y,"Control","Alt","Meta"]});var c2,Hf=a(()=>{"use strict";c2="--nested-dialogs"});var Vde,Fde,Hde,Bde,l2,Bf=a(()=>{"use strict";fe();Vde=T.open,Fde=T.closed,Hde=T.startingStyle,Bde=T.endingStyle,l2="data-nested-dialog-open"});var jf,Xy=a(()=>{"use strict";It();fe();Bf();jf={...An,...To,nestedDialogOpen(e){return e?{[l2]:""}:null}}});var d2,p2,u2,f2=a(()=>{"use strict";"use client";d2=c(P(),1);Wo();pr();Me();Nf();_i();td();ln();Hf();Xy();p2=c(S(),1),u2=d2.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Gt(),f=p.useState("descriptionElementId"),u=p.useState("disablePointerDismissal"),m=p.useState("floatingRootContext"),h=p.useState("popupProps"),b=p.useState("modal"),v=p.useState("mounted"),g=p.useState("nested"),x=p.useState("nestedOpenDialogCount"),y=p.useState("open"),C=p.useState("openMethod"),w=p.useState("titleElementId"),_=p.useState("transitionStatus"),R=p.useState("role"),k=m.useState("floatingId");If(),Eo({open:y,ref:p.context.popupRef,onComplete(){y&&p.context.onOpenChangeComplete?.(!0)}});let E=l===void 0?TE(p.context.popupRef):l,N=x>0,O=p.useStateSetter("popupElement"),$=ie("div",t,{state:{open:y,nested:g,transitionStatus:_,nestedDialogOpen:N},props:[h,{id:k,"aria-labelledby":w,"aria-describedby":f,role:R,...za,hidden:!v,onKeyDown(A){Za.has(A.key)&&A.stopPropagation()},style:{[c2]:x}},d],ref:[o,p.context.popupRef,O],stateAttributesMapping:jf});return(0,p2.jsx)($l,{context:m,openInteractionType:C,disabled:!v,closeOnFocusOut:!u,initialFocus:E,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:$})})});function Ja(e){return Ca(19)?e:e?"true":void 0}var zf=a(()=>{"use strict";ou()});var m2,g2,Uf,Zy=a(()=>{"use strict";m2=c(P(),1),g2=c(S(),1),Uf=m2.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,g2.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var h2,od,b2,x2=a(()=>{"use strict";"use client";h2=c(P(),1);zf();Wo();pr();Nf();Zy();od=c(S(),1),b2=h2.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Gt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,od.jsx)(Wy.Provider,{value:n,children:(0,od.jsxs)(Ul,{ref:o,...r,children:[s&&l===!0&&(0,od.jsx)(Uf,{ref:i.context.internalBackdropRef,inert:Ja(!d)}),t.children]})}):null})});var y2,w2,v2=a(()=>{"use strict";"use client";y2=c(P(),1);pr();Me();Po();w2=y2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("titleElementId",p),ie("h2",t,{ref:o,props:[{id:p},l]})})});function _2(e){let t=nd.useRef(""),o=nd.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:nd.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var nd,S2=a(()=>{"use strict";"use client";nd=c(P(),1)});function ur(e,t){let o=R2.useRef(e),n=q(t);j(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var R2,Qa=a(()=>{"use strict";"use client";R2=c(P(),1);Ce();Ge()});function Jy(e,t){let o=q((i,s)=>{(typeof e=="function"?e():e)||t(s||(Qe.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=_2(o);return rd.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function C2(e){let[t,o]=rd.useState(null),n=Jy(e,o);return ur(e,r=>{r&&!e&&o(null)}),rd.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var rd,Qy=a(()=>{"use strict";"use client";rd=c(P(),1);Ge();S2();nn();Qa()});var k2,E2,T2=a(()=>{"use strict";"use client";Ft();k2=c(P(),1);Wa();pr();_u();Me();fe();Ps();ln();Po();Wo();Qy();E2=rf(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:f,...u}=t,m=Gt(!0),b=ff(f)??m;if(!b)throw new Error(je(79));let v=at(d),g=b.useState("floatingRootContext"),x=b.useState("isOpenedByTrigger",v),y=b.useState("triggerPopupId",v),C=k2.useRef(null),{registerTrigger:w,isMountedByThisTrigger:_}=Ju(v,C,b,{payload:p}),{getButtonProps:R,buttonRef:k}=jo({disabled:s,native:l}),E=ql(g),N=Jy(()=>b.select("open"),$=>{b.set("openMethod",$)}),O={disabled:s,open:x},M=b.useState("triggerProps",_);return ie("button",t,{state:O,ref:[k,o,w,C],props:[E.reference,M,N,{[$u]:"",id:v,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},u,R],stateAttributesMapping:Ma})})});var P2,I2,N2=a(()=>{"use strict";"use client";P2=c(P(),1);Me();pr();Nf();Xy();I2=P2.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=If(),p=Gt(),f=p.useState("open"),u=p.useState("nested"),m=p.useState("transitionStatus"),h=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),v=p.useStateSetter("viewportElement"),g=h>0;return ie("div",t,{enabled:d||b,state:{open:f,nested:u,transitionStatus:m,nestedDialogOpen:g},ref:[o,v],stateAttributesMapping:jf,props:[{role:"presentation",hidden:!b,style:{pointerEvents:f?void 0:"none"},children:s},l]})})});function A2(){return new id}var id,M2=a(()=>{"use strict";Uy();ut();ft();Yu();id=class extends ja{constructor(){super($5(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ue(te.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var O2=a(()=>{"use strict"});var Wpe,$pe,Gpe,qpe,ew=a(()=>{"use strict";fe();Wpe=T.open,$pe=T.closed,Gpe=T.startingStyle,qpe=T.endingStyle});var Wf=a(()=>{"use strict"});var Kpe,L2=a(()=>{"use strict";fe();Kpe=Ne.popupOpen});var Zpe,Jpe,Qpe,eue,ow=a(()=>{"use strict";fe();Zpe=T.open,Jpe=T.closed,Qpe=T.startingStyle,eue=T.endingStyle});var F2=a(()=>{"use strict";O2();ew();Wf();Hf();Bf();L2();ow()});function B2(e){let t=H2.useRef(!0);t.current&&(t.current=!1,e())}var H2,j2=a(()=>{"use strict";"use client";H2=c(P(),1)});function z2(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var U2=a(()=>{"use strict"});function $r(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function W2(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!z2(e,t,(n,r)=>$r(n,r,o)):e!==t}function nw(e,t,o){return e?e.some(n=>n===void 0?!1:$r(t,n,o)):!1}function sd(e,t,o){return e?e.findIndex(n=>n===void 0?!1:$r(n,t,o)):-1}function C$(e,t){if(t!==rw)return n=>nw(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function iw(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(C$(t,o)):sd(e,t,o);return r===-1?null:r}function $2(e,t,o,n,r,i){return nw(n,t,r)?i!=null&&e>i&&nw(n,o[i],r)?i:e:e===i?iw(o,n,r,!0):i}function G2(e,t,o){return e.filter(n=>!$r(t,n,o))}var rw,ad=a(()=>{"use strict";U2();rw=(e,t)=>Object.is(e,t)});function $f(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var q2=a(()=>{"use strict"});function k$(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function X2(e){return k$(e?.[0])}function E$(e){return X2(e)?e.flatMap(t=>t.items):e}function Z2(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(X2(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function sw(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return $f(e)}function Mi(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?$f(e.value):$f(e)}function aw(e,t,o){function n(){return sw(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=E$(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function J2(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,K2.jsx)(Y2.Fragment,{children:aw(r,t,o)},i)),n),[])}var Y2,K2,Gf=a(()=>{"use strict";"use client";Y2=c(P(),1);q2();K2=c(S(),1)});var Q2,eT,cw=a(()=>{"use strict";Q2="data-valid",eT="data-invalid"});var Ls,T$,oT,Dt,$o=a(()=>{"use strict";cw();Ls={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},T$={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},oT={disabled:!1,...T$},Dt={valid(e){return e===null?null:e?{[Q2]:""}:{[eT]:""}}}});function lt(e=!0){let t=qf.useContext(lw);if(t.setValidityData===Le&&!e)throw new Error(je(28));return t}var qf,P$,lw,_o=a(()=>{"use strict";"use client";Ft();qf=c(P(),1);bt();Pa();$o();P$={invalid:void 0,name:void 0,validityData:{state:Ls,errors:[],error:"",value:"",initialValue:null},setValidityData:Le,disabled:void 0,setTouched:Le,setDirty:Le,setFilled:Le,setFocused:Le,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:oT,registerFieldControl:Le,validation:{getValidationProps:(e,t=Ve)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Le,getInputControl:()=>null,commit:async()=>{},change:Le}},lw=qf.createContext(P$)});function Oi(e,t,o,n,r=!0,i){let{registerFieldControl:s}=lt(),l=qe(()=>Symbol());j(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),j(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var cd=a(()=>{"use strict";"use client";Ce();so();_o()});function uo(){return Yf.useContext(I$)}var Yf,I$,Gr=a(()=>{"use strict";"use client";Yf=c(P(),1);Pa();I$=Yf.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Le,validationMode:"onSubmit",submitCountRef:{current:0}})});function _t(){return Kf.useContext(dw)}var Kf,dw,dn=a(()=>{"use strict";"use client";Kf=c(P(),1);Pa();dw=Kf.createContext({controlId:void 0,registerControlId:Le,resetControlId:Le,labelId:void 0,setLabelId:Le,messageIds:[],setMessageIds:Le,getDescriptionProps:e=>e})});function Di(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=_t(),s=at(),l=qe(()=>Symbol()),d=pw.useRef(!1),p=pw.useRef(!1),f=q(()=>{!d.current||r===Le||(d.current=!1,r(l.current,void 0))});return j(()=>{if(!o||r===Le){f();return}let u;if(t!==void 0)p.current=!0,u=t;else if(p.current)u=s;else{i();return}if(u===void 0){f();return}d.current=!0,r(l.current,u)},[t,o,r,i,s,l,f]),j(()=>f,[f]),(o?n:void 0)??t??s}var pw,ld=a(()=>{"use strict";"use client";pw=c(P(),1);Ce();Ge();so();Pa();Po();dn()});function fr(){return Xf.useContext(uw)?.direction??"ltr"}var Xf,uw,ec=a(()=>{"use strict";"use client";Xf=c(P(),1),uw=Xf.createContext(void 0)});var Aue,Mue,fw=a(()=>{"use strict";fe();Aue=Ne.popupOpen,Mue=Ne.pressed});function tc(e,t,o){let{setFocused:n,focusOwnerRef:r}=lt(),i=q(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Zf=a(()=>{"use strict";"use client";Ce();Ge();_o()});function rT(e,t){let o=N$(t);return e.clientX>=o.left-Jf&&e.clientX<=o.right+Jf&&e.clientY>=o.top-Jf&&e.clientY<=o.bottom+Jf}function N$(e){let t=e.getBoundingClientRect(),o=Fe(e);if(Qe.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,f=Math.max(t.width,s,d),u=Math.max(t.height,l,p),m=f-t.width,h=u-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-h/2,bottom:t.bottom+h/2}}var Jf,iT=a(()=>{"use strict";jt();nn();Jf=5});function sT(e){return e==null?void 0:`${e}-label`}function aT(e,t){return e??t}var mw=a(()=>{"use strict";"use client"});function cT(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,f]=pn.useState(null),u=pn.useRef(null),m=an(o),h=pn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=j5({...e,elements:{...h,...p&&{reference:p}}}),v=pn.useCallback(C=>{let w=Ee(C)?{getBoundingClientRect:()=>C.getBoundingClientRect(),getClientRects:()=>C.getClientRects(),contextElement:C}:C;f(w),b.refs.setReference(w)},[b.refs]),g=pn.useMemo(()=>({...b.refs,setPositionReference:v,domReference:u}),[b.refs,v]),x=pn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),y=pn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:g,elements:x,nodeId:t,rootStore:n}),[b,g,x,t,n,l,d]);return j(()=>{s&&(u.current=s)},[s]),j(()=>{n.context.dataRef.current.floatingContext=y;let C=m?.nodesRef.current.find(w=>w.id===t);C&&(C.context=y)}),pn.useMemo(()=>({...b,context:y,refs:g,elements:x,rootStore:n}),[b,g,x,y,n])}var pn,lT=a(()=>{"use strict";"use client";pn=c(P(),1);Ce();Hy();ct();Ur()});var A$,dT,pT=a(()=>{"use strict";Br();A$=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:f=0}=ar(e,t)||{};if(p==null)return{};let u=Fu(f),m={x:o,y:n},h=Fl(r),b=Vl(h),v=await s.getDimensions(p),g=h==="y",x=g?"top":"left",y=g?"bottom":"right",C=g?"clientHeight":"clientWidth",w=i.reference[b]+i.reference[h]-m[h]-i.floating[b],_=m[h]-i.reference[h],R=l.floating[C]||i.floating[b],k=w/2-_/2,E=R/2-v[b]/2-1,N=Math.min(u[x],E),O=Math.min(u[y],E),M=N,$=R-v[b]-O,A=R/2-v[b]/2+k,L=Lu(M,A,$),I=!d.arrow&&Uo(r)!=null&&A!==L&&i.reference[b]/2-(A<M?N:O)-v[b]/2<0,D=I?A<M?A-M:A-$:0;return{[h]:m[h]+D,data:{[h]:L,centerOffset:A-L-D,...I&&{alignmentOffset:D}},reset:I}}}),dT=(e,t)=>{let{name:o,fn:n}=A$(e);return{name:o,fn:n,options:[e,t]}}});var uT,fT=a(()=>{"use strict";uT={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var oc,gw=a(()=>{"use strict";oc={sideX:"left",sideY:"top"}});var Qf,em,mT,gT,hT,bT,xT,hw=a(()=>{"use strict";Qf="--available-width",em="--available-height",mT="--anchor-width",gT="--anchor-height",hT="--transform-origin",bT="--positioner-width",xT="--positioner-height"});function RT(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function _T(e,t,o){let{rects:n,placement:r}=e;return{side:RT(t,Qt(r),o),align:Uo(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function tm(e){return M$(e,cT)}function M$(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:m=!1,inline:h,keepMounted:b=!1,floatingRootContext:v,mounted:g,collisionAvoidance:x,shift:y,nodeId:C,adaptiveOrigin:w,lazyFlip:_=!1,externalTree:R}=e,k=x.side||"flip",E=x.align||"flip",N=x.fallbackAxisSide||"end",O=y?.crossAxis??!1,M=y?.rootBoundary,$=typeof o=="function"?o:void 0,A=q($),L=$?A:o,I=Je(o),D=Je(g),B=fr()==="rtl",[V,H]=Go.useState(null);!g&&V!==null&&H(null);let Y=_==="placement",W=V?Qt(V):null,Q=V&&Y?Uo(V)||"center":null,F=W||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],U=Q||s,Z=U==="center"?F:`${F}-${U}`,K=p;typeof K=="number"?K={top:K,right:K,bottom:K,left:K}:K&&(K={top:K.top||0,right:K.right||0,bottom:K.bottom||0,left:K.left||0});let me=1,oe=r==="bottom"?me:0,he=r==="top"?me:0,we=r==="right"?me:0,ce=r==="left"?me:0,be={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:K},ee=Go.useRef(null),ge=Je(i),ae=Je(l),Re=typeof i!="function"?i:0,Xe=typeof l!="function"?l:0,le=[];h&&le.push(h),le.push(Oy(We=>{let ro=_T(We,r,B),bo=typeof ge.current=="function"?ge.current(ro):ge.current,Zt=typeof ae.current=="function"?ae.current(ro):ae.current;return{mainAxis:bo,crossAxis:Zt,alignmentAxis:Zt}},[Re,Xe,B,r]));let Ae=E==="none"&&k!=="shift",ne=!Ae&&(f||O||k==="shift"),Ie=k==="none"?null:Vy({...be,padding:{top:K.top+me+oe,right:K.right+me+ce,bottom:K.bottom+me+he,left:K.left+me+we},mainAxis:!O&&k==="flip",crossAxis:E==="flip"?"alignment":!1,fallbackAxisSideDirection:N}),it=Ae?null:Dy({...be,rootBoundary:M,mainAxis:E!=="none",crossAxis:ne,limiter:f||O?void 0:Ly(We=>{if(!ee.current)return{};let{width:ro,height:bo}=ee.current.getBoundingClientRect(),Zt=No(Qt(We.placement)),Xn=Zt==="y"?ro:bo,Co=Zt==="y"?K.left+K.right:K.top+K.bottom;return{offset:Xn/2+Co/2}})},[be,f,O,M,K,E]);k==="shift"||E==="shift"||U==="center"?le.push(it,Ie):le.push(Ie,it),le.push(Fy({...be,apply({elements:{floating:We},availableWidth:ro,availableHeight:bo,rects:Zt}){if(!D.current)return;let Xn=We.style;Xn.setProperty(wT,`${ro}px`),Xn.setProperty(vT,`${bo}px`);let Co=Fe(We).devicePixelRatio||1,{x:_a,y:He,width:xt,height:io}=Zt.reference,Tn=(Math.round((_a+xt)*Co)-Math.round(_a*Co))/Co,Pn=(Math.round((He+io)*Co)-Math.round(He*Co))/Co;Xn.setProperty(mT,`${Tn}px`),Xn.setProperty(gT,`${Pn}px`)}}),dT(We=>({element:ee.current||ve(We.elements.floating).createElement("div"),padding:ee.current?u:0}),[u]),{name:"transformOrigin",fn(We){let{elements:{floating:ro},middlewareData:bo,placement:Zt,platform:Xn,rects:Co,y:_a}=We,He=Qt(Zt),xt=Uo(Zt),io=No(He)==="y",Tn=ee.current,Pn=typeof i=="function"?i(_T(We,r,B)):i,yi;if(!Tn&&xt&&Math.abs(io?bo.shift?.x||0:bo.shift?.y||0)<=1)yi=xt==="start"===(io&&Xn.isRTL?.(ro)===!0)?"100%":"0%";else{let bl=io?bo.arrow?.x||0:bo.arrow?.y||0,qb=io?Tn?.clientWidth||0:Tn?.clientHeight||0;yi=`${bl+qb/2}px`}let Sa=He==="top"||He==="left"?`calc(100% + ${Pn}px)`:`${-Pn}px`;return ne&&io&&Math.abs(bo.shift?.y||0)>Pn&&(Sa=`${Co.reference.y+Co.reference.height/2-_a}px`),ro.style.setProperty(hT,io?`${yi} ${Sa}`:`${Sa} ${yi}`),{}}},uT,w),j(()=>{!g&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[g,v]);let pt=Go.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:z,elements:J,x:Te,y:re,middlewareData:pe,update:Pt,placement:ht,context:tt,isPositioned:Vt,floatingStyles:Fo}=t({rootContext:v,open:b?g:void 0,placement:Z,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...We)=>Ql(...We,pt),nodeId:C,externalTree:R}),{sideX:xi,sideY:Dr}=pe.adaptiveOrigin||oc,Ho=Vt?n:"fixed",kn=Go.useMemo(()=>{let We;return Vt?w?We={position:Ho,[xi]:Te,[Dr]:re}:We={...Fo,position:Ho}:We={position:Ho,top:0,left:0},We[wT]="100vw",We[vT]="100vh",Vt||(We.opacity=0),We},[w,Ho,xi,Te,Dr,re,Fo,Vt]),Qo=Go.useRef(null);j(()=>{if(!g)return;let We=I.current,ro=typeof We=="function"?We():We,Zt=(ST(ro)?ro.current:ro)||null||null;Zt!==Qo.current&&(z.setPositionReference(Zt),Qo.current=Zt)},[g,z,L,I]),Go.useEffect(()=>{if(!g)return;let We=I.current;typeof We!="function"&&ST(We)&&We.current!==Qo.current&&(z.setPositionReference(We.current),Qo.current=We.current)},[g,z,L,I]),Go.useEffect(()=>{if(b&&g&&J.reference&&J.floating)return Ql(J.reference,J.floating,Pt,pt)},[b,g,J,Pt,pt]);let En=Qt(ht),Mt=RT(r,En,B),en=Uo(ht)||"center",Yn=!!pe.hide?.referenceHidden;j(()=>{_&&g&&Vt&&(En!==F||Y&&en!==U)&&H(ht)},[_,Y,g,Vt,ht,En,en,F,U]);let Kn=Go.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),ms=pe.arrow?.centerOffset!==0;return Go.useMemo(()=>({positionerStyles:kn,arrowStyles:Kn,arrowRef:ee,arrowUncentered:ms,side:Mt,align:en,physicalSide:En,anchorHidden:Yn,refs:z,context:tt,isPositioned:Vt,update:Pt}),[kn,Kn,ee,ms,Mt,en,En,Yn,z,tt,Vt,Pt])}function ST(e){return e!=null&&"current"in e}var Go,wT,vT,bw=a(()=>{"use strict";"use client";Go=c(P(),1);Br();jt();Ce();Ci();Ge();Wo();lT();ec();pT();fT();gw();hw();wT=Qf,vT=em});function nc(e){return e==="starting"?aE:Ve}var om=a(()=>{"use strict";bt();Ps()});function nm(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),ie("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},nc(n),r],stateAttributesMapping:An})}var xw=a(()=>{"use strict";"use client";fe();Me();om()});function kT(e,t,o,n){let[r,i]=CT.useState(!1);j(()=>{if(!e||!t||o==null){i(!1);return}let s=ve(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-O$)},[e,t,o]),Cu(e&&(!t||r),n)}var CT,O$,ET=a(()=>{"use strict";"use client";CT=c(P(),1);jt();Ax();Ce();O$=20});var TT,PT,IT=a(()=>{"use strict";"use client";TT=c(P(),1);Me();PT=TT.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return ie("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var NT=a(()=>{"use strict"});var Sfe,Rfe,AT=a(()=>{"use strict";fe();Sfe=Ne.popupOpen,Rfe=Ne.pressed});var MT=a(()=>{"use strict"});var kfe,Efe,Tfe,yw=a(()=>{"use strict";fe();kfe=Ne.popupOpen,Efe=T.startingStyle,Tfe=T.endingStyle});var OT=a(()=>{"use strict";yw()});var Nfe,Afe,Mfe,Ofe,ww=a(()=>{"use strict";fe();Nfe=T.open,Afe=T.closed,Mfe=T.startingStyle,Ofe=T.endingStyle});var vw=a(()=>{"use strict"});var Lfe,Vfe,Ffe,Hfe,Bfe,_w=a(()=>{"use strict";fe();Lfe=T.open,Vfe=T.closed,Ffe=T.anchorHidden,Hfe=T.side,Bfe=T.align});var zfe,Ufe,Wfe,$fe,Gfe,qfe,Yfe,Sw=a(()=>{"use strict";fe();zfe=T.open,Ufe=T.closed,Wfe=T.startingStyle,$fe=T.endingStyle,Gfe=T.side,qfe=T.align,Yfe=T.anchorHidden});var Xfe,Zfe,Jfe,Qfe,Rw=a(()=>{"use strict";fe();Xfe=T.open,Zfe=T.closed,Jfe=T.side,Qfe=T.align});var BT=a(()=>{"use strict"});var jT=a(()=>{"use strict"});var Li=a(()=>{"use strict"});var zT=a(()=>{"use strict";NT();AT();fw();MT();OT();ww();vw();_w();Sw();Rw();jT();Li()});var UT,Cw,WT=a(()=>{"use strict";"use client";UT=c(P(),1);_u();Me();Cw=UT.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:f,buttonRef:u}=jo({disabled:i,focusableWhenDisabled:s,native:l});return ie("button",t,{state:{disabled:i},ref:[o,u],props:[p,f]})})});var $T=a(()=>{"use strict"});var kw=a(()=>{"use strict";WT();$T()});var GT=a(()=>{"use strict"});function im(){return rm.useContext(Ew)}var rm,Ew,sm=a(()=>{"use strict";"use client";rm=c(P(),1),Ew=rm.createContext({disabled:!1})});function YT(e,t,o,n=!0,r,i){let[s,l]=qT.useState(),d=at(r?`${r}-label`:void 0),p=!!i?.trim(),u=e??(p?void 0:t)??s;return j(()=>{let m=e||t||p||!n?void 0:W$(o.current,d);s!==m&&l(m)}),u}function W$(e,t){let o=$$(e);if(o)return!o.id&&t&&(o.id=t),o.id||void 0}function $$(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let o=e.id;if(o){let r=e.nextElementSibling;if(r&&r.htmlFor===o)return r}let n=e.labels;return n&&n[0]}var qT,KT=a(()=>{"use strict";"use client";qT=c(P(),1);Ce();Po()});var XT=a(()=>{"use strict"});var pme,ume,ZT=a(()=>{"use strict";It();pme=Pe.startingStyle,ume=Pe.endingStyle});var JT=a(()=>{"use strict";XT();GT();ZT()});function Fs(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var am=a(()=>{"use strict"});function Iw(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function QT(e,t){let o=null;for(let n of e.keys())if(Iw(n,t)){if(!n.validity.valid)return n;o??=n}return o}function eP(e){return{...Ls,valid:!e,customError:e}}function Pw(e){return e&&e.validationMessage?[e.validationMessage]:[]}function tP(e){let{elementRef:t,formRef:o}=uo(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:m}=e,{controlId:h,getDescriptionProps:b}=_t(),v=nt(),g=qr.useRef(null),x=qe(()=>new Map).current,y=qr.useRef(0),C=qr.useRef(null),w=qr.useCallback((N,O)=>(x.set(N,O),()=>{x.delete(N)}),[x]),_=q(()=>{let N=QT(x,t.current);return N&&x.get(N)?.controlRef.current||null}),R=q(async(N,O=!1)=>{y.current+=1;let M=y.current;function $(F,U=l){let Z=m.current??h;if(Z==null)return;let K=o.current.fields.get(Z);if(!K)return;let me=Fs(F,U);o.current.fields.set(Z,{...K,validityData:me})}function A(F,U){let Z=F.valid===!1?U:[];return{value:N,state:F,error:Z[0]??"",errors:Z,initialValue:i.initialValue}}function L(F,U){let Z=F.validity.customError?F.validationMessage:"",K=U.replace(/\r\n?/g,`
`);F.setCustomValidity(K),C.current=[F,K,Z]}function I(){let F=C.current;C.current=null,F&&(!F[0].willValidate||F[0].validationMessage===F[1])&&F[0].setCustomValidity(F[2])}function D(F,U,Z){let K=A(F,U);$(K,Z),n(K)}function X(F){let U=Tw.reduce((K,me)=>(K[me]=F.validity[me],K),{}),Z=!1;for(let K of Tw)if(K!=="valid"){if(K==="valueMissing"&&U[K])Z=!0;else if(U[K])return U}return Z&&!d.current&&(U.valid=!0,U.valueMissing=!1),U}function B(){return x.size>0?QT(x,t.current):g.current}let V=B();function H(){return V=B(),V?.willValidate?X(V):eP(!1)}if(O){if(p.valid!==!1||!V)return;if(!V.validity.valueMissing){I();let F=B(),U=F?.validity.customError?Pw(F):[];D(eP(U.length>0),U,!1);return}for(let F of Tw)if(F!=="valid"&&F!=="valueMissing"&&F!=="customError"&&V.validity[F])return}v.clear(),I();let Y=H(),W=Pw(V),Q=f();if(W.length===0||Q){let F=Array.from(o.current.fields.values()).reduce((K,me)=>(me.name&&(K[me.name]=me.getValue()),K),{}),U=r(N,F),Z;if(typeof U=="object"&&U!==null&&"then"in U){if(Y.valid===!1?D(Y,W):(u==="onSubmit"||!i.state.customError)&&(Y.valid=null,D(Y,W)),Z=await U,M!==y.current)return;Y=H()}else Z=U;W=Z?[].concat(Z).filter(Boolean):[],W.length>0?(Y.valid=!1,Y.customError=!0,V?.willValidate&&L(V,W.join(`
`))):W=Pw(V)}D(Y,W)}),k=q((N,O=!1)=>{if(v.clear(),y.current+=1,O)return;let M=f();M&&N!==""&&s?v.start(s,()=>{R(N)}):R(N,!M)}),E=qr.useCallback((N,O={})=>ot(b(O),p.valid===!1&&!p.disabled&&!N?{"aria-invalid":!0}:Ve),[b,p.disabled,p.valid]);return qr.useMemo(()=>({getValidationProps:E,inputRef:g,registeredInputs:x,registerInput:w,getInputControl:_,commit:R,change:k}),[E,x,w,_,R,k])}var qr,Tw,Nw=a(()=>{"use strict";"use client";qr=c(P(),1);bt();ao();Ge();so();dn();wi();$o();Gr();am();Tw=Object.keys(Ls)});var oP=a(()=>{"use strict"});var nP=a(()=>{"use strict";oP()});var rP=a(()=>{"use strict"});var iP=a(()=>{"use strict"});var Eme,Tme,sP=a(()=>{"use strict";It();Eme=Pe.startingStyle,Tme=Pe.endingStyle});var aP=a(()=>{"use strict";iP();sP();JC();rP();ZC()});function cP(e,t){let o=at(e);return j(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var lP=a(()=>{"use strict";"use client";Ce();Po()});function cm(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=_t(),d=q(h=>{l(h),r?.(h)}),p=cP(t,d),f=s??o;function u(h){if(i){i(h,f);return}if(!f)return;let b=J$(h.currentTarget,f);Oe(b)&&Q$(b)}function m(h){let b=Ye(h.nativeEvent);Nn(b,"button,input,select,textarea")||(!h.defaultPrevented&&h.detail>1&&h.preventDefault(),!n&&u(h))}return n?{id:p,htmlFor:f,onMouseDown:m}:{id:p,onClick:m,onPointerDown(h){h.preventDefault()}}}function J$(e,t){let o=e.getRootNode();for(;Bo(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return ve(e).getElementById(t)}function Q$(e){e.focus({focusVisible:!0})}var Aw=a(()=>{"use strict";"use client";ct();jt();Ge();Wr();lP();dn()});var rc,dP,pP=a(()=>{"use strict";"use client";rc=c(P(),1);Ta();_i();Me();It();dP=rc.memo(rc.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=rc.useRef(null),{transitionStatus:f,setMounted:u}=Qn(l),h=ie("span",t,{ref:[o,p],state:{selected:l,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:To});return Eo({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||u(!1)}}),h}))});var uP=a(()=>{"use strict"});var fP=a(()=>{"use strict"});var Gme,qme,mP=a(()=>{"use strict";fe();Gme=Ne.popupOpen,qme=Ne.pressed});var Kme,Xme,gP=a(()=>{"use strict";It();Kme=Pe.startingStyle,Xme=Pe.endingStyle});var hP=a(()=>{"use strict";uP();fw();fP();mP();ww();vw();_w();Sw();Rw();BT();gP();yw();Li()});var Mw=a(()=>{"use strict"});function xP(e){let t=lm.useContext(rG);if(t===void 0&&!e)throw new Error(je(69));return t}var lm,rG,yP=a(()=>{"use strict";"use client";Ft();lm=c(P(),1),rG=lm.createContext(void 0)});function dm(e){let[t,o]=wP.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var wP,Ow=a(()=>{"use strict";"use client";wP=c(P(),1)});function Dw(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(Ti(o)!==i||Ti(n)!==s)&&(o=i,n=s),{width:o,height:n}}var vP=a(()=>{"use strict";Br();ct()});var dd,pd,Lw=a(()=>{"use strict";dd="--popup-width",pd="--popup-height"});function RP(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=Ea(t,!0),f=xo(),u=fm.useRef(null),m=q(i),h=q(s),b=fm.useMemo(()=>iG(l,d),[l,d]);j(()=>{if(!r){u.current=null;return}if(!t||!o)return;let v=SP(t,b);Vw(t,"auto");let g=um(t,"position","static"),x=um(t,"transform","none"),y=um(t,"scale","1"),C=SP(o,{[Qf]:"max-content",[em]:"max-content"});function w(){g(),x(),C(),y()}if(m?.(),u.current===null){pm(o,"max-content");let E=Dw(t);return u.current=E,pm(o,E),w(),h?.(null,E),v}pm(o,"max-content");let _=u.current,R=Dw(t);u.current=R,Vw(t,_),w(),h?.(_,R),pm(o,R);let k=new AbortController;return f.request(()=>{Vw(t,R),p(()=>{t.style.setProperty(dd,"auto"),t.style.setProperty(pd,"auto")},k.signal)}),()=>{k.abort(),f.cancel(),v()}},[n,t,o,p,f,r,m,h,b])}function iG(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Ve:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function um(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function SP(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(um(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Le}function Vw(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(dd,o),e.style.setProperty(pd,n)}function pm(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(bT,o),e.style.setProperty(xT,n)}var fm,CP=a(()=>{"use strict";"use client";fm=c(P(),1);Jn();Ce();Ge();bt();lu();vP();Lw();hw()});var kP,EP,mm,TP=a(()=>{"use strict";"use client";kP=c(P(),1);ec();EP=c(S(),1),mm=function(t){let{direction:o="ltr"}=t,n=kP.useMemo(()=>({direction:o}),[o]);return(0,EP.jsx)(uw.Provider,{value:n,children:t.children})}});var PP=a(()=>{"use strict";TP();ec()});var gm=a(()=>{"use strict";PP()});var IP,NP=a(()=>{"use strict";jt();Br();gw();IP={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=Fe(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:oc};let u=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let y=ve(r);m={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(m=await i.getDimensions(u));let h=Qt(l),b=t,v=o;h==="left"&&(b=m.width-(t+n.width)),h==="top"&&(v=m.height-(o+n.height));let g=h==="left"?"right":oc.sideX,x=h==="top"?"bottom":oc.sideY;return{x:b,y:v,data:{sideX:g,sideY:x}}}}});var AP,MP=a(()=>{"use strict";AP="data-activation-direction"});function VP(e){let{store:t,side:o,children:n}=e,r=fr(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),m=dm(l?i:null),h=lG(s,d),b=oo.useRef(null),[v,g]=oo.useState(null),[x,y]=oo.useState(null),C=oo.useRef(null),w=oo.useRef(null),_=Ea(C,!0),R=xo(),k=oo.useRef(null),[E,N]=oo.useState(null),[O,M]=oo.useState(!1);j(()=>(t.set("adaptiveOrigin",IP),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let $=q(()=>{C.current?.style.setProperty("animation","none"),C.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),A=q(V=>{C.current?.style.removeProperty("animation"),C.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),V&&N(V)}),L=q(()=>{k.current?.abort();let V=new AbortController;k.current=V,_(()=>{g(null),N(null),b.current=null},V.signal)}),I=oo.useRef(null);j(()=>{(!l||!p)&&(I.current=null)},[l,p]),j(()=>{if(l&&i&&m&&i!==m&&I.current!==i&&b.current){g(b.current),M(!0);let V=cG(m,i);y(V),I.current=i}},[l,i,m]),j(()=>{v!=null&&(k.current?.abort(),M(!0),R.request(()=>{DP.flushSync(()=>{M(!1)}),L()}))},[h,v,L,R]),j(()=>{let V=C.current;if(!V)return;let H=ve(V).createElement("div");for(let Y of Array.from(V.childNodes))H.appendChild(Y.cloneNode(!0));b.current=H});let D=v!=null,X;D?X=(0,ic.jsxs)(oo.Fragment,{children:[(0,ic.jsx)("div",{"data-previous":!0,inert:Ja(!0),ref:w,style:{...E?{[dd]:`${E.width}px`,[pd]:`${E.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,ic.jsx)("div",{"data-current":!0,ref:C,"data-starting-style":O?"":void 0,children:n},h)]}):X=(0,ic.jsx)("div",{"data-current":!0,ref:C,children:n},h),j(()=>{let V=w.current;!V||!v||V.replaceChildren(...Array.from(v.childNodes))},[v]),RP({popupElement:f,positionerElement:u,mounted:p,content:d,onMeasureLayout:$,onMeasureLayoutComplete:A,side:o,direction:r});let B={activationDirection:aG(x),transitioning:D};return{children:X,state:B}}function aG(e){if(e)return`${OP(e.horizontal,5,"right","left")} ${OP(e.vertical,5,"down","up")}`}function OP(e,t,o,n){return e>t?o:e<-t?n:""}function cG(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function lG(e,t){let[o,n]=oo.useState(0),r=oo.useRef(e),i=oo.useRef(t),s=oo.useRef(!1);return j(()=>{let l=r.current,d=i.current,p=e!==l,f=t!==d;p?(n(u=>u+1),s.current=!f):s.current&&f&&(n(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var oo,DP,ic,LP,FP=a(()=>{"use strict";"use client";oo=c(P(),1),DP=c(Zn(),1);zf();Jn();Ow();Ce();Ge();jt();lu();CP();gm();NP();Lw();MP();ic=c(S(),1),LP={activationDirection:e=>e?{[AP]:e}:null}});function hm(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var Fw=a(()=>{"use strict"});var HP=a(()=>{"use strict"});var Dge,Lge,Vge,Fge,Hw=a(()=>{"use strict";fe();Dge=T.open,Lge=T.closed,Vge=T.side,Fge=T.align});var Bge,jge,zge,Uge,Bw=a(()=>{"use strict";fe();Bge=T.open,jge=T.closed,zge=T.startingStyle,Uge=T.endingStyle});var $ge,Gge,jw=a(()=>{"use strict";It();$ge=Pe.startingStyle,Gge=Pe.endingStyle});var zw=a(()=>{"use strict"});var Uw=a(()=>{"use strict"});var Yge,Kge,Xge,Zge,Jge,Qge,Ww=a(()=>{"use strict";fe();Yge=T.open,Kge=T.closed,Xge=T.startingStyle,Zge=T.endingStyle,Jge=T.side,Qge=T.align});var $w=a(()=>{"use strict"});var the,ohe,nhe,rhe,ihe,Gw=a(()=>{"use strict";fe();the=T.open,ohe=T.closed,nhe=T.anchorHidden,rhe=T.side,ihe=T.align});var qw=a(()=>{"use strict"});var ahe,che,Yw=a(()=>{"use strict";It();ahe=Pe.startingStyle,che=Pe.endingStyle});var dhe,phe,XP=a(()=>{"use strict";fe();dhe=Ne.popupOpen,phe=Ne.pressed});var ZP=a(()=>{"use strict"});var JP=a(()=>{"use strict"});var fhe,Kw=a(()=>{"use strict";fe();fhe=Ne.popupOpen});var eI=a(()=>{"use strict"});var tI=a(()=>{"use strict"});var oI=a(()=>{"use strict";HP();Hw();Bw();Mw();jw();zw();Uw();Ww();$w();Gw();qw();Yw();XP();ZP();JP();Li();Kw();eI();tI()});var nI=a(()=>{"use strict"});var hhe,bhe,rI=a(()=>{"use strict";fe();hhe=Ne.popupOpen,bhe=Ne.pressed});var iI=a(()=>{"use strict";nI();rI();Bw();$w();Gw();Ww();Hw();zw();Mw();jw();Uw();qw();Yw();Kw();Li()});function sI(){return bm.useContext(xG)??yG}var bm,xG,yG,aI=a(()=>{"use strict";"use client";bm=c(P(),1),xG=bm.createContext(void 0),yG={disableStyleElements:!1}});var cI=a(()=>{"use strict"});var lI,dI=a(()=>{"use strict";"use client";Wa();X5();lI=Xl(function(t){return K5("dialog",t)})});var fo={};yt(fo,{Backdrop:()=>J5,Close:()=>t2,Description:()=>r2,Handle:()=>id,Popup:()=>u2,Portal:()=>b2,Root:()=>lI,Title:()=>w2,Trigger:()=>E2,Viewport:()=>I2,createHandle:()=>A2});var pI=a(()=>{"use strict";Q5();o2();i2();f2();x2();dI();N2();v2();T2();M2()});var Dhe,Xw=a(()=>{"use strict";fe();Dhe=Ne.popupOpen});var Vi=a(()=>{"use strict";pI();ew();Wf();Hf();Bf();ow();Xw()});var fI=a(()=>{"use strict"});var mI=a(()=>{"use strict"});var Fhe,Hhe,Bhe,jhe,gI=a(()=>{"use strict";fe();Fhe=T.open,Hhe=T.closed,Bhe=T.startingStyle,jhe=T.endingStyle});function Hs(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var Zw=a(()=>{"use strict"});var Whe,$he,hI=a(()=>{"use strict";fe();Whe=T.open,$he=T.closed});var bI=a(()=>{"use strict"});var xI=a(()=>{"use strict"});var qhe,Yhe,Khe,Xhe,yI=a(()=>{"use strict";fe();qhe=T.open,Yhe=T.closed,Khe=T.startingStyle,Xhe=T.endingStyle});var Jhe,Qhe,ebe,tbe,wI=a(()=>{"use strict";fe();Jhe=T.open,Qhe=T.closed,ebe=T.startingStyle,tbe=T.endingStyle});var vI=a(()=>{"use strict";xI();mI();yI();fI();gI();hI();bI();wI();Xw();Wf()});function ym(e=!1){let t=xm.useContext(TG);if(!t&&!e)throw new Error(je(86));return t}var xm,TG,Jw=a(()=>{"use strict";"use client";Ft();xm=c(P(),1),TG=xm.createContext(void 0)});var Fi,_I,wm,SI=a(()=>{"use strict";"use client";Fi=c(P(),1);Ge();so();Po();dn();_I=c(S(),1),wm=function(t){let o=at(),[n,r]=Fi.useState(o),[i,s]=Fi.useState(),[l,d]=Fi.useState([]),p=n===void 0?o:n,f=qe(()=>new Map),{messageIds:u}=_t(),m=q((g,x)=>{let y=f.current;x===void 0?y.delete(g):y.set(g,x),r(C=>{if(y.size===0)return C;let w;for(let _ of y.values()){if(_===C)return C;w===void 0&&(w=_)}return w})}),h=q(()=>{f.current.size===0&&r(o)}),b=Fi.useCallback(g=>{let x=g["aria-describedby"]?g["aria-describedby"].split(" "):[];return x.push(...u,...l),{...g,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[u,l]),v=Fi.useMemo(()=>({controlId:p,registerControlId:m,resetControlId:h,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,m,h,i,s,l,d,b]);return(0,_I.jsx)(dw.Provider,{value:v,children:t.children})}});var Qw=a(()=>{"use strict";SI()});function RI(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:f}=uo(),u=vm.useRef(null),m=vm.useRef(null),h=vm.useRef(!1),b=q(()=>{let _=m.current;if(_)return _.getValue?_.getValue():_.value});function v(_){return _.value===void 0?b():_.value}let g=q(()=>{let _=m.current;if(r.current=!0,!_){o(p.value);return}o(v(_))});function x(){let _=m.current;!_||!_.id||f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Fs(p,n),validate:g})}function y(_=m.current?.id){_&&f.current.fields.delete(_)}function C(_){if(h.current)return;h.current=!0;let R=v(_);d(k=>k.initialValue===R?k:{...k,initialValue:R})}j(()=>{let _=m.current;!_||!_.id||(s(i?void 0:_.name),f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Fs(p,n),validate:g}))},[f,b,n,i,s,g,p]),j(()=>{let _=f.current.fields;return()=>{let R=m.current?.id;R&&_.delete(R)}},[f]);let w=q((_,R)=>{if(!R){u.current===_&&(u.current=null,t(void 0,!0),y(),m.current=null,s(void 0),l.current=void 0);return}let k=m.current?.id,E=u.current;E&&E!==_&&t(void 0,!0),u.current=_,m.current=R,i||s(R.name),l.current=R.id,k&&k!==R.id&&y(k),C(R),x()});return[g,w]}var vm,CI=a(()=>{"use strict";"use client";vm=c(P(),1);Ce();Ge();am();Gr()});var Ut,_m,PG,kI,EI=a(()=>{"use strict";"use client";Ut=c(P(),1);Ce();Ge();_o();$o();Jw();Gr();Qw();Me();Nw();CI();_m=c(S(),1),PG=Ut.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=uo(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:f=r,name:u,disabled:m=!1,invalid:h,dirty:b,touched:v,actionsRef:g,style:x,...y}=t,C=ym(!0)?.disabled,w=q(d||(()=>null)),_=C||m,[R,k]=Ut.useState(!1),[E,N]=Ut.useState(!1),[O,M]=Ut.useState(!1),[$,A]=Ut.useState(!1),L=Ut.useRef(void 0),I=b??E,D=v??R,X=Ut.useRef(I),B=Ut.useRef(void 0),[V,H]=Ut.useState(),Y=u??V;j(()=>{b!==void 0&&(X.current=b)},[b]);let W=q(Re=>{b===void 0&&(Re&&(X.current=!0),N(Re))}),Q=q(Re=>{v===void 0&&k(Re)}),F=q(()=>f==="onChange"||f==="onSubmit"&&i.current>0),U=Y&&Object.hasOwn(n,Y)?n[Y]:null,Z=!!(Array.isArray(U)?U.length:U),K=h===!0||Z,[me,oe]=Ut.useState({state:Ls,error:"",errors:[],value:null,initialValue:null}),he=!K&&(_?null:me.state.valid),we=Ut.useMemo(()=>({disabled:_,touched:D,dirty:I,valid:he,filled:O,focused:$}),[_,D,I,he,O,$]),ce=tP({setValidityData:oe,validate:w,validityData:me,validationDebounceTime:p,invalid:K,markedDirtyRef:X,state:we,shouldValidateOnChange:F,validationMode:f,registeredFieldIdRef:B}),[be,ee]=RI({change:ce.change,commit:ce.commit,invalid:K,markedDirtyRef:X,name:u,setRegisteredFieldName:H,registeredFieldIdRef:B,setValidityData:oe,validityData:me});Ut.useImperativeHandle(g,()=>({validate:be}),[be]);let ge=Ut.useMemo(()=>({invalid:K,name:Y,validityData:me,setValidityData:oe,disabled:_,setTouched:Q,setDirty:W,setFilled:M,setFocused:A,focusOwnerRef:L,validationMode:f,shouldValidateOnChange:F,state:we,registerFieldControl:ee,validation:ce}),[K,Y,me,_,Q,W,M,A,f,F,we,ee,ce]),ae=ie("div",t,{ref:o,state:we,props:y,stateAttributesMapping:Dt});return(0,_m.jsx)(lw.Provider,{value:ge,children:ae})}),kI=Ut.forwardRef(function(t,o){return(0,_m.jsx)(wm,{children:(0,_m.jsx)(PG,{...t,ref:o})})})});var ud,TI,PI=a(()=>{"use strict";"use client";ud=c(P(),1);_o();$o();Me();dn();Aw();sm();TI=ud.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=lt(!1),f=im(),{labelId:u}=_t(),m={...p.state,disabled:p.disabled||f.disabled},h=ud.useRef(null),b=cm({id:u??s,native:l});return ie("label",t,{ref:[o,h],state:m,props:[b,d],stateAttributesMapping:Dt})})});var Bs,ev,IG,II,NI=a(()=>{"use strict";"use client";Bs=c(P(),1);Ce();_o();dn();$o();Gr();Me();Po();_i();It();Ta();ev=c(S(),1),IG={...Dt,...To},II=Bs.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=at(r),{validityData:f,state:u,name:m}=lt(!1),{setMessageIds:h}=_t(),{errors:b}=uo(),v=m&&Object.hasOwn(b,m)?b[m]:null,g=!!(Array.isArray(v)?v.length:v),x=typeof s=="string",y=!1;s===!0?y=!0:u.disabled?y=!1:x?y=!!f.state[s]:y=g||f.state.valid===!1;let{mounted:C,transitionStatus:w,setMounted:_}=Qn(y);j(()=>{if(!(!y||!p))return h(D=>D.concat(p)),()=>{h(D=>D.filter(X=>X!==p))}},[y,p,h]);let R=Bs.useRef(null),[k,E]=Bs.useState(null),[N,O]=Bs.useState(null),M=f.error;!x&&g?M=v:f.errors.length>1&&(M=f.errors);let $=M;Array.isArray(M)&&($=M.length>1?(0,ev.jsx)("ul",{children:M.map(D=>(0,ev.jsx)("li",{children:D},D))}):M[0]);let A=Array.isArray(M)?JSON.stringify(M):M;y&&A!==N&&(O(A),E($)),Eo({open:y,ref:R,onComplete(){y||_(!1)}});let L={...u,transitionStatus:w},I=ie("div",t,{ref:[o,R],state:L,props:[{id:p,children:y?$:k},d],stateAttributesMapping:IG,enabled:C});return C?I:null})});var AI,MI,OI=a(()=>{"use strict";"use client";AI=c(P(),1);Ce();_o();dn();$o();Po();Me();sm();MI=AI.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=at(r),p=lt(!1),f=im(),{setMessageIds:u}=_t(),m={...p.state,disabled:p.disabled||f.disabled};return j(()=>{if(d)return u(b=>b.concat(d)),()=>{u(b=>b.filter(v=>v!==d))}},[d,u]),ie("p",t,{ref:o,state:m,props:[{id:d},l],stateAttributesMapping:Dt})})});var Sm,DI,LI=a(()=>{"use strict";"use client";Sm=c(P(),1);Ce();Ge();ao();_o();Zf();cd();Gr();dn();ld();$o();Me();Qa();ut();ft();DI=Sm.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:f,autoFocus:u=!1,style:m,...h}=t,{state:b,name:v,disabled:g,setTouched:x,setDirty:y,validityData:C,setFilled:w,validationMode:_,validation:R}=lt(),{clearErrors:k,elementRef:E,submitCountRef:N}=uo(),O=g||d,M=v??s,$={...b,disabled:O},{labelId:A}=_t(),L=Di({id:i}),I=l!==void 0,D=l==null?void 0:String(l),X=q(()=>R.inputRef.current?.value);Oi(R.inputRef,L,D,X,!O,s),j(()=>{let W=D??R.inputRef.current?.value;W!==void 0&&w(W!=="")},[D,f,R.inputRef,w]),ur(D,()=>{D!==void 0&&(k(M),y(D!==(C.initialValue??"")),R.change(D))});let B=Sm.useRef(null),V=tc(O,B),H=nt();return ie("input",t,{ref:[o,B],state:$,props:[{id:L,disabled:O,name:M,ref:R.inputRef,"aria-labelledby":A,autoFocus:u,...I?{value:l}:{defaultValue:f},onChange(W){let Q=W.currentTarget.value,F=ue(te.none,W.nativeEvent);p?.(Q,F),!I&&(y(Q!==(C.initialValue??"")),w(Q!==""),!W.nativeEvent.defaultPrevented&&!F.isCanceled&&(k(M),R.change(Q)))},onFocus(){V(!0)},onBlur(W){if(x(!0),V(!1),_==="onBlur"){let Q=W.currentTarget.value;R.commit(Q),I&&queueMicrotask(()=>{let F=R.inputRef.current?.value;F!==void 0&&F!==Q&&F!==(C.initialValue??"")&&R.commit(F)})}},onKeyDown(W){if(W.currentTarget.tagName==="INPUT"&&W.key==="Enter"){x(!0);let Q=W.currentTarget.value,F=W.currentTarget.form;if(F&&F===E.current&&!W.defaultPrevented){let U=W.currentTarget,Z=N.current;H.start(0,()=>{N.current===Z&&R.commit(U.value)})}else R.commit(Q)}}},h,W=>R.getValidationProps(O,W)],stateAttributesMapping:Dt})})});var fd,VI,FI,HI=a(()=>{"use strict";"use client";fd=c(P(),1);_o();am();Ta();VI=c(S(),1),FI=function(t){let{children:o}=t,{validityData:n,invalid:r}=lt(!1),i=fd.useMemo(()=>Fs(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=Qn(s),d=fd.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,VI.jsx)(fd.Fragment,{children:o(d)})}});var Rm,tv,BI,jI=a(()=>{"use strict";"use client";Rm=c(P(),1);_o();$o();Me();sm();Qw();tv=c(S(),1),BI=Rm.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=lt(!1),f=p||s,u={...d,disabled:f},m=Rm.useMemo(()=>({disabled:f}),[f]),h=ie("div",t,{ref:o,state:u,props:l,stateAttributesMapping:Dt});return(0,tv.jsx)(wm,{children:(0,tv.jsx)(Ew.Provider,{value:m,children:h})})})});var St={};yt(St,{Control:()=>DI,Description:()=>MI,Error:()=>II,Item:()=>BI,Label:()=>TI,Root:()=>kI,Validity:()=>FI});var zI=a(()=>{"use strict";EI();PI();NI();OI();LI();HI();jI()});var UI=a(()=>{"use strict"});var WI=a(()=>{"use strict"});var Mxe,Oxe,$I=a(()=>{"use strict";It();Mxe=Pe.startingStyle,Oxe=Pe.endingStyle});var GI=a(()=>{"use strict"});var qI=a(()=>{"use strict"});var un=a(()=>{"use strict";zI();UI();WI();$I();GI();cw();qI()});var YI=a(()=>{"use strict"});var KI=a(()=>{"use strict"});var XI=a(()=>{"use strict";YI();KI()});var ZI=a(()=>{"use strict"});var JI,QI,md,e4=a(()=>{"use strict";"use client";JI=c(P(),1);un();QI=c(S(),1),md=JI.forwardRef(function(t,o){return(0,QI.jsx)(St.Control,{ref:o,...t})})});var t4=a(()=>{"use strict"});var Cm=a(()=>{"use strict";e4();t4()});var ov,o4=a(()=>{"use strict";ov="data-composite-item-active"});function n4(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:m=tn}=e,[h,b]=js.useState(0),v=n!=null,g=js.useRef(null),x=ko(g,d),y=js.useRef([]),C=js.useRef(!1),w=js.useRef(null),_=s??h,R=q((M,$=!1)=>{if(w.current=y.current[M]??null,(l??b)(M),$){let A=y.current[M];qy(g.current,A,i,o)}}),k=q(M=>{if(M.size===0)return;if(C.current){let I=y.current,D=I.indexOf(w.current);if(D===-1){let X=I[_];!X||zr(I,_,u)?R(HG(I,u)):w.current=X}else D!==_&&R(D);return}C.current=!0;let $=Array.from(M.keys()),A=$.find(I=>I?.hasAttribute(ov))??null,L=A?M.get(A)?.index??-1:-1;if(L!==-1)R(L);else if(zr($,_,u)){let I=Pi($,{disabledIndices:u});jr($,I)||R(I)}qy(g.current,A,i,o)});j(()=>{if(u==null||s!=null||!C.current)return;let M=y.current;if(zr(M,_,u)){let $=Pi(M,{disabledIndices:u});jr(M,$)||R($)}},[u,s,_,y,R]);let E=q((M,$,A)=>r?r(M,$,A,y):A),N=q(M=>{let $=M.key===Vf||M.key===Ff;if(!Za.has(M.key)||!p&&$||BG(M,m)||!g.current)return;let L=i==="rtl",I=L?Df:Lf,D=L?Lf:Df,X=o==="vertical"?Of:I,B=o==="vertical"?Mf:D,V=Ye(M.nativeEvent);if(V!=null&&Gy(V)&&!hm(V)){let U=V.selectionStart,Z=V.selectionEnd,K=V.value;if(U==null||M.shiftKey||U!==Z||M.key!==B&&U<K.length||M.key!==X&&U>0)return}let H=_,Y=ks(y,u),W=Va(y,u);n!=null&&(H=n({disabledIndices:u,elementsRef:y,event:M,highlightedIndex:_,loopFocus:t,maxIndex:W,minIndex:Y,onLoop:E,orientation:o,rtl:L}));let Q=o!=="vertical"&&M.key===I||o!=="horizontal"&&M.key===Of,F=o!=="vertical"&&M.key===D||o!=="horizontal"&&M.key===Mf;p&&(M.key===Vf?H=Y:M.key===Ff&&(H=W)),H===_&&(Q||F)&&(t&&H===W&&Q?(H=Y,r&&(H=r(M,_,H,y))):t&&H===Y&&F?(H=W,r&&(H=r(M,_,H,y))):H=Pi(y.current,{startingIndex:H,decrement:F,disabledIndices:u})),H!==_&&!jr(y.current,H)&&(f&&M.stopPropagation(),(v||$||Q||F)&&M.preventDefault(),R(H,!0),queueMicrotask(()=>{y.current[H]?.focus()}))});return{props:{ref:x,onFocus(M){let $=g.current,A=Ye(M.nativeEvent);!$||A==null||!Gy(A)||A.setSelectionRange(0,A.value.length)},onKeyDown:N},highlightedIndex:_,onHighlightedIndexChange:R,elementsRef:y,onMapChange:k,relayKeyboardEvent:N}}function HG(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||zr(e,n,t))){if(r.hasAttribute(ov))return n;o===-1&&(o=n)}}return Math.max(o,0)}function BG(e,t){for(let o of a2)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var js,r4=a(()=>{"use strict";"use client";js=c(P(),1);Fw();Ge();gs();Ce();bt();td();o4();Wr()});function s4(e){let{render:t,className:o,style:n,refs:r=tn,props:i=tn,state:s=Ve,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:f,grid:u,loopFocus:m,onLoop:h,enableHomeAndEndKeys:b,onMapChange:v,stopEventPropagation:g=!0,rootRef:x,disabledIndices:y,modifierKeys:C,highlightItemOnHover:w=!1,tag:_="div",...R}=e,k=fr(),{props:E,highlightedIndex:N,onHighlightedIndexChange:O,elementsRef:M,onMapChange:$,relayKeyboardEvent:A}=n4({grid:u,loopFocus:m,onLoop:h,orientation:f,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:x,stopEventPropagation:g,enableHomeAndEndKeys:b,direction:k,disabledIndices:y,modifierKeys:C}),L=ie(_,e,{state:s,ref:r,props:[E,...i,R],stateAttributesMapping:l}),I=i4.useMemo(()=>({highlightedIndex:N,onHighlightedIndexChange:O,highlightItemOnHover:w,relayKeyboardEvent:A}),[N,O,w,A]);return(0,nv.jsx)(xx.Provider,{value:I,children:(0,nv.jsx)(uu,{elementsRef:M,onMapChange:D=>{v?.(D),$(D)},children:L})})}var i4,nv,a4=a(()=>{"use strict";"use client";i4=c(P(),1);bt();gx();r4();yx();Me();ec();nv=c(S(),1)});var c4=a(()=>{"use strict"});var l4=a(()=>{"use strict";c4()});var d4=a(()=>{"use strict"});var p4=a(()=>{"use strict";d4()});var u4=a(()=>{"use strict"});var f4=a(()=>{"use strict"});var cye,lye,dye,pye,m4=a(()=>{"use strict";fe();cye=T.open,lye=T.closed,dye=T.startingStyle,pye=T.endingStyle});var g4=a(()=>{"use strict"});var fye,mye,h4=a(()=>{"use strict";fe();fye=Ne.popupOpen,mye=Ne.pressed});var hye,bye,xye,yye,wye,b4=a(()=>{"use strict";fe();hye=T.open,bye=T.closed,xye=T.anchorHidden,yye=T.side,wye=T.align});var _ye,Sye,Rye,Cye,x4=a(()=>{"use strict";fe();_ye=T.open,Sye=T.closed,Rye=T.startingStyle,Cye=T.endingStyle});var Eye,Tye,Pye,Iye,Nye,Aye,Mye,y4=a(()=>{"use strict";fe();Eye=T.open,Tye=T.closed,Pye=T.startingStyle,Iye=T.endingStyle,Nye=T.anchorHidden,Aye=T.side,Mye=T.align});var Dye,Lye,Vye,Fye,w4=a(()=>{"use strict";fe();Dye=T.open,Lye=T.closed,Vye=T.side,Fye=T.align});var v4=a(()=>{"use strict"});var Bye,_4=a(()=>{"use strict";fe();Bye=Ne.popupOpen});var S4=a(()=>{"use strict";g4();m4();h4();u4();b4();x4();f4();y4();w4();v4();_4()});var R4=a(()=>{"use strict"});var C4=a(()=>{"use strict"});var k4=a(()=>{"use strict"});var E4=a(()=>{"use strict"});var T4=a(()=>{"use strict"});var P4=a(()=>{"use strict"});var I4=a(()=>{"use strict"});var N4=a(()=>{"use strict"});var A4=a(()=>{"use strict";R4();C4();k4();E4();T4();P4();I4();N4()});var M4=a(()=>{"use strict"});var O4=a(()=>{"use strict"});var D4=a(()=>{"use strict"});var L4=a(()=>{"use strict";M4();O4();D4();Li()});var V4=a(()=>{"use strict"});var $ye,Gye,F4=a(()=>{"use strict";fe();$ye=Ne.popupOpen,Gye=Ne.pressed});var H4=a(()=>{"use strict"});var Yye,Kye,Xye,Zye,Jye,B4=a(()=>{"use strict";fe();Yye=T.open,Kye=T.closed,Xye=T.anchorHidden,Zye=T.side,Jye=T.align});var j4=a(()=>{"use strict"});var ewe,twe,owe,nwe,rwe,iwe,z4=a(()=>{"use strict";fe();ewe=T.open,twe=T.closed,owe=T.startingStyle,nwe=T.endingStyle,rwe=T.side,iwe=T.align});var awe,cwe,lwe,dwe,U4=a(()=>{"use strict";fe();awe=T.open,cwe=T.closed,lwe=T.side,dwe=T.align});var uwe,fwe,mwe,gwe,W4=a(()=>{"use strict";fe();uwe=T.open,fwe=T.closed,mwe=T.startingStyle,gwe=T.endingStyle});var $4=a(()=>{"use strict"});var G4=a(()=>{"use strict"});var q4=a(()=>{"use strict";V4();F4();H4();B4();j4();z4();U4();W4();$4();G4()});var km,Y4,K4,X4,Z4=a(()=>{"use strict";"use client";km=c(P(),1),Y4=c(Zn(),1);qu();K4=c(S(),1),X4=km.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:f}=Gu({container:r,ref:o,componentProps:t,elementProps:d});return!f&&!p?null:(0,K4.jsxs)(km.Fragment,{children:[f,p&&Y4.createPortal(n,p)]})})});var J4=a(()=>{"use strict"});var wwe,Q4=a(()=>{"use strict";fe();wwe=Ne.popupOpen});var eN=a(()=>{"use strict"});var _we,Swe,Rwe,Cwe,kwe,tN=a(()=>{"use strict";fe();_we=T.open,Swe=T.closed,Rwe=T.anchorHidden,Cwe=T.side,kwe=T.align});var Twe,Pwe,Iwe,Nwe,Awe,Mwe,oN=a(()=>{"use strict";fe();Twe=T.open,Pwe=T.closed,Iwe=T.startingStyle,Nwe=T.endingStyle,Awe=T.side,Mwe=T.align});var Dwe,Lwe,Vwe,Fwe,nN=a(()=>{"use strict";fe();Dwe=T.open,Lwe=T.closed,Vwe=T.side,Fwe=T.align});var Bwe,jwe,zwe,Uwe,rN=a(()=>{"use strict";fe();Bwe=T.open,jwe=T.closed,zwe=T.startingStyle,Uwe=T.endingStyle});var iN=a(()=>{"use strict"});var sN=a(()=>{"use strict"});var aN=a(()=>{"use strict";J4();Q4();eN();tN();oN();nN();rN();iN();sN()});var cN=a(()=>{"use strict"});var lN=a(()=>{"use strict"});var dN=a(()=>{"use strict"});var pN=a(()=>{"use strict"});var uN=a(()=>{"use strict"});var fN=a(()=>{"use strict"});var mN=a(()=>{"use strict";lN();cN();dN();pN();uN();fN()});var gN=a(()=>{"use strict"});var rv,hN,bN=a(()=>{"use strict";"use client";rv=c(P(),1),hN=rv.createContext(void 0)});var xN=a(()=>{"use strict"});var Ywe,Kwe,yN=a(()=>{"use strict";It();Ywe=Pe.startingStyle,Kwe=Pe.endingStyle});var wN=a(()=>{"use strict";xN();gN();yN()});var Dn,iv,Hq,sv,vN=a(()=>{"use strict";"use client";Dn=c(P(),1);du();Ce();gs();Ge();Po();Wr();td();a4();_o();cd();$o();Nw();Jw();Gr();dn();Qa();bN();iv=c(S(),1),Hq=[$y],sv=Dn.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:f,form:u,name:m,inputRef:h,id:b,style:v,...g}=t,{setTouched:x,setFocused:y,validationMode:C,name:w,disabled:_,state:R,validation:k,setDirty:E,setFilled:N,validityData:O}=lt(),{labelId:M}=_t(),{clearErrors:$,elementRef:A}=uo(),L=ym(!0),I=_||i,D=w??m,X=at(b),[B,V]=xs({controlled:p,default:f,name:"RadioGroup",state:"value"}),[H,Y]=Dn.useState(!1),W=q((ae,Re)=>{d?.(ae,Re),!Re.isCanceled&&V(ae)}),Q=k.getInputControl,F=Dn.useMemo(()=>({get current(){return Q()}}),[Q]),U=Dn.useRef(null),Z=Dn.useRef(null),K=ko(U,h),me=Dn.useRef(K),oe=q(ae=>{U.current===ae&&me.current===K||(me.current=K,K?.(ae))});j(()=>{oe(U.current)},[K,oe]);let he=q(ae=>{if(ae){if(!ae.disabled){Z.current||(Z.current=ae);let Re=U.current;(ae.checked||Re==null||Re.disabled)&&oe(ae)}return()=>{Z.current===ae&&(Z.current=null),U.current===ae&&oe(null)}}}),we=q(()=>{let ae=A.current;if(!ae)return B??null;for(let Re of k.registeredInputs.keys())if(Re.checked&&Iw(Re,ae))return B??null;return null});Oi(F,X,B??null,we,!I,m),ur(B,()=>{$(D),E(B!==O.initialValue),N(B!=null),k.change(B);let ae=Z.current;B==null&&ae&&!ae.disabled&&oe(ae)});let ce=M??L?.legendId,be={...R,disabled:I??!1,required:l??!1,readOnly:s??!1},ee=Dn.useMemo(()=>({checkedValue:B,disabled:I,form:u,validation:k,name:D,readOnly:s,registerInputRef:he,required:l,setCheckedValue:W,setTouched:Y,touched:H}),[B,I,u,k,D,s,he,l,W,Y,H]),ge={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":I||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(Y(!1),x(!0),y(!1),C==="onBlur"&&k.commit(B))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&Y(!0)}};return(0,iv.jsx)(hN.Provider,{value:ee,children:(0,iv.jsx)(s4,{render:n,className:r,style:v,state:be,props:[ge,g,ae=>k.getValidationProps(I??!1,ae)],refs:[o],stateAttributesMapping:Dt,enableHomeAndEndKeys:!1,modifierKeys:Hq})})})});var _N=a(()=>{"use strict"});var av=a(()=>{"use strict";vN();_N()});var SN,Em,gd,cv=a(()=>{"use strict";SN=c(S(),1),Em="base-ui-disable-scrollbar",gd={className:Em,getElement(e){return(0,SN.jsx)("style",{nonce:e,href:Em,precedence:"base-ui:low",children:`.${Em}{scrollbar-width:none}.${Em}::-webkit-scrollbar{display:none}`})}}});var RN=a(()=>{"use strict"});var CN=a(()=>{"use strict"});var kN=a(()=>{"use strict"});function sc(e,t){return Math.max(0,e-t)}function ac(e,t){if(t<=0)return 0;let o=Hs(e,0,t),n=o,r=t-o,i=n<=qo,s=r<=qo;return i&&s?n<=r?0:t:i?0:s?t:o}var qo,Tm=a(()=>{"use strict";Zw();qo=1});var EN=a(()=>{"use strict"});var TN=a(()=>{"use strict"});var PN=a(()=>{"use strict"});var IN=a(()=>{"use strict"});var NN=a(()=>{"use strict"});var AN=a(()=>{"use strict"});var MN=a(()=>{"use strict";PN();CN();RN();EN();IN();TN();kN();NN();AN()});function dt(){let e=cc.useContext(lv);if(e===void 0)throw new Error(je(60));return e}function Pm(){let e=cc.useContext(dv);if(e===void 0)throw new Error(je(61));return e}var cc,lv,dv,So=a(()=>{"use strict";"use client";Ft();cc=c(P(),1),lv=cc.createContext(void 0),dv=cc.createContext(void 0)});var ON,DN=a(()=>{"use strict";ad();Gf();ON={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Mi(t,n)!==""},hasNullItemLabel:(e,t)=>t?Z2(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>$r(t,r,o)):$r(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function LN(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:f,disabled:u=!1,readOnly:m=!1,required:h=!1,modal:b=!0,actionsRef:v,inputRef:g,onOpenChangeComplete:x,items:y,multiple:C=!1,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:R=rw,highlightItemOnHover:k=!0,children:E}=e,{clearErrors:N}=uo(),{setDirty:O,setTouched:M,setFocused:$,validityData:A,setFilled:L,name:I,disabled:D,validation:X,validationMode:B}=lt(),V=Di({id:t}),H=D||u,Y=I??d,[W,Q]=xs({controlled:o,default:C?n??tn:n,name:"Select",state:"value"}),[F,U]=xs({controlled:i,default:s,name:"Select",state:"open"}),Z=gt.useRef([]),K=gt.useRef([]),me=gt.useRef(null),oe=gt.useRef(null),he=gt.useRef(0),we=gt.useRef(null),ce=gt.useRef([]),be=gt.useRef(!1),ee=gt.useRef(null),ge=gt.useRef(null),ae=gt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Re=gt.useRef(!1),Xe=gt.useRef(W),{openMethod:le,triggerProps:Ae}=C2(F),ne=qe(()=>new cn({id:V,labelId:void 0,modal:b,multiple:C,disabled:H,readOnly:m,required:h,highlightItemOnHover:k,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:R,value:W,open:F,mounted:F,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Ve,triggerProps:Ve,itemRoot:{props:Ve,multiple:C,disabled:H,readOnly:m,isItemEqualToValue:R},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Le,setOpen:Le,handleScrollArrowVisibility:Le,onOpenChangeComplete:Le,listRef:Z,popupRef:me,scrollHandlerRef:oe,scrollArrowsMountedCountRef:he,valueRef:we,valuesRef:ce,labelsRef:K,typingRef:be,selectionRef:ae,firstItemTextRef:ee,selectedItemTextRef:ge,alignItemWithTriggerActiveRef:Re,initialValueRef:Xe},ON)).current,[Ie,it]=gt.useState(!1),{mounted:pt,transitionStatus:z,forceUnmount:J}=Ku({open:F,ref:me,preventUnmountOnClose:Ie,setPreventUnmountOnClose:it,onUnmount(){ne.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),Te=ne.useState("activeIndex"),re=ne.useState("selectedIndex"),pe=ne.useState("triggerElement"),Pt=ne.useState("positionerElement"),ht=dm(le),tt=le??ht,Vt=gt.useMemo(()=>C?"":Mi(W,_),[C,W,_]),Fo=gt.useMemo(()=>C&&Array.isArray(W)?W.map(He=>Mi(He,_)):Mi(W,_),[C,W,_]),xi=Je(pe),Dr=q(()=>Fo);Oi(xi,V,W,Dr,!H,d);let Ho=C?Array.isArray(W)&&W.length>0:W!=null&&Vt!=="";j(()=>{L(Ho)},[Ho,L]),j(function(){let xt=iw(ce.current,W,R,C);xt===null&&(ge.current=null),!F&&ne.set("selectedIndex",xt)},[C,F,W,R,ne]),ur(W,()=>{N(Y),O(W2(W,A.initialValue,R)),X.change(W)});let kn=q((He,xt)=>{let io=xt,Tn=ay(io);l?.(He,io),!xt.isCanceled&&(He||it(Tn()),U(He),!He&&(xt.reason===te.focusOut||xt.reason===te.outsidePress)&&(M(!0),$(!1),B==="onBlur"&&X.commit(W)))});gt.useImperativeHandle(v,()=>({unmount:J,close:()=>{ne.state.open&&kn(!1,ue(te.imperativeAction))}}),[J,kn,ne]);let Qo=q((He,xt)=>{r?.(He,xt),!xt.isCanceled&&Q(He)}),En=q(He=>{let xt=sc(He.scrollHeight,He.clientHeight),io=ac(He.scrollTop,xt),Tn=io>0,Pn=io<xt;ne.set("scrollUpArrowVisible",Tn),ne.set("scrollDownArrowVisible",Pn)}),Mt=yy({open:F,onOpenChange:kn,elements:{reference:pe,floating:Pt}}),en=ql(Mt,{enabled:!H,event:"mousedown"}),Yn=As(Mt),Kn=Ey(Mt,{enabled:!H,listRef:Z,activeIndex:Te,selectedIndex:re,disabledIndices:tn,onNavigate(He){He===null&&!F||ne.set("activeIndex",He)},focusItemOnHover:k}),ms=Ty(Mt,{enabled:!H&&(F||!m&&!C),listRef:K,activeIndex:Te,selectedIndex:re,disabledIndices:He=>hm(Z.current[He]),onMatch(He){F?ne.set("activeIndex",He):Qo(ce.current[He],ue(te.none))},onTyping(He){be.current=He}}),We=gt.useMemo(()=>ot(ms.reference,Kn.reference,Yn.reference,en.reference,Ae),[en.reference,ms.reference,Kn.reference,Yn.reference,Ae]),ro=gt.useMemo(()=>ot(za,ms.floating,Kn.floating,Yn.floating),[ms.floating,Kn.floating,Yn.floating]),bo=Kn.item??Ve,Zt=gt.useMemo(()=>({props:bo,multiple:C,disabled:H,readOnly:m,isItemEqualToValue:R}),[bo,C,H,m,R]);ne.useContextCallback("setValue",Qo),ne.useContextCallback("setOpen",kn),ne.useContextCallback("handleScrollArrowVisibility",En),ne.useContextCallback("onOpenChangeComplete",x),B2(()=>{ne.update({popupProps:ro,triggerProps:We,itemRoot:Zt})}),ne.useSyncedValues({id:V,modal:b,multiple:C,disabled:H,readOnly:m,required:h,highlightItemOnHover:k,value:W,open:F,mounted:pt,transitionStatus:z,popupProps:ro,triggerProps:We,itemRoot:Zt,items:y,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:R,openMethod:tt});let Xn=ko(g,X.inputRef),Co=C?void 0:Y,_a=gt.useMemo(()=>!C||!Array.isArray(W)||!Y?null:W.map(He=>{let xt=Mi(He,_);return(0,lc.jsx)("input",{type:"hidden",form:p,name:Y,value:xt,disabled:H},xt)}),[C,W,p,Y,_,H]);return(0,lc.jsxs)(lv.Provider,{value:ne,children:[(0,lc.jsx)(dv.Provider,{value:Mt,children:E}),(0,lc.jsx)("input",{...X.getValidationProps(H,{onFocus(){ne.state.triggerElement?.focus({focusVisible:!0})},onChange(He){if(He.nativeEvent.defaultPrevented||H||m)return;let xt=He.currentTarget.value,io=ue(te.none,He.nativeEvent);function Tn(){if(C)return;let Pn=xt.toLowerCase(),yi=ce.current.findIndex(bl=>Mi(bl,_).toLowerCase()===Pn||sw(bl,w).toLowerCase()===Pn);yi===-1&&(yi=ce.current.findIndex((bl,qb)=>{let KR=K.current[qb];return KR!=null&&KR.toLowerCase()===Pn}));let Sa=ce.current[yi];Sa!=null&&Qo(Sa,io)}ne.set("forceMount",!0),queueMicrotask(Tn)}}),id:V&&Co==null?`${V}-hidden-input`:void 0,form:p,name:Co,autoComplete:f,value:Vt,disabled:H,required:h&&!(C&&Ho),readOnly:m,ref:Xn,style:Y?Au:Da,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),_a]})}var gt,lc,VN=a(()=>{"use strict";"use client";gt=c(P(),1);Mu();gs();so();j2();Ow();Fw();du();Ce();Ge();Ci();$a();bt();Wo();So();_o();cd();ld();ry();DN();ut();ft();cy();Gr();Gf();ad();Qa();Qy();Tm();ln();wi();Pa();lc=c(S(),1)});var FN,HN,BN=a(()=>{"use strict";"use client";FN=c(P(),1);Me();_o();$o();Aw();mw();So();HN=FN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=lt(),p=dt(),f=p.useState("triggerElement"),u=p.useState("id"),m=sT(u),h=cm({id:m,fallbackControlId:f?.id??u,setLabelId(b){let v=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",v)}});return ie("div",t,{ref:o,state:d.state,props:[h,s],stateAttributesMapping:Dt})})});var u0e,f0e,jN,pv=a(()=>{"use strict";fe();u0e=Ne.popupOpen,f0e=Ne.pressed,jN="data-popup-side"});var dc,Xq,Zq,UN,WN=a(()=>{"use strict";"use client";dc=c(P(),1);jt();ao();Ci();So();_o();Zf();dn();fe();$o();Me();iT();Wr();wi();Tl();ut();ft();ld();mw();pv();Xq=400,Zq={...Ak,...Dt,popupSide:e=>e?{[jN]:e}:null,value:()=>null},UN=dc.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:f,validationMode:u,validation:m,state:h,disabled:b}=lt(),{labelId:v}=_t(),g=dt(),x=g.useState("readOnly"),y=g.useState("required"),C=g.useState("disabled"),w=b||C||s,_=g.useState("open"),R=g.useState("mounted"),k=g.useState("value"),E=g.useState("triggerProps"),N=g.useState("positionerElement"),O=g.useState("listElement"),M=g.useState("popupSide"),$=g.useState("id"),A=g.useState("labelId"),L=g.useState("hasSelectedValue"),I=R&&N?M:null,D=i??$,X=aT(v,A);Di({id:i});let B=Je(N),V=dc.useRef(null),H=tc(w,V),{getButtonProps:Y,buttonRef:W}=jo({disabled:w,native:l}),Q=g.useStateSetter("triggerElement"),F=nt(),U=nt(),Z=nt();dc.useEffect(()=>{if(_)return Z.start(Xq,()=>{g.context.selectionRef.current.allowUnselectedMouseUp=!0,g.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{Z.clear()};g.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},U.clear()},[_,g,U,Z]);let K=ot(E,{id:D,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?O?.id??Rs(N)?.id:void 0,"aria-labelledby":X,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:w?-1:0,onFocus(he){H(!0),_&&g.context.alignItemWithTriggerActiveRef.current&&g.context.setOpen(!1,ue(te.none,he.nativeEvent)),F.start(0,()=>{g.set("forceMount",!0)})},onBlur(he){de(N,he.relatedTarget)||(f(!0),H(!1),u==="onBlur"&&m.commit(k))},onMouseDown(he){if(_)return;let we=ve(he.currentTarget);function ce(be){if(!V.current)return;let ee=be.target;de(V.current,ee)||de(B.current,ee)||rT(be,V.current)||g.context.setOpen(!1,ue(te.cancelOpen,be))}U.start(0,()=>{we.addEventListener("mouseup",ce,{once:!0})})}},p,Y),me=m.getValidationProps(w,K);me.role="combobox";let oe={...h,open:_,disabled:w,value:k,readOnly:x,popupSide:I,placeholder:!L};return ie("button",t,{ref:[o,V,W,Q],state:oe,stateAttributesMapping:Zq,props:me})})});var $N,Jq,GN,qN=a(()=>{"use strict";"use client";$N=c(P(),1);Me();So();Gf();Jq={value:()=>null},GN=$N.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=dt(),f=p.useState("value"),u=p.useState("items"),m=p.useState("itemToStringLabel"),h=p.useState("hasSelectedValue"),b=!h&&s!=null&&i==null,v=p.useState("hasNullItemLabel",b),g={value:f,placeholder:!h},x=null;return typeof i=="function"?x=i(f):i!=null?x=i:b&&!v?x=s:Array.isArray(f)?x=J2(f,u,m):x=aw(f,u,m),ie("span",t,{state:g,ref:[o,p.context.valueRef],props:[{children:x},d],stateAttributesMapping:Jq})})});var YN,KN,XN=a(()=>{"use strict";"use client";YN=c(P(),1);Me();So();fe();KN=YN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:dt().useState("open")};return ie("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:Ma})})});var ZN,JN,QN,eA=a(()=>{"use strict";"use client";ZN=c(P(),1);Wo();So();JN=c(S(),1),QN=ZN.forwardRef(function(t,o){let n=dt(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,JN.jsx)(Ul,{ref:o,...t}):null})});var tA,Qq,oA,nA=a(()=>{"use strict";"use client";tA=c(P(),1);So();fe();It();Me();Qq={...An,...To},oA=tA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("open"),p=l.useState("mounted"),f=l.useState("transitionStatus");return ie("div",t,{state:{open:d,transitionStatus:f},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:Qq})})});function Hi(){let e=Im.useContext(uv);if(!e)throw new Error(je(59));return e}var Im,uv,pc=a(()=>{"use strict";"use client";Ft();Im=c(P(),1),uv=Im.createContext(void 0)});function uc(e,t){e&&Object.assign(e.style,t)}var Nm,Am=a(()=>{"use strict";Nm={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var fn,hd,eY,rA,iA=a(()=>{"use strict";"use client";fn=c(P(),1);zf();Ce();Ge();So();gx();bw();pc();Zy();Ps();Am();ut();ft();ad();xw();ET();hd=c(S(),1),eY={position:"fixed"},rA=fn.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:m,arrowPadding:h,sticky:b,disableAnchorTracking:v,alignItemWithTrigger:g=!0,collisionAvoidance:x=cE,style:y,...C}=t,w=dt(),_=Pm(),R=w.useState("open"),k=w.useState("mounted"),E=w.useState("modal"),N=w.useState("value"),O=w.useState("openMethod"),M=w.useState("positionerElement"),$=w.useState("triggerElement"),A=w.useState("isItemEqualToValue"),L=w.useState("transitionStatus"),I=fn.useRef(null),D=fn.useRef(null),[X,B]=fn.useState(g),V=k&&X&&O!=="touch";!k&&X!==g&&B(g),fn.useImperativeHandle(w.context.alignItemWithTriggerActiveRef,()=>V),kT((V||E)&&R,O==="touch",M,$);let H=tm({anchor:n,floatingRootContext:_,positionMethod:s,mounted:k,side:l,sideOffset:p,align:d,alignOffset:f,arrowPadding:h,collisionBoundary:u,collisionPadding:m,sticky:b,disableAnchorTracking:v??V,collisionAvoidance:x,keepMounted:!0}),Y=V?"none":H.side,W=V?eY:H.positionerStyles,Q={open:R,side:Y,align:H.align,anchorHidden:H.anchorHidden};j(()=>{w.set("popupSide",H.side)},[w,H.side]);let F=w.useStateSetter("positionerElement"),U=nm(t,Q,{styles:W,transitionStatus:L,props:C,refs:[o,F],hidden:!k,inert:!R}),Z=fn.useRef(0),K=q(oe=>{if(w.context.valuesRef.current.length===0)return;let he=Z.current;Z.current=oe.size;let we=ue(te.none);if(he!==0&&!w.state.multiple&&N!==null&&sd(w.context.valuesRef.current,N,A)===-1){let be=w.context.initialValueRef.current,ge=be!=null&&sd(w.context.valuesRef.current,be,A)!==-1?be:null;w.context.setValue(ge,we),ge===null&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null)}if(he!==0&&w.state.multiple&&Array.isArray(N)){let ce=N.filter(be=>sd(w.context.valuesRef.current,be,A)!==-1);ce.length!==N.length&&(w.context.setValue(ce,we),ce.length===0&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null))}if(R&&V){w.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};uc(M,ce),uc(w.context.popupRef.current,ce)}}),me=fn.useMemo(()=>({...H,side:Y,alignItemWithTriggerActive:V,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:I,scrollDownArrowRef:D}),[H,Y,V,B]);return(0,hd.jsx)(uu,{elementsRef:w.context.listRef,labelsRef:w.context.labelsRef,onMapChange:K,children:(0,hd.jsxs)(uv.Provider,{value:me,children:[k&&E&&(0,hd.jsx)(Uf,{inert:Ja(!R),cutout:$}),U]})})})});var fv,mv=a(()=>{"use strict";fv="--transform-origin"});function aA(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Mm(e){return sc(e.scrollHeight,e.clientHeight)}function cA(e){return Jl.getScale(e)}function bd(e,t,o){return e/o[t]}function Om(e,t){return Hr({x:bd(e.x,"x",t),y:bd(e.y,"y",t),width:bd(e.width,"x",t),height:bd(e.height,"y",t)})}function oY(e){let{style:t}=e,o={};for(let[n,r]of lA)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of lA){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var mn,Dm,tY,dA,lA,pA=a(()=>{"use strict";"use client";mn=c(P(),1);Br();rr();nn();Ge();jt();Ce();Jn();Zw();Wo();So();fe();pc();cv();It();_i();Me();Am();ut();ft();yP();td();om();Tm();aI();ec();mv();Dm=c(S(),1),tY={...An,...To},dA=mn.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=dt(),p=d.useState("multiple"),f=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),m=Pm(),{side:h,align:b,alignItemWithTriggerActive:v,isPositioned:g,setControlledAlignItemWithTrigger:x}=Hi(),y=xP(!0)!=null,C=fr(),{nonce:w,disableStyleElements:_}=sI(),R=d.useState("id"),k=d.useState("open"),E=d.useState("openMethod"),N=d.useState("mounted"),O=d.useState("popupProps"),M=d.useState("transitionStatus"),$=d.useState("triggerElement"),A=d.useState("positionerElement"),L=d.useState("listElement"),I=mn.useRef(!1),D=mn.useRef(!1),X=mn.useRef({}),B=xo(),V=q(Q=>{if(!A||!d.context.popupRef.current||!D.current)return;let F=A.style.top==="0px",U=A.style.bottom==="0px";if(I.current||!v||!F&&!U){d.context.handleScrollArrowVisibility(Q);return}let Z=cA(A),K=bd(A.getBoundingClientRect().height,"y",Z),me=ve(A),oe=Fe(A),he=oe.getComputedStyle(A),we=parseFloat(he.marginTop),ce=parseFloat(he.marginBottom),be=aA(oe.getComputedStyle(d.context.popupRef.current)),ee=Math.min(me.documentElement.clientHeight-we-ce,be),ge=Q.scrollTop,ae=Mm(Q),Re=null,Xe=Ie=>{A.style.height=`${Ie}px`},le=F?ae-ge:ge,Ae=Math.min(K+le,ee);if(le<=qo){let Ie=Hs(le,0,ee-K);Ie>0&&Xe(K+Ie),Q.scrollTop=F?ae:0,ee-(K+Ie)<=qo&&(I.current=!0),d.context.handleScrollArrowVisibility(Q);return}if(ee-Ae>qo)Re=F?1/0:0;else if(U&&ge<ae){let Ie=K+le-ee;Re=ge-(le-Ie)}let ne=Math.ceil(Ae);if(ne!==0&&Xe(ne),Re!=null){let Ie=Hs(Re,0,Mm(Q));Math.abs(Q.scrollTop-Ie)>qo&&(Q.scrollTop=Ie)}ne>=ee-qo&&(I.current=!0),d.context.handleScrollArrowVisibility(Q)});mn.useImperativeHandle(d.context.scrollHandlerRef,()=>V,[V]),Eo({open:k,ref:d.context.popupRef,onComplete(){k&&d.context.onOpenChangeComplete(!0)}});let H={open:k,transitionStatus:M,side:h,align:b};j(()=>{!A||!d.context.popupRef.current||Object.keys(X.current).length||(X.current={top:A.style.top||"0",left:A.style.left||"0",right:A.style.right,height:A.style.height,bottom:A.style.bottom,minHeight:A.style.minHeight,maxHeight:A.style.maxHeight,marginTop:A.style.marginTop,marginBottom:A.style.marginBottom})},[d,A]),j(()=>{k||v||(D.current=!1,I.current=!1,uc(A,X.current))},[k,v,A]),j(()=>{let Q=d.context.popupRef.current;if(!k||!$||!A||!Q||v&&!g||d.state.transitionStatus==="ending")return;if(D.current=!0,Q.style.removeProperty(fv),!v){B.request(()=>d.context.handleScrollArrowVisibility(L||Q));return}let F=oY(Q);try{let U=d.context.selectedItemTextRef.current;U?.isConnected||(U=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let Z=d.context.valueRef.current,K=Fe(A),me=K.getComputedStyle(A),oe=K.getComputedStyle(Q),he=ve($),we=cA($),ce=Om($.getBoundingClientRect(),we),be=Om(A.getBoundingClientRect(),we),ee=ce.height,ge=L||Q,ae=ge.scrollHeight,Re=parseFloat(oe.borderBottomWidth),Xe=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Ae=parseFloat(me.minHeight)||100,ne=aA(oe),Ie=5,it=5,pt=20,z=he.documentElement.clientHeight-Xe-le,J=he.documentElement.clientWidth,Te=z-ce.bottom+ee,re,pe=C==="rtl"?ce.right-be.width:ce.left,Pt=0;if(U&&Z){let Mt=Om(Z.getBoundingClientRect(),we);re=Om(U.getBoundingClientRect(),we),pe=be.left+(C==="rtl"?Mt.right-re.right:Mt.left-re.left);let en=Mt.top-ce.top+Mt.height/2;Pt=re.top-be.top+re.height/2-en}let ht=Te+Pt+le+Re,tt=Math.min(z,ht),Vt=z-Xe-le,Fo=ht-tt,xi=J-it;A.style.left=`${Hs(pe,Ie,xi-be.width)}px`,A.style.height=`${tt}px`,A.style.maxHeight="none",A.style.marginTop=`${Xe}px`,A.style.marginBottom=`${le}px`,Q.style.height="100%";let Dr=Mm(ge),Ho=Fo>=Dr-qo;Ho&&(tt=Math.min(z,be.height)-(Fo-Dr));let kn=ce.top<pt||ce.bottom>z-pt||Math.ceil(tt)+qo<Math.min(ae,Ae),Qo=(K.visualViewport?.scale??1)!==1&&Qe.engine.webkit;if(kn||Qo){uc(A,X.current),x(!1);return}let En=Math.max(Ae,tt);if(Ho){let Mt=Math.max(0,z-ht);A.style.top=be.height>=Vt?"0":`${Mt}px`,A.style.height=`${tt}px`,ge.scrollTop=Mm(ge)}else A.style.bottom="0",ge.scrollTop=Fo;if(re){let Mt=be.top,en=be.height,Yn=re.top+re.height/2,Kn=Hs(en>0?(Yn-Mt)/en*100:50,0,100);Q.style.setProperty(fv,`50% ${Kn}%`)}(En===z||tt>=ne)&&(I.current=!0),d.context.handleScrollArrowVisibility(ge),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{F()}},[d,k,A,$,v,x,B,L,u,C,g]),mn.useEffect(()=>{if(!v||!A||!k)return;let Q=Fe(A);function F(U){d.context.setOpen(!1,ue(te.windowResize,U))}return _e(Q,"resize",F)},[d,v,A,k]);let Y={...L?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":f||void 0,id:`${R}-list`},onKeyDown(Q){y&&Za.has(Q.key)&&Q.stopPropagation()},onScroll(Q){L||V(Q.currentTarget)},...v&&{style:L?{height:"100%"}:Nm},className:!L&&v?gd.className:void 0},W=ie("div",t,{ref:[o,d.context.popupRef],state:H,stateAttributesMapping:tY,props:[O,Y,nc(M),l]});return(0,Dm.jsxs)(mn.Fragment,{children:[!_&&gd.getElement(w),(0,Dm.jsx)($l,{context:m,modal:!1,disabled:!N,openInteractionType:E,returnFocus:s,restoreFocus:!0,children:W})]})});lA=[["transform","none"],["scale","1"],["translate","0 0"]]});var uA,fA,mA=a(()=>{"use strict";"use client";uA=c(P(),1);So();pc();Me();cv();Am();fA=uA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:f}=Hi(),u=l.useState("hasScrollArrows"),m=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(g){l.context.scrollHandlerRef.current?.(g.currentTarget)},...f&&{style:Nm},className:u&&m!=="touch"?gd.className:void 0},v=l.useStateSetter("listElement");return ie("div",t,{ref:[o,v],props:[b,s]})})});function Vm(){let e=Lm.useContext(gv);if(!e)throw new Error(je(57));return e}var Lm,gv,Fm=a(()=>{"use strict";"use client";Ft();Lm=c(P(),1),gv=Lm.createContext(void 0)});var Ln,gA,hA,bA=a(()=>{"use strict";"use client";Ln=c(P(),1);Ce();So();XC();Me();Fm();Tl();ut();ft();ad();rn();gA=c(S(),1),hA=Ln.memo(Ln.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...f}=t,u=Ln.useRef(null),m=KC({guess:!0,label:l,textRef:u}),h=dt(),{props:b,multiple:v,disabled:g,readOnly:x,isItemEqualToValue:y}=h.useState("itemRoot"),C=g||d,w=h.useState("isActive",m.index),_=h.useState("open"),R=h.useState("isSelected",s),k=h.useState("isSelectedByFocus",m.index),E=m.index,N=Ln.useRef(null);j(()=>{let H=h.context.valuesRef.current;return H[E]=s,()=>{delete H[E]}},[E,s,h]),j(()=>{let H=h.state.value,Y=h.state.selectedIndex,W=Y,Q;v&&Array.isArray(H)?(W=$2(E,s,h.context.valuesRef.current,H,y,Y),Q=W===E,E===Y&&!Q&&(h.context.selectedItemTextRef.current=null)):(Q=H!==void 0&&$r(s,H,y),Q&&(W=E)),h.set("selectedIndex",W),Q&&u.current&&(h.context.selectedItemTextRef.current=u.current)},[E,v,y,h,s]);let O=Ln.useRef("mouse"),M=Ln.useRef(!1),{getButtonProps:$,buttonRef:A}=jo({disabled:C,focusableWhenDisabled:!0,native:p,composite:!0}),L={disabled:C,selected:R,highlighted:w};function I(H){if(g||x)return;let Y=h.state.value;if(v){let W=Array.isArray(Y)?Y:[],Q=R?G2(W,s,y):[...W,s];h.context.setValue(Q,ue(te.itemPress,H))}else h.context.setValue(s,ue(te.itemPress,H)),h.context.setOpen(!1,ue(te.itemPress,H))}function D(){h.context.selectionRef.current.dragY=0}let X={role:"option","aria-selected":R,tabIndex:_&&w?0:-1,onKeyDown(H){h.set("activeIndex",E),H.key===" "&&h.context.typingRef.current&&H.preventDefault()},onClick(H){let Y=O.current!=="touch",W=H.nativeEvent.pointerType,Q=Y&&ir(H.nativeEvent)&&(W!==void 0||w),F=Y&&!Q&&!M.current;M.current=!1,!(C||F)&&I(H.nativeEvent)},onPointerEnter(H){O.current=H.pointerType},onPointerMove(H){if(H.pointerType==="mouse"&&H.buttons===1){let Y=h.context.selectionRef.current;Y.dragY+=H.movementY,Y.dragY**2>=64&&(Y.allowUnselectedMouseUp=!0)}},onPointerDown(H){O.current=H.pointerType,M.current=!0,D()},onMouseUp(){if(D(),C||O.current==="touch"||M.current)return;let H=!h.context.selectionRef.current.allowSelectedMouseUp&&R,Y=!h.context.selectionRef.current.allowUnselectedMouseUp&&!R;H||Y||(M.current=!0,N.current?.click(),M.current=!1)}},B=ie("div",t,{ref:[A,o,m.ref,N],state:L,props:[b,X,f,$]}),V=Ln.useMemo(()=>({selected:R,index:E,textRef:u,selectedByFocus:k}),[R,E,u,k]);return(0,gA.jsx)(gv.Provider,{value:V,children:B})}))});var xA,yA,wA,vA=a(()=>{"use strict";"use client";xA=c(P(),1);Fm();pP();yA=c(S(),1),wA=xA.forwardRef(function(t,o){let{selected:n}=Vm();return t.keepMounted||n?(0,yA.jsx)(dP,{...t,selected:n,ref:o}):null})});var fc,_A,SA=a(()=>{"use strict";"use client";fc=c(P(),1);So();Fm();Me();_A=fc.memo(fc.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=Vm(),s=dt(),{render:l,className:d,style:p,...f}=t,u=fc.useCallback(h=>{h&&(n===0&&(s.context.firstItemTextRef.current=h),i&&(s.context.selectedItemTextRef.current=h))},[s,n,i]);return ie("div",t,{ref:[u,o,r],props:f})}))});var RA,CA,kA=a(()=>{"use strict";"use client";RA=c(P(),1);pc();So();fe();Me();CA=RA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),{side:d,align:p,arrowRef:f,arrowStyles:u,arrowUncentered:m,alignItemWithTriggerActive:h}=Hi(),v={open:l.useState("open"),side:d,align:p,uncentered:m},g=ie("div",t,{state:v,ref:[f,o],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:Oa});return h?null:g})});function nY(e,t,o,n,r,i){if(t){let f=0,u=o+r-qo;for(let b=0;b<e.length;b+=1){let v=e[b];if(v&&v.offsetTop>=u){f=b;break}}let m=Math.max(0,f-1),h=e[m];return m<f&&h?ac(h.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+qo;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>l){s=Math.max(0,f-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?ac(p.offsetTop+p.offsetHeight-n+r,i):i}var EA,Hm,hv=a(()=>{"use strict";"use client";EA=c(P(),1);ao();Ce();So();pc();Ta();_i();Me();It();Tm();Hm=EA.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",f=dt(),{side:u,scrollDownArrowRef:m,scrollUpArrowRef:h}=Hi(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",v=f.useState(b),g=f.useState("openMethod"),x=v&&g!=="touch",y=nt(),C=p?h:m,{mounted:w,transitionStatus:_,setMounted:R}=Qn(x);j(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),Eo({open:x,ref:C,onComplete(){x||R(!1)}});let N=ie("div",t,{ref:[o,C],state:{direction:s,visible:x,side:u,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(M){if(M.movementX===0&&M.movementY===0||y.isStarted())return;f.set("activeIndex",null);function $(){let A=f.state.listElement??f.context.popupRef.current;if(!A)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(A);let L=sc(A.scrollHeight,A.clientHeight),I=ac(A.scrollTop,L),D=I===(p?0:L),X=f.context.listRef.current;if(I!==A.scrollTop&&(A.scrollTop=I),D){y.clear();return}if(X.length>0){let B=C.current?.offsetHeight||0;A.scrollTop=nY(X,p,I,A.clientHeight,B,L)}y.start(40,$)}y.start(40,$)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:To});return w||l?N:null})});var TA,PA,IA,NA=a(()=>{"use strict";"use client";TA=c(P(),1);hv();PA=c(S(),1),IA=TA.forwardRef(function(t,o){return(0,PA.jsx)(Hm,{...t,ref:o,direction:"down"})})});var AA,MA,OA,DA=a(()=>{"use strict";"use client";AA=c(P(),1);hv();MA=c(S(),1),OA=AA.forwardRef(function(t,o){return(0,MA.jsx)(Hm,{...t,ref:o,direction:"up"})})});function LA(){let e=Bm.useContext(bv);if(e===void 0)throw new Error(je(56));return e}var Bm,bv,xv=a(()=>{"use strict";"use client";Ft();Bm=c(P(),1),bv=Bm.createContext(void 0)});var mc,VA,FA,HA=a(()=>{"use strict";"use client";mc=c(P(),1);xv();Me();VA=c(S(),1),FA=mc.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=mc.useState(),p=mc.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),f=ie("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,VA.jsx)(bv.Provider,{value:p,children:f})})});var BA,jA,zA=a(()=>{"use strict";"use client";BA=c(P(),1);Ce();Po();xv();Me();jA=BA.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=LA(),p=at(s);return j(()=>(d(p),()=>{d(u=>u===p?void 0:u)}),[p,d]),ie("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var UA,WA=a(()=>{"use strict";"use client";IT();UA=PT});var ze={};yt(ze,{Arrow:()=>CA,Backdrop:()=>oA,Group:()=>FA,GroupLabel:()=>jA,Icon:()=>KN,Item:()=>hA,ItemIndicator:()=>wA,ItemText:()=>_A,Label:()=>HN,List:()=>fA,Popup:()=>dA,Portal:()=>QN,Positioner:()=>rA,Root:()=>LN,ScrollDownArrow:()=>IA,ScrollUpArrow:()=>OA,Separator:()=>UA,Trigger:()=>UN,Value:()=>GN});var $A=a(()=>{"use strict";VN();BN();WN();qN();XN();eA();nA();iA();pA();mA();bA();vA();SA();kA();NA();DA();HA();zA();WA()});var GA=a(()=>{"use strict"});var lSe,qA=a(()=>{"use strict";fe();lSe=Ne.popupOpen});var pSe,uSe,fSe,mSe,YA=a(()=>{"use strict";fe();pSe=T.open,uSe=T.closed,fSe=T.startingStyle,mSe=T.endingStyle});var hSe,bSe,xSe,ySe,wSe,KA=a(()=>{"use strict";fe();hSe=T.open,bSe=T.closed,xSe=T.anchorHidden,ySe=T.side,wSe=T.align});var _Se,SSe,RSe,CSe,kSe,ESe,XA=a(()=>{"use strict";fe();_Se=T.open,SSe=T.closed,RSe=T.startingStyle,CSe=T.endingStyle,kSe=T.side,ESe=T.align});var ZA=a(()=>{"use strict"});var PSe,ISe,JA=a(()=>{"use strict";It();PSe=Pe.startingStyle,ISe=Pe.endingStyle});var ASe,MSe,OSe,DSe,QA=a(()=>{"use strict";fe();ASe=T.open,MSe=T.closed,OSe=T.side,DSe=T.align});var VSe,FSe,HSe,eM=a(()=>{"use strict";fe();VSe=T.startingStyle,FSe=T.endingStyle,HSe=T.side});var jSe,zSe,USe,tM=a(()=>{"use strict";fe();jSe=T.startingStyle,zSe=T.endingStyle,USe=T.side});var mo=a(()=>{"use strict";$A();pv();GA();qA();YA();mv();KA();XA();ZA();JA();QA();eM();tM();Li()});var oM=a(()=>{"use strict";Li()});var nM=a(()=>{"use strict"});var rM=a(()=>{"use strict"});var iM=a(()=>{"use strict"});var sM=a(()=>{"use strict"});var aM=a(()=>{"use strict"});var cM=a(()=>{"use strict"});var lM=a(()=>{"use strict"});var dM=a(()=>{"use strict";rM();iM();sM();aM();cM();nM();lM()});function pM(){let e=jm.useContext(yv);if(e===void 0)throw new Error(je(63));return e}var jm,yv,wv=a(()=>{"use strict";"use client";Ft();jm=c(P(),1),yv=jm.createContext(void 0)});var uM,fM,vv=a(()=>{"use strict";uM="data-checked",fM="data-unchecked"});var zm,_v=a(()=>{"use strict";$o();vv();zm={...Dt,checked(e){return e?{[uM]:""}:{[fM]:""}}}});var zs,xd,gM,hM=a(()=>{"use strict";"use client";zs=c(P(),1);du();gs();Ce();Mu();bt();Me();Po();Tl();wv();_v();wx();_o();Zf();cd();Gr();dn();KT();ld();ut();ft();Qa();xd=c(S(),1),gM=zs.forwardRef(function(t,o){let{checked:n,className:r,defaultChecked:i,"aria-labelledby":s,form:l,id:d,inputRef:p,name:f,nativeButton:u=!1,onCheckedChange:m,readOnly:h=!1,required:b=!1,disabled:v=!1,render:g,uncheckedValue:x,value:y,style:C,...w}=t,{clearErrors:_}=uo(),{state:R,setTouched:k,setDirty:E,validityData:N,setFilled:O,validationMode:M,disabled:$,name:A,validation:L}=lt(),{labelId:I}=_t(),D=$||v,X=A??f,B=zs.useRef(null),V=ko(B,p,L.inputRef),H=zs.useRef(null),Y=tc(D,H),W=at(),Q=Di({id:d}),F=u?void 0:Q,[U,Z]=xs({controlled:n,default:!!i,name:"Switch",state:"checked"});Oi(H,W,U,void 0,!D,f),j(()=>{O(U)},[U,O]),ur(U,()=>{_(X),E(U!==N.initialValue),L.change(U)});let{getButtonProps:K,buttonRef:me}=jo({disabled:D,native:u}),oe=YT(s,I,B,!u,F,w["aria-label"]),he={id:u?Q:W,role:"switch","aria-checked":U,"aria-readonly":h||void 0,"aria-required":b||void 0,"aria-labelledby":oe,onFocus(){Y(!0)},onBlur(){let ee=B.current;!ee||D||(k(!0),Y(!1),M==="onBlur"&&L.commit(ee.checked))},onClick(ee){if(h||D)return;ee.preventDefault();let ge=B.current;ge&&Ia(ge,ee)}},we={...L.getValidationProps(D),checked:U,disabled:D,form:l,id:F,name:X,required:b,style:X?Au:Da,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:V,onChange(ee){if(ee.nativeEvent.defaultPrevented)return;if(h){ee.preventDefault();return}let ge=ee.currentTarget.checked,ae=ue(te.none,ee.nativeEvent);m?.(ge,ae),!ae.isCanceled&&Z(ge)},onClick(ee){ee.stopPropagation()},onFocus(){H.current?.focus()},...y!==void 0?{value:y}:Ve},ce=zs.useMemo(()=>({...R,checked:U,disabled:D,readOnly:h,required:b}),[R,U,D,h,b]),be=ie("span",t,{state:ce,ref:[o,H,me],props:[he,w,K,ee=>L.getValidationProps(D,ee)],stateAttributesMapping:zm});return(0,xd.jsxs)(yv.Provider,{value:ce,children:[be,!U&&X&&x!==void 0&&(0,xd.jsx)("input",{type:"hidden",form:l,name:X,value:x,disabled:D}),(0,xd.jsx)("input",{...we,suppressHydrationWarning:!0})]})})});var bM,xM,yM=a(()=>{"use strict";"use client";bM=c(P(),1);wv();Me();_v();xM=bM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=pM();return ie("span",t,{state:l,ref:o,stateAttributesMapping:zm,props:s})})});var yd={};yt(yd,{Root:()=>gM,Thumb:()=>xM});var wM=a(()=>{"use strict";hM();yM()});var vM=a(()=>{"use strict"});var Sv=a(()=>{"use strict";wM();vv();vM()});var _M=a(()=>{"use strict"});var SM=a(()=>{"use strict"});var ERe,TRe,RM=a(()=>{"use strict";It();ERe=Pe.startingStyle,TRe=Pe.endingStyle});var CM=a(()=>{"use strict"});var kM=a(()=>{"use strict"});var EM=a(()=>{"use strict"});var TM=a(()=>{"use strict"});var PM=a(()=>{"use strict";CM();_M();kM();SM();EM();RM();TM()});var IM=a(()=>{"use strict"});var NM=a(()=>{"use strict"});var NRe,ARe,AM=a(()=>{"use strict";It();NRe=Pe.startingStyle,ARe=Pe.endingStyle});var MM=a(()=>{"use strict"});var OM=a(()=>{"use strict"});var DM=a(()=>{"use strict"});var LM=a(()=>{"use strict"});var VM=a(()=>{"use strict"});var FM=a(()=>{"use strict"});var HM=a(()=>{"use strict"});var BM=a(()=>{"use strict"});var ORe,DRe,LRe,jM=a(()=>{"use strict";fe();ORe=T.anchorHidden,DRe=T.side,LRe=T.align});var FRe,HRe,zM=a(()=>{"use strict";fe();FRe=T.side,HRe=T.align});var UM=a(()=>{"use strict";MM();IM();OM();NM();AM();DM();LM();VM();FM();HM();BM();jM();zM()});var WM=a(()=>{"use strict"});var $M=a(()=>{"use strict";WM()});var GM=a(()=>{"use strict"});var qM=a(()=>{"use strict";GM()});var YM=a(()=>{"use strict"});var KM=a(()=>{"use strict"});var XM=a(()=>{"use strict"});var ZM=a(()=>{"use strict"});var JM=a(()=>{"use strict"});var QM=a(()=>{"use strict"});var e6=a(()=>{"use strict"});var t6=a(()=>{"use strict";YM();KM();XM();ZM();JM();QM();e6()});function gn(e){let t=Um.useContext(Rv);if(t===void 0&&!e)throw new Error(je(72));return t}var Um,Rv,Bi=a(()=>{"use strict";"use client";Ft();Um=c(P(),1),Rv=Um.createContext(void 0)});function r6(){let e=new lr,t=new Xa(Object.freeze(i6(void 0,e)),Object.freeze(s6(e)),n6);return Object.assign(t,{setOpen:Le,cancelPendingOpen:Le})}function i6(e,t,o,n=!1){return{...pf(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function s6(e){return{popupRef:o6.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var o6,n6,Wm,Cv=a(()=>{"use strict";o6=c(P(),1);$a();bt();ut();ft();zy();ln();n6={...uf,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Wm=class extends cn{constructor(t,o,n){let r=new lr;super(i6(t,r,o,n),s6(r),n6)}setOpen=(t,o)=>{PE(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ue(te.triggerPress,t))}}});function ZY({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=As(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=oy(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=gc.useMemo(()=>ot(i.reference,r.reference),[i.reference,r.reference]);return tf(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Ve}),null}var gc,wd,a6,c6=a(()=>{"use strict";"use client";gc=c(P(),1);Wa();bt();Ce();Bi();Wo();ut();ln();wi();Cv();ft();wd=c(S(),1),a6=Xl(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:f,triggerId:u,defaultTriggerId:m=null,children:h}=t,b=Xu((M,$)=>new Wm({open:n,openProp:r,activeTriggerId:m,triggerIdProp:u},M,$));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",u),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let v=b.useState("open"),g=!o&&v,x=b.useState("activeTriggerId"),y=b.useState("mounted"),C=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),Qu(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:_}=ef(g,b),R=b.useState("isInstantPhase"),k=b.useState("instantType"),E=b.useState("lastOpenChangeReason"),N=gc.useRef(null);j(()=>{v&&o&&b.setOpen(!1,ue(te.disabled))},[v,o,b]),j(()=>{_==="ending"&&E===te.none||_!=="ending"&&R?(k!=="delay"&&(N.current=k),b.set("instantType","delay")):N.current!==null&&(b.set("instantType",N.current),N.current=null)},[_,R,E,k,b]),j(()=>{g&&x==null&&b.set("payload",void 0)},[b,x,g]),gc.useImperativeHandle(l,()=>({unmount:w,close:()=>b.setOpen(!1,ue(te.imperativeAction))}),[w,b]);let O=g||y||!o&&s!=="none";return(0,wd.jsxs)(Rv.Provider,{value:b,children:[f&&(0,wd.jsx)(Zu,{handle:f,store:b}),O&&(0,wd.jsx)(ZY,{store:b,disabled:o,trackCursorAxis:s}),typeof h=="function"?h({payload:C}):h]})})});function l6(){return $m.useContext(kv)}var $m,kv,Ev=a(()=>{"use strict";"use client";$m=c(P(),1),kv=$m.createContext(void 0)});function p6(e){let t=Ye(e);return Ee(t)?t:null}var Gm,d6,u6,f6=a(()=>{"use strict";"use client";Ft();Gm=c(P(),1);ct();Wa();ao();Ci();Bi();fe();Me();ln();Po();Ev();Wo();wo();rn();ut();ft();hf();Ol();Pu();d6="data-base-ui-tooltip-trigger";u6=rf(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:f=!0,closeDelay:u,id:m,...h}=t,b=gn(!0),g=ff(s)??b;if(!g)throw new Error(je(82));let x=at(m),y=g.useState("isTriggerActive",x),C=g.useState("isOpenedByTrigger",x),w=g.useState("floatingRootContext"),_=Gm.useRef(null),R=u??0,{registerTrigger:k,isMountedByThisTrigger:E}=Ju(x,_,g,{payload:l,closeOnClick:f,closeDelay:R}),N=l6(),{activeIdRef:O,delayRef:M,isInstantPhase:$,hasProvider:A}=Ux(w,{open:C}),L=Ya(w);g.useSyncedValue("isInstantPhase",$);let I=g.useState("disabled"),D=d??I,X=Je(D),B=g.useState("trackCursorAxis"),V=g.useState("disableHoverablePopup"),H=Gm.useRef(!1),Y=nt(),W=Gm.useRef(void 0);function Q(){return A&&O.current!=null?0:p??N??600}function F(ce){let be=_.current;if(!be||!ce)return!1;let ee=Nn(ce,`[${d6}]`);return ee!==null&&ee!==be&&de(be,ee)}function U(ce){let be=F(ce);return H.current=be,be&&(L.openChangeTimeout.clear(),L.restTimeout.clear(),L.restTimeoutPending=!1,Y.clear()),be}let Z=Cy(w,{enabled:!D,mouseOnly:!0,move:!1,handleClose:!V&&B!=="both"?Py():null,restMs:Q,delay(){return u==null&&A?{close:Mn(M.current,"close")}:{close:R}},triggerElementRef:_,isActiveTrigger:y,isClosing:()=>g.select("transitionStatus")==="ending",shouldOpen(){return!H.current}}),K=vy(w,{enabled:!D}).reference,me=ce=>{let be=H.current,ee=p6(ce),ge=U(ee),ae=_.current,Re=ae&&ee&&de(ae,ee);if(ge&&g.select("open")&&g.select("lastOpenChangeReason")===te.triggerHover){g.setOpen(!1,ue(te.triggerHover,ce));return}if(be&&!ge&&Re&&!X.current&&!g.select("open")&&ae&&zo(W.current)){let Xe=()=>{!H.current&&!X.current&&!g.select("open")&&g.setOpen(!0,ue(te.triggerHover,ce,ae))},le=Q();le===0?(Y.clear(),Xe()):Y.start(le,Xe)}},oe=g.useState("appliedTriggerProps",E||B!=="none");return ie("button",t,{state:{open:C},ref:[o,k,_],props:[Z,K,oe,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){F(p6(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){H.current=!1,Y.clear(),W.current=void 0},onPointerEnter(ce){W.current=ce.pointerType},onPointerDown(ce){W.current=ce.pointerType,g.set("closeOnClick",f),f&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},onClick(ce){f&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},id:x,[Al]:D?"":void 0,[d6]:D?void 0:""},h],stateAttributesMapping:Ma})})});function m6(){let e=qm.useContext(Tv);if(e===void 0)throw new Error(je(70));return e}var qm,Tv,Pv=a(()=>{"use strict";"use client";Ft();qm=c(P(),1),Tv=qm.createContext(void 0)});var g6,Iv,h6,b6=a(()=>{"use strict";"use client";g6=c(P(),1);Bi();Pv();Z4();Iv=c(S(),1),h6=g6.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return gn().useState("mounted")||n?(0,Iv.jsx)(Tv.Provider,{value:n,children:(0,Iv.jsx)(X4,{ref:o,...r})}):null})});function hc(){let e=Ym.useContext(Nv);if(e===void 0)throw new Error(je(71));return e}var Ym,Nv,vd=a(()=>{"use strict";"use client";Ft();Ym=c(P(),1),Nv=Ym.createContext(void 0)});var Km,x6,y6,w6=a(()=>{"use strict";"use client";Km=c(P(),1);Bi();vd();bw();Pv();Ps();xw();x6=c(S(),1),y6=Km.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:m=5,arrowPadding:h=5,sticky:b=!1,disableAnchorTracking:v=!1,collisionAvoidance:g=lE,style:x,...y}=t,C=gn(),w=m6(),_=C.useState("open"),R=C.useState("mounted"),k=C.useState("trackCursorAxis"),E=C.useState("disableHoverablePopup"),N=C.useState("floatingRootContext"),O=C.useState("instantType"),M=C.useState("transitionStatus"),$=C.useState("adaptiveOrigin"),A=tm({anchor:i,positionMethod:s,floatingRootContext:N,mounted:R,side:l,sideOffset:p,align:d,alignOffset:f,collisionBoundary:u,collisionPadding:m,sticky:b,arrowPadding:h,disableAnchorTracking:v,keepMounted:w,collisionAvoidance:g,adaptiveOrigin:$}),L=Km.useMemo(()=>({open:_,side:A.side,align:A.align,anchorHidden:A.anchorHidden,instant:k!=="none"?"tracking-cursor":O}),[_,A.side,A.align,A.anchorHidden,k,O]),I=nm(t,L,{styles:A.positionerStyles,transitionStatus:M,props:y,refs:[o,C.useStateSetter("positionerElement")],hidden:!R,inert:!_||k==="both"||E});return(0,x6.jsx)(Nv.Provider,{value:A,children:I})})});var v6,_6,S6=a(()=>{"use strict";"use client";v6=c(P(),1);Bi();vd();fe();_i();Me();om();Wo();ln();_6=v6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=gn(),{side:d,align:p}=hc(),f=l.useState("open"),u=l.useState("instantType"),m=l.useState("transitionStatus"),h=l.useState("popupProps"),b=l.useState("floatingRootContext"),v=l.useState("disabled"),g=l.useState("closeDelay");Eo({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}}),Ry(b,{enabled:!v,closeDelay:g});let x=l.useStateSetter("popupElement");return ie("div",t,{state:{open:f,side:d,align:p,instant:u,transitionStatus:m},ref:[o,l.context.popupRef,x],props:[za,h,nc(m),s],stateAttributesMapping:Oa})})});var R6,C6,k6=a(()=>{"use strict";"use client";R6=c(P(),1);vd();fe();Me();Bi();C6=R6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=gn(),{arrowRef:d,side:p,align:f,arrowUncentered:u,arrowStyles:m}=hc(),h=l.useState("open"),b=l.useState("instantType");return ie("div",t,{state:{open:h,side:p,align:f,uncentered:u,instant:b},ref:[o,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:An})})});var E6,Av,T6,P6=a(()=>{"use strict";"use client";E6=c(P(),1);Wo();Ev();Av=c(S(),1),T6=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=E6.useMemo(()=>({open:o,close:n}),[o,n]);return(0,Av.jsx)(kv.Provider,{value:o,children:(0,Av.jsx)(zx,{delay:i,timeoutMs:r,children:t.children})})}});var I6,N6,A6=a(()=>{"use strict";"use client";I6=c(P(),1);Bi();vd();Me();FP();N6=I6.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=gn(),p=hc(),f=d.useState("instantType"),{children:u,state:m}=VP({store:d,side:p.side,children:s}),h={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:f};return ie("div",t,{state:h,ref:o,props:[l,{children:u}],stateAttributesMapping:LP})})});function M6(){return new _d}var _d,O6=a(()=>{"use strict";Cv();Yu();_d=class extends ja{constructor(){super(r6(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Rt={};yt(Rt,{Arrow:()=>C6,Handle:()=>_d,Popup:()=>_6,Portal:()=>h6,Positioner:()=>y6,Provider:()=>T6,Root:()=>a6,Trigger:()=>u6,Viewport:()=>N6,createHandle:()=>M6});var D6=a(()=>{"use strict";c6();f6();b6();w6();S6();k6();P6();A6();O6()});var L6=a(()=>{"use strict"});var Eke,Tke,Pke,Ike,Nke,V6=a(()=>{"use strict";fe();Eke=T.open,Tke=T.closed,Pke=T.anchorHidden,Ike=T.side,Nke=T.align});var Mke,Oke,Dke,Lke,Vke,Fke,F6=a(()=>{"use strict";fe();Mke=T.open,Oke=T.closed,Dke=T.startingStyle,Lke=T.endingStyle,Vke=T.side,Fke=T.align});var Bke,jke,zke,Uke,H6=a(()=>{"use strict";fe();Bke=T.open,jke=T.closed,zke=T.side,Uke=T.align});var B6=a(()=>{"use strict"});var j6=a(()=>{"use strict"});var Vn=a(()=>{"use strict";D6();Pu();L6();V6();F6();H6();B6();j6()});function go(e){return ie(e.defaultTagName??"div",e,e)}var z6=a(()=>{"use strict";Me()});var U6=a(()=>{"use strict";z6()});var mr=a(()=>{"use strict";fk();F2();zT();HC();kw();JT();nP();aP();hP();iI();cI();Vi();gm();vI();un();XI();ZI();Cm();oI();l4();wi();p4();S4();A4();L4();q4();aN();mN();wN();av();MN();mo();oM();dM();Sv();PM();UM();$M();qM();t6();Vn();U6();});var Yr=Ze((FEe,W6)=>{"use strict";W6.exports=window.wp.compose});function Ov(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&iK(document)),e.__wpStyleRuntime}function rK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Mv}]`))if(o.getAttribute(Mv)===t)return!0;return!1}function $6(e,t,o){if(!e.head)return;let n=Ov(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(rK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Mv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function iK(e){let t=Ov();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)$6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function sK(e,t){let o=Ov();o.styles.set(e,t);for(let n of o.documents.keys())$6(n,e,t)}var Mv,Dv,G6=a(()=>{"use strict";Mv="data-wp-hash";typeof process>"u",sK("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");Dv={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var q6,Lv,Vv,Y6=a(()=>{"use strict";ye();q6=c(xe(),1);G6();Lv=c(S(),1),Vv=(0,q6.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,Lv.jsx)("svg",{className:G(Dv.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,Lv.jsx)("path",{className:Dv.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var Fv=a(()=>{"use strict";Y6()});function Bv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&cK(document)),e.__wpStyleRuntime}function aK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Hv}]`))if(o.getAttribute(Hv)===t)return!0;return!1}function K6(e,t,o){if(!e.head)return;let n=Bv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(aK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Hv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function cK(e){let t=Bv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)K6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function lK(e,t){let o=Bv();o.styles.set(e,t);for(let n of o.documents.keys())K6(n,e,t)}var Hv,Mo,Xm=a(()=>{"use strict";Hv="data-wp-hash";typeof process>"u",lK("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Mo={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function zv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pK(document)),e.__wpStyleRuntime}function dK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${jv}]`))if(o.getAttribute(jv)===t)return!0;return!1}function X6(e,t,o){if(!e.head)return;let n=zv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(dK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(jv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function pK(e){let t=zv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)X6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function uK(e,t){let o=zv();o.styles.set(e,t);for(let n of o.documents.keys())X6(n,e,t)}var jv,ji,Sd=a(()=>{"use strict";jv="data-wp-hash";typeof process>"u",uK("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");ji={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as fK}from"@wordpress/a11y";var Zm,Z6,Jm,J6,Q6=a(()=>{"use strict";kw();ye();Zm=c(xe(),1),Z6=c($e(),1);Fv();Xm();Lr();Sd();er();Jm=c(S(),1),J6=(0,Zm.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,Z6.__)("Loading"),children:p,...f},u){let m=G(Ht.button,co["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Mo.button,Mo[`is-${t}`],Mo[`is-${o}`],Mo[`is-${n}`],l&&Mo["is-loading"],r);return(0,Zm.useEffect)(()=>{l&&d&&fK(d)},[l,d]),(0,Jm.jsxs)(Cw,{ref:u,className:m,focusableWhenDisabled:i,disabled:s??l,...f,children:[p,l&&o!=="unstyled"&&(0,Jm.jsx)(Vv,{className:Mo.spinner})]})})});var se=Ze((o5e,e9)=>{"use strict";e9.exports=window.wp.primitives});var t9,o9,n9,Ke,r9=a(()=>{"use strict";t9=c(xe(),1),o9=c(se(),1),n9=c(S(),1),Ke=(0,t9.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,n9.jsx)(o9.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var zi=a(()=>{"use strict";r9()});var i9,s9,Rd,Uv=a(()=>{"use strict";ye();i9=c(xe(),1);zi();Xm();s9=c(S(),1),Rd=(0,i9.forwardRef)(function({className:t,icon:o,...n},r){return(0,s9.jsx)(Ke,{ref:r,icon:o,className:G(Mo.icon,t),size:24,...n})})});var ho,Wv=a(()=>{"use strict";Q6();Uv();Rd.displayName="Button.Icon";ho=Object.assign(J6,{Icon:Rd})});var Qm,$v,Cd,a9=a(()=>{"use strict";Qm=c(se(),1),$v=c(S(),1),Cd=(0,$v.jsx)(Qm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$v.jsx)(Qm.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var eg,Gv,bc,c9=a(()=>{"use strict";eg=c(se(),1),Gv=c(S(),1),bc=(0,Gv.jsx)(eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Gv.jsx)(eg.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var tg,qv,kd,l9=a(()=>{"use strict";tg=c(se(),1),qv=c(S(),1),kd=(0,qv.jsx)(tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qv.jsx)(tg.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var og,Yv,Kv,d9=a(()=>{"use strict";og=c(se(),1),Yv=c(S(),1),Kv=(0,Yv.jsx)(og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Yv.jsx)(og.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var ng,Xv,xc,p9=a(()=>{"use strict";ng=c(se(),1),Xv=c(S(),1),xc=(0,Xv.jsx)(ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Xv.jsx)(ng.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Ed,Td,Pd,u9=a(()=>{"use strict";Ed=c(se(),1),Td=c(S(),1),Pd=(0,Td.jsxs)(Ed.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Td.jsx)(Ed.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Td.jsx)(Ed.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var rg,Zv,Jv,f9=a(()=>{"use strict";rg=c(se(),1),Zv=c(S(),1),Jv=(0,Zv.jsx)(rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Zv.jsx)(rg.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var ig,Qv,Ui,m9=a(()=>{"use strict";ig=c(se(),1),Qv=c(S(),1),Ui=(0,Qv.jsx)(ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Qv.jsx)(ig.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Id,Nd,e0,g9=a(()=>{"use strict";Id=c(se(),1),Nd=c(S(),1),e0=(0,Nd.jsxs)(Id.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Nd.jsx)(Id.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Nd.jsx)(Id.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var Us,Ws,sg,h9=a(()=>{"use strict";Us=c(se(),1),Ws=c(S(),1),sg=(0,Ws.jsxs)(Us.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ws.jsx)(Us.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,Ws.jsx)(Us.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,Ws.jsx)(Us.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,Ws.jsx)(Us.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var ag,t0,o0,b9=a(()=>{"use strict";ag=c(se(),1),t0=c(S(),1),o0=(0,t0.jsx)(ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t0.jsx)(ag.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var cg,n0,Wi,x9=a(()=>{"use strict";cg=c(se(),1),n0=c(S(),1),Wi=(0,n0.jsx)(cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n0.jsx)(cg.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var lg,r0,Ad,y9=a(()=>{"use strict";lg=c(se(),1),r0=c(S(),1),Ad=(0,r0.jsx)(lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r0.jsx)(lg.Path,{d:"M7 12L10 15L17 8"})})});var dg,i0,s0,w9=a(()=>{"use strict";dg=c(se(),1),i0=c(S(),1),s0=(0,i0.jsx)(dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i0.jsx)(dg.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var pg,a0,$s,v9=a(()=>{"use strict";pg=c(se(),1),a0=c(S(),1),$s=(0,a0.jsx)(pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a0.jsx)(pg.Path,{d:"M7 11L12 15L17 11"})})});var ug,c0,l0,_9=a(()=>{"use strict";ug=c(se(),1),c0=c(S(),1),l0=(0,c0.jsx)(ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c0.jsx)(ug.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var fg,d0,Gs,S9=a(()=>{"use strict";fg=c(se(),1),d0=c(S(),1),Gs=(0,d0.jsx)(fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d0.jsx)(fg.Path,{d:"M14 6.5L9 12L14 17.5"})})});var mg,p0,u0,R9=a(()=>{"use strict";mg=c(se(),1),p0=c(S(),1),u0=(0,p0.jsx)(mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p0.jsx)(mg.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var gg,f0,Md,C9=a(()=>{"use strict";gg=c(se(),1),f0=c(S(),1),Md=(0,f0.jsx)(gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f0.jsx)(gg.Path,{d:"M10 6.5L15 12L10 17.5"})})});var hg,m0,g0,k9=a(()=>{"use strict";hg=c(se(),1),m0=c(S(),1),g0=(0,m0.jsx)(hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m0.jsx)(hg.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var bg,h0,b0,E9=a(()=>{"use strict";bg=c(se(),1),h0=c(S(),1),b0=(0,h0.jsx)(bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h0.jsx)(bg.Path,{d:"M5 19L19 5M19 19L5 5"})})});var xg,x0,y0,T9=a(()=>{"use strict";xg=c(se(),1),x0=c(S(),1),y0=(0,x0.jsx)(xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x0.jsx)(xg.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var yg,w0,wg,P9=a(()=>{"use strict";yg=c(se(),1),w0=c(S(),1),wg=(0,w0.jsx)(yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w0.jsx)(yg.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var yc,wc,v0,I9=a(()=>{"use strict";yc=c(se(),1),wc=c(S(),1),v0=(0,wc.jsxs)(yc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,wc.jsx)(yc.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,wc.jsx)(yc.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,wc.jsx)(yc.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var vg,_0,Kr,N9=a(()=>{"use strict";vg=c(se(),1),_0=c(S(),1),Kr=(0,_0.jsx)(vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_0.jsx)(vg.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Od,Dd,Ld,A9=a(()=>{"use strict";Od=c(se(),1),Dd=c(S(),1),Ld=(0,Dd.jsxs)(Od.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Dd.jsx)(Od.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Dd.jsx)(Od.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var _g,S0,Sg,M9=a(()=>{"use strict";_g=c(se(),1),S0=c(S(),1),Sg=(0,S0.jsx)(_g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S0.jsx)(_g.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Rg,R0,C0,O9=a(()=>{"use strict";Rg=c(se(),1),R0=c(S(),1),C0=(0,R0.jsx)(Rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R0.jsx)(Rg.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Cg,k0,E0,D9=a(()=>{"use strict";Cg=c(se(),1),k0=c(S(),1),E0=(0,k0.jsx)(Cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,k0.jsx)(Cg.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Vd,Fd,kg,L9=a(()=>{"use strict";Vd=c(se(),1),Fd=c(S(),1),kg=(0,Fd.jsxs)(Vd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Fd.jsx)(Vd.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Fd.jsx)(Vd.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Eg,T0,P0,V9=a(()=>{"use strict";Eg=c(se(),1),T0=c(S(),1),P0=(0,T0.jsx)(Eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T0.jsx)(Eg.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Tg,I0,Xr,F9=a(()=>{"use strict";Tg=c(se(),1),I0=c(S(),1),Xr=(0,I0.jsx)(Tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,I0.jsx)(Tg.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Pg,N0,vc,H9=a(()=>{"use strict";Pg=c(se(),1),N0=c(S(),1),vc=(0,N0.jsx)(Pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,N0.jsx)(Pg.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Hd,Bd,A0,B9=a(()=>{"use strict";Hd=c(se(),1),Bd=c(S(),1),A0=(0,Bd.jsxs)(Hd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Bd.jsx)(Hd.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Bd.jsx)(Hd.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var jd,zd,Ud,j9=a(()=>{"use strict";jd=c(se(),1),zd=c(S(),1),Ud=(0,zd.jsxs)(jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zd.jsx)(jd.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,zd.jsx)(jd.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Ig,M0,_c,z9=a(()=>{"use strict";Ig=c(se(),1),M0=c(S(),1),_c=(0,M0.jsx)(Ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,M0.jsx)(Ig.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Ng,O0,qs,U9=a(()=>{"use strict";Ng=c(se(),1),O0=c(S(),1),qs=(0,O0.jsx)(Ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,O0.jsx)(Ng.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Ag,D0,L0,W9=a(()=>{"use strict";Ag=c(se(),1),D0=c(S(),1),L0=(0,D0.jsx)(Ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,D0.jsx)(Ag.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Mg,V0,F0,$9=a(()=>{"use strict";Mg=c(se(),1),V0=c(S(),1),F0=(0,V0.jsx)(Mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,V0.jsx)(Mg.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Og,H0,B0,G9=a(()=>{"use strict";Og=c(se(),1),H0=c(S(),1),B0=(0,H0.jsx)(Og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,H0.jsx)(Og.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Dg,j0,Lg,q9=a(()=>{"use strict";Dg=c(se(),1),j0=c(S(),1),Lg=(0,j0.jsx)(Dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,j0.jsx)(Dg.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Vg,z0,U0,Y9=a(()=>{"use strict";Vg=c(se(),1),z0=c(S(),1),U0=(0,z0.jsx)(Vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,z0.jsx)(Vg.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Wd,$d,Fg,K9=a(()=>{"use strict";Wd=c(se(),1),$d=c(S(),1),Fg=(0,$d.jsxs)(Wd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,$d.jsx)(Wd.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,$d.jsx)(Wd.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Hg,W0,$0,X9=a(()=>{"use strict";Hg=c(se(),1),W0=c(S(),1),$0=(0,W0.jsx)(Hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,W0.jsx)(Hg.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Bg,G0,jg,Z9=a(()=>{"use strict";Bg=c(se(),1),G0=c(S(),1),jg=(0,G0.jsx)(Bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,G0.jsx)(Bg.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Gd,qd,zg,J9=a(()=>{"use strict";Gd=c(se(),1),qd=c(S(),1),zg=(0,qd.jsxs)(Gd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qd.jsx)(Gd.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,qd.jsx)(Gd.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Ug,q0,Sc,Q9=a(()=>{"use strict";Ug=c(se(),1),q0=c(S(),1),Sc=(0,q0.jsx)(Ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,q0.jsx)(Ug.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Yd,Kd,Wg,eO=a(()=>{"use strict";Yd=c(se(),1),Kd=c(S(),1),Wg=(0,Kd.jsxs)(Yd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kd.jsx)(Yd.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,Kd.jsx)(Yd.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var Xd,Zd,Rc,tO=a(()=>{"use strict";Xd=c(se(),1),Zd=c(S(),1),Rc=(0,Zd.jsxs)(Xd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zd.jsx)(Xd.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,Zd.jsx)(Xd.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var $g,Y0,$i,oO=a(()=>{"use strict";$g=c(se(),1),Y0=c(S(),1),$i=(0,Y0.jsx)($g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Y0.jsx)($g.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Gg,K0,X0,nO=a(()=>{"use strict";Gg=c(se(),1),K0=c(S(),1),X0=(0,K0.jsx)(Gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,K0.jsx)(Gg.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var qg,Z0,J0,rO=a(()=>{"use strict";qg=c(se(),1),Z0=c(S(),1),J0=(0,Z0.jsx)(qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Z0.jsx)(qg.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Yg,Q0,Cc,iO=a(()=>{"use strict";Yg=c(se(),1),Q0=c(S(),1),Cc=(0,Q0.jsx)(Yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q0.jsx)(Yg.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var Jd,Qd,e1,sO=a(()=>{"use strict";Jd=c(se(),1),Qd=c(S(),1),e1=(0,Qd.jsxs)(Jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qd.jsx)(Jd.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,Qd.jsx)(Jd.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Kg,t1,o1,aO=a(()=>{"use strict";Kg=c(se(),1),t1=c(S(),1),o1=(0,t1.jsx)(Kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t1.jsx)(Kg.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Xg,n1,Zg,cO=a(()=>{"use strict";Xg=c(se(),1),n1=c(S(),1),Zg=(0,n1.jsx)(Xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n1.jsx)(Xg.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var Jg,r1,kc,lO=a(()=>{"use strict";Jg=c(se(),1),r1=c(S(),1),kc=(0,r1.jsx)(Jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r1.jsx)(Jg.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var Qg,i1,eh,dO=a(()=>{"use strict";Qg=c(se(),1),i1=c(S(),1),eh=(0,i1.jsx)(Qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i1.jsx)(Qg.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var th,s1,Ys,pO=a(()=>{"use strict";th=c(se(),1),s1=c(S(),1),Ys=(0,s1.jsx)(th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s1.jsx)(th.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var oh,a1,Zr,uO=a(()=>{"use strict";oh=c(se(),1),a1=c(S(),1),Zr=(0,a1.jsx)(oh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a1.jsx)(oh.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var nh,c1,Ec,fO=a(()=>{"use strict";nh=c(se(),1),c1=c(S(),1),Ec=(0,c1.jsx)(nh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c1.jsx)(nh.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var rh,l1,ih,mO=a(()=>{"use strict";rh=c(se(),1),l1=c(S(),1),ih=(0,l1.jsx)(rh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l1.jsx)(rh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var sh,d1,p1,gO=a(()=>{"use strict";sh=c(se(),1),d1=c(S(),1),p1=(0,d1.jsx)(sh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d1.jsx)(sh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var ah,u1,Ks,hO=a(()=>{"use strict";ah=c(se(),1),u1=c(S(),1),Ks=(0,u1.jsx)(ah.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u1.jsx)(ah.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var ep,tp,Tc,bO=a(()=>{"use strict";ep=c(se(),1),tp=c(S(),1),Tc=(0,tp.jsxs)(ep.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tp.jsx)(ep.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,tp.jsx)(ep.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var ch,f1,op,xO=a(()=>{"use strict";ch=c(se(),1),f1=c(S(),1),op=(0,f1.jsx)(ch.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f1.jsx)(ch.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var np,rp,m1,yO=a(()=>{"use strict";np=c(se(),1),rp=c(S(),1),m1=(0,rp.jsxs)(np.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rp.jsx)(np.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,rp.jsx)(np.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var ip,sp,lh,wO=a(()=>{"use strict";ip=c(se(),1),sp=c(S(),1),lh=(0,sp.jsxs)(ip.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sp.jsx)(ip.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,sp.jsx)(ip.Path,{d:"M15 15L11.75 12.25V8"})]})});var dh,g1,Gi,vO=a(()=>{"use strict";dh=c(se(),1),g1=c(S(),1),Gi=(0,g1.jsx)(dh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g1.jsx)(dh.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var ph,h1,b1,_O=a(()=>{"use strict";ph=c(se(),1),h1=c(S(),1),b1=(0,h1.jsx)(ph.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h1.jsx)(ph.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var ap,cp,x1,SO=a(()=>{"use strict";ap=c(se(),1),cp=c(S(),1),x1=(0,cp.jsxs)(ap.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cp.jsx)(ap.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,cp.jsx)(ap.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var uh,y1,w1,RO=a(()=>{"use strict";uh=c(se(),1),y1=c(S(),1),w1=(0,y1.jsx)(uh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y1.jsx)(uh.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Pc,Ic,Nc,CO=a(()=>{"use strict";Pc=c(se(),1),Ic=c(S(),1),Nc=(0,Ic.jsxs)(Pc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ic.jsx)(Pc.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Ic.jsx)(Pc.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Ic.jsx)(Pc.Path,{d:"M5 19.25H12"})]})});var fh,v1,lp,kO=a(()=>{"use strict";fh=c(se(),1),v1=c(S(),1),lp=(0,v1.jsx)(fh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,v1.jsx)(fh.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var EO=a(()=>{"use strict";a9();c9();l9();d9();p9();u9();f9();m9();g9();h9();b9();x9();y9();w9();v9();_9();S9();R9();C9();k9();E9();T9();P9();I9();N9();A9();M9();O9();D9();L9();V9();F9();H9();B9();j9();z9();U9();W9();$9();G9();q9();Y9();K9();X9();Z9();J9();Q9();eO();tO();oO();nO();rO();iO();sO();aO();cO();lO();dO();pO();uO();fO();mO();gO();hO();bO();xO();yO();wO();vO();_O();SO();RO();CO();kO()});var et=a(()=>{"use strict";EO()});function S1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&gK(document)),e.__wpStyleRuntime}function mK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${_1}]`))if(o.getAttribute(_1)===t)return!0;return!1}function TO(e,t,o){if(!e.head)return;let n=S1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(mK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function gK(e){let t=S1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)TO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function hK(e,t){let o=S1();o.styles.set(e,t);for(let n of o.documents.keys())TO(n,e,t)}var _1,PO,IO=a(()=>{"use strict";_1="data-wp-hash";typeof process>"u",hK("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");PO={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var NO,Xs,AO=a(()=>{"use strict";mr();NO=c(xe(),1);IO();Xs=(0,NO.forwardRef)(function({render:t,...o},n){return go({render:t,ref:n,props:ot({className:PO["visually-hidden"]},o,{"data-visually-hidden":""})})})});var dp=a(()=>{"use strict";AO()});function MO({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,pp.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var pp,gh,mh,OO,DO,LO=a(()=>{"use strict";pp=c(xe(),1),gh=c($e(),1);dp();mh=c(S(),1);OO=(0,pp.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,mh.jsx)(Xs,{id:t,"aria-hidden":"true",render:(0,mh.jsx)("span",{ref:n}),children:(0,gh.sprintf)((0,gh.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),DO=(0,pp.forwardRef)(function({className:t,shortcut:o},n){return(0,mh.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function VO(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=Yo.Children.toArray(e),s=(0,Yo.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,Yo.isValidElement)(d)&&d.type===o);if(bK&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function R1(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,Yo.useId)(),s=(0,Yo.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=VO(e,t),f=d?p??i:void 0,u=l.map((x,y)=>x??`${s}-${y}`),m=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),h=0,{Label:b,Description:v,descriptionValidationToken:g}=t;return{contentChildren:Yo.Children.map(e,x=>{if(!(0,Yo.isValidElement)(x))return x;if(x.type===b)return x.props.id===f?x:(0,Yo.cloneElement)(x,{id:f});if(x.type!==v)return x;let y=u[h++];return!g&&x.props.id===y?x:(0,Yo.cloneElement)(x,{id:y,...g&&{validationToken:g}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:f)}}}var Yo,bK,FO=a(()=>{"use strict";Yo=c(xe(),1),bK=!1});var HO=a(()=>{"use strict";FO()});function k1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yK(document)),e.__wpStyleRuntime}function xK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${C1}]`))if(o.getAttribute(C1)===t)return!0;return!1}function BO(e,t,o){if(!e.head)return;let n=k1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(xK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(C1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function yK(e){let t=k1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)BO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function wK(e,t){let o=k1();o.styles.set(e,t);for(let n of o.documents.keys())BO(n,e,t)}var C1,E1,jO=a(()=>{"use strict";C1="data-wp-hash";typeof process>"u",wK("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');E1={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var zO,Jr,UO=a(()=>{"use strict";mr();ye();zO=c(xe(),1);jO();er();Jr=(0,zO.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return go({render:o,defaultTagName:"span",ref:i,props:ot(r,{className:G(E1.text,Ht.heading,Ht.p,E1[t],n)})})})});var Ac=a(()=>{"use strict";UO()});function Mc(e,t,o){return(0,WO.cloneElement)(e??t,{children:o})}var WO,T1=a(()=>{"use strict";WO=c(xe(),1)});function I1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_K(document)),e.__wpStyleRuntime}function vK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${P1}]`))if(o.getAttribute(P1)===t)return!0;return!1}function $O(e,t,o){if(!e.head)return;let n=I1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(vK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(P1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function _K(e){let t=I1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)$O(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function SK(e,t){let o=I1();o.styles.set(e,t);for(let n of o.documents.keys())$O(n,e,t)}var P1,rt,gr=a(()=>{"use strict";P1="data-wp-hash";typeof process>"u",SK("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');rt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function GO(e="anchor"){switch(e){case"available":return rt["is-width-available"];case"content":return rt["is-width-content"];case"lg":return rt["is-width-lg"];case"md":return rt["is-width-md"];case"sm":return rt["is-width-sm"];case"anchor":return rt["is-width-anchor"];default:return!1}}var qO=a(()=>{"use strict";gr()});function A1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&CK(document)),e.__wpStyleRuntime}function RK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${N1}]`))if(o.getAttribute(N1)===t)return!0;return!1}function YO(e,t,o){if(!e.head)return;let n=A1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(RK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function CK(e){let t=A1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)YO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function kK(e,t){let o=A1();o.styles.set(e,t);for(let n of o.documents.keys())YO(n,e,t)}var N1,M1,KO=a(()=>{"use strict";N1="data-wp-hash";typeof process>"u",kK("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");M1={slot:"_9e7887c25dedb459__slot"}});function EK(){return typeof document>"u"?null:document}function TK(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function O1(e){return e.setAttribute("aria-hidden","false"),e}function PK(e){let t=e.createElement("div");return t.setAttribute(XO,""),M1.slot&&t.classList.add(M1.slot),e.body.appendChild(t),t}function hh(){if(typeof window>"u"||!TK()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=EK();if(!e||!e.body)return;if(hr&&hr.ownerDocument===e&&hr.isConnected)return O1(hr);let t=e.querySelector(`[${XO}]`);return t instanceof HTMLDivElement?(hr=O1(t),hr):(hr?.isConnected&&hr.remove(),hr=O1(PK(e)),hr)}var XO,hr,D1=a(()=>{"use strict";KO();XO="data-wp-compat-overlay-slot";hr=null});var ZO,JO=a(()=>{"use strict";ZO={align:"start",sideOffset:8,collisionPadding:12}});function bh({children:e}){return(0,e8.jsx)(mm,{direction:(0,QO.isRTL)()?"rtl":"ltr",children:e})}var QO,e8,L1=a(()=>{"use strict";gm();QO=c($e(),1),e8=c(S(),1)});function t8({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,Oc.useRef)(null),i=e??r,[s,l]=(0,Oc.useState)(t??!1),d=n??s;return(0,Oc.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,f){o?.(p,f),f.isCanceled||l(p)}}}var Oc,o8=a(()=>{"use strict";Oc=c(xe(),1)});var n8,r8,i8,s8=a(()=>{"use strict";Vn();n8=c(xe(),1);D1();r8=c(S(),1),i8=(0,n8.forwardRef)(function({container:t,...o},n){return(0,r8.jsx)(Rt.Portal,{container:t===void 0?hh():t,...o,ref:n})})});function F1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&NK(document)),e.__wpStyleRuntime}function IK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${V1}]`))if(o.getAttribute(V1)===t)return!0;return!1}function a8(e,t,o){if(!e.head)return;let n=F1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(IK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(V1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function NK(e){let t=F1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)a8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function AK(e,t){let o=F1();o.styles.set(e,t);for(let n of o.documents.keys())a8(n,e,t)}var V1,xh,H1=a(()=>{"use strict";V1="data-wp-hash";typeof process>"u",AK("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');xh={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var c8,l8,d8,p8=a(()=>{"use strict";ye();Vn();c8=c(xe(),1);Lr();H1();l8=c(S(),1),d8=(0,c8.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,l8.jsx)(Rt.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:G(co["box-sizing"],xh.positioner,o)})})});var u8,yh,B1,f8=a(()=>{"use strict";ye();Vn();u8=c(xe(),1);s8();p8();T1();H1();yh=c(S(),1),B1=(0,u8.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,yh.jsx)(Rt.Popup,{ref:s,className:G(xh.popup,r),...i,children:n}),d=Mc(o,(0,yh.jsx)(d8,{}),l);return Mc(t,(0,yh.jsx)(i8,{}),d)})});var m8,g8,j1,h8=a(()=>{"use strict";Vn();m8=c(xe(),1),g8=c(S(),1),j1=(0,m8.forwardRef)(function(t,o){return(0,g8.jsx)(Rt.Trigger,{ref:o,...t})})});function U1(e){return(0,z1.jsx)(bh,{children:(0,z1.jsx)(Rt.Root,{...e})})}var z1,b8=a(()=>{"use strict";Vn();L1();z1=c(S(),1)});var x8=a(()=>{"use strict";f8();h8();b8()});function $1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&DK(document)),e.__wpStyleRuntime}function OK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${W1}]`))if(o.getAttribute(W1)===t)return!0;return!1}function y8(e,t,o){if(!e.head)return;let n=$1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(OK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(W1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function DK(e){let t=$1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)y8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function LK(e,t){let o=$1();o.styles.set(e,t);for(let n of o.documents.keys())y8(n,e,t)}var W1,Zs,w8=a(()=>{"use strict";W1="data-wp-hash";typeof process>"u",LK("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Zs={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var v8,_8,Js,up,S8=a(()=>{"use strict";mr();ye();v8=c(xe(),1),_8=c($e(),1);Lr();Sd();w8();er();Js=c(S(),1),up=(0,v8.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let f=r||/^_blank$/i.test(i??"");return go({render:s,defaultTagName:"a",ref:p,props:ot(d,{className:G(Ht.a,co["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Zs.link,o!=="unstyled"&&f&&Zs["link-with-icon"],o!=="unstyled"&&Zs[`is-${n}`],o==="unstyled"&&Zs["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,Js.jsxs)(Js.Fragment,{children:[f&&o!=="unstyled"?(0,Js.jsx)("span",{className:Zs["link-contents"],children:t}):t,f&&(0,Js.jsx)("span",{className:Zs["link-icon"],role:"img","aria-label":(0,_8.__)("(opens in a new tab)")})]})})})})});var G1=a(()=>{"use strict";S8()});function Y1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&FK(document)),e.__wpStyleRuntime}function VK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${q1}]`))if(o.getAttribute(q1)===t)return!0;return!1}function R8(e,t,o){if(!e.head)return;let n=Y1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(VK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(q1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function FK(e){let t=Y1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)R8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function HK(e,t){let o=Y1();o.styles.set(e,t);for(let n of o.documents.keys())R8(n,e,t)}var q1,C8,k8=a(()=>{"use strict";q1="data-wp-hash";typeof process>"u",HK("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");C8={stack:"_8e8e79c1a2eec43b__stack"}});var E8,BK,hn,T8=a(()=>{"use strict";mr();E8=c(xe(),1);k8();BK={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},hn=(0,E8.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&BK[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return go({render:s,ref:d,props:ot(l,{style:p,className:C8.stack})})})});var wh=a(()=>{"use strict";T8()});function X1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&zK(document)),e.__wpStyleRuntime}function jK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${K1}]`))if(o.getAttribute(K1)===t)return!0;return!1}function P8(e,t,o){if(!e.head)return;let n=X1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(jK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(K1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function zK(e){let t=X1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)P8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function UK(e,t){let o=X1();o.styles.set(e,t);for(let n of o.documents.keys())P8(n,e,t)}var K1,Z1,I8=a(()=>{"use strict";K1="data-wp-hash";typeof process>"u",UK("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");Z1={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var N8,bn,Ue,A8=a(()=>{"use strict";ye();N8=c(xe(),1);Wv();zi();x8();LO();I8();bn=c(S(),1),Ue=(0,N8.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":f,"aria-keyshortcuts":u,...m},h){let b=G(Z1["icon-button"],o),{descriptionId:v,targetProps:g}=MO({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:d});return(0,bn.jsxs)(U1,{children:[(0,bn.jsxs)(j1,{ref:h,...g,disabled:r&&!i,render:(0,bn.jsx)(ho,{...m,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,bn.jsx)(Ke,{icon:s,size:24,className:Z1.icon}),d&&v&&(0,bn.jsx)(OO,{descriptionId:v,shortcut:d})]}),(0,bn.jsxs)(B1,{positioner:p,children:[t,d&&(0,bn.jsxs)(bn.Fragment,{children:[" ",(0,bn.jsx)(DO,{shortcut:d})]})]})]})})});var J1=a(()=>{"use strict";A8()});function e_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$K(document)),e.__wpStyleRuntime}function WK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Q1}]`))if(o.getAttribute(Q1)===t)return!0;return!1}function M8(e,t,o){if(!e.head)return;let n=e_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(WK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Q1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function $K(e){let t=e_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)M8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function GK(e,t){let o=e_();o.styles.set(e,t);for(let n of o.documents.keys())M8(n,e,t)}var Q1,O8,D8=a(()=>{"use strict";Q1="data-wp-hash";typeof process>"u",GK("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");O8={"button-link":"_536f317cc24e88ad__button-link"}});var L8,V8,F8,H8=a(()=>{"use strict";ye();L8=c(xe(),1);G1();Xm();D8();V8=c(S(),1),F8=(0,L8.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,V8.jsx)(up,{ref:l,variant:"unstyled",className:G(O8["button-link"],o!=="unstyled"&&Mo.button,Mo[`is-${t}`],Mo[`is-${o}`],Mo[`is-${n}`],r),...s,children:i})})});var B8,j8,t_,z8=a(()=>{"use strict";B8=c(xe(),1);Uv();j8=c(S(),1),t_=(0,B8.forwardRef)(function(t,o){return(0,j8.jsx)(Rd,{ref:o,...t})})});var VIe,U8=a(()=>{"use strict";H8();z8();t_.displayName="ButtonLink.Icon";VIe=Object.assign(F8,{Icon:t_})});function n_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&YK(document)),e.__wpStyleRuntime}function qK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${o_}]`))if(o.getAttribute(o_)===t)return!0;return!1}function W8(e,t,o){if(!e.head)return;let n=n_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(qK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(o_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function YK(e){let t=n_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)W8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function KK(e,t){let o=n_();o.styles.set(e,t);for(let n of o.documents.keys())W8(n,e,t)}var o_,Dc,$8=a(()=>{"use strict";o_="data-wp-hash";typeof process>"u",KK("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Dc={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var G8,Qs,r_,q8=a(()=>{"use strict";ye();G8=c(xe(),1);et();$8();Ac();zi();er();Qs=c(S(),1),r_=(0,G8.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,Qs.jsxs)(Jr,{ref:l,className:G(Dc.badge,Dc[`is-${t}-intent`],o),...s,render:r?(0,Qs.jsx)(r.popover.Trigger,{className:G(Dc["infotip-trigger"],Ht.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,Qs.jsx)("span",{className:Dc.label,children:n}),r&&(0,Qs.jsx)(Ke,{icon:Ud,size:16,"aria-hidden":"true",className:Dc["infotip-icon"]})]});return r?(0,Qs.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var Y8=a(()=>{"use strict";q8()});var K8=a(()=>{"use strict"});function s_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ZK(document)),e.__wpStyleRuntime}function XK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${i_}]`))if(o.getAttribute(i_)===t)return!0;return!1}function X8(e,t,o){if(!e.head)return;let n=s_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(XK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(i_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function ZK(e){let t=s_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)X8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function JK(e,t){let o=s_();o.styles.set(e,t);for(let n of o.documents.keys())X8(n,e,t)}var i_,a_,Z8=a(()=>{"use strict";i_="data-wp-hash";typeof process>"u",JK("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");a_={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function l_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eX(document)),e.__wpStyleRuntime}function QK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${c_}]`))if(o.getAttribute(c_)===t)return!0;return!1}function J8(e,t,o){if(!e.head)return;let n=l_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(QK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(c_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function eX(e){let t=l_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)J8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function tX(e,t){let o=l_();o.styles.set(e,t);for(let n of o.documents.keys())J8(n,e,t)}var c_,br,d_=a(()=>{"use strict";c_="data-wp-hash";typeof process>"u",tX("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');br={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var fp,mp,Q8,e7=a(()=>{"use strict";ye();fp=c(xe(),1);er();Lr();d_();mp=c(S(),1),Q8=(0,fp.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,mp.jsxs)("div",{ref:p,className:G(Ht.div,co["box-sizing"],br["input-layout"],br[`is-size-${r}`],n&&br["is-disabled"],i&&br["is-borderless"],t),...d,children:[fp.Children.count(s)>0&&(0,mp.jsx)("div",{className:br["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,fp.Children.count(l)>0&&(0,mp.jsx)("div",{className:br["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var t7,o7,p_,n7=a(()=>{"use strict";ye();t7=c(xe(),1);d_();o7=c(S(),1),p_=(0,t7.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,o7.jsx)("div",{ref:r,className:G(br["input-layout-slot"],br[`is-padding-${t}`],o),...n})});p_.displayName="InputLayout.Slot"});var Fn,Lc=a(()=>{"use strict";e7();n7();Fn=Object.assign(Q8,{Slot:p_})});function r7(e){return e==null?"":String(e)}function i7(e){let{type:t,value:o,defaultValue:n,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,l=s&&o===void 0,d=(0,Vc.useRef)(null),[p,f]=(0,Vc.useState)(()=>r7(n));(0,Vc.useEffect)(()=>{let h=d.current;if(!l||!h)return;f(h.value);let b=g=>{g.target===h.form&&setTimeout(()=>f(h.value))},{ownerDocument:v}=h;return v.addEventListener("reset",b),()=>v.removeEventListener("reset",b)},[l]);let u=(h,b)=>{l&&f(h),i?.(h,b)},m=l?p:r7(o);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:u}}var Vc,s7=a(()=>{"use strict";Vc=c(xe(),1)});var a7,c7,u_,qi,l7=a(()=>{"use strict";Cm();ye();a7=c(Yr(),1),c7=c(xe(),1);er();Sd();Z8();Lc();s7();u_=c(S(),1),qi=(0,c7.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,"aria-valuetext":s,onValueChange:l,...d},p){let{ref:f,...u}=i7({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:l}),m=(0,a7.useMergeRefs)([p,f]);return(0,u_.jsx)(Fn,{className:G(a_.layout,ji["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:d.disabled,prefix:n,suffix:r,children:(0,u_.jsx)(md,{ref:m,className:G(Ht.input,a_.input),...u,...d})})})});var vh=a(()=>{"use strict";l7()});function m_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nX(document)),e.__wpStyleRuntime}function oX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${f_}]`))if(o.getAttribute(f_)===t)return!0;return!1}function d7(e,t,o){if(!e.head)return;let n=m_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(oX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(f_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function nX(e){let t=m_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)d7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function rX(e,t){let o=m_();o.styles.set(e,t);for(let n of o.documents.keys())d7(n,e,t)}var f_,p7,u7=a(()=>{"use strict";f_="data-wp-hash";typeof process>"u",rX("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");p7={"search-icon":"c77daded24059704__search-icon"}});function h_(){return(0,g_.jsx)(Fn.Slot,{padding:"minimal",children:(0,g_.jsx)(Ke,{icon:Ys,className:p7["search-icon"]})})}var g_,f7=a(()=>{"use strict";et();zi();Lc();u7();g_=c(S(),1)});var m7=a(()=>{"use strict";f7()});function x_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&sX(document)),e.__wpStyleRuntime}function iX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${b_}]`))if(o.getAttribute(b_)===t)return!0;return!1}function g7(e,t,o){if(!e.head)return;let n=x_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(iX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(b_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function sX(e){let t=x_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)g7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function aX(e,t){let o=x_();o.styles.set(e,t);for(let n of o.documents.keys())g7(n,e,t)}var b_,ea,h7=a(()=>{"use strict";b_="data-wp-hash";typeof process>"u",aX("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");ea={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var b7,y_,cX,x7,y7=a(()=>{"use strict";ye();un();b7=c(xe(),1);Lr();wh();y_=c(S(),1),cX=e=>(0,y_.jsx)(hn,{...e,direction:"column",gap:"sm"}),x7=(0,b7.forwardRef)(function({className:t,render:o=cX,...n},r){return(0,y_.jsx)(St.Root,{ref:r,className:G(co["box-sizing"],t),render:o,...n})})});var w7,v7,_7,S7=a(()=>{"use strict";un();w7=c(xe(),1),v7=c(S(),1),_7=(0,w7.forwardRef)(function(t,o){return(0,v7.jsx)(St.Item,{ref:o,...t})})});function v_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dX(document)),e.__wpStyleRuntime}function lX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${w_}]`))if(o.getAttribute(w_)===t)return!0;return!1}function R7(e,t,o){if(!e.head)return;let n=v_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(lX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(w_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function dX(e){let t=v_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)R7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function pX(e,t){let o=v_();o.styles.set(e,t);for(let n of o.documents.keys())R7(n,e,t)}var w_,xr,gp=a(()=>{"use strict";w_="data-wp-hash";typeof process>"u",pX("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');xr={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var C7,__,k7,E7=a(()=>{"use strict";ye();un();C7=c(xe(),1);gp();dp();__=c(S(),1),k7=(0,C7.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,__.jsx)(St.Label,{ref:i,className:G(xr.label,n&&xr[`is-${n}`],t),...r});return o?(0,__.jsx)(Xs,{render:s}):s})});var T7,P7,I7,N7=a(()=>{"use strict";ye();un();T7=c(xe(),1);er();gp();P7=c(S(),1),I7=(0,T7.forwardRef)(function({className:t,...o},n){return(0,P7.jsx)(St.Description,{ref:n,className:G(Ht.p,xr.description,t),...o})})});var A7,M7,Yi,O7,D7=a(()=>{"use strict";ye();un();A7=c(xe(),1),M7=c($e(),1);gp();dp();Yi=c(S(),1),O7=(0,A7.forwardRef)(function({className:t,...o},n){return(0,Yi.jsxs)(Yi.Fragment,{children:[(0,Yi.jsx)(Xs,{render:(0,Yi.jsx)(St.Description,{}),children:(0,M7.__)("More details follow the field.")}),(0,Yi.jsx)("div",{ref:n,className:G(xr.description,t),...o})]})})});var L7,V7,F7,H7=a(()=>{"use strict";un();L7=c(xe(),1),V7=c(S(),1),F7=(0,L7.forwardRef)(function(t,o){return(0,V7.jsx)(St.Control,{ref:o,...t})})});var B7,S_,j7=a(()=>{"use strict";mr();ye();B7=c(xe(),1);gp();S_=(0,B7.forwardRef)(function({className:t,render:o,variant:n,...r},i){return go({defaultTagName:"span",render:o,ref:i,props:ot(r,{className:G(xr.label,n&&xr[`is-${n}`],t)})})});S_.displayName="Field.VisualLabel"});var Ct={};yt(Ct,{Control:()=>F7,Description:()=>I7,Details:()=>O7,Item:()=>_7,Label:()=>k7,Root:()=>x7,VisualLabel:()=>S_});var z7=a(()=>{"use strict";y7();S7();E7();N7();D7();H7();j7()});var U7,W7,hp,R_=a(()=>{"use strict";mo();ye();U7=c(xe(),1);gr();W7=c(S(),1),hp=(0,U7.forwardRef)(function({className:t,children:o,...n},r){return(0,W7.jsx)(ze.Group,{className:G(rt.group,t),ref:r,...n,children:o})})});var $7,C_,bp,k_=a(()=>{"use strict";mo();ye();$7=c(xe(),1);Ac();gr();C_=c(S(),1),bp=(0,$7.forwardRef)(function({className:t,children:o,...n},r){return(0,C_.jsx)(Jr,{variant:"heading-sm",className:G(rt["group-label"],t),render:(0,C_.jsx)(ze.GroupLabel,{ref:r,...n}),children:o})})});var G7,q7,Y7,ta,_h=a(()=>{"use strict";ye();G7=c(xe(),1);Ac();gr();q7=c(S(),1),Y7=Symbol(),ta=(0,G7.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,q7.jsx)(Jr,{ref:o,variant:"body-sm",className:G(rt["item-description"],n),...i})})});var K7,E_,oa,Sh=a(()=>{"use strict";mo();ye();K7=c(xe(),1);Ac();gr();E_=c(S(),1),oa=(0,K7.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,E_.jsx)(Jr,{ref:i,variant:"body-md",render:(0,E_.jsx)(ze.ItemText,{render:n}),className:G(rt["item-label"],o),...r,children:t})})});var X7,Fc,uX,Z7,J7=a(()=>{"use strict";mo();ye();X7=c(xe(),1);et();HO();er();gr();Lr();zi();_h();Sh();Fc=c(S(),1),uX={Label:oa,Description:ta,descriptionValidationToken:Y7,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},Z7=(0,X7.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:f,itemAriaProps:u}=R1(r,uX,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,Fc.jsxs)(ze.Item,{className:G(Ht.div,co["box-sizing"],rt.item,n==="small"&&rt["is-size-small"],t),value:o,ref:p,...u,...d,children:[(0,Fc.jsx)("span",{className:rt["item-icon"],children:(0,Fc.jsx)(Ke,{icon:Ad,className:rt["item-indicator-icon"],size:20})}),(0,Fc.jsx)("div",{className:rt["item-text"],children:f})]})})});var Q7,eD,Rh,T_=a(()=>{"use strict";mo();Q7=c(xe(),1);D1();eD=c(S(),1),Rh=(0,Q7.forwardRef)(function({container:t,...o},n){return(0,eD.jsx)(ze.Portal,{container:t===void 0?hh():t,...o,ref:n})})});function I_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mX(document)),e.__wpStyleRuntime}function fX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${P_}]`))if(o.getAttribute(P_)===t)return!0;return!1}function tD(e,t,o){if(!e.head)return;let n=I_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(fX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(P_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function mX(e){let t=I_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)tD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function gX(e,t){let o=I_();o.styles.set(e,t);for(let n of o.documents.keys())tD(n,e,t)}var P_,Ch,N_=a(()=>{"use strict";P_="data-wp-hash";typeof process>"u",gX("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Ch={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var oD,nD,kh,A_=a(()=>{"use strict";ye();mo();oD=c(xe(),1);Lr();gr();N_();JO();nD=c(S(),1),kh=(0,oD.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,nD.jsx)(ze.Positioner,{...ZO,...n,alignItemWithTrigger:o,ref:r,className:G(co["box-sizing"],Ch.positioner,o&&rt["is-align-item-with-trigger"],t)})})});var rD,xp,iD,sD=a(()=>{"use strict";mo();ye();rD=c(xe(),1);T_();A_();T1();gr();qO();N_();xp=c(S(),1),iD=(0,rD.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,xp.jsx)(ze.Popup,{ref:l,className:G(rt.popup,GO(r),t),...s,children:(0,xp.jsx)(ze.List,{className:G(rt["list-chrome"],rt["list-scroller"],Ch.list),children:i})}),p=Mc(n,(0,xp.jsx)(kh,{}),d);return Mc(o,(0,xp.jsx)(Rh,{}),p)})});function aD(e){let t=t8(e);return(0,M_.jsx)(bh,{children:(0,M_.jsx)(ze.Root,{...e,...t})})}var M_,cD=a(()=>{"use strict";mo();L1();o8();M_=c(S(),1)});var lD,dD,Eh,O_=a(()=>{"use strict";mo();ye();lD=c(xe(),1);gr();dD=c(S(),1),Eh=(0,lD.forwardRef)(function({className:t,orientation:o,...n},r){return(0,dD.jsx)(ze.Separator,{ref:r,className:G(rt.separator,t),...n})})});var pD,uD,Hc,fD,mD=a(()=>{"use strict";mo();ye();pD=c(xe(),1);et();uD=c($e(),1);Sd();h7();Lc();zi();Hc=c(S(),1),fD=(0,pD.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,uD.__)("Select"),...s},l){return(0,Hc.jsx)(Fn,{className:G(ji["outset-ring--focus-within-except-active"],ea["trigger-wrapper"],n==="minimal"&&ea["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Hc.jsxs)(ze.Trigger,{...s,className:G(ea.trigger,n==="minimal"&&ea["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,Hc.jsx)(ze.Value,{placeholder:i,className:ea["trigger-value"],children:r}),(0,Hc.jsx)(Ke,{className:ea["trigger-caret"],icon:$s,size:18})]})})})});var Hn={};yt(Hn,{Group:()=>hp,GroupLabel:()=>bp,Item:()=>Z7,ItemDescription:()=>ta,ItemLabel:()=>oa,Popup:()=>iD,Portal:()=>Rh,Positioner:()=>kh,Root:()=>aD,Separator:()=>Eh,Trigger:()=>fD});var gD=a(()=>{"use strict";R_();k_();J7();_h();Sh();sD();T_();A_();cD();O_();mD()});function L_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bX(document)),e.__wpStyleRuntime}function hX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${D_}]`))if(o.getAttribute(D_)===t)return!0;return!1}function hD(e,t,o){if(!e.head)return;let n=L_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(hX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(D_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function bX(e){let t=L_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)hD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function xX(e,t){let o=L_();o.styles.set(e,t);for(let n of o.documents.keys())hD(n,e,t)}var D_,V_,bD=a(()=>{"use strict";D_="data-wp-hash";typeof process>"u",xX("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");V_={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function yX(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Ph,Bc,Th,yp,Ih,xD=a(()=>{"use strict";ye();Ph=c(Yr(),1),Bc=c(xe(),1),Th=c($e(),1);et();J1();vh();Lc();m7();bD();yp=c(S(),1);Ih=(0,Bc.forwardRef)(function({className:t,"aria-label":o,placeholder:n=(0,Th.__)("Search"),autoComplete:r="off",...i},s){let l=(0,Bc.useRef)(null),d=(0,Ph.useMergeRefs)([l,s]),[p,f]=(0,Bc.useState)(!1);(0,Ph.useIsomorphicLayoutEffect)(()=>{f(!!l.current?.labels?.length)});let u=()=>{let m=l.current;m&&(m.focus(),yX(m))};return(0,yp.jsx)(qi,{ref:d,type:"search",className:G(V_["search-input"],t),"aria-label":o??(p?void 0:(0,Th.__)("Search")),placeholder:n,autoComplete:r,prefix:(0,yp.jsx)(h_,{}),suffix:(0,yp.jsx)(Fn.Slot,{padding:"minimal",className:V_["clear-slot"],children:(0,yp.jsx)(Ue,{icon:g0,label:(0,Th.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var yD=a(()=>{"use strict";xD()});function H_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vX(document)),e.__wpStyleRuntime}function wX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${F_}]`))if(o.getAttribute(F_)===t)return!0;return!1}function wD(e,t,o){if(!e.head)return;let n=H_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(wX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function vX(e){let t=H_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)wD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function _X(e,t){let o=H_();o.styles.set(e,t);for(let n of o.documents.keys())wD(n,e,t)}var F_,Ki,vD=a(()=>{"use strict";F_="data-wp-hash";typeof process>"u",_X("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');Ki={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var _D,na,Qr,SX,RX,Nh,SD=a(()=>{"use strict";Sv();ye();_D=c(xe(),1),na=c(se(),1);Lr();vD();Qr=c(S(),1),SX=(0,Qr.jsx)(na.SVG,{className:G(Ki.label,Ki["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qr.jsx)(na.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),RX=(0,Qr.jsx)(na.SVG,{className:G(Ki.label,Ki["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qr.jsx)(na.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Nh=(0,_D.forwardRef)(function({className:t,...o},n){return(0,Qr.jsxs)(yd.Root,{ref:n,className:G(co["box-sizing"],Ki.root,t),...o,children:[(0,Qr.jsxs)("span",{className:Ki.labels,children:[SX,RX]}),(0,Qr.jsx)(yd.Thumb,{className:Ki.thumb})]})})});var RD=a(()=>{"use strict";SD()});function j_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kX(document)),e.__wpStyleRuntime}function CX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${B_}]`))if(o.getAttribute(B_)===t)return!0;return!1}function CD(e,t,o){if(!e.head)return;let n=j_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(CX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function kX(e){let t=j_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)CD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function EX(e,t){let o=j_();o.styles.set(e,t);for(let n of o.documents.keys())CD(n,e,t)}var B_,z_,kD=a(()=>{"use strict";B_="data-wp-hash";typeof process>"u",EX("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");z_={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var W_,U_,TX,Ah,ED=a(()=>{"use strict";mr();ye();W_=c(xe(),1);kD();vh();er();U_=c(S(),1),TX=(0,W_.forwardRef)(function({render:t,...o},n){return go({render:t,defaultTagName:"textarea",ref:n,props:o})}),Ah=(0,W_.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,U_.jsx)(qi,{ref:f,className:G(z_.wrapper,t),style:l,render:(0,U_.jsx)(TX,{className:G(Ht.textarea,z_.textarea),rows:s,...p,render:i}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var TD=a(()=>{"use strict";ED()});var Xi=a(()=>{"use strict";z7();vh();Lc();gD();yD();RD();TD()});var PD=a(()=>{"use strict"});function G_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&IX(document)),e.__wpStyleRuntime}function PX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${$_}]`))if(o.getAttribute($_)===t)return!0;return!1}function ID(e,t,o){if(!e.head)return;let n=G_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(PX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute($_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function IX(e){let t=G_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)ID(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function NX(e,t){let o=G_();o.styles.set(e,t);for(let n of o.documents.keys())ID(n,e,t)}var $_,ND,AD=a(()=>{"use strict";$_="data-wp-hash";typeof process>"u",NX("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");ND={root:"df5861c8fb684609__root"}});var MD,ra,wp,OD=a(()=>{"use strict";ye();MD=c(xe(),1);Xi();AD();ra=c(S(),1),wp=(0,MD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ra.jsxs)(Ct.Root,{className:G(ND.root,t),children:[(0,ra.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,ra.jsx)(qi,{ref:l,...s}),n&&(0,ra.jsx)(Ct.Description,{children:n}),r&&(0,ra.jsx)(Ct.Details,{children:r})]})})});var DD=a(()=>{"use strict";OD()});var LD=a(()=>{"use strict"});var VD,FD,vp,q_=a(()=>{"use strict";VD=c(xe(),1);Xi();FD=c(S(),1),vp=(0,VD.forwardRef)(function(t,o){return(0,FD.jsx)(Hn.Item,{ref:o,...t})})});var HD,BD,_p,Y_=a(()=>{"use strict";HD=c(xe(),1);Xi();BD=c(S(),1),_p=(0,HD.forwardRef)(function(t,o){return(0,BD.jsx)(Hn.Trigger,{ref:o,...t})})});var jD,xn,AX,zD,UD=a(()=>{"use strict";mr();jD=c(xe(),1);Xi();q_();Y_();xn=c(S(),1),AX=(0,xn.jsx)(_p,{}),zD=(0,jD.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:f="default",trigger:u,...m},h){let b=go({render:u??AX,ref:h,props:{placeholder:d,size:f}});return(0,xn.jsxs)(Ct.Root,{className:t,children:[(0,xn.jsx)(Ct.Label,{hideFromVision:l,children:r}),(0,xn.jsxs)(Hn.Root,{items:n,...m,children:[b,(0,xn.jsx)(Hn.Popup,{width:p,children:o!==void 0?o:n?.map(v=>(0,xn.jsxs)(vp,{value:v,label:v.label,disabled:v.disabled,children:[(0,xn.jsx)(Hn.ItemLabel,{children:v.label}),v.description?(0,xn.jsx)(Hn.ItemDescription,{children:v.description}):null]},v.value??"null"))})]}),i&&(0,xn.jsx)(Ct.Description,{children:i}),s&&(0,xn.jsx)(Ct.Details,{children:s})]})})});var WD,$D=a(()=>{"use strict";UD();R_();k_();_h();Sh();O_();q_();Y_();_p.displayName="SelectControl.Trigger";hp.displayName="SelectControl.Group";bp.displayName="SelectControl.GroupLabel";vp.displayName="SelectControl.Item";oa.displayName="SelectControl.ItemLabel";ta.displayName="SelectControl.ItemDescription";WD=Object.assign(zD,{Trigger:_p,Group:hp,GroupLabel:bp,Item:vp,ItemLabel:oa,ItemDescription:ta,Separator:Eh})});function X_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&OX(document)),e.__wpStyleRuntime}function MX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${K_}]`))if(o.getAttribute(K_)===t)return!0;return!1}function GD(e,t,o){if(!e.head)return;let n=X_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(MX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(K_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function OX(e){let t=X_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)GD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function DX(e,t){let o=X_();o.styles.set(e,t);for(let n of o.documents.keys())GD(n,e,t)}var K_,Sp,qD=a(()=>{"use strict";K_="data-wp-hash";typeof process>"u",DX("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Sp={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Mh,yn,LX,VX,Z_,YD=a(()=>{"use strict";ye();Mh=c(xe(),1);Xi();wh();qD();yn=c(S(),1),LX=(0,yn.jsx)(hn,{gap:"sm",align:"start"}),VX=({isStack:e,...t})=>e?(0,yn.jsx)(hn,{direction:"column",gap:"xs",...t}):(0,yn.jsx)(Mh.Fragment,{...t}),Z_=(0,Mh.forwardRef)(function({label:t,description:o,details:n,hideLabelFromVision:r,className:i,name:s,...l},d){let p=!!o||!!n;return(0,yn.jsxs)(Ct.Root,{name:s,className:G(Sp.root,i),render:LX,children:[(0,yn.jsx)("div",{className:Sp["switch-wrapper"],children:(0,yn.jsx)(Nh,{ref:d,className:Sp.switch,...l})}),(0,yn.jsxs)(VX,{isStack:p,children:[(0,yn.jsx)(Ct.Label,{variant:"plain",hideFromVision:r,className:Sp.label,children:t}),o&&(0,yn.jsx)(Ct.Description,{children:o}),n&&(0,yn.jsx)(Ct.Details,{children:n})]})]})})});var KD=a(()=>{"use strict";YD()});var XD,ia,J_,ZD=a(()=>{"use strict";XD=c(xe(),1);Xi();ia=c(S(),1),J_=(0,XD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ia.jsxs)(Ct.Root,{className:t,children:[(0,ia.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,ia.jsx)(Ah,{ref:l,...s}),n&&(0,ia.jsx)(Ct.Description,{children:n}),r&&(0,ia.jsx)(Ct.Details,{children:r})]})})});var JD=a(()=>{"use strict";ZD()});var QD=a(()=>{"use strict"});var eL=a(()=>{"use strict"});var tL=a(()=>{"use strict";QD();eL()});var oL=a(()=>{"use strict";Xi();PD();DD();LD();$D();KD();JD();tL()});var nL=a(()=>{"use strict"});var wt=a(()=>{"use strict";Y8();Wv();U8();K8();oL();zi();J1();G1();nL();Fv();wh();Ac();dp()});var At=Ze((E6e,rL)=>{"use strict";rL.exports=window.wp.components});var Oh=Ze((T6e,iL)=>{"use strict";iL.exports=window.wp.commands});var Rp=Ze((P6e,sL)=>{"use strict";sL.exports=window.wp.notices});var Q_=Ze((I6e,aL)=>{"use strict";aL.exports=window.wp.plugins});var cL,jc,Dh=a(()=>{"use strict";cL=c(P(),1),jc=(0,cL.createContext)({})});function dL({title:e,...t}){let o=(0,lL.useMemo)(()=>({title:e}),[e]);return(0,eS.jsx)(fo.Root,{...t,children:(0,eS.jsx)(jc.Provider,{value:o,children:t.children})})}var lL,eS,pL=a(()=>{"use strict";Vi();lL=c(P(),1);Dh();eS=c(S(),1)});var uL,mL,fL,gL=a(()=>{"use strict";uL=c(P(),1);Vi();mL=c(S(),1),fL=(0,uL.forwardRef)(function(t,o){return(0,mL.jsx)(fo.Trigger,{ref:o,...t})})});var yr,Cp=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}yr={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Lh,kp,hL,bL=a(()=>{"use strict";Lh=c(P(),1);ye();Vi();Cp();Dh();kp=c(S(),1),hL=(0,Lh.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,Lh.useContext)(jc);return(0,kp.jsxs)(fo.Portal,{children:[(0,kp.jsx)(fo.Backdrop,{className:yr.backdrop}),(0,kp.jsx)(fo.Popup,{ref:i,className:G(yr.popup,t,o&&yr[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var xL,wL,yL,vL=a(()=>{"use strict";xL=c(P(),1);ye();Cp();wL=c(S(),1),yL=(0,xL.forwardRef)(function({className:t,...o},n){return(0,wL.jsx)("div",{ref:n,className:G(yr.header,t),...o})})});var Vh,SL,_L,RL=a(()=>{"use strict";Vh=c(P(),1);Vi();Cp();Dh();SL=c(S(),1),_L=(0,Vh.forwardRef)(function(t,o){let{title:n}=(0,Vh.useContext)(jc);return(0,SL.jsx)(fo.Title,{ref:o,className:yr.heading,...t,children:n})})});var CL,kL,tS,EL,TL=a(()=>{"use strict";CL=c(P(),1);Vi();et();kL=c($e(),1);wt();tS=c(S(),1),EL=(0,CL.forwardRef)(function(t,o){return(0,tS.jsx)(fo.Close,{ref:o,render:(0,tS.jsx)(Ue,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:b0,label:(0,kL.__)("Close","wpds")})})})});var PL,oS,IL,NL=a(()=>{"use strict";PL=c(P(),1);Vi();wt();oS=c(S(),1),IL=(0,PL.forwardRef)(function({render:t,...o},n){return(0,oS.jsx)(fo.Close,{ref:n,render:(0,oS.jsx)(ho,{render:t}),...o})})});var AL,OL,ML,DL=a(()=>{"use strict";AL=c(P(),1);ye();Cp();OL=c(S(),1),ML=(0,AL.forwardRef)(function({className:t,children:o,...n},r){return(0,OL.jsx)("div",{ref:r,className:G(yr.footer,t),...n,children:o})})});var ei={};yt(ei,{Action:()=>IL,CloseIcon:()=>EL,Footer:()=>ML,Header:()=>yL,Heading:()=>_L,Popup:()=>hL,Root:()=>dL,Trigger:()=>fL});var LL=a(()=>{"use strict";pL();gL();bL();vL();RL();TL();NL();DL()});var VL=a(()=>{"use strict"});var wr,zc=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}wr={"box-sizing":"kgxacW-box-sizing"}});var Fh,nS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Fh={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var FL=a(()=>{"use strict"});var ti,rS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ti={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var HL,BL=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}HL={input:"d-Zr1W-input"}});var oi,iS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}oi={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function zL(){return(0,Hh.useContext)(jL)}function sS({type:e,children:t}){return t==null?null:(0,UL.jsx)(jL.Provider,{value:e,children:t})}var Hh,UL,jL,aS=a(()=>{"use strict";Hh=c(P(),1),UL=c(S(),1),jL=(0,Hh.createContext)(null)});var WL,Ep,$L,GL=a(()=>{"use strict";ye();WL=c(P(),1);zc();iS();aS();Ep=c(S(),1),$L=(0,WL.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Ep.jsxs)("div",{ref:p,className:G(wr["box-sizing"],oi["input-layout"],oi[`is-size-${r}`],n&&oi["is-disabled"],i&&oi["is-borderless"],t),...d,children:[(0,Ep.jsx)(sS,{type:"prefix",children:s}),o,(0,Ep.jsx)(sS,{type:"suffix",children:l})]})})});var qL,YL,cS,KL=a(()=>{"use strict";ye();qL=c(P(),1);iS();aS();YL=c(S(),1),cS=(0,qL.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=zL(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,YL.jsx)("div",{ref:i,className:G(oi["input-layout-slot"],oi[`is-${l}`],o!=="default"&&oi[`is-padding-${o}`],n),...r})});cS.displayName="InputLayout.Slot"});var Bh,jh=a(()=>{"use strict";GL();KL();Bh=Object.assign($L,{Slot:cS})});var XL,lS,dS,ZL=a(()=>{"use strict";Cm();ye();XL=c(P(),1);nS();BL();jh();lS=c(S(),1),dS=(0,XL.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,lS.jsx)(Bh,{className:G(Fh["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,lS.jsx)(md,{ref:l,className:HL.input,...s})})})});var pS=a(()=>{"use strict";ZL()});var JL,QL=a(()=>{"use strict";JL=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var Zi,e3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Zi={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var t3=a(()=>{"use strict"});var zh,o3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}zh={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var n3,BX,Ro,r3=a(()=>{"use strict";n3=c(P(),1);mr();ye();o3();BX=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,Ro=(0,n3.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=G(zh.stack,zh[`is-direction-${t}`],zh[`is-${i}`]),f={"--wp-ui-stack-gap":BX(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return go({render:s,ref:d,props:ot({style:f,className:p},l)})})});var uS=a(()=>{"use strict";r3()});var i3,fS,jX,s3,a3=a(()=>{"use strict";ye();un();i3=c(P(),1);zc();uS();fS=c(S(),1),jX=e=>(0,fS.jsx)(Ro,{...e,direction:"column",gap:2}),s3=(0,i3.forwardRef)(function({className:t,render:o=jX,...n},r){return(0,fS.jsx)(St.Root,{ref:r,className:G(wr["box-sizing"],t),render:o,...n})})});var Tp,mS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Tp={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var c3,d3,l3,p3=a(()=>{"use strict";ye();un();c3=c(P(),1);mS();d3=c(S(),1),l3=(0,c3.forwardRef)(function({className:t,variant:o,...n},r){return(0,d3.jsx)(St.Label,{ref:r,className:G(Tp.label,o&&Tp[`is-${o}`],t),...n})})});var u3,m3,f3,g3=a(()=>{"use strict";ye();un();u3=c(P(),1);mS();m3=c(S(),1),f3=(0,u3.forwardRef)(function({className:t,...o},n){return(0,m3.jsx)(St.Description,{ref:n,className:G(Tp.description,t),...o})})});var h3=a(()=>{"use strict"});var b3=a(()=>{"use strict"});var x3=a(()=>{"use strict"});var y3,w3,uOe,v3=a(()=>{"use strict";av();y3=c(P(),1),w3=c(S(),1),uOe=(0,y3.forwardRef)(function(t,o){return(0,w3.jsx)(sv,{ref:o,...t})})});var _3,Pp,S3,R3=a(()=>{"use strict";mo();ye();_3=c(P(),1);et();wt();rS();zc();Pp=c(S(),1),S3=(0,_3.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,Pp.jsxs)(ze.Item,{className:G(wr["box-sizing"],ti.item,ti["is-default"],ti[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,Pp.jsx)(Ke,{icon:Ad,className:G(ti["item-indicator-icon"]),size:n==="small"?20:24}),(0,Pp.jsx)(ze.ItemText,{children:r})]})})});var C3,k3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}C3={positioner:"wLaC4W-positioner"}});var E3,T3,sa,P3,I3=a(()=>{"use strict";mo();ye();E3=c(P(),1),T3=c(Ra(),1);rS();zc();k3();QL();sa=c(S(),1),P3=(0,E3.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,sa.jsx)(ze.Portal,{children:(0,sa.jsx)(ze.Positioner,{...JL,alignItemWithTrigger:!1,style:n,className:G(wr["box-sizing"],C3.positioner,t),children:(0,sa.jsx)(T3.ThemeProvider,{children:(0,sa.jsx)(ze.Popup,{ref:i,className:ti.popup,...r,children:(0,sa.jsx)(ze.List,{className:ti.list,children:(0,sa.jsx)("div",{className:ti["list-scrollable-container"],children:o})})})})})})})});function N3(e){return(0,A3.jsx)(ze.Root,{...e})}var A3,M3=a(()=>{"use strict";mo();A3=c(S(),1)});var O3,Uc,D3,L3=a(()=>{"use strict";mo();ye();O3=c(P(),1);et();wt();nS();e3();jh();Uc=c(S(),1),D3=(0,O3.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,Uc.jsx)(Bh,{className:G(Fh["outset-ring--focus-within-except-active"],Zi["trigger-wrapper"],n==="minimal"&&Zi["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Uc.jsxs)(ze.Trigger,{...i,className:G(Zi.trigger,n==="minimal"&&Zi["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,Uc.jsx)(ze.Value,{className:l=>G(Zi["trigger-value"],l.value===""&&Zi["is-placeholder"]),children:r}),(0,Uc.jsx)(Ke,{className:Zi["trigger-caret"],icon:$s,size:18})]})})})});var Ji={};yt(Ji,{Item:()=>S3,Popup:()=>P3,Root:()=>N3,Trigger:()=>D3});var V3=a(()=>{"use strict";R3();I3();M3();L3()});var gS,F3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}gS={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Uh,hS,WX,YOe,H3=a(()=>{"use strict";ye();Uh=c(P(),1);mr();F3();pS();hS=c(S(),1),WX=(e,t)=>function(n){return typeof e=="function"?e(ot(n,t)):(0,Uh.cloneElement)(e,ot(n,t))},YOe=(0,Uh.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,hS.jsx)(dS,{className:G(gS.wrapper,t),style:l,render:WX(i||(u=>(0,hS.jsx)("textarea",{...u})),{className:gS.textarea,ref:f,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var Wh=a(()=>{"use strict";FL();t3();h3();b3();pS();jh();x3();v3();V3();H3()});var B3=a(()=>{"use strict"});function j3({className:e,label:t,description:o,children:n}){return(0,Ip.jsxs)(s3,{className:e,children:[(0,Ip.jsx)(l3,{children:t}),n,o&&(0,Ip.jsx)(f3,{children:o})]})}var Ip,z3=a(()=>{"use strict";a3();p3();g3();Ip=c(S(),1)});var U3=a(()=>{"use strict"});var W3=a(()=>{"use strict"});var $h,bS,$3,xS=a(()=>{"use strict";$h=c(P(),1),bS=(0,$h.createContext)(void 0),$3=()=>(0,$h.useContext)(bS)});var G3,q3,Np,yS=a(()=>{"use strict";G3=c(P(),1);Wh();xS();q3=c(S(),1),Np=(0,G3.forwardRef)(function({size:t,...o},n){let r=$3(),i=t??r;return(0,q3.jsx)(Ji.Item,{size:i,ref:n,...o})})});var Y3,Qi,K3,X3=a(()=>{"use strict";Y3=c(P(),1);Wh();z3();xS();yS();Qi=c(S(),1),K3=(0,Y3.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,Qi.jsx)(j3,{className:t,label:r,description:i,children:(0,Qi.jsxs)(Ji.Root,{items:n,inputRef:p,...d,children:[(0,Qi.jsx)(Ji.Trigger,{size:s,children:l}),(0,Qi.jsx)(Ji.Popup,{children:(0,Qi.jsx)(bS.Provider,{value:s,children:o||n?.map(f=>(0,Qi.jsx)(Np,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var v8e,Z3=a(()=>{"use strict";X3();yS();Np.displayName="SelectControl.Item";v8e=Object.assign(K3,{Item:Np})});var J3=a(()=>{"use strict"});var Q3=a(()=>{"use strict";Wh();B3();U3();W3();Z3();J3()});var eV=a(()=>{"use strict"});var wS,tV=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}wS={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var oV,nV,Ap,rV,iV=a(()=>{"use strict";oV=c(P(),1);ye();Vn();nV=c(Ra(),1);zc();tV();Ap=c(S(),1),rV=(0,oV.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,Ap.jsx)(Rt.Portal,{children:(0,Ap.jsx)(Rt.Positioner,{align:t,side:o,sideOffset:n,style:s,className:G(wr["box-sizing"],i,wS.positioner),children:(0,Ap.jsx)(nV.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Ap.jsx)(Rt.Popup,{ref:d,className:wS.popup,...l,children:r})})})})})});var sV,cV,aV,lV=a(()=>{"use strict";sV=c(P(),1);Vn();cV=c(S(),1),aV=(0,sV.forwardRef)(function({children:t,...o},n){return(0,cV.jsx)(Rt.Trigger,{ref:n,...o,children:t})})});function dV(e){return(0,pV.jsx)(Rt.Root,{...e})}var pV,uV=a(()=>{"use strict";Vn();pV=c(S(),1)});function fV({children:e,...t}){return(0,mV.jsx)(Rt.Provider,{...t,children:e})}var mV,gV=a(()=>{"use strict";Vn();mV=c(S(),1)});var aa={};yt(aa,{Popup:()=>rV,Provider:()=>fV,Root:()=>dV,Trigger:()=>aV});var hV=a(()=>{"use strict";iV();lV();uV();gV()});var es=a(()=>{"use strict";LL();VL();Q3();uS();eV();hV()});function GX(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function qX(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function YX(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function KX(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function XX(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function ZX(e=bV,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...bV,...t.context}}return e}function JX(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function QX(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function eZ(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var xV,bV,yV,wV=a(()=>{"use strict";xV=c(Be(),1);bV={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};yV=(0,xV.combineReducers)({routes:GX,menuItems:qX,metaMenuItems:YX,dashboardWidgetTypes:KX,dashboardDefaultLayout:XX,dashboardContext:ZX,nudges:JX,dashboardNotices:QX,modals:eZ})});var vS={};yt(vS,{registerDashboardNotice:()=>pZ,registerMenuItem:()=>nZ,registerModal:()=>gZ,registerRoute:()=>tZ,registerSiteHubHelpMenuItem:()=>rZ,setDashboardContext:()=>lZ,setDashboardDefaultLayout:()=>mZ,setDashboardWidgetTypes:()=>cZ,setNudges:()=>dZ,unregisterDashboardNotice:()=>uZ,unregisterMenuItem:()=>sZ,unregisterModal:()=>hZ,unregisterRoute:()=>oZ,unregisterSiteHubHelpMenuItem:()=>iZ,updateDashboardNotice:()=>fZ,updateMenuItem:()=>aZ});function tZ(e){return{type:"REGISTER_ROUTE",route:e}}function oZ(e){return{type:"UNREGISTER_ROUTE",path:e}}function nZ(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function rZ(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function iZ(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function sZ(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function aZ(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function cZ(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function lZ(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function dZ(e){return{type:"SET_NUDGES",nudges:e}}function pZ(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function uZ(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function fZ(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function mZ(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function gZ(e){return{type:"REGISTER_MODAL",modal:e}}function hZ(e){return{type:"UNREGISTER_MODAL",id:e}}var vV=a(()=>{"use strict"});function _V(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var SV=a(()=>{"use strict"});var _S={};yt(_S,{getCurrentNudge:()=>SZ,getDashboardContext:()=>wZ,getDashboardDefaultLayout:()=>vZ,getDashboardNotices:()=>TZ,getDashboardWidgetTypes:()=>yZ,getMenuItems:()=>xZ,getMetaMenuItems:()=>kZ,getModals:()=>PZ,getNudgeByType:()=>RZ,getNudges:()=>_Z,getRoutes:()=>bZ,getSettingsRoute:()=>EZ});function bZ(e){return e.routes}function xZ(e){return e.menuItems}function yZ(e){return e.dashboardWidgetTypes}function wZ(e){return e.dashboardContext}function vZ(e){return e.dashboardDefaultLayout}function _Z(e){return e.nudges}function SZ(e){return e.nudges[0]??null}function RZ(e,t){return e.nudges?.find(n=>n.type===t)??null}function EZ(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function TZ(e){return e.dashboardNotices}function PZ(e){return e.modals}var RV,CZ,kZ,CV=a(()=>{"use strict";RV=c(Be(),1);SV();CZ=[],kZ=(0,RV.createSelector)((e,t)=>_V(e.metaMenuItems).find(({id:r})=>r===t)?.children??CZ,e=>[e.metaMenuItems])});var Gh,IZ,NZ,ke,Ko=a(()=>{"use strict";Gh=c(Be(),1);wV();vV();CV();IZ="spacepress-admin",NZ={reducer:yV,actions:vS,selectors:_S},ke=(0,Gh.createReduxStore)(IZ,NZ);(0,Gh.register)(ke)});var KV=Ze((K7e,YV)=>{"use strict";YV.exports=window.wp.htmlEntities});var ZV=Ze((X7e,XV)=>{"use strict";XV.exports=window.wp.keycodes});function PS(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(JV);for(let n of Object.values(JV)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function IS(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function QV(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function ri(e,t,o=4.5){let n=QV(IS(e,t)),r=QV(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function eF(e){let t=PS();if(!t){e();return}let o=!1;for(let u of["primary","destructive"]){let m=t[u+"-fg"],h=t[u];((h[3]??1)<1||!ri(m,h)||!ri(m,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(o=!0))}let n=o?PS():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=u=>["field","muted","muted-hover"].filter(m=>r.some(h=>{let b=IS(u[m],h);return!ri(u.fg,b)||!ri(u["muted-fg"],b)})),s=i(n),l=u=>r.every(m=>ri(u["muted-fg"],m)),d=r.every(u=>(u[3]??1)===1&&ri(n.fg,u)&&ri(n.ring,u,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let u=PS();d=!!u&&l(u)&&!i(u).length}let p=u=>r.every(m=>{let h=n[u+"-text"];return ri(h,m)&&ri(h,IS(n[u+"-soft"],m))}),f=!p("destructive");f&&e("destructive-text","destructive-soft"),(!d||!p("warning")||f&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var JV,tF=a(()=>{"use strict";JV={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as GZ,setHostThemeColorSettings as qZ}from"@spacepress-admin/admin-toolkit";function Bn(){return ns}function qc(e){return`${e.pathname}${e.search}${e.hash}`}function nF(e){return e==="light"||e==="dark"?e:void 0}function KZ(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function rF(e,t){AS=e,qZ(e?GZ[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;NS.delete(i)&&o.style.removeProperty(i)};for(let r of oF){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;KZ(s)?(o.style.setProperty(i,s),NS.add(i)):n(r)}NS.size&&eF((...r)=>{for(let i of r.length?r:oF)n(i)})}function MS(){let e=new URLSearchParams;return ns&&(e.set("embed","1"),AS&&e.set("theme",AS)),e}function sF(e){if(!ns)return e;let t=new URL(e,window.location.origin);for(let[o,n]of MS())t.searchParams.set(o,n);return qc(t)}function OS(e){let t=new URL(e,window.location.origin);for(let o of YZ)t.searchParams.delete(o);return qc(t)}function DS(e){window.parent!==window&&window.parent.postMessage(e,"*")}function aF(e){ns&&(DS({type:iF?"spacepress:route":"spacepress:ready",route:e}),iF=!0)}function cF(e){ns&&DS({type:"spacepress:title",title:e})}function lF(e){ns&&DS({type:"spacepress:dirty",dirty:e})}function dF(e){ns=e.embed===!0,ns&&(document.documentElement.classList.add("is-embedded"),rF(nF(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=nF(n);i&&rF(i,r)}))}var YZ,oF,ns,AS,NS,iF,ii=a(()=>{"use strict";tF();YZ=["embed","theme"],oF=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],ns=!1,NS=new Set;iF=!1});function uF(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function XZ(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function fF(e){let t=uF();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=XZ(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}pF=t}function Dp(){return pF??uF()}var pF,Lp=a(()=>{"use strict"});function VS(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function hF(e){try{return decodeURIComponent(e)}catch{return e}}function QZ(e,t){let o=VS(hF(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function eJ(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=Dp();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function bF(e){return eJ().some(t=>QZ(e,t))}function FS(e){return e&&typeof e=="object"?e:{}}function Vp(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>ZZ||!t.startsWith("/")||t.startsWith("//")||mF.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(JZ.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return gF.test(o)||gF.test(n)||mF.test(n)||bF(VS(n))?null:t}function tJ(e){let t=new URLSearchParams(e),o=Vp(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return Vp(r.searchParams.get("return"))}catch{return null}return null}function oJ(){return Vp(FS(window.history.state)[LS])}function eb(e,t=Yc){return t?{...FS(e),[LS]:t}:e}function nJ(e=Yc){if(e)try{let t=window.history.state;if(FS(t)[LS]===e)return;window.history.replaceState(eb(t,e),"")}catch{}}function xF(e={}){if(Bn()){Yc=null;return}let t=Vp(e.return_path)??tJ(window.location.search);if(t){Yc=t,nJ(t);return}Yc=oJ()}function la(){return Yc}function HS(e,t){let o=e??"/",n=Vp(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=VS(hF(i.pathname));return bF(s)?o:i.href}catch{return o}}function BS(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),qc(t)):e}var LS,ZZ,mF,JZ,gF,Yc,Fp=a(()=>{"use strict";ii();Lp();LS="spAdminReturnPath",ZZ=1024,mF=/[\\\x00-\x20\x7f]/,JZ=/%(?![0-9a-fA-F]{2})/,gF=/(?:^|\/)\.\.(?:\/|$)/,Yc=null});function EJ(e){return YS.add(e),()=>YS.delete(e)}function ab(){return(0,FF.useSyncExternalStore)(EJ,()=>as)}function Bp(e){as&&window.parent.postMessage({type:"spacepress:navigate",action:e},as.origin)}function KS(e){as&&window.parent.postMessage({type:"spacepress:editor",active:e},as.origin)}function HF(e){if(!Bn()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){as={origin:o.origin,compact:n.compact};for(let r of YS)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&as?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),as=void 0}}var FF,as,YS,XS=a(()=>{"use strict";FF=c(P(),1);ii();YS=new Set});var jp=Ze((lLe,$F)=>{"use strict";$F.exports=window.wp.hooks});var ci=Ze((hLe,YF)=>{"use strict";YF.exports=window.wp.editor});var XF=Ze((bLe,KF)=>{"use strict";KF.exports=window.wp.mediaUtils});var ZF=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as GJ,viewToQuery as qJ}from"@spacepress-admin/admin-toolkit";function YJ(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function JJ({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,pb.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,Xo.useState)(e),f=(0,ub.useRegistry)(),{record:u,hasResolved:m}=(0,ga.useEntityRecord)("root","postType",t),h=(0,ub.useSelect)(O=>O(ga.store).canUser("create",{kind:"postType",name:t}),[t]),[b,v]=(0,Xo.useState)();(0,Xo.useEffect)(()=>{if(m&&!b){let O=u?.default_view??JF;v({...O,type:"pickerGrid",layout:{}})}},[u?.default_view,m,b]);let g=(0,Xo.useMemo)(()=>b?qJ(b,t):{},[t,b]),x=(0,Xo.useMemo)(()=>({...g,...o}),[g,o]),{isLoading:y,fields:C}=s({postType:t}),{records:w,totalItems:_,totalPages:R,hasResolved:k}=XJ("postType",t,x,{enabled:m&&!!b}),E=(0,Xo.useMemo)(()=>[{id:"select",label:(0,pb.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let O={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},$=await f.resolveSelect(ga.store).getEntityRecords("postType",t,O),A=r?$:$?.[0];A&&n(A)},supportsBulk:!!r}],[r,n,f,d,t,o]),N=(0,Xo.useCallback)(O=>{m&&v(O)},[v,m]);return(0,cs.jsxs)(cs.Fragment,{children:[h&&u&&"import_handler"in u&&(0,cs.jsx)(QF.DropZone,{onFilesDrop:O=>{let M=O,$=o?.media_type;if($){let A=Array.isArray($)?$:$.split(",");M=O.filter(L=>A.some(I=>L.type===I||L.type.startsWith(I.replace("*",""))))}M.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(A=>{YJ(A)&&A.default(f,M)}).catch(A=>{console.error("Error loading import handler:",A)})},label:(0,pb.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,cs.jsx)(l,{data:w??[],fields:C,view:b??JF,actions:E,defaultLayouts:{pickerGrid:{}},onChangeView:N,isLoading:!m||!k||y,paginationInfo:{totalItems:_??0,totalPages:R??0},selection:d,onChangeSelection:p,getItemId:ZJ,itemListLabel:i})]})}var Xo,ga,pb,QF,ub,cs,KJ,XJ,ZJ,JF,QJ,eH,tH=a(()=>{"use strict";Xo=c(P(),1),ga=c(Jt(),1),pb=c($e(),1),QF=c(At(),1),ub=c(Be(),1);ZF();cs=c(S(),1);KJ=GJ(ga.privateApis),XJ=KJ.useEntityRecordsWithPermissions,ZJ=e=>e.id.toString(),JF={type:"pickerGrid",page:1,search:""};QJ=(0,Xo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,cs.jsx)(JJ,{...n,usePostFields:e,DataViewsPicker:t})}}}),eH=QJ});var oH=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function sR({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,fb.useState)(!1),l=(0,aH.useRegistry)(),d=(0,fb.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,Sr.jsxs)(Sr.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,Sr.jsx)(Qc.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,zp.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,Sr.jsx)(Qc.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let f=p.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(l,u)).catch(m=>{let h=m instanceof Error&&m.message?m.message:(0,zp.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(cH.store).createErrorNotice(h,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,Sr.jsx)(Qc.Button,{icon:w1,onClick:p,children:(0,zp.__)("Upload","spacepress-admin")})}),children:(0,Sr.jsx)(rH.Suspense,{fallback:null,children:(0,Sr.jsx)(eH,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map(nH):nH(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,zp.__)("Media list","spacepress-admin")})})})]})}var rH,iH,Qc,fb,sH,zp,aH,cH,Sr,eQ,nH,mb=a(()=>{"use strict";rH=c(P(),1),iH=c(jp(),1),Qc=c(At(),1),fb=c(xe(),1),sH=c(XF(),1),zp=c($e(),1);et();aH=c(Be(),1),cH=c(Rp(),1);tH();oH();Sr=c(S(),1),eQ=e=>({...(0,sH.transformAttachment)(e),type:e.media_type}),nH=e=>eQ(e);(0,iH.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>sR,10)});import{useEntityValidity as tQ}from"@spacepress-admin/admin-toolkit";import{useParams as lH}from"@wordpress/route";function oQ(){let e=lH({from:"/collections/$collection/$slug",shouldThrow:!1}),t=lH({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,el.useSelect)(i=>{let s=i(Up.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,ha.jsx)(Rr.Suspense,{fallback:null,children:(0,ha.jsx)(rQ,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function nQ({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:f,collectionSpec:u,defaults:m,fromNative:h,toNative:b,useLoad:v,object:g,map:x}=r,[y]=(0,Rr.useState)(()=>new i),{setIsEntityValid:C}=tQ(),{lockPostSaving:w,unlockPostSaving:_,lockPostAutosaving:R,unlockPostAutosaving:k}=(0,el.useDispatch)(Up.store),E=v(()=>u(e),[e]),{base:N,edited:O,pending:M}=(0,el.useSelect)(B=>{let V=B(aR.store);return{base:V.getEntityRecord("postType",t,o),edited:V.getEditedEntityRecord("postType",t,o),pending:V.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:$}=(0,el.useDispatch)(aR.store),{record:A,values:L,omit:I}=(0,Rr.useMemo)(()=>{let B=N&&O&&{...O,meta:{...x(g(N).meta??{}),...x(g(O).meta??{})}},V=E.kind==="ready"&&B?h(E.value,B):void 0;if(!n&&E.kind==="ready"&&V){let{role:Y}=f(),W=m(E.value.columns,F=>p(F.create,Y)),Q=h(E.value,M??{});for(let[F,U]of Object.entries(W))V[F]==null&&!(F in Q)&&(V[F]=U)}let H=E.kind==="ready"?[E.value.primaryKey,E.value.title??"",E.value.content??"",E.value.slug??"","status","publishedAt"]:[];return{record:B,values:V,omit:H}},[E,N,O,M,n,p,f,m,h,x,g]),D=l(E.kind==="ready"&&L?{fields:E.value.columns,values:L,objects:y,omit:I,editing:n}:void 0),X=D.valid;return(0,Rr.useEffect)(()=>{let B=`spacepress-fields:${e}/${o}`;return C(X),X||(w(B),R(B)),()=>{_(B),k(B),C(!0)}},[X,e,o,C,w,_,R,k]),A?(0,ha.jsx)(Up.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:E.kind!=="ready"?(0,ha.jsx)(d,{state:E}):(0,ha.jsx)(s,{fields:E.value.columns,editing:n,values:L??{},objects:y,jsonDrafts:D,omit:I,onChange:(B,V)=>{let H=b(E.value,{[B]:V});$("postType",t,o,{...H,...H.meta?{meta:{...x(g(M??{}).meta??{}),...g(H.meta??{})}}:{}})}})}):null}var Rr,dH,Up,el,aR,ha,rQ,pH=a(()=>{"use strict";Rr=c(P(),1),dH=c(Q_(),1),Up=c(ci(),1),el=c(Be(),1),aR=c(Jt(),1),ha=c(S(),1);rQ=(0,Rr.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,ha.jsx)(nQ,{...o,collection:n,schemaMod:e})}}});(0,dH.registerPlugin)("spacepress-admin-content-fields",{render:oQ})});import{unlock as iQ}from"@spacepress-admin/admin-toolkit";var uH,fH=a(()=>{"use strict";uH=c(jp(),1);(0,uH.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=iQ(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});var li=a(()=>{"use strict"});var aQ,LLe,ls=a(()=>{"use strict";li();aQ=new Map([["published","publish"],["scheduled","future"]]),LLe=new Map([...aQ].map(([e,t])=>[t,e]))});var hH,cQ,ds=a(()=>{"use strict";hH=c(S(),1),cQ=c(P(),1)});var bH,tl,jLe,ba=a(()=>{"use strict";bH=c(S(),1),tl=c(P(),1);ls();ds();jLe=(0,tl.createContext)(null)});function Wt(e,t="default",o){return{...lQ[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",o].filter(Boolean).join(" ")}}var lQ,Un=a(()=>{"use strict";lQ={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var xH,yH,$Le,dR=a(()=>{"use strict";xH=c(S(),1),yH=c(P(),1);Un();$Le=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var uR,di,t3e,fR=a(()=>{"use strict";uR=c(S(),1),di=c(P(),1);Un();ls();li();ba();dR();ds();t3e=(0,di.createContext)(null)});function mR(e,t){return t?t.kind==="text"?pi(e).trim()?[pi(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(o=>mR(o,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([o,n])=>mR(e[o],n)):[]:[]}function vH(e,t,o,n){let r=e.map(s=>({title:s.some(l=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[l]?.label??"")),text:s.flatMap(l=>mR(o[l],t[l])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r[0];return{title:i?.text??`Section ${n+1}`,summary:r.find(s=>s!==i)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function mQ({path:e,field:t,value:o,...n}){let{onChange:r,createItem:i,activePath:s}=n,l=Array.isArray(o)?o:[],d=t.item??{kind:"text"},p=u=>{let m=l.slice();u(m),r(e,m)},f=(u,m)=>p(h=>h.splice(m,0,...h.splice(u,1)));return(0,Se.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Se.jsx)("legend",{children:t.label}),l.map((u,m)=>{let h=`${e}.${m}`,b=`${t.label??"Item"} ${m+1}`,v=s===h||s?.startsWith(h+".");return(0,Se.jsxs)("div",{className:"sp-ui-content-item","data-active":v||void 0,children:[(0,Se.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Se.jsx)("span",{children:m+1}),(0,Se.jsx)(Ue,{...Wt("ghost","compact"),icon:xc,label:`Move ${b} up`,disabled:m===0,onClick:()=>f(m,m-1)}),(0,Se.jsx)(Ue,{...Wt("ghost","compact"),icon:bc,label:`Move ${b} down`,disabled:m===l.length-1,onClick:()=>f(m,m+1)}),(0,Se.jsx)(Ue,{...Wt("ghost","compact"),icon:Ld,label:`Duplicate ${b}`,onClick:()=>p(g=>g.splice(m+1,0,structuredClone(u)))}),(0,Se.jsx)(Ue,{...Wt("ghost","compact"),icon:b1,label:`Remove ${b}`,disabled:l.length<=(t.minItems??0),onClick:()=>p(g=>g.splice(m,1))})]}),(0,Se.jsx)(gR,{...n,path:h,field:{...d,label:d.label||b},value:u,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,Se.jsxs)(ho,{...Wt("secondary","compact"),onClick:()=>p(u=>u.push(i(d))),children:[(0,Se.jsx)(ho.Icon,{icon:o1})," Add"]})]})}function gR({path:e,field:t,value:o,required:n,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:l,activePath:d}=i,p=t.label||e,f={label:p,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Se.jsx)(mQ,{...i,path:e,field:t,value:o});case"object":return(0,Se.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":p,children:Object.entries(t.fields??{}).map(([u,m])=>(0,Se.jsx)(gR,{...i,path:`${e}.${u}`,field:{...m,label:m.label||u},value:o?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,Se.jsx)(Z_,{label:p,checked:!!o,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(b=>({label:b,value:b})),m=n?u:[{label:"Not set",value:null},...u],h=pi(o)||(n?t.options?.[0]:null)||null;return(0,Se.jsx)(WD,{...f,items:m,value:m.find(b=>b.value===h)??null,onValueChange:b=>s(e,b?.value??void 0)})}case"media":return(0,Se.jsxs)("div",{className:"sp-ui-content-media",children:[l({value:pi(o),label:p,onSelect:u=>s(e,u)}),(0,Se.jsx)(wp,{...f,label:`${p} address`,value:pi(o),onValueChange:u=>s(e,u)})]});case"number":return(0,Se.jsx)(wp,{...f,type:"number",value:pi(o),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,Se.jsx)(wp,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:pi(o),onValueChange:u=>s(e,u)});default:return(0,Se.jsx)(J_,{...f,rows:1,value:pi(o),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function gQ({keys:e,label:t,values:o,onChange:n,activePath:r}){let i=(0,Oo.useId)();return(0,Se.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Se.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,Se.jsx)(Fn,{role:"group","aria-labelledby":i,children:(0,Se.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,l)=>(0,Se.jsx)("textarea",{rows:1,value:pi(o[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${l+1} of ${e.length}`,onChange:d=>n(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function hQ({keys:e,fields:t,values:o,required:n,...r}){let i=e.filter(l=>t[l]?.kind==="text"&&!/ alt$/i.test(t[l]?.label??"")),s=i.length>1;return(0,Se.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Se.jsx)(gQ,{...r,keys:i,values:o,label:t[i[0]]?.label??"Text"}),e.filter(l=>t[l]&&!(s&&i.includes(l))).map(l=>(0,Se.jsx)(gR,{...r,path:l,field:t[l],value:o[l],required:n?.includes(l)},l))]})}function _H({fields:e,sections:t,required:o,values:n,active:r,onChange:i,onReveal:s,createItem:l,renderMedia:d}){let p=(0,Oo.useMemo)(()=>{let R=(t??[]).map(N=>N.map(O=>O.filter(M=>e[M])).filter(O=>O.length)).filter(N=>N.length),k=new Set(R.flat(2)),E=Object.keys(e).filter(N=>!k.has(N)).map(N=>[N]);return E.length?[...R,E]:R},[e,t]),[f,u]=(0,Oo.useState)(null),[m,h]=(0,Oo.useState)(""),b=(0,Oo.useRef)(null),v=(0,Oo.useRef)(null),g=p.length<2,x=g?0:f;if((0,Oo.useEffect)(()=>{r?.path===null&&u(null);let R=r?.path;if(!R)return;let k=p.findIndex(E=>E.flat().includes(fQ(R)));k>=0&&u(k)},[r,p]),(0,Oo.useEffect)(()=>{r&&b.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[r,x]),(0,Oo.useEffect)(()=>{v.current&&(b.current?.querySelector(v.current)?.focus(),v.current=null)},[x]),!p.length)return null;let y={onChange:i,createItem:l,renderMedia:d,activePath:r?.path??void 0},C=(0,Se.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:r?.path===null&&"The text you selected is set in the page's code."});function w(R){u(R),s?.(p[R].flat())}if(x===null||!p[x]){let R=m.trim().toLowerCase(),k=p.map((E,N)=>({index:N,...vH(E,e,n,N)})).filter(E=>E.search.includes(R));return(0,Se.jsxs)("div",{ref:b,className:"sp-ui-content",children:[C,p.length>8&&(0,Se.jsx)(Ih,{"aria-label":"Search page content",placeholder:"Search",value:m,onValueChange:h}),(0,Se.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:k.map(E=>(0,Se.jsx)("li",{children:(0,Se.jsxs)("button",{type:"button","data-section":E.index,onClick:()=>{v.current="h2",w(E.index)},children:[(0,Se.jsx)("span",{children:E.title}),E.summary&&(0,Se.jsx)("small",{children:E.summary})]})},E.index))}),!k.length&&(0,Se.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let _=p[x];return(0,Se.jsxs)("div",{ref:b,className:"sp-ui-content",children:[C,!g&&(0,Se.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Se.jsx)(Ue,{...Wt("ghost","compact"),icon:Gs,label:"All sections",onClick:()=>{v.current=`[data-section="${x}"]`,u(null)}}),(0,Se.jsx)("h2",{tabIndex:-1,children:vH(_,e,n,x).title}),(0,Se.jsx)(Ue,{...Wt("ghost","compact"),icon:xc,label:"Previous section",disabled:x===0,onClick:()=>w(x-1)}),(0,Se.jsx)(Ue,{...Wt("ghost","compact"),icon:bc,label:"Next section",disabled:x===p.length-1,onClick:()=>w(x+1)})]}),(0,Se.jsx)("div",{className:"sp-ui-content-fields",children:_.map(R=>(0,Se.jsx)(hQ,{...y,keys:R,fields:e,values:n,required:o},R[0]))},x)]})}var Se,Oo,fQ,pi,SH=a(()=>{"use strict";Se=c(S(),1);wt();et();Oo=c(P(),1);Un();fQ=e=>e.split(".")[0],pi=e=>typeof e=="string"||typeof e=="number"?String(e):""});var hR,Gp,bb=a(()=>{"use strict";hR=c(S(),1),Gp=c(P(),1);Un();ls();li();dR();fR();ba();ds()});var bR=a(()=>{"use strict";li()});var xR,qp,A3e,kH=a(()=>{"use strict";xR=c(S(),1),qp=c(P(),1);Un();bR();ls();li();ba();ds();A3e=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var yR,kQ,wR=a(()=>{"use strict";yR=c(S(),1),kQ=c(P(),1);ls();li();bb();Un();bR();ba();ds()});var vR,xb,EH=a(()=>{"use strict";vR=c(S(),1),xb=c(P(),1);Un();ls();li();bb();wR();ba();ds()});var TH,PH=a(()=>{"use strict";TH=c(S(),1);Un();ds()});var IH,NH=a(()=>{"use strict";IH=c(S(),1);Un()});var AH=a(()=>{"use strict";li();ls();ba();Un();fR();SH();bb();kH();EH();wR();PH();NH()});var xa=Ze((vVe,MH)=>{"use strict";MH.exports=window.wp.blockEditor});var wb,_R,yb,OH,DH,Cr,EQ,LH=a(()=>{"use strict";AH();wb=c(xa(),1),_R=c(jp(),1),yb=c($e(),1),OH=c(Be(),1),DH=c(ci(),1);wt();Cr=c(S(),1),EQ=({value:e,onSelect:t})=>(0,Cr.jsxs)(Cr.Fragment,{children:[e&&(0,Cr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,Cr.jsx)(wb.MediaUploadCheck,{children:(0,Cr.jsx)(wb.MediaUpload,{allowedTypes:["image"],onSelect:o=>t(o.url),render:({open:o})=>(0,Cr.jsx)(ho,{...Wt("secondary","compact"),onClick:o,children:e?(0,yb.__)("Replace image","spacepress-admin"):(0,yb.__)("Choose image","spacepress-admin")})})})]});(0,_R.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,OH.select)(DH.store).getCurrentPostType()==="sp_tsx_page"?(0,yb.__)("Content","spacepress-admin"):e);(0,_R.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,Cr.jsx)(_H,{...t,renderMedia:EQ}))});function VH(e,t){for(let o of["fill","stroke"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n==="none"?"none":"currentColor")}for(let o of["stroke-width","stroke-linecap","stroke-linejoin"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n)}}function TQ(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill","currentColor"),VH(t,n);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),VH(r,i),n.append(i)}return n}function vb(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function jH(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return TQ(e,o);if(!BH.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=vb(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=jH(e,s);l&&r.append(l)}return r}function zH(e){return Array.from(e.attributes).filter(({name:t})=>PQ.test(t))}function FH(e,t,o=!0){let n=new Set,r=new Map;for(let d of t)for(let{name:p,value:f}of zH(d))p==="class"?d.classList.forEach(u=>n.add(u)):p.startsWith("data-")&&!e.hasAttribute(p)&&r.set(p,f);let i=Array.from(n).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,p)=>e.setAttribute(p,d)),o&&(e.dataset.spNested="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((d,p)=>e.removeAttribute(p)),delete e.dataset.spNested}}function SR(e,t){let o=[];for(let n=e.parentElement;n&&n!==t;n=n.parentElement)o.unshift(n);return o}function HH(e,t,o){let n=null,r;function i(){if(n&&e.contains(n))return;let l=e.querySelector(t);l&&(r?.(),n=l,r=o(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function RR(e,t,o){let n=e.ownerDocument,r=e.contains(n.activeElement)?n.activeElement:null,i=n.getSelection(),{anchorNode:s,anchorOffset:l=0,focusNode:d,focusOffset:p=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,o):t.insertBefore(e,o),r&&n.hasFocus()&&n.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,l,d,p)}function IQ(e,t){let{removeChild:o,insertBefore:n}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):o.call(this,r)},e.insertBefore=function(r,i){return n.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function NQ(e,t,o){let n=e.createElement("template");n.innerHTML=t;let r=n.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),l=new Set;for(let p=r[0].parentElement;p;p=p.parentElement)l.add(p);function d(p,f){for(let u of Array.from(p.childNodes))if(u===r[0])f.append(s);else if(l.has(u)){let m=u,h=e.createElement(BH.has(m.localName)?m.localName:"div");for(let{name:b,value:v}of zH(m))h.setAttribute(b,v);f.append(h),d(m,h)}else if(!o){let m=jH(e,u);m&&f.append(m)}}return d(n.content,i),{root:i,page:s}}function AQ(e,t,o,n){let r=e.ownerDocument,i=NQ(r,t,o);if(!i)return;let{root:s,page:l}=i,d=[l],p=s.querySelectorAll("h1[data-sp-title]"),f=p.length===1?p[0]:null,u=r.createElement("div");u.hidden=!0,f?f.replaceWith(u):l.before(u),d.push(u);let m=SR(u,s),h=SR(l,s),b=[];if(n)for(let w of s.querySelectorAll("[data-sp-image-field]")){let _=w.dataset.spImageField;if(!_||!Object.hasOwn(n.fields,_))continue;let R=r.createElement("span");R.style.display="contents",w.replaceWith(R),b.push({target:R,field:_,kind:n.fields[_],original:{src:w.getAttribute("src"),alt:w.getAttribute("alt")??"",className:w.className}}),d.push(R)}let v=new Set([s]);for(let w of d){v.add(w);for(let _ of SR(w,s))v.add(_)}for(let w of v)if(!d.includes(w))for(let _ of Array.from(w.children))v.has(_)||_.setAttribute("inert",""),_!==l&&_.setAttribute(_.contains(l)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let g=new Map,x=IQ(e,g);function y(w,_,R){return HH(e,w,k=>{let E=r.createComment("");k.before(E),g.set(k,E),_===l?RR(k,l,null):RR(k,_.parentNode,_);let N=FH(k,R.slice(-1));return()=>{N(),g.delete(k),e.contains(k)&&RR(k,e,E),E.remove()}})}let C=[y(".is-root-container",l,h),y(".editor-visual-editor__post-title-wrapper",u,m)];return f&&C.push(HH(e,".editor-visual-editor__post-title-wrapper > h1",w=>FH(w,[f],!1))),n&&n.mount(b),()=>{C.forEach(w=>w()),x(),s.remove()}}function OQ(e){let{documentElement:t,body:o,defaultView:n}=e,r=i=>{let s=n?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(o)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function LQ(e){let t=[];for(let{sheet:o}of e.querySelectorAll(DQ))!o||o.disabled||(o.disabled=!0,t.push(o));return()=>{for(let o of t)o.disabled=!1}}function _b(e,t,o,n=!1,r){let i=CR(e,o);return i?.render(t,n,r),i?.dispose}function CR(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(x,y=!1,C){i=()=>{n?.();let w=x?AQ(e,x,y,C):void 0,_=OQ(o);n=()=>{_(),w?.()}},d()}let l=!1;function d(){r||l||(i?.(),i=void 0)}function p(){r--,d()}function f(x){l=x.type==="compositionstart",l||setTimeout(d)}o.addEventListener("compositionstart",f),o.addEventListener("compositionend",f);let u=o.createElement("style");u.textContent=MQ+`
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
		/* Gutenberg breaks long words in every block. The site decides that for its components. */
		.is-root-container :is(.sp-inline-block, .sp-react-island-block) { overflow-wrap: inherit }
	`,t.length>0&&(u.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),o.head.append(u);let m,h=t.map(x=>{let y=o.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=()=>{m??=LQ(o),p()},y.onerror=p,o.head.append(y),y}),b=t.length>0&&!e.classList.contains("spacepress-app");b&&e.classList.add("spacepress-app");function v(){o.removeEventListener("compositionstart",f),o.removeEventListener("compositionend",f),i=void 0,n?.(),u.remove(),m?.(),b&&e.classList.remove("spacepress-app");for(let x of h)x.onload=x.onerror=null,x.remove()}function g(x,y){return x===e&&y.length===t.length&&y.every((C,w)=>C===t[w])}return{matches:g,render:s,dispose:v}}function Sb(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var BH,PQ,MQ,DQ,Rb=a(()=>{"use strict";BH=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));PQ=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;MQ=`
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
`;DQ=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function ER(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Yp(e){return ER(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function VQ(e){return ER(e)?Yp({...Yp(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function WH({postType:e,postId:t,slot:o,interact:n}){let r=(0,Tb.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:f,writable:u,loaded:m}=(0,Tb.useSelect)(g=>{let x=g(Cb.store),y=x.getEntityRecord("postType",e,t),C=x.getEntityRecordEdits("postType",e,t)?.meta,w=y&&"meta"in y&&ER(y.meta)?y.meta:void 0,_=C&&Object.hasOwn(C,i)?C[i]:w?.[i],R=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!w,value:_,attachment:R,writable:!!w&&Object.hasOwn(w,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),h=m?s==="media"?VQ(f):Yp(p):Yp(d),b=vb(h.src),v=b&&(0,Eb.jsx)("img",{className:d.className,src:b,alt:h.alt??"",width:h.width,height:h.height});return!u||n?(0,kR.createPortal)(v,l):(0,Eb.jsx)(sR,{allowedTypes:["image"],render:({open:g})=>(0,kR.createPortal)((0,Eb.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:g,"aria-label":b?(0,kb.__)("Replace image","spacepress-admin"):(0,kb.__)("Add image","spacepress-admin"),children:v||(0,kb.__)("Add image","spacepress-admin")}),l),onSelect:g=>{let x=Array.isArray(g)?g[0]:g;if(!x||x.media_type!=="image"||!vb(x.url))return;let y=r.select(UH.store),C=r.select(Cb.store);if(!l.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||C.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let w=C.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:R}=Yp(x.media_details),k=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof R=="number"&&{height:R}};r.dispatch(Cb.store).editEntityRecord("postType",e,t,{meta:{...w,[i]:k}})}})}var kR,Tb,Cb,UH,kb,Eb,$H=a(()=>{"use strict";kR=c(xe(),1),Tb=c(Be(),1),Cb=c(Jt(),1),UH=c(ci(),1),kb=c($e(),1);mb();Rb();Eb=c(S(),1)});import{speak as YH}from"@wordpress/a11y";function TR(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function GH(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!TR(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function FQ({target:e,source:t,position:o,finish:n}){let r=(0,_n.useSelect)(kr.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,_n.useDispatch)(kr.store),{setIsInserterOpened:p}=(0,_n.useDispatch)(Pb.store),f=(0,_n.useSelect)(v=>GH(v(kr.store),e,t,o),[e,t,o]);if(!f)return null;function u(){let v=GH(r,e,t,o);v&&(n(),t?(l([t],r.getBlockRootClientId(t),v.root,v.index),d(t),YH((0,Yt.__)("Block moved.","spacepress-admin"))):p({rootClientId:v.root,insertionIndex:v.index}))}let m=()=>void s(f.root,f.marker),h=()=>void i(),b={before:t?(0,Yt.__)("Move before","spacepress-admin"):(0,Yt.__)("Insert before","spacepress-admin"),inside:t?(0,Yt.__)("Move inside","spacepress-admin"):(0,Yt.__)("Insert inside","spacepress-admin"),after:t?(0,Yt.__)("Move after","spacepress-admin"):(0,Yt.__)("Insert after","spacepress-admin")};return(0,no.jsx)(Wn.MenuItem,{icon:{before:xc,inside:A0,after:bc}[o],onFocus:m,onBlur:h,onMouseEnter:m,onMouseLeave:h,onClick:u,children:b[o]})}function qH({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,_n.useDispatch)(kr.store),i=(0,_n.useSelect)(d=>d(kr.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,ol.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,no.jsxs)(Wn.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Yt.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,no.jsx)(kr.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function KH(){let[e,t]=(0,ol.useState)(null),[o,n]=(0,ol.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,_n.useDispatch)(kr.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,_n.useDispatch)(Pb.store),d=(0,_n.useSelect)(x=>x(Pb.store).isInserterOpened(),[]),{target:p,parent:f,children:u,canMove:m,validSource:h}=(0,_n.useSelect)(x=>{let y=x(kr.store),C=y.getSelectedBlockClientId(),w=R=>y.getBlockEditingMode(R)!=="disabled",_=C&&w(C)?C:null;return{target:_,parent:_&&y.getBlockParents(_,!0).find(w),children:_&&o&&!y.areInnerBlocksControlled(_)?y.getBlockOrder(_):null,canMove:o&&_&&TR(y,_),validSource:!e||TR(y,e)}},[e,o]);(0,ol.useEffect)(()=>{h?e&&p&&p!==e&&n(!0):t(null)},[e,p,h]);function b(){i(),n(!1)}function v(){t(null),b()}function g(x){b(),r(x)}return(0,no.jsx)(Wn.DropdownMenu,{label:e?(0,Yt.__)("Place block","spacepress-admin"):(0,Yt.__)("Block placement","spacepress-admin"),text:e?(0,Yt.__)("Place","spacepress-admin"):void 0,icon:jg,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:x=>{if(!x)return b();d&&l(!1),n(!0)},children:()=>(0,no.jsxs)(no.Fragment,{children:[p&&p!==e&&(0,no.jsxs)(Wn.MenuGroup,{children:[["before","inside","after"].map(x=>(0,no.jsx)(FQ,{target:p,source:e,position:x,finish:v},x)),!e&&m&&(0,no.jsx)(Wn.MenuItem,{icon:jg,info:(0,Yt.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),YH((0,Yt.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Yt.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,no.jsx)(Wn.MenuItem,{onClick:()=>{v(),r(e)},children:(0,Yt.__)("Cancel move","spacepress-admin")}),(0,no.jsxs)(Wn.MenuGroup,{label:(0,Yt.__)("Select","spacepress-admin"),children:[f&&(0,no.jsx)(qH,{id:f,choose:g}),u?.map((x,y)=>(0,no.jsx)(qH,{id:x,index:y,choose:g},x)),(0,no.jsx)(Wn.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Yt.__)("Open List View","spacepress-admin")})]})]})})}var ol,kr,Wn,_n,Pb,Yt,no,XH=a(()=>{"use strict";ol=c(P(),1),kr=c(xa(),1),Wn=c(At(),1),_n=c(Be(),1),Pb=c(ci(),1),Yt=c($e(),1);et();no=c(S(),1)});var Ib=Ze((NVe,ZH)=>{"use strict";ZH.exports=window.wp.blocks});function HQ(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function JH({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,nl.useState)(null),[s,l]=(0,nl.useState)(null),d=(0,rl.useSelect)(Nb.store),{selectBlock:p,duplicateBlocks:f,mergeBlocks:u}=(0,rl.useDispatch)(Nb.store),{setIsListViewOpened:m}=(0,rl.useDispatch)(PR.store),{order:h,current:b,multiple:v,canDuplicate:g,listOpen:x}=(0,rl.useSelect)(w=>{let _=w(Nb.store),R=_.getBlockOrder(),k=_.getSelectedBlockClientId(),N=[k&&_.getBlockHierarchyRootClientId(k),s,R[o??0],R[0]].find(M=>M!=null&&R.includes(M)),O=N&&_.getBlockName(N);return{order:R,current:N,multiple:_.hasMultiSelection(),canDuplicate:O&&_.getBlockEditingMode(N)==="default"&&(0,Ab.hasBlockSupport)(O,"multiple",!0)&&_.canInsertBlockType(O,""),listOpen:w(PR.store).isListViewOpened()}},[s,o]),y=(r??t)&&!v;if((0,nl.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,nl.useLayoutEffect)(()=>{if(!y||!b)return;let w=e.ownerDocument,_=w.createElement("style"),R='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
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
			`),w.head.append(_),e.dataset.spFocus=t?"deck":"section";let k=E=>{if(E.defaultPrevented||E.isComposing||E.key!=="Backspace"&&E.key!=="Delete")return;let N=E.key==="Backspace",O=N?-1:1;if(!d.getAdjacentBlockClientId(b,O))return;let M=HQ(w,N);if(!M||M!==b&&d.getBlockRootClientId(M)!==b)return;let $=M!==b&&d.getAdjacentBlockClientId(M,O);if($&&N)return;E.preventDefault();let A=d.getBlockName(M);$&&A&&d.canRemoveBlock(M)&&d.canRemoveBlock($)&&(0,Ab.getBlockType)(A)?.merge&&u(M,$)};return e.addEventListener("keydown",k,!0),w.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",k,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+R)?.scrollIntoView({block:"center"})}},[e,b,y,t,d,u]),!b||h.length<2&&!y&&!t)return null;let C=h.indexOf(b);return(0,Sn.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Sn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:P0,label:t?(0,Er.__)("Focus slide","spacepress-admin"):(0,Er.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:v,onClick:()=>i(!y)}),y&&(0,Sn.jsxs)(Sn.Fragment,{children:[(0,Sn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Gs,label:t?(0,Er.__)("Previous slide","spacepress-admin"):(0,Er.__)("Previous section","spacepress-admin"),disabled:C===0,onClick:()=>void p(h[C-1],null)}),(0,Sn.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,Er.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,Sn.jsxs)("span",{"aria-live":"polite",children:[C+1," / ",h.length]})}),(0,Sn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Md,label:t?(0,Er.__)("Next slide","spacepress-admin"):(0,Er.__)("Next section","spacepress-admin"),disabled:C===h.length-1,onClick:()=>void p(h[C+1],null)}),n&&g&&(0,Sn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:e1,label:t?(0,Er.__)("Duplicate slide","spacepress-admin"):(0,Er.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([b])})]})]})}var nl,Nb,Ab,rl,PR,Er,Sn,QH=a(()=>{"use strict";nl=c(P(),1),Nb=c(xa(),1),Ab=c(Ib(),1),rl=c(Be(),1),PR=c(ci(),1),Er=c($e(),1);et();wt();Sn=c(S(),1)});var Mb=Ze((DVe,eB)=>{"use strict";eB.exports=window.wp.preferences});function Lb(e){return(0,Db.useSelect)(t=>!!t(IR.store).get(sl,e),[e])}function tB(e,t,o,n){let[r,i]=(0,fi.useState)("design"),[s,l]=(0,fi.useState)(!1);(0,fi.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=t==="sp_tsx_page",p=d?"content":s?"interact":r;function f(m){m!=="interact"&&i(m),l(m==="interact")}(0,fi.useLayoutEffect)(()=>{if(!e||n)return;e.dataset.spEditorMode=p;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,n,p,d]),(0,fi.useLayoutEffect)(()=>{if(!e||n)return;let m=e.ownerDocument.createElement("style");return m.textContent=BQ,e.ownerDocument.head.append(m),()=>m.remove()},[e,n]);let u=Lb("markFields");return(0,fi.useLayoutEffect)(()=>{e&&!n&&e.toggleAttribute("data-sp-mark-fields",u&&p==="content")},[e,n,u,p]),{mode:p,fixed:d,choose:f,exit:()=>l(!1)}}function oB({mode:e,choose:t}){let o={content:{icon:x1,title:(0,ui.__)("Content","spacepress-admin"),info:(0,ui.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Ui,title:(0,ui.__)("Design","spacepress-admin"),info:(0,ui.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:J0,title:(0,ui.__)("Interact","spacepress-admin"),info:(0,ui.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,il.jsx)(ps.DropdownMenu,{label:(0,ui.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:$s,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,il.jsx)(ps.MenuGroup,{children:["content","design","interact"].map(r=>(0,il.jsx)(ps.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function nB({body:e,exit:t}){return(0,fi.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,il.jsx)("div",{className:"spacepress-interact-exit",children:(0,il.jsx)(ps.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ui.__)("Back to editing","spacepress-admin")})})}var fi,ps,ui,Db,IR,il,sl,Ob,BQ,NR=a(()=>{"use strict";fi=c(P(),1),ps=c(At(),1),ui=c($e(),1);et();Db=c(Be(),1),IR=c(Mb(),1),il=c(S(),1),sl="spacepress-admin";(0,Db.dispatch)(IR.store).setDefaults(sl,{markFields:!0,pageStyles:!0});Ob=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",BQ=`
	${Ob} [data-sp-edit] { cursor: text }
	${Ob} [data-sp-edit]:is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. */
	body[data-sp-mark-fields] ${Ob} :is([data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))):not(:focus-visible, :hover, [data-sp-revealed]) {
		outline: 1px dashed color-mix(in srgb, currentColor 45%, transparent);
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${Ob} :is(span, a, b, strong, em, i, code)[data-sp-edit]:not(:focus-visible, :hover, [data-sp-revealed]) {
		outline-offset: 0;
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function AR(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function aB(e,t){return t.isValid&&AR(e,t.clientId)&&(0,Do.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>aB(e,o))}function rB(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>AR(e,i)))return{};let n=new Set(t.filter(i=>(0,Do.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,Do.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&aB(e,s)&&e.getBlockParents(i).every(l=>AR(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function iB(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,Do.createBlock)(e,n)}function cB(e){let[t,o]=(0,ya.useState)(!1),[n]=(0,ya.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,$t.jsxs)($t.Fragment,{children:[(0,$t.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:vc,label:(0,mi.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,$t.jsx)(jQ,{names:n,...e,close:()=>o(!1)})]}):null}function jQ({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,ya.useState)(""),[s,l]=(0,ya.useState)(),d=(0,Kp.useSelect)(al.store),{insertBlocks:p}=(0,Kp.useDispatch)(al.store),f=(0,Kp.useSelect)(g=>rB(g(al.store),e),[e]),u=Object.entries(f).flatMap(([g,x])=>{let y=(0,Do.getBlockType)(g);if(!y)return[];let C=x&&(Do.getBlockLabel??Do.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),w=y.title;return[w,C].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:g,title:w,label:C,block:x}]:[]}),m=u.find(g=>g.name===s)??u[0],h=(0,ya.useMemo)(()=>m&&iB(m.name,m.block),[m?.name,m?.block]),b=(0,sB.useRefEffect)(g=>Sb(g,".block-editor-block-preview__content iframe",x=>_b(x,t,o,!0)),[t,o]);function v(){let g=rB(d,e);if(!m||!Object.hasOwn(g,m.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),C=iB(m.name,g[m.name]);n(),p([(0,Do.cloneSanitizedBlock)(C)],x,y,!0,null)}return(0,$t.jsx)(cl.Modal,{title:(0,mi.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,$t.jsxs)("div",{className:"spacepress-components",children:[(0,$t.jsxs)("div",{className:"spacepress-components__browse",children:[(0,$t.jsx)(cl.SearchControl,{label:(0,mi.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,$t.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:g,title:x,label:y})=>(0,$t.jsxs)("button",{type:"button","aria-pressed":m.name===g,onClick:()=>l(g),children:[x,y&&y!==x&&(0,$t.jsx)("span",{children:y})]},g))})]}),h?(0,$t.jsxs)("div",{className:"spacepress-components__detail",children:[(0,$t.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,$t.jsx)(al.BlockPreview,{blocks:h},m.name)}),(0,$t.jsx)(cl.Button,{variant:"primary",onClick:v,children:(0,mi.sprintf)((0,mi.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,$t.jsx)("p",{role:"status",children:r?(0,mi.__)("No matching components.","spacepress-admin"):(0,mi.__)("No components can be inserted here.","spacepress-admin")})]})})}var ya,al,Do,sB,cl,Kp,mi,$t,lB=a(()=>{"use strict";ya=c(P(),1),al=c(xa(),1),Do=c(Ib(),1),sB=c(Yr(),1);Rb();cl=c(At(),1),Kp=c(Be(),1),mi=c($e(),1);et();wt();$t=c(S(),1)});import{unlock as zQ}from"@spacepress-admin/admin-toolkit";function pB({postId:e,current:t}){return(0,$n.jsx)(Pr.DropdownMenu,{icon:y0,label:(0,Tr.__)("Spacefast version history","spacepress-admin"),children:({onClose:o})=>(0,$n.jsx)(Pr.MenuGroup,{label:(0,Tr.sprintf)((0,Tr.__)("Current build %s","spacepress-admin"),t),children:(0,$n.jsx)(UQ,{postId:e,onClose:o})})})}function UQ({postId:e,onClose:t}){let[o,n]=(0,Xp.useState)(null),[r,i]=(0,Xp.useState)(!1),s=(0,Vb.useSelect)(d=>{let p=d(MR.store).getEditorSettings();return"disableVisualRevisions"in p&&!!p.disableVisualRevisions},[]),{setCurrentRevisionId:l}=zQ((0,Vb.useDispatch)(MR.store));return(0,Xp.useEffect)(()=>{let d=new AbortController;return(0,dB.default)({path:"/spacepress-admin/v1/page-canvas/"+e+"?history=1",signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?n(p):i(!0))}).catch(()=>{d.signal.aborted||i(!0)}),()=>d.abort()},[e]),r?(0,$n.jsx)(Pr.MenuItem,{disabled:!0,children:(0,Tr.__)("Could not load revisions.","spacepress-admin")}):o?o.length?(0,$n.jsx)($n.Fragment,{children:o.map(d=>(0,$n.jsx)(Pr.MenuItem,{disabled:s,info:d.versionId?(0,Tr.sprintf)((0,Tr.__)("Build %s","spacepress-admin"),d.versionId):(0,Tr.__)("Build unknown","spacepress-admin"),onClick:()=>{t(),l(d.id)},children:new Date(d.date).toLocaleString()},d.id))}):(0,$n.jsx)(Pr.MenuItem,{disabled:!0,children:(0,Tr.__)("No saved revisions yet.","spacepress-admin")}):(0,$n.jsx)(Pr.Spinner,{})}var Xp,dB,Pr,Vb,MR,Tr,$n,uB=a(()=>{"use strict";Xp=c(P(),1),dB=c(xl(),1),Pr=c(At(),1),Vb=c(Be(),1),MR=c(ci(),1),Tr=c($e(),1);et();$n=c(S(),1)});import{errorMessage as WQ}from"@spacepress-admin/admin-toolkit";function mB({postId:e,postType:t}){let[o,n]=(0,wa.useState)(!1);return t!=="page"?null:(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ld,label:(0,Rn.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Kt.jsx)($Q,{postId:e,close:()=>n(!1)},e)]})}function $Q({postId:e,close:t}){let[o,n]=(0,wa.useState)(""),[r,i]=(0,wa.useState)(""),[s,l]=(0,wa.useState)(!1),[d,p]=(0,wa.useState)(""),[f,u]=(0,wa.useState)("");async function m(){if(!(s||!o.trim())){l(!0),p("");try{let h=await(0,fB.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});u(h.edit)}catch(h){p(WQ(h,(0,Rn.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Kt.jsx)(Ir.Modal,{title:f?(0,Rn.__)("Draft created","spacepress-admin"):(0,Rn.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("p",{children:(0,Rn.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Kt.jsx)(Ir.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Rn.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Kt.jsxs)("form",{onSubmit:h=>{h.preventDefault(),m()},children:[(0,Kt.jsx)("p",{children:(0,Rn.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Kt.jsx)(Ir.Notice,{status:"error",isDismissible:!1,children:d}),(0,Kt.jsx)(Ir.TextControl,{label:(0,Rn.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Kt.jsx)(Ir.TextControl,{label:(0,Rn.__)("Slug","spacepress-admin"),disabled:s,help:(0,Rn.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Kt.jsx)(Ir.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,Rn.__)("Create draft","spacepress-admin")})]})})}var wa,fB,Ir,Rn,Kt,gB=a(()=>{"use strict";wa=c(P(),1),fB=c(xl(),1),Ir=c(At(),1);et();Rn=c($e(),1);wt();Kt=c(S(),1)});import{unlock as yB}from"@spacepress-admin/admin-toolkit";function _B(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function bB(e,t){return _B(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function SB(e,t,o){let n=(0,Nr.useSelect)(I=>I(ke).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,Xt.useState)(null),[l,d]=(0,Xt.useState)(null),p=Lb("pageStyles"),[f,u]=(0,Xt.useState)(null),m=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:h,slug:b}=(0,Nr.useSelect)(I=>{let D=m&&I(wB.store).getEntityRecord("postType",e,t);return{status:D&&"status"in D?D.status:void 0,slug:D&&"slug"in D?D.slug:void 0}},[m,e,t]),v=m&&f?.postId===t&&f.postType===e?f:null,g=(0,Xt.useMemo)(()=>v?.styles.length?v.styles:r?.styles??YQ,[v,r]);(0,Xt.useEffect)(()=>{if(!m)return;let I=new AbortController;return(0,xB.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:I.signal}).then(D=>{I.signal.aborted||u(D)}).catch(()=>{I.signal.aborted||u({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>I.abort()},[t,e,m,h,b]);let x=(0,Xt.useRef)(null),y=(0,Nr.useSelect)(I=>{if(r?.block==null||x.current===r)return null;let D=I(Gn.store);return D.getCurrentPostType()!==e||String(D.getCurrentPostId())!==t?null:I(Fb.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:C}=(0,Nr.useDispatch)(Fb.store),w=(0,Nr.useSelect)(I=>{let D=I(Fb.store);return!o&&e==="sp_tsx_page"&&!D.hasSelectedBlock()?D.getBlockOrder()[0]??null:null},[o,e]),{enableComplementaryArea:_}=(0,Nr.useDispatch)(GQ),R=(0,Xt.useRef)(null);(0,Xt.useEffect)(()=>{!w||R.current===t||(R.current=t,C(w,null),window.matchMedia("(min-width: 782px)").matches&&_("core","edit-post/block"))},[w,t,C,_]);let[k,E]=(0,Xt.useState)([]),N=(0,Xt.useRef)(void 0);(0,Xt.useLayoutEffect)(()=>{if(E([]),!i||!p||!v&&!r){N.current?.dispose(),N.current=void 0;return}N.current?.matches(i,g)||(N.current?.dispose(),N.current=CR(i,g)),N.current?.render(v?.layout,!1,v?.imageFields?{fields:v.imageFields,mount:E}:void 0)},[i,r,v,p,g]);let O=(0,Xt.useRef)(null),M=(0,Xt.useRef)(null),$=(0,dl.useRefEffect)(I=>()=>{N.current?.dispose(),N.current=void 0;let X=Array.from(I.querySelectorAll(".is-root-container > [data-block]")).findIndex(B=>B.matches(".is-selected, .has-child-selected"));M.current=X<0?null:X},[]),A=(0,dl.useRefEffect)(I=>{if(!(!v&&!r))return Sb(I,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',D=>{let X=p?_b(D,v?.layout,g):void 0,B=M.current??r?.block??null;O.current=B;let V=B===null?void 0:bB(D,B);return()=>{V?.(),X?.()}})},[p,r,v,g]),L=(0,dl.useRefEffect)(I=>{let D=O.current;if(D!=null)return O.current=null,bB(I,D);if(r?.block==null||x.current===r)return;let X=()=>{x.current=r};return _B(I,()=>v&&y?I.querySelector('[data-block="'+y+'"]'):null,B=>{B.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),X(),y&&C(y,null)},X)},[r,v,y,C]);return{page:r,site:v,pageStyles:g,images:k,body:i,setBody:s,deck:l===r,styleRef:$,focusRef:L,revisionsRef:A}}function RB({page:e,site:t,pageStyles:o,body:n,deck:r,canvas:i,children:s}){function l(){if(Bn()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(la()??"/")}}let d=(0,dl.useViewportMatch)("medium"),p=(0,Nr.useSelect)(h=>yB(h(Gn.store)).isRevisionsMode(),[]),f=Lb("pageStyles"),{toggle:u}=(0,Nr.useDispatch)(vB.store),m=!!t?.layout||o.length>0;return(0,Et.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,ll.__)("Page editing","spacepress-admin"),children:[e?(0,Et.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:kd,label:(0,ll.__)("Back to page","spacepress-admin"),onClick:l}):s,n&&!i.fixed&&(0,Et.jsx)(oB,{...i}),!d&&!p&&(0,Et.jsxs)(Et.Fragment,{children:[(0,Et.jsx)(Gn.EditorHistoryUndo,{size:"compact"}),(0,Et.jsx)(Gn.EditorHistoryRedo,{size:"compact"})]}),(0,Et.jsxs)(qQ,{children:[i.mode==="content"&&(0,Et.jsx)(hB,{scope:sl,name:"markFields",label:(0,ll.__)("Mark editable text","spacepress-admin")}),m&&(0,Et.jsx)(hB,{scope:sl,name:"pageStyles",label:(0,ll.__)("Use page styles","spacepress-admin")})]}),p&&m&&(0,Et.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Tc,label:(0,ll.__)("Use page styles","spacepress-admin"),"aria-pressed":f,onClick:()=>void u(sl,"pageStyles")}),e&&n&&!i.fixed&&(0,Et.jsx)(JH,{body:n,deck:r,initial:e.block,design:i.mode==="design"},e.postId),i.mode==="design"&&(0,Et.jsxs)(Et.Fragment,{children:[n&&(0,Et.jsx)(cB,{layout:t?.layout,styles:o}),(0,Et.jsx)(KH,{})]}),t?.canCopyPage&&(0,Et.jsx)(mB,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Et.jsx)(pB,{postId:t.postId,current:t.versionId},t.postId),(e?.history||i.fixed)&&(0,Et.jsx)(Gn.PostLastRevision,{})]})}var Xt,xB,Gn,Fb,Nr,wB,dl,ll,vB,Et,GQ,hB,qQ,YQ,CB=a(()=>{"use strict";Xt=c(P(),1),xB=c(xl(),1);Rb();XH();QH();NR();lB();uB();gB();wt();et();Gn=c(ci(),1),Fb=c(xa(),1),Nr=c(Be(),1),wB=c(Jt(),1),dl=c(Yr(),1),ll=c($e(),1),vB=c(Mb(),1);Ko();ii();Fp();Et=c(S(),1),{interfaceStore:GQ,MoreMenuPreferenceItem:hB,ViewMoreMenuGroup:qQ}=yB(Gn.privateApis);YQ=[]});var kB=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='2e74083022']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2e74083022"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
    gap: 0;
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
`)),document.head.appendChild(e)}});import{useNavigate as KQ,privateApis as XQ}from"@wordpress/route";import{unlock as ZQ,useRouter as JQ}from"@spacepress-admin/admin-toolkit";function EB(e,t,o){let n=KQ(),r=JQ(),i=QQ(),s=(0,us.useRef)(t?null:e??null);(0,us.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,us.useCallback)(f=>{n({to:o(f.postType,f.postId)})},[n,o]),d=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,us.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var us,QQ,TB=a(()=>{"use strict";us=c(P(),1),{useCanGoBack:QQ}=ZQ(XQ)});function eee(){let e=(0,IB.useSelect)(t=>t(NB.store).get("core","showIconLabels"),[]);(0,PB.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var PB,IB,NB,AB,MB=a(()=>{"use strict";PB=c(P(),1),IB=c(Be(),1),NB=c(Mb(),1);AB=eee});import{useNavigate as tee}from"@wordpress/route";function LB(e,t,o){let n=tee(),r=(0,Hb.useRef)(null),i=(0,OB.useSelect)(s=>{let l=s(DB.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,Hb.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var Hb,OB,DB,VB=a(()=>{"use strict";Hb=c(P(),1),OB=c(Be(),1),DB=c(Jt(),1)});function BB(e,t){let o=(0,Bb.useSelect)(r=>{let i=r(HB.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!oee.includes(i.code))return null;let s=r(OR.store).getNotices().find(l=>l.id==="editor-save"&&l.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:n}=(0,Bb.useDispatch)(OR.store);(0,FB.useEffect)(()=>{o&&n(o,{id:"editor-save"})},[o,n])}var FB,Bb,HB,OR,oee,jB=a(()=>{"use strict";FB=c(P(),1),Bb=c(Be(),1),HB=c(Jt(),1),OR=c(Rp(),1),oee=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as nee,useLinkProps as ree}from"@wordpress/route";import{unlock as iee,SiteIconBackButton as see}from"@spacepress-admin/admin-toolkit";function zB(){let{permalink:e,label:t}=(0,Zp.useSelect)(n=>{let r=n(gi.store),i=r.getCurrentPostType(),s=i?n(UB.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,vt.jsx)(gi.PluginMoreMenuItem,{icon:E0,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,pl.__)("View post","spacepress-admin")}):null}function pee({to:e}){let t=ab(),o=(0,fs.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Cn.useEffect)(()=>{if(t)return KS(!0),()=>KS(!1)},[t]),t?.compact?(0,vt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,pl.__)("Dashboard","spacepress-admin"),children:[(0,vt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:kd,label:(0,pl.__)("Go back","spacepress-admin"),onClick:()=>Bp("admin")}),(0,vt.jsx)(gi.PluginMoreMenuItem,{icon:Ys,onClick:()=>Bp("palette"),children:(0,pl.__)("Search","spacepress-admin")}),o&&(0,vt.jsx)(zB,{})]}):(0,vt.jsxs)(vt.Fragment,{children:[!t&&(0,vt.jsx)(see,{to:e}),o&&(0,vt.jsx)(zB,{})]})}function uee(e,t,o){return e==="sp_tsx_page"?"/":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function fee({settings:e,postType:t,postId:o,isPreview:n=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,o);AB(),LB(t,o,i),BB(t,o);let l=nee(),d=(0,Cn.useRef)(),p=(0,fs.useRefEffect)(A=>{A.inert=!0;function L(){r!==null&&l({to:s})}return A.parentElement?.addEventListener("click",L),()=>{A.parentElement?.removeEventListener("click",L),A.inert=!1}},[l,s,r]),{page:f,site:u,pageStyles:m,images:h,body:b,setBody:v,deck:g,styleRef:x,focusRef:y,revisionsRef:C}=SB(t,o,n),w=tB(b,t,o,n),_=(0,fs.useMergeRefs)([x,y,n?p:null,d,v]),R=(0,Cn.useRef)(null),k=ree({to:s}),E=(0,fs.usePrevious)(n)??n;(0,Cn.useEffect)(()=>{n!==E&&(n?R.current?.focus():d.current?.focus())},[n,E]);let N=EB({postType:t,postId:o},n,i),O=(0,Zp.useSelect)(A=>A(gi.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:M}=(0,Zp.useDispatch)(gi.store);(0,Cn.useLayoutEffect)(()=>{O&&M("post-only")},[O,M]);let $=(0,Cn.useMemo)(()=>({...e,...N,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:w.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:w.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:w.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:n||w.mode==="interact"}),[e,n,N,w.mode]);return!t||!o?null:(0,vt.jsxs)("div",{ref:C,className:"spacepress-admin-site-editor","data-fixed-page":w.fixed||void 0,"data-editor-mode":w.mode,children:[(0,vt.jsxs)(aee,{postType:t,postId:o,settings:$,styles:e.styles,forceDisableBlockTools:n,contentRef:_,iframeProps:{tabIndex:n?-1:0},children:[!n&&(0,vt.jsx)(lee,{children:(0,vt.jsx)(RB,{canvas:w,page:f,site:u,pageStyles:m,body:b,deck:g,children:(0,vt.jsx)(pee,{to:uee(t,o,s)})})}),u&&h.map((A,L)=>(0,vt.jsx)(WH,{postId:o,postType:t,slot:A,interact:w.mode==="interact"},o+":"+L)),(0,vt.jsx)(dee,{})]}),w.mode==="interact"&&(0,vt.jsx)(nB,{body:b,exit:w.exit}),(0,vt.jsx)(cee,{isActive:!n}),n&&r!==null&&(0,vt.jsx)("a",{...k,className:G("spacepress-admin-site-editor__hyperlink",k.className),"aria-label":(0,pl.__)("Edit","spacepress-admin"),ref:R})]})}var Cn,UB,Zp,gi,pl,fs,vt,aee,cee,lee,dee,mee,WB,$B=a(()=>{"use strict";ye();wt();et();XS();Cn=c(P(),1),UB=c(Jt(),1),Zp=c(Be(),1),gi=c(ci(),1),pl=c($e(),1),fs=c(Yr(),1);mb();pH();fH();LH();$H();CB();NR();kB();TB();MB();VB();jB();vt=c(S(),1),{Editor:aee,FullscreenMode:cee,BackButton:lee,PreferencesModal:dee}=iee(gi.privateApis);mee=(0,Cn.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,vt.jsx)(fee,{...r,entityEditorPath:o})}return{default:t(e(n))}}),WB=mee});function Jp({children:e}){return(0,GB.jsx)(Ro,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var GB,DR=a(()=>{"use strict";es();GB=c(S(),1)});import{unlock as gee}from"@spacepress-admin/admin-toolkit";function bee({settings:e,template:t,postType:o,postId:n}){let r=(0,jb.useRef)(null);return(0,hi.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,hi.jsx)(Ar.BlockContextProvider,{value:{postId:n,postType:o},children:(0,hi.jsx)(hee,{value:t,settings:e,children:(0,hi.jsx)(Ar.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,hi.jsxs)(qB.Disabled,{children:[(0,hi.jsx)(Ar.__unstableEditorStyles,{styles:e.styles}),(0,hi.jsx)(Ar.BlockList,{renderAppender:!1})]})})})})})}var jb,qB,Ar,hi,hee,xee,YB,KB=a(()=>{"use strict";jb=c(P(),1),qB=c(At(),1),Ar=c(xa(),1);mb();hi=c(S(),1),{ExperimentalBlockEditorProvider:hee}=gee(Ar.privateApis);xee=(0,jb.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(bee))}}),YB=xee});function LR({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,ZB.jsx)("iframe",{src:t.toString(),title:(0,XB.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var XB,ZB,JB=a(()=>{"use strict";XB=c($e(),1),ZB=c(S(),1)});var ej=Ze((jFe,QB)=>{"use strict";QB.exports=window.wp.blockSerializationDefaultParser});function yee(e){let t=(0,bi.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,bi.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,bi.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,bi.createBlock)("core/html",{content:e})]}function tj(e,t,o){if(!tu(e))return;let n=(0,zb.select)(VR.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,bi.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?yee(s.originalContent):[s]);(0,zb.dispatch)(VR.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var bi,VR,zb,oj=a(()=>{"use strict";bi=c(Ib(),1),VR=c(Jt(),1),zb=c(Be(),1);Zb()});import{unlock as wee}from"@spacepress-admin/admin-toolkit";function*rj(e){for(let t of e)yield t,t.innerBlocks&&(yield*rj(t.innerBlocks))}function FR(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function nj(e){return e?ij((0,HR.parse)(e)):void 0}async function ij(e){let t=[];for(let o of rj(e))if(o.blockName==="core/navigation"){t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>nj(FR(r)))):t.push(wee((0,Lo.resolveSelect)(Vo.store)).getNavigationFallbackId().then(r=>(0,Lo.resolveSelect)(Vo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>nj(FR(i)))))}else o.blockName==="core/page-list"&&t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function vee(e){if(e)return Promise.allSettled([(0,Lo.resolveSelect)(Vo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Lo.resolveSelect)(Vo.store).getEntityRecord("root","globalStyles",e)])}async function Qp(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:o}=e;try{let{editorPost:n,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(n(t,o))}catch(n){throw new ul("Could not load editor assets",{cause:n})}await Promise.allSettled([(0,Lo.resolveSelect)(Vo.store).getEntityRecord("postType",t,o).then(n=>{let r=FR(n),i=r?(0,HR.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&tj(t,o,r),ij(i)}),(0,Lo.resolveSelect)(Vo.store).canUser("update",{kind:"root",name:"site"}),(0,Lo.resolveSelect)(Vo.store).__experimentalGetCurrentGlobalStylesId().then(vee),(0,Lo.resolveSelect)(Vo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Lo,Vo,HR,ul,BR=a(()=>{"use strict";Lo=c(Be(),1),Vo=c(Jt(),1),HR=c(ej(),1);oj();ul=class extends Error{}});var cj={};yt(cj,{default:()=>aj});import{privateApis as _ee}from"@wordpress/route";import{unlock as See}from"@spacepress-admin/admin-toolkit";function Cee(e){return"url"in e?(0,va.jsx)(LR,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,va.jsx)(YB,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,va.jsx)(WB,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function aj({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=Ree({from:e})??{},[n,r]=(0,eu.useState)(),[i,s]=(0,eu.useState)({isLoaded:!1,template:[]});if((0,eu.useEffect)(()=>{let p=!1;return t&&kee(t,o).then(f=>{p||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof ul){p||r(f);return}p||s({isLoaded:!0,template:void 0})}),()=>{p=!0}},[t,o]),n)throw n;if(!t)return null;let{component:l=Cee,...d}=t;return i.isLoaded?(0,va.jsx)(l,{...d,template:i.template??[]}):(0,va.jsx)(Jp,{children:(0,va.jsx)(sj.ProgressBar,{})})}var eu,sj,va,Ree,kee,lj=a(()=>{"use strict";eu=c(xe(),1),sj=c(At(),1);$B();DR();KB();JB();BR();va=c(S(),1),{useLoaderData:Ree}=See(_ee);kee=async(e,t)=>{try{await(t??Qp(e))}catch(n){if(!t||!(n instanceof ul))throw n;await Qp(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var Tj=c(JR(),1),Pj=c(xl(),1);var nC=c(Jt(),1),rC=c(Be(),1),iC=c(Xb(),1);Zb();var sC=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,rC.select)(nC.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&tu(p));return t(l?{...e,path:(0,iC.addQueryArgs)(o,{_embed:"author"})}:e)};var Gb=c(P(),1),Jo=c(Be(),1),FHe=c(Ra(),1);import{privateApis as tte}from"@wordpress/route";import{unlock as ote}from"@spacepress-admin/admin-toolkit";var YR=c(P(),1),yj=c(Ra(),1);ye();var wj=c($e(),1),$R=c(Be(),1),GR=c(Jt(),1);import{privateApis as Bee}from"@wordpress/route";import{Page as jee,useColorPreference as zee,unlock as Uee}from"@spacepress-admin/admin-toolkit";ye();var Tt=c(P(),1);wt();var Ub=c(Ra(),1);et();var Mr=c(At(),1),pj=c(Jt(),1),fl=c($e(),1),Wb=c(Yr(),1),uj=c(Oh(),1),qn=c(Be(),1),$b=c(Rp(),1),fj=c(Q_(),1);import{NavigableRegion as Eee,useColorPreference as Tee,Page as Pee,unlock as Iee,EntityValidityProvider as Nee,formatDocumentTitle as dj,useRouterState as zR,useSiteName as Aee}from"@spacepress-admin/admin-toolkit";import{speak as Mee}from"@wordpress/a11y";import{privateApis as Oee}from"@wordpress/route";var pa=c(P(),1);es();var ss=c($e(),1),GS=c(Be(),1);et();Ko();ye();wt();var LV=c(At(),1);et();var kV=c(P(),1),EV=c(At(),1),TV=c(S(),1);import{privateApis as AZ}from"@wordpress/route";import{unlock as MZ}from"@spacepress-admin/admin-toolkit";var{createLink:OZ}=MZ(AZ);function DZ(e,t){return(0,TV.jsx)(EV.__experimentalItem,{as:"a",ref:t,...e})}var LZ=(0,kV.forwardRef)(DZ),VZ=OZ(LZ),qh=VZ;var MV=c(P(),1);wt();es();var Kh=c(At(),1),OV=c($e(),1);et();wt();var PV=c(S(),1);function SS({badge:e}){return e==null||e===""?null:(0,PV.jsx)(r_,{children:String(e)})}var DV=c(se(),1);et();var Yh={home:_c,dashboard:_c,page:Sc,pages:Sc,post:Nc,verse:Nc,book:kc,docs:kc,postContent:kc,postList:eh,list:eh,listView:Lg,table:op,database:op,grid:vc,image:qs,media:qs,brush:Ui,calendar:e0,design:Ui,settings:Zr,cog:Zr,gear:Zr,clock:lh,location:Fg,star:ih,person:Zg,mail:Sg,people:$i,pin:X0,users:$i,plugins:Cc,postAuthor:Zg,comment:Kr,comments:Kr,commentContent:Kr,envelope:Sg,store:Ks,commerce:Ks,cart:Ks,products:Ks,globe:Xr,globals:Xr,shield:Ec,starEmpty:ih,identity:Ec,lock:U0,mapMarker:Fg,key:F0,tool:Gi,tools:Gi,chartBar:Wi,analytics:Wi,layout:B0,box:Jv,archive:Cd,bell:Pd,tag:m1,time:lh,category:sg,code:wg,file:kg,wordpress:lp,styles:Tc,navigation:zg,payment:Rc,paragraph:Wg,"admin-home":_c,"admin-page":Sc,"admin-post":Nc,"admin-media":qs,"admin-comments":Kr,"admin-appearance":Ui,"admin-plugins":Cc,"admin-users":$i,"admin-tools":Gi,"admin-settings":Zr,"admin-generic":Zr,"admin-site":Xr,"admin-site-alt3":Xr,"admin-network":Xr,"admin-customizer":Tc,"admin-links":zg,"book-alt":kc,"chart-bar":Wi,"chart-area":Wi,"chart-line":Wi,"chart-pie":Wi,"editor-code":wg,"editor-table":op,"grid-view":vc,"list-view":Lg,"media-document":kg,"media-archive":Cd,"shield-alt":Ec,"wordpress-alt":lp,groups:$i,networking:Xr,"products-alt":Ks,money:Rc,"money-alt":Rc,art:Ui,category_icon:sg};function IV(e){let t=e.trim();if(t){if(Object.hasOwn(Yh,t))return Yh[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(Yh,o))return Yh[o]}}}var FZ={dashboard:_c,settings:Zr,"settings-general":Zr,"settings-users":$i,"settings-reading":Wg,"settings-discussion":Kr,"settings-plugins":Cc,"settings-tools":Gi,"settings-deployments":Cd,"settings-experiments":Gi,page:Sc,post:Nc,plugins:Cc,attachment:qs,media:qs,comment:Kr,comments:Kr,globals:Xr,tools:Gi,users:$i,"users-identity":Ec,classic:lp,finance:Rc};function NV(e){for(let[t,o]of Object.entries(FZ))e(t,{icon:o})}var vr=c(S(),1);function AV(e){return(0,MV.isValidElement)(e)&&(e.type===DV.SVG||e.type==="svg")}function RS(e){if(AV(e))return(0,vr.jsx)(Ke,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,vr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=IV(e);if(AV(t))return(0,vr.jsx)(Ke,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,vr.jsx)(Kh.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function Xh(){return(0,vr.jsx)(Ke,{icon:(0,OV.isRTL)()?l0:u0})}function ts({icon:e,badge:t,trailing:o,children:n}){return(0,vr.jsxs)(Ro,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[RS(e),(0,vr.jsx)(Kh.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,vr.jsx)(SS,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var Wc=c(S(),1);function Mp({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,Wc.jsx)(ts,{icon:t,badge:n,children:o});return s?(0,Wc.jsxs)(LV.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:G("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,Wc.jsx)(Ke,{icon:Kv,size:20})]}):(0,Wc.jsx)(qh,{to:r,className:G("spacepress-admin-sidebar-navigation-item",e),children:l})}ye();var VV=c(At(),1);var Zh=c(S(),1);function CS({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,Zh.jsx)(VV.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,Zh.jsx)(ts,{icon:o,badge:r,trailing:(0,Zh.jsx)(Xh,{}),children:n})})}ye();var FV=c(P(),1);wt();var $c=c(At(),1);et();var HV=c(Yr(),1),BV=c(Be(),1);Ko();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var ni=c(S(),1),HZ=.2;function kS({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,BV.useSelect)(f=>f(ke).getMenuItems(),[]),d=(0,FV.useMemo)(()=>l.filter(f=>f.parent===t),[l,t]),p=(0,HV.useReducedMotion)();return(0,ni.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,ni.jsx)($c.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,ni.jsx)(ts,{icon:o,badge:r,trailing:(0,ni.jsx)(Ke,{icon:s0,className:G("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,ni.jsx)($c.__unstableAnimatePresence,{initial:!1,children:i&&(0,ni.jsx)($c.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:HZ,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((f,u)=>(0,ni.jsx)(Mp,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var Jh=c(S(),1);function ES({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,Jh.jsx)(qh,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,Jh.jsx)(ts,{icon:o,badge:r,trailing:(0,Jh.jsx)(Xh,{}),children:n})})}wt();es();var Gc=c(At(),1),Qh=c($e(),1);et();var zV=c(Yr(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var os=c(S(),1);import{useNavigate as BZ}from"@wordpress/route";var jZ=.3,jV=e=>({x:e==="forward"?100:-100,opacity:0}),zZ={initial:jV,animate:{x:0,opacity:1},exit:jV};function TS({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,navigationKey:i,onNavigate:s}){let l=(0,Qh.isRTL)()?Md:Gs,d=(0,zV.useReducedMotion)(),p=BZ(),f=async u=>{u.preventDefault(),await p({to:r?.to??""}),s({id:r?.id,direction:"backward"})};return(0,os.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,os.jsx)(Gc.__unstableAnimatePresence,{initial:!1,children:(0,os.jsxs)(Gc.__unstableMotion.div,{custom:n,variants:zZ,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:d?0:jZ,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,os.jsxs)(Ro,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,os.jsx)(Ue,{icon:l,onClick:f,label:(0,Qh.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,os.jsx)(Gc.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},i)})})}wt();es();var UV=c(At(),1);et();var Op=c($e(),1),WV=c(xe(),1),$V=c(Be(),1),GV=c(Jt(),1);Ko();import{Link as UZ}from"@wordpress/route";import{unlock as WZ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var qt=c(S(),1),{Menu:ca}=WZ(UV.privateApis);function $Z(){let{currentUser:e,logoutUrl:t}=(0,$V.useSelect)(i=>{let{getCurrentUser:s}=i(GV.store),{getDashboardContext:l}=i(ke);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,WV.useState)();return(0,qt.jsx)(aa.Provider,{delay:0,children:(0,qt.jsxs)(aa.Root,{children:[(0,qt.jsxs)(ca,{onOpenChange:()=>{},children:[(0,qt.jsx)(ca.TriggerButton,{render:(0,qt.jsx)(aa.Trigger,{"aria-label":(0,Op.__)("Account","spacepress-admin"),render:(0,qt.jsx)(ho,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,qt.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,qt.jsx)(Ke,{size:22,icon:v0})})}),(0,qt.jsxs)(ca.Popover,{children:[(0,qt.jsx)(ca.Item,{render:(0,qt.jsx)(UZ,{to:"/profile"}),children:(0,qt.jsx)(ca.ItemLabel,{children:(0,Op.__)("Profile","spacepress-admin")})}),(0,qt.jsx)(ca.Item,{render:(0,qt.jsx)("a",{href:t}),children:(0,qt.jsx)(ca.ItemLabel,{children:(0,Op.__)("Log out","spacepress-admin")})})]})]}),(0,qt.jsx)(aa.Popup,{children:(0,Op.__)("Account","spacepress-admin")})]})})}var qV=$Z;ye();wt();var tb=c(Be(),1),rs=c($e(),1),yF=c(Jt(),1),wF=c(KV(),1);et();var Kc=c(ZV(),1),vF=c(Oh(),1),jS=c(Xb(),1);Fp();import{SiteIconLink as rJ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var _r=c(S(),1),iJ={displayShortcut:Kc.displayShortcut.primary("k"),ariaKeyShortcut:Kc.rawShortcut.primary("k"),label:Kc.shortcutAriaLabel.primary("k")};function sJ(){let{homeUrl:e,siteTitle:t}=(0,tb.useSelect)(l=>{let{getEntityRecord:d}=l(yF.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,jS.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,tb.useDispatch)(vF.store),n=(0,rs.__)("Open command palette","spacepress-admin"),r=la(),i,s;return r?r==="/"?(i={href:HS(e,r),"aria-label":(0,rs.__)("Back to site","spacepress-admin")},s=(0,rs.__)("\u2190 Back to site","spacepress-admin")):(i={href:HS(e,r),"aria-label":(0,rs.sprintf)((0,rs.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,jS.filterURLForDisplay)(e):"/"),(0,_r.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,_r.jsx)(rJ,{to:"/","aria-label":(0,rs.__)("Go to the Dashboard","spacepress-admin")}),(0,_r.jsx)(up,{...i,className:G("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,_r.jsxs)("span",{children:[(0,_r.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,wF.decodeEntities)(t)}),(0,_r.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,_r.jsx)(hn,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,_r.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ys,onClick:()=>o(),size:"compact",label:n,shortcut:iJ})})]})}var _F=sJ;var Hp=c(P(),1),CF=c(Be(),1);Ko();import{useMatches as cJ}from"@spacepress-admin/admin-toolkit";var SF=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},aJ=(e,t,o)=>{if(!o||o===e)return!1;let n=SF(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},ob=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=SF(e),r=null,i=0;for(let s of t)s.to&&aJ(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Xc=(e,t)=>e?t.find(o=>o.id===e):void 0,zS=(e,t)=>{let o=Xc(Xc(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:zS(o.id,t)},RF=(e,t)=>{let o=Xc(Xc(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},US=(e,t)=>{let o=Xc(e,t);if(o)return o.parent_type==="submenu"?o.id:US(Xc(o.parent,t)?.id,t)};var lJ=(e,t)=>{if(e)return e.parent_type==="drilldown"?zS(e.id,t):US(e.id,t)},WS=(e,t)=>{let o=ob(e,t);return[lJ(o,t),RF(o?.id,t)]};function kF(){let e=cJ(),t=(0,CF.useSelect)(l=>l(ke).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,Hp.useState)(()=>WS(o,t)[0]),[i,s]=(0,Hp.useState)(()=>WS(o,t)[1]);return(0,Hp.useEffect)(()=>{let[l,d]=WS(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}wt();var TF=c(At(),1);et();var is=c($e(),1);import{Link as dJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var jn=c(S(),1),pJ={info:L0,warning:o0,star:p1,bell:Pd},EF={primary:"solid",secondary:"outline",link:"minimal"},uJ={info:(0,is.__)("Information","spacepress-admin"),warning:(0,is.__)("Warning","spacepress-admin"),urgent:(0,is.__)("Urgent","spacepress-admin"),error:(0,is.__)("Error","spacepress-admin")},fJ={info:"info",warning:"warning",urgent:"error",error:"error"};function PF({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?pJ[e.icon]:void 0,o=e.action?.style&&EF[e.action.style]?EF[e.action.style]:"outline";return(0,jn.jsx)(TF.Notice,{status:fJ[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,jn.jsxs)(hn,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,jn.jsx)(Ke,{icon:t,size:24,"aria-label":(0,is.sprintf)((0,is.__)("%s notification","spacepress-admin"),uJ[e.severity]||e.severity)}),(0,jn.jsxs)(hn,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,jn.jsxs)(hn,{direction:"column",children:[(0,jn.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,jn.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,jn.jsx)(ho,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,jn.jsx)(dJ,{to:e.action.url}),children:e.action.text})]})]})})}var IF=c(P(),1);es();var nb=c($e(),1),rb=c(At(),1),da=c(S(),1);import{Page as mJ}from"@spacepress-admin/admin-toolkit";var si=class extends IF.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,da.jsx)(mJ,{title:(0,nb.__)("Something went wrong","spacepress-admin"),children:(0,da.jsxs)(Ro,{direction:"column",gap:4,align:"flex-start",children:[(0,da.jsx)("div",{style:{width:"100%"},children:(0,da.jsx)(rb.Notice,{status:"error",isDismissible:!1,children:(0,nb.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,da.jsx)(rb.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,nb.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var ib=c(P(),1);wt();var NF=c(Be(),1),sb=c($e(),1),AF=c(At(),1);Ko();var Lt=c(S(),1);import{Link as gJ,useNavigate as hJ}from"@wordpress/route";import{unlock as bJ}from"@spacepress-admin/admin-toolkit";var{Menu:wn}=bJ(AF.privateApis);function MF(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function OF(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!MF(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function xJ(e){if(!(e.callback||!e.to))return MF(e)?(0,Lt.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,Lt.jsx)(gJ,{to:e.to})}function yJ(e,t){return(0,Lt.jsx)(wn.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:OF(e,t),children:e.label?(0,Lt.jsx)(wn.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function wJ(e,t){return(0,Lt.jsxs)(ib.default.Fragment,{children:[(0,Lt.jsx)(wn.Separator,{}),(0,Lt.jsxs)(wn.Group,{children:[e.label&&(0,Lt.jsx)(wn.GroupLabel,{children:e.label}),$S(e.children,t)]})]},`group-${e.id}`)}function vJ(e,t){return(0,Lt.jsxs)(wn,{children:[(0,Lt.jsx)(wn.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,Lt.jsx)(wn.ItemLabel,{children:e.label})}),(0,Lt.jsx)(wn.Popover,{children:$S(e.children,t)})]},`submenu-${e.id}`)}function $S(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?wJ({...o,children:n},t):vJ({...o,children:n},t):yJ(o,t)})}function _J({icon:e,item:t}){let[o,n]=(0,ib.useState)(!1),r=OF(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,sb.sprintf)((0,sb.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:xJ(t)})}function SJ({parent:e,icon:t,label:o}){let n=(0,NF.useSelect)(s=>s(ke).getMetaMenuItems(e),[e]),r=n.length,i=hJ();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,Lt.jsx)(_J,{icon:t,item:n[0]}):(0,Lt.jsxs)(wn,{children:[(0,Lt.jsx)(wn.TriggerButton,{render:(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,Lt.jsx)(wn.Popover,{className:"spacepress-admin-site-hub_help-menu",children:$S(n,i)})]})}var DF=SJ;var kt=c(S(),1),LF=["home","content","commerce","data","site","extensions"],VF={content:(0,ss.__)("Content","spacepress-admin"),commerce:(0,ss.__)("Commerce","spacepress-admin"),data:(0,ss.__)("Data","spacepress-admin"),site:(0,ss.__)("Manage","spacepress-admin"),extensions:(0,ss.__)("Extensions","spacepress-admin"),system:(0,ss.__)("System","spacepress-admin")};function RJ(e,t){return t||(e in VF?VF[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function CJ(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:RJ(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!LF.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...LF,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function kJ(){let e=(0,GS.useSelect)(g=>g(ke).getCurrentNudge(),[]),[t,o]=(0,pa.useState)(),[n,r,i,s]=kF(),l=(0,GS.useSelect)(g=>g(ke).getMenuItems(),[]),d=(0,pa.useMemo)(()=>l.find(g=>g.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",f=({id:g,direction:x})=>{o(x),r(g)},u=g=>{s(i===g?void 0:g)},m=(0,pa.useMemo)(()=>l.filter(g=>g.parent===n),[l,n]),h=(0,pa.useMemo)(()=>d?.parent!==void 0?l.find(({id:g})=>g===d.parent):l[0],[d,l]),b=g=>g.parent_type==="dropdown"?(0,kt.jsx)(kS,{id:g.id,className:"spacepress-admin-sidebar-navigation-item",icon:g.icon,badge:g.badge,isExpanded:i===g.id,onToggle:()=>u(g.id),children:g.label},g.id):g.parent_type==="drilldown"?(0,kt.jsx)(CS,{id:g.id,icon:g.icon,badge:g.badge,onNavigate:f,children:g.label},g.id):g.parent_type==="submenu"?(0,kt.jsx)(ES,{id:g.id,to:g.to,icon:g.icon,badge:g.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:g.label},g.id):(0,kt.jsx)(Mp,{to:g.to,icon:g.icon,badge:g.badge,children:g.label},g.id),v=(0,pa.useMemo)(()=>d?null:CJ(m),[d,m]);return(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,kt.jsx)(_F,{}),(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,kt.jsx)(TS,{isRoot:!d,title:d?d.label:"",backMenuItem:h,animationDirection:t,navigationKey:p,onNavigate:f,content:v?(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:v.map(g=>(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":g.key,children:[g.label&&(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:g.label}),(0,kt.jsx)("div",{role:"list",children:g.items.map(b)})]},g.key))}):(0,kt.jsx)("div",{role:"list",children:m.map(b)})})}),e&&(0,kt.jsx)(si,{children:(0,kt.jsx)(PF,{nudge:e})}),(0,kt.jsx)(Ro,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,kt.jsxs)(Ro,{direction:"row",align:"center",justify:"space-between",children:[(0,kt.jsx)(qV,{}),(0,kt.jsx)(Ro,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,kt.jsx)(DF,{parent:"wp-logo",icon:Ud,label:(0,ss.__)("Help","spacepress-admin")})})]})})]})}var qS=kJ;var ua=c(Oh(),1),fa=c(xe(),1),Zc=c($e(),1);XS();var cb=c(Be(),1);import{useNavigate as TJ}from"@wordpress/route";Ko();function PJ(){let e=TJ(),t=(0,cb.useSelect)(n=>n(ke).getMenuItems(),[]);return{commands:(0,fa.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,Zc._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,Zc.sprintf)((0,Zc.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:RS(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,f=p?p.to:l.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),d()}}))},[t,e])}}function BF(){return(0,ua.useCommandLoader)({name:"spacepress-admin/navigate",hook:PJ}),null}function jF(){let e=(0,cb.useRegistry)(),t=ab(),o=(0,fa.useRef)(!1);(0,fa.useLayoutEffect)(()=>HF(()=>{o.current=!0,e.dispatch(ua.store).open()}),[e]),(0,fa.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(ua.store).isOpen()?o.current||(e.dispatch(ua.store).close(),Bp("palette")):o.current=!1},ua.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='89d0beef98']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","89d0beef98"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding: 20px 24px 16px;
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
  padding: 20px 24px 32px;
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
  color: var(--sp-muted-fg);
  align-items: center;
  gap: 10px;
  padding: 28px 24px;
  font-size: 13px;
  display: flex;
}

.sp-ui-tabs {
  border-bottom: 1px solid var(--sp-border);
  gap: 2px;
  width: 100%;
  padding-inline: 24px;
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
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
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
  --sp-selection-width: 52px;
  --sp-action-width: 72px;
  table-layout: fixed;
  border-collapse: collapse;
  text-align: left;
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
  padding-left: 24px;
}

.sp-ui-table .sp-ui-selection {
  width: var(--sp-selection-width);
  padding-right: 4px;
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
  padding-right: 24px;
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
  text-align: center;
  color: var(--sp-muted-fg);
  padding: 40px 24px;
  font-size: 13px;
}

.sp-ui-pagination {
  color: var(--sp-muted-fg);
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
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
  background: var(--sp-bg);
  border-bottom: 1px solid var(--sp-border);
  flex: none;
  gap: 12px;
  min-height: 69px;
  padding: 16px 24px;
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
  width: 100%;
  max-width: 1160px;
  padding: 28px 24px;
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
    padding-top: 4px;
    position: absolute;
    top: 100%;
    right: 16px;
  }

  .sp-ui-document-title h1 {
    font-size: 19px;
  }

  .sp-ui-document-header, .sp-ui-document-content, .sp-ui-header, .sp-ui-toolbar, .sp-ui-body, .sp-ui-tabs, .sp-ui-pagination {
    padding-inline: 16px;
  }

  .sp-ui-table {
    --sp-title-width: 110px;
    --sp-column-width: 108px;
    --sp-selection-width: 40px;
    --sp-action-width: 56px;
  }

  .sp-ui-table :is(th, td):last-child {
    padding-inline: 8px 16px;
  }

  .sp-ui-table :is(th, td):first-child {
    padding-left: 16px;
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
  align-content: center;
  gap: 1px;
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
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='de699870e6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","de699870e6"),e.appendChild(document.createTextNode(`html:has( > body.spacepress-admin) {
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
`)),document.head.appendChild(e)}var lb=c(Be(),1),zF="core",ZS=!1;async function JS(){if(!ZS){ZS=!0;try{await(0,lb.resolveSelect)(zF).getPostTypes({per_page:-1})}catch{ZS=!1}}}function IJ(){try{let t=(0,lb.select)(zF)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var NJ=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function AJ(e,t){let o=t.filter(n=>n.slug!=="product");return NJ.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function MJ(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function OJ(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=MJ(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function QS(e,t){try{let o=IJ(),n=e.flatMap(i=>AJ(i.path,o));return{menuItems:OJ(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Ko();var eR=c(xe(),1);ii();var UF=c(Be(),1),WF=c(Jt(),1);import{useEntityValidity as DJ}from"@spacepress-admin/admin-toolkit";function db(){let{isEntityValid:e,documentChanges:t}=DJ(),o=(0,UF.useSelect)(i=>i(WF.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function tR(){let{isDirty:e}=db();return(0,eR.useEffect)(()=>{lF(e)},[e]),(0,eR.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Jc=c(P(),1);import{unlock as LJ}from"@spacepress-admin/admin-toolkit";import{privateApis as VJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var oR=c(S(),1),{useRouterState:FJ}=LJ(VJ),HJ=150;function nR(){let{isLoading:e,isTransitioning:t}=FJ({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,Jc.useState)(0),[r,i]=(0,Jc.useState)(!1);return(0,Jc.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},HJ);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Jc.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,oR.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,oR.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}ii();wt();es();var rR=c(Jt(),1),ma=c(Be(),1),GF=c(jp(),1),zn=c($e(),1);et();var qF=c(Rp(),1),ai=c(P(),1);import{errorMessage as BJ,getNoticeFromSettledResults as jJ,saveDirtyEntitiesSettled as zJ,useBlocker as UJ,useRouter as WJ}from"@spacepress-admin/admin-toolkit";var vn=c(S(),1),$J={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function iR(){let e=WJ(),t=(0,ma.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=db(),{clearEntityRecordEdits:s}=(0,ma.useDispatch)(rR.store),{createErrorNotice:l}=(0,ma.useDispatch)(qF.store),d=(0,ma.useSelect)(k=>i.some(E=>k(rR.store).isSavingEntityRecord(E.kind,E.name,E.key)),[i]),[p,f]=(0,ai.useState)(!1),u=(0,ai.useRef)(!1),m=(0,ai.useRef)(!1),h=(0,ai.useRef)(i),b=(0,ai.useRef)(n);b.current=n;let v=p||d||!!r?.saving,g=UJ({shouldBlockFn:({current:k,next:E})=>b.current&&k.pathname!==E.pathname,withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,ai.useEffect)(()=>e.subscribe("onResolved",()=>{if(m.current){for(let k of h.current)k.key!==void 0&&s(k.kind,k.name,k.key);m.current=!1,h.current=[]}}),[s,e]);let x=o?(0,zn.__)("Save changes before leaving?","spacepress-admin"):(0,zn.__)("Fix errors before leaving?","spacepress-admin"),y=o?(0,zn.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,zn.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),C=(0,zn.__)("Discard changes","spacepress-admin"),w=o?(0,zn.__)("Save changes","spacepress-admin"):(0,zn.__)("Continue editing","spacepress-admin"),_=k=>void l(k,{...$J,icon:(0,vn.jsx)(Ke,{icon:C0})}),R=()=>{m.current=!1,h.current=[],g.reset?.()};return g.status==="blocked"?(0,vn.jsx)(ei.Root,{open:!0,title:x,onOpenChange:k=>{k||R()},children:(0,vn.jsxs)(ei.Popup,{children:[(0,vn.jsxs)(ei.Header,{children:[(0,vn.jsx)(ei.Heading,{}),(0,vn.jsx)(ei.CloseIcon,{})]}),(0,vn.jsx)("p",{children:y}),(0,vn.jsxs)(ei.Footer,{children:[(0,vn.jsx)(ho,{variant:"minimal",tone:"neutral",disabled:v,onClick:()=>{m.current=!0,h.current=[...i],(0,GF.doAction)("spAdmin.unsavedChangesDiscarded"),g.proceed()},children:C}),(0,vn.jsx)(ho,{loading:o&&v,disabled:v,loadingAnnouncement:(0,zn.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){R();return}if(!u.current){u.current=!0,f(!0),m.current=!1,h.current=[];try{let k=await zJ({registry:t,dirtyEntityRecords:i});if(r?.dirty&&k.push(...await Promise.allSettled([r.save()])),k.every(N=>N.status==="fulfilled")){g.proceed();return}let E=jJ({results:k,messages:{error:(0,zn.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});E.kind==="error"&&_(E.message)}catch(k){_(BJ(k,(0,zn.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:w})]})]})}):null}var De=c(S(),1),Dee=(0,Tt.lazy)(()=>import("@spacepress-admin/ai-agent")),Lee=(0,Tt.lazy)(()=>Promise.resolve().then(()=>(lj(),cj))),{Outlet:jR,useLoaderData:mj}=Iee(Oee),Vee=.2,ml=(0,Tt.createContext)("");function Fee(e){let t=(0,Tt.useRef)(!1),o=zR({select:m=>m.location.pathname}),n=mj({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=Aee(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,qn.useSelect)(m=>({labels:!l&&i?m(pj.store).getPostType(i)?.labels:void 0,menuItems:m(ke).getMenuItems()}),[l,i]),{fullTitle:f,leafTitle:u}=(0,Tt.useMemo)(()=>{let m=l;!m&&i&&(m=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let h=ob(o,p);if(m){let v=h?.label&&h.to!=="/"&&h.label!==m?h.label:void 0;return{fullTitle:dj(m,v,s),leafTitle:m}}if(!h?.label)return{fullTitle:void 0,leafTitle:void 0};let b=h.parent?p.find(v=>v.id===h.parent)?.label:void 0;return{fullTitle:dj(h.label,b,s),leafTitle:h.label}},[o,l,i,d,p,s]);(0,Tt.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,Tt.useEffect)(()=>{u&&cF(u)},[u]),(0,Tt.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&Mee(u,"assertive")},[u])}function Hee(){let e=(0,qn.useSelect)(g=>g(ke).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Tee(),o=(0,Wb.useViewportMatch)("medium","<"),[n,r]=(0,Tt.useState)(!1),i=(0,Mr.__unstableUseNavigateRegions)(),s=(0,Wb.useReducedMotion)(),l=zR({select:g=>String(g.matches.at(-1)?.routeId??"")}),d=zR({select:g=>g.location.pathname});Fee(l),BF(),jF();let{createErrorNotice:p}=(0,qn.useDispatch)($b.store);function f(g){p((0,fl.sprintf)((0,fl.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),g))}let{canvas:u}=mj({from:l})??{};(0,Tt.useEffect)(()=>{r(!1)},[d,o]);let m=Bn(),h=u?.isPreview&&o&&!m;(0,Tt.useEffect)(()=>{aF(d)},[d]),(0,Tt.useEffect)(()=>{if(!e)return;let g=!0,x;return JS(),import("@spacepress-admin/ai-agent").then(({store:y})=>{g&&(x=y,(0,qn.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>QS((0,qn.select)(ke).getRoutes(),(0,qn.select)(ke).getMenuItems())}))}).catch(()=>{}),()=>{g=!1,x&&(0,qn.dispatch)(x).removeContextEntry("sitemap")}},[e]);let b=(0,De.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:$0,onClick:()=>r(!0),label:(0,fl.__)("Open sidebar","spacepress-admin"),size:"compact"}),v={type:"tween",duration:s?0:Vee,ease:"easeOut"};return(0,De.jsx)(Mr.SlotFillProvider,{children:(0,De.jsxs)(Nee,{children:[(0,De.jsxs)(Ub.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,De.jsx)(nR,{}),(0,De.jsxs)(Ub.ThemeProvider,{color:t.sidebar,children:[o&&!m&&(0,De.jsx)(Pee.SidebarToggleFill,{children:b}),(0,De.jsx)(tR,{}),(0,De.jsx)(iR,{}),(0,De.jsx)(uj.CommandMenu,{}),(0,De.jsx)($b.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,De.jsx)("div",{...i,ref:i.ref,className:G("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,De.jsx)(Mr.__unstableAnimatePresence,{children:o&&n&&(0,De.jsx)(Mr.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:v,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:g=>{g.key==="Escape"&&r(!1)}})}),(0,De.jsx)(Mr.__unstableAnimatePresence,{children:o&&n&&!m&&(0,De.jsx)(Mr.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:v,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,De.jsx)(qS,{})})}),!o&&!m&&(0,De.jsx)(Eee,{ariaLabel:(0,fl.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,De.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,De.jsx)(qS,{})})}),(0,De.jsx)(ml.Provider,{value:"base",children:(0,De.jsx)(jR,{})}),(0,De.jsx)(ml.Provider,{value:"stage",children:(0,De.jsx)(jR,{})}),(0,De.jsx)(ml.Provider,{value:"inspector",children:(0,De.jsx)(jR,{})}),u&&(0,De.jsx)(Ub.ThemeProvider,{color:t.app,children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[h&&(0,De.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,De.jsx)("div",{className:G("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":h}),children:(0,De.jsx)(si,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)(Lee,{currentRouteId:l})})})})]})})]})})]})]}),(0,De.jsx)(fj.PluginArea,{onError:f}),e&&(0,De.jsx)(si,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)(Dee,{})})})]})})}var UR=Hee;DR();BR();function gj(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Lp();ii();Fp();var Zo=c(S(),1),{createRootRoute:Wee,createRoute:hj,createRouter:$ee,createLazyRoute:Gee,createBrowserHistory:vj,useLoaderData:qee,parseHref:_j}=Uee(Bee),gl=e=>import(e);function qR({children:e,wrapperClassname:t}){let{themeColorSettings:o}=zee();return(0,Zo.jsx)(yj.ThemeProvider,{color:o.app,children:(0,Zo.jsx)("div",{className:G("spacepress-admin-layout__surface",t),children:(0,Zo.jsx)(si,{children:e})})})}function Yee(){let e=(0,YR.useContext)(ml);if(!e)return(0,Zo.jsx)(UR,{});if(e==="stage")return(0,Zo.jsx)(qR,{wrapperClassname:"is-stage",children:(0,Zo.jsx)(jee,{children:(0,Zo.jsx)(Jp,{children:(0,Zo.jsx)("h1",{children:(0,wj.__)("Route not found","spacepress-admin")})})})})}var WR=Wee({component:UR,loader:async()=>{await Promise.all([(0,$R.resolveSelect)(GR.store).getEntityRecord("root","__unstableBase"),(0,$R.resolveSelect)(GR.store).getCurrentUser()])}});function bj(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=Qp(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function Kee(e,t){return function(){let{inspector:n}=qee({from:e})??{};switch((0,YR.useContext)(ml)){case"inspector":return t.inspector&&n?(0,Zo.jsx)(qR,{wrapperClassname:"is-inspector",children:(0,Zo.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,Zo.jsx)(qR,{wrapperClassname:"is-stage",children:(0,Zo.jsx)(t.stage,{})}):null}return null}}var xj=({search:e})=>({search:e});function Xee(e,t,o){return o?e.lazy(()=>gl(o).then(n=>Gee(t)({component:Kee(t,n)}))):e}var Zee=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?hj({getParentRoute:()=>WR,loaderDeps:xj,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await gl(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await gl(n);if(s)return bj({...o,...s})(i)}}):hj({getParentRoute:()=>WR,loaderDeps:xj,path:o.path,loader:bj(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return Xee(r,o.path,o.content_module)});return WR.addChildren(t)};function Sj(e){let t=la();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),qc(o)}function Jee(e){return vj({parseLocation:()=>{let t=new URL(window.location.href),o=BS(OS(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return _j(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of MS())n.set(r,i);return Sj(`${window.location.pathname}?${n}`)}})}function Qee(){let e=Bn();return vj({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=BS(e?OS(t):t);return _j(o,window.history.state)},createHref:e?sF:Sj})}function ete(e){if(!la())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,eb(i),s),e.replace=(r,i,s)=>n(r,eb(i),s),e}var Rj=(e=[])=>{let t=Zee(e),{mountPath:o}=Dp(),n=gj(window.location.pathname,o)==="browser"?Qee():Jee(o),r=ete(n);return $ee({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:Yee,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Lp();ii();Fp();Ko();var Cj=c(Be(),1);Ko();var Ej=c(S(),1);function kj(){let t=(0,Cj.useSelect)(r=>r(ke).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,Ej.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var hl=c(S(),1),{RouterProvider:nte}=ote(tte);Pj.default.use(sC);function rte(){let e=(0,Jo.useSelect)(o=>o(ke).getRoutes(),[]),t=(0,Gb.useMemo)(()=>Rj(e),[e]);return(0,hl.jsx)(nte,{router:t})}async function ite(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};fF(l),dF(l),xF(l),e=await Promise.all(e.map(async p=>{if(p.route_module&&p.before_load){let{route:f}=await gl(p.route_module);return{...p,...f}}return p})),e.forEach((0,Jo.dispatch)(ke).registerRoute),t.forEach(p=>{(0,Jo.dispatch)(ke).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,Jo.dispatch)(ke).registerSiteHubHelpMenuItem(p.id,p)}),NV((0,Jo.dispatch)(ke).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let f=await gl(p);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${p}:`,f)}})),r?.dashboard_widget_types&&(0,Jo.dispatch)(ke).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Jo.dispatch)(ke).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Jo.dispatch)(ke).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,Tj.createRoot)(s);return d.render((0,hl.jsxs)(Gb.StrictMode,{children:[(0,hl.jsx)(rte,{}),(0,hl.jsx)(kj,{})]})),()=>{d.unmount();for(let p of e)(0,Jo.dispatch)(ke).unregisterRoute(p.path);for(let p of t)(0,Jo.dispatch)(ke).unregisterMenuItem(p.id);for(let p of o)(0,Jo.dispatch)(ke).unregisterSiteHubHelpMenuItem(p.id)}}var ste=ite;var Or=c(Be(),1);Ko();function ate(e,t){(0,Or.dispatch)(ke).updateMenuItem(e,t)}function cte(e){(0,Or.dispatch)(ke).unregisterSiteHubHelpMenuItem(e)}function lte(e){(0,Or.dispatch)(ke).setNudges(e)}function dte(e){(0,Or.dispatch)(ke).registerDashboardNotice(e)}function pte(e){(0,Or.dispatch)(ke).unregisterDashboardNotice(e)}function ute(e,t){(0,Or.dispatch)(ke).updateDashboardNotice(e,t)}function fte(e){(0,Or.dispatch)(ke).registerModal(e)}function mte(e){(0,Or.dispatch)(ke).unregisterModal(e)}function gte(e){(0,Or.dispatch)(ke).setDashboardContext(e)}Ko();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Lp();ii();export{QS as buildSitemapData,ste as init,Bn as isEmbedded,JS as preloadSitemapData,dte as registerDashboardNotice,fte as registerModal,gte as setDashboardContext,lte as setNudges,Dp as siteConfig,ke as store,pte as unregisterDashboardNotice,mte as unregisterModal,cte as unregisterSiteHubHelpMenuItem,ute as updateDashboardNotice,ate as updateMenuItem};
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
