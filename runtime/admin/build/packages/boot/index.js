import '__i18n__';
var Cj=Object.create;var $b=Object.defineProperty;var kj=Object.getOwnPropertyDescriptor;var Ej=Object.getOwnPropertyNames;var Tj=Object.getPrototypeOf,Pj=Object.prototype.hasOwnProperty;var a=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ze=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),yt=(e,t)=>{for(var o in t)$b(e,o,{get:t[o],enumerable:!0})},Ij=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Ej(t))!Pj.call(e,r)&&r!==o&&$b(e,r,{get:()=>t[r],enumerable:!(n=kj(t,r))||n.enumerable});return e};var c=(e,t,o)=>(o=e!=null?Cj(Tj(e)):{},Ij(t||!e||!e.__esModule?$b(o,"default",{value:e,enumerable:!0}):o,e));var Xn=Ze((dte,qR)=>{"use strict";qR.exports=window.ReactDOM});var KR=Ze(Gb=>{"use strict";var YR=Xn();Gb.createRoot=YR.createRoot,Gb.hydrateRoot=YR.hydrateRoot;var pte});var hl=Ze((fte,XR)=>{"use strict";XR.exports=window.wp.apiFetch});var Zt=Ze((mte,ZR)=>{"use strict";ZR.exports=window.wp.coreData});var Ue=Ze((gte,JR)=>{"use strict";JR.exports=window.wp.data});var qb=Ze((hte,QR)=>{"use strict";QR.exports=window.wp.url});function Qp(e){return e!=="attachment"&&!e.startsWith("wp_")}var Yb=a(()=>{"use strict"});var P=Ze((wte,rC)=>{"use strict";rC.exports=window.React});var Ra=Ze((vte,iC)=>{"use strict";iC.exports=window.wp.theme});function sC(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=sC(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function Nj(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=sC(e))&&(n&&(n+=" "),n+=t);return n}var q,ye=a(()=>{"use strict";q=Nj});var $e=Ze((Ste,aC)=>{"use strict";aC.exports=window.wp.i18n});function qe(e,t){let o=lC.useRef(cC);return o.current===cC&&(o.current=e(t)),o}var lC,cC,io=a(()=>{"use strict";"use client";lC=c(P(),1),cC={}});function ko(e,t,o,n){let r=qe(pC).current;return Aj(r,e,t,o,n)&&uC(r,[e,t,o,n]),r.callback}function dC(e){let t=qe(pC).current;return Mj(t,e)&&uC(t,e),t.callback}function pC(){return{callback:null,cleanup:null,refs:[]}}function Aj(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function Mj(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function uC(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var fs=a(()=>{"use strict";io()});function Ca(e){return Oj>=e}var fC,Oj,eu=a(()=>{"use strict";fC=c(P(),1),Oj=parseInt(fC.version,10)});function Kb(e){if(!mC.isValidElement(e))return null;let t=e,o=t.props;return(Ca(19)?o?.ref:t.ref)??null}var mC,gC=a(()=>{"use strict";mC=c(P(),1);eu()});function bl(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var Xb=a(()=>{"use strict"});function Le(){}var tn,Fe,bt=a(()=>{"use strict";tn=Object.freeze([]),Fe=Object.freeze({})});function hC(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var bC=a(()=>{"use strict"});function xC(e,t){return typeof e=="function"?e(t):e}var yC=a(()=>{"use strict"});function wC(e,t){return typeof e=="function"?e(t):e}var vC=a(()=>{"use strict"});function ot(e,t,o,n,r){if(!o&&!n&&!r&&!e)return tu(t);let i=tu(e);return t&&(i=xl(i,t)),o&&(i=xl(i,o)),n&&(i=xl(i,n)),r&&(i=xl(i,r)),i}function SC(e){if(e.length===0)return _C;if(e.length===1)return tu(e[0]);let t=tu(e[0]);for(let o=1;o<e.length;o+=1)t=xl(t,e[o]);return t}function tu(e){return CC(e)?{...e(_C)}:Dj(e)}function xl(e,t){return CC(t)?t(e):Lj(e,t)}function Dj(e){let t={...e};for(let o in t){let n=t[o];RC(o,n)&&(t[o]=kC(n))}return t}function Lj(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=bl(e.style,n);break}case"className":{e[o]=Zb(e.className,n);break}default:RC(o,n)?e[o]=Fj(e[o],n):e[o]=n}}return e}function RC(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function CC(e){return typeof e=="function"}function Fj(e,t){return t?e?(...o)=>{let n=o[0];if(EC(n)){let i=n;yl(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:kC(t):e}function kC(e){return e&&((...t)=>{let o=t[0];return EC(o)&&yl(o),e(...t)})}function yl(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Zb(e,t){return t?e?t+" "+e:t:e}function EC(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var _C,TC=a(()=>{"use strict";Xb();_C={}});var hi=a(()=>{"use strict";TC()});function ie(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=jj(n));let r=Vj(t,o,n);if(o.enabled===!1)return null;let i=o.state??Fe;return zj(e,n,r,i)}function Vj(e,t,o){let{className:n,style:r}=e,{state:i=Fe,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,f=p?xC(n,i):void 0,u=p?wC(r,i):void 0,g=p?hC(i,d):Fe,h=p&&l?Hj(l):void 0,b=p?bl(g,h)??{}:Fe;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=dC([b.ref,Kb(o),...s]):b.ref=ko(b.ref,Kb(o),s):ko(null,null)),p?(f!==void 0&&(b.className=Zb(b.className,f)),u!==void 0&&(b.style=bl(b.style,u)),b):Fe}function Hj(e){return Array.isArray(e)?SC(e):ot(void 0,e)}function jj(e){if(e?.$$typeof!==Bj)return e;let t=bi.Children.toArray(e)[0];return bi.isValidElement(t)?t:e}function zj(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=ot(o,t.props);return r.ref=o.ref,bi.cloneElement(t,r)}return Uj(e,o)}function Uj(e,t){return e==="button"?(0,Jb.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Jb.createElement)("img",{alt:"",...t,key:t.key}):bi.createElement(e,t)}var bi,Jb,Bj,Me=a(()=>{"use strict";bi=c(P(),1);fs();gC();Xb();bt();bC();yC();vC();hi();Jb=c(P(),1);Bj=Symbol.for("react.lazy")});function Wj(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var $j,Be,Vt=a(()=>{"use strict";$j=Wj("https://base-ui.com/production-error","Base UI"),Be=$j});var S=Ze((Kte,PC)=>{"use strict";PC.exports=window.ReactJSXRuntime});var Gj,wl,Qb=a(()=>{"use strict";Gj=c(P(),1),wl={...Gj}});function Y(e){let t=qe(Yj).current;return t.next=e,qj(t.effect),t.trampoline}function Yj(){let e={next:void 0,callback:Kj,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Kj(){}var ex,qj,Ge=a(()=>{"use strict";"use client";Qb();io();ex=wl.useInsertionEffect,qj=ex&&ex!==wl.useLayoutEffect?ex:e=>e()});var IC,Xj,j,Ce=a(()=>{"use strict";"use client";IC=c(P(),1),Xj=()=>{},j=typeof document<"u"?IC.useLayoutEffect:Xj});function ka(e){NC.useEffect(e,tn)}var NC,ou=a(()=>{"use strict";"use client";NC=c(P(),1);bt()});function bo(){let e=qe(on.create).current;return ka(e.disposeEffect),e}var nu,ioe,tx,ru,on,Zn=a(()=>{"use strict";"use client";io();ou();nu=null,ioe=globalThis.requestAnimationFrame,tx=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},ru=new tx,on=class e{static create(){return new e}static request(t){return ru.request(t)}static cancel(t){return ru.cancel(t)}currentId=nu;request(t){this.cancel(),this.currentId=ru.request(()=>{this.currentId=nu,t()})}cancel=()=>{this.currentId!==nu&&(ru.cancel(this.currentId),this.currentId=nu)};disposeEffect=()=>this.cancel}});function Nn(e){return e==null?e:"current"in e?e.current:e}var ox=a(()=>{"use strict"});function nx(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var AC=a(()=>{"use strict"});var Pe={};yt(Pe,{endingStyle:()=>vl,startingStyle:()=>ms});var ms,vl,iu=a(()=>{"use strict";ms="data-starting-style",vl="data-ending-style"});function Zj(e){if(!su){let t=[];su=t,queueMicrotask(()=>{su=null,rx.flushSync(()=>{for(let o of t)o()})})}su.push(e)}function Ea(e,t=!1,o=!1){let n=bo();return Y((r,i=null)=>{n.cancel();let s=Nn(e);if(s==null)return;let l=s,d=()=>{if(!o){rx.flushSync(r);return}Zj(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(nx(l).map(f=>f.finished.then(Le))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(nx(l).some(u=>u.pending||u.playState!=="finished")){p();return}d()})}if(t){let f=ms;if(!l.hasAttribute(f)){n.request(p);return}let u=new MutationObserver(()=>{l.hasAttribute(f)||(u.disconnect(),p())});u.observe(l,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}n.request(p)})}var rx,su,au=a(()=>{"use strict";"use client";rx=c(Xn(),1);Zn();Ge();bt();ox();AC();iu();su=null});function Eo(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=Y(i),l=Ea(n,o,r);MC.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var MC,xi=a(()=>{"use strict";"use client";MC=c(P(),1);Ge();au()});var Jj,Qj,To,Pt=a(()=>{"use strict";iu();Jj={[ms]:""},Qj={[vl]:""},To={transitionStatus(e){return e==="starting"?Jj:e==="ending"?Qj:null}}});function Jn(e,t=!1,o=!1,n=!1){let[r,i]=ix.useState(e&&t?"idle":void 0),[s,l]=ix.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),j(()=>{if(!e&&s&&r!=="ending"&&o){let d=on.request(()=>{i("ending")});return()=>{on.cancel(d)}}},[e,s,r,o]),j(()=>{if(!e||t||r===void 0)return;let d=on.request(()=>{i(void 0)});return()=>{on.cancel(d)}},[t,e,r]),j(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=on.request(()=>{i("idle")});return()=>{on.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var ix,Ta=a(()=>{"use strict";"use client";ix=c(P(),1);Ce();Zn()});var Pa=a(()=>{"use strict";bt()});function nt(){let e=qe(xo.create).current;return ka(e.disposeEffect),e}var _l,xo,so=a(()=>{"use strict";"use client";io();ou();_l=0,xo=class e{static create(){return new e}currentId=_l;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=_l,o()},t)}isStarted(){return this.currentId!==_l}clear=()=>{this.currentId!==_l&&(clearTimeout(this.currentId),this.currentId=_l)};disposeEffect=()=>this.clear}});var OC=a(()=>{"use strict"});var Toe,Poe,DC=a(()=>{"use strict";Pt();Toe=Pe.startingStyle,Poe=Pe.endingStyle});var LC=a(()=>{"use strict";OC();DC()});var xe=Ze((Noe,FC)=>{"use strict";FC.exports=window.wp.element});function ax(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nz(document)),e.__wpStyleRuntime}function oz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${sx}]`))if(o.getAttribute(sx)===t)return!0;return!1}function VC(e,t,o){if(!e.head)return;let n=ax(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(oz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(sx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function nz(e){let t=ax();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)VC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function rz(e,t){let o=ax();o.styles.set(e,t);for(let n of o.documents.keys())VC(n,e,t)}var sx,ao,Dr=a(()=>{"use strict";sx="data-wp-hash";typeof process>"u",rz("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");ao={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function lx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&sz(document)),e.__wpStyleRuntime}function iz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${cx}]`))if(o.getAttribute(cx)===t)return!0;return!1}function HC(e,t,o){if(!e.head)return;let n=lx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(iz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(cx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function sz(e){let t=lx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)HC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function az(e,t){let o=lx();o.styles.set(e,t);for(let n of o.documents.keys())HC(n,e,t)}var cx,Ht,Qn=a(()=>{"use strict";cx="data-wp-hash";typeof process>"u",az("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');Ht={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function hs({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=gs.useRef(e!==void 0),[i,s]=gs.useState(()=>t),l=r&&e!==void 0?e:i,d=gs.useCallback(p=>{r||s(p)},[]);return[l,d]}var gs,cu=a(()=>{"use strict";"use client";gs=c(P(),1)});function BC(){return lu.useContext(dx)}var lu,dx,px=a(()=>{"use strict";"use client";lu=c(P(),1),dx=lu.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function du(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=Y(r),[,s]=Lr.useState(0),l=qe(lz).current,d=qe(cz).current,p=Lr.useRef(0),f=Lr.useRef(!0),u=Lr.useRef(null),g=Lr.useRef(null),h=Y(()=>{f.current||(f.current=!0,s(_=>_+1))}),b=Y((_,R)=>{d.set(_,R),h()}),v=Y(_=>{d.delete(_),h()}),m=Y(_=>{let R=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(k=>{R.set(k.element,{...k.registration.metadata??{},index:k.index}),o.current[k.index]=k.element,n&&(n.current[k.index]=k.registration.label!==void 0?k.registration.label:k.registration.textRef?.current?.textContent??k.element.textContent)}),p.current=o.current.length,R});function x(_){if(g.current?.disconnect(),g.current=null,typeof MutationObserver!="function"||_.length<2)return;let R=new MutationObserver(E=>{if(!uz(E))return;let N=null;for(let O of _)if(O.isConnected){if(N&&zC(N,O)>0){R.disconnect(),h();return}N=O}});g.current=R;let k=new Set;for(let E=1;E<_.length;E+=1){let N=pz(_[E-1],_[E]);N&&k.add(N)}k.forEach(E=>R.observe(E,{childList:!0}))}let y=Y(()=>{let[_,R]=dz(d),k=m(_),E=u.current,N=!E||E.length!==_.length||_.some((O,M)=>{let W=E[M];return O.index!==W.index||O.element!==W.element||O.registration.index!==W.registration.index||O.registration.metadata!==W.registration.metadata});x(R),u.current=_,f.current=!1,N&&(l.forEach(O=>O(k)),i(k))});j(()=>(!f.current&&u.current&&m(u.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,m]),j(()=>{f.current&&y()}),j(()=>()=>{g.current?.disconnect(),f.current=!0},[]);let C=Y(_=>(l.add(_),()=>{l.delete(_)})),w=Lr.useMemo(()=>({register:b,unregister:v,subscribeMapChange:C,nextIndexRef:p}),[b,v,C,p]);return(0,jC.jsx)(dx.Provider,{value:w,children:t})}function cz(){return new Map}function lz(){return new Set}function dz(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>zC(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function pz(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function uz(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function zC(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Lr,jC,ux=a(()=>{"use strict";"use client";Lr=c(P(),1);io();Ge();Ce();px();jC=c(S(),1)});function uu(){let[,e]=pu.useState({});return pu.useCallback(()=>{e({})},[])}var pu,fx=a(()=>{"use strict";"use client";pu=c(P(),1)});function fz(e,t="mui"){let o=fu.useRef(void 0),n=uu(),r=e??o.current;return fu.useEffect(()=>{o.current==null&&(UC+=1,o.current=`${t}-${UC}`,e==null&&n())},[e,t,n]),r}function yi(e,t){if(WC!==void 0){let o=WC();return e??(t?`${t}-${o}`:o)}return fz(e,t)}var fu,UC,WC,Sl=a(()=>{"use strict";"use client";fu=c(P(),1);Qb();fx();UC=0;WC=wl.useId});function at(e){return yi(e,"base-ui")}var Po=a(()=>{"use strict";"use client";Sl()});function ue(e,t,o,n){let r=!1,i=!1,s=n??Fe;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ut=a(()=>{"use strict";bt()});var te={};yt(te,{cancelOpen:()=>zz,chipRemovePress:()=>Sz,clearPress:()=>_z,closePress:()=>wz,closeWatcher:()=>Oz,decrementPress:()=>kz,disabled:()=>Wz,drag:()=>Vz,escapeKey:()=>Mz,focusOut:()=>Az,imperativeAction:()=>qz,incrementPress:()=>Cz,initial:()=>Gz,inputBlur:()=>Pz,inputChange:()=>Ez,inputClear:()=>Tz,inputPaste:()=>Iz,inputPress:()=>Nz,itemPress:()=>yz,keyboard:()=>Lz,linkPress:()=>vz,listNavigation:()=>Dz,missing:()=>$z,none:()=>mz,outsidePress:()=>xz,pointer:()=>Fz,popupClose:()=>jz,scrub:()=>Bz,siblingOpen:()=>Uz,swipe:()=>Yz,trackPress:()=>Rz,triggerFocus:()=>bz,triggerHover:()=>hz,triggerPress:()=>gz,wheel:()=>Hz,windowResize:()=>Kz});var mz,gz,hz,bz,xz,yz,wz,vz,_z,Sz,Rz,Cz,kz,Ez,Tz,Pz,Iz,Nz,Az,Mz,Oz,Dz,Lz,Fz,Vz,Hz,Bz,jz,zz,Uz,Wz,$z,Gz,qz,Yz,Kz,$C=a(()=>{"use strict";mz="none",gz="trigger-press",hz="trigger-hover",bz="trigger-focus",xz="outside-press",yz="item-press",wz="close-press",vz="link-press",_z="clear-press",Sz="chip-remove-press",Rz="track-press",Cz="increment-press",kz="decrement-press",Ez="input-change",Tz="input-clear",Pz="input-blur",Iz="input-paste",Nz="input-press",Az="focus-out",Mz="escape-key",Oz="close-watcher",Dz="list-navigation",Lz="keyboard",Fz="pointer",Vz="drag",Hz="wheel",Bz="scrub",jz="popup-close",zz="cancel-open",Uz="sibling-open",Wz="disabled",$z="missing",Gz="initial",qz="imperative-action",Yz="swipe",Kz="window-resize"});var ft=a(()=>{"use strict";$C()});function GC(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=BC(),f=bs.useRef(-1),[u,g]=bs.useState(i==null&&t?()=>{if(f.current===-1){let m=p.current;p.current+=1,f.current=m}return f.current}:-1),h=i??u,b=bs.useRef(null),v=bs.useCallback(m=>{let x=b.current;x&&l(x),b.current=m,m&&s(m,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return j(()=>{if(i==null)return d(m=>{let x=b.current?m.get(b.current)?.index:null;x!=null&&g(x)})},[i,d]),{ref:v,index:h}}var bs,qC=a(()=>{"use strict";"use client";bs=c(P(),1);Ce();px()});var ene,tne,YC=a(()=>{"use strict";Pt();ene=Pe.startingStyle,tne=Pe.endingStyle});var KC=a(()=>{"use strict"});var XC=a(()=>{"use strict"});function mu(){return typeof window<"u"}function It(e){return gu(e)?(e.nodeName||"").toLowerCase():"#document"}function Ve(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function tr(e){var t;return(t=(gu(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function gu(e){return mu()?e instanceof Node||e instanceof Ve(e).Node:!1}function Ee(e){return mu()?e instanceof Element||e instanceof Ve(e).Element:!1}function Oe(e){return mu()?e instanceof HTMLElement||e instanceof Ve(e).HTMLElement:!1}function Bo(e){return!mu()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Ve(e).ShadowRoot}function ys(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Bt(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function ZC(e){return/^(table|td|th)$/.test(It(e))}function Rl(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function hu(e){let t=Ee(e)?Bt(e):e;return xs(t.transform)||xs(t.translate)||xs(t.scale)||xs(t.rotate)||xs(t.perspective)||!bu()&&(xs(t.backdropFilter)||xs(t.filter))||Qz.test(t.willChange||"")||eU.test(t.contain||"")}function JC(e){let t=er(e);for(;Oe(t)&&!or(t);){if(hu(t))return t;if(Rl(t))return null;t=er(t)}return null}function bu(){return mx==null&&(mx=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),mx}function or(e){return/^(html|body|#document)$/.test(It(e))}function Bt(e){return Ve(e).getComputedStyle(e)}function Cl(e){return Ee(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function er(e){if(It(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Bo(e)&&e.host||tr(e);return Bo(t)?t.host:t}function QC(e){let t=er(e);return or(t)?(e.ownerDocument||e).body:Oe(t)&&ys(t)?t:QC(t)}function wi(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=QC(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Ve(r);if(i){let l=xu(s);return t.concat(s,s.visualViewport||[],ys(r)?r:[],l&&o?wi(l):[])}else return t.concat(r,wi(r,[],o))}function xu(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var Qz,eU,xs,mx,ct=a(()=>{"use strict";Qz=/transform|translate|scale|rotate|perspective|filter/,eU=/paint|layout|strict|content/,xs=e=>!!e&&e!=="none"});function ek(e=!1){let t=yu.useContext(gx);if(t===void 0&&!e)throw new Error(Be(16));return t}var yu,gx,hx=a(()=>{"use strict";"use client";Vt();yu=c(P(),1),gx=yu.createContext(void 0)});function ok(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:tk.useMemo(()=>{let p={onKeyDown(f){o&&t&&f.key!=="Tab"&&f.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var tk,nk=a(()=>{"use strict";"use client";tk=c(P(),1)});function ve(e){return e?.ownerDocument||document}var jt=a(()=>{"use strict";ct()});function Ia(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(Ve(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var bx=a(()=>{"use strict";jt()});function jo(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=Na.useRef(null),l=ek(!0),d=i??l!==void 0,{props:p}=ok({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),f=Na.useCallback(()=>{let h=s.current;xx(h)&&d&&t&&p.disabled===void 0&&h.disabled&&(h.disabled=!1)},[t,p.disabled,d]);j(f,[f]);let u=Na.useCallback((h={})=>{let{onClick:b,onMouseDown:v,onKeyUp:m,onKeyDown:x,onPointerDown:y,...C}=h;return ot({onClick(w){if(t){w.preventDefault();return}b?.(w)},onMouseDown(w){t||v?.(w)},onKeyDown(w){if(t||(yl(w),x?.(w),w.baseUIHandlerPrevented))return;let _=w.target===w.currentTarget,R=w.currentTarget,k=xx(R),E=!r&&tU(R),N=_&&(r?k:!E),O=w.key==="Enter",M=w.key===" ",W=R.getAttribute("role"),A=W?.startsWith("menuitem")||W==="option"||W==="gridcell";if(_&&d&&M){if(w.defaultPrevented&&A)return;w.preventDefault(),(!r||k)&&(w.preventBaseUIHandler(),Ia(R,w));return}if(!N||r||!M&&!O){_&&E&&M&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),O&&(w.preventBaseUIHandler(),Ia(R,w)))},onKeyUp(w){if(!t){if(yl(w),m?.(w),w.target===w.currentTarget&&r&&d&&xx(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!d&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),Ia(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}y?.(w)}},r?{type:"button"}:{role:"button"},p,C)},[t,p,d,r]),g=Y(h=>{s.current=h,f()});return{getButtonProps:u,buttonRef:g}}function xx(e){return Oe(e)&&e.tagName==="BUTTON"}function tU(e){return Oe(e)&&e.tagName==="A"&&!!e.href}var Na,wu=a(()=>{"use strict";"use client";Na=c(P(),1);ct();Ge();Ce();hi();hx();nk();bx()});var kl=a(()=>{"use strict";wu()});function _e(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var nr=a(()=>{"use strict"});function Je(e){let t=qe(oU,e).current;return t.next=e,j(t.effect),t}function oU(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var vi=a(()=>{"use strict";"use client";Ce();io()});var rk=a(()=>{"use strict"});var ik=a(()=>{"use strict"});var sk=a(()=>{"use strict"});var ak=a(()=>{"use strict"});var ck=a(()=>{"use strict"});var Cne,kne,lk=a(()=>{"use strict";Pt();Cne=Pe.startingStyle,kne=Pe.endingStyle});var dk=a(()=>{"use strict";ik();sk();XC();ak();ck();rk();lk()});function lU(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var dU,pU,pk,ws,vs,vu=a(()=>{"use strict";({userAgent:dU,platform:pU,maxTouchPoints:pk}=lU()),ws=dU.toLowerCase(),vs=pU.toLowerCase()});var vx={};yt(vx,{android:()=>fk,apple:()=>wx,ios:()=>yx,linux:()=>fU,mac:()=>mk,windows:()=>uU});var yx,uk,fk,mk,uU,fU,wx,_x=a(()=>{"use strict";vu();yx=/^i(os$|p)/.test(vs)||vs==="macintel"&&pk>1,uk="android",fk=vs===uk||ws.includes(uk),mk=!yx&&vs.startsWith("mac"),uU=vs.startsWith("win"),fU=!fk&&/^(linux|chrome os)/.test(vs),wx=mk||yx});var Rx={};yt(Rx,{blink:()=>gU,gecko:()=>mU,webkit:()=>Sx});var Sx,mU,gU,gk=a(()=>{"use strict";vu();Sx=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),mU=!Sx&&ws.includes("firefox"),gU=!Sx&&ws.includes("chrom")});var Cx={};yt(Cx,{voiceOver:()=>hU});var hU,hk=a(()=>{"use strict";_x();hU=wx});var kx={};yt(kx,{jsdom:()=>bU});var bU,bk=a(()=>{"use strict";vu();bU=/jsdom|happydom/.test(ws)});var Ex={};yt(Ex,{iOS:()=>xU});var xU,xk=a(()=>{"use strict";xU="@supports (-webkit-touch-callout: none)"});var Qe={};yt(Qe,{engine:()=>Rx,env:()=>kx,mediaQuery:()=>Ex,os:()=>vx,screenReader:()=>Cx});var yk=a(()=>{"use strict";_x();gk();hk();bk();xk()});var nn=a(()=>{"use strict";yk()});function _u(e,t){return ys(e)?e:t}function Sk(e,t,o){return/hidden|clip/.test(e.getComputedStyle(_u(t,o)).overflowY)}function yU(e){if(typeof document>"u")return!1;let t=ve(e);return Ve(t).innerWidth-t.documentElement.clientWidth>0}function wU(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=ve(e),n=o.documentElement,r=o.body,i=_u(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function vU(e){let t=ve(e),o=t.documentElement,n=t.body,r=_u(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function _U(e){let t=ve(e),o=t.documentElement,n=t.body,r=Ve(o),i=0,s=0,l=!1,d=on.create();if(Qe.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let h=r.getComputedStyle(o),b=r.getComputedStyle(n),x=(h.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,wk={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},_k=o.style.scrollBehavior,vk={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let y=o.scrollHeight>o.clientHeight,C=o.scrollWidth>o.clientWidth,w=h.overflowY==="scroll"||b.overflowY==="scroll",_=h.overflowX==="scroll"||b.overflowX==="scroll",R=Math.max(0,r.innerWidth-n.clientWidth),k=Math.max(0,r.innerHeight-n.clientHeight),E=parseFloat(b.marginTop)+parseFloat(b.marginBottom),N=parseFloat(b.marginLeft)+parseFloat(b.marginRight),O=_u(o,n);if(l=wU(e),l){o.style.scrollbarGutter=x,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||w)&&(o.style.overflowY="scroll"),(C||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:E||k?`calc(100dvh - ${E+k}px)`:"100dvh",width:N||R?`calc(100vw - ${N+R}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function f(){Object.assign(o.style,wk),Object.assign(n.style,vk),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=_k)}function u(){f(),d.request(p)}p();let g=_e(r,"resize",u);return()=>{d.cancel(),f(),typeof r.removeEventListener=="function"&&g()}}function Su(e=!0,t=null){j(()=>{if(e)return SU.acquire(t)},[e,t])}var wk,vk,_k,Tx,SU,Px=a(()=>{"use strict";"use client";ct();nr();nn();jt();Ce();so();Zn();wk={},vk={},_k="";Tx=class{lockCount=0;restore=null;timeoutLock=xo.create();timeoutUnlock=xo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=ve(t),n=o.documentElement,r=o.body,i=Ve(n);if(Sk(i,n,r)){let l=new i.MutationObserver(()=>{Sk(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=Qe.os.ios||!yU(t);this.restore=s?vU(t):_U(t)}},SU=new Tx});function Io(e){e.preventDefault(),e.stopPropagation()}function Rk(e){return"nativeEvent"in e}function rr(e){return e.pointerType===""&&e.isTrusted?!0:Qe.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Aa(e){return Qe.env.jsdom?!1:!Qe.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(Qe.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function zo(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function Ck(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var rn=a(()=>{"use strict";nn()});function zt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Bo(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function An(e,t){let o=e;for(;o;){if(Ee(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Bo(o)?o.host:null)}return null}function Ye(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var kk=a(()=>{"use strict";ct()});var El,Ix,Tl,Pl,Nx,Ru,Cu=a(()=>{"use strict";El="data-base-ui-focusable",Ix="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Tl="ArrowLeft",Pl="ArrowRight",Nx="ArrowUp",Ru="ArrowDown"});var T={};yt(T,{align:()=>EU,anchorHidden:()=>Ox,closed:()=>Mx,endingStyle:()=>CU,open:()=>Ax,side:()=>kU,startingStyle:()=>RU});var Ax,Mx,RU,CU,Ox,kU,EU,Ek=a(()=>{"use strict";iu();Ax="data-open",Mx="data-closed",RU=ms,CU=vl,Ox="data-anchor-hidden",kU="data-side",EU="data-align"});var Ne={};yt(Ne,{popupOpen:()=>ku,pressed:()=>Dx});var ku,Dx,Tk=a(()=>{"use strict";ku="data-popup-open",Dx="data-pressed"});var TU,PU,IU,NU,AU,Ma,Pk,Mn,Oa,fe=a(()=>{"use strict";Pt();Ek();Tk();TU={[ku]:""},PU={[ku]:"",[Dx]:""},IU={[Ax]:""},NU={[Mx]:""},AU={[Ox]:""},Ma={open(e){return e?TU:null}},Pk={open(e){return e?PU:null}},Mn={open(e){return e?IU:NU},anchorHidden(e){return e?AU:null}},Oa={...Mn,...To}});var Xne,Il,Eu=a(()=>{"use strict";fe();Xne=Ne.popupOpen,Il="data-trigger-disabled"});function _i(e,t){if(!Ee(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Il);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(Il);return!1}function Tu(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function Ik(e){return e.matches("html,body")}function Fr(e){return Oe(e)&&e.matches(Ix)}function Fx(e){return An(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Ix}`)!=null}function Nl(e){return e?e.getAttribute("role")==="combobox"&&Fr(e):!1}function Nk(e){if(!e||Qe.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function _s(e){return e?e.hasAttribute(El)?e:e.querySelector(`[${El}]`)||e:null}var yo=a(()=>{"use strict";ct();nn();kk();Cu();Eu()});function MU(e,t){return t!=null&&!zo(t)?0:typeof e=="function"?e():e}function On(e,t,o){let n=MU(e,o);return typeof n=="number"?n:n?.[t]}function Vx(e){return typeof e=="function"?e():e}function Pu(e,t){return t||e==="click"||e==="mousedown"}function Ak(e){return e?.includes("mouse")&&e!=="mousedown"}var Al=a(()=>{"use strict";rn();yo()});function OU(e,t){e.current=t.current}function Hx(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=wo.useRef(o),i=wo.useRef(o),s=wo.useRef(null),l=wo.useRef(null),d=nt();return j(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:On(r.current,"open"),close:On(o,"close")}},[o,s,r,i]),(0,Mk.jsx)(Ok.Provider,{value:wo.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function Bx(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=wo.useContext(Ok),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:f,timeout:u}=r,[g,h]=wo.useState(!1),b=wo.useRef(o);return j(()=>{b.current=o},[o]),j(()=>{function v(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,u.clear()}if(i.current&&!o&&i.current===n){if(h(!1),l){let m=n;return u.start(l,()=>{e.select("open")||i.current&&i.current!==m||v()}),()=>{(b.current||i.current!==m)&&u.clear()}}v()}},[o,n,i,s,l,d,p,u,e]),j(()=>{if(!o)return;let v=p.current,m=i.current;u.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:h},i.current=n,s.current={open:0,close:On(d.current,"close")},m!==null&&m!==n?(h(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,ue(te.none))):(h(!1),v?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,u]),j(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,OU(s,d),u.clear()}},[p,i,s,n,d,u]),wo.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:g}),[i,f,s,g])}var wo,Mk,Ok,Dk=a(()=>{"use strict";"use client";wo=c(P(),1);so();Ce();Al();ut();ft();Mk=c(S(),1),Ok=wo.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new xo,currentIdRef:{current:null},currentContextRef:{current:null}})});function co(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Ss=a(()=>{"use strict"});var Lk,Da,Iu,Nu=a(()=>{"use strict";Lk={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Da={...Lk,position:"fixed",margin:0,top:0,left:0},Iu={...Lk,position:"absolute"}});var Au,Fk,La,jx=a(()=>{"use strict";"use client";Au=c(P(),1);Ce();nn();Nu();Fk=c(S(),1),La=Au.forwardRef(function(t,o){let[n,r]=Au.useState();return j(()=>{Qe.screenReader.voiceOver&&Qe.engine.webkit&&r("button")},[]),(0,Fk.jsx)("span",{...t,ref:o,style:Da,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function Ou(e,t,o){return Dn(e,Si(t,o))}function sr(e,t){return typeof e=="function"?e(t):e}function Jt(e){return e.split("-")[0]}function Uo(e){return e.split("-")[1]}function Du(e){return e==="x"?"y":"x"}function Dl(e){return e==="y"?"height":"width"}function No(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Ll(e){return Du(No(e))}function Bk(e,t,o){o===void 0&&(o=!1);let n=Uo(e),r=Ll(e),i=Dl(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Ml(s)),[s,Ml(s)]}function jk(e){let t=Ml(e);return[Mu(e),t,Mu(t)]}function Mu(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function VU(e,t,o){switch(e){case"top":case"bottom":return o?t?Hk:Vk:t?Vk:Hk;case"left":case"right":return t?LU:FU;default:return[]}}function zk(e,t,o,n){let r=Uo(e),i=VU(Jt(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Mu)))),i}function Ml(e){let t=Jt(e);return DU[t]+e.slice(t.length)}function HU(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function Lu(e){return typeof e!="number"?HU(e):{top:e,right:e,bottom:e,left:e}}function Vr(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var Si,Dn,Ri,Ol,ir,DU,Vk,Hk,LU,FU,Hr=a(()=>{"use strict";Si=Math.min,Dn=Math.max,Ri=Math.round,Ol=Math.floor,ir=e=>({x:e,y:e}),DU={left:"right",right:"left",bottom:"top",top:"bottom"};Vk=["left","right"],Hk=["right","left"],LU=["top","bottom"],FU=["bottom","top"]});function Br(e,t){return t<0||t>=e.length}function Rs(e,t){return Ci(e.current,{disabledIndices:t})}function Fa(e,t){return Ci(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function Uk(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>Ci(e,{startingIndex:t,decrement:n,disabledIndices:s}),f,u=!1;if(!r)f=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let g=n?-1:e.length;i&&t!==g?f=-1:(f=n?d:l,u=!0)}else f=p();return{index:Br(e,f)?-1:f,wrapped:u}}function Ci(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&jr(e,i,n));return i}function jr(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!Cs(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function BU(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Cs(e,t=e?Bt(e):null){return!e||!e.isConnected||!t||BU(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Va=a(()=>{"use strict";ct()});function zU(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Bo(o)?o.host:null}function Ux(e){for(let t of Array.from(e.children))if(It(t)==="summary")return t;return null}function UU(e,t){let o=Ux(t);return!!o&&(e===o||de(o,e))}function Wk(e){let t=e?It(e):"";return e!=null&&e.matches(jU)&&(t!=="summary"||e.parentElement!=null&&It(e.parentElement)==="details"&&Ux(e.parentElement)===e)&&(t!=="details"||Ux(e)==null)&&(t!=="input"||e.type!=="hidden")}function $k(e){if(!Wk(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=zU(t)){let o=t!==e,n=It(t)==="slot";if(t.hasAttribute("inert")||o&&It(t)==="details"&&!t.open&&!UU(e,t)||t.hasAttribute("hidden")||!n&&!WU(t,o))return!1}return!0}function WU(e,t){let o=Bt(e);return t?o.display!=="none":Cs(e,o)}function Gk(e){let t=e.tabIndex;if(t<0){let o=It(e);if(o==="details"||o==="audio"||o==="video"||Oe(e)&&e.isContentEditable)return 0}return t}function zx(e){if(It(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function $U(e,t){let o=zx(e);if(!o)return!0;let n=t.find(r=>{let i=zx(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=zx(r);return i?.name===o.name&&i.form===o.form})===o}function qk(e){if(Oe(e)&&It(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Oe(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function Yk(e,t){qk(e).forEach(o=>{Wk(o)&&t.push(o),Yk(o,t)})}function Kk(e,t,o){qk(e).forEach(n=>{Oe(n)&&n.matches(t)&&o.push(n),Kk(n,t,o)})}function Fu(e){return $k(e)&&Gk(e)>=0}function Wx(e){let t=[];return Yk(e,t),t.filter($k)}function Fl(e){let t=Wx(e);return t.filter(o=>Gk(o)>=0&&$U(o,t))}function Xk(e,t){let o=Fl(e),n=o.length;if(n===0)return;let r=zt(ve(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function Vu(e){return Xk(ve(e).body,1)||e}function Hu(e){return Xk(ve(e).body,-1)||e}function ks(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function Zk(e){Fl(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function $x(e){let t=[];Kk(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var jU,Bu=a(()=>{"use strict";ct();jt();yo();Va();jU='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function sn(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...sn(e,r.id,o)])}function Gx(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var Ha=a(()=>{"use strict"});function ar(e){return`data-base-ui-${e}`}var Vl=a(()=>{"use strict"});function Ba(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(ju);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Le;let s=requestAnimationFrame(i);return ju=s,()=>{ju===s&&(cancelAnimationFrame(s),ju=0)}}var ju,qx=a(()=>{"use strict";bt();ju=0});function oE(e){return e?Bo(e)?e.host:oE(e.parentNode):null}function GU(e,t,o,{mark:n=!0}){let r=Qk(t,e),i=n?tE(t,eE(r),new Set(r)):[],s=[],l=[];if(o){let d=Qk(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);tE(t,eE(p),new Set(p)).forEach(u=>{let g=u.getAttribute("aria-hidden"),h=g!==null&&g!=="false",b=(Hl.get(u)||0)+1;Hl.set(u,b),s.push(u),b===1&&h&&zu.add(u),h||u.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(Bl.get(d)||0)+1;Bl.set(d,p),l.push(d),p===1&&d.setAttribute(Jk,"")}),Yx+=1,()=>{s.forEach(d=>{let p=(Hl.get(d)||0)-1;Hl.set(d,p),p||(zu.has(d)||d.removeAttribute("aria-hidden"),zu.delete(d))}),n&&l.forEach(d=>{let p=(Bl.get(d)||0)-1;Bl.set(d,p),p||d.removeAttribute(Jk)}),Yx-=1,Yx||(Hl=new WeakMap,zu=new WeakSet,Bl=new WeakMap)}}function Kx(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=ve(e[0]).body;return GU(e,r,o,{mark:n})}var Jk,Hl,zu,Bl,Yx,Qk,eE,tE,nE=a(()=>{"use strict";ct();jt();Jk="data-base-ui-inert",Hl=new WeakMap,zu=new WeakSet,Bl=new WeakMap,Yx=0;Qk=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=oE(o);return e.contains(n)?n:null}).filter(o=>o!=null),eE=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},tE=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{It(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var rE,Uu,qU,YU,Are,Mre,iE,sE,aE,Es=a(()=>{"use strict";rE={style:{transition:"none"}},Uu="data-base-ui-click-trigger",qU="data-base-ui-swipe-ignore",YU="data-swipe-ignore",Are=`[${qU}]`,Mre=`[${YU}]`,iE={fallbackAxisSide:"none"},sE={fallbackAxisSide:"end"},aE={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Wu(e={}){let{ref:t,container:o,componentProps:n=Fe,elementProps:r}=e,i=yi(),l=Zx()?.portalNode,[d,p]=mt.useState(null),[f,u]=mt.useState(null),g=Y(m=>{m!==null&&u(m)}),h=mt.useRef(null);j(()=>{if(o===null){h.current&&(h.current=null,u(null),p(null));return}let m=(o&&(gu(o)?o:o.current))??l??document.body;if(m==null){h.current&&(h.current=null,u(null),p(null));return}h.current!==m&&(h.current=m,u(null),p(m))},[o,l]);let b=ie("div",n,{ref:[t,g],props:[{id:i,[KU]:""},r]}),v=d&&b?Xx.createPortal(b,d):null;return{node:f,nodeId:mt.isValidElement(b)?b.props.id:void 0,subtree:v}}var mt,Xx,Ts,cE,Zx,KU,jl,$u=a(()=>{"use strict";"use client";mt=c(P(),1),Xx=c(Xn(),1);ct();nr();Ss();Sl();Ce();Ge();bt();jx();Bu();ut();ft();Vl();Me();Es();Ts=c(S(),1),cE=mt.createContext(null),Zx=()=>mt.useContext(cE),KU=ar("portal");jl=mt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:f,nodeId:u,subtree:g}=Wu({container:l,ref:o,componentProps:t,elementProps:p}),h=mt.useRef(null),b=mt.useRef(null),v=mt.useRef(null),m=mt.useRef(null),[x,y]=mt.useState(null),C=mt.useRef(!1),w=x?.modal,_=x?.open,R=!!x&&!x.modal&&x.open&&!!f;mt.useEffect(()=>{if(!f||w)return;function E(N){f&&N.relatedTarget&&ks(N)&&(N.type==="focusin"?C.current&&($x(f),C.current=!1):(Zk(f),C.current=!0))}return co(_e(f,"focusin",E,!0),_e(f,"focusout",E,!0))},[f,w]),j(()=>{!f||_!==!0||!C.current||($x(f),C.current=!1)},[_,f]);let k=mt.useMemo(()=>({beforeOutsideRef:h,afterOutsideRef:b,beforeInsideRef:v,afterInsideRef:m,portalNode:f,setFocusManagerState:y}),[f]);return(0,Ts.jsxs)(mt.Fragment,{children:[g,(0,Ts.jsxs)(cE.Provider,{value:k,children:[R&&f&&(0,Ts.jsx)(La,{"data-type":"outside",ref:h,onFocus:E=>{if(ks(E,f))v.current?.focus();else{let N=x?x.domReference:null;Hu(N)?.focus()}}}),R&&f&&(0,Ts.jsx)("span",{role:d,"aria-owns":u,style:aE}),f&&Xx.createPortal(s,f),R&&f&&(0,Ts.jsx)(La,{"data-type":"outside",ref:b,onFocus:E=>{if(ks(E,f))m.current?.focus();else{let N=x?x.domReference:null;Vu(N)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ue(te.focusOut,E.nativeEvent))}}})]})]})})});function lE(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var dE=a(()=>{"use strict"});var Ps,XU,ZU,JU,ki,an,zr=a(()=>{"use strict";"use client";Ps=c(P(),1),XU=c(S(),1),ZU=Ps.createContext(null),JU=Ps.createContext(null),ki=()=>Ps.useContext(ZU)?.id||null,an=e=>{let t=Ps.useContext(JU);return e??t}});function QU(e,t){let o=Ve(Ye(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(rr(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function Jx(){Ei=Ei.filter(e=>e.deref()?.isConnected)}function uE(e){Jx(),e&&It(e)!=="body"&&(Ei.push(new WeakRef(e)),Ei.length>pE&&(Ei=Ei.slice(-pE)))}function fE(){return Jx(),Ei[Ei.length-1]?.deref()}function eW(e){return e?Fu(e)?e:Fl(e)[0]||e:null}function mE(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=Wx(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Fu(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Ul(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:g,beforeContentFocusGuardRef:h,externalTree:b,getInsideElements:v}=e,m=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:C,dataRef:w}=t.context,_=Y(()=>w.current.floatingContext?.nodeId),R=r===!1,k=Nl(x)&&R,E=Je(r),N=Je(i),O=Je(s),M=Je(f),W=Je(m),A=an(b),F=Zx(),I=Qt.useRef(!1),D=Qt.useRef(!1),G=Qt.useRef(!1),B=Qt.useRef(null),L=Qt.useRef(""),V=Qt.useRef(""),K=Qt.useRef(null),$=Qt.useRef(null),Q=ko(K,h,F?.beforeInsideRef),H=ko($,F?.afterInsideRef),U=nt(),Z=nt(),X=bo(),me=F!=null,oe=_s(y),he=Y((ee=oe)=>ee?Fl(ee):[]),we=Y(()=>v?.().filter(ee=>ee!=null)??[]);Qt.useEffect(()=>{if(n||!d)return;function ee(ae){ae.key==="Tab"&&de(oe,zt(ve(oe)))&&he().length===0&&!k&&Io(ae)}let ge=ve(oe);return _e(ge,"keydown",ee)},[n,oe,d,k,he]),Qt.useEffect(()=>{if(n||!m)return;let ee=ve(oe);function ge(){G.current=!1}function ae(Xe){let le=Ye(Xe),Ae=we(),ne=de(y,le)||de(x,le)||de(F?.portalNode,le)||Ae.some(Ie=>Ie===le||de(Ie,le));G.current=!ne,V.current=Xe.pointerType||"keyboard",An(le,`[${Uu}]`)&&(D.current=!0,Z.start(0,()=>{D.current=!1}))}function Re(){V.current="keyboard"}return co(_e(ee,"pointerdown",ae,!0),_e(ee,"pointerup",ge,!0),_e(ee,"pointercancel",ge,!0),_e(ee,"keydown",Re,!0),ge)},[n,y,x,oe,m,F,Z,we]),Qt.useEffect(()=>{if(n||!p)return;let ee=ve(oe);function ge(){D.current=!0,Z.start(0,()=>{D.current=!1})}function ae(Ae){let ne=Ye(Ae);Fu(ne)&&(B.current=ne)}function Re(Ae){let ne=Ae.relatedTarget,Ie=Ae.currentTarget,it=Ye(Ae);d&&ne==null&&it!=null&&de(y,it)&&uE(it),queueMicrotask(()=>{let pt=_(),z=t.context.triggerElements,J=we(),Te=ne?.hasAttribute(ar("focus-guard"))&&[K.current,$.current,F?.beforeInsideRef.current,F?.afterInsideRef.current,F?.beforeOutsideRef.current,F?.afterOutsideRef.current,Nn(g),Nn(u)].includes(ne),re=!(de(x,ne)||de(y,ne)||de(ne,y)||de(F?.portalNode,ne)||J.some(pe=>pe===ne||de(pe,ne))||z.hasMatchingElement(pe=>de(pe,ne))||Te||A&&(sn(A.nodesRef.current,pt).find(pe=>de(pe.context?.elements.floating,ne)||de(pe.context?.elements.domReference,ne))||Gx(A.nodesRef.current,pt).find(pe=>[pe.context?.elements.floating,_s(pe.context?.elements.floating)].includes(ne)||pe.context?.elements.domReference===ne)));if(Ie===x&&oe&&mE(oe),l&&Ie!==x&&!Cs(it)&&zt(ee)===ee.body){if(Oe(oe)&&(oe.focus(),l==="popup")){X.request(()=>{oe.focus()});return}let pe=he(),Tt=B.current,ht=(Tt&&pe.includes(Tt)?Tt:null)||pe[pe.length-1]||oe;Oe(ht)&&ht.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(k||!d)&&ne&&re&&!D.current&&(k||ne!==fE())&&(I.current=!0,t.setOpen(!1,ue(te.focusOut,Ae)))})}function Xe(){G.current||(w.current.insideReactTree=!0,U.start(0,()=>{w.current.insideReactTree=!1}))}let le=Oe(x)?x:null;if(!(!y&&!le))return co(le&&_e(le,"focusout",Re),le&&_e(le,"pointerdown",ge),y&&_e(y,"focusin",ae),y&&_e(y,"focusout",Re),y&&F&&_e(y,"focusout",Xe,!0))},[n,x,y,oe,d,A,F,t,p,l,he,k,_,w,U,Z,X,u,g,we]),Qt.useEffect(()=>{if(n||!y||!m)return;let ee=Array.from(F?.portalNode?.querySelectorAll(`[${ar("portal")}]`)||[]),ae=(A?Gx(A.nodesRef.current,_()):[]).find(Ie=>Nl(Ie.context?.elements.domReference||null))?.context?.elements.domReference,Xe=[...[y,...ee,K.current,$.current,F?.beforeOutsideRef.current,F?.afterOutsideRef.current,...we()],ae,Nn(g),Nn(u),k?x:null].filter(Ie=>Ie!=null),le=Kx(Xe,{ariaHidden:d||k,mark:!1}),Ae=[y,...ee].filter(Ie=>Ie!=null),ne=Kx(Ae);return()=>{ne(),le()}},[m,n,x,y,d,F,k,A,_,u,g,we]),j(()=>{if(!m||n||!Oe(oe))return;L.current="",V.current="";let ee=ve(oe),ge=zt(ee);queueMicrotask(()=>{let ae=E.current,Re=typeof ae=="function"?ae(M.current||""):ae;if(Re===void 0||Re===!1||de(oe,ge))return;let le=null,Ae=()=>(le==null&&(le=he(oe)),le[0]||oe),ne;Re===!0||Re===null?ne=Ae():ne=Nn(Re),ne=ne||Ae();let Ie=de(oe,zt(ee)),it=w.current.openEvent,pt=it?.type==="mousedown"&&rr(it);Ba(ne,{sync:pt,preventScroll:ne===oe,shouldFocus(){if(!W.current)return!1;if(Ie)return!0;let z=zt(ee);return!(z!==ne&&de(oe,z))}})})},[n,m,oe,he,E,M,W,w]);let ce=Qt.useRef(null);j(()=>{if(n||!oe){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ee=ve(oe),ge=zt(ee),ae=M.current==null;uE(ge);function Re(le){if(le.open||(L.current=QU(le.nativeEvent,V.current)),(le.reason===te.focusOut&&le.triggerElement?.hasAttribute(ar("focus-guard"))||le.reason===te.triggerHover&&le.nativeEvent.type==="mouseleave")&&(I.current=!0),le.reason===te.outsidePress)if(le.nested)I.current=!1;else if(rr(le.nativeEvent)||Aa(le.nativeEvent))I.current=!1;else{let Ae=!1;ve(oe).createElement("div").focus({get preventScroll(){return Ae=!0,!1}}),Ae?I.current=!1:I.current=!0}}C.on("openchange",Re);function Xe(le){let Ae=N.current,ne=typeof Ae=="function"?Ae(le):Ae;if(ne===void 0||ne===!1)return null;ne===null&&(ne=!0);let Ie=x?.isConnected?x:null,it=ge?.isConnected&&It(ge)!=="body"?ge:null,pt=ae?it||Ie:Ie||it;return pt||(pt=fE()||null),typeof ne=="boolean"?pt:Nn(ne)||pt||null}return()=>{C.off("openchange",Re);let le=zt(ee),Ae=we(),ne=de(y,le)||Ae.some(J=>J===le||de(J,le))||A&&sn(A.nodesRef.current,_(),!1).some(J=>de(J.context?.elements.floating,le)),Ie=N.current,it=L.current,pt=Xe(it),z={cancelled:!1};ce.current=z,queueMicrotask(()=>{ce.current===z&&(ce.current=null);let J=eW(pt),Te=O.current??typeof Ie!="boolean";if(!z.cancelled&&Ie&&!I.current&&Oe(J)&&(!(!Te&&J!==le&&le!==ee.body)||ne)){let re={preventScroll:!0};it==="keyboard"&&(re.focusVisible=!0),J.focus(re)}I.current=!1})}},[n,y,oe,N,O,M,C,A,x,_,we]),j(()=>{if(!Qe.engine.webkit||m||!y)return;let ee=zt(ve(y));!Oe(ee)||!Fr(ee)||de(y,ee)&&ee.blur()},[m,y]),j(()=>{if(!(n||!F))return F.setFocusManagerState({modal:d,closeOnFocusOut:p,open:m,onOpenChange:t.setOpen,domReference:x}),()=>{F.setFocusManagerState(null)}},[n,F,d,m,t,p,x]),j(()=>{if(!(n||!oe))return mE(oe),()=>{queueMicrotask(Jx)}},[n,oe]);let be=!n&&(d?!k:!0)&&(me||d);return(0,zl.jsxs)(Qt.Fragment,{children:[be&&(0,zl.jsx)(La,{"data-type":"inside",ref:Q,onFocus:ee=>{if(d){let ge=he();Ba(ge[ge.length-1])}else F?.portalNode&&(I.current=!1,ks(ee,F.portalNode)?Vu(x)?.focus():Nn(g??F.beforeOutsideRef)?.focus())}}),o,be&&(0,zl.jsx)(La,{"data-type":"inside",ref:H,onFocus:ee=>{d?Ba(he()[0]):F?.portalNode&&(p&&(I.current=!0),ks(ee,F.portalNode)?Hu(x)?.focus():Nn(u??F.afterOutsideRef)?.focus())}})]})}var Qt,zl,pE,Ei,gE=a(()=>{"use strict";"use client";Qt=c(P(),1);ct();nr();Ss();fs();vi();Ge();Ce();so();nn();Zn();jt();jx();yo();rn();Bu();Ha();Va();ut();ft();Vl();qx();nE();$u();zr();Es();ox();zl=c(S(),1);pE=20,Ei=[]});function $l(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=te.triggerPress}=t,p=e.context.dataRef,f=Wl.useRef(void 0),u=bo(),g=nt(),h=Wl.useMemo(()=>{function b(m,x,y,C){let w=ue(d,x,y);m&&C==="touch"&&l>0?g.start(l,()=>{e.setOpen(!0,w)}):e.setOpen(m,w)}function v(m,x,y){let C=p.current.openEvent,w=e.select("domReferenceElement")!==x;return m&&w||!m||!r?!0:C&&(typeof s=="function"?s():s)?!y(C.type):!1}return{onPointerDown(m){f.current=zo(m.pointerType,!0)&&Aa(m.nativeEvent)?"virtual":m.pointerType},onMouseDown(m){let x=f.current,y=m.nativeEvent,C=e.select("open");if(m.button!==0||n==="click"||zo(x,!0)&&i)return;let w=v(C,m.currentTarget,E=>E==="click"||E==="mousedown"),_=Ye(y),R=Fr(_);if(R||x==="virtual"){b(w,y,R?_:m.currentTarget,x);return}let k=m.currentTarget;u.request(()=>{b(w,y,k,x)})},onClick(m){if(n==="mousedown-only")return;let x=f.current;if(n==="mousedown"&&x){f.current=void 0;return}if(zo(x,!0)&&i)return;let y=e.select("open"),C=v(y,m.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");b(C,m.nativeEvent,m.currentTarget,x)},onKeyDown(){f.current=void 0}}},[p,n,i,d,e,s,r,u,g,l]);return Wl.useMemo(()=>o?{reference:h}:Fe,[o,h])}var Wl,hE=a(()=>{"use strict";"use client";Wl=c(P(),1);Zn();so();bt();yo();rn();ut();ft()});function tW(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,g=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),u-=o||0,g-=n||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,g=l&&t.y!=null?t.y:g),r=!0,{width:p,height:f,x:u,y:g,top:g,right:u+p,bottom:g+f,left:u}}}}function bE(e){return e!=null&&e.clientX!=null}function Qx(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=Ao.useRef(!1),p=Ao.useRef(null),[f,u]=Ao.useState(),[g,h]=Ao.useState([]),b=Y(C=>{e.set("positionReference",C)}),v=Y((C,w,_)=>{d.current||l.current.openEvent&&!bE(l.current.openEvent)||e.set("positionReference",tW(_??s,{x:C,y:w,axis:n,dataRef:l,pointerType:f}))}),m=Y(C=>{r?p.current||(v(C.clientX,C.clientY,C.currentTarget),h([])):v(C.clientX,C.clientY,C.currentTarget)}),x=zo(f)?i:r;Ao.useEffect(()=>{if(!o){b(s);return}if(!x)return;function C(){p.current?.(),p.current=null}let w=Ve(i);function _(R){let k=Ye(R);de(i,k)?C():v(R.clientX,R.clientY)}return!l.current.openEvent||bE(l.current.openEvent)?p.current=_e(w,"mousemove",_):b(s),C},[x,o,i,l,s,e,v,b,g]),Ao.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Ao.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),Ao.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let y=Ao.useMemo(()=>{function C(w){u(w.pointerType)}return{onPointerDown:C,onPointerEnter:C,onMouseMove:m,onMouseEnter:m}},[m]);return Ao.useMemo(()=>o?{reference:y,trigger:y}:{},[o,y])}var Ao,xE=a(()=>{"use strict";"use client";Ao=c(P(),1);nr();Ge();ct();yo();rn()});function oW(){return!1}function nW(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Is(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=oW,bubbles:l,externalTree:d}=t,p=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:g}=e.context,h=an(d),b=Y(typeof r=="function"?r:()=>!1),v=typeof r=="function"?b:r,m=v!==!1,x=Y(()=>i),{escapeKey:y,outsidePress:C}=nW(l),w=lo.useRef(!1),_=lo.useRef(!1),R=lo.useRef(!1),k=lo.useRef(!1),E=lo.useRef(!1),N=lo.useRef(""),O=lo.useRef(null),M=nt(),W=nt(),A=nt(),F=Y(()=>{W.clear(),u.current.insideReactTree=!1}),I=Y(H=>{let U=u.current.floatingContext?.nodeId;return(h?sn(h.nodesRef.current,U):[]).some(X=>X.context?.open&&!X.context.dataRef.current[H])}),D=Y(H=>Tu(H,e.select("floatingElement"))||Tu(H,e.select("domReferenceElement"))),G=Y(H=>{s()&&e.setOpen(!1,ue(te.triggerPress,H.nativeEvent))}),B=Y(H=>{if(!p||!o||!n||H.key!=="Escape")return;let U=Rk(H)?H.nativeEvent:H;if(E.current||U.isComposing||!y&&I("__escapeKeyBubbles"))return;let Z=ue(te.escapeKey,U);e.setOpen(!1,Z),Z.isCanceled||H.preventDefault(),!y&&!Z.isPropagationAllowed&&H.stopPropagation()}),L=Y(()=>{u.current.insideReactTree=!0,W.start(0,F)}),V=Y(H=>{if(!p||!o||H.button!==0)return;let U=Ye(H.nativeEvent);de(e.select("floatingElement"),U)&&(w.current||(w.current=!0,_.current=!1))}),K=Y(H=>{!p||!o||(H.defaultPrevented||H.nativeEvent.defaultPrevented)&&w.current&&(_.current=!0)});lo.useEffect(()=>{function H(U){U.open||(k.current=!1)}return g.on("openchange",H),()=>{g.off("openchange",H)}},[g]),lo.useEffect(()=>F,[F]),lo.useEffect(()=>{if(!p||!o)return p||(k.current=!1,E.current=!1,N.current="",O.current=null),F;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=C;let H=new xo,U=ve(f);function Z(){A.clear(),E.current=!0}function X(){E.current=!0,A.start(Qe.engine.webkit?5:0,()=>{E.current=!1})}function me(){R.current=!0,H.start(0,()=>{R.current=!1})}function oe(){w.current=!1,_.current=!1}function he(){let z=N.current,J=z==="pen"||!z?"mouse":z,Te=x(),re=typeof Te=="function"?Te():Te;return typeof re=="string"?re:re[J]}function we(z){let J=he();return J==="intentional"&&z.type!=="click"||J==="sloppy"&&z.type==="click"}function ce(z){let J=u.current.floatingContext?.nodeId,Te=h&&sn(h.nodesRef.current,J).some(re=>Tu(z,re.context?.elements.floating));return D(z)||Te}function be(z){if(we(z)){z.type!=="click"&&!D(z)&&(H.clear(),R.current=!1),F();return}if(u.current.insideReactTree){F();return}let J=Ye(z),Te=`[${ar("inert")}]`,re=Ee(J)?J.getRootNode():null,pe=Array.from((Bo(re)?re:ve(e.select("floatingElement"))).querySelectorAll(Te)),Tt=e.context.triggerElements;if(J&&(Tt.hasElement(J)||Tt.hasMatchingElement(tt=>de(tt,J))))return;let ht=Ee(J)?J:null;for(;ht&&!or(ht);){let tt=er(ht);if(or(tt)||!Ee(tt))break;ht=tt}if(!(pe.length&&Ee(J)&&!Ik(J)&&!de(J,e.select("floatingElement"))&&pe.every(tt=>!de(ht,tt)))){if(Oe(J)&&!("touches"in z)){let tt=or(J),Ft=Bt(J),Vo=/auto|scroll/,mi=tt||Vo.test(Ft.overflowX),Or=tt||Vo.test(Ft.overflowY),Ho=mi&&J.clientWidth>0&&J.scrollWidth>J.clientWidth,En=Or&&J.clientHeight>0&&J.scrollHeight>J.clientHeight,Qo=Ft.direction==="rtl",Tn=En&&(Qo?z.offsetX<=J.offsetWidth-J.clientWidth:z.offsetX>J.clientWidth),At=Ho&&z.offsetY>J.clientHeight;if(Tn||At)return}if(!ce(z)){if(he()==="intentional"){if(z.detail!==0&&!rr(z)&&!k.current)return;if(R.current){H.clear(),R.current=!1;return}}typeof v=="function"&&!v(z)||I("__outsidePressBubbles")||(e.setOpen(!1,ue(te.outsidePress,z)),F())}}}function ee(z){he()!=="sloppy"||z.pointerType==="touch"||!e.select("open")||!o||D(z)||be(z)}function ge(z){if(he()!=="sloppy"||!e.select("open")||!o||D(z))return;let J=z.touches[0];J&&(O.current={startTime:Date.now(),startX:J.clientX,startY:J.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},M.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function ae(z,J){let Te=Ye(z);if(!Te)return;let re=_e(Te,z.type,()=>{J(z),re()})}function Re(z){N.current="touch",ae(z,ge)}function Xe(z){M.clear(),z.type==="pointerdown"&&(z.button===0&&(k.current=!0),N.current=z.pointerType),!(z.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&ae(z,J=>{J.type==="pointerdown"?ee(J):be(J)})}function le(z){if(z.type==="pointercancel"&&(k.current=!1),!w.current)return;let J=_.current;if(oe(),he()==="intentional"){if(z.type==="pointercancel"){J&&me();return}if(!ce(z)){if(J){me();return}typeof v=="function"&&!v(z)||(H.clear(),R.current=!0,F())}}}function Ae(z){if(he()!=="sloppy"||!O.current||D(z))return;let J=z.touches[0];if(!J)return;let Te=Math.abs(J.clientX-O.current.startX),re=Math.abs(J.clientY-O.current.startY),pe=Math.sqrt(Te*Te+re*re);pe>5&&(O.current.dismissOnTouchEnd=!0),pe>10&&(be(z),M.clear(),O.current=null)}function ne(z){ae(z,Ae)}function Ie(z){he()!=="sloppy"||!O.current||D(z)||(O.current.dismissOnTouchEnd&&be(z),M.clear(),O.current=null)}function it(z){ae(z,Ie)}let pt=co(n&&co(_e(U,"keydown",B),_e(U,"compositionstart",Z),_e(U,"compositionend",X)),m&&co(_e(U,"click",Xe,!0),_e(U,"pointerdown",Xe,!0),_e(U,"pointerup",le,!0),_e(U,"pointercancel",le,!0),_e(U,"mousedown",Xe,!0),_e(U,"mouseup",le,!0),_e(U,"touchstart",Re,{capture:!0,passive:!0}),_e(U,"touchmove",ne,{capture:!0,passive:!0}),_e(U,"touchend",it,{capture:!0,passive:!0})));return()=>{pt(),H.clear(),oe(),R.current=!1}},[u,f,n,m,v,p,o,y,C,B,F,x,I,D,h,e,M,A]);let $=lo.useMemo(()=>({onKeyDown:B,onPointerDown:G,onClick:G}),[B,G]),Q=lo.useMemo(()=>({onKeyDown:B,onPointerDown:K,onMouseDown:K,onClickCapture:L,onMouseDownCapture(H){L(),V(H)},onPointerDownCapture(H){L(),V(H)},onMouseUpCapture:L,onTouchEndCapture:L,onTouchMoveCapture:L}),[B,L,V,K]);return lo.useMemo(()=>o?{reference:$,floating:Q,trigger:$}:{},[o,$,Q])}var lo,yE=a(()=>{"use strict";"use client";lo=c(P(),1);nr();Ss();jt();Ge();so();ct();nn();zr();ut();ft();Vl();yo();rn();Ha()});var wE=a(()=>{"use strict"});var ja,Gu=a(()=>{"use strict";Vt();ut();ft();ja=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(Be(99,this.componentName,t,this.componentName));o.setOpen(!0,ue(te.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ue(te.imperativeAction))}}});function vE(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),j(()=>{let u={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ee(d)&&(u.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(u.positionReference=d),n.update(u)},[l,r,d,p,n]),n.context.onOpenChange=f,n.context.nested=i,n}var _E=a(()=>{"use strict";"use client";Ce();ct()});function qu(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=Y(r),{mounted:d,setMounted:p,transitionStatus:f}=Jn(t,!1,!1,s),u=t?!1:n;j(()=>{t&&l(!1)},[t,l]);let g=ey.useRef(d),h=ey.useRef(!1),b=uu(),v=()=>{g.current=!1,p(!1),i()};j(()=>{g.current=d,h.current&&(h.current=!1,!t&&d&&v())});let m=Y(()=>{if(g.current){if(t){h.current=!0,b();return}v()}});return Eo({enabled:d&&!t&&!u,open:t,ref:o,onComplete(){t||m()}}),{mounted:d,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:m}}var ey,ty=a(()=>{"use strict";"use client";ey=c(P(),1);Ge();Ce();fx();Ta();xi()});function CE(e){return t=>t==="touch"?e.current:!0}function Yu(e,t=!1){let o=yi(),n=ki()!=null,r=qe(()=>e(o,n)).current;return vE({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function Ku({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function SE(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function rW(e,t){let o=oy.useRef(null);return Y(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),SE(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),SE(t))})}function ny(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function ry(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function kE(e,t,o,n={}){let r=o.reason,i=r===te.triggerHover,s=t&&r===te.triggerFocus,l=!t&&(r===te.triggerPress||r===te.escapeKey),d=ry(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let f=ny(e.state,t,o.trigger,d()),u={...n.extraState,...f};s?u.instantType="focus":l?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?RE.flushSync(p):p()}function Xu(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=rW(e,o),s=Y(d=>{let p=o.select("open"),f=o.select("activeTriggerId");if(f===e){let u={activeTriggerElement:d,...p?n:null};o.update(u);return}if(f==null&&p&&!o.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(u)}}),l=Y(d=>{i(d),d&&s(d)});return j(()=>(l(t.current),()=>l(null)),[l,t,o,e]),j(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function Zu(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=oy.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");j(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let f=e.select("activeTriggerId"),u=null;if(f){let g=e.context.triggerElements.getById(f);if(g)n.current=f,g!==e.state.activeTriggerElement&&(p.activeTriggerElement=g);else{for(let[h,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h;break}p.activeTriggerId===void 0&&(n.current===f?u=f:n.current=null)}}else n.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&d===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[h,b]=g.value;p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),u&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let g=ue(te.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function Ju(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=qu({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return qe(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Qu(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:Fe,inactiveTriggerProps:Fe,popupProps:Fe})},[e])}function EE(e,t){j(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),j(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var oy,RE,za,iy=a(()=>{"use strict";"use client";oy=c(P(),1),RE=c(Xn(),1);bt();Sl();Ge();Ce();io();Cu();zr();_E();ty();ut();ft();za={tabIndex:-1,[El]:""}});var cr,TE=a(()=>{"use strict";cr=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var PE=a(()=>{"use strict"});function Gl(){return{s:aW,v:void 0,o:null,p:null}}function cW(e){return e instanceof NE?e.deref():e}function lW(e,t={}){let o=Gl(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,f=!1;function u(){l>=r&&(s=o,o=Gl(),l=0)}function g(){let h=o,{length:b}=arguments;for(let x=0,y=b;x<y;x++){let C=arguments[x];if(typeof C=="function"||typeof C=="object"&&C!==null){let w=h.o;w===null&&(h.o=w=new WeakMap);let _=w.get(C);_===void 0?(h=Gl(),w.set(C,h)):h=_}else{let w=h.p;w===null&&(h.p=w=new Map);let _=w.get(C);_===void 0?(h=Gl(),w.set(C,h),l++):h=_}}if(h.s===ef)return h.v;if(s!==null){let x=s;for(let y=0,C=b;y<C;y++){let w=arguments[y],_;if(typeof w=="function"||typeof w=="object"&&w!==null){let R=x.o;_=R!==null?R.get(w):void 0}else{let R=x.p;_=R!==null?R.get(w):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===ef){let y=h;return y.s=ef,y.v=x.v,u(),x.v}}let v=h,m=e.apply(null,arguments);if(p++,n){let x=cW(d);x!=null&&n(x,m)&&(m=x,p!==0&&p--),d=typeof m=="object"&&m!==null||typeof m=="function"?new NE(m):m}return v.s=ef,v.v=m,i&&u(),m}return g.clearCache=()=>{o=Gl(),s=null,l=0,g.resetResultsCount()},g.resultsCount=()=>p,g.resetResultsCount=()=>{p=0},g}function dW(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function pW(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function uW(e){let t=Array.isArray(e[0])?e[0]:e;return pW(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function AE(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),dW(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let f={...o,...d},{memoize:u,memoizeOptions:g=[],argsMemoize:h=lW,argsMemoizeOptions:b=[]}=f,v=IE(g),m=IE(b),x=uW(r),y=u(function(){return i++,p.apply(null,arguments)},...v),C=!0,w=h(function(){s++;let{length:R}=x,k=new Array(R);for(let E=0;E<R;E++)k[E]=x[E].apply(null,arguments);return l=y.apply(null,k),l},...m);return Object.assign(w,{resultFunc:p,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}function fW(e){let t;return{get(o){return t&&e(t.key,o)?t.value:sy},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function mW(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return sy}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:f}=p;for(let u=0;u<f;u++){let g=p[u];if(d(g.value,l))return g}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function hW(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function ay(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=gW,maxSize:r=1,resultEqualityCheck:i}=o,s=hW(n),l=0,d=r<=1?fW(s):mW(r,s);function p(){let f=d.get(arguments);if(f===sy){if(f=e.apply(null,arguments),l++,i){let u=d.findMatchingEntry(f,i);u&&(f=u.value,l!==0&&l--)}d.put(arguments,f)}return f}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var iW,sW,NE,aW,ef,sy,IE,gW,cy=a(()=>{"use strict";iW=class{constructor(e){this.value=e}deref(){return this.value}},sW=()=>typeof WeakRef>"u"?iW:WeakRef,NE=sW(),aW=0,ef=1;sy=Symbol("NOT_FOUND");IE=e=>Array.isArray(e)?e:[e];gW=(e,t)=>e===t});var ME=a(()=>{"use strict";cy()});var OE,bW,xW,Dse,DE=a(()=>{"use strict";Vt();cy();ME();OE={maxSize:1,equalityCheck:Object.is},bW=AE({memoize:ay,memoizeOptions:OE}),xW=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...OE,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[u=>u,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(Be(2));return(u,g,h,b)=>{let v=u.__cacheKey__;v||(v={id:i},u.__cacheKey__=v,i+=1);let m=r.get(v);if(!m){let x=l,y=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{x=[...l.slice(0,-1),()=>y[0],s];break}case 2:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}o&&(x=[...x,o]),m=bW(...x),m.selectorArgs=y,r.set(v,m)}switch(p){case 3:m.selectorArgs[2]=b;case 2:m.selectorArgs[1]=h;case 1:m.selectorArgs[0]=g;case 0:default:}switch(p){case 0:return m(u);case 1:return m(u,g);case 2:return m(u,g,h);default:return m(u,g,h,b)}}}},Dse=xW()});var FE=Ze(LE=>{"use strict";var Ua=P();function yW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var wW=typeof Object.is=="function"?Object.is:yW,vW=Ua.useState,_W=Ua.useEffect,SW=Ua.useLayoutEffect,RW=Ua.useDebugValue;function CW(e,t){var o=t(),n=vW({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return SW(function(){r.value=o,r.getSnapshot=t,ly(r)&&i({inst:r})},[e,o,t]),_W(function(){return ly(r)&&i({inst:r}),e(function(){ly(r)&&i({inst:r})})},[e]),RW(o),o}function ly(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!wW(e,o)}catch{return!0}}function kW(e,t){return t()}var EW=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?kW:CW;LE.useSyncExternalStore=Ua.useSyncExternalStore!==void 0?Ua.useSyncExternalStore:EW});var ql=Ze((Vse,VE)=>{"use strict";VE.exports=FE()});var BE=Ze(HE=>{"use strict";var tf=P(),TW=ql();function PW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var IW=typeof Object.is=="function"?Object.is:PW,NW=TW.useSyncExternalStore,AW=tf.useRef,MW=tf.useEffect,OW=tf.useMemo,DW=tf.useDebugValue;HE.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=AW(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=OW(function(){function d(h){if(!p){if(p=!0,f=h,h=n(h),r!==void 0&&s.hasValue){var b=s.value;if(r(b,h))return u=b}return u=h}if(b=u,IW(f,h))return b;var v=n(h);return r!==void 0&&r(b,v)?(f=h,b):(f=h,u=v)}var p=!1,f,u,g=o===void 0?null:o;return[function(){return d(t())},g===null?void 0:function(){return d(g())}]},[t,o,n,r]);var l=NW(e,i[0],i[1]);return MW(function(){s.hasValue=!0,s.value=l},[l]),DW(l),l}});var zE=Ze((Bse,jE)=>{"use strict";jE.exports=BE()});function WE(){return py}function $E(e){dy.push(e)}function Yl(e){let t=(o,n)=>{let r=qe(LW).current,i;try{py=r;for(let s of dy)s.before(r);i=e(o,n);for(let s of dy)s.after(r);r.didInitialize=!0}finally{py=void 0}return i};return t.displayName=e.displayName||e.name,t}function of(e){return UE.forwardRef(Yl(e))}function LW(){return{didInitialize:!1}}var UE,dy,py,Wa=a(()=>{"use strict";UE=c(P(),1);io();dy=[]});function nf(e,t,o,n,r){return VW(e,t,o,n,r)}function HW(e,t,o,n,r){let i=GE.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,uy.useSyncExternalStore)(e.subscribe,i,i)}function BW(e,t,o,n,r){let i=WE();if(!i)return HW(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function jW(e,t,o,n,r){return(0,qE.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var GE,uy,qE,FW,VW,rf=a(()=>{"use strict";GE=c(P(),1),uy=c(ql(),1),qE=c(zE(),1);eu();Wa();FW=Ca(19),VW=FW?BW:jW;$E({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,uy.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var sf,fy=a(()=>{"use strict";rf();sf=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return nf(this,t,o,n,r)}}});var Ns,cn,YE=a(()=>{"use strict";"use client";Ns=c(P(),1);fy();rf();Ge();Ce();bt();cn=class extends sf{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){Ns.useDebugValue(t);let n=this;j(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;j(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);j(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){Ns.useDebugValue(t);let n=this,r=o!==void 0;j(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return Ns.useDebugValue(t),nf(this,this.selectors[t],o,n,r)}useContextCallback(t,o){Ns.useDebugValue(t);let n=Y(o??Le);this.context[t]=n}useStateSetter(t){let o=Ns.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var af,zW,UW,KE,XE=a(()=>{"use strict";"use client";af=c(P(),1),zW=c(Xn(),1),UW=c(ql(),1),KE=c(S(),1)});var $a=a(()=>{"use strict";PE();DE();rf();fy();YE();XE()});var Ur=a(()=>{"use strict";yo();Ha();rn();Va();Bu()});var WW,Ga,my=a(()=>{"use strict";$a();dE();Ur();WW={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Ga=class extends cn{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:lE(),nested:n,triggerElements:i},WW),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&Ck(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function lf(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Ga({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Fe,inactiveTriggerProps:Fe,popupProps:Fe}}function JE(e,t){return t!==void 0&&cf(e)&&Kl(e)===t}function $W(e,t){return JE(e,t)?!0:t!==void 0&&cf(e)&&Kl(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Kl,cf,ZE,df,QE=a(()=>{"use strict";bt();my();Kl=e=>e.triggerIdProp??e.activeTriggerId,cf=e=>e.openProp??e.open,ZE=e=>(e.popupElement?.id??e.floatingId)||void 0;df={open:cf,mounted:e=>e.mounted,transitionStatus:e=>cf(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Kl,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:ZE,isTriggerActive:(e,t)=>t!==void 0&&Kl(e)===t,isOpenedByTrigger:(e,t)=>JE(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Kl(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>$W(e,t)?ZE(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function pf(e){let t=gy.useCallback(n=>e===void 0?Le:e.subscribeStore(n),[e]),o=gy.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,e5.useSyncExternalStore)(t,o,()=>e?.serverStore)}var gy,e5,t5=a(()=>{"use strict";"use client";gy=c(P(),1),e5=c(ql(),1);bt()});var ln=a(()=>{"use strict";wE();Gu();iy();TE();QE();t5()});function hy(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=yi(),i=ki()!=null,s=qe(()=>new Ga({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new cr,floatingId:r,syncOnly:!1,nested:i})).current;return j(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ee(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var o5=a(()=>{"use strict";"use client";ct();Sl();Ce();io();ln();zr();my()});function xy(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=lr.useRef(!1),l=lr.useRef(null),d=lr.useRef(!0),p=nt();lr.useEffect(()=>{let u=e.select("domReferenceElement");if(!o)return;let g=Ve(u);function h(){let m=e.select("domReferenceElement");!e.select("open")&&Oe(m)&&m===zt(ve(m))&&(s.current=!0,l.current=m)}function b(){d.current=!0}function v(){d.current=!1}return co(_e(g,"blur",h),by&&_e(g,"keydown",b,!0),by&&_e(g,"pointerdown",v,!0))},[e,o]),lr.useEffect(()=>{if(!o)return;function u(g){if(g.reason===te.triggerPress||g.reason===te.escapeKey){let h=e.select("domReferenceElement");Ee(h)&&(l.current=h,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,o,e]);let f=lr.useMemo(()=>{function u(){s.current=!1,l.current=null}return{onMouseLeave(){u()},onFocus(g){let h=g.currentTarget;if(s.current){if(l.current===h)return;u()}let b=Ye(g.nativeEvent);if(Ee(b)){if(by&&!g.relatedTarget){if(!d.current&&!Fr(b))return}else if(!Nk(b))return}let v=_i(g.relatedTarget,e.context.triggerElements),{nativeEvent:m,currentTarget:x}=g;if(e.select("open")&&v||!n){e.setOpen(!0,ue(te.triggerFocus,m,x));return}p.start(n,()=>{s.current||e.setOpen(!0,ue(te.triggerFocus,m,x))})},onBlur(g){u();let h=g.relatedTarget,b=g.nativeEvent,v=Ee(h)&&h.hasAttribute(ar("focus-guard"))&&h.getAttribute("data-type")==="outside";p.start(0,()=>{let m=e.select("domReferenceElement"),x=zt(ve(m));!h&&x===m||de(i.current.floatingContext?.refs.floating.current,x)||de(m,x)||v||_i(h??x,e.context.triggerElements)||e.setOpen(!1,ue(te.triggerFocus,b))})}}},[i,n,e,p]);return lr.useMemo(()=>o?{reference:f,trigger:f}:{},[o,f])}var lr,by,n5=a(()=>{"use strict";"use client";lr=c(P(),1);nr();nn();Ss();jt();so();ct();Vl();yo();ut();ft();by=Qe.os.mac&&Qe.engine.webkit});function qa(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&uf.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),uf.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function ff(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=uf.get(o);i&&i!==e&&qa(i),qa(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,uf.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Ya(e){let t=e.context.dataRef.current,o=qe(()=>t.hoverInteractionState??yy.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),ka(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var yy,uf,mf=a(()=>{"use strict";"use client";ou();io();so();Ur();yy=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new xo;restTimeout=new xo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},uf=new WeakMap});function vy(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=an(),f=ki(),u=Ya(e),g=nt(),h=Y(()=>Pu(d.current.openEvent?.type,u.interactedInside)),b=Y(()=>Ak(d.current.openEvent?.type)),v=Y(()=>{qa(u)});j(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,v())},[i,u,v]),wy.useEffect(()=>v,[v]),j(()=>{if(o&&i&&u.handleCloseOptions?.blockPointerEvents&&b()&&Ee(l)&&s){let m=l,x=s,y=ve(s),C=p?.nodesRef.current.find(k=>k.id===f)?.context?.elements.floating;C&&(C.style.pointerEvents="");let w=u.pointerEventsScopeElement!==x?u.pointerEventsScopeElement:null,_=C!==x?C:null,R=u.handleCloseOptions?.getScope?.()??w??_??An(m,"[data-rootownerid]")??y.body;return ff(u,{scopeElement:R,referenceElement:m,floatingElement:x}),()=>{v()}}},[o,i,l,s,u,b,p,f,v]),wy.useEffect(()=>{if(!o)return;function m(){return!!(p&&f&&sn(p.nodesRef.current,f).length>0)}function x(k){let E=On(n,"close",u.pointerType),N=()=>{e.setOpen(!1,ue(te.triggerHover,k)),p?.events.emit("floating.closed",k)};E?u.openChangeTimeout.start(E,N):(u.openChangeTimeout.clear(),N())}function y(k){let E=Ye(k);if(!Fx(E)){u.interactedInside=!1;return}u.interactedInside=An(E,"[aria-haspopup]")!=null}function C(){u.openChangeTimeout.clear(),g.clear(),p?.events.off("floating.closed",_),v()}function w(k){if(m()&&p){p.events.on("floating.closed",_);return}if(_i(k.relatedTarget,e.context.triggerElements))return;let E=d.current.floatingContext?.nodeId??r,N=k.relatedTarget;if(!(p&&E&&Ee(N)&&sn(p.nodesRef.current,E,!1).some(M=>de(M.context?.elements.floating,N)))){if(u.handler){u.handler(k);return}v(),b()&&!h()&&x(k)}}function _(k){!p||!f||m()||g.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,ue(te.triggerHover,k)),p.events.emit("floating.closed",k)})}let R=s;return co(R&&_e(R,"mouseenter",C),R&&_e(R,"mouseleave",w),R&&_e(R,"pointerdown",y,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,h,v,u,p,f,g])}var wy,r5=a(()=>{"use strict";"use client";wy=c(P(),1);nr();Ss();Ce();jt();Ge();so();ct();ut();ft();zr();yo();Ha();mf();Al()});function _y(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=GW,externalTree:p,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:g,shouldOpen:h,guardStaleOpen:b=!1}=t,{dataRef:v,events:m}=e.context,x=an(p),y=Ya(e),C=Ti.useRef(!1),w=Je(r),_=Je(n),R=Je(s),k=Je(o),E=Je(h),N=Je(g),O=Y(()=>Pu(v.current.openEvent?.type,y.interactedInside)),M=Y(()=>E.current?.()!==!1),W=Y((I,D,G)=>{let B=e.context.triggerElements;if(B.hasElement(D))return!I||!de(I,D);if(!Ee(G))return!1;let L=G;return B.hasMatchingElement(V=>de(V,L))&&(!I||!de(I,L))}),A=Y(()=>{if(!y.handler)return;ve(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),F=Y(()=>{qa(y)});return f&&(y.handleCloseOptions=r?.__options),Ti.useEffect(()=>A,[A]),Ti.useEffect(()=>{if(!o)return;function I(D){D.open?C.current=!1:(C.current=D.reason===te.triggerHover,A(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return m.on("openchange",I),()=>{m.off("openchange",I)}},[o,m,y,A]),Ti.useEffect(()=>{if(!o)return;function I(K,$=!0){let Q=On(_.current,"close",y.pointerType);Q?y.openChangeTimeout.start(Q,()=>{e.setOpen(!1,ue(te.triggerHover,K)),x?.events.emit("floating.closed",K)}):$&&(y.openChangeTimeout.clear(),e.setOpen(!1,ue(te.triggerHover,K)),x?.events.emit("floating.closed",K))}let D=d.current??(f?e.select("domReferenceElement"):null);if(!Ee(D))return;function G(K){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!zo(y.pointerType))return;let $=Vx(R.current),Q=On(_.current,"open",y.pointerType),H=Ye(K),U=K.currentTarget??null,Z=e.select("domReferenceElement"),X=U;if(Ee(H)&&!e.context.triggerElements.hasElement(H)){for(let ae of e.context.triggerElements.elements())if(de(ae,H)){X=ae;break}}Ee(U)&&Ee(Z)&&!e.context.triggerElements.hasElement(U)&&de(U,Z)&&(X=Z);let me=X==null?!1:W(Z,X,H),oe=e.select("open"),he=N.current?.()??e.select("transitionStatus")==="ending",we=!oe&&he&&C.current,ce=!me&&Ee(X)&&Ee(Z)&&de(Z,X)&&we,be=$>0&&!Q,ee=me&&(oe||we)||ce,ge=!oe||me;if(ee){M()&&e.setOpen(!0,ue(te.triggerHover,K,X));return}be||(Q?y.openChangeTimeout.start(Q,()=>{ge&&M()&&e.setOpen(!0,ue(te.triggerHover,K,X))}):ge&&M()&&e.setOpen(!0,ue(te.triggerHover,K,X)))}function B(K){if(O()){F();return}A();let $=e.select("domReferenceElement"),Q=ve($);y.restTimeout.clear(),y.restTimeoutPending=!1;let H=v.current.floatingContext??u?.();if(_i(K.relatedTarget,e.context.triggerElements))return;if(w.current&&H){e.select("open")||y.openChangeTimeout.clear();let Z=d.current;y.handler=w.current({...H,tree:x,x:K.clientX,y:K.clientY,onClose(){F(),A(),k.current&&!O()&&Z===e.select("domReferenceElement")&&I(K,!0)}}),Q.addEventListener("mousemove",y.handler),y.handler(K);return}(y.pointerType==="touch"?!de(e.select("floatingElement"),K.relatedTarget):!0)&&I(K)}function L(K){de(D,K.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let V=b?_e(D,"mouseout",L):void 0;return l?co(_e(D,"mousemove",G,{once:!0}),_e(D,"mouseenter",G),_e(D,"mouseleave",B),V):co(_e(D,"mouseenter",G),_e(D,"mouseleave",B),V)},[A,F,v,_,e,o,w,y,f,W,O,i,l,R,d,x,k,u,N,M,b]),Ti.useMemo(()=>{if(!o)return;function I(D){y.pointerType=D.pointerType}return{onPointerDown:I,onPointerEnter:I,onMouseMove(D){let{nativeEvent:G}=D,B=D.currentTarget,L=e.select("domReferenceElement"),V=e.select("open"),K=W(L,B,D.target);if(i&&!zo(y.pointerType))return;if(V&&K&&y.handleCloseOptions?.blockPointerEvents){let H=e.select("floatingElement");if(H){let U=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;ff(y,{scopeElement:U,referenceElement:B,floatingElement:H})}}let $=Vx(R.current);if(V&&!K||$===0||!K&&y.restTimeoutPending&&D.movementX**2+D.movementY**2<2)return;y.restTimeout.clear();function Q(){if(y.restTimeoutPending=!1,O())return;let H=e.select("open");!y.blockMouseMove&&(!H||K)&&M()&&e.setOpen(!0,ue(te.triggerHover,G,B))}y.pointerType==="touch"?i5.flushSync(()=>{Q()}):K&&V?Q():(y.restTimeoutPending=!0,y.restTimeout.start($,Q))}}},[o,y,O,W,i,e,R,M])}var Ti,i5,GW,s5=a(()=>{"use strict";"use client";Ti=c(P(),1),i5=c(Xn(),1);nr();Ss();jt();Ge();vi();ct();ut();ft();zr();yo();rn();mf();Al();GW={current:null}});function a5(e){return Qe.engine.webkit&&e.movementX===0&&e.movementY===0}function hf(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function gf(e,t){return hf(t,e===Nx||e===Ru,e===Tl||e===Pl)}function Sy(e,t,o){return hf(t,e===Ru,o?e===Tl:e===Pl)||e==="Enter"||e===" "||e===""}function qW(e,t,o){return hf(t,o?e===Tl:e===Pl,e===Ru)}function YW(e,t,o,n){let r=o?e===Pl:e===Tl,i=e===Nx;return t==="both"||t==="horizontal"&&n?e==="Escape":hf(t,r,i)}function Ry(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:g="auto",focusItemOnHover:h=!0,openOnArrowKeyDown:b=!0,disabledIndices:v=void 0,orientation:m="vertical",triggerOrientation:x=m,parentOrientation:y,id:C,resetOnPointerLeave:w=!0,externalTree:_,nestedReturnFocusRef:R,grid:k}=t,E=k!=null,N=e.useState("open"),O=e.useState("floatingElement"),M=e.useState("domReferenceElement"),W=e.context.dataRef,A=_s(O),F=Nl(M),I=Je(A),D=ki(),G=an(_),B=eo.useRef(g),L=eo.useRef(s??-1),V=eo.useRef(null),K=eo.useRef(!0),$=Y(z=>{r(L.current===-1?null:L.current,z)}),Q=eo.useRef(!!O),H=eo.useRef(N),U=eo.useRef(!1),Z=eo.useRef(!1),X=eo.useRef(null),me=Je(v),oe=Je(N),he=Je(s),we=Je(w),ce=bo(),be=bo(),ee=Y(()=>{ce.cancel();function z(pe){u||(X.current=Ba(pe,{sync:U.current,preventScroll:!0}))}let J=o.current[L.current],Te=Z.current;J&&z(J),(U.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[L.current]||J;if(!pe)return;J||z(pe),Ae&&(Te||!K.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});j(()=>{W.current.orientation=m},[W,m]),j(()=>{N||(V.current=null),(!N||g!=="auto")&&(B.current=g)},[N,g]),j(()=>{i&&(N&&O?(L.current=s??-1,B.current&&s!=null&&(Z.current=!0,$())):Q.current&&(L.current=-1,$()))},[i,N,O,s,$]),j(()=>{if(i){if(!N){U.current=!1;return}if(O)if(n==null){if(U.current=!1,he.current!=null)return;if(Q.current&&(L.current=-1,ee()),(!H.current||!Q.current)&&B.current&&(V.current!=null||B.current===!0&&V.current==null)){let z=0,J=()=>{o.current[0]==null?(z<2&&(z?re=>be.request(re):queueMicrotask)(J),z+=1):(L.current=V.current==null||Sy(V.current,x,f)||p?Rs(o):Fa(o),V.current=null,$())};J()}}else Br(o.current,n)||(L.current=n,ee(),Z.current=!1)}},[i,N,O,n,he,p,o,x,f,$,ee,be]),j(()=>{if(!i||O||!G||u||!Q.current)return;let z=G.nodesRef.current,J=z.find(pe=>pe.id===D)?.context?.elements.floating,Te=zt(ve(M??J??null)),re=z.some(pe=>pe.context&&de(pe.context.elements.floating,Te));J&&!re&&K.current&&J.focus({preventScroll:!0})},[i,O,M,G,D,u]),j(()=>{H.current=N,Q.current=!!O});let ge=n!=null,ae=Y(z=>{if(!oe.current)return;let J=o.current.indexOf(z.currentTarget);J!==-1&&(L.current!==J||n!==J)&&(L.current=J,$(z))}),Re=Y(()=>y??G?.nodesRef.current.find(z=>z.id===D)?.context?.dataRef?.current.orientation),Xe=Y(()=>Rs(o,me.current)),le=Y(z=>{if(K.current=!1,U.current=!0,z.which===229||!oe.current&&z.currentTarget===I.current)return;if(p&&YW(z.key,m,f,E)){gf(z.key,Re())||Io(z),e.setOpen(!1,ue(te.listNavigation,z.nativeEvent));let pe=R?.current??M;Oe(pe)&&pe.focus();return}n!=null&&n!==L.current&&!Br(o.current,n)&&(L.current=n);let J=L.current,Te=Rs(o,v),re=Fa(o,v);if(F||(z.key==="Home"&&(Io(z),L.current=Te,$(z)),z.key==="End"&&(Io(z),L.current=re,$(z))),k!=null){let pe=k(z,L.current,o,m,d,f,v,Te,re);if(pe!=null&&pe!==L.current&&(L.current=pe,$(z)),m==="both")return}if(gf(z.key,m)){Io(z);let pe=zt(z.currentTarget.ownerDocument);if(N&&!u&&de(z.currentTarget,pe)&&!o.current.some(tt=>tt!=null&&de(tt,pe))){L.current=Sy(z.key,m,f)?Te:re,$(z),n===L.current&&ee();return}let{index:Tt,wrapped:ht}=Uk(o.current,J,{decrement:!Sy(z.key,m,f),loopFocus:d,allowEscape:l,disabledIndices:v,minIndex:Te,maxIndex:re});ht&&(U.current=!1),L.current=Tt,$(z)}}),Ae=eo.useMemo(()=>({onFocus(J){U.current=!0,ae(J)},onClick({currentTarget:J}){u||J.focus({preventScroll:!0})},onMouseMove(J){a5(J)||(U.current=!0,Z.current=!1,h&&ae(J))},onPointerLeave(J){if(!oe.current||!K.current||J.pointerType==="touch")return;U.current=!0;let Te=J.relatedTarget;if(!(!h||o.current.includes(Te))&&we.current&&(X.current?.(),X.current=null,L.current=-1,$(J),!u)){let re=I.current,pe=zt(ve(re));re&&de(re,pe)&&re.focus({preventScroll:!0})}}}),[ae,oe,I,h,o,$,we,u]),ne=eo.useMemo(()=>u&&N&&ge&&{"aria-activedescendant":`${C}-${n}`},[u,N,ge,C,n]),Ie=eo.useMemo(()=>({...F?{}:ne,onKeyDown(z){if(z.key==="Tab"&&z.shiftKey&&N&&!u){let J=Ye(z.nativeEvent);if(J&&!de(I.current,J))return;Io(z);let Te=ue(te.focusOut,z.nativeEvent);e.setOpen(!1,Te);let re=R?.current??M;!Te.isCanceled&&Oe(re)&&re.focus();return}le(z)},onPointerMove(z){a5(z)||(K.current=!0)}}),[ne,le,I,F,e,N,u,M,R]),it=eo.useMemo(()=>{function z(re){e.setOpen(!0,ue(te.listNavigation,re.nativeEvent,re.currentTarget))}function J(re){g==="auto"&&rr(re.nativeEvent)&&(B.current=!u)}function Te(re){B.current=g,g==="auto"&&Aa(re.nativeEvent)&&(B.current=!0)}return{onKeyDown(re){let pe=e.select("open");K.current=!1;let Tt=re.key.startsWith("Arrow"),ht=qW(re.key,Re(),f),tt=gf(re.key,pe?m:x),Ft=(p?ht:tt)||re.key==="Enter"||re.key.trim()==="";if(u&&pe&&(!p||Fr(re.currentTarget)))return le(re);if(!(!pe&&!b&&Tt)){if(Ft){let Vo=gf(re.key,Re());V.current=p&&Vo?null:re.key}if(p){ht&&(Io(re),pe?(L.current=Xe(),$(re),u&&I.current?.focus()):z(re));return}tt&&(he.current!=null&&(L.current=he.current),Io(re),!pe&&b?z(re):le(re),pe&&$(re))}},onFocus(re){re.target===re.currentTarget&&e.select("open")&&!u&&(L.current=-1,$(re))},onPointerDown:Te,onPointerEnter:Te,onMouseDown:J,onClick:J}},[le,g,Xe,p,$,e,b,m,x,Re,f,he,u,I]),pt=eo.useMemo(()=>({...ne,...it}),[ne,it]);return eo.useMemo(()=>i?{reference:pt,floating:Ie,item:Ae,trigger:it}:{},[i,pt,Ie,it,Ae])}var eo,c5=a(()=>{"use strict";"use client";eo=c(P(),1);Zn();Ce();jt();Ge();vi();nn();ct();ut();ft();zr();Va();Cu();yo();qx();rn()});function Cy(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:f=null}=t,u=Y(l),g=e.useState("open"),h=nt(),b=As.useRef(""),v=As.useRef(f??r??-1),m=As.useRef(null),x=Y(w=>{function _(F){return n?.current[F]}function R(F){let I=_(F);return I&&!Cs(I)||I?.matches(":disabled")?!1:s==null||!jr(tn,F,s)}function k(F,I,D=0){if(F.length===0)return-1;let G=(D%F.length+F.length)%F.length,B=I.toLowerCase();for(let L=0;L<F.length;L+=1){let V=(G+L)%F.length;if(!(!F[V]?.toLowerCase().startsWith(B)||!R(V)))return V}return-1}let E=o.current;if(b.current.length>0&&w.key===" "&&(Io(w),u?.(!0)),b.current.length>0&&b.current[0]!==" "&&k(E,b.current)===-1&&w.key!==" "&&u?.(!1),E==null||w.key.length!==1||w.ctrlKey||w.metaKey||w.altKey)return;g&&w.key!==" "&&(Io(w),u?.(!0));let N=b.current==="";N&&(v.current=f??r??-1),E.every((F,I)=>F&&R(I)?F[0]?.toLowerCase()!==F[1]?.toLowerCase():!0)&&b.current===w.key&&(b.current="",v.current=m.current),b.current+=w.key,h.start(p,()=>{b.current="",v.current=m.current,u?.(!1)});let W=((N?f??r??-1:v.current)??0)+1,A=k(E,b.current,W);A!==-1?(i?.(A,w),m.current=A):w.key!==" "&&(b.current="",u?.(!1))}),y=Y(w=>{let _=w.relatedTarget,R=e.select("domReferenceElement"),k=e.select("floatingElement");de(R,_)||de(k,_)||(h.clear(),b.current="",v.current=m.current,u?.(!1))});j(()=>{!g&&f!==null||(h.clear(),m.current=null,b.current!==""&&(b.current="",u?.(!1)))},[g,f,h,u]);let C=As.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return As.useMemo(()=>d?{reference:C,floating:C}:{},[d,C])}var As,l5=a(()=>{"use strict";"use client";As=c(P(),1);Ce();Ge();so();bt();Va();yo();rn()});function bf(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function xf(e,t,o,n,r,i,s,l,d,p){let f=!1;return bf(e,t,o,n,r,i)&&(f=!f),bf(e,t,r,i,s,l)&&(f=!f),bf(e,t,s,l,d,p)&&(f=!f),bf(e,t,d,p,o,n)&&(f=!f),f}function XW(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function yf(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function ky(e={}){let{blockPointerEvents:t=!1}=e,o=new xo,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:f})=>{let u=s?.split("-")[0],g=!1,h=null,b=null,v=typeof performance<"u"?performance.now():0;function m(y,C){let w=performance.now(),_=w-v;if(h===null||b===null||_===0)return h=y,b=C,v=w,!1;let R=y-h,k=C-b,E=R*R+k*k,N=_*_*KW;return h=y,b=C,v=w,E<N}function x(){o.clear(),d()}return function(C){o.clear();let w=l.domReference,_=l.floating;if(!w||!_||u==null||r==null||i==null)return;let{clientX:R,clientY:k}=C,E=Ye(C),N=C.type==="mouseleave",O=de(_,E),M=de(w,E);if(O&&(g=!0,!N))return;if(M&&(g=!1,!N)){g=!0;return}if(N&&Ee(C.relatedTarget)&&de(_,C.relatedTarget))return;function W(){return!!(f&&sn(f.nodesRef.current,p).length>0)}function A(){W()||x()}if(W())return;let F=w.getBoundingClientRect(),I=_.getBoundingClientRect(),D=r>I.right-I.width/2,G=i>I.bottom-I.height/2,B=I.width>F.width,L=I.height>F.height,V=(B?F:I).left,K=(B?F:I).right,$=(L?F:I).top,Q=(L?F:I).bottom;if(u==="top"&&i>=F.bottom-1||u==="bottom"&&i<=F.top+1||u==="left"&&r>=F.right-1||u==="right"&&r<=F.left+1){A();return}let H=!1;switch(u){case"top":H=yf(R,k,V,F.top+1,K,I.bottom-1);break;case"bottom":H=yf(R,k,V,I.top+1,K,F.bottom-1);break;case"left":H=yf(R,k,I.right-1,Q,F.left+1,$);break;case"right":H=yf(R,k,F.right-1,Q,I.left+1,$);break;default:}if(H)return;if(g&&!XW(R,k,F)){A();return}if(!N&&m(R,k)){A();return}let U=!1;switch(u){case"top":{let Z=B?st/2:st*4,X=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i+st+1,he=D||B?I.bottom-st:I.top,we=D?B?I.bottom-st:I.top:I.bottom-st;U=xf(R,k,X,oe,me,oe,I.left,he,I.right,we);break}case"bottom":{let Z=B?st/2:st*4,X=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i-st,he=D||B?I.top+st:I.bottom,we=D?B?I.top+st:I.bottom:I.top+st;U=xf(R,k,X,oe,me,oe,I.left,he,I.right,we);break}case"left":{let Z=L?st/2:st*4,X=L||G?i+Z:i-Z,me=L?i-Z:G?i+Z:i-Z,oe=r+st+1,he=G||L?I.right-st:I.left,we=G?L?I.right-st:I.left:I.right-st;U=xf(R,k,he,I.top,we,I.bottom,oe,X,oe,me);break}case"right":{let Z=L?st/2:st*4,X=L||G?i+Z:i-Z,me=L?i-Z:G?i+Z:i-Z,oe=r-st,he=G||L?I.left+st:I.right,we=G?L?I.left+st:I.right:I.left+st;U=xf(R,k,oe,X,oe,me,he,I.top,we,I.bottom);break}default:}U?g||o.start(40,A):A()}};return n.__options={...e,blockPointerEvents:t},n}var d5,KW,st,p5=a(()=>{"use strict";ct();so();yo();Ha();d5=.1,KW=d5*d5,st=.5});function u5(e,t,o){let{reference:n,floating:r}=e,i=No(t),s=Ll(t),l=Dl(s),d=Jt(t),p=i==="y",f=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,g=n[l]/2-r[l]/2,h;switch(d){case"top":h={x:f,y:n.y-r.height};break;case"bottom":h={x:f,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:u};break;case"left":h={x:n.x-r.width,y:u};break;default:h={x:n.x,y:n.y}}let b=Uo(t);return b&&(h[s]+=g*(b==="end"?1:-1)*(o&&p?-1:1)),h}async function f5(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:g=!1,padding:h=0}=sr(t,e),b=Lu(h),m=l[g?u==="floating"?"reference":"floating":u],x=Vr(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(m)))==null||o?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:f,strategy:d})),y=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,C=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),w=await(i.isElement==null?void 0:i.isElement(C))&&await(i.getScale==null?void 0:i.getScale(C))||{x:1,y:1},_=Vr(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:C,strategy:d}):y);return{top:(x.top-_.top+b.top)/w.y,bottom:(_.bottom-x.bottom+b.bottom)/w.y,left:(x.left-_.left+b.left)/w.x,right:(_.right-x.right+b.right)/w.x}}async function JW(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=Jt(o),l=Uo(o),d=No(o)==="y",p=h5.has(s)?-1:1,f=i&&d?-1:1,u=sr(t,e),{mainAxis:g,crossAxis:h,alignmentAxis:b}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return l&&typeof b=="number"&&(h=l==="end"?b*-1:b),d?{x:h*f,y:g*p}:{x:g*p,y:h*f}}var ZW,m5,g5,h5,b5,x5,y5,w5,v5=a(()=>{"use strict";Hr();Hr();ZW=50,m5=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:f5},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=u5(p,n,d),g=n,h=0,b={};for(let v=0;v<i.length;v++){let m=i[v];if(!m)continue;let{name:x,fn:y}=m,{x:C,y:w,data:_,reset:R}=await y({x:f,y:u,initialPlacement:n,placement:g,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});f=C??f,u=w??u,b[x]={...b[x],..._},R&&h<ZW&&(h++,typeof R=="object"&&(R.placement&&(g=R.placement),R.rects&&(p=R.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):R.rects),{x:f,y:u}=u5(p,g,d)),v=-1)}return{x:f,y:u,placement:g,strategy:r,middlewareData:b}},g5=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:g,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:v=!0,...m}=sr(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let x=Jt(r),y=No(l),C=Jt(l)===l,w=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=g||(C||!v?[Ml(l)]:jk(l)),R=b!=="none";!g&&R&&_.push(...zk(l,v,b,w));let k=[l,..._],E=await d.detectOverflow(t,m),N=[],O=((n=i.flip)==null?void 0:n.overflows)||[];if(f&&N.push(E[x]),u){let F=Bk(r,s,w);N.push(E[F[0]],E[F[1]])}if(O=[...O,{placement:r,overflows:N}],!N.every(F=>F<=0)){var M,W;let F=(((M=i.flip)==null?void 0:M.index)||0)+1,I=k[F];if(I&&(!(u==="alignment"?y!==No(I):!1)||O.every(B=>No(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:F,overflows:O},reset:{placement:I}};let D=(W=O.filter(G=>G.overflows[0]<=0).sort((G,B)=>G.overflows[1]-B.overflows[1])[0])==null?void 0:W.placement;if(!D)switch(h){case"bestFit":{var A;let G=(A=O.filter(B=>{if(R){let L=No(B.placement);return L===y||L==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(L=>L>0).reduce((L,V)=>L+V,0)]).sort((B,L)=>B[1]-L[1])[0])==null?void 0:A[0];G&&(D=G);break}case"initialPlacement":D=l;break}if(r!==D)return{reset:{placement:D}}}return{}}}},h5=new Set(["left","top"]);b5=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await JW(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},x5=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:y=>{let{x:C,y:w}=y;return{x:C,y:w}}},...p}=sr(e,t),f={x:o,y:n},u=await i.detectOverflow(t,p),g=No(r),h=Du(g),b=f[h],v=f[g],m=(y,C)=>Ou(C+u[y==="y"?"top":"left"],C,C-u[y==="y"?"bottom":"right"]);s&&(b=m(h,b)),l&&(v=m(g,v));let x=d.fn({...t,[h]:b,[g]:v});return{...x,data:{x:x.x-o,y:x.y-n,enabled:{[h]:s,[g]:l}}}}}},y5=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:f=!0,crossAxis:u=!0}=sr(e,t),g={x:r,y:i},h=No(s),b=Du(h),v=g[b],m=g[h],x=sr(p,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(o=x.mainAxis)!=null?o:0,crossAxis:(n=x.crossAxis)!=null?n:0};if(f){let _=b==="y"?"height":"width",R=l.reference[b]-l.floating[_]+y.mainAxis,k=l.reference[b]+l.reference[_]-y.mainAxis;v<R?v=R:v>k&&(v=k)}if(u){var C,w;let _=b==="y"?"width":"height",R=h5.has(Jt(s)),k=l.reference[h]-l.floating[_]+(R&&((C=d.offset)==null?void 0:C[h])||0)+(R?0:y.crossAxis),E=l.reference[h]+l.reference[_]+(R?0:((w=d.offset)==null?void 0:w[h])||0)-(R?y.crossAxis:0);m<k?m=k:m>E&&(m=E)}return{[b]:v,[h]:m}}}},w5=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=sr(e,t),d=await r.detectOverflow(t,l),p=Jt(o),f=Uo(o),u=No(o)==="y",{width:g,height:h}=n.floating,b,v;p==="top"||p==="bottom"?(b=p,v=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=p,b=f==="end"?"top":"bottom");let m=h-d.top-d.bottom,x=g-d.left-d.right,y=Si(h-d[b],m),C=Si(g-d[v],x),w=t.middlewareData.shift,_=!w,R=y,k=C;w!=null&&w.enabled.x&&(k=x),w!=null&&w.enabled.y&&(R=m),_&&!f&&(u?k=g-2*Dn(d.left,d.right):R=h-2*Dn(d.top,d.bottom)),await s({...t,availableWidth:k,availableHeight:R});let E=await r.getDimensions(i.floating);return g!==E.width||h!==E.height?{reset:{rects:!0}}:{}}}}});function R5(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=Ri(o)!==i||Ri(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function Ty(e){return Ee(e)?e:e.contextElement}function Ka(e){let t=Ty(e);if(!Oe(t))return ir(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=R5(t),s=(i?Ri(o.width):o.width)/n,l=(i?Ri(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function C5(e){let t=Ve(e);return!bu()||!t.visualViewport?QW:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function e$(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Ve(e)}function Ms(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=Ty(e),s=ir(1);t&&(n?Ee(n)&&(s=Ka(n)):s=Ka(e));let l=e$(i,o,n)?C5(i):ir(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&n){let g=Ve(i),h=Ee(n)?Ve(n):n,b=g,v=xu(b);for(;v&&h!==b;){let m=Ka(v),x=v.getBoundingClientRect(),y=Bt(v),C=x.left+(v.clientLeft+parseFloat(y.paddingLeft))*m.x,w=x.top+(v.clientTop+parseFloat(y.paddingTop))*m.y;d*=m.x,p*=m.y,f*=m.x,u*=m.y,d+=C,p+=w,b=Ve(v),v=xu(b)}}return Vr({width:f,height:u,x:d,y:p})}function wf(e,t){let o=Cl(e).scrollLeft;return t?t.left+o:Ms(tr(e)).left+o}function k5(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-wf(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function t$(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=tr(n),l=t?Rl(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=ir(1),f=ir(0),u=Oe(n);if((u||!i)&&((It(n)!=="body"||ys(s))&&(d=Cl(n)),u)){let h=Ms(n);p=Ka(n),f.x=h.x+n.clientLeft,f.y=h.y+n.clientTop}let g=s&&!u&&!i?k5(s,d):ir(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+f.x+g.x,y:o.y*p.y-d.scrollTop*p.y+f.y+g.y}}function o$(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function n$(e){let t=Cl(e),o=e.ownerDocument.body,n=Dn(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=Dn(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+wf(e),s=-t.scrollTop;return Bt(o).direction==="rtl"&&(i+=Dn(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function i$(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Ve(e),i=tr(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,f=0;if(s){let g=!bu()||t==="fixed";n?g||(p=-s.offsetLeft,f=-s.offsetTop):(l=s.width,d=s.height,g&&(p=s.offsetLeft,f=s.offsetTop))}if(wf(i)<=0){let g=i.ownerDocument,h=g.body,b=getComputedStyle(h),v=g.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,m=Math.abs(i.clientWidth-h.clientWidth-v),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?m/2:m;x<=r$&&(l-=x)}return{width:l,height:d,x:p,y:f}}function s$(e,t){let o=Ms(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=Ka(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function _5(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=i$(e,o,t);else if(t==="document")n=n$(tr(e));else if(Ee(t))n=s$(t,o);else{let r=C5(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Vr(n)}function a$(e,t){let o=t.get(e);if(o)return o;let n=wi(e,[],!1).filter(l=>Ee(l)&&It(l)!=="body"),r=null,i=Bt(e).position==="fixed",s=i?er(e):e;for(;Ee(s)&&!or(s);){let l=Bt(s),d=hu(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(u=>u!==s):r=l,s=er(s)}return t.set(e,n),n}function c$(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Rl(t)?[]:a$(t,this._c):[].concat(o),n],l=_5(t,s[0],r),d=l.top,p=l.right,f=l.bottom,u=l.left;for(let g=1;g<s.length;g++){let h=_5(t,s[g],r);d=Dn(h.top,d),p=Si(h.right,p),f=Si(h.bottom,f),u=Dn(h.left,u)}return{width:p-u,height:f-d,x:u,y:d}}function l$(e){let{width:t,height:o}=R5(e);return{width:t,height:o}}function d$(e,t,o){let n=Oe(t),r=tr(t),i=o==="fixed",s=Ms(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=ir(0);if((n||!i)&&((It(t)!=="body"||ys(r))&&(l=Cl(t)),n)){let g=Ms(t,!0,i,t);d.x=g.x+t.clientLeft,d.y=g.y+t.clientTop}!n&&r&&(d.x=wf(r));let p=r&&!n&&!i?k5(r,l):ir(0),f=s.left+l.scrollLeft-d.x-p.x,u=s.top+l.scrollTop-d.y-p.y;return{x:f,y:u,width:s.width,height:s.height}}function Ey(e){return Bt(e).position==="static"}function S5(e,t){if(!Oe(e)||Bt(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return tr(e)===o&&(o=o.ownerDocument.body),o}function E5(e,t){let o=Ve(e);if(Rl(e))return o;if(!Oe(e)){let r=er(e);for(;r&&!or(r);){if(Ee(r)&&!Ey(r))return r;r=er(r)}return o}let n=S5(e,t);for(;n&&ZC(n)&&Ey(n);)n=S5(n,t);return n&&or(n)&&Ey(n)&&!hu(n)?o:n||JC(e)||o}function u$(e){return Bt(e).direction==="rtl"}function T5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function f$(e,t,o){let n=null,r,i=tr(e);function s(){var f;clearTimeout(r),(f=n)==null||f.disconnect(),n=null}function l(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let g=e.getBoundingClientRect(),{left:h,top:b,width:v,height:m}=g;if(f||t(),!v||!m)return;let x=Ol(b),y=Ol(i.clientWidth-(h+v)),C=Ol(i.clientHeight-(b+m)),w=Ol(h),R={rootMargin:-x+"px "+-y+"px "+-C+"px "+-w+"px",threshold:Dn(0,Si(1,u))||1},k=!0;function E(N){let O=N[0].intersectionRatio;if(!T5(g,e.getBoundingClientRect()))return l();if(O!==u){if(!k)return l();O?l(!1,O):r=setTimeout(()=>{l(!1,1e-7)},1e3)}k=!1}try{n=new IntersectionObserver(E,{...R,root:i.ownerDocument})}catch{n=new IntersectionObserver(E,R)}n.observe(e)}let d=Ve(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function Zl(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=Ty(e),f=r||i?[...p?wi(p):[],...t?wi(t):[]]:[];f.forEach(x=>{r&&x.addEventListener("scroll",o),i&&x.addEventListener("resize",o)});let u=p&&l?f$(p,o,i):null,g=-1,h=null;s&&(h=new ResizeObserver(x=>{let[y]=x;y&&y.target===p&&h&&t&&(h.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var C;(C=h)==null||C.observe(t)})),o()}),p&&!d&&h.observe(p),t&&h.observe(t));let b,v=d?Ms(e):null;d&&m();function m(){let x=Ms(e);v&&!T5(v,x)&&o(),v=x,b=requestAnimationFrame(m)}return o(),()=>{var x;f.forEach(y=>{r&&y.removeEventListener("scroll",o),i&&y.removeEventListener("resize",o)}),u?.(),(x=h)==null||x.disconnect(),h=null,d&&cancelAnimationFrame(b)}}var QW,r$,p$,Xl,P5,I5,N5,A5,M5,vf,Py=a(()=>{"use strict";v5();Hr();ct();QW=ir(0);r$=25;p$=async function(e){let t=this.getOffsetParent||E5,o=this.getDimensions,n=await o(e.floating);return{reference:d$(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};Xl={convertOffsetParentRelativeRectToViewportRelativeRect:t$,getDocumentElement:tr,getClippingRect:c$,getOffsetParent:E5,getElementRects:p$,getClientRects:o$,getDimensions:l$,getScale:Ka,isElement:Ee,isRTL:u$};P5=b5,I5=x5,N5=g5,A5=w5,M5=y5,vf=(e,t,o)=>{let n=new Map,r=o??{},i={...Xl,...r.platform,_c:n};return m5(e,t,{...r,platform:i})}});function Sf(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!Sf(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!Sf(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function F5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function O5(e,t){let o=F5(e);return Math.round(t*o)/o}function Iy(e){let t=Mt.useRef(e);return _f(()=>{t.current=e}),t}function V5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[f,u]=Mt.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[g,h]=Mt.useState(n);Sf(g,n)||h(n);let[b,v]=Mt.useState(null),[m,x]=Mt.useState(null),y=Mt.useCallback(B=>{B!==R.current&&(R.current=B,v(B))},[]),C=Mt.useCallback(B=>{B!==k.current&&(k.current=B,x(B))},[]),w=i||b,_=s||m,R=Mt.useRef(null),k=Mt.useRef(null),E=Mt.useRef(f),N=d!=null,O=Iy(d),M=Iy(r),W=Iy(p),A=Mt.useCallback(()=>{if(!R.current||!k.current)return;let B={placement:t,strategy:o,middleware:g};M.current&&(B.platform=M.current),vf(R.current,k.current,B).then(L=>{let V={...L,isPositioned:W.current!==!1};F.current&&!Sf(E.current,V)&&(E.current=V,L5.flushSync(()=>{u(V)}))})},[g,t,o,M,W]);_f(()=>{p===!1&&E.current.isPositioned&&(E.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[p]);let F=Mt.useRef(!1);_f(()=>(F.current=!0,()=>{F.current=!1}),[]),_f(()=>{if(w&&(R.current=w),_&&(k.current=_),w&&_){if(O.current)return O.current(w,_,A);A()}},[w,_,A,O,N]);let I=Mt.useMemo(()=>({reference:R,floating:k,setReference:y,setFloating:C}),[y,C]),D=Mt.useMemo(()=>({reference:w,floating:_}),[w,_]),G=Mt.useMemo(()=>{let B={position:o,left:0,top:0};if(!D.floating)return B;let L=O5(D.floating,f.x),V=O5(D.floating,f.y);return l?{...B,transform:"translate("+L+"px, "+V+"px)",...F5(D.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:L,top:V}},[o,l,D.floating,f.x,f.y]);return Mt.useMemo(()=>({...f,update:A,refs:I,elements:D,floatingStyles:G}),[f,A,I,D,G])}var Mt,D5,L5,g$,h$,_f,Ny,Ay,My,Oy,Dy,Ly=a(()=>{"use strict";Py();Py();Mt=c(P(),1),D5=c(P(),1),L5=c(Xn(),1),g$=typeof document<"u",h$=function(){},_f=g$?D5.useLayoutEffect:h$;Ny=(e,t)=>{let o=P5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Ay=(e,t)=>{let o=I5(e);return{name:o.name,fn:o.fn,options:[e,t]}},My=(e,t)=>({fn:M5(e).fn,options:[e,t]}),Oy=(e,t)=>{let o=N5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Dy=(e,t)=>{let o=A5(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var Wo=a(()=>{"use strict";Dk();gE();$u();hE();xE();yE();o5();n5();r5();s5();c5();l5();p5();Ly()});function H5({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,f]=Fy.useState(0),[u,g]=Fy.useState(0),h=p===0,b=Is(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let m=Ye(v);if(h&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===m||y===m||de(m,l)&&!m?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:h});return Su(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(v,m)=>{!e.select("open")&&!e.select("mounted")||(f(v),g(m))}),j(()=>{!n&&!r&&(f(0),g(0))},[n,r]),j(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,u+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,u,t]),Qu(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:u}),null}var Fy,B5=a(()=>{"use strict";"use client";Fy=c(P(),1);Ce();Px();Wo();Ur();ln()});function Gt(e){let t=Rf.useContext(Vy);if(!e&&t===void 0)throw new Error(Be(27));return t}var Rf,Vy,dr=a(()=>{"use strict";"use client";Vt();Rf=c(P(),1),Vy=Rf.createContext(void 0)});var Xa,Hy=a(()=>{"use strict";$a();Xa=class extends cn{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function z5(){let e=new cr;return new Xa(Object.freeze(U5(void 0,e)),Object.freeze(W5(e)),j5)}function U5(e,t,o,n=!1){return{...lf(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function W5(e){return{popupRef:Cf.createRef(),backdropRef:Cf.createRef(),internalBackdropRef:Cf.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Cf,j5,kf,By=a(()=>{"use strict";Cf=c(P(),1);$a();Hy();ln();j5={...df,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},kf=class extends cn{constructor(t,o,n){let r=new cr,i=U5(t,r,o,n);super(i,W5(r),j5)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(ny(this.state,t,o.trigger)))}}});function G5(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:f,triggerId:u,defaultTriggerId:g=null}=t,h=e==="drawer",b=e==="alert-dialog",v=b?!0:d,m=b||l,x=b?"alertdialog":"dialog",y=Gt(!0),C=y!=null,w={modal:v,disablePointerDismissal:m,nested:C,role:x},_=Yu((M,W)=>new kf({open:r,openProp:n,activeTriggerId:g,triggerIdProp:u,...w},M,W),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",u),_.useSyncedValues(w),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let R=_.useState("open"),k=_.useState("mounted"),E=_.useState("payload");EE(_,R),Zu(_);let{forceUnmount:N}=Ju(R,_);$5.useImperativeHandle(p,()=>({unmount:N,close:()=>_.setOpen(!1,ue(te.imperativeAction))}),[N,_]);let O=R||k||f!=null;return(0,Jl.jsxs)(Vy.Provider,{value:_,children:[f&&(0,Jl.jsx)(Ku,{handle:f,store:_}),O&&(0,Jl.jsx)(H5,{store:_,parentContext:y?.context,isDrawer:h}),typeof o=="function"?o({payload:E}):o]})}var $5,Jl,q5=a(()=>{"use strict";"use client";$5=c(P(),1);B5();dr();By();ut();ft();ln();Jl=c(S(),1)});var Y5,K5,X5=a(()=>{"use strict";"use client";Y5=c(P(),1);dr();Me();fe();K5=Y5.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Gt(),p=d.useState("open"),f=d.useState("nested"),u=d.useState("mounted"),g=d.useState("transitionStatus");return ie("div",t,{state:{open:p,transitionStatus:g},ref:[d.context.backdropRef,o],stateAttributesMapping:Oa,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!f})})});var Z5,J5,Q5=a(()=>{"use strict";"use client";Z5=c(P(),1);dr();Me();kl();ut();ft();J5=Z5.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Gt(),f=p.useState("open"),{getButtonProps:u,buttonRef:g}=jo({disabled:s,native:l}),h={disabled:s};function b(v){f&&p.setOpen(!1,ue(te.closePress,v.nativeEvent))}return ie("button",t,{state:h,ref:[o,g],props:[{onClick:b},d,u]})})});var e2,t2,o2=a(()=>{"use strict";"use client";e2=c(P(),1);dr();Me();Po();t2=e2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),ie("p",t,{ref:o,props:[{id:p},l]})})});function Tf(){let e=Ef.useContext(jy);if(e===void 0)throw new Error(Be(26));return e}var Ef,jy,Pf=a(()=>{"use strict";"use client";Vt();Ef=c(P(),1),jy=Ef.createContext(void 0)});function b$(e){return Oe(e)&&e.tagName==="INPUT"}function Uy(e){return!!(b$(e)&&e.selectionStart!=null||Oe(e)&&e.tagName==="TEXTAREA")}function Wy(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=n2(e,t,"left"),p=If(e),f=If(t);o==="ltr"&&(d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-f.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-f.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=n2(e,t,"top"),p=If(e),f=If(t);d-f.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-f.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function n2(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function If(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Nf,Af,Mf,Of,Df,Lf,Za,zy,r2,Ql=a(()=>{"use strict";ct();Ur();Nf="ArrowUp",Af="ArrowDown",Mf="ArrowLeft",Of="ArrowRight",Df="Home",Lf="End",Za=new Set([Nf,Af,Mf,Of,Df,Lf]),zy="Shift",r2=[zy,"Control","Alt","Meta"]});var i2,Ff=a(()=>{"use strict";i2="--nested-dialogs"});var Ide,Nde,Ade,Mde,s2,Vf=a(()=>{"use strict";fe();Ide=T.open,Nde=T.closed,Ade=T.startingStyle,Mde=T.endingStyle,s2="data-nested-dialog-open"});var Hf,qy=a(()=>{"use strict";Pt();fe();Vf();Hf={...Mn,...To,nestedDialogOpen(e){return e?{[s2]:""}:null}}});var a2,c2,l2,d2=a(()=>{"use strict";"use client";a2=c(P(),1);Wo();dr();Me();Pf();xi();Ql();ln();Ff();qy();c2=c(S(),1),l2=a2.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Gt(),f=p.useState("descriptionElementId"),u=p.useState("disablePointerDismissal"),g=p.useState("floatingRootContext"),h=p.useState("popupProps"),b=p.useState("modal"),v=p.useState("mounted"),m=p.useState("nested"),x=p.useState("nestedOpenDialogCount"),y=p.useState("open"),C=p.useState("openMethod"),w=p.useState("titleElementId"),_=p.useState("transitionStatus"),R=p.useState("role"),k=g.useState("floatingId");Tf(),Eo({open:y,ref:p.context.popupRef,onComplete(){y&&p.context.onOpenChangeComplete?.(!0)}});let E=l===void 0?CE(p.context.popupRef):l,N=x>0,O=p.useStateSetter("popupElement"),W=ie("div",t,{state:{open:y,nested:m,transitionStatus:_,nestedDialogOpen:N},props:[h,{id:k,"aria-labelledby":w,"aria-describedby":f,role:R,...za,hidden:!v,onKeyDown(A){Za.has(A.key)&&A.stopPropagation()},style:{[i2]:x}},d],ref:[o,p.context.popupRef,O],stateAttributesMapping:Hf});return(0,c2.jsx)(Ul,{context:g,openInteractionType:C,disabled:!v,closeOnFocusOut:!u,initialFocus:E,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:W})})});function Ja(e){return Ca(19)?e:e?"true":void 0}var Bf=a(()=>{"use strict";eu()});var p2,u2,jf,Yy=a(()=>{"use strict";p2=c(P(),1),u2=c(S(),1),jf=p2.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,u2.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var f2,ed,m2,g2=a(()=>{"use strict";"use client";f2=c(P(),1);Bf();Wo();dr();Pf();Yy();ed=c(S(),1),m2=f2.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Gt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,ed.jsx)(jy.Provider,{value:n,children:(0,ed.jsxs)(jl,{ref:o,...r,children:[s&&l===!0&&(0,ed.jsx)(jf,{ref:i.context.internalBackdropRef,inert:Ja(!d)}),t.children]})}):null})});var h2,b2,x2=a(()=>{"use strict";"use client";h2=c(P(),1);dr();Me();Po();b2=h2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("titleElementId",p),ie("h2",t,{ref:o,props:[{id:p},l]})})});function y2(e){let t=td.useRef(""),o=td.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:td.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var td,w2=a(()=>{"use strict";"use client";td=c(P(),1)});function pr(e,t){let o=v2.useRef(e),n=Y(t);j(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var v2,Qa=a(()=>{"use strict";"use client";v2=c(P(),1);Ce();Ge()});function Ky(e,t){let o=Y((i,s)=>{(typeof e=="function"?e():e)||t(s||(Qe.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=y2(o);return od.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function _2(e){let[t,o]=od.useState(null),n=Ky(e,o);return pr(e,r=>{r&&!e&&o(null)}),od.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var od,Xy=a(()=>{"use strict";"use client";od=c(P(),1);Ge();w2();nn();Qa()});var S2,R2,C2=a(()=>{"use strict";"use client";Vt();S2=c(P(),1);Wa();dr();wu();Me();fe();Es();ln();Po();Wo();Xy();R2=of(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:f,...u}=t,g=Gt(!0),b=pf(f)??g;if(!b)throw new Error(Be(79));let v=at(d),m=b.useState("floatingRootContext"),x=b.useState("isOpenedByTrigger",v),y=b.useState("triggerPopupId",v),C=S2.useRef(null),{registerTrigger:w,isMountedByThisTrigger:_}=Xu(v,C,b,{payload:p}),{getButtonProps:R,buttonRef:k}=jo({disabled:s,native:l}),E=$l(m),N=Ky(()=>b.select("open"),W=>{b.set("openMethod",W)}),O={disabled:s,open:x},M=b.useState("triggerProps",_);return ie("button",t,{state:O,ref:[k,o,w,C],props:[E.reference,M,N,{[Uu]:"",id:v,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},u,R],stateAttributesMapping:Ma})})});var k2,E2,T2=a(()=>{"use strict";"use client";k2=c(P(),1);Me();dr();Pf();qy();E2=k2.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=Tf(),p=Gt(),f=p.useState("open"),u=p.useState("nested"),g=p.useState("transitionStatus"),h=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),v=p.useStateSetter("viewportElement"),m=h>0;return ie("div",t,{enabled:d||b,state:{open:f,nested:u,transitionStatus:g,nestedDialogOpen:m},ref:[o,v],stateAttributesMapping:Hf,props:[{role:"presentation",hidden:!b,style:{pointerEvents:f?void 0:"none"},children:s},l]})})});function P2(){return new nd}var nd,I2=a(()=>{"use strict";By();ut();ft();Gu();nd=class extends ja{constructor(){super(z5(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ue(te.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var N2=a(()=>{"use strict"});var Fpe,Vpe,Hpe,Bpe,Zy=a(()=>{"use strict";fe();Fpe=T.open,Vpe=T.closed,Hpe=T.startingStyle,Bpe=T.endingStyle});var zf=a(()=>{"use strict"});var zpe,M2=a(()=>{"use strict";fe();zpe=Ne.popupOpen});var Wpe,$pe,Gpe,qpe,Qy=a(()=>{"use strict";fe();Wpe=T.open,$pe=T.closed,Gpe=T.startingStyle,qpe=T.endingStyle});var D2=a(()=>{"use strict";N2();Zy();zf();Ff();Vf();M2();Qy()});function F2(e){let t=L2.useRef(!0);t.current&&(t.current=!1,e())}var L2,V2=a(()=>{"use strict";"use client";L2=c(P(),1)});function H2(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var B2=a(()=>{"use strict"});function Wr(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function j2(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!H2(e,t,(n,r)=>Wr(n,r,o)):e!==t}function ew(e,t,o){return e?e.some(n=>n===void 0?!1:Wr(t,n,o)):!1}function rd(e,t,o){return e?e.findIndex(n=>n===void 0?!1:Wr(n,t,o)):-1}function w$(e,t){if(t!==tw)return n=>ew(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function ow(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(w$(t,o)):rd(e,t,o);return r===-1?null:r}function z2(e,t,o,n,r,i){return ew(n,t,r)?i!=null&&e>i&&ew(n,o[i],r)?i:e:e===i?ow(o,n,r,!0):i}function U2(e,t,o){return e.filter(n=>!Wr(t,n,o))}var tw,id=a(()=>{"use strict";B2();tw=(e,t)=>Object.is(e,t)});function Uf(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var W2=a(()=>{"use strict"});function v$(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function q2(e){return v$(e?.[0])}function _$(e){return q2(e)?e.flatMap(t=>t.items):e}function Y2(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(q2(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function nw(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Uf(e)}function Pi(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Uf(e.value):Uf(e)}function rw(e,t,o){function n(){return nw(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=_$(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function K2(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,G2.jsx)($2.Fragment,{children:rw(r,t,o)},i)),n),[])}var $2,G2,Wf=a(()=>{"use strict";"use client";$2=c(P(),1);W2();G2=c(S(),1)});var X2,Z2,iw=a(()=>{"use strict";X2="data-valid",Z2="data-invalid"});var Os,S$,Q2,Ot,$o=a(()=>{"use strict";iw();Os={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},S$={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},Q2={disabled:!1,...S$},Ot={valid(e){return e===null?null:e?{[X2]:""}:{[Z2]:""}}}});function lt(e=!0){let t=$f.useContext(sw);if(t.setValidityData===Le&&!e)throw new Error(Be(28));return t}var $f,R$,sw,vo=a(()=>{"use strict";"use client";Vt();$f=c(P(),1);bt();Pa();$o();R$={invalid:void 0,name:void 0,validityData:{state:Os,errors:[],error:"",value:"",initialValue:null},setValidityData:Le,disabled:void 0,setTouched:Le,setDirty:Le,setFilled:Le,setFocused:Le,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:Q2,registerFieldControl:Le,validation:{getValidationProps:(e,t=Fe)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Le,getInputControl:()=>null,commit:async()=>{},change:Le}},sw=$f.createContext(R$)});function Ii(e,t,o,n,r=!0,i){let{registerFieldControl:s}=lt(),l=qe(()=>Symbol());j(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),j(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var sd=a(()=>{"use strict";"use client";Ce();io();vo()});function po(){return Gf.useContext(C$)}var Gf,C$,$r=a(()=>{"use strict";"use client";Gf=c(P(),1);Pa();C$=Gf.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Le,validationMode:"onSubmit",submitCountRef:{current:0}})});function _t(){return qf.useContext(aw)}var qf,aw,dn=a(()=>{"use strict";"use client";qf=c(P(),1);Pa();aw=qf.createContext({controlId:void 0,registerControlId:Le,resetControlId:Le,labelId:void 0,setLabelId:Le,messageIds:[],setMessageIds:Le,getDescriptionProps:e=>e})});function Ni(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=_t(),s=at(),l=qe(()=>Symbol()),d=cw.useRef(!1),p=cw.useRef(!1),f=Y(()=>{!d.current||r===Le||(d.current=!1,r(l.current,void 0))});return j(()=>{if(!o||r===Le){f();return}let u;if(t!==void 0)p.current=!0,u=t;else if(p.current)u=s;else{i();return}if(u===void 0){f();return}d.current=!0,r(l.current,u)},[t,o,r,i,s,l,f]),j(()=>f,[f]),(o?n:void 0)??t??s}var cw,ad=a(()=>{"use strict";"use client";cw=c(P(),1);Ce();Ge();io();Pa();Po();dn()});function ur(){return Yf.useContext(lw)?.direction??"ltr"}var Yf,lw,ec=a(()=>{"use strict";"use client";Yf=c(P(),1),lw=Yf.createContext(void 0)});var Cue,kue,dw=a(()=>{"use strict";fe();Cue=Ne.popupOpen,kue=Ne.pressed});function tc(e,t,o){let{setFocused:n,focusOwnerRef:r}=lt(),i=Y(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Kf=a(()=>{"use strict";"use client";Ce();Ge();vo()});function tT(e,t){let o=k$(t);return e.clientX>=o.left-Xf&&e.clientX<=o.right+Xf&&e.clientY>=o.top-Xf&&e.clientY<=o.bottom+Xf}function k$(e){let t=e.getBoundingClientRect(),o=Ve(e);if(Qe.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,f=Math.max(t.width,s,d),u=Math.max(t.height,l,p),g=f-t.width,h=u-t.height;return{left:t.left-g/2,right:t.right+g/2,top:t.top-h/2,bottom:t.bottom+h/2}}var Xf,oT=a(()=>{"use strict";jt();nn();Xf=5});function nT(e){return e==null?void 0:`${e}-label`}function rT(e,t){return e??t}var pw=a(()=>{"use strict";"use client"});function iT(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,f]=pn.useState(null),u=pn.useRef(null),g=an(o),h=pn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=V5({...e,elements:{...h,...p&&{reference:p}}}),v=pn.useCallback(C=>{let w=Ee(C)?{getBoundingClientRect:()=>C.getBoundingClientRect(),getClientRects:()=>C.getClientRects(),contextElement:C}:C;f(w),b.refs.setReference(w)},[b.refs]),m=pn.useMemo(()=>({...b.refs,setPositionReference:v,domReference:u}),[b.refs,v]),x=pn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),y=pn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:m,elements:x,nodeId:t,rootStore:n}),[b,m,x,t,n,l,d]);return j(()=>{s&&(u.current=s)},[s]),j(()=>{n.context.dataRef.current.floatingContext=y;let C=g?.nodesRef.current.find(w=>w.id===t);C&&(C.context=y)}),pn.useMemo(()=>({...b,context:y,refs:m,elements:x,rootStore:n}),[b,m,x,y,n])}var pn,sT=a(()=>{"use strict";"use client";pn=c(P(),1);Ce();Ly();ct();zr()});var E$,aT,cT=a(()=>{"use strict";Hr();E$=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:f=0}=sr(e,t)||{};if(p==null)return{};let u=Lu(f),g={x:o,y:n},h=Ll(r),b=Dl(h),v=await s.getDimensions(p),m=h==="y",x=m?"top":"left",y=m?"bottom":"right",C=m?"clientHeight":"clientWidth",w=i.reference[b]+i.reference[h]-g[h]-i.floating[b],_=g[h]-i.reference[h],R=l.floating[C]||i.floating[b],k=w/2-_/2,E=R/2-v[b]/2-1,N=Math.min(u[x],E),O=Math.min(u[y],E),M=N,W=R-v[b]-O,A=R/2-v[b]/2+k,F=Ou(M,A,W),I=!d.arrow&&Uo(r)!=null&&A!==F&&i.reference[b]/2-(A<M?N:O)-v[b]/2<0,D=I?A<M?A-M:A-W:0;return{[h]:g[h]+D,data:{[h]:F,centerOffset:A-F-D,...I&&{alignmentOffset:D}},reset:I}}}),aT=(e,t)=>{let{name:o,fn:n}=E$(e);return{name:o,fn:n,options:[e,t]}}});var lT,dT=a(()=>{"use strict";lT={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var oc,uw=a(()=>{"use strict";oc={sideX:"left",sideY:"top"}});var Zf,Jf,pT,uT,fT,mT,gT,fw=a(()=>{"use strict";Zf="--available-width",Jf="--available-height",pT="--anchor-width",uT="--anchor-height",fT="--transform-origin",mT="--positioner-width",gT="--positioner-height"});function vT(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function yT(e,t,o){let{rects:n,placement:r}=e;return{side:vT(t,Jt(r),o),align:Uo(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function Qf(e){return T$(e,iT)}function T$(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:g=!1,inline:h,keepMounted:b=!1,floatingRootContext:v,mounted:m,collisionAvoidance:x,shift:y,nodeId:C,adaptiveOrigin:w,lazyFlip:_=!1,externalTree:R}=e,k=x.side||"flip",E=x.align||"flip",N=x.fallbackAxisSide||"end",O=y?.crossAxis??!1,M=y?.rootBoundary,W=typeof o=="function"?o:void 0,A=Y(W),F=W?A:o,I=Je(o),D=Je(m),B=ur()==="rtl",[L,V]=Go.useState(null);!m&&L!==null&&V(null);let K=_==="placement",$=L?Jt(L):null,Q=L&&K?Uo(L)||"center":null,H=$||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],U=Q||s,Z=U==="center"?H:`${H}-${U}`,X=p;typeof X=="number"?X={top:X,right:X,bottom:X,left:X}:X&&(X={top:X.top||0,right:X.right||0,bottom:X.bottom||0,left:X.left||0});let me=1,oe=r==="bottom"?me:0,he=r==="top"?me:0,we=r==="right"?me:0,ce=r==="left"?me:0,be={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:X},ee=Go.useRef(null),ge=Je(i),ae=Je(l),Re=typeof i!="function"?i:0,Xe=typeof l!="function"?l:0,le=[];h&&le.push(h),le.push(Ny(We=>{let no=yT(We,r,B),ho=typeof ge.current=="function"?ge.current(no):ge.current,Xt=typeof ae.current=="function"?ae.current(no):ae.current;return{mainAxis:ho,crossAxis:Xt,alignmentAxis:Xt}},[Re,Xe,B,r]));let Ae=E==="none"&&k!=="shift",ne=!Ae&&(f||O||k==="shift"),Ie=k==="none"?null:Oy({...be,padding:{top:X.top+me+oe,right:X.right+me+ce,bottom:X.bottom+me+he,left:X.left+me+we},mainAxis:!O&&k==="flip",crossAxis:E==="flip"?"alignment":!1,fallbackAxisSideDirection:N}),it=Ae?null:Ay({...be,rootBoundary:M,mainAxis:E!=="none",crossAxis:ne,limiter:f||O?void 0:My(We=>{if(!ee.current)return{};let{width:no,height:ho}=ee.current.getBoundingClientRect(),Xt=No(Jt(We.placement)),Kn=Xt==="y"?no:ho,Co=Xt==="y"?X.left+X.right:X.top+X.bottom;return{offset:Kn/2+Co/2}})},[be,f,O,M,X,E]);k==="shift"||E==="shift"||U==="center"?le.push(it,Ie):le.push(Ie,it),le.push(Dy({...be,apply({elements:{floating:We},availableWidth:no,availableHeight:ho,rects:Xt}){if(!D.current)return;let Kn=We.style;Kn.setProperty(bT,`${no}px`),Kn.setProperty(xT,`${ho}px`);let Co=Ve(We).devicePixelRatio||1,{x:_a,y:He,width:xt,height:ro}=Xt.reference,Pn=(Math.round((_a+xt)*Co)-Math.round(_a*Co))/Co,In=(Math.round((He+ro)*Co)-Math.round(He*Co))/Co;Kn.setProperty(pT,`${Pn}px`),Kn.setProperty(uT,`${In}px`)}}),aT(We=>({element:ee.current||ve(We.elements.floating).createElement("div"),padding:ee.current?u:0}),[u]),{name:"transformOrigin",fn(We){let{elements:{floating:no},middlewareData:ho,placement:Xt,platform:Kn,rects:Co,y:_a}=We,He=Jt(Xt),xt=Uo(Xt),ro=No(He)==="y",Pn=ee.current,In=typeof i=="function"?i(yT(We,r,B)):i,gi;if(!Pn&&xt&&Math.abs(ro?ho.shift?.x||0:ho.shift?.y||0)<=1)gi=xt==="start"===(ro&&Kn.isRTL?.(no)===!0)?"100%":"0%";else{let gl=ro?ho.arrow?.x||0:ho.arrow?.y||0,Wb=ro?Pn?.clientWidth||0:Pn?.clientHeight||0;gi=`${gl+Wb/2}px`}let Sa=He==="top"||He==="left"?`calc(100% + ${In}px)`:`${-In}px`;return ne&&ro&&Math.abs(ho.shift?.y||0)>In&&(Sa=`${Co.reference.y+Co.reference.height/2-_a}px`),no.style.setProperty(fT,ro?`${gi} ${Sa}`:`${Sa} ${gi}`),{}}},lT,w),j(()=>{!m&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[m,v]);let pt=Go.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:z,elements:J,x:Te,y:re,middlewareData:pe,update:Tt,placement:ht,context:tt,isPositioned:Ft,floatingStyles:Vo}=t({rootContext:v,open:b?m:void 0,placement:Z,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...We)=>Zl(...We,pt),nodeId:C,externalTree:R}),{sideX:mi,sideY:Or}=pe.adaptiveOrigin||oc,Ho=Ft?n:"fixed",En=Go.useMemo(()=>{let We;return Ft?w?We={position:Ho,[mi]:Te,[Or]:re}:We={...Vo,position:Ho}:We={position:Ho,top:0,left:0},We[bT]="100vw",We[xT]="100vh",Ft||(We.opacity=0),We},[w,Ho,mi,Te,Or,re,Vo,Ft]),Qo=Go.useRef(null);j(()=>{if(!m)return;let We=I.current,no=typeof We=="function"?We():We,Xt=(wT(no)?no.current:no)||null||null;Xt!==Qo.current&&(z.setPositionReference(Xt),Qo.current=Xt)},[m,z,F,I]),Go.useEffect(()=>{if(!m)return;let We=I.current;typeof We!="function"&&wT(We)&&We.current!==Qo.current&&(z.setPositionReference(We.current),Qo.current=We.current)},[m,z,F,I]),Go.useEffect(()=>{if(b&&m&&J.reference&&J.floating)return Zl(J.reference,J.floating,Tt,pt)},[b,m,J,Tt,pt]);let Tn=Jt(ht),At=vT(r,Tn,B),en=Uo(ht)||"center",qn=!!pe.hide?.referenceHidden;j(()=>{_&&m&&Ft&&(Tn!==H||K&&en!==U)&&V(ht)},[_,K,m,Ft,ht,Tn,en,H,U]);let Yn=Go.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),us=pe.arrow?.centerOffset!==0;return Go.useMemo(()=>({positionerStyles:En,arrowStyles:Yn,arrowRef:ee,arrowUncentered:us,side:At,align:en,physicalSide:Tn,anchorHidden:qn,refs:z,context:tt,isPositioned:Ft,update:Tt}),[En,Yn,ee,us,At,en,Tn,qn,z,tt,Ft,Tt])}function wT(e){return e!=null&&"current"in e}var Go,bT,xT,mw=a(()=>{"use strict";"use client";Go=c(P(),1);Hr();jt();Ce();vi();Ge();Wo();sT();ec();cT();dT();uw();fw();bT=Zf,xT=Jf});function nc(e){return e==="starting"?rE:Fe}var em=a(()=>{"use strict";bt();Es()});function tm(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),ie("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},nc(n),r],stateAttributesMapping:Mn})}var gw=a(()=>{"use strict";"use client";fe();Me();em()});function ST(e,t,o,n){let[r,i]=_T.useState(!1);j(()=>{if(!e||!t||o==null){i(!1);return}let s=ve(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-P$)},[e,t,o]),Su(e&&(!t||r),n)}var _T,P$,RT=a(()=>{"use strict";"use client";_T=c(P(),1);jt();Px();Ce();P$=20});var CT,kT,ET=a(()=>{"use strict";"use client";CT=c(P(),1);Me();kT=CT.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return ie("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var TT=a(()=>{"use strict"});var hfe,bfe,PT=a(()=>{"use strict";fe();hfe=Ne.popupOpen,bfe=Ne.pressed});var IT=a(()=>{"use strict"});var yfe,wfe,vfe,hw=a(()=>{"use strict";fe();yfe=Ne.popupOpen,wfe=T.startingStyle,vfe=T.endingStyle});var NT=a(()=>{"use strict";hw()});var Rfe,Cfe,kfe,Efe,bw=a(()=>{"use strict";fe();Rfe=T.open,Cfe=T.closed,kfe=T.startingStyle,Efe=T.endingStyle});var xw=a(()=>{"use strict"});var Pfe,Ife,Nfe,Afe,Mfe,yw=a(()=>{"use strict";fe();Pfe=T.open,Ife=T.closed,Nfe=T.anchorHidden,Afe=T.side,Mfe=T.align});var Dfe,Lfe,Ffe,Vfe,Hfe,Bfe,jfe,ww=a(()=>{"use strict";fe();Dfe=T.open,Lfe=T.closed,Ffe=T.startingStyle,Vfe=T.endingStyle,Hfe=T.side,Bfe=T.align,jfe=T.anchorHidden});var Ufe,Wfe,$fe,Gfe,vw=a(()=>{"use strict";fe();Ufe=T.open,Wfe=T.closed,$fe=T.side,Gfe=T.align});var FT=a(()=>{"use strict"});var VT=a(()=>{"use strict"});var Ai=a(()=>{"use strict"});var HT=a(()=>{"use strict";TT();PT();dw();IT();NT();bw();xw();yw();ww();vw();VT();Ai()});var BT,_w,jT=a(()=>{"use strict";"use client";BT=c(P(),1);wu();Me();_w=BT.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:f,buttonRef:u}=jo({disabled:i,focusableWhenDisabled:s,native:l});return ie("button",t,{state:{disabled:i},ref:[o,u],props:[p,f]})})});var zT=a(()=>{"use strict"});var Sw=a(()=>{"use strict";jT();zT()});var UT=a(()=>{"use strict"});function nm(){return om.useContext(Rw)}var om,Rw,rm=a(()=>{"use strict";"use client";om=c(P(),1),Rw=om.createContext({disabled:!1})});function $T(e,t,o,n=!0,r,i){let[s,l]=WT.useState(),d=at(r?`${r}-label`:void 0),p=!!i?.trim(),u=e??(p?void 0:t)??s;return j(()=>{let g=e||t||p||!n?void 0:H$(o.current,d);s!==g&&l(g)}),u}function H$(e,t){let o=B$(e);if(o)return!o.id&&t&&(o.id=t),o.id||void 0}function B$(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let o=e.id;if(o){let r=e.nextElementSibling;if(r&&r.htmlFor===o)return r}let n=e.labels;return n&&n[0]}var WT,GT=a(()=>{"use strict";"use client";WT=c(P(),1);Ce();Po()});var qT=a(()=>{"use strict"});var rme,ime,YT=a(()=>{"use strict";Pt();rme=Pe.startingStyle,ime=Pe.endingStyle});var KT=a(()=>{"use strict";qT();UT();YT()});function Ls(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var im=a(()=>{"use strict"});function Ew(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function XT(e,t){let o=null;for(let n of e.keys())if(Ew(n,t)){if(!n.validity.valid)return n;o??=n}return o}function ZT(e){return{...Os,valid:!e,customError:e}}function kw(e){return e&&e.validationMessage?[e.validationMessage]:[]}function JT(e){let{elementRef:t,formRef:o}=po(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:g}=e,{controlId:h,getDescriptionProps:b}=_t(),v=nt(),m=Gr.useRef(null),x=qe(()=>new Map).current,y=Gr.useRef(0),C=Gr.useRef(null),w=Gr.useCallback((N,O)=>(x.set(N,O),()=>{x.delete(N)}),[x]),_=Y(()=>{let N=XT(x,t.current);return N&&x.get(N)?.controlRef.current||null}),R=Y(async(N,O=!1)=>{y.current+=1;let M=y.current;function W(H,U=l){let Z=g.current??h;if(Z==null)return;let X=o.current.fields.get(Z);if(!X)return;let me=Ls(H,U);o.current.fields.set(Z,{...X,validityData:me})}function A(H,U){let Z=H.valid===!1?U:[];return{value:N,state:H,error:Z[0]??"",errors:Z,initialValue:i.initialValue}}function F(H,U){let Z=H.validity.customError?H.validationMessage:"",X=U.replace(/\r\n?/g,`
`);H.setCustomValidity(X),C.current=[H,X,Z]}function I(){let H=C.current;C.current=null,H&&(!H[0].willValidate||H[0].validationMessage===H[1])&&H[0].setCustomValidity(H[2])}function D(H,U,Z){let X=A(H,U);W(X,Z),n(X)}function G(H){let U=Cw.reduce((X,me)=>(X[me]=H.validity[me],X),{}),Z=!1;for(let X of Cw)if(X!=="valid"){if(X==="valueMissing"&&U[X])Z=!0;else if(U[X])return U}return Z&&!d.current&&(U.valid=!0,U.valueMissing=!1),U}function B(){return x.size>0?XT(x,t.current):m.current}let L=B();function V(){return L=B(),L?.willValidate?G(L):ZT(!1)}if(O){if(p.valid!==!1||!L)return;if(!L.validity.valueMissing){I();let H=B(),U=H?.validity.customError?kw(H):[];D(ZT(U.length>0),U,!1);return}for(let H of Cw)if(H!=="valid"&&H!=="valueMissing"&&H!=="customError"&&L.validity[H])return}v.clear(),I();let K=V(),$=kw(L),Q=f();if($.length===0||Q){let H=Array.from(o.current.fields.values()).reduce((X,me)=>(me.name&&(X[me.name]=me.getValue()),X),{}),U=r(N,H),Z;if(typeof U=="object"&&U!==null&&"then"in U){if(K.valid===!1?D(K,$):(u==="onSubmit"||!i.state.customError)&&(K.valid=null,D(K,$)),Z=await U,M!==y.current)return;K=V()}else Z=U;$=Z?[].concat(Z).filter(Boolean):[],$.length>0?(K.valid=!1,K.customError=!0,L?.willValidate&&F(L,$.join(`
`))):$=kw(L)}D(K,$)}),k=Y((N,O=!1)=>{if(v.clear(),y.current+=1,O)return;let M=f();M&&N!==""&&s?v.start(s,()=>{R(N)}):R(N,!M)}),E=Gr.useCallback((N,O={})=>ot(b(O),p.valid===!1&&!p.disabled&&!N?{"aria-invalid":!0}:Fe),[b,p.disabled,p.valid]);return Gr.useMemo(()=>({getValidationProps:E,inputRef:m,registeredInputs:x,registerInput:w,getInputControl:_,commit:R,change:k}),[E,x,w,_,R,k])}var Gr,Cw,Tw=a(()=>{"use strict";"use client";Gr=c(P(),1);bt();so();Ge();io();dn();hi();$o();$r();im();Cw=Object.keys(Os)});var QT=a(()=>{"use strict"});var eP=a(()=>{"use strict";QT()});var tP=a(()=>{"use strict"});var oP=a(()=>{"use strict"});var wme,vme,nP=a(()=>{"use strict";Pt();wme=Pe.startingStyle,vme=Pe.endingStyle});var rP=a(()=>{"use strict";oP();nP();KC();tP();YC()});function iP(e,t){let o=at(e);return j(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var sP=a(()=>{"use strict";"use client";Ce();Po()});function sm(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=_t(),d=Y(h=>{l(h),r?.(h)}),p=iP(t,d),f=s??o;function u(h){if(i){i(h,f);return}if(!f)return;let b=q$(h.currentTarget,f);Oe(b)&&Y$(b)}function g(h){let b=Ye(h.nativeEvent);An(b,"button,input,select,textarea")||(!h.defaultPrevented&&h.detail>1&&h.preventDefault(),!n&&u(h))}return n?{id:p,htmlFor:f,onMouseDown:g}:{id:p,onClick:g,onPointerDown(h){h.preventDefault()}}}function q$(e,t){let o=e.getRootNode();for(;Bo(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return ve(e).getElementById(t)}function Y$(e){e.focus({focusVisible:!0})}var Pw=a(()=>{"use strict";"use client";ct();jt();Ge();Ur();sP();dn()});var rc,aP,cP=a(()=>{"use strict";"use client";rc=c(P(),1);Ta();xi();Me();Pt();aP=rc.memo(rc.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=rc.useRef(null),{transitionStatus:f,setMounted:u}=Jn(l),h=ie("span",t,{ref:[o,p],state:{selected:l,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:To});return Eo({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||u(!1)}}),h}))});var lP=a(()=>{"use strict"});var dP=a(()=>{"use strict"});var Hme,Bme,pP=a(()=>{"use strict";fe();Hme=Ne.popupOpen,Bme=Ne.pressed});var zme,Ume,uP=a(()=>{"use strict";Pt();zme=Pe.startingStyle,Ume=Pe.endingStyle});var fP=a(()=>{"use strict";lP();dw();dP();pP();bw();xw();yw();ww();vw();FT();uP();hw();Ai()});var Iw=a(()=>{"use strict"});function gP(e){let t=am.useContext(Q$);if(t===void 0&&!e)throw new Error(Be(69));return t}var am,Q$,hP=a(()=>{"use strict";"use client";Vt();am=c(P(),1),Q$=am.createContext(void 0)});function cm(e){let[t,o]=bP.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var bP,Nw=a(()=>{"use strict";"use client";bP=c(P(),1)});function Aw(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(Ri(o)!==i||Ri(n)!==s)&&(o=i,n=s),{width:o,height:n}}var xP=a(()=>{"use strict";Hr();ct()});var cd,ld,Mw=a(()=>{"use strict";cd="--popup-width",ld="--popup-height"});function vP(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=Ea(t,!0),f=bo(),u=pm.useRef(null),g=Y(i),h=Y(s),b=pm.useMemo(()=>eG(l,d),[l,d]);j(()=>{if(!r){u.current=null;return}if(!t||!o)return;let v=wP(t,b);Ow(t,"auto");let m=dm(t,"position","static"),x=dm(t,"transform","none"),y=dm(t,"scale","1"),C=wP(o,{[Zf]:"max-content",[Jf]:"max-content"});function w(){m(),x(),C(),y()}if(g?.(),u.current===null){lm(o,"max-content");let E=Aw(t);return u.current=E,lm(o,E),w(),h?.(null,E),v}lm(o,"max-content");let _=u.current,R=Aw(t);u.current=R,Ow(t,_),w(),h?.(_,R),lm(o,R);let k=new AbortController;return f.request(()=>{Ow(t,R),p(()=>{t.style.setProperty(cd,"auto"),t.style.setProperty(ld,"auto")},k.signal)}),()=>{k.abort(),f.cancel(),v()}},[n,t,o,p,f,r,g,h,b])}function eG(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Fe:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function dm(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function wP(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(dm(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Le}function Ow(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(cd,o),e.style.setProperty(ld,n)}function lm(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(mT,o),e.style.setProperty(gT,n)}var pm,_P=a(()=>{"use strict";"use client";pm=c(P(),1);Zn();Ce();Ge();bt();au();xP();Mw();fw()});var SP,RP,um,CP=a(()=>{"use strict";"use client";SP=c(P(),1);ec();RP=c(S(),1),um=function(t){let{direction:o="ltr"}=t,n=SP.useMemo(()=>({direction:o}),[o]);return(0,RP.jsx)(lw.Provider,{value:n,children:t.children})}});var kP=a(()=>{"use strict";CP();ec()});var fm=a(()=>{"use strict";kP()});var EP,TP=a(()=>{"use strict";jt();Hr();uw();EP={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=Ve(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:oc};let u=await i.getOffsetParent?.(r),g={width:0,height:0};if(s==="fixed"&&d?.visualViewport)g={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let y=ve(r);g={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(g=await i.getDimensions(u));let h=Jt(l),b=t,v=o;h==="left"&&(b=g.width-(t+n.width)),h==="top"&&(v=g.height-(o+n.height));let m=h==="left"?"right":oc.sideX,x=h==="top"?"bottom":oc.sideY;return{x:b,y:v,data:{sideX:m,sideY:x}}}}});var PP,IP=a(()=>{"use strict";PP="data-activation-direction"});function OP(e){let{store:t,side:o,children:n}=e,r=ur(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),g=cm(l?i:null),h=rG(s,d),b=to.useRef(null),[v,m]=to.useState(null),[x,y]=to.useState(null),C=to.useRef(null),w=to.useRef(null),_=Ea(C,!0),R=bo(),k=to.useRef(null),[E,N]=to.useState(null),[O,M]=to.useState(!1);j(()=>(t.set("adaptiveOrigin",EP),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let W=Y(()=>{C.current?.style.setProperty("animation","none"),C.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),A=Y(L=>{C.current?.style.removeProperty("animation"),C.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),L&&N(L)}),F=Y(()=>{k.current?.abort();let L=new AbortController;k.current=L,_(()=>{m(null),N(null),b.current=null},L.signal)}),I=to.useRef(null);j(()=>{(!l||!p)&&(I.current=null)},[l,p]),j(()=>{if(l&&i&&g&&i!==g&&I.current!==i&&b.current){m(b.current),M(!0);let L=nG(g,i);y(L),I.current=i}},[l,i,g]),j(()=>{v!=null&&(k.current?.abort(),M(!0),R.request(()=>{AP.flushSync(()=>{M(!1)}),F()}))},[h,v,F,R]),j(()=>{let L=C.current;if(!L)return;let V=ve(L).createElement("div");for(let K of Array.from(L.childNodes))V.appendChild(K.cloneNode(!0));b.current=V});let D=v!=null,G;D?G=(0,ic.jsxs)(to.Fragment,{children:[(0,ic.jsx)("div",{"data-previous":!0,inert:Ja(!0),ref:w,style:{...E?{[cd]:`${E.width}px`,[ld]:`${E.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,ic.jsx)("div",{"data-current":!0,ref:C,"data-starting-style":O?"":void 0,children:n},h)]}):G=(0,ic.jsx)("div",{"data-current":!0,ref:C,children:n},h),j(()=>{let L=w.current;!L||!v||L.replaceChildren(...Array.from(v.childNodes))},[v]),vP({popupElement:f,positionerElement:u,mounted:p,content:d,onMeasureLayout:W,onMeasureLayoutComplete:A,side:o,direction:r});let B={activationDirection:oG(x),transitioning:D};return{children:G,state:B}}function oG(e){if(e)return`${NP(e.horizontal,5,"right","left")} ${NP(e.vertical,5,"down","up")}`}function NP(e,t,o,n){return e>t?o:e<-t?n:""}function nG(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function rG(e,t){let[o,n]=to.useState(0),r=to.useRef(e),i=to.useRef(t),s=to.useRef(!1);return j(()=>{let l=r.current,d=i.current,p=e!==l,f=t!==d;p?(n(u=>u+1),s.current=!f):s.current&&f&&(n(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var to,AP,ic,MP,DP=a(()=>{"use strict";"use client";to=c(P(),1),AP=c(Xn(),1);Bf();Zn();Nw();Ce();Ge();jt();au();_P();fm();TP();Mw();IP();ic=c(S(),1),MP={activationDirection:e=>e?{[PP]:e}:null}});function mm(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var Dw=a(()=>{"use strict"});var LP=a(()=>{"use strict"});var Tge,Pge,Ige,Nge,Lw=a(()=>{"use strict";fe();Tge=T.open,Pge=T.closed,Ige=T.side,Nge=T.align});var Mge,Oge,Dge,Lge,Fw=a(()=>{"use strict";fe();Mge=T.open,Oge=T.closed,Dge=T.startingStyle,Lge=T.endingStyle});var Vge,Hge,Vw=a(()=>{"use strict";Pt();Vge=Pe.startingStyle,Hge=Pe.endingStyle});var Hw=a(()=>{"use strict"});var Bw=a(()=>{"use strict"});var jge,zge,Uge,Wge,$ge,Gge,jw=a(()=>{"use strict";fe();jge=T.open,zge=T.closed,Uge=T.startingStyle,Wge=T.endingStyle,$ge=T.side,Gge=T.align});var zw=a(()=>{"use strict"});var Yge,Kge,Xge,Zge,Jge,Uw=a(()=>{"use strict";fe();Yge=T.open,Kge=T.closed,Xge=T.anchorHidden,Zge=T.side,Jge=T.align});var Ww=a(()=>{"use strict"});var ehe,the,$w=a(()=>{"use strict";Pt();ehe=Pe.startingStyle,the=Pe.endingStyle});var nhe,rhe,qP=a(()=>{"use strict";fe();nhe=Ne.popupOpen,rhe=Ne.pressed});var YP=a(()=>{"use strict"});var KP=a(()=>{"use strict"});var she,Gw=a(()=>{"use strict";fe();she=Ne.popupOpen});var ZP=a(()=>{"use strict"});var JP=a(()=>{"use strict"});var QP=a(()=>{"use strict";LP();Lw();Fw();Iw();Vw();Hw();Bw();jw();zw();Uw();Ww();$w();qP();YP();KP();Ai();Gw();ZP();JP()});var eI=a(()=>{"use strict"});var lhe,dhe,tI=a(()=>{"use strict";fe();lhe=Ne.popupOpen,dhe=Ne.pressed});var oI=a(()=>{"use strict";eI();tI();Fw();zw();Uw();jw();Lw();Hw();Iw();Vw();Bw();Ww();$w();Gw();Ai()});function nI(){return gm.useContext(fG)??mG}var gm,fG,mG,rI=a(()=>{"use strict";"use client";gm=c(P(),1),fG=gm.createContext(void 0),mG={disableStyleElements:!1}});var iI=a(()=>{"use strict"});var sI,aI=a(()=>{"use strict";"use client";Wa();q5();sI=Yl(function(t){return G5("dialog",t)})});var uo={};yt(uo,{Backdrop:()=>K5,Close:()=>J5,Description:()=>t2,Handle:()=>nd,Popup:()=>l2,Portal:()=>m2,Root:()=>sI,Title:()=>b2,Trigger:()=>R2,Viewport:()=>E2,createHandle:()=>P2});var cI=a(()=>{"use strict";X5();Q5();o2();d2();g2();aI();T2();x2();C2();I2()});var The,qw=a(()=>{"use strict";fe();The=Ne.popupOpen});var Mi=a(()=>{"use strict";cI();Zy();zf();Ff();Vf();Qy();qw()});var dI=a(()=>{"use strict"});var pI=a(()=>{"use strict"});var Nhe,Ahe,Mhe,Ohe,uI=a(()=>{"use strict";fe();Nhe=T.open,Ahe=T.closed,Mhe=T.startingStyle,Ohe=T.endingStyle});function Fs(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var Yw=a(()=>{"use strict"});var Fhe,Vhe,fI=a(()=>{"use strict";fe();Fhe=T.open,Vhe=T.closed});var mI=a(()=>{"use strict"});var gI=a(()=>{"use strict"});var Bhe,jhe,zhe,Uhe,hI=a(()=>{"use strict";fe();Bhe=T.open,jhe=T.closed,zhe=T.startingStyle,Uhe=T.endingStyle});var $he,Ghe,qhe,Yhe,bI=a(()=>{"use strict";fe();$he=T.open,Ghe=T.closed,qhe=T.startingStyle,Yhe=T.endingStyle});var xI=a(()=>{"use strict";gI();pI();hI();dI();uI();fI();mI();bI();qw();zf()});function bm(e=!1){let t=hm.useContext(SG);if(!t&&!e)throw new Error(Be(86));return t}var hm,SG,Kw=a(()=>{"use strict";"use client";Vt();hm=c(P(),1),SG=hm.createContext(void 0)});var Oi,yI,xm,wI=a(()=>{"use strict";"use client";Oi=c(P(),1);Ge();io();Po();dn();yI=c(S(),1),xm=function(t){let o=at(),[n,r]=Oi.useState(o),[i,s]=Oi.useState(),[l,d]=Oi.useState([]),p=n===void 0?o:n,f=qe(()=>new Map),{messageIds:u}=_t(),g=Y((m,x)=>{let y=f.current;x===void 0?y.delete(m):y.set(m,x),r(C=>{if(y.size===0)return C;let w;for(let _ of y.values()){if(_===C)return C;w===void 0&&(w=_)}return w})}),h=Y(()=>{f.current.size===0&&r(o)}),b=Oi.useCallback(m=>{let x=m["aria-describedby"]?m["aria-describedby"].split(" "):[];return x.push(...u,...l),{...m,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[u,l]),v=Oi.useMemo(()=>({controlId:p,registerControlId:g,resetControlId:h,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,g,h,i,s,l,d,b]);return(0,yI.jsx)(aw.Provider,{value:v,children:t.children})}});var Xw=a(()=>{"use strict";wI()});function vI(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:f}=po(),u=ym.useRef(null),g=ym.useRef(null),h=ym.useRef(!1),b=Y(()=>{let _=g.current;if(_)return _.getValue?_.getValue():_.value});function v(_){return _.value===void 0?b():_.value}let m=Y(()=>{let _=g.current;if(r.current=!0,!_){o(p.value);return}o(v(_))});function x(){let _=g.current;!_||!_.id||f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Ls(p,n),validate:m})}function y(_=g.current?.id){_&&f.current.fields.delete(_)}function C(_){if(h.current)return;h.current=!0;let R=v(_);d(k=>k.initialValue===R?k:{...k,initialValue:R})}j(()=>{let _=g.current;!_||!_.id||(s(i?void 0:_.name),f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Ls(p,n),validate:m}))},[f,b,n,i,s,m,p]),j(()=>{let _=f.current.fields;return()=>{let R=g.current?.id;R&&_.delete(R)}},[f]);let w=Y((_,R)=>{if(!R){u.current===_&&(u.current=null,t(void 0,!0),y(),g.current=null,s(void 0),l.current=void 0);return}let k=g.current?.id,E=u.current;E&&E!==_&&t(void 0,!0),u.current=_,g.current=R,i||s(R.name),l.current=R.id,k&&k!==R.id&&y(k),C(R),x()});return[m,w]}var ym,_I=a(()=>{"use strict";"use client";ym=c(P(),1);Ce();Ge();im();$r()});var Ut,wm,RG,SI,RI=a(()=>{"use strict";"use client";Ut=c(P(),1);Ce();Ge();vo();$o();Kw();$r();Xw();Me();Tw();_I();wm=c(S(),1),RG=Ut.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=po(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:f=r,name:u,disabled:g=!1,invalid:h,dirty:b,touched:v,actionsRef:m,style:x,...y}=t,C=bm(!0)?.disabled,w=Y(d||(()=>null)),_=C||g,[R,k]=Ut.useState(!1),[E,N]=Ut.useState(!1),[O,M]=Ut.useState(!1),[W,A]=Ut.useState(!1),F=Ut.useRef(void 0),I=b??E,D=v??R,G=Ut.useRef(I),B=Ut.useRef(void 0),[L,V]=Ut.useState(),K=u??L;j(()=>{b!==void 0&&(G.current=b)},[b]);let $=Y(Re=>{b===void 0&&(Re&&(G.current=!0),N(Re))}),Q=Y(Re=>{v===void 0&&k(Re)}),H=Y(()=>f==="onChange"||f==="onSubmit"&&i.current>0),U=K&&Object.hasOwn(n,K)?n[K]:null,Z=!!(Array.isArray(U)?U.length:U),X=h===!0||Z,[me,oe]=Ut.useState({state:Os,error:"",errors:[],value:null,initialValue:null}),he=!X&&(_?null:me.state.valid),we=Ut.useMemo(()=>({disabled:_,touched:D,dirty:I,valid:he,filled:O,focused:W}),[_,D,I,he,O,W]),ce=JT({setValidityData:oe,validate:w,validityData:me,validationDebounceTime:p,invalid:X,markedDirtyRef:G,state:we,shouldValidateOnChange:H,validationMode:f,registeredFieldIdRef:B}),[be,ee]=vI({change:ce.change,commit:ce.commit,invalid:X,markedDirtyRef:G,name:u,setRegisteredFieldName:V,registeredFieldIdRef:B,setValidityData:oe,validityData:me});Ut.useImperativeHandle(m,()=>({validate:be}),[be]);let ge=Ut.useMemo(()=>({invalid:X,name:K,validityData:me,setValidityData:oe,disabled:_,setTouched:Q,setDirty:$,setFilled:M,setFocused:A,focusOwnerRef:F,validationMode:f,shouldValidateOnChange:H,state:we,registerFieldControl:ee,validation:ce}),[X,K,me,_,Q,$,M,A,f,H,we,ee,ce]),ae=ie("div",t,{ref:o,state:we,props:y,stateAttributesMapping:Ot});return(0,wm.jsx)(sw.Provider,{value:ge,children:ae})}),SI=Ut.forwardRef(function(t,o){return(0,wm.jsx)(xm,{children:(0,wm.jsx)(RG,{...t,ref:o})})})});var dd,CI,kI=a(()=>{"use strict";"use client";dd=c(P(),1);vo();$o();Me();dn();Pw();rm();CI=dd.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=lt(!1),f=nm(),{labelId:u}=_t(),g={...p.state,disabled:p.disabled||f.disabled},h=dd.useRef(null),b=sm({id:u??s,native:l});return ie("label",t,{ref:[o,h],state:g,props:[b,d],stateAttributesMapping:Ot})})});var Vs,Zw,CG,EI,TI=a(()=>{"use strict";"use client";Vs=c(P(),1);Ce();vo();dn();$o();$r();Me();Po();xi();Pt();Ta();Zw=c(S(),1),CG={...Ot,...To},EI=Vs.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=at(r),{validityData:f,state:u,name:g}=lt(!1),{setMessageIds:h}=_t(),{errors:b}=po(),v=g&&Object.hasOwn(b,g)?b[g]:null,m=!!(Array.isArray(v)?v.length:v),x=typeof s=="string",y=!1;s===!0?y=!0:u.disabled?y=!1:x?y=!!f.state[s]:y=m||f.state.valid===!1;let{mounted:C,transitionStatus:w,setMounted:_}=Jn(y);j(()=>{if(!(!y||!p))return h(D=>D.concat(p)),()=>{h(D=>D.filter(G=>G!==p))}},[y,p,h]);let R=Vs.useRef(null),[k,E]=Vs.useState(null),[N,O]=Vs.useState(null),M=f.error;!x&&m?M=v:f.errors.length>1&&(M=f.errors);let W=M;Array.isArray(M)&&(W=M.length>1?(0,Zw.jsx)("ul",{children:M.map(D=>(0,Zw.jsx)("li",{children:D},D))}):M[0]);let A=Array.isArray(M)?JSON.stringify(M):M;y&&A!==N&&(O(A),E(W)),Eo({open:y,ref:R,onComplete(){y||_(!1)}});let F={...u,transitionStatus:w},I=ie("div",t,{ref:[o,R],state:F,props:[{id:p,children:y?W:k},d],stateAttributesMapping:CG,enabled:C});return C?I:null})});var PI,II,NI=a(()=>{"use strict";"use client";PI=c(P(),1);Ce();vo();dn();$o();Po();Me();rm();II=PI.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=at(r),p=lt(!1),f=nm(),{setMessageIds:u}=_t(),g={...p.state,disabled:p.disabled||f.disabled};return j(()=>{if(d)return u(b=>b.concat(d)),()=>{u(b=>b.filter(v=>v!==d))}},[d,u]),ie("p",t,{ref:o,state:g,props:[{id:d},l],stateAttributesMapping:Ot})})});var vm,AI,MI=a(()=>{"use strict";"use client";vm=c(P(),1);Ce();Ge();so();vo();Kf();sd();$r();dn();ad();$o();Me();Qa();ut();ft();AI=vm.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:f,autoFocus:u=!1,style:g,...h}=t,{state:b,name:v,disabled:m,setTouched:x,setDirty:y,validityData:C,setFilled:w,validationMode:_,validation:R}=lt(),{clearErrors:k,elementRef:E,submitCountRef:N}=po(),O=m||d,M=v??s,W={...b,disabled:O},{labelId:A}=_t(),F=Ni({id:i}),I=l!==void 0,D=l==null?void 0:String(l),G=Y(()=>R.inputRef.current?.value);Ii(R.inputRef,F,D,G,!O,s),j(()=>{let $=D??R.inputRef.current?.value;$!==void 0&&w($!=="")},[D,f,R.inputRef,w]),pr(D,()=>{D!==void 0&&(k(M),y(D!==(C.initialValue??"")),R.change(D))});let B=vm.useRef(null),L=tc(O,B),V=nt();return ie("input",t,{ref:[o,B],state:W,props:[{id:F,disabled:O,name:M,ref:R.inputRef,"aria-labelledby":A,autoFocus:u,...I?{value:l}:{defaultValue:f},onChange($){let Q=$.currentTarget.value,H=ue(te.none,$.nativeEvent);p?.(Q,H),!I&&(y(Q!==(C.initialValue??"")),w(Q!==""),!$.nativeEvent.defaultPrevented&&!H.isCanceled&&(k(M),R.change(Q)))},onFocus(){L(!0)},onBlur($){if(x(!0),L(!1),_==="onBlur"){let Q=$.currentTarget.value;R.commit(Q),I&&queueMicrotask(()=>{let H=R.inputRef.current?.value;H!==void 0&&H!==Q&&H!==(C.initialValue??"")&&R.commit(H)})}},onKeyDown($){if($.currentTarget.tagName==="INPUT"&&$.key==="Enter"){x(!0);let Q=$.currentTarget.value,H=$.currentTarget.form;if(H&&H===E.current&&!$.defaultPrevented){let U=$.currentTarget,Z=N.current;V.start(0,()=>{N.current===Z&&R.commit(U.value)})}else R.commit(Q)}}},h,$=>R.getValidationProps(O,$)],stateAttributesMapping:Ot})})});var pd,OI,DI,LI=a(()=>{"use strict";"use client";pd=c(P(),1);vo();im();Ta();OI=c(S(),1),DI=function(t){let{children:o}=t,{validityData:n,invalid:r}=lt(!1),i=pd.useMemo(()=>Ls(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=Jn(s),d=pd.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,OI.jsx)(pd.Fragment,{children:o(d)})}});var _m,Jw,FI,VI=a(()=>{"use strict";"use client";_m=c(P(),1);vo();$o();Me();rm();Xw();Jw=c(S(),1),FI=_m.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=lt(!1),f=p||s,u={...d,disabled:f},g=_m.useMemo(()=>({disabled:f}),[f]),h=ie("div",t,{ref:o,state:u,props:l,stateAttributesMapping:Ot});return(0,Jw.jsx)(xm,{children:(0,Jw.jsx)(Rw.Provider,{value:g,children:h})})})});var St={};yt(St,{Control:()=>AI,Description:()=>II,Error:()=>EI,Item:()=>FI,Label:()=>CI,Root:()=>SI,Validity:()=>DI});var HI=a(()=>{"use strict";RI();kI();TI();NI();MI();LI();VI()});var BI=a(()=>{"use strict"});var jI=a(()=>{"use strict"});var kxe,Exe,zI=a(()=>{"use strict";Pt();kxe=Pe.startingStyle,Exe=Pe.endingStyle});var UI=a(()=>{"use strict"});var WI=a(()=>{"use strict"});var un=a(()=>{"use strict";HI();BI();jI();zI();UI();iw();WI()});var $I=a(()=>{"use strict"});var GI=a(()=>{"use strict"});var qI=a(()=>{"use strict";$I();GI()});var YI=a(()=>{"use strict"});var KI,XI,ud,ZI=a(()=>{"use strict";"use client";KI=c(P(),1);un();XI=c(S(),1),ud=KI.forwardRef(function(t,o){return(0,XI.jsx)(St.Control,{ref:o,...t})})});var JI=a(()=>{"use strict"});var Sm=a(()=>{"use strict";ZI();JI()});var Qw,QI=a(()=>{"use strict";Qw="data-composite-item-active"});function eN(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:g=tn}=e,[h,b]=Hs.useState(0),v=n!=null,m=Hs.useRef(null),x=ko(m,d),y=Hs.useRef([]),C=Hs.useRef(!1),w=Hs.useRef(null),_=s??h,R=Y((M,W=!1)=>{if(w.current=y.current[M]??null,(l??b)(M),W){let A=y.current[M];Wy(m.current,A,i,o)}}),k=Y(M=>{if(M.size===0)return;if(C.current){let I=y.current,D=I.indexOf(w.current);if(D===-1){let G=I[_];!G||jr(I,_,u)?R(OG(I,u)):w.current=G}else D!==_&&R(D);return}C.current=!0;let W=Array.from(M.keys()),A=W.find(I=>I?.hasAttribute(Qw))??null,F=A?M.get(A)?.index??-1:-1;if(F!==-1)R(F);else if(jr(W,_,u)){let I=Ci(W,{disabledIndices:u});Br(W,I)||R(I)}Wy(m.current,A,i,o)});j(()=>{if(u==null||s!=null||!C.current)return;let M=y.current;if(jr(M,_,u)){let W=Ci(M,{disabledIndices:u});Br(M,W)||R(W)}},[u,s,_,y,R]);let E=Y((M,W,A)=>r?r(M,W,A,y):A),N=Y(M=>{let W=M.key===Df||M.key===Lf;if(!Za.has(M.key)||!p&&W||DG(M,g)||!m.current)return;let F=i==="rtl",I=F?Mf:Of,D=F?Of:Mf,G=o==="vertical"?Af:I,B=o==="vertical"?Nf:D,L=Ye(M.nativeEvent);if(L!=null&&Uy(L)&&!mm(L)){let U=L.selectionStart,Z=L.selectionEnd,X=L.value;if(U==null||M.shiftKey||U!==Z||M.key!==B&&U<X.length||M.key!==G&&U>0)return}let V=_,K=Rs(y,u),$=Fa(y,u);n!=null&&(V=n({disabledIndices:u,elementsRef:y,event:M,highlightedIndex:_,loopFocus:t,maxIndex:$,minIndex:K,onLoop:E,orientation:o,rtl:F}));let Q=o!=="vertical"&&M.key===I||o!=="horizontal"&&M.key===Af,H=o!=="vertical"&&M.key===D||o!=="horizontal"&&M.key===Nf;p&&(M.key===Df?V=K:M.key===Lf&&(V=$)),V===_&&(Q||H)&&(t&&V===$&&Q?(V=K,r&&(V=r(M,_,V,y))):t&&V===K&&H?(V=$,r&&(V=r(M,_,V,y))):V=Ci(y.current,{startingIndex:V,decrement:H,disabledIndices:u})),V!==_&&!Br(y.current,V)&&(f&&M.stopPropagation(),(v||W||Q||H)&&M.preventDefault(),R(V,!0),queueMicrotask(()=>{y.current[V]?.focus()}))});return{props:{ref:x,onFocus(M){let W=m.current,A=Ye(M.nativeEvent);!W||A==null||!Uy(A)||A.setSelectionRange(0,A.value.length)},onKeyDown:N},highlightedIndex:_,onHighlightedIndexChange:R,elementsRef:y,onMapChange:k,relayKeyboardEvent:N}}function OG(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||jr(e,n,t))){if(r.hasAttribute(Qw))return n;o===-1&&(o=n)}}return Math.max(o,0)}function DG(e,t){for(let o of r2)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var Hs,tN=a(()=>{"use strict";"use client";Hs=c(P(),1);Dw();Ge();fs();Ce();bt();Ql();QI();Ur()});function nN(e){let{render:t,className:o,style:n,refs:r=tn,props:i=tn,state:s=Fe,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:f,grid:u,loopFocus:g,onLoop:h,enableHomeAndEndKeys:b,onMapChange:v,stopEventPropagation:m=!0,rootRef:x,disabledIndices:y,modifierKeys:C,highlightItemOnHover:w=!1,tag:_="div",...R}=e,k=ur(),{props:E,highlightedIndex:N,onHighlightedIndexChange:O,elementsRef:M,onMapChange:W,relayKeyboardEvent:A}=eN({grid:u,loopFocus:g,onLoop:h,orientation:f,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:x,stopEventPropagation:m,enableHomeAndEndKeys:b,direction:k,disabledIndices:y,modifierKeys:C}),F=ie(_,e,{state:s,ref:r,props:[E,...i,R],stateAttributesMapping:l}),I=oN.useMemo(()=>({highlightedIndex:N,onHighlightedIndexChange:O,highlightItemOnHover:w,relayKeyboardEvent:A}),[N,O,w,A]);return(0,ev.jsx)(gx.Provider,{value:I,children:(0,ev.jsx)(du,{elementsRef:M,onMapChange:D=>{v?.(D),W(D)},children:F})})}var oN,ev,rN=a(()=>{"use strict";"use client";oN=c(P(),1);bt();ux();tN();hx();Me();ec();ev=c(S(),1)});var iN=a(()=>{"use strict"});var sN=a(()=>{"use strict";iN()});var aN=a(()=>{"use strict"});var cN=a(()=>{"use strict";aN()});var lN=a(()=>{"use strict"});var dN=a(()=>{"use strict"});var tye,oye,nye,rye,pN=a(()=>{"use strict";fe();tye=T.open,oye=T.closed,nye=T.startingStyle,rye=T.endingStyle});var uN=a(()=>{"use strict"});var sye,aye,fN=a(()=>{"use strict";fe();sye=Ne.popupOpen,aye=Ne.pressed});var lye,dye,pye,uye,fye,mN=a(()=>{"use strict";fe();lye=T.open,dye=T.closed,pye=T.anchorHidden,uye=T.side,fye=T.align});var gye,hye,bye,xye,gN=a(()=>{"use strict";fe();gye=T.open,hye=T.closed,bye=T.startingStyle,xye=T.endingStyle});var wye,vye,_ye,Sye,Rye,Cye,kye,hN=a(()=>{"use strict";fe();wye=T.open,vye=T.closed,_ye=T.startingStyle,Sye=T.endingStyle,Rye=T.anchorHidden,Cye=T.side,kye=T.align});var Tye,Pye,Iye,Nye,bN=a(()=>{"use strict";fe();Tye=T.open,Pye=T.closed,Iye=T.side,Nye=T.align});var xN=a(()=>{"use strict"});var Mye,yN=a(()=>{"use strict";fe();Mye=Ne.popupOpen});var wN=a(()=>{"use strict";uN();pN();fN();lN();mN();gN();dN();hN();bN();xN();yN()});var vN=a(()=>{"use strict"});var _N=a(()=>{"use strict"});var SN=a(()=>{"use strict"});var RN=a(()=>{"use strict"});var CN=a(()=>{"use strict"});var kN=a(()=>{"use strict"});var EN=a(()=>{"use strict"});var TN=a(()=>{"use strict"});var PN=a(()=>{"use strict";vN();_N();SN();RN();CN();kN();EN();TN()});var IN=a(()=>{"use strict"});var NN=a(()=>{"use strict"});var AN=a(()=>{"use strict"});var MN=a(()=>{"use strict";IN();NN();AN();Ai()});var ON=a(()=>{"use strict"});var Vye,Hye,DN=a(()=>{"use strict";fe();Vye=Ne.popupOpen,Hye=Ne.pressed});var LN=a(()=>{"use strict"});var jye,zye,Uye,Wye,$ye,FN=a(()=>{"use strict";fe();jye=T.open,zye=T.closed,Uye=T.anchorHidden,Wye=T.side,$ye=T.align});var VN=a(()=>{"use strict"});var qye,Yye,Kye,Xye,Zye,Jye,HN=a(()=>{"use strict";fe();qye=T.open,Yye=T.closed,Kye=T.startingStyle,Xye=T.endingStyle,Zye=T.side,Jye=T.align});var ewe,twe,owe,nwe,BN=a(()=>{"use strict";fe();ewe=T.open,twe=T.closed,owe=T.side,nwe=T.align});var iwe,swe,awe,cwe,jN=a(()=>{"use strict";fe();iwe=T.open,swe=T.closed,awe=T.startingStyle,cwe=T.endingStyle});var zN=a(()=>{"use strict"});var UN=a(()=>{"use strict"});var WN=a(()=>{"use strict";ON();DN();LN();FN();VN();HN();BN();jN();zN();UN()});var Rm,$N,GN,qN,YN=a(()=>{"use strict";"use client";Rm=c(P(),1),$N=c(Xn(),1);$u();GN=c(S(),1),qN=Rm.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:f}=Wu({container:r,ref:o,componentProps:t,elementProps:d});return!f&&!p?null:(0,GN.jsxs)(Rm.Fragment,{children:[f,p&&$N.createPortal(n,p)]})})});var KN=a(()=>{"use strict"});var fwe,XN=a(()=>{"use strict";fe();fwe=Ne.popupOpen});var ZN=a(()=>{"use strict"});var gwe,hwe,bwe,xwe,ywe,JN=a(()=>{"use strict";fe();gwe=T.open,hwe=T.closed,bwe=T.anchorHidden,xwe=T.side,ywe=T.align});var vwe,_we,Swe,Rwe,Cwe,kwe,QN=a(()=>{"use strict";fe();vwe=T.open,_we=T.closed,Swe=T.startingStyle,Rwe=T.endingStyle,Cwe=T.side,kwe=T.align});var Twe,Pwe,Iwe,Nwe,e4=a(()=>{"use strict";fe();Twe=T.open,Pwe=T.closed,Iwe=T.side,Nwe=T.align});var Mwe,Owe,Dwe,Lwe,t4=a(()=>{"use strict";fe();Mwe=T.open,Owe=T.closed,Dwe=T.startingStyle,Lwe=T.endingStyle});var o4=a(()=>{"use strict"});var n4=a(()=>{"use strict"});var r4=a(()=>{"use strict";KN();XN();ZN();JN();QN();e4();t4();o4();n4()});var i4=a(()=>{"use strict"});var s4=a(()=>{"use strict"});var a4=a(()=>{"use strict"});var c4=a(()=>{"use strict"});var l4=a(()=>{"use strict"});var d4=a(()=>{"use strict"});var p4=a(()=>{"use strict";s4();i4();a4();c4();l4();d4()});var u4=a(()=>{"use strict"});var tv,f4,m4=a(()=>{"use strict";"use client";tv=c(P(),1),f4=tv.createContext(void 0)});var g4=a(()=>{"use strict"});var jwe,zwe,h4=a(()=>{"use strict";Pt();jwe=Pe.startingStyle,zwe=Pe.endingStyle});var b4=a(()=>{"use strict";g4();u4();h4()});var Ln,ov,Oq,nv,x4=a(()=>{"use strict";"use client";Ln=c(P(),1);cu();Ce();fs();Ge();Po();Ur();Ql();rN();vo();sd();$o();Tw();Kw();$r();dn();Qa();m4();ov=c(S(),1),Oq=[zy],nv=Ln.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:f,form:u,name:g,inputRef:h,id:b,style:v,...m}=t,{setTouched:x,setFocused:y,validationMode:C,name:w,disabled:_,state:R,validation:k,setDirty:E,setFilled:N,validityData:O}=lt(),{labelId:M}=_t(),{clearErrors:W,elementRef:A}=po(),F=bm(!0),I=_||i,D=w??g,G=at(b),[B,L]=hs({controlled:p,default:f,name:"RadioGroup",state:"value"}),[V,K]=Ln.useState(!1),$=Y((ae,Re)=>{d?.(ae,Re),!Re.isCanceled&&L(ae)}),Q=k.getInputControl,H=Ln.useMemo(()=>({get current(){return Q()}}),[Q]),U=Ln.useRef(null),Z=Ln.useRef(null),X=ko(U,h),me=Ln.useRef(X),oe=Y(ae=>{U.current===ae&&me.current===X||(me.current=X,X?.(ae))});j(()=>{oe(U.current)},[X,oe]);let he=Y(ae=>{if(ae){if(!ae.disabled){Z.current||(Z.current=ae);let Re=U.current;(ae.checked||Re==null||Re.disabled)&&oe(ae)}return()=>{Z.current===ae&&(Z.current=null),U.current===ae&&oe(null)}}}),we=Y(()=>{let ae=A.current;if(!ae)return B??null;for(let Re of k.registeredInputs.keys())if(Re.checked&&Ew(Re,ae))return B??null;return null});Ii(H,G,B??null,we,!I,g),pr(B,()=>{W(D),E(B!==O.initialValue),N(B!=null),k.change(B);let ae=Z.current;B==null&&ae&&!ae.disabled&&oe(ae)});let ce=M??F?.legendId,be={...R,disabled:I??!1,required:l??!1,readOnly:s??!1},ee=Ln.useMemo(()=>({checkedValue:B,disabled:I,form:u,validation:k,name:D,readOnly:s,registerInputRef:he,required:l,setCheckedValue:$,setTouched:K,touched:V}),[B,I,u,k,D,s,he,l,$,K,V]),ge={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":I||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(K(!1),x(!0),y(!1),C==="onBlur"&&k.commit(B))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&K(!0)}};return(0,ov.jsx)(f4.Provider,{value:ee,children:(0,ov.jsx)(nN,{render:n,className:r,style:v,state:be,props:[ge,m,ae=>k.getValidationProps(I??!1,ae)],refs:[o],stateAttributesMapping:Ot,enableHomeAndEndKeys:!1,modifierKeys:Oq})})})});var y4=a(()=>{"use strict"});var rv=a(()=>{"use strict";x4();y4()});var w4,Cm,fd,iv=a(()=>{"use strict";w4=c(S(),1),Cm="base-ui-disable-scrollbar",fd={className:Cm,getElement(e){return(0,w4.jsx)("style",{nonce:e,href:Cm,precedence:"base-ui:low",children:`.${Cm}{scrollbar-width:none}.${Cm}::-webkit-scrollbar{display:none}`})}}});var v4=a(()=>{"use strict"});var _4=a(()=>{"use strict"});var S4=a(()=>{"use strict"});function sc(e,t){return Math.max(0,e-t)}function ac(e,t){if(t<=0)return 0;let o=Fs(e,0,t),n=o,r=t-o,i=n<=qo,s=r<=qo;return i&&s?n<=r?0:t:i?0:s?t:o}var qo,km=a(()=>{"use strict";Yw();qo=1});var R4=a(()=>{"use strict"});var C4=a(()=>{"use strict"});var k4=a(()=>{"use strict"});var E4=a(()=>{"use strict"});var T4=a(()=>{"use strict"});var P4=a(()=>{"use strict"});var I4=a(()=>{"use strict";k4();_4();v4();R4();E4();C4();S4();T4();P4()});function dt(){let e=cc.useContext(sv);if(e===void 0)throw new Error(Be(60));return e}function Em(){let e=cc.useContext(av);if(e===void 0)throw new Error(Be(61));return e}var cc,sv,av,_o=a(()=>{"use strict";"use client";Vt();cc=c(P(),1),sv=cc.createContext(void 0),av=cc.createContext(void 0)});var N4,A4=a(()=>{"use strict";id();Wf();N4={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Pi(t,n)!==""},hasNullItemLabel:(e,t)=>t?Y2(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>Wr(t,r,o)):Wr(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function M4(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:f,disabled:u=!1,readOnly:g=!1,required:h=!1,modal:b=!0,actionsRef:v,inputRef:m,onOpenChangeComplete:x,items:y,multiple:C=!1,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:R=tw,highlightItemOnHover:k=!0,children:E}=e,{clearErrors:N}=po(),{setDirty:O,setTouched:M,setFocused:W,validityData:A,setFilled:F,name:I,disabled:D,validation:G,validationMode:B}=lt(),L=Ni({id:t}),V=D||u,K=I??d,[$,Q]=hs({controlled:o,default:C?n??tn:n,name:"Select",state:"value"}),[H,U]=hs({controlled:i,default:s,name:"Select",state:"open"}),Z=gt.useRef([]),X=gt.useRef([]),me=gt.useRef(null),oe=gt.useRef(null),he=gt.useRef(0),we=gt.useRef(null),ce=gt.useRef([]),be=gt.useRef(!1),ee=gt.useRef(null),ge=gt.useRef(null),ae=gt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Re=gt.useRef(!1),Xe=gt.useRef($),{openMethod:le,triggerProps:Ae}=_2(H),ne=qe(()=>new cn({id:L,labelId:void 0,modal:b,multiple:C,disabled:V,readOnly:g,required:h,highlightItemOnHover:k,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:R,value:$,open:H,mounted:H,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Fe,triggerProps:Fe,itemRoot:{props:Fe,multiple:C,disabled:V,readOnly:g,isItemEqualToValue:R},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Le,setOpen:Le,handleScrollArrowVisibility:Le,onOpenChangeComplete:Le,listRef:Z,popupRef:me,scrollHandlerRef:oe,scrollArrowsMountedCountRef:he,valueRef:we,valuesRef:ce,labelsRef:X,typingRef:be,selectionRef:ae,firstItemTextRef:ee,selectedItemTextRef:ge,alignItemWithTriggerActiveRef:Re,initialValueRef:Xe},N4)).current,[Ie,it]=gt.useState(!1),{mounted:pt,transitionStatus:z,forceUnmount:J}=qu({open:H,ref:me,preventUnmountOnClose:Ie,setPreventUnmountOnClose:it,onUnmount(){ne.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),Te=ne.useState("activeIndex"),re=ne.useState("selectedIndex"),pe=ne.useState("triggerElement"),Tt=ne.useState("positionerElement"),ht=cm(le),tt=le??ht,Ft=gt.useMemo(()=>C?"":Pi($,_),[C,$,_]),Vo=gt.useMemo(()=>C&&Array.isArray($)?$.map(He=>Pi(He,_)):Pi($,_),[C,$,_]),mi=Je(pe),Or=Y(()=>Vo);Ii(mi,L,$,Or,!V,d);let Ho=C?Array.isArray($)&&$.length>0:$!=null&&Ft!=="";j(()=>{F(Ho)},[Ho,F]),j(function(){let xt=ow(ce.current,$,R,C);xt===null&&(ge.current=null),!H&&ne.set("selectedIndex",xt)},[C,H,$,R,ne]),pr($,()=>{N(K),O(j2($,A.initialValue,R)),G.change($)});let En=Y((He,xt)=>{let ro=xt,Pn=ry(ro);l?.(He,ro),!xt.isCanceled&&(He||it(Pn()),U(He),!He&&(xt.reason===te.focusOut||xt.reason===te.outsidePress)&&(M(!0),W(!1),B==="onBlur"&&G.commit($)))});gt.useImperativeHandle(v,()=>({unmount:J,close:()=>{ne.state.open&&En(!1,ue(te.imperativeAction))}}),[J,En,ne]);let Qo=Y((He,xt)=>{r?.(He,xt),!xt.isCanceled&&Q(He)}),Tn=Y(He=>{let xt=sc(He.scrollHeight,He.clientHeight),ro=ac(He.scrollTop,xt),Pn=ro>0,In=ro<xt;ne.set("scrollUpArrowVisible",Pn),ne.set("scrollDownArrowVisible",In)}),At=hy({open:H,onOpenChange:En,elements:{reference:pe,floating:Tt}}),en=$l(At,{enabled:!V,event:"mousedown"}),qn=Is(At),Yn=Ry(At,{enabled:!V,listRef:Z,activeIndex:Te,selectedIndex:re,disabledIndices:tn,onNavigate(He){He===null&&!H||ne.set("activeIndex",He)},focusItemOnHover:k}),us=Cy(At,{enabled:!V&&(H||!g&&!C),listRef:X,activeIndex:Te,selectedIndex:re,disabledIndices:He=>mm(Z.current[He]),onMatch(He){H?ne.set("activeIndex",He):Qo(ce.current[He],ue(te.none))},onTyping(He){be.current=He}}),We=gt.useMemo(()=>ot(us.reference,Yn.reference,qn.reference,en.reference,Ae),[en.reference,us.reference,Yn.reference,qn.reference,Ae]),no=gt.useMemo(()=>ot(za,us.floating,Yn.floating,qn.floating),[us.floating,Yn.floating,qn.floating]),ho=Yn.item??Fe,Xt=gt.useMemo(()=>({props:ho,multiple:C,disabled:V,readOnly:g,isItemEqualToValue:R}),[ho,C,V,g,R]);ne.useContextCallback("setValue",Qo),ne.useContextCallback("setOpen",En),ne.useContextCallback("handleScrollArrowVisibility",Tn),ne.useContextCallback("onOpenChangeComplete",x),F2(()=>{ne.update({popupProps:no,triggerProps:We,itemRoot:Xt})}),ne.useSyncedValues({id:L,modal:b,multiple:C,disabled:V,readOnly:g,required:h,highlightItemOnHover:k,value:$,open:H,mounted:pt,transitionStatus:z,popupProps:no,triggerProps:We,itemRoot:Xt,items:y,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:R,openMethod:tt});let Kn=ko(m,G.inputRef),Co=C?void 0:K,_a=gt.useMemo(()=>!C||!Array.isArray($)||!K?null:$.map(He=>{let xt=Pi(He,_);return(0,lc.jsx)("input",{type:"hidden",form:p,name:K,value:xt,disabled:V},xt)}),[C,$,p,K,_,V]);return(0,lc.jsxs)(sv.Provider,{value:ne,children:[(0,lc.jsx)(av.Provider,{value:At,children:E}),(0,lc.jsx)("input",{...G.getValidationProps(V,{onFocus(){ne.state.triggerElement?.focus({focusVisible:!0})},onChange(He){if(He.nativeEvent.defaultPrevented||V||g)return;let xt=He.currentTarget.value,ro=ue(te.none,He.nativeEvent);function Pn(){if(C)return;let In=xt.toLowerCase(),gi=ce.current.findIndex(gl=>Pi(gl,_).toLowerCase()===In||nw(gl,w).toLowerCase()===In);gi===-1&&(gi=ce.current.findIndex((gl,Wb)=>{let GR=X.current[Wb];return GR!=null&&GR.toLowerCase()===In}));let Sa=ce.current[gi];Sa!=null&&Qo(Sa,ro)}ne.set("forceMount",!0),queueMicrotask(Pn)}}),id:L&&Co==null?`${L}-hidden-input`:void 0,form:p,name:Co,autoComplete:f,value:Ft,disabled:V,required:h&&!(C&&Ho),readOnly:g,ref:Kn,style:K?Iu:Da,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),_a]})}var gt,lc,O4=a(()=>{"use strict";"use client";gt=c(P(),1);Nu();fs();io();V2();Nw();Dw();cu();Ce();Ge();vi();$a();bt();Wo();_o();vo();sd();ad();ty();A4();ut();ft();iy();$r();Wf();id();Qa();Xy();km();ln();hi();Pa();lc=c(S(),1)});var D4,L4,F4=a(()=>{"use strict";"use client";D4=c(P(),1);Me();vo();$o();Pw();pw();_o();L4=D4.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=lt(),p=dt(),f=p.useState("triggerElement"),u=p.useState("id"),g=nT(u),h=sm({id:g,fallbackControlId:f?.id??u,setLabelId(b){let v=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",v)}});return ie("div",t,{ref:o,state:d.state,props:[h,s],stateAttributesMapping:Ot})})});var i0e,s0e,V4,cv=a(()=>{"use strict";fe();i0e=Ne.popupOpen,s0e=Ne.pressed,V4="data-popup-side"});var dc,$q,Gq,B4,j4=a(()=>{"use strict";"use client";dc=c(P(),1);jt();so();vi();_o();vo();Kf();dn();fe();$o();Me();oT();Ur();hi();kl();ut();ft();ad();pw();cv();$q=400,Gq={...Pk,...Ot,popupSide:e=>e?{[V4]:e}:null,value:()=>null},B4=dc.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:f,validationMode:u,validation:g,state:h,disabled:b}=lt(),{labelId:v}=_t(),m=dt(),x=m.useState("readOnly"),y=m.useState("required"),C=m.useState("disabled"),w=b||C||s,_=m.useState("open"),R=m.useState("mounted"),k=m.useState("value"),E=m.useState("triggerProps"),N=m.useState("positionerElement"),O=m.useState("listElement"),M=m.useState("popupSide"),W=m.useState("id"),A=m.useState("labelId"),F=m.useState("hasSelectedValue"),I=R&&N?M:null,D=i??W,G=rT(v,A);Ni({id:i});let B=Je(N),L=dc.useRef(null),V=tc(w,L),{getButtonProps:K,buttonRef:$}=jo({disabled:w,native:l}),Q=m.useStateSetter("triggerElement"),H=nt(),U=nt(),Z=nt();dc.useEffect(()=>{if(_)return Z.start($q,()=>{m.context.selectionRef.current.allowUnselectedMouseUp=!0,m.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{Z.clear()};m.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},U.clear()},[_,m,U,Z]);let X=ot(E,{id:D,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?O?.id??_s(N)?.id:void 0,"aria-labelledby":G,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:w?-1:0,onFocus(he){V(!0),_&&m.context.alignItemWithTriggerActiveRef.current&&m.context.setOpen(!1,ue(te.none,he.nativeEvent)),H.start(0,()=>{m.set("forceMount",!0)})},onBlur(he){de(N,he.relatedTarget)||(f(!0),V(!1),u==="onBlur"&&g.commit(k))},onMouseDown(he){if(_)return;let we=ve(he.currentTarget);function ce(be){if(!L.current)return;let ee=be.target;de(L.current,ee)||de(B.current,ee)||tT(be,L.current)||m.context.setOpen(!1,ue(te.cancelOpen,be))}U.start(0,()=>{we.addEventListener("mouseup",ce,{once:!0})})}},p,K),me=g.getValidationProps(w,X);me.role="combobox";let oe={...h,open:_,disabled:w,value:k,readOnly:x,popupSide:I,placeholder:!F};return ie("button",t,{ref:[o,L,$,Q],state:oe,stateAttributesMapping:Gq,props:me})})});var z4,qq,U4,W4=a(()=>{"use strict";"use client";z4=c(P(),1);Me();_o();Wf();qq={value:()=>null},U4=z4.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=dt(),f=p.useState("value"),u=p.useState("items"),g=p.useState("itemToStringLabel"),h=p.useState("hasSelectedValue"),b=!h&&s!=null&&i==null,v=p.useState("hasNullItemLabel",b),m={value:f,placeholder:!h},x=null;return typeof i=="function"?x=i(f):i!=null?x=i:b&&!v?x=s:Array.isArray(f)?x=K2(f,u,g):x=rw(f,u,g),ie("span",t,{state:m,ref:[o,p.context.valueRef],props:[{children:x},d],stateAttributesMapping:qq})})});var $4,G4,q4=a(()=>{"use strict";"use client";$4=c(P(),1);Me();_o();fe();G4=$4.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:dt().useState("open")};return ie("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:Ma})})});var Y4,K4,X4,Z4=a(()=>{"use strict";"use client";Y4=c(P(),1);Wo();_o();K4=c(S(),1),X4=Y4.forwardRef(function(t,o){let n=dt(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,K4.jsx)(jl,{ref:o,...t}):null})});var J4,Yq,Q4,eA=a(()=>{"use strict";"use client";J4=c(P(),1);_o();fe();Pt();Me();Yq={...Mn,...To},Q4=J4.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("open"),p=l.useState("mounted"),f=l.useState("transitionStatus");return ie("div",t,{state:{open:d,transitionStatus:f},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:Yq})})});function Di(){let e=Tm.useContext(lv);if(!e)throw new Error(Be(59));return e}var Tm,lv,pc=a(()=>{"use strict";"use client";Vt();Tm=c(P(),1),lv=Tm.createContext(void 0)});function uc(e,t){e&&Object.assign(e.style,t)}var Pm,Im=a(()=>{"use strict";Pm={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var fn,md,Kq,tA,oA=a(()=>{"use strict";"use client";fn=c(P(),1);Bf();Ce();Ge();_o();ux();mw();pc();Yy();Es();Im();ut();ft();id();gw();RT();md=c(S(),1),Kq={position:"fixed"},tA=fn.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:g,arrowPadding:h,sticky:b,disableAnchorTracking:v,alignItemWithTrigger:m=!0,collisionAvoidance:x=iE,style:y,...C}=t,w=dt(),_=Em(),R=w.useState("open"),k=w.useState("mounted"),E=w.useState("modal"),N=w.useState("value"),O=w.useState("openMethod"),M=w.useState("positionerElement"),W=w.useState("triggerElement"),A=w.useState("isItemEqualToValue"),F=w.useState("transitionStatus"),I=fn.useRef(null),D=fn.useRef(null),[G,B]=fn.useState(m),L=k&&G&&O!=="touch";!k&&G!==m&&B(m),fn.useImperativeHandle(w.context.alignItemWithTriggerActiveRef,()=>L),ST((L||E)&&R,O==="touch",M,W);let V=Qf({anchor:n,floatingRootContext:_,positionMethod:s,mounted:k,side:l,sideOffset:p,align:d,alignOffset:f,arrowPadding:h,collisionBoundary:u,collisionPadding:g,sticky:b,disableAnchorTracking:v??L,collisionAvoidance:x,keepMounted:!0}),K=L?"none":V.side,$=L?Kq:V.positionerStyles,Q={open:R,side:K,align:V.align,anchorHidden:V.anchorHidden};j(()=>{w.set("popupSide",V.side)},[w,V.side]);let H=w.useStateSetter("positionerElement"),U=tm(t,Q,{styles:$,transitionStatus:F,props:C,refs:[o,H],hidden:!k,inert:!R}),Z=fn.useRef(0),X=Y(oe=>{if(w.context.valuesRef.current.length===0)return;let he=Z.current;Z.current=oe.size;let we=ue(te.none);if(he!==0&&!w.state.multiple&&N!==null&&rd(w.context.valuesRef.current,N,A)===-1){let be=w.context.initialValueRef.current,ge=be!=null&&rd(w.context.valuesRef.current,be,A)!==-1?be:null;w.context.setValue(ge,we),ge===null&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null)}if(he!==0&&w.state.multiple&&Array.isArray(N)){let ce=N.filter(be=>rd(w.context.valuesRef.current,be,A)!==-1);ce.length!==N.length&&(w.context.setValue(ce,we),ce.length===0&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null))}if(R&&L){w.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};uc(M,ce),uc(w.context.popupRef.current,ce)}}),me=fn.useMemo(()=>({...V,side:K,alignItemWithTriggerActive:L,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:I,scrollDownArrowRef:D}),[V,K,L,B]);return(0,md.jsx)(du,{elementsRef:w.context.listRef,labelsRef:w.context.labelsRef,onMapChange:X,children:(0,md.jsxs)(lv.Provider,{value:me,children:[k&&E&&(0,md.jsx)(jf,{inert:Ja(!R),cutout:W}),U]})})})});var dv,pv=a(()=>{"use strict";dv="--transform-origin"});function rA(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Nm(e){return sc(e.scrollHeight,e.clientHeight)}function iA(e){return Xl.getScale(e)}function gd(e,t,o){return e/o[t]}function Am(e,t){return Vr({x:gd(e.x,"x",t),y:gd(e.y,"y",t),width:gd(e.width,"x",t),height:gd(e.height,"y",t)})}function Zq(e){let{style:t}=e,o={};for(let[n,r]of sA)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of sA){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var mn,Mm,Xq,aA,sA,cA=a(()=>{"use strict";"use client";mn=c(P(),1);Hr();nr();nn();Ge();jt();Ce();Zn();Yw();Wo();_o();fe();pc();iv();Pt();xi();Me();Im();ut();ft();hP();Ql();em();km();rI();ec();pv();Mm=c(S(),1),Xq={...Mn,...To},aA=mn.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=dt(),p=d.useState("multiple"),f=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),g=Em(),{side:h,align:b,alignItemWithTriggerActive:v,isPositioned:m,setControlledAlignItemWithTrigger:x}=Di(),y=gP(!0)!=null,C=ur(),{nonce:w,disableStyleElements:_}=nI(),R=d.useState("id"),k=d.useState("open"),E=d.useState("openMethod"),N=d.useState("mounted"),O=d.useState("popupProps"),M=d.useState("transitionStatus"),W=d.useState("triggerElement"),A=d.useState("positionerElement"),F=d.useState("listElement"),I=mn.useRef(!1),D=mn.useRef(!1),G=mn.useRef({}),B=bo(),L=Y(Q=>{if(!A||!d.context.popupRef.current||!D.current)return;let H=A.style.top==="0px",U=A.style.bottom==="0px";if(I.current||!v||!H&&!U){d.context.handleScrollArrowVisibility(Q);return}let Z=iA(A),X=gd(A.getBoundingClientRect().height,"y",Z),me=ve(A),oe=Ve(A),he=oe.getComputedStyle(A),we=parseFloat(he.marginTop),ce=parseFloat(he.marginBottom),be=rA(oe.getComputedStyle(d.context.popupRef.current)),ee=Math.min(me.documentElement.clientHeight-we-ce,be),ge=Q.scrollTop,ae=Nm(Q),Re=null,Xe=Ie=>{A.style.height=`${Ie}px`},le=H?ae-ge:ge,Ae=Math.min(X+le,ee);if(le<=qo){let Ie=Fs(le,0,ee-X);Ie>0&&Xe(X+Ie),Q.scrollTop=H?ae:0,ee-(X+Ie)<=qo&&(I.current=!0),d.context.handleScrollArrowVisibility(Q);return}if(ee-Ae>qo)Re=H?1/0:0;else if(U&&ge<ae){let Ie=X+le-ee;Re=ge-(le-Ie)}let ne=Math.ceil(Ae);if(ne!==0&&Xe(ne),Re!=null){let Ie=Fs(Re,0,Nm(Q));Math.abs(Q.scrollTop-Ie)>qo&&(Q.scrollTop=Ie)}ne>=ee-qo&&(I.current=!0),d.context.handleScrollArrowVisibility(Q)});mn.useImperativeHandle(d.context.scrollHandlerRef,()=>L,[L]),Eo({open:k,ref:d.context.popupRef,onComplete(){k&&d.context.onOpenChangeComplete(!0)}});let V={open:k,transitionStatus:M,side:h,align:b};j(()=>{!A||!d.context.popupRef.current||Object.keys(G.current).length||(G.current={top:A.style.top||"0",left:A.style.left||"0",right:A.style.right,height:A.style.height,bottom:A.style.bottom,minHeight:A.style.minHeight,maxHeight:A.style.maxHeight,marginTop:A.style.marginTop,marginBottom:A.style.marginBottom})},[d,A]),j(()=>{k||v||(D.current=!1,I.current=!1,uc(A,G.current))},[k,v,A]),j(()=>{let Q=d.context.popupRef.current;if(!k||!W||!A||!Q||v&&!m||d.state.transitionStatus==="ending")return;if(D.current=!0,Q.style.removeProperty(dv),!v){B.request(()=>d.context.handleScrollArrowVisibility(F||Q));return}let H=Zq(Q);try{let U=d.context.selectedItemTextRef.current;U?.isConnected||(U=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let Z=d.context.valueRef.current,X=Ve(A),me=X.getComputedStyle(A),oe=X.getComputedStyle(Q),he=ve(W),we=iA(W),ce=Am(W.getBoundingClientRect(),we),be=Am(A.getBoundingClientRect(),we),ee=ce.height,ge=F||Q,ae=ge.scrollHeight,Re=parseFloat(oe.borderBottomWidth),Xe=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Ae=parseFloat(me.minHeight)||100,ne=rA(oe),Ie=5,it=5,pt=20,z=he.documentElement.clientHeight-Xe-le,J=he.documentElement.clientWidth,Te=z-ce.bottom+ee,re,pe=C==="rtl"?ce.right-be.width:ce.left,Tt=0;if(U&&Z){let At=Am(Z.getBoundingClientRect(),we);re=Am(U.getBoundingClientRect(),we),pe=be.left+(C==="rtl"?At.right-re.right:At.left-re.left);let en=At.top-ce.top+At.height/2;Tt=re.top-be.top+re.height/2-en}let ht=Te+Tt+le+Re,tt=Math.min(z,ht),Ft=z-Xe-le,Vo=ht-tt,mi=J-it;A.style.left=`${Fs(pe,Ie,mi-be.width)}px`,A.style.height=`${tt}px`,A.style.maxHeight="none",A.style.marginTop=`${Xe}px`,A.style.marginBottom=`${le}px`,Q.style.height="100%";let Or=Nm(ge),Ho=Vo>=Or-qo;Ho&&(tt=Math.min(z,be.height)-(Vo-Or));let En=ce.top<pt||ce.bottom>z-pt||Math.ceil(tt)+qo<Math.min(ae,Ae),Qo=(X.visualViewport?.scale??1)!==1&&Qe.engine.webkit;if(En||Qo){uc(A,G.current),x(!1);return}let Tn=Math.max(Ae,tt);if(Ho){let At=Math.max(0,z-ht);A.style.top=be.height>=Ft?"0":`${At}px`,A.style.height=`${tt}px`,ge.scrollTop=Nm(ge)}else A.style.bottom="0",ge.scrollTop=Vo;if(re){let At=be.top,en=be.height,qn=re.top+re.height/2,Yn=Fs(en>0?(qn-At)/en*100:50,0,100);Q.style.setProperty(dv,`50% ${Yn}%`)}(Tn===z||tt>=ne)&&(I.current=!0),d.context.handleScrollArrowVisibility(ge),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{H()}},[d,k,A,W,v,x,B,F,u,C,m]),mn.useEffect(()=>{if(!v||!A||!k)return;let Q=Ve(A);function H(U){d.context.setOpen(!1,ue(te.windowResize,U))}return _e(Q,"resize",H)},[d,v,A,k]);let K={...F?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":f||void 0,id:`${R}-list`},onKeyDown(Q){y&&Za.has(Q.key)&&Q.stopPropagation()},onScroll(Q){F||L(Q.currentTarget)},...v&&{style:F?{height:"100%"}:Pm},className:!F&&v?fd.className:void 0},$=ie("div",t,{ref:[o,d.context.popupRef],state:V,stateAttributesMapping:Xq,props:[O,K,nc(M),l]});return(0,Mm.jsxs)(mn.Fragment,{children:[!_&&fd.getElement(w),(0,Mm.jsx)(Ul,{context:g,modal:!1,disabled:!N,openInteractionType:E,returnFocus:s,restoreFocus:!0,children:$})]})});sA=[["transform","none"],["scale","1"],["translate","0 0"]]});var lA,dA,pA=a(()=>{"use strict";"use client";lA=c(P(),1);_o();pc();Me();iv();Im();dA=lA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:f}=Di(),u=l.useState("hasScrollArrows"),g=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(m){l.context.scrollHandlerRef.current?.(m.currentTarget)},...f&&{style:Pm},className:u&&g!=="touch"?fd.className:void 0},v=l.useStateSetter("listElement");return ie("div",t,{ref:[o,v],props:[b,s]})})});function Dm(){let e=Om.useContext(uv);if(!e)throw new Error(Be(57));return e}var Om,uv,Lm=a(()=>{"use strict";"use client";Vt();Om=c(P(),1),uv=Om.createContext(void 0)});var Fn,uA,fA,mA=a(()=>{"use strict";"use client";Fn=c(P(),1);Ce();_o();qC();Me();Lm();kl();ut();ft();id();rn();uA=c(S(),1),fA=Fn.memo(Fn.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...f}=t,u=Fn.useRef(null),g=GC({guess:!0,label:l,textRef:u}),h=dt(),{props:b,multiple:v,disabled:m,readOnly:x,isItemEqualToValue:y}=h.useState("itemRoot"),C=m||d,w=h.useState("isActive",g.index),_=h.useState("open"),R=h.useState("isSelected",s),k=h.useState("isSelectedByFocus",g.index),E=g.index,N=Fn.useRef(null);j(()=>{let V=h.context.valuesRef.current;return V[E]=s,()=>{delete V[E]}},[E,s,h]),j(()=>{let V=h.state.value,K=h.state.selectedIndex,$=K,Q;v&&Array.isArray(V)?($=z2(E,s,h.context.valuesRef.current,V,y,K),Q=$===E,E===K&&!Q&&(h.context.selectedItemTextRef.current=null)):(Q=V!==void 0&&Wr(s,V,y),Q&&($=E)),h.set("selectedIndex",$),Q&&u.current&&(h.context.selectedItemTextRef.current=u.current)},[E,v,y,h,s]);let O=Fn.useRef("mouse"),M=Fn.useRef(!1),{getButtonProps:W,buttonRef:A}=jo({disabled:C,focusableWhenDisabled:!0,native:p,composite:!0}),F={disabled:C,selected:R,highlighted:w};function I(V){if(m||x)return;let K=h.state.value;if(v){let $=Array.isArray(K)?K:[],Q=R?U2($,s,y):[...$,s];h.context.setValue(Q,ue(te.itemPress,V))}else h.context.setValue(s,ue(te.itemPress,V)),h.context.setOpen(!1,ue(te.itemPress,V))}function D(){h.context.selectionRef.current.dragY=0}let G={role:"option","aria-selected":R,tabIndex:_&&w?0:-1,onKeyDown(V){h.set("activeIndex",E),V.key===" "&&h.context.typingRef.current&&V.preventDefault()},onClick(V){let K=O.current!=="touch",$=V.nativeEvent.pointerType,Q=K&&rr(V.nativeEvent)&&($!==void 0||w),H=K&&!Q&&!M.current;M.current=!1,!(C||H)&&I(V.nativeEvent)},onPointerEnter(V){O.current=V.pointerType},onPointerMove(V){if(V.pointerType==="mouse"&&V.buttons===1){let K=h.context.selectionRef.current;K.dragY+=V.movementY,K.dragY**2>=64&&(K.allowUnselectedMouseUp=!0)}},onPointerDown(V){O.current=V.pointerType,M.current=!0,D()},onMouseUp(){if(D(),C||O.current==="touch"||M.current)return;let V=!h.context.selectionRef.current.allowSelectedMouseUp&&R,K=!h.context.selectionRef.current.allowUnselectedMouseUp&&!R;V||K||(M.current=!0,N.current?.click(),M.current=!1)}},B=ie("div",t,{ref:[A,o,g.ref,N],state:F,props:[b,G,f,W]}),L=Fn.useMemo(()=>({selected:R,index:E,textRef:u,selectedByFocus:k}),[R,E,u,k]);return(0,uA.jsx)(uv.Provider,{value:L,children:B})}))});var gA,hA,bA,xA=a(()=>{"use strict";"use client";gA=c(P(),1);Lm();cP();hA=c(S(),1),bA=gA.forwardRef(function(t,o){let{selected:n}=Dm();return t.keepMounted||n?(0,hA.jsx)(aP,{...t,selected:n,ref:o}):null})});var fc,yA,wA=a(()=>{"use strict";"use client";fc=c(P(),1);_o();Lm();Me();yA=fc.memo(fc.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=Dm(),s=dt(),{render:l,className:d,style:p,...f}=t,u=fc.useCallback(h=>{h&&(n===0&&(s.context.firstItemTextRef.current=h),i&&(s.context.selectedItemTextRef.current=h))},[s,n,i]);return ie("div",t,{ref:[u,o,r],props:f})}))});var vA,_A,SA=a(()=>{"use strict";"use client";vA=c(P(),1);pc();_o();fe();Me();_A=vA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),{side:d,align:p,arrowRef:f,arrowStyles:u,arrowUncentered:g,alignItemWithTriggerActive:h}=Di(),v={open:l.useState("open"),side:d,align:p,uncentered:g},m=ie("div",t,{state:v,ref:[f,o],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:Oa});return h?null:m})});function Jq(e,t,o,n,r,i){if(t){let f=0,u=o+r-qo;for(let b=0;b<e.length;b+=1){let v=e[b];if(v&&v.offsetTop>=u){f=b;break}}let g=Math.max(0,f-1),h=e[g];return g<f&&h?ac(h.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+qo;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>l){s=Math.max(0,f-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?ac(p.offsetTop+p.offsetHeight-n+r,i):i}var RA,Fm,fv=a(()=>{"use strict";"use client";RA=c(P(),1);so();Ce();_o();pc();Ta();xi();Me();Pt();km();Fm=RA.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",f=dt(),{side:u,scrollDownArrowRef:g,scrollUpArrowRef:h}=Di(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",v=f.useState(b),m=f.useState("openMethod"),x=v&&m!=="touch",y=nt(),C=p?h:g,{mounted:w,transitionStatus:_,setMounted:R}=Jn(x);j(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),Eo({open:x,ref:C,onComplete(){x||R(!1)}});let N=ie("div",t,{ref:[o,C],state:{direction:s,visible:x,side:u,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(M){if(M.movementX===0&&M.movementY===0||y.isStarted())return;f.set("activeIndex",null);function W(){let A=f.state.listElement??f.context.popupRef.current;if(!A)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(A);let F=sc(A.scrollHeight,A.clientHeight),I=ac(A.scrollTop,F),D=I===(p?0:F),G=f.context.listRef.current;if(I!==A.scrollTop&&(A.scrollTop=I),D){y.clear();return}if(G.length>0){let B=C.current?.offsetHeight||0;A.scrollTop=Jq(G,p,I,A.clientHeight,B,F)}y.start(40,W)}y.start(40,W)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:To});return w||l?N:null})});var CA,kA,EA,TA=a(()=>{"use strict";"use client";CA=c(P(),1);fv();kA=c(S(),1),EA=CA.forwardRef(function(t,o){return(0,kA.jsx)(Fm,{...t,ref:o,direction:"down"})})});var PA,IA,NA,AA=a(()=>{"use strict";"use client";PA=c(P(),1);fv();IA=c(S(),1),NA=PA.forwardRef(function(t,o){return(0,IA.jsx)(Fm,{...t,ref:o,direction:"up"})})});function MA(){let e=Vm.useContext(mv);if(e===void 0)throw new Error(Be(56));return e}var Vm,mv,gv=a(()=>{"use strict";"use client";Vt();Vm=c(P(),1),mv=Vm.createContext(void 0)});var mc,OA,DA,LA=a(()=>{"use strict";"use client";mc=c(P(),1);gv();Me();OA=c(S(),1),DA=mc.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=mc.useState(),p=mc.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),f=ie("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,OA.jsx)(mv.Provider,{value:p,children:f})})});var FA,VA,HA=a(()=>{"use strict";"use client";FA=c(P(),1);Ce();Po();gv();Me();VA=FA.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=MA(),p=at(s);return j(()=>(d(p),()=>{d(u=>u===p?void 0:u)}),[p,d]),ie("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var BA,jA=a(()=>{"use strict";"use client";ET();BA=kT});var je={};yt(je,{Arrow:()=>_A,Backdrop:()=>Q4,Group:()=>DA,GroupLabel:()=>VA,Icon:()=>G4,Item:()=>fA,ItemIndicator:()=>bA,ItemText:()=>yA,Label:()=>L4,List:()=>dA,Popup:()=>aA,Portal:()=>X4,Positioner:()=>tA,Root:()=>M4,ScrollDownArrow:()=>EA,ScrollUpArrow:()=>NA,Separator:()=>BA,Trigger:()=>B4,Value:()=>U4});var zA=a(()=>{"use strict";O4();F4();j4();W4();q4();Z4();eA();oA();cA();pA();mA();xA();wA();SA();TA();AA();LA();HA();jA()});var UA=a(()=>{"use strict"});var oSe,WA=a(()=>{"use strict";fe();oSe=Ne.popupOpen});var rSe,iSe,sSe,aSe,$A=a(()=>{"use strict";fe();rSe=T.open,iSe=T.closed,sSe=T.startingStyle,aSe=T.endingStyle});var lSe,dSe,pSe,uSe,fSe,GA=a(()=>{"use strict";fe();lSe=T.open,dSe=T.closed,pSe=T.anchorHidden,uSe=T.side,fSe=T.align});var gSe,hSe,bSe,xSe,ySe,wSe,qA=a(()=>{"use strict";fe();gSe=T.open,hSe=T.closed,bSe=T.startingStyle,xSe=T.endingStyle,ySe=T.side,wSe=T.align});var YA=a(()=>{"use strict"});var _Se,SSe,KA=a(()=>{"use strict";Pt();_Se=Pe.startingStyle,SSe=Pe.endingStyle});var CSe,kSe,ESe,TSe,XA=a(()=>{"use strict";fe();CSe=T.open,kSe=T.closed,ESe=T.side,TSe=T.align});var ISe,NSe,ASe,ZA=a(()=>{"use strict";fe();ISe=T.startingStyle,NSe=T.endingStyle,ASe=T.side});var OSe,DSe,LSe,JA=a(()=>{"use strict";fe();OSe=T.startingStyle,DSe=T.endingStyle,LSe=T.side});var fo=a(()=>{"use strict";zA();cv();UA();WA();$A();pv();GA();qA();YA();KA();XA();ZA();JA();Ai()});var QA=a(()=>{"use strict";Ai()});var eM=a(()=>{"use strict"});var tM=a(()=>{"use strict"});var oM=a(()=>{"use strict"});var nM=a(()=>{"use strict"});var rM=a(()=>{"use strict"});var iM=a(()=>{"use strict"});var sM=a(()=>{"use strict"});var aM=a(()=>{"use strict";tM();oM();nM();rM();iM();eM();sM()});function cM(){let e=Hm.useContext(hv);if(e===void 0)throw new Error(Be(63));return e}var Hm,hv,bv=a(()=>{"use strict";"use client";Vt();Hm=c(P(),1),hv=Hm.createContext(void 0)});var lM,dM,xv=a(()=>{"use strict";lM="data-checked",dM="data-unchecked"});var Bm,yv=a(()=>{"use strict";$o();xv();Bm={...Ot,checked(e){return e?{[lM]:""}:{[dM]:""}}}});var Bs,hd,uM,fM=a(()=>{"use strict";"use client";Bs=c(P(),1);cu();fs();Ce();Nu();bt();Me();Po();kl();bv();yv();bx();vo();Kf();sd();$r();dn();GT();ad();ut();ft();Qa();hd=c(S(),1),uM=Bs.forwardRef(function(t,o){let{checked:n,className:r,defaultChecked:i,"aria-labelledby":s,form:l,id:d,inputRef:p,name:f,nativeButton:u=!1,onCheckedChange:g,readOnly:h=!1,required:b=!1,disabled:v=!1,render:m,uncheckedValue:x,value:y,style:C,...w}=t,{clearErrors:_}=po(),{state:R,setTouched:k,setDirty:E,validityData:N,setFilled:O,validationMode:M,disabled:W,name:A,validation:F}=lt(),{labelId:I}=_t(),D=W||v,G=A??f,B=Bs.useRef(null),L=ko(B,p,F.inputRef),V=Bs.useRef(null),K=tc(D,V),$=at(),Q=Ni({id:d}),H=u?void 0:Q,[U,Z]=hs({controlled:n,default:!!i,name:"Switch",state:"checked"});Ii(V,$,U,void 0,!D,f),j(()=>{O(U)},[U,O]),pr(U,()=>{_(G),E(U!==N.initialValue),F.change(U)});let{getButtonProps:X,buttonRef:me}=jo({disabled:D,native:u}),oe=$T(s,I,B,!u,H,w["aria-label"]),he={id:u?Q:$,role:"switch","aria-checked":U,"aria-readonly":h||void 0,"aria-required":b||void 0,"aria-labelledby":oe,onFocus(){K(!0)},onBlur(){let ee=B.current;!ee||D||(k(!0),K(!1),M==="onBlur"&&F.commit(ee.checked))},onClick(ee){if(h||D)return;ee.preventDefault();let ge=B.current;ge&&Ia(ge,ee)}},we={...F.getValidationProps(D),checked:U,disabled:D,form:l,id:H,name:G,required:b,style:G?Iu:Da,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:L,onChange(ee){if(ee.nativeEvent.defaultPrevented)return;if(h){ee.preventDefault();return}let ge=ee.currentTarget.checked,ae=ue(te.none,ee.nativeEvent);g?.(ge,ae),!ae.isCanceled&&Z(ge)},onClick(ee){ee.stopPropagation()},onFocus(){V.current?.focus()},...y!==void 0?{value:y}:Fe},ce=Bs.useMemo(()=>({...R,checked:U,disabled:D,readOnly:h,required:b}),[R,U,D,h,b]),be=ie("span",t,{state:ce,ref:[o,V,me],props:[he,w,X,ee=>F.getValidationProps(D,ee)],stateAttributesMapping:Bm});return(0,hd.jsxs)(hv.Provider,{value:ce,children:[be,!U&&G&&x!==void 0&&(0,hd.jsx)("input",{type:"hidden",form:l,name:G,value:x,disabled:D}),(0,hd.jsx)("input",{...we,suppressHydrationWarning:!0})]})})});var mM,gM,hM=a(()=>{"use strict";"use client";mM=c(P(),1);bv();Me();yv();gM=mM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=cM();return ie("span",t,{state:l,ref:o,stateAttributesMapping:Bm,props:s})})});var bd={};yt(bd,{Root:()=>uM,Thumb:()=>gM});var bM=a(()=>{"use strict";fM();hM()});var xM=a(()=>{"use strict"});var wv=a(()=>{"use strict";bM();xv();xM()});var yM=a(()=>{"use strict"});var wM=a(()=>{"use strict"});var wRe,vRe,vM=a(()=>{"use strict";Pt();wRe=Pe.startingStyle,vRe=Pe.endingStyle});var _M=a(()=>{"use strict"});var SM=a(()=>{"use strict"});var RM=a(()=>{"use strict"});var CM=a(()=>{"use strict"});var kM=a(()=>{"use strict";_M();yM();SM();wM();RM();vM();CM()});var EM=a(()=>{"use strict"});var TM=a(()=>{"use strict"});var RRe,CRe,PM=a(()=>{"use strict";Pt();RRe=Pe.startingStyle,CRe=Pe.endingStyle});var IM=a(()=>{"use strict"});var NM=a(()=>{"use strict"});var AM=a(()=>{"use strict"});var MM=a(()=>{"use strict"});var OM=a(()=>{"use strict"});var DM=a(()=>{"use strict"});var LM=a(()=>{"use strict"});var FM=a(()=>{"use strict"});var ERe,TRe,PRe,VM=a(()=>{"use strict";fe();ERe=T.anchorHidden,TRe=T.side,PRe=T.align});var NRe,ARe,HM=a(()=>{"use strict";fe();NRe=T.side,ARe=T.align});var BM=a(()=>{"use strict";IM();EM();NM();TM();PM();AM();MM();OM();DM();LM();FM();VM();HM()});var jM=a(()=>{"use strict"});var zM=a(()=>{"use strict";jM()});var UM=a(()=>{"use strict"});var WM=a(()=>{"use strict";UM()});var $M=a(()=>{"use strict"});var GM=a(()=>{"use strict"});var qM=a(()=>{"use strict"});var YM=a(()=>{"use strict"});var KM=a(()=>{"use strict"});var XM=a(()=>{"use strict"});var ZM=a(()=>{"use strict"});var JM=a(()=>{"use strict";$M();GM();qM();YM();KM();XM();ZM()});function gn(e){let t=jm.useContext(vv);if(t===void 0&&!e)throw new Error(Be(72));return t}var jm,vv,Li=a(()=>{"use strict";"use client";Vt();jm=c(P(),1),vv=jm.createContext(void 0)});function t6(){let e=new cr,t=new Xa(Object.freeze(o6(void 0,e)),Object.freeze(n6(e)),e6);return Object.assign(t,{setOpen:Le,cancelPendingOpen:Le})}function o6(e,t,o,n=!1){return{...lf(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function n6(e){return{popupRef:QM.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var QM,e6,zm,_v=a(()=>{"use strict";QM=c(P(),1);$a();bt();ut();ft();Hy();ln();e6={...df,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},zm=class extends cn{constructor(t,o,n){let r=new cr;super(o6(t,r,o,n),n6(r),e6)}setOpen=(t,o)=>{kE(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ue(te.triggerPress,t))}}});function GY({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=Is(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=Qx(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=gc.useMemo(()=>ot(i.reference,r.reference),[i.reference,r.reference]);return Qu(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Fe}),null}var gc,xd,r6,i6=a(()=>{"use strict";"use client";gc=c(P(),1);Wa();bt();Ce();Li();Wo();ut();ln();hi();_v();ft();xd=c(S(),1),r6=Yl(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:f,triggerId:u,defaultTriggerId:g=null,children:h}=t,b=Yu((M,W)=>new zm({open:n,openProp:r,activeTriggerId:g,triggerIdProp:u},M,W));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",u),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let v=b.useState("open"),m=!o&&v,x=b.useState("activeTriggerId"),y=b.useState("mounted"),C=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),Zu(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:_}=Ju(m,b),R=b.useState("isInstantPhase"),k=b.useState("instantType"),E=b.useState("lastOpenChangeReason"),N=gc.useRef(null);j(()=>{v&&o&&b.setOpen(!1,ue(te.disabled))},[v,o,b]),j(()=>{_==="ending"&&E===te.none||_!=="ending"&&R?(k!=="delay"&&(N.current=k),b.set("instantType","delay")):N.current!==null&&(b.set("instantType",N.current),N.current=null)},[_,R,E,k,b]),j(()=>{m&&x==null&&b.set("payload",void 0)},[b,x,m]),gc.useImperativeHandle(l,()=>({unmount:w,close:()=>b.setOpen(!1,ue(te.imperativeAction))}),[w,b]);let O=m||y||!o&&s!=="none";return(0,xd.jsxs)(vv.Provider,{value:b,children:[f&&(0,xd.jsx)(Ku,{handle:f,store:b}),O&&(0,xd.jsx)(GY,{store:b,disabled:o,trackCursorAxis:s}),typeof h=="function"?h({payload:C}):h]})})});function s6(){return Um.useContext(Sv)}var Um,Sv,Rv=a(()=>{"use strict";"use client";Um=c(P(),1),Sv=Um.createContext(void 0)});function c6(e){let t=Ye(e);return Ee(t)?t:null}var Wm,a6,l6,d6=a(()=>{"use strict";"use client";Vt();Wm=c(P(),1);ct();Wa();so();vi();Li();fe();Me();ln();Po();Rv();Wo();yo();rn();ut();ft();mf();Al();Eu();a6="data-base-ui-tooltip-trigger";l6=of(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:f=!0,closeDelay:u,id:g,...h}=t,b=gn(!0),m=pf(s)??b;if(!m)throw new Error(Be(82));let x=at(g),y=m.useState("isTriggerActive",x),C=m.useState("isOpenedByTrigger",x),w=m.useState("floatingRootContext"),_=Wm.useRef(null),R=u??0,{registerTrigger:k,isMountedByThisTrigger:E}=Xu(x,_,m,{payload:l,closeOnClick:f,closeDelay:R}),N=s6(),{activeIdRef:O,delayRef:M,isInstantPhase:W,hasProvider:A}=Bx(w,{open:C}),F=Ya(w);m.useSyncedValue("isInstantPhase",W);let I=m.useState("disabled"),D=d??I,G=Je(D),B=m.useState("trackCursorAxis"),L=m.useState("disableHoverablePopup"),V=Wm.useRef(!1),K=nt(),$=Wm.useRef(void 0);function Q(){return A&&O.current!=null?0:p??N??600}function H(ce){let be=_.current;if(!be||!ce)return!1;let ee=An(ce,`[${a6}]`);return ee!==null&&ee!==be&&de(be,ee)}function U(ce){let be=H(ce);return V.current=be,be&&(F.openChangeTimeout.clear(),F.restTimeout.clear(),F.restTimeoutPending=!1,K.clear()),be}let Z=_y(w,{enabled:!D,mouseOnly:!0,move:!1,handleClose:!L&&B!=="both"?ky():null,restMs:Q,delay(){return u==null&&A?{close:On(M.current,"close")}:{close:R}},triggerElementRef:_,isActiveTrigger:y,isClosing:()=>m.select("transitionStatus")==="ending",shouldOpen(){return!V.current}}),X=xy(w,{enabled:!D}).reference,me=ce=>{let be=V.current,ee=c6(ce),ge=U(ee),ae=_.current,Re=ae&&ee&&de(ae,ee);if(ge&&m.select("open")&&m.select("lastOpenChangeReason")===te.triggerHover){m.setOpen(!1,ue(te.triggerHover,ce));return}if(be&&!ge&&Re&&!G.current&&!m.select("open")&&ae&&zo($.current)){let Xe=()=>{!V.current&&!G.current&&!m.select("open")&&m.setOpen(!0,ue(te.triggerHover,ce,ae))},le=Q();le===0?(K.clear(),Xe()):K.start(le,Xe)}},oe=m.useState("appliedTriggerProps",E||B!=="none");return ie("button",t,{state:{open:C},ref:[o,k,_],props:[Z,X,oe,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){H(c6(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){V.current=!1,K.clear(),$.current=void 0},onPointerEnter(ce){$.current=ce.pointerType},onPointerDown(ce){$.current=ce.pointerType,m.set("closeOnClick",f),f&&!m.select("open")&&m.cancelPendingOpen(ce.nativeEvent)},onClick(ce){f&&!m.select("open")&&m.cancelPendingOpen(ce.nativeEvent)},id:x,[Il]:D?"":void 0,[a6]:D?void 0:""},h],stateAttributesMapping:Ma})})});function p6(){let e=$m.useContext(Cv);if(e===void 0)throw new Error(Be(70));return e}var $m,Cv,kv=a(()=>{"use strict";"use client";Vt();$m=c(P(),1),Cv=$m.createContext(void 0)});var u6,Ev,f6,m6=a(()=>{"use strict";"use client";u6=c(P(),1);Li();kv();YN();Ev=c(S(),1),f6=u6.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return gn().useState("mounted")||n?(0,Ev.jsx)(Cv.Provider,{value:n,children:(0,Ev.jsx)(qN,{ref:o,...r})}):null})});function hc(){let e=Gm.useContext(Tv);if(e===void 0)throw new Error(Be(71));return e}var Gm,Tv,yd=a(()=>{"use strict";"use client";Vt();Gm=c(P(),1),Tv=Gm.createContext(void 0)});var qm,g6,h6,b6=a(()=>{"use strict";"use client";qm=c(P(),1);Li();yd();mw();kv();Es();gw();g6=c(S(),1),h6=qm.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:g=5,arrowPadding:h=5,sticky:b=!1,disableAnchorTracking:v=!1,collisionAvoidance:m=sE,style:x,...y}=t,C=gn(),w=p6(),_=C.useState("open"),R=C.useState("mounted"),k=C.useState("trackCursorAxis"),E=C.useState("disableHoverablePopup"),N=C.useState("floatingRootContext"),O=C.useState("instantType"),M=C.useState("transitionStatus"),W=C.useState("adaptiveOrigin"),A=Qf({anchor:i,positionMethod:s,floatingRootContext:N,mounted:R,side:l,sideOffset:p,align:d,alignOffset:f,collisionBoundary:u,collisionPadding:g,sticky:b,arrowPadding:h,disableAnchorTracking:v,keepMounted:w,collisionAvoidance:m,adaptiveOrigin:W}),F=qm.useMemo(()=>({open:_,side:A.side,align:A.align,anchorHidden:A.anchorHidden,instant:k!=="none"?"tracking-cursor":O}),[_,A.side,A.align,A.anchorHidden,k,O]),I=tm(t,F,{styles:A.positionerStyles,transitionStatus:M,props:y,refs:[o,C.useStateSetter("positionerElement")],hidden:!R,inert:!_||k==="both"||E});return(0,g6.jsx)(Tv.Provider,{value:A,children:I})})});var x6,y6,w6=a(()=>{"use strict";"use client";x6=c(P(),1);Li();yd();fe();xi();Me();em();Wo();ln();y6=x6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=gn(),{side:d,align:p}=hc(),f=l.useState("open"),u=l.useState("instantType"),g=l.useState("transitionStatus"),h=l.useState("popupProps"),b=l.useState("floatingRootContext"),v=l.useState("disabled"),m=l.useState("closeDelay");Eo({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}}),vy(b,{enabled:!v,closeDelay:m});let x=l.useStateSetter("popupElement");return ie("div",t,{state:{open:f,side:d,align:p,instant:u,transitionStatus:g},ref:[o,l.context.popupRef,x],props:[za,h,nc(g),s],stateAttributesMapping:Oa})})});var v6,_6,S6=a(()=>{"use strict";"use client";v6=c(P(),1);yd();fe();Me();Li();_6=v6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=gn(),{arrowRef:d,side:p,align:f,arrowUncentered:u,arrowStyles:g}=hc(),h=l.useState("open"),b=l.useState("instantType");return ie("div",t,{state:{open:h,side:p,align:f,uncentered:u,instant:b},ref:[o,d],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:Mn})})});var R6,Pv,C6,k6=a(()=>{"use strict";"use client";R6=c(P(),1);Wo();Rv();Pv=c(S(),1),C6=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=R6.useMemo(()=>({open:o,close:n}),[o,n]);return(0,Pv.jsx)(Sv.Provider,{value:o,children:(0,Pv.jsx)(Hx,{delay:i,timeoutMs:r,children:t.children})})}});var E6,T6,P6=a(()=>{"use strict";"use client";E6=c(P(),1);Li();yd();Me();DP();T6=E6.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=gn(),p=hc(),f=d.useState("instantType"),{children:u,state:g}=OP({store:d,side:p.side,children:s}),h={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:f};return ie("div",t,{state:h,ref:o,props:[l,{children:u}],stateAttributesMapping:MP})})});function I6(){return new wd}var wd,N6=a(()=>{"use strict";_v();Gu();wd=class extends ja{constructor(){super(t6(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Rt={};yt(Rt,{Arrow:()=>_6,Handle:()=>wd,Popup:()=>y6,Portal:()=>f6,Positioner:()=>h6,Provider:()=>C6,Root:()=>r6,Trigger:()=>l6,Viewport:()=>T6,createHandle:()=>I6});var A6=a(()=>{"use strict";i6();d6();m6();b6();w6();S6();k6();P6();N6()});var M6=a(()=>{"use strict"});var wke,vke,_ke,Ske,Rke,O6=a(()=>{"use strict";fe();wke=T.open,vke=T.closed,_ke=T.anchorHidden,Ske=T.side,Rke=T.align});var kke,Eke,Tke,Pke,Ike,Nke,D6=a(()=>{"use strict";fe();kke=T.open,Eke=T.closed,Tke=T.startingStyle,Pke=T.endingStyle,Ike=T.side,Nke=T.align});var Mke,Oke,Dke,Lke,L6=a(()=>{"use strict";fe();Mke=T.open,Oke=T.closed,Dke=T.side,Lke=T.align});var F6=a(()=>{"use strict"});var V6=a(()=>{"use strict"});var Vn=a(()=>{"use strict";A6();Eu();M6();O6();D6();L6();F6();V6()});function mo(e){return ie(e.defaultTagName??"div",e,e)}var H6=a(()=>{"use strict";Me()});var B6=a(()=>{"use strict";H6()});var fr=a(()=>{"use strict";dk();D2();HT();LC();Sw();KT();eP();rP();fP();oI();iI();Mi();fm();xI();un();qI();YI();Sm();QP();sN();hi();cN();wN();PN();MN();WN();r4();p4();b4();rv();I4();fo();QA();aM();wv();kM();BM();zM();WM();JM();Vn();B6();});var qr=Ze((NEe,j6)=>{"use strict";j6.exports=window.wp.compose});function Nv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eK(document)),e.__wpStyleRuntime}function QY(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Iv}]`))if(o.getAttribute(Iv)===t)return!0;return!1}function z6(e,t,o){if(!e.head)return;let n=Nv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(QY(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Iv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function eK(e){let t=Nv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)z6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function tK(e,t){let o=Nv();o.styles.set(e,t);for(let n of o.documents.keys())z6(n,e,t)}var Iv,Av,U6=a(()=>{"use strict";Iv="data-wp-hash";typeof process>"u",tK("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");Av={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var W6,Mv,Ov,$6=a(()=>{"use strict";ye();W6=c(xe(),1);U6();Mv=c(S(),1),Ov=(0,W6.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,Mv.jsx)("svg",{className:q(Av.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,Mv.jsx)("path",{className:Av.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var Dv=a(()=>{"use strict";$6()});function Fv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nK(document)),e.__wpStyleRuntime}function oK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Lv}]`))if(o.getAttribute(Lv)===t)return!0;return!1}function G6(e,t,o){if(!e.head)return;let n=Fv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(oK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Lv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function nK(e){let t=Fv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)G6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function rK(e,t){let o=Fv();o.styles.set(e,t);for(let n of o.documents.keys())G6(n,e,t)}var Lv,Mo,Ym=a(()=>{"use strict";Lv="data-wp-hash";typeof process>"u",rK("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Mo={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function Hv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&sK(document)),e.__wpStyleRuntime}function iK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Vv}]`))if(o.getAttribute(Vv)===t)return!0;return!1}function q6(e,t,o){if(!e.head)return;let n=Hv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(iK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Vv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function sK(e){let t=Hv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)q6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function aK(e,t){let o=Hv();o.styles.set(e,t);for(let n of o.documents.keys())q6(n,e,t)}var Vv,Fi,vd=a(()=>{"use strict";Vv="data-wp-hash";typeof process>"u",aK("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");Fi={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as cK}from"@wordpress/a11y";var Km,Y6,Xm,K6,X6=a(()=>{"use strict";Sw();ye();Km=c(xe(),1),Y6=c($e(),1);Dv();Ym();Dr();vd();Qn();Xm=c(S(),1),K6=(0,Km.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,Y6.__)("Loading"),children:p,...f},u){let g=q(Ht.button,ao["box-sizing"],Fi["outset-ring--focus-except-active"],o!=="unstyled"&&Mo.button,Mo[`is-${t}`],Mo[`is-${o}`],Mo[`is-${n}`],l&&Mo["is-loading"],r);return(0,Km.useEffect)(()=>{l&&d&&cK(d)},[l,d]),(0,Xm.jsxs)(_w,{ref:u,className:g,focusableWhenDisabled:i,disabled:s??l,...f,children:[p,l&&o!=="unstyled"&&(0,Xm.jsx)(Ov,{className:Mo.spinner})]})})});var se=Ze((KEe,Z6)=>{"use strict";Z6.exports=window.wp.primitives});var J6,Q6,e9,Ke,t9=a(()=>{"use strict";J6=c(xe(),1),Q6=c(se(),1),e9=c(S(),1),Ke=(0,J6.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,e9.jsx)(Q6.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var Vi=a(()=>{"use strict";t9()});var o9,n9,_d,Bv=a(()=>{"use strict";ye();o9=c(xe(),1);Vi();Ym();n9=c(S(),1),_d=(0,o9.forwardRef)(function({className:t,icon:o,...n},r){return(0,n9.jsx)(Ke,{ref:r,icon:o,className:q(Mo.icon,t),size:24,...n})})});var go,jv=a(()=>{"use strict";X6();Bv();_d.displayName="Button.Icon";go=Object.assign(K6,{Icon:_d})});var Zm,zv,Sd,r9=a(()=>{"use strict";Zm=c(se(),1),zv=c(S(),1),Sd=(0,zv.jsx)(Zm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zv.jsx)(Zm.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var Jm,Uv,bc,i9=a(()=>{"use strict";Jm=c(se(),1),Uv=c(S(),1),bc=(0,Uv.jsx)(Jm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Uv.jsx)(Jm.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var Qm,Wv,Rd,s9=a(()=>{"use strict";Qm=c(se(),1),Wv=c(S(),1),Rd=(0,Wv.jsx)(Qm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Wv.jsx)(Qm.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var eg,$v,Gv,a9=a(()=>{"use strict";eg=c(se(),1),$v=c(S(),1),Gv=(0,$v.jsx)(eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$v.jsx)(eg.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var tg,qv,xc,c9=a(()=>{"use strict";tg=c(se(),1),qv=c(S(),1),xc=(0,qv.jsx)(tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qv.jsx)(tg.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Cd,kd,Ed,l9=a(()=>{"use strict";Cd=c(se(),1),kd=c(S(),1),Ed=(0,kd.jsxs)(Cd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,kd.jsx)(Cd.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,kd.jsx)(Cd.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var og,Yv,Kv,d9=a(()=>{"use strict";og=c(se(),1),Yv=c(S(),1),Kv=(0,Yv.jsx)(og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Yv.jsx)(og.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var ng,Xv,Hi,p9=a(()=>{"use strict";ng=c(se(),1),Xv=c(S(),1),Hi=(0,Xv.jsx)(ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Xv.jsx)(ng.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Td,Pd,Zv,u9=a(()=>{"use strict";Td=c(se(),1),Pd=c(S(),1),Zv=(0,Pd.jsxs)(Td.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Pd.jsx)(Td.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Pd.jsx)(Td.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var js,zs,rg,f9=a(()=>{"use strict";js=c(se(),1),zs=c(S(),1),rg=(0,zs.jsxs)(js.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zs.jsx)(js.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,zs.jsx)(js.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,zs.jsx)(js.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,zs.jsx)(js.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var ig,Jv,Qv,m9=a(()=>{"use strict";ig=c(se(),1),Jv=c(S(),1),Qv=(0,Jv.jsx)(ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Jv.jsx)(ig.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var sg,e0,Bi,g9=a(()=>{"use strict";sg=c(se(),1),e0=c(S(),1),Bi=(0,e0.jsx)(sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e0.jsx)(sg.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var ag,t0,Id,h9=a(()=>{"use strict";ag=c(se(),1),t0=c(S(),1),Id=(0,t0.jsx)(ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t0.jsx)(ag.Path,{d:"M7 12L10 15L17 8"})})});var cg,o0,n0,b9=a(()=>{"use strict";cg=c(se(),1),o0=c(S(),1),n0=(0,o0.jsx)(cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o0.jsx)(cg.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var lg,r0,Us,x9=a(()=>{"use strict";lg=c(se(),1),r0=c(S(),1),Us=(0,r0.jsx)(lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r0.jsx)(lg.Path,{d:"M7 11L12 15L17 11"})})});var dg,i0,s0,y9=a(()=>{"use strict";dg=c(se(),1),i0=c(S(),1),s0=(0,i0.jsx)(dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i0.jsx)(dg.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var pg,a0,Ws,w9=a(()=>{"use strict";pg=c(se(),1),a0=c(S(),1),Ws=(0,a0.jsx)(pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a0.jsx)(pg.Path,{d:"M14 6.5L9 12L14 17.5"})})});var ug,c0,l0,v9=a(()=>{"use strict";ug=c(se(),1),c0=c(S(),1),l0=(0,c0.jsx)(ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c0.jsx)(ug.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var fg,d0,Nd,_9=a(()=>{"use strict";fg=c(se(),1),d0=c(S(),1),Nd=(0,d0.jsx)(fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d0.jsx)(fg.Path,{d:"M10 6.5L15 12L10 17.5"})})});var mg,p0,u0,S9=a(()=>{"use strict";mg=c(se(),1),p0=c(S(),1),u0=(0,p0.jsx)(mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p0.jsx)(mg.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var gg,f0,m0,R9=a(()=>{"use strict";gg=c(se(),1),f0=c(S(),1),m0=(0,f0.jsx)(gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f0.jsx)(gg.Path,{d:"M5 19L19 5M19 19L5 5"})})});var hg,g0,h0,C9=a(()=>{"use strict";hg=c(se(),1),g0=c(S(),1),h0=(0,g0.jsx)(hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g0.jsx)(hg.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var bg,b0,xg,k9=a(()=>{"use strict";bg=c(se(),1),b0=c(S(),1),xg=(0,b0.jsx)(bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b0.jsx)(bg.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var yc,wc,x0,E9=a(()=>{"use strict";yc=c(se(),1),wc=c(S(),1),x0=(0,wc.jsxs)(yc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,wc.jsx)(yc.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,wc.jsx)(yc.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,wc.jsx)(yc.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var yg,y0,Yr,T9=a(()=>{"use strict";yg=c(se(),1),y0=c(S(),1),Yr=(0,y0.jsx)(yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y0.jsx)(yg.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Ad,Md,Od,P9=a(()=>{"use strict";Ad=c(se(),1),Md=c(S(),1),Od=(0,Md.jsxs)(Ad.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Md.jsx)(Ad.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Md.jsx)(Ad.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var wg,w0,vg,I9=a(()=>{"use strict";wg=c(se(),1),w0=c(S(),1),vg=(0,w0.jsx)(wg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w0.jsx)(wg.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var _g,v0,_0,N9=a(()=>{"use strict";_g=c(se(),1),v0=c(S(),1),_0=(0,v0.jsx)(_g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v0.jsx)(_g.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Sg,S0,R0,A9=a(()=>{"use strict";Sg=c(se(),1),S0=c(S(),1),R0=(0,S0.jsx)(Sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S0.jsx)(Sg.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Dd,Ld,Rg,M9=a(()=>{"use strict";Dd=c(se(),1),Ld=c(S(),1),Rg=(0,Ld.jsxs)(Dd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ld.jsx)(Dd.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Ld.jsx)(Dd.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Cg,C0,k0,O9=a(()=>{"use strict";Cg=c(se(),1),C0=c(S(),1),k0=(0,C0.jsx)(Cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C0.jsx)(Cg.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var kg,E0,Kr,D9=a(()=>{"use strict";kg=c(se(),1),E0=c(S(),1),Kr=(0,E0.jsx)(kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E0.jsx)(kg.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Eg,T0,vc,L9=a(()=>{"use strict";Eg=c(se(),1),T0=c(S(),1),vc=(0,T0.jsx)(Eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T0.jsx)(Eg.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Fd,Vd,P0,F9=a(()=>{"use strict";Fd=c(se(),1),Vd=c(S(),1),P0=(0,Vd.jsxs)(Fd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Vd.jsx)(Fd.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Vd.jsx)(Fd.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Hd,Bd,jd,V9=a(()=>{"use strict";Hd=c(se(),1),Bd=c(S(),1),jd=(0,Bd.jsxs)(Hd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Bd.jsx)(Hd.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Bd.jsx)(Hd.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Tg,I0,_c,H9=a(()=>{"use strict";Tg=c(se(),1),I0=c(S(),1),_c=(0,I0.jsx)(Tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,I0.jsx)(Tg.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Pg,N0,$s,B9=a(()=>{"use strict";Pg=c(se(),1),N0=c(S(),1),$s=(0,N0.jsx)(Pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,N0.jsx)(Pg.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Ig,A0,M0,j9=a(()=>{"use strict";Ig=c(se(),1),A0=c(S(),1),M0=(0,A0.jsx)(Ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,A0.jsx)(Ig.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Ng,O0,D0,z9=a(()=>{"use strict";Ng=c(se(),1),O0=c(S(),1),D0=(0,O0.jsx)(Ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,O0.jsx)(Ng.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Ag,L0,F0,U9=a(()=>{"use strict";Ag=c(se(),1),L0=c(S(),1),F0=(0,L0.jsx)(Ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,L0.jsx)(Ag.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Mg,V0,Og,W9=a(()=>{"use strict";Mg=c(se(),1),V0=c(S(),1),Og=(0,V0.jsx)(Mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,V0.jsx)(Mg.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Dg,H0,B0,$9=a(()=>{"use strict";Dg=c(se(),1),H0=c(S(),1),B0=(0,H0.jsx)(Dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,H0.jsx)(Dg.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var zd,Ud,Lg,G9=a(()=>{"use strict";zd=c(se(),1),Ud=c(S(),1),Lg=(0,Ud.jsxs)(zd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ud.jsx)(zd.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Ud.jsx)(zd.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Fg,j0,z0,q9=a(()=>{"use strict";Fg=c(se(),1),j0=c(S(),1),z0=(0,j0.jsx)(Fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,j0.jsx)(Fg.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Vg,U0,Hg,Y9=a(()=>{"use strict";Vg=c(se(),1),U0=c(S(),1),Hg=(0,U0.jsx)(Vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,U0.jsx)(Vg.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Wd,$d,Bg,K9=a(()=>{"use strict";Wd=c(se(),1),$d=c(S(),1),Bg=(0,$d.jsxs)(Wd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,$d.jsx)(Wd.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,$d.jsx)(Wd.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var jg,W0,Sc,X9=a(()=>{"use strict";jg=c(se(),1),W0=c(S(),1),Sc=(0,W0.jsx)(jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,W0.jsx)(jg.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Gd,qd,zg,Z9=a(()=>{"use strict";Gd=c(se(),1),qd=c(S(),1),zg=(0,qd.jsxs)(Gd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qd.jsx)(Gd.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,qd.jsx)(Gd.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var Yd,Kd,Rc,J9=a(()=>{"use strict";Yd=c(se(),1),Kd=c(S(),1),Rc=(0,Kd.jsxs)(Yd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kd.jsx)(Yd.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,Kd.jsx)(Yd.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Ug,$0,ji,Q9=a(()=>{"use strict";Ug=c(se(),1),$0=c(S(),1),ji=(0,$0.jsx)(Ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$0.jsx)(Ug.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Wg,G0,q0,eO=a(()=>{"use strict";Wg=c(se(),1),G0=c(S(),1),q0=(0,G0.jsx)(Wg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,G0.jsx)(Wg.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var $g,Y0,K0,tO=a(()=>{"use strict";$g=c(se(),1),Y0=c(S(),1),K0=(0,Y0.jsx)($g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Y0.jsx)($g.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Gg,X0,Cc,oO=a(()=>{"use strict";Gg=c(se(),1),X0=c(S(),1),Cc=(0,X0.jsx)(Gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,X0.jsx)(Gg.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var Xd,Zd,Z0,nO=a(()=>{"use strict";Xd=c(se(),1),Zd=c(S(),1),Z0=(0,Zd.jsxs)(Xd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zd.jsx)(Xd.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,Zd.jsx)(Xd.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var qg,J0,Q0,rO=a(()=>{"use strict";qg=c(se(),1),J0=c(S(),1),Q0=(0,J0.jsx)(qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,J0.jsx)(qg.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Yg,e1,Kg,iO=a(()=>{"use strict";Yg=c(se(),1),e1=c(S(),1),Kg=(0,e1.jsx)(Yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e1.jsx)(Yg.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var Xg,t1,kc,sO=a(()=>{"use strict";Xg=c(se(),1),t1=c(S(),1),kc=(0,t1.jsx)(Xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t1.jsx)(Xg.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var Zg,o1,Jg,aO=a(()=>{"use strict";Zg=c(se(),1),o1=c(S(),1),Jg=(0,o1.jsx)(Zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o1.jsx)(Zg.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var Qg,n1,Gs,cO=a(()=>{"use strict";Qg=c(se(),1),n1=c(S(),1),Gs=(0,n1.jsx)(Qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n1.jsx)(Qg.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var eh,r1,Xr,lO=a(()=>{"use strict";eh=c(se(),1),r1=c(S(),1),Xr=(0,r1.jsx)(eh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r1.jsx)(eh.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var th,i1,Ec,dO=a(()=>{"use strict";th=c(se(),1),i1=c(S(),1),Ec=(0,i1.jsx)(th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i1.jsx)(th.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var oh,s1,nh,pO=a(()=>{"use strict";oh=c(se(),1),s1=c(S(),1),nh=(0,s1.jsx)(oh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s1.jsx)(oh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var rh,a1,c1,uO=a(()=>{"use strict";rh=c(se(),1),a1=c(S(),1),c1=(0,a1.jsx)(rh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a1.jsx)(rh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var ih,l1,qs,fO=a(()=>{"use strict";ih=c(se(),1),l1=c(S(),1),qs=(0,l1.jsx)(ih.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l1.jsx)(ih.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var Jd,Qd,Tc,mO=a(()=>{"use strict";Jd=c(se(),1),Qd=c(S(),1),Tc=(0,Qd.jsxs)(Jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qd.jsx)(Jd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,Qd.jsx)(Jd.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var sh,d1,ep,gO=a(()=>{"use strict";sh=c(se(),1),d1=c(S(),1),ep=(0,d1.jsx)(sh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d1.jsx)(sh.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var tp,op,p1,hO=a(()=>{"use strict";tp=c(se(),1),op=c(S(),1),p1=(0,op.jsxs)(tp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,op.jsx)(tp.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,op.jsx)(tp.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var np,rp,ah,bO=a(()=>{"use strict";np=c(se(),1),rp=c(S(),1),ah=(0,rp.jsxs)(np.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rp.jsx)(np.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,rp.jsx)(np.Path,{d:"M15 15L11.75 12.25V8"})]})});var ch,u1,zi,xO=a(()=>{"use strict";ch=c(se(),1),u1=c(S(),1),zi=(0,u1.jsx)(ch.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u1.jsx)(ch.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var lh,f1,m1,yO=a(()=>{"use strict";lh=c(se(),1),f1=c(S(),1),m1=(0,f1.jsx)(lh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f1.jsx)(lh.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var ip,sp,g1,wO=a(()=>{"use strict";ip=c(se(),1),sp=c(S(),1),g1=(0,sp.jsxs)(ip.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sp.jsx)(ip.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,sp.jsx)(ip.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var dh,h1,b1,vO=a(()=>{"use strict";dh=c(se(),1),h1=c(S(),1),b1=(0,h1.jsx)(dh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h1.jsx)(dh.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Pc,Ic,Nc,_O=a(()=>{"use strict";Pc=c(se(),1),Ic=c(S(),1),Nc=(0,Ic.jsxs)(Pc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ic.jsx)(Pc.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Ic.jsx)(Pc.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Ic.jsx)(Pc.Path,{d:"M5 19.25H12"})]})});var ph,x1,ap,SO=a(()=>{"use strict";ph=c(se(),1),x1=c(S(),1),ap=(0,x1.jsx)(ph.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,x1.jsx)(ph.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var RO=a(()=>{"use strict";r9();i9();s9();a9();c9();l9();d9();p9();u9();f9();m9();g9();h9();b9();x9();y9();w9();v9();_9();S9();R9();C9();k9();E9();T9();P9();I9();N9();A9();M9();O9();D9();L9();F9();V9();H9();B9();j9();z9();U9();W9();$9();G9();q9();Y9();K9();X9();Z9();J9();Q9();eO();tO();oO();nO();rO();iO();sO();aO();cO();lO();dO();pO();uO();fO();mO();gO();hO();bO();xO();yO();wO();vO();_O();SO()});var et=a(()=>{"use strict";RO()});function w1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dK(document)),e.__wpStyleRuntime}function lK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${y1}]`))if(o.getAttribute(y1)===t)return!0;return!1}function CO(e,t,o){if(!e.head)return;let n=w1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(lK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(y1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function dK(e){let t=w1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)CO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function pK(e,t){let o=w1();o.styles.set(e,t);for(let n of o.documents.keys())CO(n,e,t)}var y1,kO,EO=a(()=>{"use strict";y1="data-wp-hash";typeof process>"u",pK("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");kO={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var TO,Ys,PO=a(()=>{"use strict";fr();TO=c(xe(),1);EO();Ys=(0,TO.forwardRef)(function({render:t,...o},n){return mo({render:t,ref:n,props:ot({className:kO["visually-hidden"]},o,{"data-visually-hidden":""})})})});var cp=a(()=>{"use strict";PO()});function IO({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,lp.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var lp,fh,uh,NO,AO,MO=a(()=>{"use strict";lp=c(xe(),1),fh=c($e(),1);cp();uh=c(S(),1);NO=(0,lp.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,uh.jsx)(Ys,{id:t,"aria-hidden":"true",render:(0,uh.jsx)("span",{ref:n}),children:(0,fh.sprintf)((0,fh.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),AO=(0,lp.forwardRef)(function({className:t,shortcut:o},n){return(0,uh.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function OO(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=Yo.Children.toArray(e),s=(0,Yo.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,Yo.isValidElement)(d)&&d.type===o);if(uK&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function v1(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,Yo.useId)(),s=(0,Yo.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=OO(e,t),f=d?p??i:void 0,u=l.map((x,y)=>x??`${s}-${y}`),g=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),h=0,{Label:b,Description:v,descriptionValidationToken:m}=t;return{contentChildren:Yo.Children.map(e,x=>{if(!(0,Yo.isValidElement)(x))return x;if(x.type===b)return x.props.id===f?x:(0,Yo.cloneElement)(x,{id:f});if(x.type!==v)return x;let y=u[h++];return!m&&x.props.id===y?x:(0,Yo.cloneElement)(x,{id:y,...m&&{validationToken:m}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":g||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:f)}}}var Yo,uK,DO=a(()=>{"use strict";Yo=c(xe(),1),uK=!1});var LO=a(()=>{"use strict";DO()});function S1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mK(document)),e.__wpStyleRuntime}function fK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${_1}]`))if(o.getAttribute(_1)===t)return!0;return!1}function FO(e,t,o){if(!e.head)return;let n=S1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(fK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function mK(e){let t=S1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)FO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function gK(e,t){let o=S1();o.styles.set(e,t);for(let n of o.documents.keys())FO(n,e,t)}var _1,R1,VO=a(()=>{"use strict";_1="data-wp-hash";typeof process>"u",gK("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');R1={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var HO,Zr,BO=a(()=>{"use strict";fr();ye();HO=c(xe(),1);VO();Qn();Zr=(0,HO.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return mo({render:o,defaultTagName:"span",ref:i,props:ot(r,{className:q(R1.text,Ht.heading,Ht.p,R1[t],n)})})})});var Ac=a(()=>{"use strict";BO()});function Mc(e,t,o){return(0,jO.cloneElement)(e??t,{children:o})}var jO,C1=a(()=>{"use strict";jO=c(xe(),1)});function E1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bK(document)),e.__wpStyleRuntime}function hK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${k1}]`))if(o.getAttribute(k1)===t)return!0;return!1}function zO(e,t,o){if(!e.head)return;let n=E1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(hK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(k1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function bK(e){let t=E1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)zO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function xK(e,t){let o=E1();o.styles.set(e,t);for(let n of o.documents.keys())zO(n,e,t)}var k1,rt,mr=a(()=>{"use strict";k1="data-wp-hash";typeof process>"u",xK("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');rt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function UO(e="anchor"){switch(e){case"available":return rt["is-width-available"];case"content":return rt["is-width-content"];case"lg":return rt["is-width-lg"];case"md":return rt["is-width-md"];case"sm":return rt["is-width-sm"];case"anchor":return rt["is-width-anchor"];default:return!1}}var WO=a(()=>{"use strict";mr()});function P1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&wK(document)),e.__wpStyleRuntime}function yK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${T1}]`))if(o.getAttribute(T1)===t)return!0;return!1}function $O(e,t,o){if(!e.head)return;let n=P1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(yK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(T1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function wK(e){let t=P1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)$O(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function vK(e,t){let o=P1();o.styles.set(e,t);for(let n of o.documents.keys())$O(n,e,t)}var T1,I1,GO=a(()=>{"use strict";T1="data-wp-hash";typeof process>"u",vK("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");I1={slot:"_9e7887c25dedb459__slot"}});function _K(){return typeof document>"u"?null:document}function SK(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function N1(e){return e.setAttribute("aria-hidden","false"),e}function RK(e){let t=e.createElement("div");return t.setAttribute(qO,""),I1.slot&&t.classList.add(I1.slot),e.body.appendChild(t),t}function mh(){if(typeof window>"u"||!SK()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=_K();if(!e||!e.body)return;if(gr&&gr.ownerDocument===e&&gr.isConnected)return N1(gr);let t=e.querySelector(`[${qO}]`);return t instanceof HTMLDivElement?(gr=N1(t),gr):(gr?.isConnected&&gr.remove(),gr=N1(RK(e)),gr)}var qO,gr,A1=a(()=>{"use strict";GO();qO="data-wp-compat-overlay-slot";gr=null});var YO,KO=a(()=>{"use strict";YO={align:"start",sideOffset:8,collisionPadding:12}});function gh({children:e}){return(0,ZO.jsx)(um,{direction:(0,XO.isRTL)()?"rtl":"ltr",children:e})}var XO,ZO,M1=a(()=>{"use strict";fm();XO=c($e(),1),ZO=c(S(),1)});function JO({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,Oc.useRef)(null),i=e??r,[s,l]=(0,Oc.useState)(t??!1),d=n??s;return(0,Oc.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,f){o?.(p,f),f.isCanceled||l(p)}}}var Oc,QO=a(()=>{"use strict";Oc=c(xe(),1)});var e8,t8,o8,n8=a(()=>{"use strict";Vn();e8=c(xe(),1);A1();t8=c(S(),1),o8=(0,e8.forwardRef)(function({container:t,...o},n){return(0,t8.jsx)(Rt.Portal,{container:t===void 0?mh():t,...o,ref:n})})});function D1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kK(document)),e.__wpStyleRuntime}function CK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${O1}]`))if(o.getAttribute(O1)===t)return!0;return!1}function r8(e,t,o){if(!e.head)return;let n=D1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(CK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(O1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function kK(e){let t=D1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)r8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function EK(e,t){let o=D1();o.styles.set(e,t);for(let n of o.documents.keys())r8(n,e,t)}var O1,hh,L1=a(()=>{"use strict";O1="data-wp-hash";typeof process>"u",EK("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');hh={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var i8,s8,a8,c8=a(()=>{"use strict";ye();Vn();i8=c(xe(),1);Dr();L1();s8=c(S(),1),a8=(0,i8.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,s8.jsx)(Rt.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:q(ao["box-sizing"],hh.positioner,o)})})});var l8,bh,F1,d8=a(()=>{"use strict";ye();Vn();l8=c(xe(),1);n8();c8();C1();L1();bh=c(S(),1),F1=(0,l8.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,bh.jsx)(Rt.Popup,{ref:s,className:q(hh.popup,r),...i,children:n}),d=Mc(o,(0,bh.jsx)(a8,{}),l);return Mc(t,(0,bh.jsx)(o8,{}),d)})});var p8,u8,V1,f8=a(()=>{"use strict";Vn();p8=c(xe(),1),u8=c(S(),1),V1=(0,p8.forwardRef)(function(t,o){return(0,u8.jsx)(Rt.Trigger,{ref:o,...t})})});function B1(e){return(0,H1.jsx)(gh,{children:(0,H1.jsx)(Rt.Root,{...e})})}var H1,m8=a(()=>{"use strict";Vn();M1();H1=c(S(),1)});var g8=a(()=>{"use strict";d8();f8();m8()});function z1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&IK(document)),e.__wpStyleRuntime}function PK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${j1}]`))if(o.getAttribute(j1)===t)return!0;return!1}function h8(e,t,o){if(!e.head)return;let n=z1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(PK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(j1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function IK(e){let t=z1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)h8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function NK(e,t){let o=z1();o.styles.set(e,t);for(let n of o.documents.keys())h8(n,e,t)}var j1,Ks,b8=a(()=>{"use strict";j1="data-wp-hash";typeof process>"u",NK("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Ks={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var x8,y8,Xs,dp,w8=a(()=>{"use strict";fr();ye();x8=c(xe(),1),y8=c($e(),1);Dr();vd();b8();Qn();Xs=c(S(),1),dp=(0,x8.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let f=r||/^_blank$/i.test(i??"");return mo({render:s,defaultTagName:"a",ref:p,props:ot(d,{className:q(Ht.a,ao["box-sizing"],Fi["outset-ring--focus-except-active"],o!=="unstyled"&&Ks.link,o!=="unstyled"&&f&&Ks["link-with-icon"],o!=="unstyled"&&Ks[`is-${n}`],o==="unstyled"&&Ks["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,Xs.jsxs)(Xs.Fragment,{children:[f&&o!=="unstyled"?(0,Xs.jsx)("span",{className:Ks["link-contents"],children:t}):t,f&&(0,Xs.jsx)("span",{className:Ks["link-icon"],role:"img","aria-label":(0,y8.__)("(opens in a new tab)")})]})})})})});var U1=a(()=>{"use strict";w8()});function $1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&MK(document)),e.__wpStyleRuntime}function AK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${W1}]`))if(o.getAttribute(W1)===t)return!0;return!1}function v8(e,t,o){if(!e.head)return;let n=$1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(AK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(W1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function MK(e){let t=$1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)v8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function OK(e,t){let o=$1();o.styles.set(e,t);for(let n of o.documents.keys())v8(n,e,t)}var W1,_8,S8=a(()=>{"use strict";W1="data-wp-hash";typeof process>"u",OK("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");_8={stack:"_8e8e79c1a2eec43b__stack"}});var R8,DK,hn,C8=a(()=>{"use strict";fr();R8=c(xe(),1);S8();DK={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},hn=(0,R8.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&DK[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return mo({render:s,ref:d,props:ot(l,{style:p,className:_8.stack})})})});var xh=a(()=>{"use strict";C8()});function q1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&FK(document)),e.__wpStyleRuntime}function LK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${G1}]`))if(o.getAttribute(G1)===t)return!0;return!1}function k8(e,t,o){if(!e.head)return;let n=q1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(LK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function FK(e){let t=q1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)k8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function VK(e,t){let o=q1();o.styles.set(e,t);for(let n of o.documents.keys())k8(n,e,t)}var G1,Y1,E8=a(()=>{"use strict";G1="data-wp-hash";typeof process>"u",VK("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");Y1={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var T8,bn,ze,P8=a(()=>{"use strict";ye();T8=c(xe(),1);jv();Vi();g8();MO();E8();bn=c(S(),1),ze=(0,T8.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":f,"aria-keyshortcuts":u,...g},h){let b=q(Y1["icon-button"],o),{descriptionId:v,targetProps:m}=IO({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:d});return(0,bn.jsxs)(B1,{children:[(0,bn.jsxs)(V1,{ref:h,...m,disabled:r&&!i,render:(0,bn.jsx)(go,{...g,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,bn.jsx)(Ke,{icon:s,size:24,className:Y1.icon}),d&&v&&(0,bn.jsx)(NO,{descriptionId:v,shortcut:d})]}),(0,bn.jsxs)(F1,{positioner:p,children:[t,d&&(0,bn.jsxs)(bn.Fragment,{children:[" ",(0,bn.jsx)(AO,{shortcut:d})]})]})]})})});var K1=a(()=>{"use strict";P8()});function Z1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&BK(document)),e.__wpStyleRuntime}function HK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${X1}]`))if(o.getAttribute(X1)===t)return!0;return!1}function I8(e,t,o){if(!e.head)return;let n=Z1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(HK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(X1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function BK(e){let t=Z1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)I8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function jK(e,t){let o=Z1();o.styles.set(e,t);for(let n of o.documents.keys())I8(n,e,t)}var X1,N8,A8=a(()=>{"use strict";X1="data-wp-hash";typeof process>"u",jK("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");N8={"button-link":"_536f317cc24e88ad__button-link"}});var M8,O8,D8,L8=a(()=>{"use strict";ye();M8=c(xe(),1);U1();Ym();A8();O8=c(S(),1),D8=(0,M8.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,O8.jsx)(dp,{ref:l,variant:"unstyled",className:q(N8["button-link"],o!=="unstyled"&&Mo.button,Mo[`is-${t}`],Mo[`is-${o}`],Mo[`is-${n}`],r),...s,children:i})})});var F8,V8,J1,H8=a(()=>{"use strict";F8=c(xe(),1);Bv();V8=c(S(),1),J1=(0,F8.forwardRef)(function(t,o){return(0,V8.jsx)(_d,{ref:o,...t})})});var IIe,B8=a(()=>{"use strict";L8();H8();J1.displayName="ButtonLink.Icon";IIe=Object.assign(D8,{Icon:J1})});function e_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&UK(document)),e.__wpStyleRuntime}function zK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Q1}]`))if(o.getAttribute(Q1)===t)return!0;return!1}function j8(e,t,o){if(!e.head)return;let n=e_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(zK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Q1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function UK(e){let t=e_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)j8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function WK(e,t){let o=e_();o.styles.set(e,t);for(let n of o.documents.keys())j8(n,e,t)}var Q1,Dc,z8=a(()=>{"use strict";Q1="data-wp-hash";typeof process>"u",WK("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Dc={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var U8,Zs,t_,W8=a(()=>{"use strict";ye();U8=c(xe(),1);et();z8();Ac();Vi();Qn();Zs=c(S(),1),t_=(0,U8.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,Zs.jsxs)(Zr,{ref:l,className:q(Dc.badge,Dc[`is-${t}-intent`],o),...s,render:r?(0,Zs.jsx)(r.popover.Trigger,{className:q(Dc["infotip-trigger"],Ht.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,Zs.jsx)("span",{className:Dc.label,children:n}),r&&(0,Zs.jsx)(Ke,{icon:jd,size:16,"aria-hidden":"true",className:Dc["infotip-icon"]})]});return r?(0,Zs.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var $8=a(()=>{"use strict";W8()});var G8=a(()=>{"use strict"});function n_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&GK(document)),e.__wpStyleRuntime}function $K(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${o_}]`))if(o.getAttribute(o_)===t)return!0;return!1}function q8(e,t,o){if(!e.head)return;let n=n_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if($K(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(o_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function GK(e){let t=n_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)q8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function qK(e,t){let o=n_();o.styles.set(e,t);for(let n of o.documents.keys())q8(n,e,t)}var o_,r_,Y8=a(()=>{"use strict";o_="data-wp-hash";typeof process>"u",qK("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");r_={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function s_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&KK(document)),e.__wpStyleRuntime}function YK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${i_}]`))if(o.getAttribute(i_)===t)return!0;return!1}function K8(e,t,o){if(!e.head)return;let n=s_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(YK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(i_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function KK(e){let t=s_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)K8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function XK(e,t){let o=s_();o.styles.set(e,t);for(let n of o.documents.keys())K8(n,e,t)}var i_,hr,a_=a(()=>{"use strict";i_="data-wp-hash";typeof process>"u",XK("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');hr={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var pp,up,X8,Z8=a(()=>{"use strict";ye();pp=c(xe(),1);Qn();Dr();a_();up=c(S(),1),X8=(0,pp.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,up.jsxs)("div",{ref:p,className:q(Ht.div,ao["box-sizing"],hr["input-layout"],hr[`is-size-${r}`],n&&hr["is-disabled"],i&&hr["is-borderless"],t),...d,children:[pp.Children.count(s)>0&&(0,up.jsx)("div",{className:hr["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,pp.Children.count(l)>0&&(0,up.jsx)("div",{className:hr["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var J8,Q8,c_,e7=a(()=>{"use strict";ye();J8=c(xe(),1);a_();Q8=c(S(),1),c_=(0,J8.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,Q8.jsx)("div",{ref:r,className:q(hr["input-layout-slot"],hr[`is-padding-${t}`],o),...n})});c_.displayName="InputLayout.Slot"});var Hn,Lc=a(()=>{"use strict";Z8();e7();Hn=Object.assign(X8,{Slot:c_})});function t7(e){return e==null?"":String(e)}function o7(e){let{type:t,value:o,defaultValue:n,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,l=s&&o===void 0,d=(0,Fc.useRef)(null),[p,f]=(0,Fc.useState)(()=>t7(n));(0,Fc.useEffect)(()=>{let h=d.current;if(!l||!h)return;f(h.value);let b=m=>{m.target===h.form&&setTimeout(()=>f(h.value))},{ownerDocument:v}=h;return v.addEventListener("reset",b),()=>v.removeEventListener("reset",b)},[l]);let u=(h,b)=>{l&&f(h),i?.(h,b)},g=l?p:t7(o);return{ref:d,"aria-valuetext":s?g||void 0:r,onValueChange:u}}var Fc,n7=a(()=>{"use strict";Fc=c(xe(),1)});var r7,i7,l_,Ui,s7=a(()=>{"use strict";Sm();ye();r7=c(qr(),1),i7=c(xe(),1);Qn();vd();Y8();Lc();n7();l_=c(S(),1),Ui=(0,i7.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,"aria-valuetext":s,onValueChange:l,...d},p){let{ref:f,...u}=o7({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:l}),g=(0,r7.useMergeRefs)([p,f]);return(0,l_.jsx)(Hn,{className:q(r_.layout,Fi["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:d.disabled,prefix:n,suffix:r,children:(0,l_.jsx)(ud,{ref:g,className:q(Ht.input,r_.input),...u,...d})})})});var yh=a(()=>{"use strict";s7()});function p_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&JK(document)),e.__wpStyleRuntime}function ZK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${d_}]`))if(o.getAttribute(d_)===t)return!0;return!1}function a7(e,t,o){if(!e.head)return;let n=p_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(ZK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(d_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function JK(e){let t=p_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)a7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function QK(e,t){let o=p_();o.styles.set(e,t);for(let n of o.documents.keys())a7(n,e,t)}var d_,c7,l7=a(()=>{"use strict";d_="data-wp-hash";typeof process>"u",QK("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");c7={"search-icon":"c77daded24059704__search-icon"}});function f_(){return(0,u_.jsx)(Hn.Slot,{padding:"minimal",children:(0,u_.jsx)(Ke,{icon:Gs,className:c7["search-icon"]})})}var u_,d7=a(()=>{"use strict";et();Vi();Lc();l7();u_=c(S(),1)});var p7=a(()=>{"use strict";d7()});function g_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&tX(document)),e.__wpStyleRuntime}function eX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${m_}]`))if(o.getAttribute(m_)===t)return!0;return!1}function u7(e,t,o){if(!e.head)return;let n=g_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(eX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(m_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function tX(e){let t=g_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)u7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function oX(e,t){let o=g_();o.styles.set(e,t);for(let n of o.documents.keys())u7(n,e,t)}var m_,Js,f7=a(()=>{"use strict";m_="data-wp-hash";typeof process>"u",oX("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");Js={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var m7,h_,nX,g7,h7=a(()=>{"use strict";ye();un();m7=c(xe(),1);Dr();xh();h_=c(S(),1),nX=e=>(0,h_.jsx)(hn,{...e,direction:"column",gap:"sm"}),g7=(0,m7.forwardRef)(function({className:t,render:o=nX,...n},r){return(0,h_.jsx)(St.Root,{ref:r,className:q(ao["box-sizing"],t),render:o,...n})})});var b7,x7,y7,w7=a(()=>{"use strict";un();b7=c(xe(),1),x7=c(S(),1),y7=(0,b7.forwardRef)(function(t,o){return(0,x7.jsx)(St.Item,{ref:o,...t})})});function x_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&iX(document)),e.__wpStyleRuntime}function rX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${b_}]`))if(o.getAttribute(b_)===t)return!0;return!1}function v7(e,t,o){if(!e.head)return;let n=x_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(rX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(b_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function iX(e){let t=x_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)v7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function sX(e,t){let o=x_();o.styles.set(e,t);for(let n of o.documents.keys())v7(n,e,t)}var b_,br,fp=a(()=>{"use strict";b_="data-wp-hash";typeof process>"u",sX("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');br={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var _7,y_,S7,R7=a(()=>{"use strict";ye();un();_7=c(xe(),1);fp();cp();y_=c(S(),1),S7=(0,_7.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,y_.jsx)(St.Label,{ref:i,className:q(br.label,n&&br[`is-${n}`],t),...r});return o?(0,y_.jsx)(Ys,{render:s}):s})});var C7,k7,E7,T7=a(()=>{"use strict";ye();un();C7=c(xe(),1);Qn();fp();k7=c(S(),1),E7=(0,C7.forwardRef)(function({className:t,...o},n){return(0,k7.jsx)(St.Description,{ref:n,className:q(Ht.p,br.description,t),...o})})});var P7,I7,Wi,N7,A7=a(()=>{"use strict";ye();un();P7=c(xe(),1),I7=c($e(),1);fp();cp();Wi=c(S(),1),N7=(0,P7.forwardRef)(function({className:t,...o},n){return(0,Wi.jsxs)(Wi.Fragment,{children:[(0,Wi.jsx)(Ys,{render:(0,Wi.jsx)(St.Description,{}),children:(0,I7.__)("More details follow the field.")}),(0,Wi.jsx)("div",{ref:n,className:q(br.description,t),...o})]})})});var M7,O7,D7,L7=a(()=>{"use strict";un();M7=c(xe(),1),O7=c(S(),1),D7=(0,M7.forwardRef)(function(t,o){return(0,O7.jsx)(St.Control,{ref:o,...t})})});var F7,w_,V7=a(()=>{"use strict";fr();ye();F7=c(xe(),1);fp();w_=(0,F7.forwardRef)(function({className:t,render:o,variant:n,...r},i){return mo({defaultTagName:"span",render:o,ref:i,props:ot(r,{className:q(br.label,n&&br[`is-${n}`],t)})})});w_.displayName="Field.VisualLabel"});var Ct={};yt(Ct,{Control:()=>D7,Description:()=>E7,Details:()=>N7,Item:()=>y7,Label:()=>S7,Root:()=>g7,VisualLabel:()=>w_});var H7=a(()=>{"use strict";h7();w7();R7();T7();A7();L7();V7()});var B7,j7,mp,v_=a(()=>{"use strict";fo();ye();B7=c(xe(),1);mr();j7=c(S(),1),mp=(0,B7.forwardRef)(function({className:t,children:o,...n},r){return(0,j7.jsx)(je.Group,{className:q(rt.group,t),ref:r,...n,children:o})})});var z7,__,gp,S_=a(()=>{"use strict";fo();ye();z7=c(xe(),1);Ac();mr();__=c(S(),1),gp=(0,z7.forwardRef)(function({className:t,children:o,...n},r){return(0,__.jsx)(Zr,{variant:"heading-sm",className:q(rt["group-label"],t),render:(0,__.jsx)(je.GroupLabel,{ref:r,...n}),children:o})})});var U7,W7,$7,Qs,wh=a(()=>{"use strict";ye();U7=c(xe(),1);Ac();mr();W7=c(S(),1),$7=Symbol(),Qs=(0,U7.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,W7.jsx)(Zr,{ref:o,variant:"body-sm",className:q(rt["item-description"],n),...i})})});var G7,R_,ea,vh=a(()=>{"use strict";fo();ye();G7=c(xe(),1);Ac();mr();R_=c(S(),1),ea=(0,G7.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,R_.jsx)(Zr,{ref:i,variant:"body-md",render:(0,R_.jsx)(je.ItemText,{render:n}),className:q(rt["item-label"],o),...r,children:t})})});var q7,Vc,aX,Y7,K7=a(()=>{"use strict";fo();ye();q7=c(xe(),1);et();LO();Qn();mr();Dr();Vi();wh();vh();Vc=c(S(),1),aX={Label:ea,Description:Qs,descriptionValidationToken:$7,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},Y7=(0,q7.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:f,itemAriaProps:u}=v1(r,aX,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,Vc.jsxs)(je.Item,{className:q(Ht.div,ao["box-sizing"],rt.item,n==="small"&&rt["is-size-small"],t),value:o,ref:p,...u,...d,children:[(0,Vc.jsx)("span",{className:rt["item-icon"],children:(0,Vc.jsx)(Ke,{icon:Id,className:rt["item-indicator-icon"],size:20})}),(0,Vc.jsx)("div",{className:rt["item-text"],children:f})]})})});var X7,Z7,_h,C_=a(()=>{"use strict";fo();X7=c(xe(),1);A1();Z7=c(S(),1),_h=(0,X7.forwardRef)(function({container:t,...o},n){return(0,Z7.jsx)(je.Portal,{container:t===void 0?mh():t,...o,ref:n})})});function E_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&lX(document)),e.__wpStyleRuntime}function cX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${k_}]`))if(o.getAttribute(k_)===t)return!0;return!1}function J7(e,t,o){if(!e.head)return;let n=E_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(cX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(k_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function lX(e){let t=E_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)J7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function dX(e,t){let o=E_();o.styles.set(e,t);for(let n of o.documents.keys())J7(n,e,t)}var k_,Sh,T_=a(()=>{"use strict";k_="data-wp-hash";typeof process>"u",dX("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Sh={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var Q7,eD,Rh,P_=a(()=>{"use strict";ye();fo();Q7=c(xe(),1);Dr();mr();T_();KO();eD=c(S(),1),Rh=(0,Q7.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,eD.jsx)(je.Positioner,{...YO,...n,alignItemWithTrigger:o,ref:r,className:q(ao["box-sizing"],Sh.positioner,o&&rt["is-align-item-with-trigger"],t)})})});var tD,hp,oD,nD=a(()=>{"use strict";fo();ye();tD=c(xe(),1);C_();P_();C1();mr();WO();T_();hp=c(S(),1),oD=(0,tD.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,hp.jsx)(je.Popup,{ref:l,className:q(rt.popup,UO(r),t),...s,children:(0,hp.jsx)(je.List,{className:q(rt["list-chrome"],rt["list-scroller"],Sh.list),children:i})}),p=Mc(n,(0,hp.jsx)(Rh,{}),d);return Mc(o,(0,hp.jsx)(_h,{}),p)})});function rD(e){let t=JO(e);return(0,I_.jsx)(gh,{children:(0,I_.jsx)(je.Root,{...e,...t})})}var I_,iD=a(()=>{"use strict";fo();M1();QO();I_=c(S(),1)});var sD,aD,Ch,N_=a(()=>{"use strict";fo();ye();sD=c(xe(),1);mr();aD=c(S(),1),Ch=(0,sD.forwardRef)(function({className:t,orientation:o,...n},r){return(0,aD.jsx)(je.Separator,{ref:r,className:q(rt.separator,t),...n})})});var cD,lD,Hc,dD,pD=a(()=>{"use strict";fo();ye();cD=c(xe(),1);et();lD=c($e(),1);vd();f7();Lc();Vi();Hc=c(S(),1),dD=(0,cD.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,lD.__)("Select"),...s},l){return(0,Hc.jsx)(Hn,{className:q(Fi["outset-ring--focus-within-except-active"],Js["trigger-wrapper"],n==="minimal"&&Js["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Hc.jsxs)(je.Trigger,{...s,className:q(Js.trigger,n==="minimal"&&Js["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,Hc.jsx)(je.Value,{placeholder:i,className:Js["trigger-value"],children:r}),(0,Hc.jsx)(Ke,{className:Js["trigger-caret"],icon:Us,size:18})]})})})});var Bn={};yt(Bn,{Group:()=>mp,GroupLabel:()=>gp,Item:()=>Y7,ItemDescription:()=>Qs,ItemLabel:()=>ea,Popup:()=>oD,Portal:()=>_h,Positioner:()=>Rh,Root:()=>rD,Separator:()=>Ch,Trigger:()=>dD});var uD=a(()=>{"use strict";v_();S_();K7();wh();vh();nD();C_();P_();iD();N_();pD()});function M_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&uX(document)),e.__wpStyleRuntime}function pX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${A_}]`))if(o.getAttribute(A_)===t)return!0;return!1}function fD(e,t,o){if(!e.head)return;let n=M_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(pX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(A_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function uX(e){let t=M_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)fD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function fX(e,t){let o=M_();o.styles.set(e,t);for(let n of o.documents.keys())fD(n,e,t)}var A_,O_,mD=a(()=>{"use strict";A_="data-wp-hash";typeof process>"u",fX("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");O_={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function mX(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Eh,Bc,kh,bp,Th,gD=a(()=>{"use strict";ye();Eh=c(qr(),1),Bc=c(xe(),1),kh=c($e(),1);et();K1();yh();Lc();p7();mD();bp=c(S(),1);Th=(0,Bc.forwardRef)(function({className:t,"aria-label":o,placeholder:n=(0,kh.__)("Search"),autoComplete:r="off",...i},s){let l=(0,Bc.useRef)(null),d=(0,Eh.useMergeRefs)([l,s]),[p,f]=(0,Bc.useState)(!1);(0,Eh.useIsomorphicLayoutEffect)(()=>{f(!!l.current?.labels?.length)});let u=()=>{let g=l.current;g&&(g.focus(),mX(g))};return(0,bp.jsx)(Ui,{ref:d,type:"search",className:q(O_["search-input"],t),"aria-label":o??(p?void 0:(0,kh.__)("Search")),placeholder:n,autoComplete:r,prefix:(0,bp.jsx)(f_,{}),suffix:(0,bp.jsx)(Hn.Slot,{padding:"minimal",className:O_["clear-slot"],children:(0,bp.jsx)(ze,{icon:u0,label:(0,kh.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var hD=a(()=>{"use strict";gD()});function L_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hX(document)),e.__wpStyleRuntime}function gX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${D_}]`))if(o.getAttribute(D_)===t)return!0;return!1}function bD(e,t,o){if(!e.head)return;let n=L_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(gX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(D_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function hX(e){let t=L_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)bD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function bX(e,t){let o=L_();o.styles.set(e,t);for(let n of o.documents.keys())bD(n,e,t)}var D_,$i,xD=a(()=>{"use strict";D_="data-wp-hash";typeof process>"u",bX("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');$i={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var yD,ta,Jr,xX,yX,Ph,wD=a(()=>{"use strict";wv();ye();yD=c(xe(),1),ta=c(se(),1);Dr();xD();Jr=c(S(),1),xX=(0,Jr.jsx)(ta.SVG,{className:q($i.label,$i["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Jr.jsx)(ta.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),yX=(0,Jr.jsx)(ta.SVG,{className:q($i.label,$i["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Jr.jsx)(ta.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Ph=(0,yD.forwardRef)(function({className:t,...o},n){return(0,Jr.jsxs)(bd.Root,{ref:n,className:q(ao["box-sizing"],$i.root,t),...o,children:[(0,Jr.jsxs)("span",{className:$i.labels,children:[xX,yX]}),(0,Jr.jsx)(bd.Thumb,{className:$i.thumb})]})})});var vD=a(()=>{"use strict";wD()});function V_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vX(document)),e.__wpStyleRuntime}function wX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${F_}]`))if(o.getAttribute(F_)===t)return!0;return!1}function _D(e,t,o){if(!e.head)return;let n=V_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(wX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function vX(e){let t=V_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)_D(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function _X(e,t){let o=V_();o.styles.set(e,t);for(let n of o.documents.keys())_D(n,e,t)}var F_,H_,SD=a(()=>{"use strict";F_="data-wp-hash";typeof process>"u",_X("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");H_={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var j_,B_,SX,Ih,RD=a(()=>{"use strict";fr();ye();j_=c(xe(),1);SD();yh();Qn();B_=c(S(),1),SX=(0,j_.forwardRef)(function({render:t,...o},n){return mo({render:t,defaultTagName:"textarea",ref:n,props:o})}),Ih=(0,j_.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,B_.jsx)(Ui,{ref:f,className:q(H_.wrapper,t),style:l,render:(0,B_.jsx)(SX,{className:q(Ht.textarea,H_.textarea),rows:s,...p,render:i}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var CD=a(()=>{"use strict";RD()});var Gi=a(()=>{"use strict";H7();yh();Lc();uD();hD();vD();CD()});var kD=a(()=>{"use strict"});function U_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&CX(document)),e.__wpStyleRuntime}function RX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${z_}]`))if(o.getAttribute(z_)===t)return!0;return!1}function ED(e,t,o){if(!e.head)return;let n=U_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(RX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(z_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function CX(e){let t=U_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)ED(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function kX(e,t){let o=U_();o.styles.set(e,t);for(let n of o.documents.keys())ED(n,e,t)}var z_,TD,PD=a(()=>{"use strict";z_="data-wp-hash";typeof process>"u",kX("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");TD={root:"df5861c8fb684609__root"}});var ID,oa,xp,ND=a(()=>{"use strict";ye();ID=c(xe(),1);Gi();PD();oa=c(S(),1),xp=(0,ID.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,oa.jsxs)(Ct.Root,{className:q(TD.root,t),children:[(0,oa.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,oa.jsx)(Ui,{ref:l,...s}),n&&(0,oa.jsx)(Ct.Description,{children:n}),r&&(0,oa.jsx)(Ct.Details,{children:r})]})})});var AD=a(()=>{"use strict";ND()});var MD=a(()=>{"use strict"});var OD,DD,yp,W_=a(()=>{"use strict";OD=c(xe(),1);Gi();DD=c(S(),1),yp=(0,OD.forwardRef)(function(t,o){return(0,DD.jsx)(Bn.Item,{ref:o,...t})})});var LD,FD,wp,$_=a(()=>{"use strict";LD=c(xe(),1);Gi();FD=c(S(),1),wp=(0,LD.forwardRef)(function(t,o){return(0,FD.jsx)(Bn.Trigger,{ref:o,...t})})});var VD,xn,EX,HD,BD=a(()=>{"use strict";fr();VD=c(xe(),1);Gi();W_();$_();xn=c(S(),1),EX=(0,xn.jsx)(wp,{}),HD=(0,VD.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:f="default",trigger:u,...g},h){let b=mo({render:u??EX,ref:h,props:{placeholder:d,size:f}});return(0,xn.jsxs)(Ct.Root,{className:t,children:[(0,xn.jsx)(Ct.Label,{hideFromVision:l,children:r}),(0,xn.jsxs)(Bn.Root,{items:n,...g,children:[b,(0,xn.jsx)(Bn.Popup,{width:p,children:o!==void 0?o:n?.map(v=>(0,xn.jsxs)(yp,{value:v,label:v.label,disabled:v.disabled,children:[(0,xn.jsx)(Bn.ItemLabel,{children:v.label}),v.description?(0,xn.jsx)(Bn.ItemDescription,{children:v.description}):null]},v.value??"null"))})]}),i&&(0,xn.jsx)(Ct.Description,{children:i}),s&&(0,xn.jsx)(Ct.Details,{children:s})]})})});var jD,zD=a(()=>{"use strict";BD();v_();S_();wh();vh();N_();W_();$_();wp.displayName="SelectControl.Trigger";mp.displayName="SelectControl.Group";gp.displayName="SelectControl.GroupLabel";yp.displayName="SelectControl.Item";ea.displayName="SelectControl.ItemLabel";Qs.displayName="SelectControl.ItemDescription";jD=Object.assign(HD,{Trigger:wp,Group:mp,GroupLabel:gp,Item:yp,ItemLabel:ea,ItemDescription:Qs,Separator:Ch})});function q_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&PX(document)),e.__wpStyleRuntime}function TX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${G_}]`))if(o.getAttribute(G_)===t)return!0;return!1}function UD(e,t,o){if(!e.head)return;let n=q_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(TX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function PX(e){let t=q_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)UD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function IX(e,t){let o=q_();o.styles.set(e,t);for(let n of o.documents.keys())UD(n,e,t)}var G_,vp,WD=a(()=>{"use strict";G_="data-wp-hash";typeof process>"u",IX("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");vp={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Nh,yn,NX,AX,Y_,$D=a(()=>{"use strict";ye();Nh=c(xe(),1);Gi();xh();WD();yn=c(S(),1),NX=(0,yn.jsx)(hn,{gap:"sm",align:"start"}),AX=({isStack:e,...t})=>e?(0,yn.jsx)(hn,{direction:"column",gap:"xs",...t}):(0,yn.jsx)(Nh.Fragment,{...t}),Y_=(0,Nh.forwardRef)(function({label:t,description:o,details:n,hideLabelFromVision:r,className:i,name:s,...l},d){let p=!!o||!!n;return(0,yn.jsxs)(Ct.Root,{name:s,className:q(vp.root,i),render:NX,children:[(0,yn.jsx)("div",{className:vp["switch-wrapper"],children:(0,yn.jsx)(Ph,{ref:d,className:vp.switch,...l})}),(0,yn.jsxs)(AX,{isStack:p,children:[(0,yn.jsx)(Ct.Label,{variant:"plain",hideFromVision:r,className:vp.label,children:t}),o&&(0,yn.jsx)(Ct.Description,{children:o}),n&&(0,yn.jsx)(Ct.Details,{children:n})]})]})})});var GD=a(()=>{"use strict";$D()});var qD,na,K_,YD=a(()=>{"use strict";qD=c(xe(),1);Gi();na=c(S(),1),K_=(0,qD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,na.jsxs)(Ct.Root,{className:t,children:[(0,na.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,na.jsx)(Ih,{ref:l,...s}),n&&(0,na.jsx)(Ct.Description,{children:n}),r&&(0,na.jsx)(Ct.Details,{children:r})]})})});var KD=a(()=>{"use strict";YD()});var XD=a(()=>{"use strict"});var ZD=a(()=>{"use strict"});var JD=a(()=>{"use strict";XD();ZD()});var QD=a(()=>{"use strict";Gi();kD();AD();MD();zD();GD();KD();JD()});var eL=a(()=>{"use strict"});var wt=a(()=>{"use strict";$8();jv();B8();G8();QD();Vi();K1();U1();eL();Dv();xh();Ac();cp()});var Nt=Ze((w6e,tL)=>{"use strict";tL.exports=window.wp.components});var Ah=Ze((v6e,oL)=>{"use strict";oL.exports=window.wp.commands});var _p=Ze((_6e,nL)=>{"use strict";nL.exports=window.wp.notices});var X_=Ze((S6e,rL)=>{"use strict";rL.exports=window.wp.plugins});var iL,jc,Mh=a(()=>{"use strict";iL=c(P(),1),jc=(0,iL.createContext)({})});function aL({title:e,...t}){let o=(0,sL.useMemo)(()=>({title:e}),[e]);return(0,Z_.jsx)(uo.Root,{...t,children:(0,Z_.jsx)(jc.Provider,{value:o,children:t.children})})}var sL,Z_,cL=a(()=>{"use strict";Mi();sL=c(P(),1);Mh();Z_=c(S(),1)});var lL,pL,dL,uL=a(()=>{"use strict";lL=c(P(),1);Mi();pL=c(S(),1),dL=(0,lL.forwardRef)(function(t,o){return(0,pL.jsx)(uo.Trigger,{ref:o,...t})})});var xr,Sp=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}xr={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Oh,Rp,fL,mL=a(()=>{"use strict";Oh=c(P(),1);ye();Mi();Sp();Mh();Rp=c(S(),1),fL=(0,Oh.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,Oh.useContext)(jc);return(0,Rp.jsxs)(uo.Portal,{children:[(0,Rp.jsx)(uo.Backdrop,{className:xr.backdrop}),(0,Rp.jsx)(uo.Popup,{ref:i,className:q(xr.popup,t,o&&xr[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var gL,bL,hL,xL=a(()=>{"use strict";gL=c(P(),1);ye();Sp();bL=c(S(),1),hL=(0,gL.forwardRef)(function({className:t,...o},n){return(0,bL.jsx)("div",{ref:n,className:q(xr.header,t),...o})})});var Dh,wL,yL,vL=a(()=>{"use strict";Dh=c(P(),1);Mi();Sp();Mh();wL=c(S(),1),yL=(0,Dh.forwardRef)(function(t,o){let{title:n}=(0,Dh.useContext)(jc);return(0,wL.jsx)(uo.Title,{ref:o,className:xr.heading,...t,children:n})})});var _L,SL,J_,RL,CL=a(()=>{"use strict";_L=c(P(),1);Mi();et();SL=c($e(),1);wt();J_=c(S(),1),RL=(0,_L.forwardRef)(function(t,o){return(0,J_.jsx)(uo.Close,{ref:o,render:(0,J_.jsx)(ze,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:m0,label:(0,SL.__)("Close","wpds")})})})});var kL,Q_,EL,TL=a(()=>{"use strict";kL=c(P(),1);Mi();wt();Q_=c(S(),1),EL=(0,kL.forwardRef)(function({render:t,...o},n){return(0,Q_.jsx)(uo.Close,{ref:n,render:(0,Q_.jsx)(go,{render:t}),...o})})});var PL,NL,IL,AL=a(()=>{"use strict";PL=c(P(),1);ye();Sp();NL=c(S(),1),IL=(0,PL.forwardRef)(function({className:t,children:o,...n},r){return(0,NL.jsx)("div",{ref:r,className:q(xr.footer,t),...n,children:o})})});var Qr={};yt(Qr,{Action:()=>EL,CloseIcon:()=>RL,Footer:()=>IL,Header:()=>hL,Heading:()=>yL,Popup:()=>fL,Root:()=>aL,Trigger:()=>dL});var ML=a(()=>{"use strict";cL();uL();mL();xL();vL();CL();TL();AL()});var OL=a(()=>{"use strict"});var yr,zc=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}yr={"box-sizing":"kgxacW-box-sizing"}});var Lh,eS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Lh={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var DL=a(()=>{"use strict"});var ei,tS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ei={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var LL,FL=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}LL={input:"d-Zr1W-input"}});var ti,oS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ti={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function HL(){return(0,Fh.useContext)(VL)}function nS({type:e,children:t}){return t==null?null:(0,BL.jsx)(VL.Provider,{value:e,children:t})}var Fh,BL,VL,rS=a(()=>{"use strict";Fh=c(P(),1),BL=c(S(),1),VL=(0,Fh.createContext)(null)});var jL,Cp,zL,UL=a(()=>{"use strict";ye();jL=c(P(),1);zc();oS();rS();Cp=c(S(),1),zL=(0,jL.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Cp.jsxs)("div",{ref:p,className:q(yr["box-sizing"],ti["input-layout"],ti[`is-size-${r}`],n&&ti["is-disabled"],i&&ti["is-borderless"],t),...d,children:[(0,Cp.jsx)(nS,{type:"prefix",children:s}),o,(0,Cp.jsx)(nS,{type:"suffix",children:l})]})})});var WL,$L,iS,GL=a(()=>{"use strict";ye();WL=c(P(),1);oS();rS();$L=c(S(),1),iS=(0,WL.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=HL(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,$L.jsx)("div",{ref:i,className:q(ti["input-layout-slot"],ti[`is-${l}`],o!=="default"&&ti[`is-padding-${o}`],n),...r})});iS.displayName="InputLayout.Slot"});var Vh,Hh=a(()=>{"use strict";UL();GL();Vh=Object.assign(zL,{Slot:iS})});var qL,sS,aS,YL=a(()=>{"use strict";Sm();ye();qL=c(P(),1);eS();FL();Hh();sS=c(S(),1),aS=(0,qL.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,sS.jsx)(Vh,{className:q(Lh["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,sS.jsx)(ud,{ref:l,className:LL.input,...s})})})});var cS=a(()=>{"use strict";YL()});var KL,XL=a(()=>{"use strict";KL=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var qi,ZL=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}qi={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var JL=a(()=>{"use strict"});var Bh,QL=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Bh={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var e3,DX,So,t3=a(()=>{"use strict";e3=c(P(),1);fr();ye();QL();DX=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,So=(0,e3.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=q(Bh.stack,Bh[`is-direction-${t}`],Bh[`is-${i}`]),f={"--wp-ui-stack-gap":DX(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return mo({render:s,ref:d,props:ot({style:f,className:p},l)})})});var lS=a(()=>{"use strict";t3()});var o3,dS,LX,n3,r3=a(()=>{"use strict";ye();un();o3=c(P(),1);zc();lS();dS=c(S(),1),LX=e=>(0,dS.jsx)(So,{...e,direction:"column",gap:2}),n3=(0,o3.forwardRef)(function({className:t,render:o=LX,...n},r){return(0,dS.jsx)(St.Root,{ref:r,className:q(yr["box-sizing"],t),render:o,...n})})});var kp,pS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}kp={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var i3,a3,s3,c3=a(()=>{"use strict";ye();un();i3=c(P(),1);pS();a3=c(S(),1),s3=(0,i3.forwardRef)(function({className:t,variant:o,...n},r){return(0,a3.jsx)(St.Label,{ref:r,className:q(kp.label,o&&kp[`is-${o}`],t),...n})})});var l3,p3,d3,u3=a(()=>{"use strict";ye();un();l3=c(P(),1);pS();p3=c(S(),1),d3=(0,l3.forwardRef)(function({className:t,...o},n){return(0,p3.jsx)(St.Description,{ref:n,className:q(kp.description,t),...o})})});var f3=a(()=>{"use strict"});var m3=a(()=>{"use strict"});var g3=a(()=>{"use strict"});var h3,b3,iOe,x3=a(()=>{"use strict";rv();h3=c(P(),1),b3=c(S(),1),iOe=(0,h3.forwardRef)(function(t,o){return(0,b3.jsx)(nv,{ref:o,...t})})});var y3,Ep,w3,v3=a(()=>{"use strict";fo();ye();y3=c(P(),1);et();wt();tS();zc();Ep=c(S(),1),w3=(0,y3.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,Ep.jsxs)(je.Item,{className:q(yr["box-sizing"],ei.item,ei["is-default"],ei[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,Ep.jsx)(Ke,{icon:Id,className:q(ei["item-indicator-icon"]),size:n==="small"?20:24}),(0,Ep.jsx)(je.ItemText,{children:r})]})})});var _3,S3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}_3={positioner:"wLaC4W-positioner"}});var R3,C3,ra,k3,E3=a(()=>{"use strict";fo();ye();R3=c(P(),1),C3=c(Ra(),1);tS();zc();S3();XL();ra=c(S(),1),k3=(0,R3.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,ra.jsx)(je.Portal,{children:(0,ra.jsx)(je.Positioner,{...KL,alignItemWithTrigger:!1,style:n,className:q(yr["box-sizing"],_3.positioner,t),children:(0,ra.jsx)(C3.ThemeProvider,{children:(0,ra.jsx)(je.Popup,{ref:i,className:ei.popup,...r,children:(0,ra.jsx)(je.List,{className:ei.list,children:(0,ra.jsx)("div",{className:ei["list-scrollable-container"],children:o})})})})})})})});function T3(e){return(0,P3.jsx)(je.Root,{...e})}var P3,I3=a(()=>{"use strict";fo();P3=c(S(),1)});var N3,Uc,A3,M3=a(()=>{"use strict";fo();ye();N3=c(P(),1);et();wt();eS();ZL();Hh();Uc=c(S(),1),A3=(0,N3.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,Uc.jsx)(Vh,{className:q(Lh["outset-ring--focus-within-except-active"],qi["trigger-wrapper"],n==="minimal"&&qi["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Uc.jsxs)(je.Trigger,{...i,className:q(qi.trigger,n==="minimal"&&qi["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,Uc.jsx)(je.Value,{className:l=>q(qi["trigger-value"],l.value===""&&qi["is-placeholder"]),children:r}),(0,Uc.jsx)(Ke,{className:qi["trigger-caret"],icon:Us,size:18})]})})})});var Yi={};yt(Yi,{Item:()=>w3,Popup:()=>k3,Root:()=>T3,Trigger:()=>A3});var O3=a(()=>{"use strict";v3();E3();I3();M3()});var uS,D3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}uS={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var jh,fS,HX,jOe,L3=a(()=>{"use strict";ye();jh=c(P(),1);fr();D3();cS();fS=c(S(),1),HX=(e,t)=>function(n){return typeof e=="function"?e(ot(n,t)):(0,jh.cloneElement)(e,ot(n,t))},jOe=(0,jh.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,fS.jsx)(aS,{className:q(uS.wrapper,t),style:l,render:HX(i||(u=>(0,fS.jsx)("textarea",{...u})),{className:uS.textarea,ref:f,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var zh=a(()=>{"use strict";DL();JL();f3();m3();cS();Hh();g3();x3();O3();L3()});var F3=a(()=>{"use strict"});function V3({className:e,label:t,description:o,children:n}){return(0,Tp.jsxs)(n3,{className:e,children:[(0,Tp.jsx)(s3,{children:t}),n,o&&(0,Tp.jsx)(d3,{children:o})]})}var Tp,H3=a(()=>{"use strict";r3();c3();u3();Tp=c(S(),1)});var B3=a(()=>{"use strict"});var j3=a(()=>{"use strict"});var Uh,mS,z3,gS=a(()=>{"use strict";Uh=c(P(),1),mS=(0,Uh.createContext)(void 0),z3=()=>(0,Uh.useContext)(mS)});var U3,W3,Pp,hS=a(()=>{"use strict";U3=c(P(),1);zh();gS();W3=c(S(),1),Pp=(0,U3.forwardRef)(function({size:t,...o},n){let r=z3(),i=t??r;return(0,W3.jsx)(Yi.Item,{size:i,ref:n,...o})})});var $3,Ki,G3,q3=a(()=>{"use strict";$3=c(P(),1);zh();H3();gS();hS();Ki=c(S(),1),G3=(0,$3.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,Ki.jsx)(V3,{className:t,label:r,description:i,children:(0,Ki.jsxs)(Yi.Root,{items:n,inputRef:p,...d,children:[(0,Ki.jsx)(Yi.Trigger,{size:s,children:l}),(0,Ki.jsx)(Yi.Popup,{children:(0,Ki.jsx)(mS.Provider,{value:s,children:o||n?.map(f=>(0,Ki.jsx)(Pp,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var m8e,Y3=a(()=>{"use strict";q3();hS();Pp.displayName="SelectControl.Item";m8e=Object.assign(G3,{Item:Pp})});var K3=a(()=>{"use strict"});var X3=a(()=>{"use strict";zh();F3();B3();j3();Y3();K3()});var Z3=a(()=>{"use strict"});var bS,J3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}bS={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var Q3,eF,Ip,tF,oF=a(()=>{"use strict";Q3=c(P(),1);ye();Vn();eF=c(Ra(),1);zc();J3();Ip=c(S(),1),tF=(0,Q3.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,Ip.jsx)(Rt.Portal,{children:(0,Ip.jsx)(Rt.Positioner,{align:t,side:o,sideOffset:n,style:s,className:q(yr["box-sizing"],i,bS.positioner),children:(0,Ip.jsx)(eF.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Ip.jsx)(Rt.Popup,{ref:d,className:bS.popup,...l,children:r})})})})})});var nF,iF,rF,sF=a(()=>{"use strict";nF=c(P(),1);Vn();iF=c(S(),1),rF=(0,nF.forwardRef)(function({children:t,...o},n){return(0,iF.jsx)(Rt.Trigger,{ref:n,...o,children:t})})});function aF(e){return(0,cF.jsx)(Rt.Root,{...e})}var cF,lF=a(()=>{"use strict";Vn();cF=c(S(),1)});function dF({children:e,...t}){return(0,pF.jsx)(Rt.Provider,{...t,children:e})}var pF,uF=a(()=>{"use strict";Vn();pF=c(S(),1)});var ia={};yt(ia,{Popup:()=>tF,Provider:()=>dF,Root:()=>aF,Trigger:()=>rF});var fF=a(()=>{"use strict";oF();sF();lF();uF()});var Xi=a(()=>{"use strict";ML();OL();X3();lS();Z3();fF()});function jX(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function zX(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function UX(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function WX(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function $X(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function GX(e=mF,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...mF,...t.context}}return e}function qX(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function YX(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function KX(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var gF,mF,hF,bF=a(()=>{"use strict";gF=c(Ue(),1);mF={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};hF=(0,gF.combineReducers)({routes:jX,menuItems:zX,metaMenuItems:UX,dashboardWidgetTypes:WX,dashboardDefaultLayout:$X,dashboardContext:GX,nudges:qX,dashboardNotices:YX,modals:KX})});var xS={};yt(xS,{registerDashboardNotice:()=>sZ,registerMenuItem:()=>JX,registerModal:()=>dZ,registerRoute:()=>XX,registerSiteHubHelpMenuItem:()=>QX,setDashboardContext:()=>rZ,setDashboardDefaultLayout:()=>lZ,setDashboardWidgetTypes:()=>nZ,setNudges:()=>iZ,unregisterDashboardNotice:()=>aZ,unregisterMenuItem:()=>tZ,unregisterModal:()=>pZ,unregisterRoute:()=>ZX,unregisterSiteHubHelpMenuItem:()=>eZ,updateDashboardNotice:()=>cZ,updateMenuItem:()=>oZ});function XX(e){return{type:"REGISTER_ROUTE",route:e}}function ZX(e){return{type:"UNREGISTER_ROUTE",path:e}}function JX(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function QX(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function eZ(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function tZ(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function oZ(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function nZ(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function rZ(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function iZ(e){return{type:"SET_NUDGES",nudges:e}}function sZ(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function aZ(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function cZ(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function lZ(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function dZ(e){return{type:"REGISTER_MODAL",modal:e}}function pZ(e){return{type:"UNREGISTER_MODAL",id:e}}var xF=a(()=>{"use strict"});function yF(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var wF=a(()=>{"use strict"});var yS={};yt(yS,{getCurrentNudge:()=>xZ,getDashboardContext:()=>gZ,getDashboardDefaultLayout:()=>hZ,getDashboardNotices:()=>SZ,getDashboardWidgetTypes:()=>mZ,getMenuItems:()=>fZ,getMetaMenuItems:()=>vZ,getModals:()=>RZ,getNudgeByType:()=>yZ,getNudges:()=>bZ,getRoutes:()=>uZ,getSettingsRoute:()=>_Z});function uZ(e){return e.routes}function fZ(e){return e.menuItems}function mZ(e){return e.dashboardWidgetTypes}function gZ(e){return e.dashboardContext}function hZ(e){return e.dashboardDefaultLayout}function bZ(e){return e.nudges}function xZ(e){return e.nudges[0]??null}function yZ(e,t){return e.nudges?.find(n=>n.type===t)??null}function _Z(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function SZ(e){return e.dashboardNotices}function RZ(e){return e.modals}var vF,wZ,vZ,_F=a(()=>{"use strict";vF=c(Ue(),1);wF();wZ=[],vZ=(0,vF.createSelector)((e,t)=>yF(e.metaMenuItems).find(({id:r})=>r===t)?.children??wZ,e=>[e.metaMenuItems])});var Wh,CZ,kZ,ke,Ko=a(()=>{"use strict";Wh=c(Ue(),1);bF();xF();_F();CZ="spacepress-admin",kZ={reducer:hF,actions:xS,selectors:yS},ke=(0,Wh.createReduxStore)(CZ,kZ);(0,Wh.register)(ke)});var GF=Ze((z7e,$F)=>{"use strict";$F.exports=window.wp.htmlEntities});var YF=Ze((U7e,qF)=>{"use strict";qF.exports=window.wp.keycodes});function kS(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(KF);for(let n of Object.values(KF)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function ES(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function XF(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function ni(e,t,o=4.5){let n=XF(ES(e,t)),r=XF(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function ZF(e){let t=kS();if(!t){e();return}let o=!1;for(let u of["primary","destructive"]){let g=t[u+"-fg"],h=t[u];((h[3]??1)<1||!ni(g,h)||!ni(g,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(o=!0))}let n=o?kS():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=u=>["field","muted","muted-hover"].filter(g=>r.some(h=>{let b=ES(u[g],h);return!ni(u.fg,b)||!ni(u["muted-fg"],b)})),s=i(n),l=u=>r.every(g=>ni(u["muted-fg"],g)),d=r.every(u=>(u[3]??1)===1&&ni(n.fg,u)&&ni(n.ring,u,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let u=kS();d=!!u&&l(u)&&!i(u).length}let p=u=>r.every(g=>{let h=n[u+"-text"];return ni(h,g)&&ni(h,ES(n[u+"-soft"],g))}),f=!p("destructive");f&&e("destructive-text","destructive-soft"),(!d||!p("warning")||f&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var KF,JF=a(()=>{"use strict";KF={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as jZ,setHostThemeColorSettings as zZ}from"@spacepress-admin/admin-toolkit";function jn(){return Qi}function qc(e){return`${e.pathname}${e.search}${e.hash}`}function eV(e){return e==="light"||e==="dark"?e:void 0}function WZ(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function tV(e,t){PS=e,zZ(e?jZ[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;TS.delete(i)&&o.style.removeProperty(i)};for(let r of QF){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;WZ(s)?(o.style.setProperty(i,s),TS.add(i)):n(r)}TS.size&&ZF((...r)=>{for(let i of r.length?r:QF)n(i)})}function IS(){let e=new URLSearchParams;return Qi&&(e.set("embed","1"),PS&&e.set("theme",PS)),e}function nV(e){if(!Qi)return e;let t=new URL(e,window.location.origin);for(let[o,n]of IS())t.searchParams.set(o,n);return qc(t)}function NS(e){let t=new URL(e,window.location.origin);for(let o of UZ)t.searchParams.delete(o);return qc(t)}function AS(e){window.parent!==window&&window.parent.postMessage(e,"*")}function rV(e){Qi&&(AS({type:oV?"spacepress:route":"spacepress:ready",route:e}),oV=!0)}function iV(e){Qi&&AS({type:"spacepress:title",title:e})}function sV(e){Qi&&AS({type:"spacepress:dirty",dirty:e})}function aV(e){Qi=e.embed===!0,Qi&&(document.documentElement.classList.add("is-embedded"),tV(eV(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=eV(n);i&&tV(i,r)}))}var UZ,QF,Qi,PS,TS,oV,ri=a(()=>{"use strict";JF();UZ=["embed","theme"],QF=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],Qi=!1,TS=new Set;oV=!1});function lV(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function $Z(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function dV(e){let t=lV();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=$Z(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}cV=t}function Mp(){return cV??lV()}var cV,Op=a(()=>{"use strict"});function OS(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function fV(e){try{return decodeURIComponent(e)}catch{return e}}function YZ(e,t){let o=OS(fV(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function KZ(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=Mp();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function mV(e){return KZ().some(t=>YZ(e,t))}function DS(e){return e&&typeof e=="object"?e:{}}function Dp(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>GZ||!t.startsWith("/")||t.startsWith("//")||pV.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(qZ.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return uV.test(o)||uV.test(n)||pV.test(n)||mV(OS(n))?null:t}function XZ(e){let t=new URLSearchParams(e),o=Dp(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return Dp(r.searchParams.get("return"))}catch{return null}return null}function ZZ(){return Dp(DS(window.history.state)[MS])}function Jh(e,t=Yc){return t?{...DS(e),[MS]:t}:e}function JZ(e=Yc){if(e)try{let t=window.history.state;if(DS(t)[MS]===e)return;window.history.replaceState(Jh(t,e),"")}catch{}}function gV(e={}){if(jn()){Yc=null;return}let t=Dp(e.return_path)??XZ(window.location.search);if(t){Yc=t,JZ(t);return}Yc=ZZ()}function aa(){return Yc}function LS(e,t){let o=e??"/",n=Dp(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=OS(fV(i.pathname));return mV(s)?o:i.href}catch{return o}}function FS(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),qc(t)):e}var MS,GZ,pV,qZ,uV,Yc,Lp=a(()=>{"use strict";ri();Op();MS="spAdminReturnPath",GZ=1024,pV=/[\\\x00-\x20\x7f]/,qZ=/%(?![0-9a-fA-F]{2})/,uV=/(?:^|\/)\.\.(?:\/|$)/,Yc=null});function _J(e){return $S.add(e),()=>$S.delete(e)}function ib(){return(0,DV.useSyncExternalStore)(_J,()=>ns)}function Vp(e){ns&&window.parent.postMessage({type:"spacepress:navigate",action:e},ns.origin)}function GS(e){ns&&window.parent.postMessage({type:"spacepress:editor",active:e},ns.origin)}function LV(e){if(!jn()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){ns={origin:o.origin,compact:n.compact};for(let r of $S)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&ns?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),ns=void 0}}var DV,ns,$S,qS=a(()=>{"use strict";DV=c(P(),1);ri();$S=new Set});var Hp=Ze((oLe,zV)=>{"use strict";zV.exports=window.wp.hooks});var rs=Ze((lLe,$V)=>{"use strict";$V.exports=window.wp.editor});var qV=Ze((dLe,GV)=>{"use strict";GV.exports=window.wp.mediaUtils});var YV=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as jJ,viewToQuery as zJ}from"@spacepress-admin/admin-toolkit";function UJ(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function qJ({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,lb.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,Xo.useState)(e),f=(0,db.useRegistry)(),{record:u,hasResolved:g}=(0,fa.useEntityRecord)("root","postType",t),h=(0,db.useSelect)(O=>O(fa.store).canUser("create",{kind:"postType",name:t}),[t]),[b,v]=(0,Xo.useState)();(0,Xo.useEffect)(()=>{if(g&&!b){let O=u?.default_view??KV;v({...O,type:"pickerGrid",layout:{}})}},[u?.default_view,g,b]);let m=(0,Xo.useMemo)(()=>b?zJ(b,t):{},[t,b]),x=(0,Xo.useMemo)(()=>({...m,...o}),[m,o]),{isLoading:y,fields:C}=s({postType:t}),{records:w,totalItems:_,totalPages:R,hasResolved:k}=$J("postType",t,x,{enabled:g&&!!b}),E=(0,Xo.useMemo)(()=>[{id:"select",label:(0,lb.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let O={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},W=await f.resolveSelect(fa.store).getEntityRecords("postType",t,O),A=r?W:W?.[0];A&&n(A)},supportsBulk:!!r}],[r,n,f,d,t,o]),N=(0,Xo.useCallback)(O=>{g&&v(O)},[v,g]);return(0,is.jsxs)(is.Fragment,{children:[h&&u&&"import_handler"in u&&(0,is.jsx)(XV.DropZone,{onFilesDrop:O=>{let M=O,W=o?.media_type;if(W){let A=Array.isArray(W)?W:W.split(",");M=O.filter(F=>A.some(I=>F.type===I||F.type.startsWith(I.replace("*",""))))}M.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(A=>{UJ(A)&&A.default(f,M)}).catch(A=>{console.error("Error loading import handler:",A)})},label:(0,lb.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,is.jsx)(l,{data:w??[],fields:C,view:b??KV,actions:E,defaultLayouts:{pickerGrid:{}},onChangeView:N,isLoading:!g||!k||y,paginationInfo:{totalItems:_??0,totalPages:R??0},selection:d,onChangeSelection:p,getItemId:GJ,itemListLabel:i})]})}var Xo,fa,lb,XV,db,is,WJ,$J,GJ,KV,YJ,ZV,JV=a(()=>{"use strict";Xo=c(P(),1),fa=c(Zt(),1),lb=c($e(),1),XV=c(Nt(),1),db=c(Ue(),1);YV();is=c(S(),1);WJ=jJ(fa.privateApis),$J=WJ.useEntityRecordsWithPermissions,GJ=e=>e.id.toString(),KV={type:"pickerGrid",page:1,search:""};YJ=(0,Xo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,is.jsx)(qJ,{...n,usePostFields:e,DataViewsPicker:t})}}}),ZV=YJ});var QV=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function nR({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,pb.useState)(!1),l=(0,rH.useRegistry)(),d=(0,pb.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,_r.jsxs)(_r.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,_r.jsx)(Qc.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Bp.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,_r.jsx)(Qc.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let f=p.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:g})=>g(l,u)).catch(g=>{let h=g instanceof Error&&g.message?g.message:(0,Bp.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(iH.store).createErrorNotice(h,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,_r.jsx)(Qc.Button,{icon:b1,onClick:p,children:(0,Bp.__)("Upload","spacepress-admin")})}),children:(0,_r.jsx)(tH.Suspense,{fallback:null,children:(0,_r.jsx)(ZV,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map(eH):eH(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,Bp.__)("Media list","spacepress-admin")})})})]})}var tH,oH,Qc,pb,nH,Bp,rH,iH,_r,KJ,eH,ub=a(()=>{"use strict";tH=c(P(),1),oH=c(Hp(),1),Qc=c(Nt(),1),pb=c(xe(),1),nH=c(qV(),1),Bp=c($e(),1);et();rH=c(Ue(),1),iH=c(_p(),1);JV();QV();_r=c(S(),1),KJ=e=>({...(0,nH.transformAttachment)(e),type:e.media_type}),eH=e=>KJ(e);(0,oH.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>nR,10)});import{useEntityValidity as XJ}from"@spacepress-admin/admin-toolkit";import{useParams as sH}from"@wordpress/route";function ZJ(){let e=sH({from:"/collections/$collection/$slug",shouldThrow:!1}),t=sH({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,el.useSelect)(i=>{let s=i(jp.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,ma.jsx)(Sr.Suspense,{fallback:null,children:(0,ma.jsx)(QJ,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function JJ({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:f,collectionSpec:u,defaults:g,fromNative:h,toNative:b,useLoad:v,object:m,map:x}=r,[y]=(0,Sr.useState)(()=>new i),{setIsEntityValid:C}=XJ(),{lockPostSaving:w,unlockPostSaving:_,lockPostAutosaving:R,unlockPostAutosaving:k}=(0,el.useDispatch)(jp.store),E=v(()=>u(e),[e]),{base:N,edited:O,pending:M}=(0,el.useSelect)(B=>{let L=B(rR.store);return{base:L.getEntityRecord("postType",t,o),edited:L.getEditedEntityRecord("postType",t,o),pending:L.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:W}=(0,el.useDispatch)(rR.store),{record:A,values:F,omit:I}=(0,Sr.useMemo)(()=>{let B=N&&O&&{...O,meta:{...x(m(N).meta??{}),...x(m(O).meta??{})}},L=E.kind==="ready"&&B?h(E.value,B):void 0;if(!n&&E.kind==="ready"&&L){let{role:K}=f(),$=g(E.value.columns,H=>p(H.create,K)),Q=h(E.value,M??{});for(let[H,U]of Object.entries($))L[H]==null&&!(H in Q)&&(L[H]=U)}let V=E.kind==="ready"?[E.value.primaryKey,E.value.title??"",E.value.content??"",E.value.slug??"","status","publishedAt"]:[];return{record:B,values:L,omit:V}},[E,N,O,M,n,p,f,g,h,x,m]),D=l(E.kind==="ready"&&F?{fields:E.value.columns,values:F,objects:y,omit:I,editing:n}:void 0),G=D.valid;return(0,Sr.useEffect)(()=>{let B=`spacepress-fields:${e}/${o}`;return C(G),G||(w(B),R(B)),()=>{_(B),k(B),C(!0)}},[G,e,o,C,w,_,R,k]),A?(0,ma.jsx)(jp.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:E.kind!=="ready"?(0,ma.jsx)(d,{state:E}):(0,ma.jsx)(s,{fields:E.value.columns,editing:n,values:F??{},objects:y,jsonDrafts:D,omit:I,onChange:(B,L)=>{let V=b(E.value,{[B]:L});W("postType",t,o,{...V,...V.meta?{meta:{...x(m(M??{}).meta??{}),...m(V.meta??{})}}:{}})}})}):null}var Sr,aH,jp,el,rR,ma,QJ,cH=a(()=>{"use strict";Sr=c(P(),1),aH=c(X_(),1),jp=c(rs(),1),el=c(Ue(),1),rR=c(Zt(),1),ma=c(S(),1);QJ=(0,Sr.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,ma.jsx)(JJ,{...o,collection:n,schemaMod:e})}}});(0,aH.registerPlugin)("spacepress-admin-content-fields",{render:ZJ})});import{unlock as eQ}from"@spacepress-admin/admin-toolkit";var lH,dH=a(()=>{"use strict";lH=c(Hp(),1);(0,lH.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=eQ(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});var Rr=a(()=>{"use strict"});var oQ,PLe,ILe,ss=a(()=>{"use strict";Rr();oQ=new Map([["published","publish"],["scheduled","future"]]),PLe=new Map([...oQ].map(([e,t])=>[t,e])),ILe=16*1024*1024});var fH,nQ,ai=a(()=>{"use strict";fH=c(S(),1),nQ=c(P(),1)});var mH,ga,DLe,LLe,as=a(()=>{"use strict";mH=c(S(),1),ga=c(P(),1);ss();ai();DLe=(0,ga.createContext)(null),LLe=(0,ga.createContext)(null)});function Lt(e,t="default",o){return{...rQ[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",o].filter(Boolean).join(" ")}}var rQ,_n=a(()=>{"use strict";rQ={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var gH,hH,BLe,sR=a(()=>{"use strict";gH=c(S(),1),hH=c(P(),1);_n();BLe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var bH,xH,aR=a(()=>{"use strict";bH=c(P(),1),xH=(0,bH.createContext)(null)});var lR,hb,yH=a(()=>{"use strict";lR=c(S(),1),hb=c(P(),1);_n();ss();Rr();as();aR();ai()});var wH,ha,pR=a(()=>{"use strict";wH=c(S(),1),ha=c(P(),1);_n();Rr();as();sR();aR();yH();ai()});function uR(e,t){return t?t.kind==="text"?ci(e).trim()?[ci(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(o=>uR(o,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([o,n])=>uR(e[o],n)):[]:[]}function vH(e,t,o,n){let r=e.map(s=>({title:s.some(l=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[l]?.label??"")),text:s.flatMap(l=>uR(o[l],t[l])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r[0];return{title:i?.text??`Section ${n+1}`,summary:r.find(s=>s!==i)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function dQ({path:e,field:t,value:o,...n}){let{onChange:r,createItem:i,activePath:s}=n,l=Array.isArray(o)?o:[],d=t.item??{kind:"text"},p=u=>{let g=l.slice();u(g),r(e,g)},f=(u,g)=>p(h=>h.splice(g,0,...h.splice(u,1)));return(0,Se.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Se.jsx)("legend",{children:t.label}),l.map((u,g)=>{let h=`${e}.${g}`,b=`${t.label??"Item"} ${g+1}`,v=s===h||s?.startsWith(h+".");return(0,Se.jsxs)("div",{className:"sp-ui-content-item","data-active":v||void 0,children:[(0,Se.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Se.jsx)("span",{children:g+1}),(0,Se.jsx)(ze,{...Lt("ghost","compact"),icon:xc,label:`Move ${b} up`,disabled:g===0,onClick:()=>f(g,g-1)}),(0,Se.jsx)(ze,{...Lt("ghost","compact"),icon:bc,label:`Move ${b} down`,disabled:g===l.length-1,onClick:()=>f(g,g+1)}),(0,Se.jsx)(ze,{...Lt("ghost","compact"),icon:Od,label:`Duplicate ${b}`,onClick:()=>p(m=>m.splice(g+1,0,structuredClone(u)))}),(0,Se.jsx)(ze,{...Lt("ghost","compact"),icon:m1,label:`Remove ${b}`,disabled:l.length<=(t.minItems??0),onClick:()=>p(m=>m.splice(g,1))})]}),(0,Se.jsx)(fR,{...n,path:h,field:{...d,label:d.label||b},value:u,hideLabel:d.kind!=="object",required:!0})]},g)}),(0,Se.jsxs)(go,{...Lt("secondary","compact"),onClick:()=>p(u=>u.push(i(d))),children:[(0,Se.jsx)(go.Icon,{icon:Q0})," Add"]})]})}function fR({path:e,field:t,value:o,required:n,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:l,activePath:d}=i,p=t.label||e,f={label:p,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Se.jsx)(dQ,{...i,path:e,field:t,value:o});case"object":return(0,Se.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":p,children:Object.entries(t.fields??{}).map(([u,g])=>(0,Se.jsx)(fR,{...i,path:`${e}.${u}`,field:{...g,label:g.label||u},value:o?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,Se.jsx)(Y_,{label:p,checked:!!o,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(b=>({label:b,value:b})),g=n?u:[{label:"Not set",value:null},...u],h=ci(o)||(n?t.options?.[0]:null)||null;return(0,Se.jsx)(jD,{...f,items:g,value:g.find(b=>b.value===h)??null,onValueChange:b=>s(e,b?.value??void 0)})}case"media":return(0,Se.jsxs)("div",{className:"sp-ui-content-media",children:[l({value:ci(o),label:p,onSelect:u=>s(e,u)}),(0,Se.jsx)(xp,{...f,label:`${p} address`,value:ci(o),onValueChange:u=>s(e,u)})]});case"number":return(0,Se.jsx)(xp,{...f,type:"number",value:ci(o),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,Se.jsx)(xp,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:ci(o),onValueChange:u=>s(e,u)});default:return(0,Se.jsx)(K_,{...f,rows:1,value:ci(o),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function pQ({keys:e,label:t,values:o,onChange:n,activePath:r}){let i=(0,Oo.useId)();return(0,Se.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Se.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,Se.jsx)(Hn,{role:"group","aria-labelledby":i,children:(0,Se.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,l)=>(0,Se.jsx)("textarea",{rows:1,value:ci(o[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${l+1} of ${e.length}`,onChange:d=>n(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function uQ({keys:e,fields:t,values:o,required:n,...r}){let i=e.filter(l=>t[l]?.kind==="text"&&!/ alt$/i.test(t[l]?.label??"")),s=i.length>1;return(0,Se.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Se.jsx)(pQ,{...r,keys:i,values:o,label:t[i[0]]?.label??"Text"}),e.filter(l=>t[l]&&!(s&&i.includes(l))).map(l=>(0,Se.jsx)(fR,{...r,path:l,field:t[l],value:o[l],required:n?.includes(l)},l))]})}function _H({fields:e,sections:t,required:o,values:n,active:r,onChange:i,onReveal:s,createItem:l,renderMedia:d}){let p=(0,Oo.useMemo)(()=>{let R=(t??[]).map(N=>N.map(O=>O.filter(M=>e[M])).filter(O=>O.length)).filter(N=>N.length),k=new Set(R.flat(2)),E=Object.keys(e).filter(N=>!k.has(N)).map(N=>[N]);return E.length?[...R,E]:R},[e,t]),[f,u]=(0,Oo.useState)(null),[g,h]=(0,Oo.useState)(""),b=(0,Oo.useRef)(null),v=(0,Oo.useRef)(null),m=p.length<2,x=m?0:f;if((0,Oo.useEffect)(()=>{let R=r?.path;if(!R)return;let k=p.findIndex(E=>E.flat().includes(lQ(R)));k>=0&&u(k)},[r,p]),(0,Oo.useEffect)(()=>{r&&b.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[r,x]),(0,Oo.useEffect)(()=>{v.current&&(b.current?.querySelector(v.current)?.focus(),v.current=null)},[x]),!p.length)return null;let y={onChange:i,createItem:l,renderMedia:d,activePath:r?.path??void 0},C=(0,Se.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:r?.path===null&&"The text you selected is set in the page's code."});function w(R){u(R),s?.(p[R].flat())}if(x===null||!p[x]){let R=g.trim().toLowerCase(),k=p.map((E,N)=>({index:N,...vH(E,e,n,N)})).filter(E=>E.search.includes(R));return(0,Se.jsxs)("div",{ref:b,className:"sp-ui-content",children:[C,p.length>8&&(0,Se.jsx)(Th,{"aria-label":"Search page content",placeholder:"Search",value:g,onValueChange:h}),(0,Se.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:k.map(E=>(0,Se.jsx)("li",{children:(0,Se.jsxs)("button",{type:"button","data-section":E.index,onClick:()=>{v.current="h2",w(E.index)},children:[(0,Se.jsx)("span",{children:E.title}),E.summary&&(0,Se.jsx)("small",{children:E.summary})]})},E.index))}),!k.length&&(0,Se.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let _=p[x];return(0,Se.jsxs)("div",{ref:b,className:"sp-ui-content",children:[C,!m&&(0,Se.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Se.jsx)(ze,{...Lt("ghost","compact"),icon:Ws,label:"All sections",onClick:()=>{v.current=`[data-section="${x}"]`,u(null)}}),(0,Se.jsx)("h2",{tabIndex:-1,children:vH(_,e,n,x).title}),(0,Se.jsx)(ze,{...Lt("ghost","compact"),icon:xc,label:"Previous section",disabled:x===0,onClick:()=>w(x-1)}),(0,Se.jsx)(ze,{...Lt("ghost","compact"),icon:bc,label:"Next section",disabled:x===p.length-1,onClick:()=>w(x+1)})]}),(0,Se.jsx)("div",{className:"sp-ui-content-fields",children:_.map(R=>(0,Se.jsx)(uQ,{...y,keys:R,fields:e,values:n,required:o},R[0]))},x)]})}var Se,Oo,lQ,ci,SH=a(()=>{"use strict";Se=c(S(),1);wt();et();Oo=c(P(),1);_n();lQ=e=>e.split(".")[0],ci=e=>typeof e=="string"||typeof e=="number"?String(e):""});var mR,Wp,bb=a(()=>{"use strict";mR=c(S(),1),Wp=c(P(),1);_n();ss();Rr();sR();pR();as();ai()});var gR=a(()=>{"use strict";Rr()});var hR,$p,W3e,CH=a(()=>{"use strict";hR=c(S(),1),$p=c(P(),1);_n();gR();ss();Rr();as();ai();W3e=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var bR,_Q,xR=a(()=>{"use strict";bR=c(S(),1),_Q=c(P(),1);ss();Rr();bb();_n();gR();as();ai()});var yR,xb,kH=a(()=>{"use strict";yR=c(S(),1),xb=c(P(),1);_n();ss();Rr();bb();xR();as();ai()});var EH,TH=a(()=>{"use strict";EH=c(S(),1);_n();ai()});var PH,IH=a(()=>{"use strict";PH=c(S(),1);_n()});var NH=a(()=>{"use strict";Rr();ss();as();_n();pR();SH();bb();CH();kH();xR();TH();IH()});var ba=Ze((MFe,AH)=>{"use strict";AH.exports=window.wp.blockEditor});var yb,MH,wR,Cr,SQ,OH=a(()=>{"use strict";NH();yb=c(ba(),1),MH=c(Hp(),1),wR=c($e(),1);wt();Cr=c(S(),1),SQ=({value:e,onSelect:t})=>(0,Cr.jsxs)(Cr.Fragment,{children:[e&&(0,Cr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,Cr.jsx)(yb.MediaUploadCheck,{children:(0,Cr.jsx)(yb.MediaUpload,{allowedTypes:["image"],onSelect:o=>t(o.url),render:({open:o})=>(0,Cr.jsx)(go,{...Lt("secondary","compact"),onClick:o,children:e?(0,wR.__)("Replace image","spacepress-admin"):(0,wR.__)("Choose image","spacepress-admin")})})})]});(0,MH.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,Cr.jsx)(_H,{...t,renderMedia:SQ}))});function RQ(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill",t.getAttribute("fill")==="none"?"none":"currentColor");for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),n.append(i)}return n}function wb(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function VH(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return RQ(e,o);if(!FH.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=wb(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=VH(e,s);l&&r.append(l)}return r}function HH(e){return Array.from(e.attributes).filter(({name:t})=>CQ.test(t))}function DH(e,t,o=!0){let n=new Set,r=new Map;for(let d of t)for(let{name:p,value:f}of HH(d))p==="class"?d.classList.forEach(u=>n.add(u)):p.startsWith("data-")&&!e.hasAttribute(p)&&r.set(p,f);let i=Array.from(n).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,p)=>e.setAttribute(p,d)),o&&(e.dataset.spNested="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((d,p)=>e.removeAttribute(p)),delete e.dataset.spNested}}function vR(e,t){let o=[];for(let n=e.parentElement;n&&n!==t;n=n.parentElement)o.unshift(n);return o}function LH(e,t,o){let n=null,r;function i(){if(n&&e.contains(n))return;let l=e.querySelector(t);l&&(r?.(),n=l,r=o(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function _R(e,t,o){let n=e.ownerDocument,r=e.contains(n.activeElement)?n.activeElement:null,i=n.getSelection(),{anchorNode:s,anchorOffset:l=0,focusNode:d,focusOffset:p=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,o):t.insertBefore(e,o),r&&n.hasFocus()&&n.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,l,d,p)}function kQ(e,t){let{removeChild:o,insertBefore:n}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):o.call(this,r)},e.insertBefore=function(r,i){return n.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function EQ(e,t,o){let n=e.createElement("template");n.innerHTML=t;let r=n.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),l=new Set;for(let p=r[0].parentElement;p;p=p.parentElement)l.add(p);function d(p,f){for(let u of Array.from(p.childNodes))if(u===r[0])f.append(s);else if(l.has(u)){let g=u,h=e.createElement(FH.has(g.localName)?g.localName:"div");for(let{name:b,value:v}of HH(g))h.setAttribute(b,v);f.append(h),d(g,h)}else if(!o){let g=VH(e,u);g&&f.append(g)}}return d(n.content,i),{root:i,page:s}}function TQ(e,t,o,n){let r=e.ownerDocument,i=EQ(r,t,o);if(!i)return;let{root:s,page:l}=i,d=[l],p=s.querySelectorAll("h1[data-sp-title]"),f=p.length===1?p[0]:null,u=r.createElement("div");u.hidden=!0,f?f.replaceWith(u):l.before(u),d.push(u);let g=vR(u,s),h=vR(l,s),b=[];if(n)for(let w of s.querySelectorAll("[data-sp-image-field]")){let _=w.dataset.spImageField;if(!_||!Object.hasOwn(n.fields,_))continue;let R=r.createElement("span");R.style.display="contents",w.replaceWith(R),b.push({target:R,field:_,kind:n.fields[_],original:{src:w.getAttribute("src"),alt:w.getAttribute("alt")??"",className:w.className}}),d.push(R)}let v=new Set([s]);for(let w of d){v.add(w);for(let _ of vR(w,s))v.add(_)}for(let w of v)if(!d.includes(w))for(let _ of Array.from(w.children))v.has(_)||_.setAttribute("inert",""),_!==l&&_.setAttribute(_.contains(l)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let m=new Map,x=kQ(e,m);function y(w,_,R){return LH(e,w,k=>{let E=r.createComment("");k.before(E),m.set(k,E),_===l?_R(k,l,null):_R(k,_.parentNode,_);let N=DH(k,R.slice(-1));return()=>{N(),m.delete(k),e.contains(k)&&_R(k,e,E),E.remove()}})}let C=[y(".is-root-container",l,h),y(".editor-visual-editor__post-title-wrapper",u,g)];return f&&C.push(LH(e,".editor-visual-editor__post-title-wrapper > h1",w=>DH(w,[f],!1))),n&&n.mount(b),()=>{C.forEach(w=>w()),x(),s.remove()}}function IQ(e){let{documentElement:t,body:o,defaultView:n}=e,r=i=>{let s=n?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(o)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function vb(e,t,o,n=!1,r){let i=SR(e,o);return i?.render(t,n,r),i?.dispose}function SR(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(m,x=!1,y){i=()=>{n?.();let C=m?TQ(e,m,x,y):void 0,w=IQ(o);n=()=>{w(),C?.()}},d()}let l=!1;function d(){r||l||(i?.(),i=void 0)}function p(){r--,d()}function f(m){l=m.type==="compositionstart",l||setTimeout(d)}o.addEventListener("compositionstart",f),o.addEventListener("compositionend",f);let u=o.createElement("style");u.textContent=PQ+`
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
		.is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas) [data-sp-edit] { cursor: text }
		.is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas) [data-sp-edit]:is(:focus-visible, :hover) {
			outline: 2px solid AccentColor;
			outline-offset: 3px;
			border-radius: 3px;
		}
		.is-root-container [data-sp-revealed] {
			outline: 2px solid AccentColor;
			outline-offset: 4px;
			border-radius: 3px;
		}
	`,o.head.append(u);let g=t.map(m=>{let x=o.createElement("link");return x.rel="stylesheet",x.href=m,x.onload=x.onerror=p,o.head.append(x),x}),h=t.length>0&&!e.classList.contains("spacepress-app");h&&e.classList.add("spacepress-app");function b(){o.removeEventListener("compositionstart",f),o.removeEventListener("compositionend",f),i=void 0,n?.(),u.remove(),h&&e.classList.remove("spacepress-app");for(let m of g)m.onload=m.onerror=null,m.remove()}function v(m,x){return m===e&&x.length===t.length&&x.every((y,C)=>y===t[C])}return{matches:v,render:s,dispose:b}}function _b(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var FH,CQ,PQ,Sb=a(()=>{"use strict";FH=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));CQ=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;PQ=`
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
`});function CR(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Gp(e){return CR(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function NQ(e){return CR(e)?Gp({...Gp(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function jH({postType:e,postId:t,slot:o,interact:n}){let r=(0,Eb.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:f,writable:u,loaded:g}=(0,Eb.useSelect)(m=>{let x=m(Rb.store),y=x.getEntityRecord("postType",e,t),C=x.getEntityRecordEdits("postType",e,t)?.meta,w=y&&"meta"in y&&CR(y.meta)?y.meta:void 0,_=C&&Object.hasOwn(C,i)?C[i]:w?.[i],R=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!w,value:_,attachment:R,writable:!!w&&Object.hasOwn(w,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),h=g?s==="media"?NQ(f):Gp(p):Gp(d),b=wb(h.src),v=b&&(0,kb.jsx)("img",{className:d.className,src:b,alt:h.alt??"",width:h.width,height:h.height});return!u||n?(0,RR.createPortal)(v,l):(0,kb.jsx)(nR,{allowedTypes:["image"],render:({open:m})=>(0,RR.createPortal)((0,kb.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:m,"aria-label":b?(0,Cb.__)("Replace image","spacepress-admin"):(0,Cb.__)("Add image","spacepress-admin"),children:v||(0,Cb.__)("Add image","spacepress-admin")}),l),onSelect:m=>{let x=Array.isArray(m)?m[0]:m;if(!x||x.media_type!=="image"||!wb(x.url))return;let y=r.select(BH.store),C=r.select(Rb.store);if(!l.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||C.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let w=C.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:R}=Gp(x.media_details),k=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof R=="number"&&{height:R}};r.dispatch(Rb.store).editEntityRecord("postType",e,t,{meta:{...w,[i]:k}})}})}var RR,Eb,Rb,BH,Cb,kb,zH=a(()=>{"use strict";RR=c(xe(),1),Eb=c(Ue(),1),Rb=c(Zt(),1),BH=c(rs(),1),Cb=c($e(),1);ub();Sb();kb=c(S(),1)});import{speak as $H}from"@wordpress/a11y";function kR(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function UH(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!kR(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function AQ({target:e,source:t,position:o,finish:n}){let r=(0,Sn.useSelect)(kr.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,Sn.useDispatch)(kr.store),{setIsInserterOpened:p}=(0,Sn.useDispatch)(Tb.store),f=(0,Sn.useSelect)(v=>UH(v(kr.store),e,t,o),[e,t,o]);if(!f)return null;function u(){let v=UH(r,e,t,o);v&&(n(),t?(l([t],r.getBlockRootClientId(t),v.root,v.index),d(t),$H((0,Yt.__)("Block moved.","spacepress-admin"))):p({rootClientId:v.root,insertionIndex:v.index}))}let g=()=>void s(f.root,f.marker),h=()=>void i(),b={before:t?(0,Yt.__)("Move before","spacepress-admin"):(0,Yt.__)("Insert before","spacepress-admin"),inside:t?(0,Yt.__)("Move inside","spacepress-admin"):(0,Yt.__)("Insert inside","spacepress-admin"),after:t?(0,Yt.__)("Move after","spacepress-admin"):(0,Yt.__)("Insert after","spacepress-admin")};return(0,oo.jsx)(Wn.MenuItem,{icon:{before:xc,inside:P0,after:bc}[o],onFocus:g,onBlur:h,onMouseEnter:g,onMouseLeave:h,onClick:u,children:b[o]})}function WH({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,Sn.useDispatch)(kr.store),i=(0,Sn.useSelect)(d=>d(kr.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,ol.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,oo.jsxs)(Wn.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Yt.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,oo.jsx)(kr.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function GH(){let[e,t]=(0,ol.useState)(null),[o,n]=(0,ol.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,Sn.useDispatch)(kr.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,Sn.useDispatch)(Tb.store),d=(0,Sn.useSelect)(x=>x(Tb.store).isInserterOpened(),[]),{target:p,parent:f,children:u,canMove:g,validSource:h}=(0,Sn.useSelect)(x=>{let y=x(kr.store),C=y.getSelectedBlockClientId(),w=R=>y.getBlockEditingMode(R)!=="disabled",_=C&&w(C)?C:null;return{target:_,parent:_&&y.getBlockParents(_,!0).find(w),children:_&&o&&!y.areInnerBlocksControlled(_)?y.getBlockOrder(_):null,canMove:o&&_&&kR(y,_),validSource:!e||kR(y,e)}},[e,o]);(0,ol.useEffect)(()=>{h?e&&p&&p!==e&&n(!0):t(null)},[e,p,h]);function b(){i(),n(!1)}function v(){t(null),b()}function m(x){b(),r(x)}return(0,oo.jsx)(Wn.DropdownMenu,{label:e?(0,Yt.__)("Place block","spacepress-admin"):(0,Yt.__)("Block placement","spacepress-admin"),text:e?(0,Yt.__)("Place","spacepress-admin"):void 0,icon:Hg,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:x=>{if(!x)return b();d&&l(!1),n(!0)},children:()=>(0,oo.jsxs)(oo.Fragment,{children:[p&&p!==e&&(0,oo.jsxs)(Wn.MenuGroup,{children:[["before","inside","after"].map(x=>(0,oo.jsx)(AQ,{target:p,source:e,position:x,finish:v},x)),!e&&g&&(0,oo.jsx)(Wn.MenuItem,{icon:Hg,info:(0,Yt.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),$H((0,Yt.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Yt.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,oo.jsx)(Wn.MenuItem,{onClick:()=>{v(),r(e)},children:(0,Yt.__)("Cancel move","spacepress-admin")}),(0,oo.jsxs)(Wn.MenuGroup,{label:(0,Yt.__)("Select","spacepress-admin"),children:[f&&(0,oo.jsx)(WH,{id:f,choose:m}),u?.map((x,y)=>(0,oo.jsx)(WH,{id:x,index:y,choose:m},x)),(0,oo.jsx)(Wn.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Yt.__)("Open List View","spacepress-admin")})]})]})})}var ol,kr,Wn,Sn,Tb,Yt,oo,qH=a(()=>{"use strict";ol=c(P(),1),kr=c(ba(),1),Wn=c(Nt(),1),Sn=c(Ue(),1),Tb=c(rs(),1),Yt=c($e(),1);et();oo=c(S(),1)});var Pb=Ze((UFe,YH)=>{"use strict";YH.exports=window.wp.blocks});function MQ(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function KH({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,nl.useState)(null),[s,l]=(0,nl.useState)(null),d=(0,rl.useSelect)(Ib.store),{selectBlock:p,duplicateBlocks:f,mergeBlocks:u}=(0,rl.useDispatch)(Ib.store),{setIsListViewOpened:g}=(0,rl.useDispatch)(ER.store),{order:h,current:b,multiple:v,canDuplicate:m,listOpen:x}=(0,rl.useSelect)(w=>{let _=w(Ib.store),R=_.getBlockOrder(),k=_.getSelectedBlockClientId(),N=[k&&_.getBlockHierarchyRootClientId(k),s,R[o??0],R[0]].find(M=>M!=null&&R.includes(M)),O=N&&_.getBlockName(N);return{order:R,current:N,multiple:_.hasMultiSelection(),canDuplicate:O&&_.getBlockEditingMode(N)==="default"&&(0,Nb.hasBlockSupport)(O,"multiple",!0)&&_.canInsertBlockType(O,""),listOpen:w(ER.store).isListViewOpened()}},[s,o]),y=(r??t)&&!v;if((0,nl.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,nl.useLayoutEffect)(()=>{if(!y||!b)return;let w=e.ownerDocument,_=w.createElement("style"),R='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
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
			`),w.head.append(_),e.dataset.spFocus=t?"deck":"section";let k=E=>{if(E.defaultPrevented||E.isComposing||E.key!=="Backspace"&&E.key!=="Delete")return;let N=E.key==="Backspace",O=N?-1:1;if(!d.getAdjacentBlockClientId(b,O))return;let M=MQ(w,N);if(!M||M!==b&&d.getBlockRootClientId(M)!==b)return;let W=M!==b&&d.getAdjacentBlockClientId(M,O);if(W&&N)return;E.preventDefault();let A=d.getBlockName(M);W&&A&&d.canRemoveBlock(M)&&d.canRemoveBlock(W)&&(0,Nb.getBlockType)(A)?.merge&&u(M,W)};return e.addEventListener("keydown",k,!0),w.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",k,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+R)?.scrollIntoView({block:"center"})}},[e,b,y,t,d,u]),!b||h.length<2&&!y&&!t)return null;let C=h.indexOf(b);return(0,Rn.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Rn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:k0,label:t?(0,Er.__)("Focus slide","spacepress-admin"):(0,Er.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:v,onClick:()=>i(!y)}),y&&(0,Rn.jsxs)(Rn.Fragment,{children:[(0,Rn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Ws,label:t?(0,Er.__)("Previous slide","spacepress-admin"):(0,Er.__)("Previous section","spacepress-admin"),disabled:C===0,onClick:()=>void p(h[C-1],null)}),(0,Rn.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,Er.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void g(!x),children:(0,Rn.jsxs)("span",{"aria-live":"polite",children:[C+1," / ",h.length]})}),(0,Rn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Nd,label:t?(0,Er.__)("Next slide","spacepress-admin"):(0,Er.__)("Next section","spacepress-admin"),disabled:C===h.length-1,onClick:()=>void p(h[C+1],null)}),n&&m&&(0,Rn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Z0,label:t?(0,Er.__)("Duplicate slide","spacepress-admin"):(0,Er.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([b])})]})]})}var nl,Ib,Nb,rl,ER,Er,Rn,XH=a(()=>{"use strict";nl=c(P(),1),Ib=c(ba(),1),Nb=c(Pb(),1),rl=c(Ue(),1),ER=c(rs(),1),Er=c($e(),1);et();wt();Rn=c(S(),1)});function ZH(e,t,o,n){let[r,i]=(0,xa.useState)("design"),[s,l]=(0,xa.useState)(!1);(0,xa.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=t==="sp_tsx_page",p=d?"content":s?"interact":r;function f(u){u!=="interact"&&i(u),l(u==="interact")}return(0,xa.useLayoutEffect)(()=>{if(!e||n)return;e.dataset.spEditorMode=p;let u=d?e.ownerDocument.createElement("style"):null;return u&&(u.textContent=`
				.editor-visual-editor__post-title-wrapper { display: none !important; }
				body.editor-styles-wrapper .is-root-container,
				body.editor-styles-wrapper .is-root-container > .sp-inline-block {
					max-width: none !important;
					padding: 0;
					margin: 0;
				}
			`,e.ownerDocument.head.append(u)),()=>{u?.remove(),delete e.dataset.spEditorMode}},[e,n,p,d]),{mode:p,fixed:d,choose:f,exit:()=>l(!1)}}function JH({mode:e,choose:t}){let o={content:{icon:g1,title:(0,li.__)("Content","spacepress-admin"),info:(0,li.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Hi,title:(0,li.__)("Design","spacepress-admin"),info:(0,li.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:K0,title:(0,li.__)("Interact","spacepress-admin"),info:(0,li.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,il.jsx)(cs.DropdownMenu,{label:(0,li.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:Us,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,il.jsx)(cs.MenuGroup,{children:["content","design","interact"].map(r=>(0,il.jsx)(cs.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function QH({body:e,exit:t}){return(0,xa.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,il.jsx)("div",{className:"spacepress-interact-exit",children:(0,il.jsx)(cs.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,li.__)("Back to editing","spacepress-admin")})})}var xa,cs,li,il,TR=a(()=>{"use strict";xa=c(P(),1),cs=c(Nt(),1),li=c($e(),1);et();il=c(S(),1)});function PR(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function nB(e,t){return t.isValid&&PR(e,t.clientId)&&(0,Do.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>nB(e,o))}function eB(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>PR(e,i)))return{};let n=new Set(t.filter(i=>(0,Do.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,Do.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&nB(e,s)&&e.getBlockParents(i).every(l=>PR(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function tB(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,Do.createBlock)(e,n)}function rB(e){let[t,o]=(0,ya.useState)(!1),[n]=(0,ya.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,Wt.jsxs)(Wt.Fragment,{children:[(0,Wt.jsx)(ze,{variant:"minimal",tone:"neutral",icon:vc,label:(0,di.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,Wt.jsx)(OQ,{names:n,...e,close:()=>o(!1)})]}):null}function OQ({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,ya.useState)(""),[s,l]=(0,ya.useState)(),d=(0,qp.useSelect)(sl.store),{insertBlocks:p}=(0,qp.useDispatch)(sl.store),f=(0,qp.useSelect)(m=>eB(m(sl.store),e),[e]),u=Object.entries(f).flatMap(([m,x])=>{let y=(0,Do.getBlockType)(m);if(!y)return[];let C=x&&(Do.getBlockLabel??Do.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),w=y.title;return[w,C].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:m,title:w,label:C,block:x}]:[]}),g=u.find(m=>m.name===s)??u[0],h=(0,ya.useMemo)(()=>g&&tB(g.name,g.block),[g?.name,g?.block]),b=(0,oB.useRefEffect)(m=>_b(m,".block-editor-block-preview__content iframe",x=>vb(x,t,o,!0)),[t,o]);function v(){let m=eB(d,e);if(!g||!Object.hasOwn(m,g.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),C=tB(g.name,m[g.name]);n(),p([(0,Do.cloneSanitizedBlock)(C)],x,y,!0,null)}return(0,Wt.jsx)(al.Modal,{title:(0,di.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,Wt.jsxs)("div",{className:"spacepress-components",children:[(0,Wt.jsxs)("div",{className:"spacepress-components__browse",children:[(0,Wt.jsx)(al.SearchControl,{label:(0,di.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,Wt.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:m,title:x,label:y})=>(0,Wt.jsxs)("button",{type:"button","aria-pressed":g.name===m,onClick:()=>l(m),children:[x,y&&y!==x&&(0,Wt.jsx)("span",{children:y})]},m))})]}),h?(0,Wt.jsxs)("div",{className:"spacepress-components__detail",children:[(0,Wt.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,Wt.jsx)(sl.BlockPreview,{blocks:h},g.name)}),(0,Wt.jsx)(al.Button,{variant:"primary",onClick:v,children:(0,di.sprintf)((0,di.__)("Insert %s","spacepress-admin"),g.title)})]}):(0,Wt.jsx)("p",{role:"status",children:r?(0,di.__)("No matching components.","spacepress-admin"):(0,di.__)("No components can be inserted here.","spacepress-admin")})]})})}var ya,sl,Do,oB,al,qp,di,Wt,iB=a(()=>{"use strict";ya=c(P(),1),sl=c(ba(),1),Do=c(Pb(),1),oB=c(qr(),1);Sb();al=c(Nt(),1),qp=c(Ue(),1),di=c($e(),1);et();wt();Wt=c(S(),1)});import{unlock as DQ}from"@spacepress-admin/admin-toolkit";function aB({postId:e,current:t}){return(0,$n.jsx)(Pr.DropdownMenu,{icon:h0,label:(0,Tr.__)("Spacefast version history","spacepress-admin"),children:({onClose:o})=>(0,$n.jsx)(Pr.MenuGroup,{label:(0,Tr.sprintf)((0,Tr.__)("Current build %s","spacepress-admin"),t),children:(0,$n.jsx)(LQ,{postId:e,onClose:o})})})}function LQ({postId:e,onClose:t}){let[o,n]=(0,Yp.useState)(null),[r,i]=(0,Yp.useState)(!1),s=(0,Ab.useSelect)(d=>{let p=d(IR.store).getEditorSettings();return"disableVisualRevisions"in p&&!!p.disableVisualRevisions},[]),{setCurrentRevisionId:l}=DQ((0,Ab.useDispatch)(IR.store));return(0,Yp.useEffect)(()=>{let d=new AbortController;return(0,sB.default)({path:"/spacepress-admin/v1/page-canvas/"+e+"?history=1",signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?n(p):i(!0))}).catch(()=>{d.signal.aborted||i(!0)}),()=>d.abort()},[e]),r?(0,$n.jsx)(Pr.MenuItem,{disabled:!0,children:(0,Tr.__)("Could not load revisions.","spacepress-admin")}):o?o.length?(0,$n.jsx)($n.Fragment,{children:o.map(d=>(0,$n.jsx)(Pr.MenuItem,{disabled:s,info:d.versionId?(0,Tr.sprintf)((0,Tr.__)("Build %s","spacepress-admin"),d.versionId):(0,Tr.__)("Build unknown","spacepress-admin"),onClick:()=>{t(),l(d.id)},children:new Date(d.date).toLocaleString()},d.id))}):(0,$n.jsx)(Pr.MenuItem,{disabled:!0,children:(0,Tr.__)("No saved revisions yet.","spacepress-admin")}):(0,$n.jsx)(Pr.Spinner,{})}var Yp,sB,Pr,Ab,IR,Tr,$n,cB=a(()=>{"use strict";Yp=c(P(),1),sB=c(hl(),1),Pr=c(Nt(),1),Ab=c(Ue(),1),IR=c(rs(),1),Tr=c($e(),1);et();$n=c(S(),1)});import{errorMessage as FQ}from"@spacepress-admin/admin-toolkit";function dB({postId:e,postType:t}){let[o,n]=(0,wa.useState)(!1);return t!=="page"?null:(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Od,label:(0,Cn.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Kt.jsx)(VQ,{postId:e,close:()=>n(!1)},e)]})}function VQ({postId:e,close:t}){let[o,n]=(0,wa.useState)(""),[r,i]=(0,wa.useState)(""),[s,l]=(0,wa.useState)(!1),[d,p]=(0,wa.useState)(""),[f,u]=(0,wa.useState)("");async function g(){if(!(s||!o.trim())){l(!0),p("");try{let h=await(0,lB.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});u(h.edit)}catch(h){p(FQ(h,(0,Cn.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Kt.jsx)(Ir.Modal,{title:f?(0,Cn.__)("Draft created","spacepress-admin"):(0,Cn.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("p",{children:(0,Cn.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Kt.jsx)(Ir.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Cn.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Kt.jsxs)("form",{onSubmit:h=>{h.preventDefault(),g()},children:[(0,Kt.jsx)("p",{children:(0,Cn.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Kt.jsx)(Ir.Notice,{status:"error",isDismissible:!1,children:d}),(0,Kt.jsx)(Ir.TextControl,{label:(0,Cn.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Kt.jsx)(Ir.TextControl,{label:(0,Cn.__)("Slug","spacepress-admin"),disabled:s,help:(0,Cn.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Kt.jsx)(Ir.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,Cn.__)("Create draft","spacepress-admin")})]})})}var wa,lB,Ir,Cn,Kt,pB=a(()=>{"use strict";wa=c(P(),1),lB=c(hl(),1),Ir=c(Nt(),1);et();Cn=c($e(),1);wt();Kt=c(S(),1)});import{unlock as HQ}from"@spacepress-admin/admin-toolkit";function gB(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function uB(e,t){return gB(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function hB(e,t,o){let n=(0,ls.useSelect)(D=>D(ke).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,$t.useState)(null),[l,d]=(0,$t.useState)(null),[p,f]=(0,$t.useState)(!0),[u,g]=(0,$t.useState)(null),h=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:b,slug:v}=(0,ls.useSelect)(D=>{let G=h&&D(mB.store).getEntityRecord("postType",e,t);return{status:G&&"status"in G?G.status:void 0,slug:G&&"slug"in G?G.slug:void 0}},[h,e,t]),m=h&&u?.postId===t&&u.postType===e?u:null,x=(0,$t.useMemo)(()=>m?.styles.length?m.styles:r?.styles??jQ,[m,r]);(0,$t.useEffect)(()=>{if(!h)return;let D=new AbortController;return(0,fB.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:D.signal}).then(G=>{D.signal.aborted||g(G)}).catch(()=>{D.signal.aborted||g({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>D.abort()},[t,e,h,b,v]);let y=(0,$t.useRef)(null),C=(0,ls.useSelect)(D=>{if(r?.block==null||y.current===r)return null;let G=D(cl.store);return G.getCurrentPostType()!==e||String(G.getCurrentPostId())!==t?null:D(Mb.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:w}=(0,ls.useDispatch)(Mb.store),_=(0,ls.useSelect)(D=>{let G=D(Mb.store);return!o&&e==="sp_tsx_page"&&!G.hasSelectedBlock()?G.getBlockOrder()[0]??null:null},[o,e]),{enableComplementaryArea:R}=(0,ls.useDispatch)(BQ),k=(0,$t.useRef)(null);(0,$t.useEffect)(()=>{!_||k.current===t||(k.current=t,w(_,null),window.matchMedia("(min-width: 782px)").matches&&R("core","edit-post/block"))},[_,t,w,R]);let[E,N]=(0,$t.useState)([]),O=(0,$t.useRef)(void 0);(0,$t.useLayoutEffect)(()=>{if(N([]),!i||!p||!m&&!r){O.current?.dispose(),O.current=void 0;return}O.current?.matches(i,x)||(O.current?.dispose(),O.current=SR(i,x)),O.current?.render(m?.layout,!1,m?.imageFields?{fields:m.imageFields,mount:N}:void 0)},[i,r,m,p,x]);let M=(0,$t.useRef)(null),W=(0,$t.useRef)(null),A=(0,Ob.useRefEffect)(D=>()=>{O.current?.dispose(),O.current=void 0;let B=Array.from(D.querySelectorAll(".is-root-container > [data-block]")).findIndex(L=>L.matches(".is-selected, .has-child-selected"));W.current=B<0?null:B},[]),F=(0,Ob.useRefEffect)(D=>{if(!(!m&&!r))return _b(D,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',G=>{let B=p?vb(G,m?.layout,x):void 0,L=W.current??r?.block??null;M.current=L;let V=L===null?void 0:uB(G,L);return()=>{V?.(),B?.()}})},[p,r,m,x]),I=(0,Ob.useRefEffect)(D=>{let G=M.current;if(G!=null)return M.current=null,uB(D,G);if(r?.block==null||y.current===r)return;let B=()=>{y.current=r};return gB(D,()=>m&&C?D.querySelector('[data-block="'+C+'"]'):null,L=>{L.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),B(),C&&w(C,null)},B)},[r,m,C,w]);return{page:r,site:m,pageStyles:x,images:E,body:i,setBody:s,deck:l===r,styleRef:A,focusRef:I,revisionsRef:F,styled:p,setStyled:f}}function bB({page:e,site:t,pageStyles:o,styled:n,setStyled:r,body:i,deck:s,canvas:l,children:d}){function p(){if(jn()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(aa()??"/")}}return(0,Ro.jsxs)("nav",{className:"spacepress-page-navigation","data-sp-page-exit":e?"":void 0,"aria-label":(0,Db.__)("Page editing","spacepress-admin"),children:[e?(0,Ro.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Rd,label:(0,Db.__)("Back to page","spacepress-admin"),onClick:p}):d,i&&!l.fixed&&(0,Ro.jsx)(JH,{...l}),t?.layout||o.length?(0,Ro.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Tc,label:(0,Db.__)("Use page styles","spacepress-admin"),"aria-pressed":n,onClick:()=>r(!n)}):null,e&&i&&!l.fixed&&(0,Ro.jsx)(KH,{body:i,deck:s,initial:e.block,design:l.mode==="design"},e.postId),l.mode==="design"&&(0,Ro.jsxs)(Ro.Fragment,{children:[i&&(0,Ro.jsx)(rB,{layout:t?.layout,styles:o}),(0,Ro.jsx)(GH,{})]}),t?.canCopyPage&&(0,Ro.jsx)(dB,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Ro.jsx)(aB,{postId:t.postId,current:t.versionId},t.postId),(e?.history||l.fixed)&&(0,Ro.jsx)(cl.PostLastRevision,{})]})}var $t,fB,cl,Mb,ls,mB,Ob,Db,Ro,BQ,jQ,xB=a(()=>{"use strict";$t=c(P(),1),fB=c(hl(),1);Sb();qH();XH();TR();iB();cB();pB();wt();et();cl=c(rs(),1),Mb=c(ba(),1),ls=c(Ue(),1),mB=c(Zt(),1),Ob=c(qr(),1),Db=c($e(),1);Ko();ri();Lp();Ro=c(S(),1),{interfaceStore:BQ}=HQ(cl.privateApis);jQ=[]});var yB=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='cf195296ea']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","cf195296ea"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
  width: 100%;
  height: 100%;
  position: relative;
}

.spacepress-admin-site-editor[data-editor-mode="content"] .editor-document-tools__inserter-toggle {
  display: none !important;
}

.spacepress-admin-site-editor[data-fixed-page] .block-editor-block-inspector > .block-editor-block-card, .spacepress-admin-site-editor[data-fixed-page] .block-editor-block-contextual-toolbar {
  display: none;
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
  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) {
    grid-template: auto auto / auto 1fr auto;
    gap: 0;
    height: auto;
    padding: 4px;
    display: grid;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .editor-header__toolbar {
    grid-area: 1 / 1;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .editor-header__center {
    grid-area: 1 / 2;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .editor-header__settings {
    grid-area: 1 / 3;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .editor-header__back-button {
    grid-area: 2 / 1 / 3 / -1;
    min-width: 0;
    margin: 0;
    overflow-x: auto;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .spacepress-page-navigation {
    width: max-content;
    margin-inline: auto;
    padding: 4px;
  }
}

@media (width <= 1220px) and (width <= 450px) {
  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .editor-header__center {
    display: none;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .spacepress-page-navigation {
    gap: 0;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .spacepress-section-focus {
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
`)),document.head.appendChild(e)}});import{useNavigate as zQ,privateApis as UQ}from"@wordpress/route";import{unlock as WQ,useRouter as $Q}from"@spacepress-admin/admin-toolkit";function wB(e,t,o){let n=zQ(),r=$Q(),i=GQ(),s=(0,ds.useRef)(t?null:e??null);(0,ds.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,ds.useCallback)(f=>{n({to:o(f.postType,f.postId)})},[n,o]),d=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,ds.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var ds,GQ,vB=a(()=>{"use strict";ds=c(P(),1),{useCanGoBack:GQ}=WQ(UQ)});var SB=Ze((SVe,_B)=>{"use strict";_B.exports=window.wp.preferences});function qQ(){let e=(0,CB.useSelect)(t=>t(kB.store).get("core","showIconLabels"),[]);(0,RB.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var RB,CB,kB,EB,TB=a(()=>{"use strict";RB=c(P(),1),CB=c(Ue(),1),kB=c(SB(),1);EB=qQ});import{useNavigate as YQ}from"@wordpress/route";function NB(e,t,o){let n=YQ(),r=(0,Lb.useRef)(null),i=(0,PB.useSelect)(s=>{let l=s(IB.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,Lb.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var Lb,PB,IB,AB=a(()=>{"use strict";Lb=c(P(),1),PB=c(Ue(),1),IB=c(Zt(),1)});function DB(e,t){let o=(0,Fb.useSelect)(r=>{let i=r(OB.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!KQ.includes(i.code))return null;let s=r(NR.store).getNotices().find(l=>l.id==="editor-save"&&l.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:n}=(0,Fb.useDispatch)(NR.store);(0,MB.useEffect)(()=>{o&&n(o,{id:"editor-save"})},[o,n])}var MB,Fb,OB,NR,KQ,LB=a(()=>{"use strict";MB=c(P(),1),Fb=c(Ue(),1),OB=c(Zt(),1),NR=c(_p(),1),KQ=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as XQ,useLinkProps as ZQ}from"@wordpress/route";import{unlock as JQ,SiteIconBackButton as QQ}from"@spacepress-admin/admin-toolkit";function FB(){let{permalink:e,label:t}=(0,Kp.useSelect)(n=>{let r=n(pi.store),i=r.getCurrentPostType(),s=i?n(VB.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,vt.jsx)(pi.PluginMoreMenuItem,{icon:R0,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,ll.__)("View post","spacepress-admin")}):null}function ree({to:e}){let t=ib(),o=(0,ps.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,kn.useEffect)(()=>{if(t)return GS(!0),()=>GS(!1)},[t]),t?.compact?(0,vt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,ll.__)("Dashboard","spacepress-admin"),children:[(0,vt.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Rd,label:(0,ll.__)("Go back","spacepress-admin"),onClick:()=>Vp("admin")}),(0,vt.jsx)(pi.PluginMoreMenuItem,{icon:Gs,onClick:()=>Vp("palette"),children:(0,ll.__)("Search","spacepress-admin")}),o&&(0,vt.jsx)(FB,{})]}):(0,vt.jsxs)(vt.Fragment,{children:[!t&&(0,vt.jsx)(QQ,{to:e}),o&&(0,vt.jsx)(FB,{})]})}function iee(e,t,o){return e==="sp_tsx_page"?"/":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function see({settings:e,postType:t,postId:o,isPreview:n=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,o);EB(),NB(t,o,i),DB(t,o);let l=XQ(),d=(0,kn.useRef)(),p=(0,ps.useRefEffect)(I=>{I.inert=!0;function D(){r!==null&&l({to:s})}return I.parentElement?.addEventListener("click",D),()=>{I.parentElement?.removeEventListener("click",D),I.inert=!1}},[l,s,r]),{page:f,site:u,pageStyles:g,images:h,body:b,setBody:v,deck:m,styleRef:x,focusRef:y,revisionsRef:C,styled:w,setStyled:_}=hB(t,o,n),R=ZH(b,t,o,n),k=(0,ps.useMergeRefs)([x,y,n?p:null,d,v]),E=(0,kn.useRef)(null),N=ZQ({to:s}),O=(0,ps.usePrevious)(n)??n;(0,kn.useEffect)(()=>{n!==O&&(n?E.current?.focus():d.current?.focus())},[n,O]);let M=wB({postType:t,postId:o},n,i),W=(0,Kp.useSelect)(I=>I(pi.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:A}=(0,Kp.useDispatch)(pi.store);(0,kn.useLayoutEffect)(()=>{W&&A("post-only")},[W,A]);let F=(0,kn.useMemo)(()=>({...e,...M,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:R.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:R.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:R.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:n||R.mode==="interact"}),[e,n,M,R.mode]);return!t||!o?null:(0,vt.jsxs)("div",{ref:C,className:"spacepress-admin-site-editor","data-fixed-page":R.fixed||void 0,"data-editor-mode":R.mode,children:[(0,vt.jsxs)(eee,{postType:t,postId:o,settings:F,styles:e.styles,forceDisableBlockTools:n,contentRef:k,iframeProps:{tabIndex:n?-1:0},children:[!n&&(0,vt.jsx)(oee,{children:(0,vt.jsx)(bB,{canvas:R,page:f,site:u,pageStyles:g,body:b,deck:m,styled:w,setStyled:_,children:(0,vt.jsx)(ree,{to:iee(t,o,s)})})}),u&&h.map((I,D)=>(0,vt.jsx)(jH,{postId:o,postType:t,slot:I,interact:R.mode==="interact"},o+":"+D)),(0,vt.jsx)(nee,{})]}),R.mode==="interact"&&(0,vt.jsx)(QH,{body:b,exit:R.exit}),(0,vt.jsx)(tee,{isActive:!n}),n&&r!==null&&(0,vt.jsx)("a",{...N,className:q("spacepress-admin-site-editor__hyperlink",N.className),"aria-label":(0,ll.__)("Edit","spacepress-admin"),ref:E})]})}var kn,VB,Kp,pi,ll,ps,vt,eee,tee,oee,nee,aee,HB,BB=a(()=>{"use strict";ye();wt();et();qS();kn=c(P(),1),VB=c(Zt(),1),Kp=c(Ue(),1),pi=c(rs(),1),ll=c($e(),1),ps=c(qr(),1);ub();cH();dH();OH();zH();xB();TR();yB();vB();TB();AB();LB();vt=c(S(),1),{Editor:eee,FullscreenMode:tee,BackButton:oee,PreferencesModal:nee}=JQ(pi.privateApis);aee=(0,kn.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,vt.jsx)(see,{...r,entityEditorPath:o})}return{default:t(e(n))}}),HB=aee});function Xp({children:e}){return(0,jB.jsx)(So,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var jB,AR=a(()=>{"use strict";Xi();jB=c(S(),1)});import{unlock as cee}from"@spacepress-admin/admin-toolkit";function dee({settings:e,template:t,postType:o,postId:n}){let r=(0,Vb.useRef)(null);return(0,ui.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,ui.jsx)(Nr.BlockContextProvider,{value:{postId:n,postType:o},children:(0,ui.jsx)(lee,{value:t,settings:e,children:(0,ui.jsx)(Nr.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,ui.jsxs)(zB.Disabled,{children:[(0,ui.jsx)(Nr.__unstableEditorStyles,{styles:e.styles}),(0,ui.jsx)(Nr.BlockList,{renderAppender:!1})]})})})})})}var Vb,zB,Nr,ui,lee,pee,UB,WB=a(()=>{"use strict";Vb=c(P(),1),zB=c(Nt(),1),Nr=c(ba(),1);ub();ui=c(S(),1),{ExperimentalBlockEditorProvider:lee}=cee(Nr.privateApis);pee=(0,Vb.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(dee))}}),UB=pee});function MR({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,GB.jsx)("iframe",{src:t.toString(),title:(0,$B.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var $B,GB,qB=a(()=>{"use strict";$B=c($e(),1),GB=c(S(),1)});var KB=Ze((QVe,YB)=>{"use strict";YB.exports=window.wp.blockSerializationDefaultParser});function uee(e){let t=(0,fi.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,fi.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,fi.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,fi.createBlock)("core/html",{content:e})]}function XB(e,t,o){if(!Qp(e))return;let n=(0,Hb.select)(OR.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,fi.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?uee(s.originalContent):[s]);(0,Hb.dispatch)(OR.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var fi,OR,Hb,ZB=a(()=>{"use strict";fi=c(Pb(),1),OR=c(Zt(),1),Hb=c(Ue(),1);Yb()});import{unlock as fee}from"@spacepress-admin/admin-toolkit";function*QB(e){for(let t of e)yield t,t.innerBlocks&&(yield*QB(t.innerBlocks))}function DR(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function JB(e){return e?ej((0,LR.parse)(e)):void 0}async function ej(e){let t=[];for(let o of QB(e))if(o.blockName==="core/navigation"){t.push((0,Lo.resolveSelect)(Fo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Lo.resolveSelect)(Fo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Lo.resolveSelect)(Fo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Lo.resolveSelect)(Fo.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>JB(DR(r)))):t.push(fee((0,Lo.resolveSelect)(Fo.store)).getNavigationFallbackId().then(r=>(0,Lo.resolveSelect)(Fo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>JB(DR(i)))))}else o.blockName==="core/page-list"&&t.push((0,Lo.resolveSelect)(Fo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function mee(e){if(e)return Promise.allSettled([(0,Lo.resolveSelect)(Fo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Lo.resolveSelect)(Fo.store).getEntityRecord("root","globalStyles",e)])}async function Zp(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:o}=e;try{let{editorPost:n,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(n(t,o))}catch(n){throw new dl("Could not load editor assets",{cause:n})}await Promise.allSettled([(0,Lo.resolveSelect)(Fo.store).getEntityRecord("postType",t,o).then(n=>{let r=DR(n),i=r?(0,LR.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&XB(t,o,r),ej(i)}),(0,Lo.resolveSelect)(Fo.store).canUser("update",{kind:"root",name:"site"}),(0,Lo.resolveSelect)(Fo.store).__experimentalGetCurrentGlobalStylesId().then(mee),(0,Lo.resolveSelect)(Fo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Lo,Fo,LR,dl,FR=a(()=>{"use strict";Lo=c(Ue(),1),Fo=c(Zt(),1),LR=c(KB(),1);ZB();dl=class extends Error{}});var nj={};yt(nj,{default:()=>oj});import{privateApis as gee}from"@wordpress/route";import{unlock as hee}from"@spacepress-admin/admin-toolkit";function xee(e){return"url"in e?(0,va.jsx)(MR,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,va.jsx)(UB,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,va.jsx)(HB,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function oj({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=bee({from:e})??{},[n,r]=(0,Jp.useState)(),[i,s]=(0,Jp.useState)({isLoaded:!1,template:[]});if((0,Jp.useEffect)(()=>{let p=!1;return t&&yee(t,o).then(f=>{p||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof dl){p||r(f);return}p||s({isLoaded:!0,template:void 0})}),()=>{p=!0}},[t,o]),n)throw n;if(!t)return null;let{component:l=xee,...d}=t;return i.isLoaded?(0,va.jsx)(l,{...d,template:i.template??[]}):(0,va.jsx)(Xp,{children:(0,va.jsx)(tj.ProgressBar,{})})}var Jp,tj,va,bee,yee,rj=a(()=>{"use strict";Jp=c(xe(),1),tj=c(Nt(),1);BB();AR();WB();qB();FR();va=c(S(),1),{useLoaderData:bee}=hee(gee);yee=async(e,t)=>{try{await(t??Zp(e))}catch(n){if(!t||!(n instanceof dl))throw n;await Zp(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var Sj=c(KR(),1),Rj=c(hl(),1);var eC=c(Zt(),1),tC=c(Ue(),1),oC=c(qb(),1);Yb();var nC=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,tC.select)(eC.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&Qp(p));return t(l?{...e,path:(0,oC.addQueryArgs)(o,{_embed:"author"})}:e)};var Ub=c(P(),1),Jo=c(Ue(),1),XHe=c(Ra(),1);import{privateApis as Yee}from"@wordpress/route";import{unlock as Kee}from"@spacepress-admin/admin-toolkit";var $R=c(P(),1),mj=c(Ra(),1);ye();var gj=c($e(),1),zR=c(Ue(),1),UR=c(Zt(),1);import{privateApis as Mee}from"@wordpress/route";import{Page as Oee,useColorPreference as Dee,unlock as Lee}from"@spacepress-admin/admin-toolkit";ye();var Et=c(P(),1);wt();var Bb=c(Ra(),1);et();var Ar=c(Nt(),1),sj=c(Zt(),1),pl=c($e(),1),jb=c(qr(),1),aj=c(Ah(),1),Gn=c(Ue(),1),zb=c(_p(),1),cj=c(X_(),1);import{NavigableRegion as wee,useColorPreference as vee,Page as _ee,unlock as See,EntityValidityProvider as Ree,formatDocumentTitle as ij,useRouterState as HR,useSiteName as Cee}from"@spacepress-admin/admin-toolkit";import{speak as kee}from"@wordpress/a11y";import{privateApis as Eee}from"@wordpress/route";var la=c(P(),1);Xi();var os=c($e(),1),US=c(Ue(),1);et();Ko();ye();wt();var MF=c(Nt(),1);et();var SF=c(P(),1),RF=c(Nt(),1),CF=c(S(),1);import{privateApis as EZ}from"@wordpress/route";import{unlock as TZ}from"@spacepress-admin/admin-toolkit";var{createLink:PZ}=TZ(EZ);function IZ(e,t){return(0,CF.jsx)(RF.__experimentalItem,{as:"a",ref:t,...e})}var NZ=(0,SF.forwardRef)(IZ),AZ=PZ(NZ),$h=AZ;var IF=c(P(),1);wt();Xi();var qh=c(Nt(),1),NF=c($e(),1);et();wt();var kF=c(S(),1);function wS({badge:e}){return e==null||e===""?null:(0,kF.jsx)(t_,{children:String(e)})}var AF=c(se(),1);et();var Gh={home:_c,dashboard:_c,page:Sc,pages:Sc,post:Nc,verse:Nc,book:kc,docs:kc,postContent:kc,postList:Jg,list:Jg,listView:Og,table:ep,database:ep,grid:vc,image:$s,media:$s,brush:Hi,calendar:Zv,design:Hi,settings:Xr,cog:Xr,gear:Xr,clock:ah,location:Lg,star:nh,person:Kg,mail:vg,people:ji,pin:q0,users:ji,plugins:Cc,postAuthor:Kg,comment:Yr,comments:Yr,commentContent:Yr,envelope:vg,store:qs,commerce:qs,cart:qs,products:qs,globe:Kr,globals:Kr,shield:Ec,starEmpty:nh,identity:Ec,lock:B0,mapMarker:Lg,key:D0,tool:zi,tools:zi,chartBar:Bi,analytics:Bi,layout:F0,box:Kv,archive:Sd,bell:Ed,tag:p1,time:ah,category:rg,code:xg,file:Rg,wordpress:ap,styles:Tc,navigation:Bg,payment:Rc,paragraph:zg,"admin-home":_c,"admin-page":Sc,"admin-post":Nc,"admin-media":$s,"admin-comments":Yr,"admin-appearance":Hi,"admin-plugins":Cc,"admin-users":ji,"admin-tools":zi,"admin-settings":Xr,"admin-generic":Xr,"admin-site":Kr,"admin-site-alt3":Kr,"admin-network":Kr,"admin-customizer":Tc,"admin-links":Bg,"book-alt":kc,"chart-bar":Bi,"chart-area":Bi,"chart-line":Bi,"chart-pie":Bi,"editor-code":xg,"editor-table":ep,"grid-view":vc,"list-view":Og,"media-document":Rg,"media-archive":Sd,"shield-alt":Ec,"wordpress-alt":ap,groups:ji,networking:Kr,"products-alt":qs,money:Rc,"money-alt":Rc,art:Hi,category_icon:rg};function EF(e){let t=e.trim();if(t){if(Object.hasOwn(Gh,t))return Gh[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(Gh,o))return Gh[o]}}}var MZ={dashboard:_c,settings:Xr,"settings-general":Xr,"settings-users":ji,"settings-reading":zg,"settings-discussion":Yr,"settings-plugins":Cc,"settings-tools":zi,"settings-deployments":Sd,"settings-experiments":zi,page:Sc,post:Nc,plugins:Cc,attachment:$s,media:$s,comment:Yr,comments:Yr,globals:Kr,tools:zi,users:ji,"users-identity":Ec,classic:ap,finance:Rc};function TF(e){for(let[t,o]of Object.entries(MZ))e(t,{icon:o})}var wr=c(S(),1);function PF(e){return(0,IF.isValidElement)(e)&&(e.type===AF.SVG||e.type==="svg")}function vS(e){if(PF(e))return(0,wr.jsx)(Ke,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,wr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=EF(e);if(PF(t))return(0,wr.jsx)(Ke,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,wr.jsx)(qh.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function Yh(){return(0,wr.jsx)(Ke,{icon:(0,NF.isRTL)()?s0:l0})}function Zi({icon:e,badge:t,trailing:o,children:n}){return(0,wr.jsxs)(So,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[vS(e),(0,wr.jsx)(qh.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,wr.jsx)(wS,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var Wc=c(S(),1);function Np({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,Wc.jsx)(Zi,{icon:t,badge:n,children:o});return s?(0,Wc.jsxs)(MF.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:q("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,Wc.jsx)(Ke,{icon:Gv,size:20})]}):(0,Wc.jsx)($h,{to:r,className:q("spacepress-admin-sidebar-navigation-item",e),children:l})}ye();var OF=c(Nt(),1);var Kh=c(S(),1);function _S({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,Kh.jsx)(OF.__experimentalItem,{className:q("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,Kh.jsx)(Zi,{icon:o,badge:r,trailing:(0,Kh.jsx)(Yh,{}),children:n})})}ye();var DF=c(P(),1);wt();var $c=c(Nt(),1);et();var LF=c(qr(),1),FF=c(Ue(),1);Ko();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var oi=c(S(),1),OZ=.2;function SS({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,FF.useSelect)(f=>f(ke).getMenuItems(),[]),d=(0,DF.useMemo)(()=>l.filter(f=>f.parent===t),[l,t]),p=(0,LF.useReducedMotion)();return(0,oi.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,oi.jsx)($c.__experimentalItem,{className:q("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,oi.jsx)(Zi,{icon:o,badge:r,trailing:(0,oi.jsx)(Ke,{icon:n0,className:q("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,oi.jsx)($c.__unstableAnimatePresence,{initial:!1,children:i&&(0,oi.jsx)($c.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:OZ,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((f,u)=>(0,oi.jsx)(Np,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var Xh=c(S(),1);function RS({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,Xh.jsx)($h,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,Xh.jsx)(Zi,{icon:o,badge:r,trailing:(0,Xh.jsx)(Yh,{}),children:n})})}wt();Xi();var Gc=c(Nt(),1),Zh=c($e(),1);et();var HF=c(qr(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var Ji=c(S(),1);import{useNavigate as DZ}from"@wordpress/route";var LZ=.3,VF=e=>({x:e==="forward"?100:-100,opacity:0}),FZ={initial:VF,animate:{x:0,opacity:1},exit:VF};function CS({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,navigationKey:i,onNavigate:s}){let l=(0,Zh.isRTL)()?Nd:Ws,d=(0,HF.useReducedMotion)(),p=DZ(),f=async u=>{u.preventDefault(),await p({to:r?.to??""}),s({id:r?.id,direction:"backward"})};return(0,Ji.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,Ji.jsx)(Gc.__unstableAnimatePresence,{initial:!1,children:(0,Ji.jsxs)(Gc.__unstableMotion.div,{custom:n,variants:FZ,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:d?0:LZ,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,Ji.jsxs)(So,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,Ji.jsx)(ze,{icon:l,onClick:f,label:(0,Zh.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,Ji.jsx)(Gc.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},i)})})}wt();Xi();var BF=c(Nt(),1);et();var Ap=c($e(),1),jF=c(xe(),1),zF=c(Ue(),1),UF=c(Zt(),1);Ko();import{Link as VZ}from"@wordpress/route";import{unlock as HZ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var qt=c(S(),1),{Menu:sa}=HZ(BF.privateApis);function BZ(){let{currentUser:e,logoutUrl:t}=(0,zF.useSelect)(i=>{let{getCurrentUser:s}=i(UF.store),{getDashboardContext:l}=i(ke);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,jF.useState)();return(0,qt.jsx)(ia.Provider,{delay:0,children:(0,qt.jsxs)(ia.Root,{children:[(0,qt.jsxs)(sa,{onOpenChange:()=>{},children:[(0,qt.jsx)(sa.TriggerButton,{render:(0,qt.jsx)(ia.Trigger,{"aria-label":(0,Ap.__)("Account","spacepress-admin"),render:(0,qt.jsx)(go,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,qt.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,qt.jsx)(Ke,{size:22,icon:x0})})}),(0,qt.jsxs)(sa.Popover,{children:[(0,qt.jsx)(sa.Item,{render:(0,qt.jsx)(VZ,{to:"/profile"}),children:(0,qt.jsx)(sa.ItemLabel,{children:(0,Ap.__)("Profile","spacepress-admin")})}),(0,qt.jsx)(sa.Item,{render:(0,qt.jsx)("a",{href:t}),children:(0,qt.jsx)(sa.ItemLabel,{children:(0,Ap.__)("Log out","spacepress-admin")})})]})]}),(0,qt.jsx)(ia.Popup,{children:(0,Ap.__)("Account","spacepress-admin")})]})})}var WF=BZ;ye();wt();var Qh=c(Ue(),1),es=c($e(),1),hV=c(Zt(),1),bV=c(GF(),1);et();var Kc=c(YF(),1),xV=c(Ah(),1),VS=c(qb(),1);Lp();import{SiteIconLink as QZ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var vr=c(S(),1),eJ={displayShortcut:Kc.displayShortcut.primary("k"),ariaKeyShortcut:Kc.rawShortcut.primary("k"),label:Kc.shortcutAriaLabel.primary("k")};function tJ(){let{homeUrl:e,siteTitle:t}=(0,Qh.useSelect)(l=>{let{getEntityRecord:d}=l(hV.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,VS.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,Qh.useDispatch)(xV.store),n=(0,es.__)("Open command palette","spacepress-admin"),r=aa(),i,s;return r?r==="/"?(i={href:LS(e,r),"aria-label":(0,es.__)("Back to site","spacepress-admin")},s=(0,es.__)("\u2190 Back to site","spacepress-admin")):(i={href:LS(e,r),"aria-label":(0,es.sprintf)((0,es.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,VS.filterURLForDisplay)(e):"/"),(0,vr.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,vr.jsx)(QZ,{to:"/","aria-label":(0,es.__)("Go to the Dashboard","spacepress-admin")}),(0,vr.jsx)(dp,{...i,className:q("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,vr.jsxs)("span",{children:[(0,vr.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,bV.decodeEntities)(t)}),(0,vr.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,vr.jsx)(hn,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,vr.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Gs,onClick:()=>o(),size:"compact",label:n,shortcut:eJ})})]})}var yV=tJ;var Fp=c(P(),1),_V=c(Ue(),1);Ko();import{useMatches as nJ}from"@spacepress-admin/admin-toolkit";var wV=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},oJ=(e,t,o)=>{if(!o||o===e)return!1;let n=wV(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},eb=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=wV(e),r=null,i=0;for(let s of t)s.to&&oJ(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Xc=(e,t)=>e?t.find(o=>o.id===e):void 0,HS=(e,t)=>{let o=Xc(Xc(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:HS(o.id,t)},vV=(e,t)=>{let o=Xc(Xc(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},BS=(e,t)=>{let o=Xc(e,t);if(o)return o.parent_type==="submenu"?o.id:BS(Xc(o.parent,t)?.id,t)};var rJ=(e,t)=>{if(e)return e.parent_type==="drilldown"?HS(e.id,t):BS(e.id,t)},jS=(e,t)=>{let o=eb(e,t);return[rJ(o,t),vV(o?.id,t)]};function SV(){let e=nJ(),t=(0,_V.useSelect)(l=>l(ke).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,Fp.useState)(()=>jS(o,t)[0]),[i,s]=(0,Fp.useState)(()=>jS(o,t)[1]);return(0,Fp.useEffect)(()=>{let[l,d]=jS(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}wt();var CV=c(Nt(),1);et();var ts=c($e(),1);import{Link as iJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var zn=c(S(),1),sJ={info:M0,warning:Qv,star:c1,bell:Ed},RV={primary:"solid",secondary:"outline",link:"minimal"},aJ={info:(0,ts.__)("Information","spacepress-admin"),warning:(0,ts.__)("Warning","spacepress-admin"),urgent:(0,ts.__)("Urgent","spacepress-admin"),error:(0,ts.__)("Error","spacepress-admin")},cJ={info:"info",warning:"warning",urgent:"error",error:"error"};function kV({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?sJ[e.icon]:void 0,o=e.action?.style&&RV[e.action.style]?RV[e.action.style]:"outline";return(0,zn.jsx)(CV.Notice,{status:cJ[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,zn.jsxs)(hn,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,zn.jsx)(Ke,{icon:t,size:24,"aria-label":(0,ts.sprintf)((0,ts.__)("%s notification","spacepress-admin"),aJ[e.severity]||e.severity)}),(0,zn.jsxs)(hn,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,zn.jsxs)(hn,{direction:"column",children:[(0,zn.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,zn.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,zn.jsx)(go,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,zn.jsx)(iJ,{to:e.action.url}),children:e.action.text})]})]})})}var EV=c(P(),1);Xi();var tb=c($e(),1),ob=c(Nt(),1),ca=c(S(),1);import{Page as lJ}from"@spacepress-admin/admin-toolkit";var ii=class extends EV.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,ca.jsx)(lJ,{title:(0,tb.__)("Something went wrong","spacepress-admin"),children:(0,ca.jsxs)(So,{direction:"column",gap:4,align:"flex-start",children:[(0,ca.jsx)("div",{style:{width:"100%"},children:(0,ca.jsx)(ob.Notice,{status:"error",isDismissible:!1,children:(0,tb.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,ca.jsx)(ob.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,tb.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var nb=c(P(),1);wt();var TV=c(Ue(),1),rb=c($e(),1),PV=c(Nt(),1);Ko();var Dt=c(S(),1);import{Link as dJ,useNavigate as pJ}from"@wordpress/route";import{unlock as uJ}from"@spacepress-admin/admin-toolkit";var{Menu:wn}=uJ(PV.privateApis);function IV(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function NV(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!IV(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function fJ(e){if(!(e.callback||!e.to))return IV(e)?(0,Dt.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,Dt.jsx)(dJ,{to:e.to})}function mJ(e,t){return(0,Dt.jsx)(wn.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:NV(e,t),children:e.label?(0,Dt.jsx)(wn.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function gJ(e,t){return(0,Dt.jsxs)(nb.default.Fragment,{children:[(0,Dt.jsx)(wn.Separator,{}),(0,Dt.jsxs)(wn.Group,{children:[e.label&&(0,Dt.jsx)(wn.GroupLabel,{children:e.label}),zS(e.children,t)]})]},`group-${e.id}`)}function hJ(e,t){return(0,Dt.jsxs)(wn,{children:[(0,Dt.jsx)(wn.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,Dt.jsx)(wn.ItemLabel,{children:e.label})}),(0,Dt.jsx)(wn.Popover,{children:zS(e.children,t)})]},`submenu-${e.id}`)}function zS(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?gJ({...o,children:n},t):hJ({...o,children:n},t):mJ(o,t)})}function bJ({icon:e,item:t}){let[o,n]=(0,nb.useState)(!1),r=NV(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,Dt.jsx)(ze,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,rb.sprintf)((0,rb.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:fJ(t)})}function xJ({parent:e,icon:t,label:o}){let n=(0,TV.useSelect)(s=>s(ke).getMetaMenuItems(e),[e]),r=n.length,i=pJ();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,Dt.jsx)(bJ,{icon:t,item:n[0]}):(0,Dt.jsxs)(wn,{children:[(0,Dt.jsx)(wn.TriggerButton,{render:(0,Dt.jsx)(ze,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,Dt.jsx)(wn.Popover,{className:"spacepress-admin-site-hub_help-menu",children:zS(n,i)})]})}var AV=xJ;var kt=c(S(),1),MV=["home","content","commerce","data","site","extensions"],OV={content:(0,os.__)("Content","spacepress-admin"),commerce:(0,os.__)("Commerce","spacepress-admin"),data:(0,os.__)("Data","spacepress-admin"),site:(0,os.__)("Manage","spacepress-admin"),extensions:(0,os.__)("Extensions","spacepress-admin"),system:(0,os.__)("System","spacepress-admin")};function yJ(e,t){return t||(e in OV?OV[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function wJ(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:yJ(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!MV.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...MV,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function vJ(){let e=(0,US.useSelect)(m=>m(ke).getCurrentNudge(),[]),[t,o]=(0,la.useState)(),[n,r,i,s]=SV(),l=(0,US.useSelect)(m=>m(ke).getMenuItems(),[]),d=(0,la.useMemo)(()=>l.find(m=>m.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",f=({id:m,direction:x})=>{o(x),r(m)},u=m=>{s(i===m?void 0:m)},g=(0,la.useMemo)(()=>l.filter(m=>m.parent===n),[l,n]),h=(0,la.useMemo)(()=>d?.parent!==void 0?l.find(({id:m})=>m===d.parent):l[0],[d,l]),b=m=>m.parent_type==="dropdown"?(0,kt.jsx)(SS,{id:m.id,className:"spacepress-admin-sidebar-navigation-item",icon:m.icon,badge:m.badge,isExpanded:i===m.id,onToggle:()=>u(m.id),children:m.label},m.id):m.parent_type==="drilldown"?(0,kt.jsx)(_S,{id:m.id,icon:m.icon,badge:m.badge,onNavigate:f,children:m.label},m.id):m.parent_type==="submenu"?(0,kt.jsx)(RS,{id:m.id,to:m.to,icon:m.icon,badge:m.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:m.label},m.id):(0,kt.jsx)(Np,{to:m.to,icon:m.icon,badge:m.badge,children:m.label},m.id),v=(0,la.useMemo)(()=>d?null:wJ(g),[d,g]);return(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,kt.jsx)(yV,{}),(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,kt.jsx)(CS,{isRoot:!d,title:d?d.label:"",backMenuItem:h,animationDirection:t,navigationKey:p,onNavigate:f,content:v?(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:v.map(m=>(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":m.key,children:[m.label&&(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:m.label}),(0,kt.jsx)("div",{role:"list",children:m.items.map(b)})]},m.key))}):(0,kt.jsx)("div",{role:"list",children:g.map(b)})})}),e&&(0,kt.jsx)(ii,{children:(0,kt.jsx)(kV,{nudge:e})}),(0,kt.jsx)(So,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,kt.jsxs)(So,{direction:"row",align:"center",justify:"space-between",children:[(0,kt.jsx)(WF,{}),(0,kt.jsx)(So,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,kt.jsx)(AV,{parent:"wp-logo",icon:jd,label:(0,os.__)("Help","spacepress-admin")})})]})})]})}var WS=vJ;var da=c(Ah(),1),pa=c(xe(),1),Zc=c($e(),1);qS();var sb=c(Ue(),1);import{useNavigate as SJ}from"@wordpress/route";Ko();function RJ(){let e=SJ(),t=(0,sb.useSelect)(n=>n(ke).getMenuItems(),[]);return{commands:(0,pa.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,Zc._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,Zc.sprintf)((0,Zc.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:vS(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,f=p?p.to:l.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),d()}}))},[t,e])}}function FV(){return(0,da.useCommandLoader)({name:"spacepress-admin/navigate",hook:RJ}),null}function VV(){let e=(0,sb.useRegistry)(),t=ib(),o=(0,pa.useRef)(!1);(0,pa.useLayoutEffect)(()=>LV(()=>{o.current=!0,e.dispatch(da.store).open()}),[e]),(0,pa.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(da.store).isOpen()?o.current||(e.dispatch(da.store).close(),Vp("palette")):o.current=!1},da.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='b72b188398']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b72b188398"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
  padding: 0;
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

.sp-ui-field-problem {
  margin-top: -10px;
}

.sp-ui-item-actions, .sp-ui-item-adders {
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  display: flex;
}

.sp-ui-icon-btn {
  flex: none;
  width: 28px;
  min-width: 28px;
  height: 28px;
  padding: 0;
}

.sp-ui-links {
  border: 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  margin: 0;
  padding: 0;
  display: flex;
}

.sp-ui-links > legend {
  margin-bottom: 8px;
  padding: 0;
}

.sp-ui-chosen, .sp-ui-media {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
}

.sp-ui-chosen {
  flex-wrap: wrap;
  gap: 6px;
}

.sp-ui-chosen li {
  background: var(--sp-field);
  border-radius: 999px;
  align-items: center;
  gap: 2px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding-inline: 12px 2px;
  font-size: 13px;
  line-height: 32px;
  display: flex;
}

.sp-ui-chosen li > span, .sp-ui-media-name {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.sp-ui-media {
  flex-direction: column;
  gap: 8px;
}

.sp-ui-media li {
  align-items: center;
  gap: 4px;
  min-width: 0;
  margin: 0;
  font-size: 13px;
  display: flex;
}

.sp-ui-media-name {
  flex: 1;
  min-width: 0;
}

.sp-ui-media-thumb {
  object-fit: cover;
  border-radius: var(--sp-radius-md);
  background: var(--sp-muted);
  flex: none;
  width: 72px;
  height: 72px;
  margin-inline-end: 8px;
}

.sp-ui-media-add {
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  display: flex;
}

.sp-ui-media-add > .sp-ui-field {
  flex: 200px;
}

.sp-ui-rich {
  border: 1px solid var(--sp-input);
  border-radius: var(--sp-radius-md);
  background: var(--sp-field);
  min-width: 0;
}

.sp-ui-rich:focus-within {
  outline: 2px solid var(--sp-ring);
}

.sp-ui-rich[data-invalid] {
  border-color: var(--sp-destructive-text);
}

.sp-ui-rich-toolbar, .sp-ui-rich-link {
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  padding: 6px;
  display: flex;
}

.sp-ui-icon-btn:is(:disabled, [data-disabled], [aria-disabled="true"]) {
  background: none;
  border-color: #0000;
}

.sp-ui-rich-toolbar [aria-pressed="true"] {
  background: var(--sp-muted-hover);
}

.sp-ui-rich-link {
  gap: 8px;
}

.sp-ui-rich-link > :first-child {
  flex: 180px;
}

.sp-ui-rich-text {
  min-height: 120px;
  max-height: 60vh;
  color: var(--sp-fg);
  font: 400 14px/1.6 var(--sp-font-sans);
  overflow-wrap: anywhere;
  outline: none;
  padding: 12px;
  overflow: auto;
}

.sp-ui-rich-text > :first-child {
  margin-top: 0;
}

.sp-ui-rich-text > :last-child {
  margin-bottom: 0;
}

.sp-ui-rich-text :is(p, ul, ol, blockquote, pre) {
  margin: 0 0 12px;
}

.sp-ui-rich-text :is(ul, ol) {
  padding-inline-start: 24px;
}

.sp-ui-rich-text ul {
  list-style: outside;
}

.sp-ui-rich-text ol {
  list-style: decimal;
}

.sp-ui-rich-text li > p {
  margin: 0;
}

.sp-ui-rich-text :is(h1, h2, h3, h4, h5, h6) {
  margin: 20px 0 8px;
  font-weight: 600;
  line-height: 1.3;
}

.sp-ui-rich-text h2 {
  font-size: 20px;
}

.sp-ui-rich-text h3 {
  font-size: 16px;
}

.sp-ui-rich-text blockquote {
  border-inline-start: 3px solid var(--sp-border);
  padding-inline-start: 12px;
}

.sp-ui-rich-text a {
  color: inherit;
  text-decoration: underline;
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
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='de2762c212']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","de2762c212"),e.appendChild(document.createTextNode(`html:has( > body.spacepress-admin) {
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
`)),document.head.appendChild(e)}var ab=c(Ue(),1),HV="core",YS=!1;async function KS(){if(!YS){YS=!0;try{await(0,ab.resolveSelect)(HV).getPostTypes({per_page:-1})}catch{YS=!1}}}function CJ(){try{let t=(0,ab.select)(HV)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var kJ=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function EJ(e,t){let o=t.filter(n=>n.slug!=="product");return kJ.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function TJ(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function PJ(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=TJ(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function XS(e,t){try{let o=CJ(),n=e.flatMap(i=>EJ(i.path,o));return{menuItems:PJ(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Ko();var ZS=c(xe(),1);ri();var BV=c(Ue(),1),jV=c(Zt(),1);import{useEntityValidity as IJ}from"@spacepress-admin/admin-toolkit";function cb(){let{isEntityValid:e,documentChanges:t}=IJ(),o=(0,BV.useSelect)(i=>i(jV.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function JS(){let{isDirty:e}=cb();return(0,ZS.useEffect)(()=>{sV(e)},[e]),(0,ZS.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Jc=c(P(),1);import{unlock as NJ}from"@spacepress-admin/admin-toolkit";import{privateApis as AJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var QS=c(S(),1),{useRouterState:MJ}=NJ(AJ),OJ=150;function eR(){let{isLoading:e,isTransitioning:t}=MJ({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,Jc.useState)(0),[r,i]=(0,Jc.useState)(!1);return(0,Jc.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},OJ);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Jc.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,QS.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,QS.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}ri();wt();Xi();var tR=c(Zt(),1),ua=c(Ue(),1),UV=c(Hp(),1),Un=c($e(),1);et();var WV=c(_p(),1),si=c(P(),1);import{errorMessage as DJ,getNoticeFromSettledResults as LJ,saveDirtyEntitiesSettled as FJ,useBlocker as VJ,useRouter as HJ}from"@spacepress-admin/admin-toolkit";var vn=c(S(),1),BJ={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function oR(){let e=HJ(),t=(0,ua.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=cb(),{clearEntityRecordEdits:s}=(0,ua.useDispatch)(tR.store),{createErrorNotice:l}=(0,ua.useDispatch)(WV.store),d=(0,ua.useSelect)(k=>i.some(E=>k(tR.store).isSavingEntityRecord(E.kind,E.name,E.key)),[i]),[p,f]=(0,si.useState)(!1),u=(0,si.useRef)(!1),g=(0,si.useRef)(!1),h=(0,si.useRef)(i),b=(0,si.useRef)(n);b.current=n;let v=p||d||!!r?.saving,m=VJ({shouldBlockFn:({current:k,next:E})=>b.current&&k.pathname!==E.pathname,withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,si.useEffect)(()=>e.subscribe("onResolved",()=>{if(g.current){for(let k of h.current)k.key!==void 0&&s(k.kind,k.name,k.key);g.current=!1,h.current=[]}}),[s,e]);let x=o?(0,Un.__)("Save changes before leaving?","spacepress-admin"):(0,Un.__)("Fix errors before leaving?","spacepress-admin"),y=o?(0,Un.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,Un.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),C=(0,Un.__)("Discard changes","spacepress-admin"),w=o?(0,Un.__)("Save changes","spacepress-admin"):(0,Un.__)("Continue editing","spacepress-admin"),_=k=>void l(k,{...BJ,icon:(0,vn.jsx)(Ke,{icon:_0})}),R=()=>{g.current=!1,h.current=[],m.reset?.()};return m.status==="blocked"?(0,vn.jsx)(Qr.Root,{open:!0,title:x,onOpenChange:k=>{k||R()},children:(0,vn.jsxs)(Qr.Popup,{children:[(0,vn.jsxs)(Qr.Header,{children:[(0,vn.jsx)(Qr.Heading,{}),(0,vn.jsx)(Qr.CloseIcon,{})]}),(0,vn.jsx)("p",{children:y}),(0,vn.jsxs)(Qr.Footer,{children:[(0,vn.jsx)(go,{variant:"minimal",tone:"neutral",disabled:v,onClick:()=>{g.current=!0,h.current=[...i],(0,UV.doAction)("spAdmin.unsavedChangesDiscarded"),m.proceed()},children:C}),(0,vn.jsx)(go,{loading:o&&v,disabled:v,loadingAnnouncement:(0,Un.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){R();return}if(!u.current){u.current=!0,f(!0),g.current=!1,h.current=[];try{let k=await FJ({registry:t,dirtyEntityRecords:i});if(r?.dirty&&k.push(...await Promise.allSettled([r.save()])),k.every(N=>N.status==="fulfilled")){m.proceed();return}let E=LJ({results:k,messages:{error:(0,Un.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});E.kind==="error"&&_(E.message)}catch(k){_(DJ(k,(0,Un.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:w})]})]})}):null}var De=c(S(),1),Tee=(0,Et.lazy)(()=>import("@spacepress-admin/ai-agent")),Pee=(0,Et.lazy)(()=>Promise.resolve().then(()=>(rj(),nj))),{Outlet:VR,useLoaderData:lj}=See(Eee),Iee=.2,ul=(0,Et.createContext)("");function Nee(e){let t=(0,Et.useRef)(!1),o=HR({select:g=>g.location.pathname}),n=lj({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=Cee(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,Gn.useSelect)(g=>({labels:!l&&i?g(sj.store).getPostType(i)?.labels:void 0,menuItems:g(ke).getMenuItems()}),[l,i]),{fullTitle:f,leafTitle:u}=(0,Et.useMemo)(()=>{let g=l;!g&&i&&(g=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let h=eb(o,p);if(g){let v=h?.label&&h.to!=="/"&&h.label!==g?h.label:void 0;return{fullTitle:ij(g,v,s),leafTitle:g}}if(!h?.label)return{fullTitle:void 0,leafTitle:void 0};let b=h.parent?p.find(v=>v.id===h.parent)?.label:void 0;return{fullTitle:ij(h.label,b,s),leafTitle:h.label}},[o,l,i,d,p,s]);(0,Et.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,Et.useEffect)(()=>{u&&iV(u)},[u]),(0,Et.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&kee(u,"assertive")},[u])}function Aee(){let e=(0,Gn.useSelect)(m=>m(ke).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=vee(),o=(0,jb.useViewportMatch)("medium","<"),[n,r]=(0,Et.useState)(!1),i=(0,Ar.__unstableUseNavigateRegions)(),s=(0,jb.useReducedMotion)(),l=HR({select:m=>String(m.matches.at(-1)?.routeId??"")}),d=HR({select:m=>m.location.pathname});Nee(l),FV(),VV();let{createErrorNotice:p}=(0,Gn.useDispatch)(zb.store);function f(m){p((0,pl.sprintf)((0,pl.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),m))}let{canvas:u}=lj({from:l})??{};(0,Et.useEffect)(()=>{r(!1)},[d,o]);let g=jn(),h=u?.isPreview&&o&&!g;(0,Et.useEffect)(()=>{rV(d)},[d]),(0,Et.useEffect)(()=>{if(!e)return;let m=!0,x;return KS(),import("@spacepress-admin/ai-agent").then(({store:y})=>{m&&(x=y,(0,Gn.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>XS((0,Gn.select)(ke).getRoutes(),(0,Gn.select)(ke).getMenuItems())}))}).catch(()=>{}),()=>{m=!1,x&&(0,Gn.dispatch)(x).removeContextEntry("sitemap")}},[e]);let b=(0,De.jsx)(ze,{variant:"minimal",tone:"neutral",icon:z0,onClick:()=>r(!0),label:(0,pl.__)("Open sidebar","spacepress-admin"),size:"compact"}),v={type:"tween",duration:s?0:Iee,ease:"easeOut"};return(0,De.jsx)(Ar.SlotFillProvider,{children:(0,De.jsxs)(Ree,{children:[(0,De.jsxs)(Bb.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,De.jsx)(eR,{}),(0,De.jsxs)(Bb.ThemeProvider,{color:t.sidebar,children:[o&&!g&&(0,De.jsx)(_ee.SidebarToggleFill,{children:b}),(0,De.jsx)(JS,{}),(0,De.jsx)(oR,{}),(0,De.jsx)(aj.CommandMenu,{}),(0,De.jsx)(zb.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,De.jsx)("div",{...i,ref:i.ref,className:q("spacepress-admin-layout",i.className,{"is-embedded":g,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,De.jsx)(Ar.__unstableAnimatePresence,{children:o&&n&&(0,De.jsx)(Ar.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:v,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:m=>{m.key==="Escape"&&r(!1)}})}),(0,De.jsx)(Ar.__unstableAnimatePresence,{children:o&&n&&!g&&(0,De.jsx)(Ar.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:v,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,De.jsx)(WS,{})})}),!o&&!g&&(0,De.jsx)(wee,{ariaLabel:(0,pl.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,De.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,De.jsx)(WS,{})})}),(0,De.jsx)(ul.Provider,{value:"base",children:(0,De.jsx)(VR,{})}),(0,De.jsx)(ul.Provider,{value:"stage",children:(0,De.jsx)(VR,{})}),(0,De.jsx)(ul.Provider,{value:"inspector",children:(0,De.jsx)(VR,{})}),u&&(0,De.jsx)(Bb.ThemeProvider,{color:t.app,children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[h&&(0,De.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,De.jsx)("div",{className:q("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":h}),children:(0,De.jsx)(ii,{children:(0,De.jsx)(Et.Suspense,{fallback:null,children:(0,De.jsx)(Pee,{currentRouteId:l})})})})]})})]})})]})]}),(0,De.jsx)(cj.PluginArea,{onError:f}),e&&(0,De.jsx)(ii,{children:(0,De.jsx)(Et.Suspense,{fallback:null,children:(0,De.jsx)(Tee,{})})})]})})}var BR=Aee;AR();FR();function dj(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Op();ri();Lp();var Zo=c(S(),1),{createRootRoute:Fee,createRoute:pj,createRouter:Vee,createLazyRoute:Hee,createBrowserHistory:hj,useLoaderData:Bee,parseHref:bj}=Lee(Mee),fl=e=>import(e);function WR({children:e,wrapperClassname:t}){let{themeColorSettings:o}=Dee();return(0,Zo.jsx)(mj.ThemeProvider,{color:o.app,children:(0,Zo.jsx)("div",{className:q("spacepress-admin-layout__surface",t),children:(0,Zo.jsx)(ii,{children:e})})})}function jee(){let e=(0,$R.useContext)(ul);if(!e)return(0,Zo.jsx)(BR,{});if(e==="stage")return(0,Zo.jsx)(WR,{wrapperClassname:"is-stage",children:(0,Zo.jsx)(Oee,{children:(0,Zo.jsx)(Xp,{children:(0,Zo.jsx)("h1",{children:(0,gj.__)("Route not found","spacepress-admin")})})})})}var jR=Fee({component:BR,loader:async()=>{await Promise.all([(0,zR.resolveSelect)(UR.store).getEntityRecord("root","__unstableBase"),(0,zR.resolveSelect)(UR.store).getCurrentUser()])}});function uj(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=Zp(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function zee(e,t){return function(){let{inspector:n}=Bee({from:e})??{};switch((0,$R.useContext)(ul)){case"inspector":return t.inspector&&n?(0,Zo.jsx)(WR,{wrapperClassname:"is-inspector",children:(0,Zo.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,Zo.jsx)(WR,{wrapperClassname:"is-stage",children:(0,Zo.jsx)(t.stage,{})}):null}return null}}var fj=({search:e})=>({search:e});function Uee(e,t,o){return o?e.lazy(()=>fl(o).then(n=>Hee(t)({component:zee(t,n)}))):e}var Wee=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?pj({getParentRoute:()=>jR,loaderDeps:fj,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await fl(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await fl(n);if(s)return uj({...o,...s})(i)}}):pj({getParentRoute:()=>jR,loaderDeps:fj,path:o.path,loader:uj(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return Uee(r,o.path,o.content_module)});return jR.addChildren(t)};function xj(e){let t=aa();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),qc(o)}function $ee(e){return hj({parseLocation:()=>{let t=new URL(window.location.href),o=FS(NS(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return bj(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of IS())n.set(r,i);return xj(`${window.location.pathname}?${n}`)}})}function Gee(){let e=jn();return hj({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=FS(e?NS(t):t);return bj(o,window.history.state)},createHref:e?nV:xj})}function qee(e){if(!aa())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,Jh(i),s),e.replace=(r,i,s)=>n(r,Jh(i),s),e}var yj=(e=[])=>{let t=Wee(e),{mountPath:o}=Mp(),n=dj(window.location.pathname,o)==="browser"?Gee():$ee(o),r=qee(n);return Vee({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:jee,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Op();ri();Lp();Ko();var wj=c(Ue(),1);Ko();var _j=c(S(),1);function vj(){let t=(0,wj.useSelect)(r=>r(ke).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,_j.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var ml=c(S(),1),{RouterProvider:Xee}=Kee(Yee);Rj.default.use(nC);function Zee(){let e=(0,Jo.useSelect)(o=>o(ke).getRoutes(),[]),t=(0,Ub.useMemo)(()=>yj(e),[e]);return(0,ml.jsx)(Xee,{router:t})}async function Jee(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};dV(l),aV(l),gV(l),e=await Promise.all(e.map(async p=>{if(p.route_module&&p.before_load){let{route:f}=await fl(p.route_module);return{...p,...f}}return p})),e.forEach((0,Jo.dispatch)(ke).registerRoute),t.forEach(p=>{(0,Jo.dispatch)(ke).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,Jo.dispatch)(ke).registerSiteHubHelpMenuItem(p.id,p)}),TF((0,Jo.dispatch)(ke).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let f=await fl(p);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${p}:`,f)}})),r?.dashboard_widget_types&&(0,Jo.dispatch)(ke).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Jo.dispatch)(ke).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Jo.dispatch)(ke).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,Sj.createRoot)(s);return d.render((0,ml.jsxs)(Ub.StrictMode,{children:[(0,ml.jsx)(Zee,{}),(0,ml.jsx)(vj,{})]})),()=>{d.unmount();for(let p of e)(0,Jo.dispatch)(ke).unregisterRoute(p.path);for(let p of t)(0,Jo.dispatch)(ke).unregisterMenuItem(p.id);for(let p of o)(0,Jo.dispatch)(ke).unregisterSiteHubHelpMenuItem(p.id)}}var Qee=Jee;var Mr=c(Ue(),1);Ko();function ete(e,t){(0,Mr.dispatch)(ke).updateMenuItem(e,t)}function tte(e){(0,Mr.dispatch)(ke).unregisterSiteHubHelpMenuItem(e)}function ote(e){(0,Mr.dispatch)(ke).setNudges(e)}function nte(e){(0,Mr.dispatch)(ke).registerDashboardNotice(e)}function rte(e){(0,Mr.dispatch)(ke).unregisterDashboardNotice(e)}function ite(e,t){(0,Mr.dispatch)(ke).updateDashboardNotice(e,t)}function ste(e){(0,Mr.dispatch)(ke).registerModal(e)}function ate(e){(0,Mr.dispatch)(ke).unregisterModal(e)}function cte(e){(0,Mr.dispatch)(ke).setDashboardContext(e)}Ko();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Op();ri();export{XS as buildSitemapData,Qee as init,jn as isEmbedded,KS as preloadSitemapData,nte as registerDashboardNotice,ste as registerModal,cte as setDashboardContext,ote as setNudges,Mp as siteConfig,ke as store,rte as unregisterDashboardNotice,ate as unregisterModal,tte as unregisterSiteHubHelpMenuItem,ite as updateDashboardNotice,ete as updateMenuItem};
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
