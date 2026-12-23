import '__i18n__';
var lj=Object.create;var Vb=Object.defineProperty;var dj=Object.getOwnPropertyDescriptor;var pj=Object.getOwnPropertyNames;var uj=Object.getPrototypeOf,fj=Object.prototype.hasOwnProperty;var a=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ze=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),yt=(e,t)=>{for(var o in t)Vb(e,o,{get:t[o],enumerable:!0})},mj=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of pj(t))!fj.call(e,r)&&r!==o&&Vb(e,r,{get:()=>t[r],enumerable:!(n=dj(t,r))||n.enumerable});return e};var c=(e,t,o)=>(o=e!=null?lj(uj(e)):{},mj(t||!e||!e.__esModule?Vb(o,"default",{value:e,enumerable:!0}):o,e));var Kn=Ze((zee,VR)=>{"use strict";VR.exports=window.ReactDOM});var HR=Ze(Fb=>{"use strict";var FR=Kn();Fb.createRoot=FR.createRoot,Fb.hydrateRoot=FR.hydrateRoot;var Uee});var gl=Ze((Gee,BR)=>{"use strict";BR.exports=window.wp.apiFetch});var ro=Ze(($ee,jR)=>{"use strict";jR.exports=window.wp.coreData});var We=Ze((qee,zR)=>{"use strict";zR.exports=window.wp.data});var Hb=Ze((Yee,UR)=>{"use strict";UR.exports=window.wp.url});function Kp(e){return e!=="attachment"&&!e.startsWith("wp_")}var Bb=a(()=>{"use strict"});var P=Ze((Jee,YR)=>{"use strict";YR.exports=window.React});var _a=Ze((Qee,KR)=>{"use strict";KR.exports=window.wp.theme});function XR(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=XR(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function gj(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=XR(e))&&(n&&(n+=" "),n+=t);return n}var q,ye=a(()=>{"use strict";q=gj});var Ge=Ze((tte,ZR)=>{"use strict";ZR.exports=window.wp.i18n});function qe(e,t){let o=QR.useRef(JR);return o.current===JR&&(o.current=e(t)),o}var QR,JR,io=a(()=>{"use strict";"use client";QR=c(P(),1),JR={}});function ko(e,t,o,n){let r=qe(tC).current;return hj(r,e,t,o,n)&&oC(r,[e,t,o,n]),r.callback}function eC(e){let t=qe(tC).current;return bj(t,e)&&oC(t,e),t.callback}function tC(){return{callback:null,cleanup:null,refs:[]}}function hj(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function bj(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function oC(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var ds=a(()=>{"use strict";io()});function Sa(e){return xj>=e}var nC,xj,Xp=a(()=>{"use strict";nC=c(P(),1),xj=parseInt(nC.version,10)});function jb(e){if(!rC.isValidElement(e))return null;let t=e,o=t.props;return(Sa(19)?o?.ref:t.ref)??null}var rC,iC=a(()=>{"use strict";rC=c(P(),1);Xp()});function hl(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var zb=a(()=>{"use strict"});function Le(){}var en,Ve,bt=a(()=>{"use strict";en=Object.freeze([]),Ve=Object.freeze({})});function sC(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var aC=a(()=>{"use strict"});function cC(e,t){return typeof e=="function"?e(t):e}var lC=a(()=>{"use strict"});function dC(e,t){return typeof e=="function"?e(t):e}var pC=a(()=>{"use strict"});function ot(e,t,o,n,r){if(!o&&!n&&!r&&!e)return Zp(t);let i=Zp(e);return t&&(i=bl(i,t)),o&&(i=bl(i,o)),n&&(i=bl(i,n)),r&&(i=bl(i,r)),i}function fC(e){if(e.length===0)return uC;if(e.length===1)return Zp(e[0]);let t=Zp(e[0]);for(let o=1;o<e.length;o+=1)t=bl(t,e[o]);return t}function Zp(e){return gC(e)?{...e(uC)}:yj(e)}function bl(e,t){return gC(t)?t(e):wj(e,t)}function yj(e){let t={...e};for(let o in t){let n=t[o];mC(o,n)&&(t[o]=hC(n))}return t}function wj(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=hl(e.style,n);break}case"className":{e[o]=Ub(e.className,n);break}default:mC(o,n)?e[o]=vj(e[o],n):e[o]=n}}return e}function mC(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function gC(e){return typeof e=="function"}function vj(e,t){return t?e?(...o)=>{let n=o[0];if(bC(n)){let i=n;xl(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:hC(t):e}function hC(e){return e&&((...t)=>{let o=t[0];return bC(o)&&xl(o),e(...t)})}function xl(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Ub(e,t){return t?e?t+" "+e:t:e}function bC(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var uC,xC=a(()=>{"use strict";zb();uC={}});var gi=a(()=>{"use strict";xC()});function ie(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=Cj(n));let r=_j(t,o,n);if(o.enabled===!1)return null;let i=o.state??Ve;return kj(e,n,r,i)}function _j(e,t,o){let{className:n,style:r}=e,{state:i=Ve,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,f=p?cC(n,i):void 0,u=p?dC(r,i):void 0,h=p?sC(i,d):Ve,g=p&&l?Sj(l):void 0,b=p?hl(h,g)??{}:Ve;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=eC([b.ref,jb(o),...s]):b.ref=ko(b.ref,jb(o),s):ko(null,null)),p?(f!==void 0&&(b.className=Ub(b.className,f)),u!==void 0&&(b.style=hl(b.style,u)),b):Ve}function Sj(e){return Array.isArray(e)?fC(e):ot(void 0,e)}function Cj(e){if(e?.$$typeof!==Rj)return e;let t=hi.Children.toArray(e)[0];return hi.isValidElement(t)?t:e}function kj(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=ot(o,t.props);return r.ref=o.ref,hi.cloneElement(t,r)}return Ej(e,o)}function Ej(e,t){return e==="button"?(0,Wb.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Wb.createElement)("img",{alt:"",...t,key:t.key}):hi.createElement(e,t)}var hi,Wb,Rj,Ne=a(()=>{"use strict";hi=c(P(),1);ds();iC();zb();bt();aC();lC();pC();gi();Wb=c(P(),1);Rj=Symbol.for("react.lazy")});function Tj(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var Pj,Be,Vt=a(()=>{"use strict";Pj=Tj("https://base-ui.com/production-error","Base UI"),Be=Pj});var S=Ze((Ete,yC)=>{"use strict";yC.exports=window.ReactJSXRuntime});var Ij,yl,Gb=a(()=>{"use strict";Ij=c(P(),1),yl={...Ij}});function Y(e){let t=qe(Mj).current;return t.next=e,Aj(t.effect),t.trampoline}function Mj(){let e={next:void 0,callback:Nj,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Nj(){}var $b,Aj,$e=a(()=>{"use strict";"use client";Gb();io();$b=yl.useInsertionEffect,Aj=$b&&$b!==yl.useLayoutEffect?$b:e=>e()});var wC,Oj,j,Ce=a(()=>{"use strict";"use client";wC=c(P(),1),Oj=()=>{},j=typeof document<"u"?wC.useLayoutEffect:Oj});function Ra(e){vC.useEffect(e,en)}var vC,Jp=a(()=>{"use strict";"use client";vC=c(P(),1);bt()});function bo(){let e=qe(tn.create).current;return Ra(e.disposeEffect),e}var Qp,Vte,qb,eu,tn,Xn=a(()=>{"use strict";"use client";io();Jp();Qp=null,Vte=globalThis.requestAnimationFrame,qb=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},eu=new qb,tn=class e{static create(){return new e}static request(t){return eu.request(t)}static cancel(t){return eu.cancel(t)}currentId=Qp;request(t){this.cancel(),this.currentId=eu.request(()=>{this.currentId=Qp,t()})}cancel=()=>{this.currentId!==Qp&&(eu.cancel(this.currentId),this.currentId=Qp)};disposeEffect=()=>this.cancel}});function In(e){return e==null?e:"current"in e?e.current:e}var Yb=a(()=>{"use strict"});function Kb(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var _C=a(()=>{"use strict"});var Pe={};yt(Pe,{endingStyle:()=>wl,startingStyle:()=>ps});var ps,wl,tu=a(()=>{"use strict";ps="data-starting-style",wl="data-ending-style"});function Dj(e){if(!ou){let t=[];ou=t,queueMicrotask(()=>{ou=null,Xb.flushSync(()=>{for(let o of t)o()})})}ou.push(e)}function Ca(e,t=!1,o=!1){let n=bo();return Y((r,i=null)=>{n.cancel();let s=In(e);if(s==null)return;let l=s,d=()=>{if(!o){Xb.flushSync(r);return}Dj(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(Kb(l).map(f=>f.finished.then(Le))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(Kb(l).some(u=>u.pending||u.playState!=="finished")){p();return}d()})}if(t){let f=ps;if(!l.hasAttribute(f)){n.request(p);return}let u=new MutationObserver(()=>{l.hasAttribute(f)||(u.disconnect(),p())});u.observe(l,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}n.request(p)})}var Xb,ou,nu=a(()=>{"use strict";"use client";Xb=c(Kn(),1);Xn();$e();bt();Yb();_C();tu();ou=null});function Eo(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=Y(i),l=Ca(n,o,r);SC.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var SC,bi=a(()=>{"use strict";"use client";SC=c(P(),1);$e();nu()});var Lj,Vj,To,Pt=a(()=>{"use strict";tu();Lj={[ps]:""},Vj={[wl]:""},To={transitionStatus(e){return e==="starting"?Lj:e==="ending"?Vj:null}}});function Zn(e,t=!1,o=!1,n=!1){let[r,i]=Zb.useState(e&&t?"idle":void 0),[s,l]=Zb.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),j(()=>{if(!e&&s&&r!=="ending"&&o){let d=tn.request(()=>{i("ending")});return()=>{tn.cancel(d)}}},[e,s,r,o]),j(()=>{if(!e||t||r===void 0)return;let d=tn.request(()=>{i(void 0)});return()=>{tn.cancel(d)}},[t,e,r]),j(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=tn.request(()=>{i("idle")});return()=>{tn.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var Zb,ka=a(()=>{"use strict";"use client";Zb=c(P(),1);Ce();Xn()});var Ea=a(()=>{"use strict";bt()});function nt(){let e=qe(xo.create).current;return Ra(e.disposeEffect),e}var vl,xo,so=a(()=>{"use strict";"use client";io();Jp();vl=0,xo=class e{static create(){return new e}currentId=vl;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=vl,o()},t)}isStarted(){return this.currentId!==vl}clear=()=>{this.currentId!==vl&&(clearTimeout(this.currentId),this.currentId=vl)};disposeEffect=()=>this.clear}});var RC=a(()=>{"use strict"});var soe,aoe,CC=a(()=>{"use strict";Pt();soe=Pe.startingStyle,aoe=Pe.endingStyle});var kC=a(()=>{"use strict";RC();CC()});var xe=Ze((loe,EC)=>{"use strict";EC.exports=window.wp.element});function Qb(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jj(document)),e.__wpStyleRuntime}function Bj(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Jb}]`))if(o.getAttribute(Jb)===t)return!0;return!1}function TC(e,t,o){if(!e.head)return;let n=Qb(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Bj(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Jb,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function jj(e){let t=Qb();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)TC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function zj(e,t){let o=Qb();o.styles.set(e,t);for(let n of o.documents.keys())TC(n,e,t)}var Jb,ao,Or=a(()=>{"use strict";Jb="data-wp-hash";typeof process>"u",zj("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");ao={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function tx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Wj(document)),e.__wpStyleRuntime}function Uj(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${ex}]`))if(o.getAttribute(ex)===t)return!0;return!1}function PC(e,t,o){if(!e.head)return;let n=tx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Uj(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ex,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Wj(e){let t=tx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)PC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Gj(e,t){let o=tx();o.styles.set(e,t);for(let n of o.documents.keys())PC(n,e,t)}var ex,Ft,Jn=a(()=>{"use strict";ex="data-wp-hash";typeof process>"u",Gj("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');Ft={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function fs({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=us.useRef(e!==void 0),[i,s]=us.useState(()=>t),l=r&&e!==void 0?e:i,d=us.useCallback(p=>{r||s(p)},[]);return[l,d]}var us,ru=a(()=>{"use strict";"use client";us=c(P(),1)});function IC(){return iu.useContext(ox)}var iu,ox,nx=a(()=>{"use strict";"use client";iu=c(P(),1),ox=iu.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function su(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=Y(r),[,s]=Dr.useState(0),l=qe(qj).current,d=qe($j).current,p=Dr.useRef(0),f=Dr.useRef(!0),u=Dr.useRef(null),h=Dr.useRef(null),g=Y(()=>{f.current||(f.current=!0,s(_=>_+1))}),b=Y((_,C)=>{d.set(_,C),g()}),w=Y(_=>{d.delete(_),g()}),m=Y(_=>{let C=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(R=>{C.set(R.element,{...R.registration.metadata??{},index:R.index}),o.current[R.index]=R.element,n&&(n.current[R.index]=R.registration.label!==void 0?R.registration.label:R.registration.textRef?.current?.textContent??R.element.textContent)}),p.current=o.current.length,C});function x(_){if(h.current?.disconnect(),h.current=null,typeof MutationObserver!="function"||_.length<2)return;let C=new MutationObserver(E=>{if(!Xj(E))return;let M=null;for(let O of _)if(O.isConnected){if(M&&MC(M,O)>0){C.disconnect(),g();return}M=O}});h.current=C;let R=new Set;for(let E=1;E<_.length;E+=1){let M=Kj(_[E-1],_[E]);M&&R.add(M)}R.forEach(E=>C.observe(E,{childList:!0}))}let y=Y(()=>{let[_,C]=Yj(d),R=m(_),E=u.current,M=!E||E.length!==_.length||_.some((O,N)=>{let U=E[N];return O.index!==U.index||O.element!==U.element||O.registration.index!==U.registration.index||O.registration.metadata!==U.registration.metadata});x(C),u.current=_,f.current=!1,M&&(l.forEach(O=>O(R)),i(R))});j(()=>(!f.current&&u.current&&m(u.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,m]),j(()=>{f.current&&y()}),j(()=>()=>{h.current?.disconnect(),f.current=!0},[]);let k=Y(_=>(l.add(_),()=>{l.delete(_)})),v=Dr.useMemo(()=>({register:b,unregister:w,subscribeMapChange:k,nextIndexRef:p}),[b,w,k,p]);return(0,AC.jsx)(ox.Provider,{value:v,children:t})}function $j(){return new Map}function qj(){return new Set}function Yj(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>MC(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function Kj(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function Xj(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function MC(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Dr,AC,rx=a(()=>{"use strict";"use client";Dr=c(P(),1);io();$e();Ce();nx();AC=c(S(),1)});function cu(){let[,e]=au.useState({});return au.useCallback(()=>{e({})},[])}var au,ix=a(()=>{"use strict";"use client";au=c(P(),1)});function Zj(e,t="mui"){let o=lu.useRef(void 0),n=cu(),r=e??o.current;return lu.useEffect(()=>{o.current==null&&(NC+=1,o.current=`${t}-${NC}`,e==null&&n())},[e,t,n]),r}function xi(e,t){if(OC!==void 0){let o=OC();return e??(t?`${t}-${o}`:o)}return Zj(e,t)}var lu,NC,OC,_l=a(()=>{"use strict";"use client";lu=c(P(),1);Gb();ix();NC=0;OC=yl.useId});function at(e){return xi(e,"base-ui")}var Po=a(()=>{"use strict";"use client";_l()});function ue(e,t,o,n){let r=!1,i=!1,s=n??Ve;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ut=a(()=>{"use strict";bt()});var te={};yt(te,{cancelOpen:()=>kz,chipRemovePress:()=>az,clearPress:()=>sz,closePress:()=>rz,closeWatcher:()=>xz,decrementPress:()=>dz,disabled:()=>Tz,drag:()=>_z,escapeKey:()=>bz,focusOut:()=>hz,imperativeAction:()=>Az,incrementPress:()=>lz,initial:()=>Iz,inputBlur:()=>fz,inputChange:()=>pz,inputClear:()=>uz,inputPaste:()=>mz,inputPress:()=>gz,itemPress:()=>nz,keyboard:()=>wz,linkPress:()=>iz,listNavigation:()=>yz,missing:()=>Pz,none:()=>Jj,outsidePress:()=>oz,pointer:()=>vz,popupClose:()=>Cz,scrub:()=>Rz,siblingOpen:()=>Ez,swipe:()=>Mz,trackPress:()=>cz,triggerFocus:()=>tz,triggerHover:()=>ez,triggerPress:()=>Qj,wheel:()=>Sz,windowResize:()=>Nz});var Jj,Qj,ez,tz,oz,nz,rz,iz,sz,az,cz,lz,dz,pz,uz,fz,mz,gz,hz,bz,xz,yz,wz,vz,_z,Sz,Rz,Cz,kz,Ez,Tz,Pz,Iz,Az,Mz,Nz,DC=a(()=>{"use strict";Jj="none",Qj="trigger-press",ez="trigger-hover",tz="trigger-focus",oz="outside-press",nz="item-press",rz="close-press",iz="link-press",sz="clear-press",az="chip-remove-press",cz="track-press",lz="increment-press",dz="decrement-press",pz="input-change",uz="input-clear",fz="input-blur",mz="input-paste",gz="input-press",hz="focus-out",bz="escape-key",xz="close-watcher",yz="list-navigation",wz="keyboard",vz="pointer",_z="drag",Sz="wheel",Rz="scrub",Cz="popup-close",kz="cancel-open",Ez="sibling-open",Tz="disabled",Pz="missing",Iz="initial",Az="imperative-action",Mz="swipe",Nz="window-resize"});var ft=a(()=>{"use strict";DC()});function LC(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=IC(),f=ms.useRef(-1),[u,h]=ms.useState(i==null&&t?()=>{if(f.current===-1){let m=p.current;p.current+=1,f.current=m}return f.current}:-1),g=i??u,b=ms.useRef(null),w=ms.useCallback(m=>{let x=b.current;x&&l(x),b.current=m,m&&s(m,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return j(()=>{if(i==null)return d(m=>{let x=b.current?m.get(b.current)?.index:null;x!=null&&h(x)})},[i,d]),{ref:w,index:g}}var ms,VC=a(()=>{"use strict";"use client";ms=c(P(),1);Ce();nx()});var Moe,Noe,FC=a(()=>{"use strict";Pt();Moe=Pe.startingStyle,Noe=Pe.endingStyle});var HC=a(()=>{"use strict"});var BC=a(()=>{"use strict"});function du(){return typeof window<"u"}function It(e){return pu(e)?(e.nodeName||"").toLowerCase():"#document"}function Fe(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function er(e){var t;return(t=(pu(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function pu(e){return du()?e instanceof Node||e instanceof Fe(e).Node:!1}function Ee(e){return du()?e instanceof Element||e instanceof Fe(e).Element:!1}function Oe(e){return du()?e instanceof HTMLElement||e instanceof Fe(e).HTMLElement:!1}function Ho(e){return!du()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Fe(e).ShadowRoot}function hs(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Ht(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function jC(e){return/^(table|td|th)$/.test(It(e))}function Sl(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function uu(e){let t=Ee(e)?Ht(e):e;return gs(t.transform)||gs(t.translate)||gs(t.scale)||gs(t.rotate)||gs(t.perspective)||!fu()&&(gs(t.backdropFilter)||gs(t.filter))||Vz.test(t.willChange||"")||Fz.test(t.contain||"")}function zC(e){let t=Qn(e);for(;Oe(t)&&!tr(t);){if(uu(t))return t;if(Sl(t))return null;t=Qn(t)}return null}function fu(){return sx==null&&(sx=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),sx}function tr(e){return/^(html|body|#document)$/.test(It(e))}function Ht(e){return Fe(e).getComputedStyle(e)}function Rl(e){return Ee(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Qn(e){if(It(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Ho(e)&&e.host||er(e);return Ho(t)?t.host:t}function UC(e){let t=Qn(e);return tr(t)?(e.ownerDocument||e).body:Oe(t)&&hs(t)?t:UC(t)}function yi(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=UC(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Fe(r);if(i){let l=mu(s);return t.concat(s,s.visualViewport||[],hs(r)?r:[],l&&o?yi(l):[])}else return t.concat(r,yi(r,[],o))}function mu(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var Vz,Fz,gs,sx,ct=a(()=>{"use strict";Vz=/transform|translate|scale|rotate|perspective|filter/,Fz=/paint|layout|strict|content/,gs=e=>!!e&&e!=="none"});function WC(e=!1){let t=gu.useContext(ax);if(t===void 0&&!e)throw new Error(Be(16));return t}var gu,ax,cx=a(()=>{"use strict";"use client";Vt();gu=c(P(),1),ax=gu.createContext(void 0)});function $C(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:GC.useMemo(()=>{let p={onKeyDown(f){o&&t&&f.key!=="Tab"&&f.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var GC,qC=a(()=>{"use strict";"use client";GC=c(P(),1)});function ve(e){return e?.ownerDocument||document}var Bt=a(()=>{"use strict";ct()});function Ta(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(Fe(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var lx=a(()=>{"use strict";Bt()});function Bo(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=Pa.useRef(null),l=WC(!0),d=i??l!==void 0,{props:p}=$C({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),f=Pa.useCallback(()=>{let g=s.current;dx(g)&&d&&t&&p.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,p.disabled,d]);j(f,[f]);let u=Pa.useCallback((g={})=>{let{onClick:b,onMouseDown:w,onKeyUp:m,onKeyDown:x,onPointerDown:y,...k}=g;return ot({onClick(v){if(t){v.preventDefault();return}b?.(v)},onMouseDown(v){t||w?.(v)},onKeyDown(v){if(t||(xl(v),x?.(v),v.baseUIHandlerPrevented))return;let _=v.target===v.currentTarget,C=v.currentTarget,R=dx(C),E=!r&&Hz(C),M=_&&(r?R:!E),O=v.key==="Enter",N=v.key===" ",U=C.getAttribute("role"),I=U?.startsWith("menuitem")||U==="option"||U==="gridcell";if(_&&d&&N){if(v.defaultPrevented&&I)return;v.preventDefault(),(!r||R)&&(v.preventBaseUIHandler(),Ta(C,v));return}if(!M||r||!N&&!O){_&&E&&N&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),O&&(v.preventBaseUIHandler(),Ta(C,v)))},onKeyUp(v){if(!t){if(xl(v),m?.(v),v.target===v.currentTarget&&r&&d&&dx(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),Ta(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}y?.(v)}},r?{type:"button"}:{role:"button"},p,k)},[t,p,d,r]),h=Y(g=>{s.current=g,f()});return{getButtonProps:u,buttonRef:h}}function dx(e){return Oe(e)&&e.tagName==="BUTTON"}function Hz(e){return Oe(e)&&e.tagName==="A"&&!!e.href}var Pa,hu=a(()=>{"use strict";"use client";Pa=c(P(),1);ct();$e();Ce();gi();cx();qC();lx()});var Cl=a(()=>{"use strict";hu()});function _e(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var or=a(()=>{"use strict"});function Je(e){let t=qe(Bz,e).current;return t.next=e,j(t.effect),t}function Bz(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var wi=a(()=>{"use strict";"use client";Ce();io()});var YC=a(()=>{"use strict"});var KC=a(()=>{"use strict"});var XC=a(()=>{"use strict"});var ZC=a(()=>{"use strict"});var JC=a(()=>{"use strict"});var nne,rne,QC=a(()=>{"use strict";Pt();nne=Pe.startingStyle,rne=Pe.endingStyle});var ek=a(()=>{"use strict";KC();XC();BC();ZC();JC();YC();QC()});function qz(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var Yz,Kz,tk,bs,xs,bu=a(()=>{"use strict";({userAgent:Yz,platform:Kz,maxTouchPoints:tk}=qz()),bs=Yz.toLowerCase(),xs=Kz.toLowerCase()});var fx={};yt(fx,{android:()=>nk,apple:()=>ux,ios:()=>px,linux:()=>Zz,mac:()=>rk,windows:()=>Xz});var px,ok,nk,rk,Xz,Zz,ux,mx=a(()=>{"use strict";bu();px=/^i(os$|p)/.test(xs)||xs==="macintel"&&tk>1,ok="android",nk=xs===ok||bs.includes(ok),rk=!px&&xs.startsWith("mac"),Xz=xs.startsWith("win"),Zz=!nk&&/^(linux|chrome os)/.test(xs),ux=rk||px});var hx={};yt(hx,{blink:()=>Qz,gecko:()=>Jz,webkit:()=>gx});var gx,Jz,Qz,ik=a(()=>{"use strict";bu();gx=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Jz=!gx&&bs.includes("firefox"),Qz=!gx&&bs.includes("chrom")});var bx={};yt(bx,{voiceOver:()=>eU});var eU,sk=a(()=>{"use strict";mx();eU=ux});var xx={};yt(xx,{jsdom:()=>tU});var tU,ak=a(()=>{"use strict";bu();tU=/jsdom|happydom/.test(bs)});var yx={};yt(yx,{iOS:()=>oU});var oU,ck=a(()=>{"use strict";oU="@supports (-webkit-touch-callout: none)"});var Qe={};yt(Qe,{engine:()=>hx,env:()=>xx,mediaQuery:()=>yx,os:()=>fx,screenReader:()=>bx});var lk=a(()=>{"use strict";mx();ik();sk();ak();ck()});var on=a(()=>{"use strict";lk()});function xu(e,t){return hs(e)?e:t}function fk(e,t,o){return/hidden|clip/.test(e.getComputedStyle(xu(t,o)).overflowY)}function nU(e){if(typeof document>"u")return!1;let t=ve(e);return Fe(t).innerWidth-t.documentElement.clientWidth>0}function rU(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=ve(e),n=o.documentElement,r=o.body,i=xu(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function iU(e){let t=ve(e),o=t.documentElement,n=t.body,r=xu(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function sU(e){let t=ve(e),o=t.documentElement,n=t.body,r=Fe(o),i=0,s=0,l=!1,d=tn.create();if(Qe.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let g=r.getComputedStyle(o),b=r.getComputedStyle(n),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,dk={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},uk=o.style.scrollBehavior,pk={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let y=o.scrollHeight>o.clientHeight,k=o.scrollWidth>o.clientWidth,v=g.overflowY==="scroll"||b.overflowY==="scroll",_=g.overflowX==="scroll"||b.overflowX==="scroll",C=Math.max(0,r.innerWidth-n.clientWidth),R=Math.max(0,r.innerHeight-n.clientHeight),E=parseFloat(b.marginTop)+parseFloat(b.marginBottom),M=parseFloat(b.marginLeft)+parseFloat(b.marginRight),O=xu(o,n);if(l=rU(e),l){o.style.scrollbarGutter=x,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||v)&&(o.style.overflowY="scroll"),(k||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:E||R?`calc(100dvh - ${E+R}px)`:"100dvh",width:M||C?`calc(100vw - ${M+C}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function f(){Object.assign(o.style,dk),Object.assign(n.style,pk),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=uk)}function u(){f(),d.request(p)}p();let h=_e(r,"resize",u);return()=>{d.cancel(),f(),typeof r.removeEventListener=="function"&&h()}}function yu(e=!0,t=null){j(()=>{if(e)return aU.acquire(t)},[e,t])}var dk,pk,uk,wx,aU,vx=a(()=>{"use strict";"use client";ct();or();on();Bt();Ce();so();Xn();dk={},pk={},uk="";wx=class{lockCount=0;restore=null;timeoutLock=xo.create();timeoutUnlock=xo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=ve(t),n=o.documentElement,r=o.body,i=Fe(n);if(fk(i,n,r)){let l=new i.MutationObserver(()=>{fk(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=Qe.os.ios||!nU(t);this.restore=s?iU(t):sU(t)}},aU=new wx});function Io(e){e.preventDefault(),e.stopPropagation()}function mk(e){return"nativeEvent"in e}function nr(e){return e.pointerType===""&&e.isTrusted?!0:Qe.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Ia(e){return Qe.env.jsdom?!1:!Qe.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(Qe.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function jo(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function gk(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var nn=a(()=>{"use strict";on()});function jt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Ho(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function An(e,t){let o=e;for(;o;){if(Ee(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Ho(o)?o.host:null)}return null}function Ye(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var hk=a(()=>{"use strict";ct()});var kl,_x,El,Tl,Sx,wu,vu=a(()=>{"use strict";kl="data-base-ui-focusable",_x="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",El="ArrowLeft",Tl="ArrowRight",Sx="ArrowUp",wu="ArrowDown"});var T={};yt(T,{align:()=>pU,anchorHidden:()=>kx,closed:()=>Cx,endingStyle:()=>lU,open:()=>Rx,side:()=>dU,startingStyle:()=>cU});var Rx,Cx,cU,lU,kx,dU,pU,bk=a(()=>{"use strict";tu();Rx="data-open",Cx="data-closed",cU=ps,lU=wl,kx="data-anchor-hidden",dU="data-side",pU="data-align"});var Ae={};yt(Ae,{popupOpen:()=>_u,pressed:()=>Ex});var _u,Ex,xk=a(()=>{"use strict";_u="data-popup-open",Ex="data-pressed"});var uU,fU,mU,gU,hU,Aa,yk,Mn,Ma,fe=a(()=>{"use strict";Pt();bk();xk();uU={[_u]:""},fU={[_u]:"",[Ex]:""},mU={[Rx]:""},gU={[Cx]:""},hU={[kx]:""},Aa={open(e){return e?uU:null}},yk={open(e){return e?fU:null}},Mn={open(e){return e?mU:gU},anchorHidden(e){return e?hU:null}},Ma={...Mn,...To}});var Tne,Pl,Su=a(()=>{"use strict";fe();Tne=Ae.popupOpen,Pl="data-trigger-disabled"});function vi(e,t){if(!Ee(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Pl);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(Pl);return!1}function Ru(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function wk(e){return e.matches("html,body")}function Lr(e){return Oe(e)&&e.matches(_x)}function Px(e){return An(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${_x}`)!=null}function Il(e){return e?e.getAttribute("role")==="combobox"&&Lr(e):!1}function vk(e){if(!e||Qe.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function ys(e){return e?e.hasAttribute(kl)?e:e.querySelector(`[${kl}]`)||e:null}var yo=a(()=>{"use strict";ct();on();hk();vu();Su()});function bU(e,t){return t!=null&&!jo(t)?0:typeof e=="function"?e():e}function Nn(e,t,o){let n=bU(e,o);return typeof n=="number"?n:n?.[t]}function Ix(e){return typeof e=="function"?e():e}function Cu(e,t){return t||e==="click"||e==="mousedown"}function _k(e){return e?.includes("mouse")&&e!=="mousedown"}var Al=a(()=>{"use strict";nn();yo()});function xU(e,t){e.current=t.current}function Ax(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=wo.useRef(o),i=wo.useRef(o),s=wo.useRef(null),l=wo.useRef(null),d=nt();return j(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:Nn(r.current,"open"),close:Nn(o,"close")}},[o,s,r,i]),(0,Sk.jsx)(Rk.Provider,{value:wo.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function Mx(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=wo.useContext(Rk),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:f,timeout:u}=r,[h,g]=wo.useState(!1),b=wo.useRef(o);return j(()=>{b.current=o},[o]),j(()=>{function w(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,u.clear()}if(i.current&&!o&&i.current===n){if(g(!1),l){let m=n;return u.start(l,()=>{e.select("open")||i.current&&i.current!==m||w()}),()=>{(b.current||i.current!==m)&&u.clear()}}w()}},[o,n,i,s,l,d,p,u,e]),j(()=>{if(!o)return;let w=p.current,m=i.current;u.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=n,s.current={open:0,close:Nn(d.current,"close")},m!==null&&m!==n?(g(!0),w?.setIsInstantPhase(!0),w?.onOpenChange(!1,ue(te.none))):(g(!1),w?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,u]),j(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,xU(s,d),u.clear()}},[p,i,s,n,d,u]),wo.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:h}),[i,f,s,h])}var wo,Sk,Rk,Ck=a(()=>{"use strict";"use client";wo=c(P(),1);so();Ce();Al();ut();ft();Sk=c(S(),1),Rk=wo.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new xo,currentIdRef:{current:null},currentContextRef:{current:null}})});function co(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var ws=a(()=>{"use strict"});var kk,Na,ku,Eu=a(()=>{"use strict";kk={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Na={...kk,position:"fixed",margin:0,top:0,left:0},ku={...kk,position:"absolute"}});var Tu,Ek,Oa,Nx=a(()=>{"use strict";"use client";Tu=c(P(),1);Ce();on();Eu();Ek=c(S(),1),Oa=Tu.forwardRef(function(t,o){let[n,r]=Tu.useState();return j(()=>{Qe.screenReader.voiceOver&&Qe.engine.webkit&&r("button")},[]),(0,Ek.jsx)("span",{...t,ref:o,style:Na,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function Iu(e,t,o){return On(e,_i(t,o))}function ir(e,t){return typeof e=="function"?e(t):e}function Zt(e){return e.split("-")[0]}function zo(e){return e.split("-")[1]}function Au(e){return e==="x"?"y":"x"}function Ol(e){return e==="y"?"height":"width"}function Ao(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Dl(e){return Au(Ao(e))}function Ik(e,t,o){o===void 0&&(o=!1);let n=zo(e),r=Dl(e),i=Ol(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Ml(s)),[s,Ml(s)]}function Ak(e){let t=Ml(e);return[Pu(e),t,Pu(t)]}function Pu(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function _U(e,t,o){switch(e){case"top":case"bottom":return o?t?Pk:Tk:t?Tk:Pk;case"left":case"right":return t?wU:vU;default:return[]}}function Mk(e,t,o,n){let r=zo(e),i=_U(Zt(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Pu)))),i}function Ml(e){let t=Zt(e);return yU[t]+e.slice(t.length)}function SU(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function Mu(e){return typeof e!="number"?SU(e):{top:e,right:e,bottom:e,left:e}}function Vr(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var _i,On,Si,Nl,rr,yU,Tk,Pk,wU,vU,Fr=a(()=>{"use strict";_i=Math.min,On=Math.max,Si=Math.round,Nl=Math.floor,rr=e=>({x:e,y:e}),yU={left:"right",right:"left",bottom:"top",top:"bottom"};Tk=["left","right"],Pk=["right","left"],wU=["top","bottom"],vU=["bottom","top"]});function Hr(e,t){return t<0||t>=e.length}function vs(e,t){return Ri(e.current,{disabledIndices:t})}function Da(e,t){return Ri(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function Nk(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>Ri(e,{startingIndex:t,decrement:n,disabledIndices:s}),f,u=!1;if(!r)f=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let h=n?-1:e.length;i&&t!==h?f=-1:(f=n?d:l,u=!0)}else f=p();return{index:Hr(e,f)?-1:f,wrapped:u}}function Ri(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&Br(e,i,n));return i}function Br(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!_s(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function RU(e){return e.visibility==="hidden"||e.visibility==="collapse"}function _s(e,t=e?Ht(e):null){return!e||!e.isConnected||!t||RU(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var La=a(()=>{"use strict";ct()});function kU(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Ho(o)?o.host:null}function Dx(e){for(let t of Array.from(e.children))if(It(t)==="summary")return t;return null}function EU(e,t){let o=Dx(t);return!!o&&(e===o||de(o,e))}function Ok(e){let t=e?It(e):"";return e!=null&&e.matches(CU)&&(t!=="summary"||e.parentElement!=null&&It(e.parentElement)==="details"&&Dx(e.parentElement)===e)&&(t!=="details"||Dx(e)==null)&&(t!=="input"||e.type!=="hidden")}function Dk(e){if(!Ok(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=kU(t)){let o=t!==e,n=It(t)==="slot";if(t.hasAttribute("inert")||o&&It(t)==="details"&&!t.open&&!EU(e,t)||t.hasAttribute("hidden")||!n&&!TU(t,o))return!1}return!0}function TU(e,t){let o=Ht(e);return t?o.display!=="none":_s(e,o)}function Lk(e){let t=e.tabIndex;if(t<0){let o=It(e);if(o==="details"||o==="audio"||o==="video"||Oe(e)&&e.isContentEditable)return 0}return t}function Ox(e){if(It(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function PU(e,t){let o=Ox(e);if(!o)return!0;let n=t.find(r=>{let i=Ox(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=Ox(r);return i?.name===o.name&&i.form===o.form})===o}function Vk(e){if(Oe(e)&&It(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Oe(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function Fk(e,t){Vk(e).forEach(o=>{Ok(o)&&t.push(o),Fk(o,t)})}function Hk(e,t,o){Vk(e).forEach(n=>{Oe(n)&&n.matches(t)&&o.push(n),Hk(n,t,o)})}function Nu(e){return Dk(e)&&Lk(e)>=0}function Lx(e){let t=[];return Fk(e,t),t.filter(Dk)}function Ll(e){let t=Lx(e);return t.filter(o=>Lk(o)>=0&&PU(o,t))}function Bk(e,t){let o=Ll(e),n=o.length;if(n===0)return;let r=jt(ve(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function Ou(e){return Bk(ve(e).body,1)||e}function Du(e){return Bk(ve(e).body,-1)||e}function Ss(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function jk(e){Ll(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function Vx(e){let t=[];Hk(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var CU,Lu=a(()=>{"use strict";ct();Bt();yo();La();CU='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function rn(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...rn(e,r.id,o)])}function Fx(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var Va=a(()=>{"use strict"});function sr(e){return`data-base-ui-${e}`}var Vl=a(()=>{"use strict"});function Fa(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(Vu);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Le;let s=requestAnimationFrame(i);return Vu=s,()=>{Vu===s&&(cancelAnimationFrame(s),Vu=0)}}var Vu,Hx=a(()=>{"use strict";bt();Vu=0});function $k(e){return e?Ho(e)?e.host:$k(e.parentNode):null}function IU(e,t,o,{mark:n=!0}){let r=Uk(t,e),i=n?Gk(t,Wk(r),new Set(r)):[],s=[],l=[];if(o){let d=Uk(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);Gk(t,Wk(p),new Set(p)).forEach(u=>{let h=u.getAttribute("aria-hidden"),g=h!==null&&h!=="false",b=(Fl.get(u)||0)+1;Fl.set(u,b),s.push(u),b===1&&g&&Fu.add(u),g||u.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(Hl.get(d)||0)+1;Hl.set(d,p),l.push(d),p===1&&d.setAttribute(zk,"")}),Bx+=1,()=>{s.forEach(d=>{let p=(Fl.get(d)||0)-1;Fl.set(d,p),p||(Fu.has(d)||d.removeAttribute("aria-hidden"),Fu.delete(d))}),n&&l.forEach(d=>{let p=(Hl.get(d)||0)-1;Hl.set(d,p),p||d.removeAttribute(zk)}),Bx-=1,Bx||(Fl=new WeakMap,Fu=new WeakSet,Hl=new WeakMap)}}function jx(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=ve(e[0]).body;return IU(e,r,o,{mark:n})}var zk,Fl,Fu,Hl,Bx,Uk,Wk,Gk,qk=a(()=>{"use strict";ct();Bt();zk="data-base-ui-inert",Fl=new WeakMap,Fu=new WeakSet,Hl=new WeakMap,Bx=0;Uk=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=$k(o);return e.contains(n)?n:null}).filter(o=>o!=null),Wk=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},Gk=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{It(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var Yk,Hu,AU,MU,dre,pre,Kk,Xk,Zk,Rs=a(()=>{"use strict";Yk={style:{transition:"none"}},Hu="data-base-ui-click-trigger",AU="data-base-ui-swipe-ignore",MU="data-swipe-ignore",dre=`[${AU}]`,pre=`[${MU}]`,Kk={fallbackAxisSide:"none"},Xk={fallbackAxisSide:"end"},Zk={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Bu(e={}){let{ref:t,container:o,componentProps:n=Ve,elementProps:r}=e,i=xi(),l=Ux()?.portalNode,[d,p]=mt.useState(null),[f,u]=mt.useState(null),h=Y(m=>{m!==null&&u(m)}),g=mt.useRef(null);j(()=>{if(o===null){g.current&&(g.current=null,u(null),p(null));return}let m=(o&&(pu(o)?o:o.current))??l??document.body;if(m==null){g.current&&(g.current=null,u(null),p(null));return}g.current!==m&&(g.current=m,u(null),p(m))},[o,l]);let b=ie("div",n,{ref:[t,h],props:[{id:i,[NU]:""},r]}),w=d&&b?zx.createPortal(b,d):null;return{node:f,nodeId:mt.isValidElement(b)?b.props.id:void 0,subtree:w}}var mt,zx,Cs,Jk,Ux,NU,Bl,ju=a(()=>{"use strict";"use client";mt=c(P(),1),zx=c(Kn(),1);ct();or();ws();_l();Ce();$e();bt();Nx();Lu();ut();ft();Vl();Ne();Rs();Cs=c(S(),1),Jk=mt.createContext(null),Ux=()=>mt.useContext(Jk),NU=sr("portal");Bl=mt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:f,nodeId:u,subtree:h}=Bu({container:l,ref:o,componentProps:t,elementProps:p}),g=mt.useRef(null),b=mt.useRef(null),w=mt.useRef(null),m=mt.useRef(null),[x,y]=mt.useState(null),k=mt.useRef(!1),v=x?.modal,_=x?.open,C=!!x&&!x.modal&&x.open&&!!f;mt.useEffect(()=>{if(!f||v)return;function E(M){f&&M.relatedTarget&&Ss(M)&&(M.type==="focusin"?k.current&&(Vx(f),k.current=!1):(jk(f),k.current=!0))}return co(_e(f,"focusin",E,!0),_e(f,"focusout",E,!0))},[f,v]),j(()=>{!f||_!==!0||!k.current||(Vx(f),k.current=!1)},[_,f]);let R=mt.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:b,beforeInsideRef:w,afterInsideRef:m,portalNode:f,setFocusManagerState:y}),[f]);return(0,Cs.jsxs)(mt.Fragment,{children:[h,(0,Cs.jsxs)(Jk.Provider,{value:R,children:[C&&f&&(0,Cs.jsx)(Oa,{"data-type":"outside",ref:g,onFocus:E=>{if(Ss(E,f))w.current?.focus();else{let M=x?x.domReference:null;Du(M)?.focus()}}}),C&&f&&(0,Cs.jsx)("span",{role:d,"aria-owns":u,style:Zk}),f&&zx.createPortal(s,f),C&&f&&(0,Cs.jsx)(Oa,{"data-type":"outside",ref:b,onFocus:E=>{if(Ss(E,f))m.current?.focus();else{let M=x?x.domReference:null;Ou(M)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ue(te.focusOut,E.nativeEvent))}}})]})]})})});function Qk(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var eE=a(()=>{"use strict"});var ks,OU,DU,LU,Ci,sn,jr=a(()=>{"use strict";"use client";ks=c(P(),1),OU=c(S(),1),DU=ks.createContext(null),LU=ks.createContext(null),Ci=()=>ks.useContext(DU)?.id||null,sn=e=>{let t=ks.useContext(LU);return e??t}});function VU(e,t){let o=Fe(Ye(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(nr(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function Wx(){ki=ki.filter(e=>e.deref()?.isConnected)}function oE(e){Wx(),e&&It(e)!=="body"&&(ki.push(new WeakRef(e)),ki.length>tE&&(ki=ki.slice(-tE)))}function nE(){return Wx(),ki[ki.length-1]?.deref()}function FU(e){return e?Nu(e)?e:Ll(e)[0]||e:null}function rE(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=Lx(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Nu(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function zl(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:h,beforeContentFocusGuardRef:g,externalTree:b,getInsideElements:w}=e,m=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:k,dataRef:v}=t.context,_=Y(()=>v.current.floatingContext?.nodeId),C=r===!1,R=Il(x)&&C,E=Je(r),M=Je(i),O=Je(s),N=Je(f),U=Je(m),I=sn(b),V=Ux(),A=Jt.useRef(!1),D=Jt.useRef(!1),$=Jt.useRef(!1),B=Jt.useRef(null),L=Jt.useRef(""),F=Jt.useRef(""),K=Jt.useRef(null),G=Jt.useRef(null),Q=ko(K,g,V?.beforeInsideRef),H=ko(G,V?.afterInsideRef),W=nt(),Z=nt(),X=bo(),me=V!=null,oe=ys(y),he=Y((ee=oe)=>ee?Ll(ee):[]),we=Y(()=>w?.().filter(ee=>ee!=null)??[]);Jt.useEffect(()=>{if(n||!d)return;function ee(ae){ae.key==="Tab"&&de(oe,jt(ve(oe)))&&he().length===0&&!R&&Io(ae)}let ge=ve(oe);return _e(ge,"keydown",ee)},[n,oe,d,R,he]),Jt.useEffect(()=>{if(n||!m)return;let ee=ve(oe);function ge(){$.current=!1}function ae(Xe){let le=Ye(Xe),Me=we(),ne=de(y,le)||de(x,le)||de(V?.portalNode,le)||Me.some(Ie=>Ie===le||de(Ie,le));$.current=!ne,F.current=Xe.pointerType||"keyboard",An(le,`[${Hu}]`)&&(D.current=!0,Z.start(0,()=>{D.current=!1}))}function Re(){F.current="keyboard"}return co(_e(ee,"pointerdown",ae,!0),_e(ee,"pointerup",ge,!0),_e(ee,"pointercancel",ge,!0),_e(ee,"keydown",Re,!0),ge)},[n,y,x,oe,m,V,Z,we]),Jt.useEffect(()=>{if(n||!p)return;let ee=ve(oe);function ge(){D.current=!0,Z.start(0,()=>{D.current=!1})}function ae(Me){let ne=Ye(Me);Nu(ne)&&(B.current=ne)}function Re(Me){let ne=Me.relatedTarget,Ie=Me.currentTarget,it=Ye(Me);d&&ne==null&&it!=null&&de(y,it)&&oE(it),queueMicrotask(()=>{let pt=_(),z=t.context.triggerElements,J=we(),Te=ne?.hasAttribute(sr("focus-guard"))&&[K.current,G.current,V?.beforeInsideRef.current,V?.afterInsideRef.current,V?.beforeOutsideRef.current,V?.afterOutsideRef.current,In(h),In(u)].includes(ne),re=!(de(x,ne)||de(y,ne)||de(ne,y)||de(V?.portalNode,ne)||J.some(pe=>pe===ne||de(pe,ne))||z.hasMatchingElement(pe=>de(pe,ne))||Te||I&&(rn(I.nodesRef.current,pt).find(pe=>de(pe.context?.elements.floating,ne)||de(pe.context?.elements.domReference,ne))||Fx(I.nodesRef.current,pt).find(pe=>[pe.context?.elements.floating,ys(pe.context?.elements.floating)].includes(ne)||pe.context?.elements.domReference===ne)));if(Ie===x&&oe&&rE(oe),l&&Ie!==x&&!_s(it)&&jt(ee)===ee.body){if(Oe(oe)&&(oe.focus(),l==="popup")){X.request(()=>{oe.focus()});return}let pe=he(),Tt=B.current,ht=(Tt&&pe.includes(Tt)?Tt:null)||pe[pe.length-1]||oe;Oe(ht)&&ht.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(R||!d)&&ne&&re&&!D.current&&(R||ne!==nE())&&(A.current=!0,t.setOpen(!1,ue(te.focusOut,Me)))})}function Xe(){$.current||(v.current.insideReactTree=!0,W.start(0,()=>{v.current.insideReactTree=!1}))}let le=Oe(x)?x:null;if(!(!y&&!le))return co(le&&_e(le,"focusout",Re),le&&_e(le,"pointerdown",ge),y&&_e(y,"focusin",ae),y&&_e(y,"focusout",Re),y&&V&&_e(y,"focusout",Xe,!0))},[n,x,y,oe,d,I,V,t,p,l,he,R,_,v,W,Z,X,u,h,we]),Jt.useEffect(()=>{if(n||!y||!m)return;let ee=Array.from(V?.portalNode?.querySelectorAll(`[${sr("portal")}]`)||[]),ae=(I?Fx(I.nodesRef.current,_()):[]).find(Ie=>Il(Ie.context?.elements.domReference||null))?.context?.elements.domReference,Xe=[...[y,...ee,K.current,G.current,V?.beforeOutsideRef.current,V?.afterOutsideRef.current,...we()],ae,In(h),In(u),R?x:null].filter(Ie=>Ie!=null),le=jx(Xe,{ariaHidden:d||R,mark:!1}),Me=[y,...ee].filter(Ie=>Ie!=null),ne=jx(Me);return()=>{ne(),le()}},[m,n,x,y,d,V,R,I,_,u,h,we]),j(()=>{if(!m||n||!Oe(oe))return;L.current="",F.current="";let ee=ve(oe),ge=jt(ee);queueMicrotask(()=>{let ae=E.current,Re=typeof ae=="function"?ae(N.current||""):ae;if(Re===void 0||Re===!1||de(oe,ge))return;let le=null,Me=()=>(le==null&&(le=he(oe)),le[0]||oe),ne;Re===!0||Re===null?ne=Me():ne=In(Re),ne=ne||Me();let Ie=de(oe,jt(ee)),it=v.current.openEvent,pt=it?.type==="mousedown"&&nr(it);Fa(ne,{sync:pt,preventScroll:ne===oe,shouldFocus(){if(!U.current)return!1;if(Ie)return!0;let z=jt(ee);return!(z!==ne&&de(oe,z))}})})},[n,m,oe,he,E,N,U,v]);let ce=Jt.useRef(null);j(()=>{if(n||!oe){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ee=ve(oe),ge=jt(ee),ae=N.current==null;oE(ge);function Re(le){if(le.open||(L.current=VU(le.nativeEvent,F.current)),(le.reason===te.focusOut&&le.triggerElement?.hasAttribute(sr("focus-guard"))||le.reason===te.triggerHover&&le.nativeEvent.type==="mouseleave")&&(A.current=!0),le.reason===te.outsidePress)if(le.nested)A.current=!1;else if(nr(le.nativeEvent)||Ia(le.nativeEvent))A.current=!1;else{let Me=!1;ve(oe).createElement("div").focus({get preventScroll(){return Me=!0,!1}}),Me?A.current=!1:A.current=!0}}k.on("openchange",Re);function Xe(le){let Me=M.current,ne=typeof Me=="function"?Me(le):Me;if(ne===void 0||ne===!1)return null;ne===null&&(ne=!0);let Ie=x?.isConnected?x:null,it=ge?.isConnected&&It(ge)!=="body"?ge:null,pt=ae?it||Ie:Ie||it;return pt||(pt=nE()||null),typeof ne=="boolean"?pt:In(ne)||pt||null}return()=>{k.off("openchange",Re);let le=jt(ee),Me=we(),ne=de(y,le)||Me.some(J=>J===le||de(J,le))||I&&rn(I.nodesRef.current,_(),!1).some(J=>de(J.context?.elements.floating,le)),Ie=M.current,it=L.current,pt=Xe(it),z={cancelled:!1};ce.current=z,queueMicrotask(()=>{ce.current===z&&(ce.current=null);let J=FU(pt),Te=O.current??typeof Ie!="boolean";if(!z.cancelled&&Ie&&!A.current&&Oe(J)&&(!(!Te&&J!==le&&le!==ee.body)||ne)){let re={preventScroll:!0};it==="keyboard"&&(re.focusVisible=!0),J.focus(re)}A.current=!1})}},[n,y,oe,M,O,N,k,I,x,_,we]),j(()=>{if(!Qe.engine.webkit||m||!y)return;let ee=jt(ve(y));!Oe(ee)||!Lr(ee)||de(y,ee)&&ee.blur()},[m,y]),j(()=>{if(!(n||!V))return V.setFocusManagerState({modal:d,closeOnFocusOut:p,open:m,onOpenChange:t.setOpen,domReference:x}),()=>{V.setFocusManagerState(null)}},[n,V,d,m,t,p,x]),j(()=>{if(!(n||!oe))return rE(oe),()=>{queueMicrotask(Wx)}},[n,oe]);let be=!n&&(d?!R:!0)&&(me||d);return(0,jl.jsxs)(Jt.Fragment,{children:[be&&(0,jl.jsx)(Oa,{"data-type":"inside",ref:Q,onFocus:ee=>{if(d){let ge=he();Fa(ge[ge.length-1])}else V?.portalNode&&(A.current=!1,Ss(ee,V.portalNode)?Ou(x)?.focus():In(h??V.beforeOutsideRef)?.focus())}}),o,be&&(0,jl.jsx)(Oa,{"data-type":"inside",ref:H,onFocus:ee=>{d?Fa(he()[0]):V?.portalNode&&(p&&(A.current=!0),Ss(ee,V.portalNode)?Du(x)?.focus():In(u??V.afterOutsideRef)?.focus())}})]})}var Jt,jl,tE,ki,iE=a(()=>{"use strict";"use client";Jt=c(P(),1);ct();or();ws();ds();wi();$e();Ce();so();on();Xn();Bt();Nx();yo();nn();Lu();Va();La();ut();ft();Vl();Hx();qk();ju();jr();Rs();Yb();jl=c(S(),1);tE=20,ki=[]});function Wl(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=te.triggerPress}=t,p=e.context.dataRef,f=Ul.useRef(void 0),u=bo(),h=nt(),g=Ul.useMemo(()=>{function b(m,x,y,k){let v=ue(d,x,y);m&&k==="touch"&&l>0?h.start(l,()=>{e.setOpen(!0,v)}):e.setOpen(m,v)}function w(m,x,y){let k=p.current.openEvent,v=e.select("domReferenceElement")!==x;return m&&v||!m||!r?!0:k&&(typeof s=="function"?s():s)?!y(k.type):!1}return{onPointerDown(m){f.current=jo(m.pointerType,!0)&&Ia(m.nativeEvent)?"virtual":m.pointerType},onMouseDown(m){let x=f.current,y=m.nativeEvent,k=e.select("open");if(m.button!==0||n==="click"||jo(x,!0)&&i)return;let v=w(k,m.currentTarget,E=>E==="click"||E==="mousedown"),_=Ye(y),C=Lr(_);if(C||x==="virtual"){b(v,y,C?_:m.currentTarget,x);return}let R=m.currentTarget;u.request(()=>{b(v,y,R,x)})},onClick(m){if(n==="mousedown-only")return;let x=f.current;if(n==="mousedown"&&x){f.current=void 0;return}if(jo(x,!0)&&i)return;let y=e.select("open"),k=w(y,m.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");b(k,m.nativeEvent,m.currentTarget,x)},onKeyDown(){f.current=void 0}}},[p,n,i,d,e,s,r,u,h,l]);return Ul.useMemo(()=>o?{reference:g}:Ve,[o,g])}var Ul,sE=a(()=>{"use strict";"use client";Ul=c(P(),1);Xn();so();bt();yo();nn();ut();ft()});function HU(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,h=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),u-=o||0,h-=n||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,h=l&&t.y!=null?t.y:h),r=!0,{width:p,height:f,x:u,y:h,top:h,right:u+p,bottom:h+f,left:u}}}}function aE(e){return e!=null&&e.clientX!=null}function Gx(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=Mo.useRef(!1),p=Mo.useRef(null),[f,u]=Mo.useState(),[h,g]=Mo.useState([]),b=Y(k=>{e.set("positionReference",k)}),w=Y((k,v,_)=>{d.current||l.current.openEvent&&!aE(l.current.openEvent)||e.set("positionReference",HU(_??s,{x:k,y:v,axis:n,dataRef:l,pointerType:f}))}),m=Y(k=>{r?p.current||(w(k.clientX,k.clientY,k.currentTarget),g([])):w(k.clientX,k.clientY,k.currentTarget)}),x=jo(f)?i:r;Mo.useEffect(()=>{if(!o){b(s);return}if(!x)return;function k(){p.current?.(),p.current=null}let v=Fe(i);function _(C){let R=Ye(C);de(i,R)?k():w(C.clientX,C.clientY)}return!l.current.openEvent||aE(l.current.openEvent)?p.current=_e(v,"mousemove",_):b(s),k},[x,o,i,l,s,e,w,b,h]),Mo.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Mo.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),Mo.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let y=Mo.useMemo(()=>{function k(v){u(v.pointerType)}return{onPointerDown:k,onPointerEnter:k,onMouseMove:m,onMouseEnter:m}},[m]);return Mo.useMemo(()=>o?{reference:y,trigger:y}:{},[o,y])}var Mo,cE=a(()=>{"use strict";"use client";Mo=c(P(),1);or();$e();ct();yo();nn()});function BU(){return!1}function jU(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Es(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=BU,bubbles:l,externalTree:d}=t,p=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:h}=e.context,g=sn(d),b=Y(typeof r=="function"?r:()=>!1),w=typeof r=="function"?b:r,m=w!==!1,x=Y(()=>i),{escapeKey:y,outsidePress:k}=jU(l),v=lo.useRef(!1),_=lo.useRef(!1),C=lo.useRef(!1),R=lo.useRef(!1),E=lo.useRef(!1),M=lo.useRef(""),O=lo.useRef(null),N=nt(),U=nt(),I=nt(),V=Y(()=>{U.clear(),u.current.insideReactTree=!1}),A=Y(H=>{let W=u.current.floatingContext?.nodeId;return(g?rn(g.nodesRef.current,W):[]).some(X=>X.context?.open&&!X.context.dataRef.current[H])}),D=Y(H=>Ru(H,e.select("floatingElement"))||Ru(H,e.select("domReferenceElement"))),$=Y(H=>{s()&&e.setOpen(!1,ue(te.triggerPress,H.nativeEvent))}),B=Y(H=>{if(!p||!o||!n||H.key!=="Escape")return;let W=mk(H)?H.nativeEvent:H;if(E.current||W.isComposing||!y&&A("__escapeKeyBubbles"))return;let Z=ue(te.escapeKey,W);e.setOpen(!1,Z),Z.isCanceled||H.preventDefault(),!y&&!Z.isPropagationAllowed&&H.stopPropagation()}),L=Y(()=>{u.current.insideReactTree=!0,U.start(0,V)}),F=Y(H=>{if(!p||!o||H.button!==0)return;let W=Ye(H.nativeEvent);de(e.select("floatingElement"),W)&&(v.current||(v.current=!0,_.current=!1))}),K=Y(H=>{!p||!o||(H.defaultPrevented||H.nativeEvent.defaultPrevented)&&v.current&&(_.current=!0)});lo.useEffect(()=>{function H(W){W.open||(R.current=!1)}return h.on("openchange",H),()=>{h.off("openchange",H)}},[h]),lo.useEffect(()=>V,[V]),lo.useEffect(()=>{if(!p||!o)return p||(R.current=!1,E.current=!1,M.current="",O.current=null),V;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=k;let H=new xo,W=ve(f);function Z(){I.clear(),E.current=!0}function X(){E.current=!0,I.start(Qe.engine.webkit?5:0,()=>{E.current=!1})}function me(){C.current=!0,H.start(0,()=>{C.current=!1})}function oe(){v.current=!1,_.current=!1}function he(){let z=M.current,J=z==="pen"||!z?"mouse":z,Te=x(),re=typeof Te=="function"?Te():Te;return typeof re=="string"?re:re[J]}function we(z){let J=he();return J==="intentional"&&z.type!=="click"||J==="sloppy"&&z.type==="click"}function ce(z){let J=u.current.floatingContext?.nodeId,Te=g&&rn(g.nodesRef.current,J).some(re=>Ru(z,re.context?.elements.floating));return D(z)||Te}function be(z){if(we(z)){z.type!=="click"&&!D(z)&&(H.clear(),C.current=!1),V();return}if(u.current.insideReactTree){V();return}let J=Ye(z),Te=`[${sr("inert")}]`,re=Ee(J)?J.getRootNode():null,pe=Array.from((Ho(re)?re:ve(e.select("floatingElement"))).querySelectorAll(Te)),Tt=e.context.triggerElements;if(J&&(Tt.hasElement(J)||Tt.hasMatchingElement(tt=>de(tt,J))))return;let ht=Ee(J)?J:null;for(;ht&&!tr(ht);){let tt=Qn(ht);if(tr(tt)||!Ee(tt))break;ht=tt}if(!(pe.length&&Ee(J)&&!wk(J)&&!de(J,e.select("floatingElement"))&&pe.every(tt=>!de(ht,tt)))){if(Oe(J)&&!("touches"in z)){let tt=tr(J),Lt=Ht(J),Vo=/auto|scroll/,fi=tt||Vo.test(Lt.overflowX),Nr=tt||Vo.test(Lt.overflowY),Fo=fi&&J.clientWidth>0&&J.scrollWidth>J.clientWidth,kn=Nr&&J.clientHeight>0&&J.scrollHeight>J.clientHeight,Jo=Lt.direction==="rtl",En=kn&&(Jo?z.offsetX<=J.offsetWidth-J.clientWidth:z.offsetX>J.clientWidth),Mt=Fo&&z.offsetY>J.clientHeight;if(En||Mt)return}if(!ce(z)){if(he()==="intentional"){if(z.detail!==0&&!nr(z)&&!R.current)return;if(C.current){H.clear(),C.current=!1;return}}typeof w=="function"&&!w(z)||A("__outsidePressBubbles")||(e.setOpen(!1,ue(te.outsidePress,z)),V())}}}function ee(z){he()!=="sloppy"||z.pointerType==="touch"||!e.select("open")||!o||D(z)||be(z)}function ge(z){if(he()!=="sloppy"||!e.select("open")||!o||D(z))return;let J=z.touches[0];J&&(O.current={startTime:Date.now(),startX:J.clientX,startY:J.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},N.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function ae(z,J){let Te=Ye(z);if(!Te)return;let re=_e(Te,z.type,()=>{J(z),re()})}function Re(z){M.current="touch",ae(z,ge)}function Xe(z){N.clear(),z.type==="pointerdown"&&(z.button===0&&(R.current=!0),M.current=z.pointerType),!(z.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&ae(z,J=>{J.type==="pointerdown"?ee(J):be(J)})}function le(z){if(z.type==="pointercancel"&&(R.current=!1),!v.current)return;let J=_.current;if(oe(),he()==="intentional"){if(z.type==="pointercancel"){J&&me();return}if(!ce(z)){if(J){me();return}typeof w=="function"&&!w(z)||(H.clear(),C.current=!0,V())}}}function Me(z){if(he()!=="sloppy"||!O.current||D(z))return;let J=z.touches[0];if(!J)return;let Te=Math.abs(J.clientX-O.current.startX),re=Math.abs(J.clientY-O.current.startY),pe=Math.sqrt(Te*Te+re*re);pe>5&&(O.current.dismissOnTouchEnd=!0),pe>10&&(be(z),N.clear(),O.current=null)}function ne(z){ae(z,Me)}function Ie(z){he()!=="sloppy"||!O.current||D(z)||(O.current.dismissOnTouchEnd&&be(z),N.clear(),O.current=null)}function it(z){ae(z,Ie)}let pt=co(n&&co(_e(W,"keydown",B),_e(W,"compositionstart",Z),_e(W,"compositionend",X)),m&&co(_e(W,"click",Xe,!0),_e(W,"pointerdown",Xe,!0),_e(W,"pointerup",le,!0),_e(W,"pointercancel",le,!0),_e(W,"mousedown",Xe,!0),_e(W,"mouseup",le,!0),_e(W,"touchstart",Re,{capture:!0,passive:!0}),_e(W,"touchmove",ne,{capture:!0,passive:!0}),_e(W,"touchend",it,{capture:!0,passive:!0})));return()=>{pt(),H.clear(),oe(),C.current=!1}},[u,f,n,m,w,p,o,y,k,B,V,x,A,D,g,e,N,I]);let G=lo.useMemo(()=>({onKeyDown:B,onPointerDown:$,onClick:$}),[B,$]),Q=lo.useMemo(()=>({onKeyDown:B,onPointerDown:K,onMouseDown:K,onClickCapture:L,onMouseDownCapture(H){L(),F(H)},onPointerDownCapture(H){L(),F(H)},onMouseUpCapture:L,onTouchEndCapture:L,onTouchMoveCapture:L}),[B,L,F,K]);return lo.useMemo(()=>o?{reference:G,floating:Q,trigger:G}:{},[o,G,Q])}var lo,lE=a(()=>{"use strict";"use client";lo=c(P(),1);or();ws();Bt();$e();so();ct();on();jr();ut();ft();Vl();yo();nn();Va()});var dE=a(()=>{"use strict"});var Ha,zu=a(()=>{"use strict";Vt();ut();ft();Ha=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(Be(99,this.componentName,t,this.componentName));o.setOpen(!0,ue(te.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ue(te.imperativeAction))}}});function pE(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),j(()=>{let u={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ee(d)&&(u.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(u.positionReference=d),n.update(u)},[l,r,d,p,n]),n.context.onOpenChange=f,n.context.nested=i,n}var uE=a(()=>{"use strict";"use client";Ce();ct()});function Uu(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=Y(r),{mounted:d,setMounted:p,transitionStatus:f}=Zn(t,!1,!1,s),u=t?!1:n;j(()=>{t&&l(!1)},[t,l]);let h=$x.useRef(d),g=$x.useRef(!1),b=cu(),w=()=>{h.current=!1,p(!1),i()};j(()=>{h.current=d,g.current&&(g.current=!1,!t&&d&&w())});let m=Y(()=>{if(h.current){if(t){g.current=!0,b();return}w()}});return Eo({enabled:d&&!t&&!u,open:t,ref:o,onComplete(){t||m()}}),{mounted:d,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:m}}var $x,qx=a(()=>{"use strict";"use client";$x=c(P(),1);$e();Ce();ix();ka();bi()});function gE(e){return t=>t==="touch"?e.current:!0}function Wu(e,t=!1){let o=xi(),n=Ci()!=null,r=qe(()=>e(o,n)).current;return pE({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function Gu({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function fE(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function zU(e,t){let o=Yx.useRef(null);return Y(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),fE(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),fE(t))})}function Kx(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function Xx(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function hE(e,t,o,n={}){let r=o.reason,i=r===te.triggerHover,s=t&&r===te.triggerFocus,l=!t&&(r===te.triggerPress||r===te.escapeKey),d=Xx(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let f=Kx(e.state,t,o.trigger,d()),u={...n.extraState,...f};s?u.instantType="focus":l?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?mE.flushSync(p):p()}function $u(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=zU(e,o),s=Y(d=>{let p=o.select("open"),f=o.select("activeTriggerId");if(f===e){let u={activeTriggerElement:d,...p?n:null};o.update(u);return}if(f==null&&p&&!o.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(u)}}),l=Y(d=>{i(d),d&&s(d)});return j(()=>(l(t.current),()=>l(null)),[l,t,o,e]),j(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function qu(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=Yx.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");j(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let f=e.select("activeTriggerId"),u=null;if(f){let h=e.context.triggerElements.getById(f);if(h)n.current=f,h!==e.state.activeTriggerElement&&(p.activeTriggerElement=h);else{for(let[g,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=g,p.activeTriggerElement=b,n.current=g;break}p.activeTriggerId===void 0&&(n.current===f?u=f:n.current=null)}}else n.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&d===1){let h=e.context.triggerElements.entries().next();if(!h.done){let[g,b]=h.value;p.activeTriggerId=g,p.activeTriggerElement=b,n.current=g}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),u&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let h=ue(te.none);e.setOpen(!1,h),h.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function Yu(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=Uu({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return qe(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Ku(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve})},[e])}function bE(e,t){j(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),j(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var Yx,mE,Ba,Zx=a(()=>{"use strict";"use client";Yx=c(P(),1),mE=c(Kn(),1);bt();_l();$e();Ce();io();vu();jr();uE();qx();ut();ft();Ba={tabIndex:-1,[kl]:""}});var ar,xE=a(()=>{"use strict";ar=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var yE=a(()=>{"use strict"});function Gl(){return{s:GU,v:void 0,o:null,p:null}}function $U(e){return e instanceof vE?e.deref():e}function qU(e,t={}){let o=Gl(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,f=!1;function u(){l>=r&&(s=o,o=Gl(),l=0)}function h(){let g=o,{length:b}=arguments;for(let x=0,y=b;x<y;x++){let k=arguments[x];if(typeof k=="function"||typeof k=="object"&&k!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let _=v.get(k);_===void 0?(g=Gl(),v.set(k,g)):g=_}else{let v=g.p;v===null&&(g.p=v=new Map);let _=v.get(k);_===void 0?(g=Gl(),v.set(k,g),l++):g=_}}if(g.s===Xu)return g.v;if(s!==null){let x=s;for(let y=0,k=b;y<k;y++){let v=arguments[y],_;if(typeof v=="function"||typeof v=="object"&&v!==null){let C=x.o;_=C!==null?C.get(v):void 0}else{let C=x.p;_=C!==null?C.get(v):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===Xu){let y=g;return y.s=Xu,y.v=x.v,u(),x.v}}let w=g,m=e.apply(null,arguments);if(p++,n){let x=$U(d);x!=null&&n(x,m)&&(m=x,p!==0&&p--),d=typeof m=="object"&&m!==null||typeof m=="function"?new vE(m):m}return w.s=Xu,w.v=m,i&&u(),m}return h.clearCache=()=>{o=Gl(),s=null,l=0,h.resetResultsCount()},h.resultsCount=()=>p,h.resetResultsCount=()=>{p=0},h}function YU(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function KU(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function XU(e){let t=Array.isArray(e[0])?e[0]:e;return KU(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function _E(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),YU(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let f={...o,...d},{memoize:u,memoizeOptions:h=[],argsMemoize:g=qU,argsMemoizeOptions:b=[]}=f,w=wE(h),m=wE(b),x=XU(r),y=u(function(){return i++,p.apply(null,arguments)},...w),k=!0,v=g(function(){s++;let{length:C}=x,R=new Array(C);for(let E=0;E<C;E++)R[E]=x[E].apply(null,arguments);return l=y.apply(null,R),l},...m);return Object.assign(v,{resultFunc:p,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:g})};return Object.assign(n,{withTypes:()=>n}),n}function ZU(e){let t;return{get(o){return t&&e(t.key,o)?t.value:Jx},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function JU(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return Jx}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:f}=p;for(let u=0;u<f;u++){let h=p[u];if(d(h.value,l))return h}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function eW(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function Qx(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=QU,maxSize:r=1,resultEqualityCheck:i}=o,s=eW(n),l=0,d=r<=1?ZU(s):JU(r,s);function p(){let f=d.get(arguments);if(f===Jx){if(f=e.apply(null,arguments),l++,i){let u=d.findMatchingEntry(f,i);u&&(f=u.value,l!==0&&l--)}d.put(arguments,f)}return f}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var UU,WU,vE,GU,Xu,Jx,wE,QU,ey=a(()=>{"use strict";UU=class{constructor(e){this.value=e}deref(){return this.value}},WU=()=>typeof WeakRef>"u"?UU:WeakRef,vE=WU(),GU=0,Xu=1;Jx=Symbol("NOT_FOUND");wE=e=>Array.isArray(e)?e:[e];QU=(e,t)=>e===t});var SE=a(()=>{"use strict";ey()});var RE,tW,oW,fse,CE=a(()=>{"use strict";Vt();ey();SE();RE={maxSize:1,equalityCheck:Object.is},tW=_E({memoize:Qx,memoizeOptions:RE}),oW=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...RE,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[u=>u,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(Be(2));return(u,h,g,b)=>{let w=u.__cacheKey__;w||(w={id:i},u.__cacheKey__=w,i+=1);let m=r.get(w);if(!m){let x=l,y=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{x=[...l.slice(0,-1),()=>y[0],s];break}case 2:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}o&&(x=[...x,o]),m=tW(...x),m.selectorArgs=y,r.set(w,m)}switch(p){case 3:m.selectorArgs[2]=b;case 2:m.selectorArgs[1]=g;case 1:m.selectorArgs[0]=h;case 0:default:}switch(p){case 0:return m(u);case 1:return m(u,h);case 2:return m(u,h,g);default:return m(u,h,g,b)}}}},fse=oW()});var EE=Ze(kE=>{"use strict";var ja=P();function nW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var rW=typeof Object.is=="function"?Object.is:nW,iW=ja.useState,sW=ja.useEffect,aW=ja.useLayoutEffect,cW=ja.useDebugValue;function lW(e,t){var o=t(),n=iW({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return aW(function(){r.value=o,r.getSnapshot=t,ty(r)&&i({inst:r})},[e,o,t]),sW(function(){return ty(r)&&i({inst:r}),e(function(){ty(r)&&i({inst:r})})},[e]),cW(o),o}function ty(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!rW(e,o)}catch{return!0}}function dW(e,t){return t()}var pW=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?dW:lW;kE.useSyncExternalStore=ja.useSyncExternalStore!==void 0?ja.useSyncExternalStore:pW});var $l=Ze((hse,TE)=>{"use strict";TE.exports=EE()});var IE=Ze(PE=>{"use strict";var Zu=P(),uW=$l();function fW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var mW=typeof Object.is=="function"?Object.is:fW,gW=uW.useSyncExternalStore,hW=Zu.useRef,bW=Zu.useEffect,xW=Zu.useMemo,yW=Zu.useDebugValue;PE.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=hW(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=xW(function(){function d(g){if(!p){if(p=!0,f=g,g=n(g),r!==void 0&&s.hasValue){var b=s.value;if(r(b,g))return u=b}return u=g}if(b=u,mW(f,g))return b;var w=n(g);return r!==void 0&&r(b,w)?(f=g,b):(f=g,u=w)}var p=!1,f,u,h=o===void 0?null:o;return[function(){return d(t())},h===null?void 0:function(){return d(h())}]},[t,o,n,r]);var l=gW(e,i[0],i[1]);return bW(function(){s.hasValue=!0,s.value=l},[l]),yW(l),l}});var ME=Ze((xse,AE)=>{"use strict";AE.exports=IE()});function OE(){return ny}function DE(e){oy.push(e)}function ql(e){let t=(o,n)=>{let r=qe(wW).current,i;try{ny=r;for(let s of oy)s.before(r);i=e(o,n);for(let s of oy)s.after(r);r.didInitialize=!0}finally{ny=void 0}return i};return t.displayName=e.displayName||e.name,t}function Ju(e){return NE.forwardRef(ql(e))}function wW(){return{didInitialize:!1}}var NE,oy,ny,za=a(()=>{"use strict";NE=c(P(),1);io();oy=[]});function Qu(e,t,o,n,r){return _W(e,t,o,n,r)}function SW(e,t,o,n,r){let i=LE.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,ry.useSyncExternalStore)(e.subscribe,i,i)}function RW(e,t,o,n,r){let i=OE();if(!i)return SW(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function CW(e,t,o,n,r){return(0,VE.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var LE,ry,VE,vW,_W,ef=a(()=>{"use strict";LE=c(P(),1),ry=c($l(),1),VE=c(ME(),1);Xp();za();vW=Sa(19),_W=vW?RW:CW;DE({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,ry.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var tf,iy=a(()=>{"use strict";ef();tf=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return Qu(this,t,o,n,r)}}});var Ts,an,FE=a(()=>{"use strict";"use client";Ts=c(P(),1);iy();ef();$e();Ce();bt();an=class extends tf{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){Ts.useDebugValue(t);let n=this;j(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;j(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);j(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){Ts.useDebugValue(t);let n=this,r=o!==void 0;j(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return Ts.useDebugValue(t),Qu(this,this.selectors[t],o,n,r)}useContextCallback(t,o){Ts.useDebugValue(t);let n=Y(o??Le);this.context[t]=n}useStateSetter(t){let o=Ts.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var of,kW,EW,HE,BE=a(()=>{"use strict";"use client";of=c(P(),1),kW=c(Kn(),1),EW=c($l(),1),HE=c(S(),1)});var Ua=a(()=>{"use strict";yE();CE();ef();iy();FE();BE()});var zr=a(()=>{"use strict";yo();Va();nn();La();Lu()});var TW,Wa,sy=a(()=>{"use strict";Ua();eE();zr();TW={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Wa=class extends an{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:Qk(),nested:n,triggerElements:i},TW),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&gk(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function rf(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Wa({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve}}function zE(e,t){return t!==void 0&&nf(e)&&Yl(e)===t}function PW(e,t){return zE(e,t)?!0:t!==void 0&&nf(e)&&Yl(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Yl,nf,jE,sf,UE=a(()=>{"use strict";bt();sy();Yl=e=>e.triggerIdProp??e.activeTriggerId,nf=e=>e.openProp??e.open,jE=e=>(e.popupElement?.id??e.floatingId)||void 0;sf={open:nf,mounted:e=>e.mounted,transitionStatus:e=>nf(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Yl,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:jE,isTriggerActive:(e,t)=>t!==void 0&&Yl(e)===t,isOpenedByTrigger:(e,t)=>zE(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Yl(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>PW(e,t)?jE(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function af(e){let t=ay.useCallback(n=>e===void 0?Le:e.subscribeStore(n),[e]),o=ay.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,WE.useSyncExternalStore)(t,o,()=>e?.serverStore)}var ay,WE,GE=a(()=>{"use strict";"use client";ay=c(P(),1),WE=c($l(),1);bt()});var cn=a(()=>{"use strict";dE();zu();Zx();xE();UE();GE()});function cy(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=xi(),i=Ci()!=null,s=qe(()=>new Wa({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new ar,floatingId:r,syncOnly:!1,nested:i})).current;return j(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ee(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var $E=a(()=>{"use strict";"use client";ct();_l();Ce();io();cn();jr();sy()});function dy(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=cr.useRef(!1),l=cr.useRef(null),d=cr.useRef(!0),p=nt();cr.useEffect(()=>{let u=e.select("domReferenceElement");if(!o)return;let h=Fe(u);function g(){let m=e.select("domReferenceElement");!e.select("open")&&Oe(m)&&m===jt(ve(m))&&(s.current=!0,l.current=m)}function b(){d.current=!0}function w(){d.current=!1}return co(_e(h,"blur",g),ly&&_e(h,"keydown",b,!0),ly&&_e(h,"pointerdown",w,!0))},[e,o]),cr.useEffect(()=>{if(!o)return;function u(h){if(h.reason===te.triggerPress||h.reason===te.escapeKey){let g=e.select("domReferenceElement");Ee(g)&&(l.current=g,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,o,e]);let f=cr.useMemo(()=>{function u(){s.current=!1,l.current=null}return{onMouseLeave(){u()},onFocus(h){let g=h.currentTarget;if(s.current){if(l.current===g)return;u()}let b=Ye(h.nativeEvent);if(Ee(b)){if(ly&&!h.relatedTarget){if(!d.current&&!Lr(b))return}else if(!vk(b))return}let w=vi(h.relatedTarget,e.context.triggerElements),{nativeEvent:m,currentTarget:x}=h;if(e.select("open")&&w||!n){e.setOpen(!0,ue(te.triggerFocus,m,x));return}p.start(n,()=>{s.current||e.setOpen(!0,ue(te.triggerFocus,m,x))})},onBlur(h){u();let g=h.relatedTarget,b=h.nativeEvent,w=Ee(g)&&g.hasAttribute(sr("focus-guard"))&&g.getAttribute("data-type")==="outside";p.start(0,()=>{let m=e.select("domReferenceElement"),x=jt(ve(m));!g&&x===m||de(i.current.floatingContext?.refs.floating.current,x)||de(m,x)||w||vi(g??x,e.context.triggerElements)||e.setOpen(!1,ue(te.triggerFocus,b))})}}},[i,n,e,p]);return cr.useMemo(()=>o?{reference:f,trigger:f}:{},[o,f])}var cr,ly,qE=a(()=>{"use strict";"use client";cr=c(P(),1);or();on();ws();Bt();so();ct();Vl();yo();ut();ft();ly=Qe.os.mac&&Qe.engine.webkit});function Ga(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&cf.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),cf.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function lf(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=cf.get(o);i&&i!==e&&Ga(i),Ga(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,cf.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function $a(e){let t=e.context.dataRef.current,o=qe(()=>t.hoverInteractionState??py.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Ra(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var py,cf,df=a(()=>{"use strict";"use client";Jp();io();so();zr();py=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new xo;restTimeout=new xo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},cf=new WeakMap});function fy(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=sn(),f=Ci(),u=$a(e),h=nt(),g=Y(()=>Cu(d.current.openEvent?.type,u.interactedInside)),b=Y(()=>_k(d.current.openEvent?.type)),w=Y(()=>{Ga(u)});j(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,w())},[i,u,w]),uy.useEffect(()=>w,[w]),j(()=>{if(o&&i&&u.handleCloseOptions?.blockPointerEvents&&b()&&Ee(l)&&s){let m=l,x=s,y=ve(s),k=p?.nodesRef.current.find(R=>R.id===f)?.context?.elements.floating;k&&(k.style.pointerEvents="");let v=u.pointerEventsScopeElement!==x?u.pointerEventsScopeElement:null,_=k!==x?k:null,C=u.handleCloseOptions?.getScope?.()??v??_??An(m,"[data-rootownerid]")??y.body;return lf(u,{scopeElement:C,referenceElement:m,floatingElement:x}),()=>{w()}}},[o,i,l,s,u,b,p,f,w]),uy.useEffect(()=>{if(!o)return;function m(){return!!(p&&f&&rn(p.nodesRef.current,f).length>0)}function x(R){let E=Nn(n,"close",u.pointerType),M=()=>{e.setOpen(!1,ue(te.triggerHover,R)),p?.events.emit("floating.closed",R)};E?u.openChangeTimeout.start(E,M):(u.openChangeTimeout.clear(),M())}function y(R){let E=Ye(R);if(!Px(E)){u.interactedInside=!1;return}u.interactedInside=An(E,"[aria-haspopup]")!=null}function k(){u.openChangeTimeout.clear(),h.clear(),p?.events.off("floating.closed",_),w()}function v(R){if(m()&&p){p.events.on("floating.closed",_);return}if(vi(R.relatedTarget,e.context.triggerElements))return;let E=d.current.floatingContext?.nodeId??r,M=R.relatedTarget;if(!(p&&E&&Ee(M)&&rn(p.nodesRef.current,E,!1).some(N=>de(N.context?.elements.floating,M)))){if(u.handler){u.handler(R);return}w(),b()&&!g()&&x(R)}}function _(R){!p||!f||m()||h.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,ue(te.triggerHover,R)),p.events.emit("floating.closed",R)})}let C=s;return co(C&&_e(C,"mouseenter",k),C&&_e(C,"mouseleave",v),C&&_e(C,"pointerdown",y,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,g,w,u,p,f,h])}var uy,YE=a(()=>{"use strict";"use client";uy=c(P(),1);or();ws();Ce();Bt();$e();so();ct();ut();ft();jr();yo();Va();df();Al()});function my(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=IW,externalTree:p,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:h,shouldOpen:g,guardStaleOpen:b=!1}=t,{dataRef:w,events:m}=e.context,x=sn(p),y=$a(e),k=Ei.useRef(!1),v=Je(r),_=Je(n),C=Je(s),R=Je(o),E=Je(g),M=Je(h),O=Y(()=>Cu(w.current.openEvent?.type,y.interactedInside)),N=Y(()=>E.current?.()!==!1),U=Y((A,D,$)=>{let B=e.context.triggerElements;if(B.hasElement(D))return!A||!de(A,D);if(!Ee($))return!1;let L=$;return B.hasMatchingElement(F=>de(F,L))&&(!A||!de(A,L))}),I=Y(()=>{if(!y.handler)return;ve(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),V=Y(()=>{Ga(y)});return f&&(y.handleCloseOptions=r?.__options),Ei.useEffect(()=>I,[I]),Ei.useEffect(()=>{if(!o)return;function A(D){D.open?k.current=!1:(k.current=D.reason===te.triggerHover,I(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return m.on("openchange",A),()=>{m.off("openchange",A)}},[o,m,y,I]),Ei.useEffect(()=>{if(!o)return;function A(K,G=!0){let Q=Nn(_.current,"close",y.pointerType);Q?y.openChangeTimeout.start(Q,()=>{e.setOpen(!1,ue(te.triggerHover,K)),x?.events.emit("floating.closed",K)}):G&&(y.openChangeTimeout.clear(),e.setOpen(!1,ue(te.triggerHover,K)),x?.events.emit("floating.closed",K))}let D=d.current??(f?e.select("domReferenceElement"):null);if(!Ee(D))return;function $(K){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!jo(y.pointerType))return;let G=Ix(C.current),Q=Nn(_.current,"open",y.pointerType),H=Ye(K),W=K.currentTarget??null,Z=e.select("domReferenceElement"),X=W;if(Ee(H)&&!e.context.triggerElements.hasElement(H)){for(let ae of e.context.triggerElements.elements())if(de(ae,H)){X=ae;break}}Ee(W)&&Ee(Z)&&!e.context.triggerElements.hasElement(W)&&de(W,Z)&&(X=Z);let me=X==null?!1:U(Z,X,H),oe=e.select("open"),he=M.current?.()??e.select("transitionStatus")==="ending",we=!oe&&he&&k.current,ce=!me&&Ee(X)&&Ee(Z)&&de(Z,X)&&we,be=G>0&&!Q,ee=me&&(oe||we)||ce,ge=!oe||me;if(ee){N()&&e.setOpen(!0,ue(te.triggerHover,K,X));return}be||(Q?y.openChangeTimeout.start(Q,()=>{ge&&N()&&e.setOpen(!0,ue(te.triggerHover,K,X))}):ge&&N()&&e.setOpen(!0,ue(te.triggerHover,K,X)))}function B(K){if(O()){V();return}I();let G=e.select("domReferenceElement"),Q=ve(G);y.restTimeout.clear(),y.restTimeoutPending=!1;let H=w.current.floatingContext??u?.();if(vi(K.relatedTarget,e.context.triggerElements))return;if(v.current&&H){e.select("open")||y.openChangeTimeout.clear();let Z=d.current;y.handler=v.current({...H,tree:x,x:K.clientX,y:K.clientY,onClose(){V(),I(),R.current&&!O()&&Z===e.select("domReferenceElement")&&A(K,!0)}}),Q.addEventListener("mousemove",y.handler),y.handler(K);return}(y.pointerType==="touch"?!de(e.select("floatingElement"),K.relatedTarget):!0)&&A(K)}function L(K){de(D,K.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let F=b?_e(D,"mouseout",L):void 0;return l?co(_e(D,"mousemove",$,{once:!0}),_e(D,"mouseenter",$),_e(D,"mouseleave",B),F):co(_e(D,"mouseenter",$),_e(D,"mouseleave",B),F)},[I,V,w,_,e,o,v,y,f,U,O,i,l,C,d,x,R,u,M,N,b]),Ei.useMemo(()=>{if(!o)return;function A(D){y.pointerType=D.pointerType}return{onPointerDown:A,onPointerEnter:A,onMouseMove(D){let{nativeEvent:$}=D,B=D.currentTarget,L=e.select("domReferenceElement"),F=e.select("open"),K=U(L,B,D.target);if(i&&!jo(y.pointerType))return;if(F&&K&&y.handleCloseOptions?.blockPointerEvents){let H=e.select("floatingElement");if(H){let W=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;lf(y,{scopeElement:W,referenceElement:B,floatingElement:H})}}let G=Ix(C.current);if(F&&!K||G===0||!K&&y.restTimeoutPending&&D.movementX**2+D.movementY**2<2)return;y.restTimeout.clear();function Q(){if(y.restTimeoutPending=!1,O())return;let H=e.select("open");!y.blockMouseMove&&(!H||K)&&N()&&e.setOpen(!0,ue(te.triggerHover,$,B))}y.pointerType==="touch"?KE.flushSync(()=>{Q()}):K&&F?Q():(y.restTimeoutPending=!0,y.restTimeout.start(G,Q))}}},[o,y,O,U,i,e,C,N])}var Ei,KE,IW,XE=a(()=>{"use strict";"use client";Ei=c(P(),1),KE=c(Kn(),1);or();ws();Bt();$e();wi();ct();ut();ft();jr();yo();nn();df();Al();IW={current:null}});function ZE(e){return Qe.engine.webkit&&e.movementX===0&&e.movementY===0}function uf(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function pf(e,t){return uf(t,e===Sx||e===wu,e===El||e===Tl)}function gy(e,t,o){return uf(t,e===wu,o?e===El:e===Tl)||e==="Enter"||e===" "||e===""}function AW(e,t,o){return uf(t,o?e===El:e===Tl,e===wu)}function MW(e,t,o,n){let r=o?e===Tl:e===El,i=e===Sx;return t==="both"||t==="horizontal"&&n?e==="Escape":uf(t,r,i)}function hy(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:h="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:b=!0,disabledIndices:w=void 0,orientation:m="vertical",triggerOrientation:x=m,parentOrientation:y,id:k,resetOnPointerLeave:v=!0,externalTree:_,nestedReturnFocusRef:C,grid:R}=t,E=R!=null,M=e.useState("open"),O=e.useState("floatingElement"),N=e.useState("domReferenceElement"),U=e.context.dataRef,I=ys(O),V=Il(N),A=Je(I),D=Ci(),$=sn(_),B=Qt.useRef(h),L=Qt.useRef(s??-1),F=Qt.useRef(null),K=Qt.useRef(!0),G=Y(z=>{r(L.current===-1?null:L.current,z)}),Q=Qt.useRef(!!O),H=Qt.useRef(M),W=Qt.useRef(!1),Z=Qt.useRef(!1),X=Qt.useRef(null),me=Je(w),oe=Je(M),he=Je(s),we=Je(v),ce=bo(),be=bo(),ee=Y(()=>{ce.cancel();function z(pe){u||(X.current=Fa(pe,{sync:W.current,preventScroll:!0}))}let J=o.current[L.current],Te=Z.current;J&&z(J),(W.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[L.current]||J;if(!pe)return;J||z(pe),Me&&(Te||!K.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});j(()=>{U.current.orientation=m},[U,m]),j(()=>{M||(F.current=null),(!M||h!=="auto")&&(B.current=h)},[M,h]),j(()=>{i&&(M&&O?(L.current=s??-1,B.current&&s!=null&&(Z.current=!0,G())):Q.current&&(L.current=-1,G()))},[i,M,O,s,G]),j(()=>{if(i){if(!M){W.current=!1;return}if(O)if(n==null){if(W.current=!1,he.current!=null)return;if(Q.current&&(L.current=-1,ee()),(!H.current||!Q.current)&&B.current&&(F.current!=null||B.current===!0&&F.current==null)){let z=0,J=()=>{o.current[0]==null?(z<2&&(z?re=>be.request(re):queueMicrotask)(J),z+=1):(L.current=F.current==null||gy(F.current,x,f)||p?vs(o):Da(o),F.current=null,G())};J()}}else Hr(o.current,n)||(L.current=n,ee(),Z.current=!1)}},[i,M,O,n,he,p,o,x,f,G,ee,be]),j(()=>{if(!i||O||!$||u||!Q.current)return;let z=$.nodesRef.current,J=z.find(pe=>pe.id===D)?.context?.elements.floating,Te=jt(ve(N??J??null)),re=z.some(pe=>pe.context&&de(pe.context.elements.floating,Te));J&&!re&&K.current&&J.focus({preventScroll:!0})},[i,O,N,$,D,u]),j(()=>{H.current=M,Q.current=!!O});let ge=n!=null,ae=Y(z=>{if(!oe.current)return;let J=o.current.indexOf(z.currentTarget);J!==-1&&(L.current!==J||n!==J)&&(L.current=J,G(z))}),Re=Y(()=>y??$?.nodesRef.current.find(z=>z.id===D)?.context?.dataRef?.current.orientation),Xe=Y(()=>vs(o,me.current)),le=Y(z=>{if(K.current=!1,W.current=!0,z.which===229||!oe.current&&z.currentTarget===A.current)return;if(p&&MW(z.key,m,f,E)){pf(z.key,Re())||Io(z),e.setOpen(!1,ue(te.listNavigation,z.nativeEvent));let pe=C?.current??N;Oe(pe)&&pe.focus();return}n!=null&&n!==L.current&&!Hr(o.current,n)&&(L.current=n);let J=L.current,Te=vs(o,w),re=Da(o,w);if(V||(z.key==="Home"&&(Io(z),L.current=Te,G(z)),z.key==="End"&&(Io(z),L.current=re,G(z))),R!=null){let pe=R(z,L.current,o,m,d,f,w,Te,re);if(pe!=null&&pe!==L.current&&(L.current=pe,G(z)),m==="both")return}if(pf(z.key,m)){Io(z);let pe=jt(z.currentTarget.ownerDocument);if(M&&!u&&de(z.currentTarget,pe)&&!o.current.some(tt=>tt!=null&&de(tt,pe))){L.current=gy(z.key,m,f)?Te:re,G(z),n===L.current&&ee();return}let{index:Tt,wrapped:ht}=Nk(o.current,J,{decrement:!gy(z.key,m,f),loopFocus:d,allowEscape:l,disabledIndices:w,minIndex:Te,maxIndex:re});ht&&(W.current=!1),L.current=Tt,G(z)}}),Me=Qt.useMemo(()=>({onFocus(J){W.current=!0,ae(J)},onClick({currentTarget:J}){u||J.focus({preventScroll:!0})},onMouseMove(J){ZE(J)||(W.current=!0,Z.current=!1,g&&ae(J))},onPointerLeave(J){if(!oe.current||!K.current||J.pointerType==="touch")return;W.current=!0;let Te=J.relatedTarget;if(!(!g||o.current.includes(Te))&&we.current&&(X.current?.(),X.current=null,L.current=-1,G(J),!u)){let re=A.current,pe=jt(ve(re));re&&de(re,pe)&&re.focus({preventScroll:!0})}}}),[ae,oe,A,g,o,G,we,u]),ne=Qt.useMemo(()=>u&&M&&ge&&{"aria-activedescendant":`${k}-${n}`},[u,M,ge,k,n]),Ie=Qt.useMemo(()=>({...V?{}:ne,onKeyDown(z){if(z.key==="Tab"&&z.shiftKey&&M&&!u){let J=Ye(z.nativeEvent);if(J&&!de(A.current,J))return;Io(z);let Te=ue(te.focusOut,z.nativeEvent);e.setOpen(!1,Te);let re=C?.current??N;!Te.isCanceled&&Oe(re)&&re.focus();return}le(z)},onPointerMove(z){ZE(z)||(K.current=!0)}}),[ne,le,A,V,e,M,u,N,C]),it=Qt.useMemo(()=>{function z(re){e.setOpen(!0,ue(te.listNavigation,re.nativeEvent,re.currentTarget))}function J(re){h==="auto"&&nr(re.nativeEvent)&&(B.current=!u)}function Te(re){B.current=h,h==="auto"&&Ia(re.nativeEvent)&&(B.current=!0)}return{onKeyDown(re){let pe=e.select("open");K.current=!1;let Tt=re.key.startsWith("Arrow"),ht=AW(re.key,Re(),f),tt=pf(re.key,pe?m:x),Lt=(p?ht:tt)||re.key==="Enter"||re.key.trim()==="";if(u&&pe&&(!p||Lr(re.currentTarget)))return le(re);if(!(!pe&&!b&&Tt)){if(Lt){let Vo=pf(re.key,Re());F.current=p&&Vo?null:re.key}if(p){ht&&(Io(re),pe?(L.current=Xe(),G(re),u&&A.current?.focus()):z(re));return}tt&&(he.current!=null&&(L.current=he.current),Io(re),!pe&&b?z(re):le(re),pe&&G(re))}},onFocus(re){re.target===re.currentTarget&&e.select("open")&&!u&&(L.current=-1,G(re))},onPointerDown:Te,onPointerEnter:Te,onMouseDown:J,onClick:J}},[le,h,Xe,p,G,e,b,m,x,Re,f,he,u,A]),pt=Qt.useMemo(()=>({...ne,...it}),[ne,it]);return Qt.useMemo(()=>i?{reference:pt,floating:Ie,item:Me,trigger:it}:{},[i,pt,Ie,it,Me])}var Qt,JE=a(()=>{"use strict";"use client";Qt=c(P(),1);Xn();Ce();Bt();$e();wi();on();ct();ut();ft();jr();La();vu();yo();Hx();nn()});function by(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:f=null}=t,u=Y(l),h=e.useState("open"),g=nt(),b=Ps.useRef(""),w=Ps.useRef(f??r??-1),m=Ps.useRef(null),x=Y(v=>{function _(V){return n?.current[V]}function C(V){let A=_(V);return A&&!_s(A)||A?.matches(":disabled")?!1:s==null||!Br(en,V,s)}function R(V,A,D=0){if(V.length===0)return-1;let $=(D%V.length+V.length)%V.length,B=A.toLowerCase();for(let L=0;L<V.length;L+=1){let F=($+L)%V.length;if(!(!V[F]?.toLowerCase().startsWith(B)||!C(F)))return F}return-1}let E=o.current;if(b.current.length>0&&v.key===" "&&(Io(v),u?.(!0)),b.current.length>0&&b.current[0]!==" "&&R(E,b.current)===-1&&v.key!==" "&&u?.(!1),E==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;h&&v.key!==" "&&(Io(v),u?.(!0));let M=b.current==="";M&&(w.current=f??r??-1),E.every((V,A)=>V&&C(A)?V[0]?.toLowerCase()!==V[1]?.toLowerCase():!0)&&b.current===v.key&&(b.current="",w.current=m.current),b.current+=v.key,g.start(p,()=>{b.current="",w.current=m.current,u?.(!1)});let U=((M?f??r??-1:w.current)??0)+1,I=R(E,b.current,U);I!==-1?(i?.(I,v),m.current=I):v.key!==" "&&(b.current="",u?.(!1))}),y=Y(v=>{let _=v.relatedTarget,C=e.select("domReferenceElement"),R=e.select("floatingElement");de(C,_)||de(R,_)||(g.clear(),b.current="",w.current=m.current,u?.(!1))});j(()=>{!h&&f!==null||(g.clear(),m.current=null,b.current!==""&&(b.current="",u?.(!1)))},[h,f,g,u]);let k=Ps.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return Ps.useMemo(()=>d?{reference:k,floating:k}:{},[d,k])}var Ps,QE=a(()=>{"use strict";"use client";Ps=c(P(),1);Ce();$e();so();bt();La();yo();nn()});function ff(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function mf(e,t,o,n,r,i,s,l,d,p){let f=!1;return ff(e,t,o,n,r,i)&&(f=!f),ff(e,t,r,i,s,l)&&(f=!f),ff(e,t,s,l,d,p)&&(f=!f),ff(e,t,d,p,o,n)&&(f=!f),f}function OW(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function gf(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function xy(e={}){let{blockPointerEvents:t=!1}=e,o=new xo,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:f})=>{let u=s?.split("-")[0],h=!1,g=null,b=null,w=typeof performance<"u"?performance.now():0;function m(y,k){let v=performance.now(),_=v-w;if(g===null||b===null||_===0)return g=y,b=k,w=v,!1;let C=y-g,R=k-b,E=C*C+R*R,M=_*_*NW;return g=y,b=k,w=v,E<M}function x(){o.clear(),d()}return function(k){o.clear();let v=l.domReference,_=l.floating;if(!v||!_||u==null||r==null||i==null)return;let{clientX:C,clientY:R}=k,E=Ye(k),M=k.type==="mouseleave",O=de(_,E),N=de(v,E);if(O&&(h=!0,!M))return;if(N&&(h=!1,!M)){h=!0;return}if(M&&Ee(k.relatedTarget)&&de(_,k.relatedTarget))return;function U(){return!!(f&&rn(f.nodesRef.current,p).length>0)}function I(){U()||x()}if(U())return;let V=v.getBoundingClientRect(),A=_.getBoundingClientRect(),D=r>A.right-A.width/2,$=i>A.bottom-A.height/2,B=A.width>V.width,L=A.height>V.height,F=(B?V:A).left,K=(B?V:A).right,G=(L?V:A).top,Q=(L?V:A).bottom;if(u==="top"&&i>=V.bottom-1||u==="bottom"&&i<=V.top+1||u==="left"&&r>=V.right-1||u==="right"&&r<=V.left+1){I();return}let H=!1;switch(u){case"top":H=gf(C,R,F,V.top+1,K,A.bottom-1);break;case"bottom":H=gf(C,R,F,A.top+1,K,V.bottom-1);break;case"left":H=gf(C,R,A.right-1,Q,V.left+1,G);break;case"right":H=gf(C,R,V.right-1,Q,A.left+1,G);break;default:}if(H)return;if(h&&!OW(C,R,V)){I();return}if(!M&&m(C,R)){I();return}let W=!1;switch(u){case"top":{let Z=B?st/2:st*4,X=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i+st+1,he=D||B?A.bottom-st:A.top,we=D?B?A.bottom-st:A.top:A.bottom-st;W=mf(C,R,X,oe,me,oe,A.left,he,A.right,we);break}case"bottom":{let Z=B?st/2:st*4,X=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i-st,he=D||B?A.top+st:A.bottom,we=D?B?A.top+st:A.bottom:A.top+st;W=mf(C,R,X,oe,me,oe,A.left,he,A.right,we);break}case"left":{let Z=L?st/2:st*4,X=L||$?i+Z:i-Z,me=L?i-Z:$?i+Z:i-Z,oe=r+st+1,he=$||L?A.right-st:A.left,we=$?L?A.right-st:A.left:A.right-st;W=mf(C,R,he,A.top,we,A.bottom,oe,X,oe,me);break}case"right":{let Z=L?st/2:st*4,X=L||$?i+Z:i-Z,me=L?i-Z:$?i+Z:i-Z,oe=r-st,he=$||L?A.left+st:A.right,we=$?L?A.left+st:A.right:A.left+st;W=mf(C,R,oe,X,oe,me,he,A.top,we,A.bottom);break}default:}W?h||o.start(40,I):I()}};return n.__options={...e,blockPointerEvents:t},n}var e5,NW,st,t5=a(()=>{"use strict";ct();so();yo();Va();e5=.1,NW=e5*e5,st=.5});function o5(e,t,o){let{reference:n,floating:r}=e,i=Ao(t),s=Dl(t),l=Ol(s),d=Zt(t),p=i==="y",f=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,h=n[l]/2-r[l]/2,g;switch(d){case"top":g={x:f,y:n.y-r.height};break;case"bottom":g={x:f,y:n.y+n.height};break;case"right":g={x:n.x+n.width,y:u};break;case"left":g={x:n.x-r.width,y:u};break;default:g={x:n.x,y:n.y}}let b=zo(t);return b&&(g[s]+=h*(b==="end"?1:-1)*(o&&p?-1:1)),g}async function n5(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:h=!1,padding:g=0}=ir(t,e),b=Mu(g),m=l[h?u==="floating"?"reference":"floating":u],x=Vr(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(m)))==null||o?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:f,strategy:d})),y=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,k=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),v=await(i.isElement==null?void 0:i.isElement(k))&&await(i.getScale==null?void 0:i.getScale(k))||{x:1,y:1},_=Vr(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:k,strategy:d}):y);return{top:(x.top-_.top+b.top)/v.y,bottom:(_.bottom-x.bottom+b.bottom)/v.y,left:(x.left-_.left+b.left)/v.x,right:(_.right-x.right+b.right)/v.x}}async function LW(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=Zt(o),l=zo(o),d=Ao(o)==="y",p=s5.has(s)?-1:1,f=i&&d?-1:1,u=ir(t,e),{mainAxis:h,crossAxis:g,alignmentAxis:b}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return l&&typeof b=="number"&&(g=l==="end"?b*-1:b),d?{x:g*f,y:h*p}:{x:h*p,y:g*f}}var DW,r5,i5,s5,a5,c5,l5,d5,p5=a(()=>{"use strict";Fr();Fr();DW=50,r5=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:n5},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=o5(p,n,d),h=n,g=0,b={};for(let w=0;w<i.length;w++){let m=i[w];if(!m)continue;let{name:x,fn:y}=m,{x:k,y:v,data:_,reset:C}=await y({x:f,y:u,initialPlacement:n,placement:h,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});f=k??f,u=v??u,b[x]={...b[x],..._},C&&g<DW&&(g++,typeof C=="object"&&(C.placement&&(h=C.placement),C.rects&&(p=C.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):C.rects),{x:f,y:u}=o5(p,h,d)),w=-1)}return{x:f,y:u,placement:h,strategy:r,middlewareData:b}},i5=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:h,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:w=!0,...m}=ir(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let x=Zt(r),y=Ao(l),k=Zt(l)===l,v=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=h||(k||!w?[Ml(l)]:Ak(l)),C=b!=="none";!h&&C&&_.push(...Mk(l,w,b,v));let R=[l,..._],E=await d.detectOverflow(t,m),M=[],O=((n=i.flip)==null?void 0:n.overflows)||[];if(f&&M.push(E[x]),u){let V=Ik(r,s,v);M.push(E[V[0]],E[V[1]])}if(O=[...O,{placement:r,overflows:M}],!M.every(V=>V<=0)){var N,U;let V=(((N=i.flip)==null?void 0:N.index)||0)+1,A=R[V];if(A&&(!(u==="alignment"?y!==Ao(A):!1)||O.every(B=>Ao(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:V,overflows:O},reset:{placement:A}};let D=(U=O.filter($=>$.overflows[0]<=0).sort(($,B)=>$.overflows[1]-B.overflows[1])[0])==null?void 0:U.placement;if(!D)switch(g){case"bestFit":{var I;let $=(I=O.filter(B=>{if(C){let L=Ao(B.placement);return L===y||L==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(L=>L>0).reduce((L,F)=>L+F,0)]).sort((B,L)=>B[1]-L[1])[0])==null?void 0:I[0];$&&(D=$);break}case"initialPlacement":D=l;break}if(r!==D)return{reset:{placement:D}}}return{}}}},s5=new Set(["left","top"]);a5=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await LW(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},c5=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:y=>{let{x:k,y:v}=y;return{x:k,y:v}}},...p}=ir(e,t),f={x:o,y:n},u=await i.detectOverflow(t,p),h=Ao(r),g=Au(h),b=f[g],w=f[h],m=(y,k)=>Iu(k+u[y==="y"?"top":"left"],k,k-u[y==="y"?"bottom":"right"]);s&&(b=m(g,b)),l&&(w=m(h,w));let x=d.fn({...t,[g]:b,[h]:w});return{...x,data:{x:x.x-o,y:x.y-n,enabled:{[g]:s,[h]:l}}}}}},l5=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:f=!0,crossAxis:u=!0}=ir(e,t),h={x:r,y:i},g=Ao(s),b=Au(g),w=h[b],m=h[g],x=ir(p,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(o=x.mainAxis)!=null?o:0,crossAxis:(n=x.crossAxis)!=null?n:0};if(f){let _=b==="y"?"height":"width",C=l.reference[b]-l.floating[_]+y.mainAxis,R=l.reference[b]+l.reference[_]-y.mainAxis;w<C?w=C:w>R&&(w=R)}if(u){var k,v;let _=b==="y"?"width":"height",C=s5.has(Zt(s)),R=l.reference[g]-l.floating[_]+(C&&((k=d.offset)==null?void 0:k[g])||0)+(C?0:y.crossAxis),E=l.reference[g]+l.reference[_]+(C?0:((v=d.offset)==null?void 0:v[g])||0)-(C?y.crossAxis:0);m<R?m=R:m>E&&(m=E)}return{[b]:w,[g]:m}}}},d5=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=ir(e,t),d=await r.detectOverflow(t,l),p=Zt(o),f=zo(o),u=Ao(o)==="y",{width:h,height:g}=n.floating,b,w;p==="top"||p==="bottom"?(b=p,w=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(w=p,b=f==="end"?"top":"bottom");let m=g-d.top-d.bottom,x=h-d.left-d.right,y=_i(g-d[b],m),k=_i(h-d[w],x),v=t.middlewareData.shift,_=!v,C=y,R=k;v!=null&&v.enabled.x&&(R=x),v!=null&&v.enabled.y&&(C=m),_&&!f&&(u?R=h-2*On(d.left,d.right):C=g-2*On(d.top,d.bottom)),await s({...t,availableWidth:R,availableHeight:C});let E=await r.getDimensions(i.floating);return h!==E.width||g!==E.height?{reset:{rects:!0}}:{}}}}});function m5(e){let t=Ht(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=Si(o)!==i||Si(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function wy(e){return Ee(e)?e:e.contextElement}function qa(e){let t=wy(e);if(!Oe(t))return rr(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=m5(t),s=(i?Si(o.width):o.width)/n,l=(i?Si(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function g5(e){let t=Fe(e);return!fu()||!t.visualViewport?VW:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function FW(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Fe(e)}function Is(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=wy(e),s=rr(1);t&&(n?Ee(n)&&(s=qa(n)):s=qa(e));let l=FW(i,o,n)?g5(i):rr(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&n){let h=Fe(i),g=Ee(n)?Fe(n):n,b=h,w=mu(b);for(;w&&g!==b;){let m=qa(w),x=w.getBoundingClientRect(),y=Ht(w),k=x.left+(w.clientLeft+parseFloat(y.paddingLeft))*m.x,v=x.top+(w.clientTop+parseFloat(y.paddingTop))*m.y;d*=m.x,p*=m.y,f*=m.x,u*=m.y,d+=k,p+=v,b=Fe(w),w=mu(b)}}return Vr({width:f,height:u,x:d,y:p})}function hf(e,t){let o=Rl(e).scrollLeft;return t?t.left+o:Is(er(e)).left+o}function h5(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-hf(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function HW(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=er(n),l=t?Sl(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=rr(1),f=rr(0),u=Oe(n);if((u||!i)&&((It(n)!=="body"||hs(s))&&(d=Rl(n)),u)){let g=Is(n);p=qa(n),f.x=g.x+n.clientLeft,f.y=g.y+n.clientTop}let h=s&&!u&&!i?h5(s,d):rr(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+f.x+h.x,y:o.y*p.y-d.scrollTop*p.y+f.y+h.y}}function BW(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function jW(e){let t=Rl(e),o=e.ownerDocument.body,n=On(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=On(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+hf(e),s=-t.scrollTop;return Ht(o).direction==="rtl"&&(i+=On(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function UW(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Fe(e),i=er(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,f=0;if(s){let h=!fu()||t==="fixed";n?h||(p=-s.offsetLeft,f=-s.offsetTop):(l=s.width,d=s.height,h&&(p=s.offsetLeft,f=s.offsetTop))}if(hf(i)<=0){let h=i.ownerDocument,g=h.body,b=getComputedStyle(g),w=h.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,m=Math.abs(i.clientWidth-g.clientWidth-w),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?m/2:m;x<=zW&&(l-=x)}return{width:l,height:d,x:p,y:f}}function WW(e,t){let o=Is(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=qa(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function u5(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=UW(e,o,t);else if(t==="document")n=jW(er(e));else if(Ee(t))n=WW(t,o);else{let r=g5(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Vr(n)}function GW(e,t){let o=t.get(e);if(o)return o;let n=yi(e,[],!1).filter(l=>Ee(l)&&It(l)!=="body"),r=null,i=Ht(e).position==="fixed",s=i?Qn(e):e;for(;Ee(s)&&!tr(s);){let l=Ht(s),d=uu(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(u=>u!==s):r=l,s=Qn(s)}return t.set(e,n),n}function $W(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Sl(t)?[]:GW(t,this._c):[].concat(o),n],l=u5(t,s[0],r),d=l.top,p=l.right,f=l.bottom,u=l.left;for(let h=1;h<s.length;h++){let g=u5(t,s[h],r);d=On(g.top,d),p=_i(g.right,p),f=_i(g.bottom,f),u=On(g.left,u)}return{width:p-u,height:f-d,x:u,y:d}}function qW(e){let{width:t,height:o}=m5(e);return{width:t,height:o}}function YW(e,t,o){let n=Oe(t),r=er(t),i=o==="fixed",s=Is(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=rr(0);if((n||!i)&&((It(t)!=="body"||hs(r))&&(l=Rl(t)),n)){let h=Is(t,!0,i,t);d.x=h.x+t.clientLeft,d.y=h.y+t.clientTop}!n&&r&&(d.x=hf(r));let p=r&&!n&&!i?h5(r,l):rr(0),f=s.left+l.scrollLeft-d.x-p.x,u=s.top+l.scrollTop-d.y-p.y;return{x:f,y:u,width:s.width,height:s.height}}function yy(e){return Ht(e).position==="static"}function f5(e,t){if(!Oe(e)||Ht(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return er(e)===o&&(o=o.ownerDocument.body),o}function b5(e,t){let o=Fe(e);if(Sl(e))return o;if(!Oe(e)){let r=Qn(e);for(;r&&!tr(r);){if(Ee(r)&&!yy(r))return r;r=Qn(r)}return o}let n=f5(e,t);for(;n&&jC(n)&&yy(n);)n=f5(n,t);return n&&tr(n)&&yy(n)&&!uu(n)?o:n||zC(e)||o}function XW(e){return Ht(e).direction==="rtl"}function x5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function ZW(e,t,o){let n=null,r,i=er(e);function s(){var f;clearTimeout(r),(f=n)==null||f.disconnect(),n=null}function l(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let h=e.getBoundingClientRect(),{left:g,top:b,width:w,height:m}=h;if(f||t(),!w||!m)return;let x=Nl(b),y=Nl(i.clientWidth-(g+w)),k=Nl(i.clientHeight-(b+m)),v=Nl(g),C={rootMargin:-x+"px "+-y+"px "+-k+"px "+-v+"px",threshold:On(0,_i(1,u))||1},R=!0;function E(M){let O=M[0].intersectionRatio;if(!x5(h,e.getBoundingClientRect()))return l();if(O!==u){if(!R)return l();O?l(!1,O):r=setTimeout(()=>{l(!1,1e-7)},1e3)}R=!1}try{n=new IntersectionObserver(E,{...C,root:i.ownerDocument})}catch{n=new IntersectionObserver(E,C)}n.observe(e)}let d=Fe(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function Xl(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=wy(e),f=r||i?[...p?yi(p):[],...t?yi(t):[]]:[];f.forEach(x=>{r&&x.addEventListener("scroll",o),i&&x.addEventListener("resize",o)});let u=p&&l?ZW(p,o,i):null,h=-1,g=null;s&&(g=new ResizeObserver(x=>{let[y]=x;y&&y.target===p&&g&&t&&(g.unobserve(t),cancelAnimationFrame(h),h=requestAnimationFrame(()=>{var k;(k=g)==null||k.observe(t)})),o()}),p&&!d&&g.observe(p),t&&g.observe(t));let b,w=d?Is(e):null;d&&m();function m(){let x=Is(e);w&&!x5(w,x)&&o(),w=x,b=requestAnimationFrame(m)}return o(),()=>{var x;f.forEach(y=>{r&&y.removeEventListener("scroll",o),i&&y.removeEventListener("resize",o)}),u?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(b)}}var VW,zW,KW,Kl,y5,w5,v5,_5,S5,bf,vy=a(()=>{"use strict";p5();Fr();ct();VW=rr(0);zW=25;KW=async function(e){let t=this.getOffsetParent||b5,o=this.getDimensions,n=await o(e.floating);return{reference:YW(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};Kl={convertOffsetParentRelativeRectToViewportRelativeRect:HW,getDocumentElement:er,getClippingRect:$W,getOffsetParent:b5,getElementRects:KW,getClientRects:BW,getDimensions:qW,getScale:qa,isElement:Ee,isRTL:XW};y5=a5,w5=c5,v5=i5,_5=d5,S5=l5,bf=(e,t,o)=>{let n=new Map,r=o??{},i={...Kl,...r.platform,_c:n};return r5(e,t,{...r,platform:i})}});function yf(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!yf(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!yf(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function E5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function R5(e,t){let o=E5(e);return Math.round(t*o)/o}function _y(e){let t=Nt.useRef(e);return xf(()=>{t.current=e}),t}function T5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[f,u]=Nt.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[h,g]=Nt.useState(n);yf(h,n)||g(n);let[b,w]=Nt.useState(null),[m,x]=Nt.useState(null),y=Nt.useCallback(B=>{B!==C.current&&(C.current=B,w(B))},[]),k=Nt.useCallback(B=>{B!==R.current&&(R.current=B,x(B))},[]),v=i||b,_=s||m,C=Nt.useRef(null),R=Nt.useRef(null),E=Nt.useRef(f),M=d!=null,O=_y(d),N=_y(r),U=_y(p),I=Nt.useCallback(()=>{if(!C.current||!R.current)return;let B={placement:t,strategy:o,middleware:h};N.current&&(B.platform=N.current),bf(C.current,R.current,B).then(L=>{let F={...L,isPositioned:U.current!==!1};V.current&&!yf(E.current,F)&&(E.current=F,k5.flushSync(()=>{u(F)}))})},[h,t,o,N,U]);xf(()=>{p===!1&&E.current.isPositioned&&(E.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[p]);let V=Nt.useRef(!1);xf(()=>(V.current=!0,()=>{V.current=!1}),[]),xf(()=>{if(v&&(C.current=v),_&&(R.current=_),v&&_){if(O.current)return O.current(v,_,I);I()}},[v,_,I,O,M]);let A=Nt.useMemo(()=>({reference:C,floating:R,setReference:y,setFloating:k}),[y,k]),D=Nt.useMemo(()=>({reference:v,floating:_}),[v,_]),$=Nt.useMemo(()=>{let B={position:o,left:0,top:0};if(!D.floating)return B;let L=R5(D.floating,f.x),F=R5(D.floating,f.y);return l?{...B,transform:"translate("+L+"px, "+F+"px)",...E5(D.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:L,top:F}},[o,l,D.floating,f.x,f.y]);return Nt.useMemo(()=>({...f,update:I,refs:A,elements:D,floatingStyles:$}),[f,I,A,D,$])}var Nt,C5,k5,QW,eG,xf,Sy,Ry,Cy,ky,Ey,Ty=a(()=>{"use strict";vy();vy();Nt=c(P(),1),C5=c(P(),1),k5=c(Kn(),1),QW=typeof document<"u",eG=function(){},xf=QW?C5.useLayoutEffect:eG;Sy=(e,t)=>{let o=y5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Ry=(e,t)=>{let o=w5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Cy=(e,t)=>({fn:S5(e).fn,options:[e,t]}),ky=(e,t)=>{let o=v5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Ey=(e,t)=>{let o=_5(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var Uo=a(()=>{"use strict";Ck();iE();ju();sE();cE();lE();$E();qE();YE();XE();JE();QE();t5();Ty()});function P5({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,f]=Py.useState(0),[u,h]=Py.useState(0),g=p===0,b=Es(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(w){if(!e.context.outsidePressEnabledRef.current||"button"in w&&w.button!==0)return!1;if("touches"in w){if(w.type==="touchend"){if(w.changedTouches.length!==1||w.touches.length!==0)return!1}else if(w.touches.length!==1)return!1}let m=Ye(w);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===m||y===m||de(m,l)&&!m?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return yu(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(w,m)=>{!e.select("open")&&!e.select("mounted")||(f(w),h(m))}),j(()=>{!n&&!r&&(f(0),h(0))},[n,r]),j(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,u+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,u,t]),Ku(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:u}),null}var Py,I5=a(()=>{"use strict";"use client";Py=c(P(),1);Ce();vx();Uo();zr();cn()});function Gt(e){let t=wf.useContext(Iy);if(!e&&t===void 0)throw new Error(Be(27));return t}var wf,Iy,lr=a(()=>{"use strict";"use client";Vt();wf=c(P(),1),Iy=wf.createContext(void 0)});var Ya,Ay=a(()=>{"use strict";Ua();Ya=class extends an{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function M5(){let e=new ar;return new Ya(Object.freeze(N5(void 0,e)),Object.freeze(O5(e)),A5)}function N5(e,t,o,n=!1){return{...rf(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function O5(e){return{popupRef:vf.createRef(),backdropRef:vf.createRef(),internalBackdropRef:vf.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var vf,A5,_f,My=a(()=>{"use strict";vf=c(P(),1);Ua();Ay();cn();A5={...sf,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},_f=class extends an{constructor(t,o,n){let r=new ar,i=N5(t,r,o,n);super(i,O5(r),A5)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(Kx(this.state,t,o.trigger)))}}});function L5(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:f,triggerId:u,defaultTriggerId:h=null}=t,g=e==="drawer",b=e==="alert-dialog",w=b?!0:d,m=b||l,x=b?"alertdialog":"dialog",y=Gt(!0),k=y!=null,v={modal:w,disablePointerDismissal:m,nested:k,role:x},_=Wu((N,U)=>new _f({open:r,openProp:n,activeTriggerId:h,triggerIdProp:u,...v},N,U),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",u),_.useSyncedValues(v),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let C=_.useState("open"),R=_.useState("mounted"),E=_.useState("payload");bE(_,C),qu(_);let{forceUnmount:M}=Yu(C,_);D5.useImperativeHandle(p,()=>({unmount:M,close:()=>_.setOpen(!1,ue(te.imperativeAction))}),[M,_]);let O=C||R||f!=null;return(0,Zl.jsxs)(Iy.Provider,{value:_,children:[f&&(0,Zl.jsx)(Gu,{handle:f,store:_}),O&&(0,Zl.jsx)(P5,{store:_,parentContext:y?.context,isDrawer:g}),typeof o=="function"?o({payload:E}):o]})}var D5,Zl,V5=a(()=>{"use strict";"use client";D5=c(P(),1);I5();lr();My();ut();ft();cn();Zl=c(S(),1)});var F5,H5,B5=a(()=>{"use strict";"use client";F5=c(P(),1);lr();Ne();fe();H5=F5.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Gt(),p=d.useState("open"),f=d.useState("nested"),u=d.useState("mounted"),h=d.useState("transitionStatus");return ie("div",t,{state:{open:p,transitionStatus:h},ref:[d.context.backdropRef,o],stateAttributesMapping:Ma,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!f})})});var j5,z5,U5=a(()=>{"use strict";"use client";j5=c(P(),1);lr();Ne();Cl();ut();ft();z5=j5.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Gt(),f=p.useState("open"),{getButtonProps:u,buttonRef:h}=Bo({disabled:s,native:l}),g={disabled:s};function b(w){f&&p.setOpen(!1,ue(te.closePress,w.nativeEvent))}return ie("button",t,{state:g,ref:[o,h],props:[{onClick:b},d,u]})})});var W5,G5,$5=a(()=>{"use strict";"use client";W5=c(P(),1);lr();Ne();Po();G5=W5.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),ie("p",t,{ref:o,props:[{id:p},l]})})});function Rf(){let e=Sf.useContext(Ny);if(e===void 0)throw new Error(Be(26));return e}var Sf,Ny,Cf=a(()=>{"use strict";"use client";Vt();Sf=c(P(),1),Ny=Sf.createContext(void 0)});function tG(e){return Oe(e)&&e.tagName==="INPUT"}function Dy(e){return!!(tG(e)&&e.selectionStart!=null||Oe(e)&&e.tagName==="TEXTAREA")}function Ly(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=q5(e,t,"left"),p=kf(e),f=kf(t);o==="ltr"&&(d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-f.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-f.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=q5(e,t,"top"),p=kf(e),f=kf(t);d-f.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-f.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function q5(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function kf(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Ef,Tf,Pf,If,Af,Mf,Ka,Oy,Y5,Jl=a(()=>{"use strict";ct();zr();Ef="ArrowUp",Tf="ArrowDown",Pf="ArrowLeft",If="ArrowRight",Af="Home",Mf="End",Ka=new Set([Ef,Tf,Pf,If,Af,Mf]),Oy="Shift",Y5=[Oy,"Control","Alt","Meta"]});var K5,Nf=a(()=>{"use strict";K5="--nested-dialogs"});var cde,lde,dde,pde,X5,Of=a(()=>{"use strict";fe();cde=T.open,lde=T.closed,dde=T.startingStyle,pde=T.endingStyle,X5="data-nested-dialog-open"});var Df,Hy=a(()=>{"use strict";Pt();fe();Of();Df={...Mn,...To,nestedDialogOpen(e){return e?{[X5]:""}:null}}});var Z5,J5,Q5,e2=a(()=>{"use strict";"use client";Z5=c(P(),1);Uo();lr();Ne();Cf();bi();Jl();cn();Nf();Hy();J5=c(S(),1),Q5=Z5.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Gt(),f=p.useState("descriptionElementId"),u=p.useState("disablePointerDismissal"),h=p.useState("floatingRootContext"),g=p.useState("popupProps"),b=p.useState("modal"),w=p.useState("mounted"),m=p.useState("nested"),x=p.useState("nestedOpenDialogCount"),y=p.useState("open"),k=p.useState("openMethod"),v=p.useState("titleElementId"),_=p.useState("transitionStatus"),C=p.useState("role"),R=h.useState("floatingId");Rf(),Eo({open:y,ref:p.context.popupRef,onComplete(){y&&p.context.onOpenChangeComplete?.(!0)}});let E=l===void 0?gE(p.context.popupRef):l,M=x>0,O=p.useStateSetter("popupElement"),U=ie("div",t,{state:{open:y,nested:m,transitionStatus:_,nestedDialogOpen:M},props:[g,{id:R,"aria-labelledby":v,"aria-describedby":f,role:C,...Ba,hidden:!w,onKeyDown(I){Ka.has(I.key)&&I.stopPropagation()},style:{[K5]:x}},d],ref:[o,p.context.popupRef,O],stateAttributesMapping:Df});return(0,J5.jsx)(zl,{context:h,openInteractionType:k,disabled:!w,closeOnFocusOut:!u,initialFocus:E,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:U})})});function Xa(e){return Sa(19)?e:e?"true":void 0}var Lf=a(()=>{"use strict";Xp()});var t2,o2,Vf,By=a(()=>{"use strict";t2=c(P(),1),o2=c(S(),1),Vf=t2.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,o2.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var n2,Ql,r2,i2=a(()=>{"use strict";"use client";n2=c(P(),1);Lf();Uo();lr();Cf();By();Ql=c(S(),1),r2=n2.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Gt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,Ql.jsx)(Ny.Provider,{value:n,children:(0,Ql.jsxs)(Bl,{ref:o,...r,children:[s&&l===!0&&(0,Ql.jsx)(Vf,{ref:i.context.internalBackdropRef,inert:Xa(!d)}),t.children]})}):null})});var s2,a2,c2=a(()=>{"use strict";"use client";s2=c(P(),1);lr();Ne();Po();a2=s2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("titleElementId",p),ie("h2",t,{ref:o,props:[{id:p},l]})})});function l2(e){let t=ed.useRef(""),o=ed.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:ed.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var ed,d2=a(()=>{"use strict";"use client";ed=c(P(),1)});function dr(e,t){let o=p2.useRef(e),n=Y(t);j(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var p2,Za=a(()=>{"use strict";"use client";p2=c(P(),1);Ce();$e()});function jy(e,t){let o=Y((i,s)=>{(typeof e=="function"?e():e)||t(s||(Qe.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=l2(o);return td.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function u2(e){let[t,o]=td.useState(null),n=jy(e,o);return dr(e,r=>{r&&!e&&o(null)}),td.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var td,zy=a(()=>{"use strict";"use client";td=c(P(),1);$e();d2();on();Za()});var f2,m2,g2=a(()=>{"use strict";"use client";Vt();f2=c(P(),1);za();lr();hu();Ne();fe();Rs();cn();Po();Uo();zy();m2=Ju(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:f,...u}=t,h=Gt(!0),b=af(f)??h;if(!b)throw new Error(Be(79));let w=at(d),m=b.useState("floatingRootContext"),x=b.useState("isOpenedByTrigger",w),y=b.useState("triggerPopupId",w),k=f2.useRef(null),{registerTrigger:v,isMountedByThisTrigger:_}=$u(w,k,b,{payload:p}),{getButtonProps:C,buttonRef:R}=Bo({disabled:s,native:l}),E=Wl(m),M=jy(()=>b.select("open"),U=>{b.set("openMethod",U)}),O={disabled:s,open:x},N=b.useState("triggerProps",_);return ie("button",t,{state:O,ref:[R,o,v,k],props:[E.reference,N,M,{[Hu]:"",id:w,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},u,C],stateAttributesMapping:Aa})})});var h2,b2,x2=a(()=>{"use strict";"use client";h2=c(P(),1);Ne();lr();Cf();Hy();b2=h2.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=Rf(),p=Gt(),f=p.useState("open"),u=p.useState("nested"),h=p.useState("transitionStatus"),g=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),w=p.useStateSetter("viewportElement"),m=g>0;return ie("div",t,{enabled:d||b,state:{open:f,nested:u,transitionStatus:h,nestedDialogOpen:m},ref:[o,w],stateAttributesMapping:Df,props:[{role:"presentation",hidden:!b,style:{pointerEvents:f?void 0:"none"},children:s},l]})})});function y2(){return new od}var od,w2=a(()=>{"use strict";My();ut();ft();zu();od=class extends Ha{constructor(){super(M5(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ue(te.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var v2=a(()=>{"use strict"});var gpe,hpe,bpe,xpe,Uy=a(()=>{"use strict";fe();gpe=T.open,hpe=T.closed,bpe=T.startingStyle,xpe=T.endingStyle});var Ff=a(()=>{"use strict"});var wpe,S2=a(()=>{"use strict";fe();wpe=Ae.popupOpen});var _pe,Spe,Rpe,Cpe,Gy=a(()=>{"use strict";fe();_pe=T.open,Spe=T.closed,Rpe=T.startingStyle,Cpe=T.endingStyle});var C2=a(()=>{"use strict";v2();Uy();Ff();Nf();Of();S2();Gy()});function E2(e){let t=k2.useRef(!0);t.current&&(t.current=!1,e())}var k2,T2=a(()=>{"use strict";"use client";k2=c(P(),1)});function P2(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var I2=a(()=>{"use strict"});function Ur(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function A2(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!P2(e,t,(n,r)=>Ur(n,r,o)):e!==t}function $y(e,t,o){return e?e.some(n=>n===void 0?!1:Ur(t,n,o)):!1}function nd(e,t,o){return e?e.findIndex(n=>n===void 0?!1:Ur(n,t,o)):-1}function rG(e,t){if(t!==qy)return n=>$y(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function Yy(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(rG(t,o)):nd(e,t,o);return r===-1?null:r}function M2(e,t,o,n,r,i){return $y(n,t,r)?i!=null&&e>i&&$y(n,o[i],r)?i:e:e===i?Yy(o,n,r,!0):i}function N2(e,t,o){return e.filter(n=>!Ur(t,n,o))}var qy,rd=a(()=>{"use strict";I2();qy=(e,t)=>Object.is(e,t)});function Hf(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var O2=a(()=>{"use strict"});function iG(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function V2(e){return iG(e?.[0])}function sG(e){return V2(e)?e.flatMap(t=>t.items):e}function F2(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(V2(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function Ky(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Hf(e)}function Ti(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Hf(e.value):Hf(e)}function Xy(e,t,o){function n(){return Ky(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=sG(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function H2(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,L2.jsx)(D2.Fragment,{children:Xy(r,t,o)},i)),n),[])}var D2,L2,Bf=a(()=>{"use strict";"use client";D2=c(P(),1);O2();L2=c(S(),1)});var B2,j2,Zy=a(()=>{"use strict";B2="data-valid",j2="data-invalid"});var As,aG,U2,Ot,Wo=a(()=>{"use strict";Zy();As={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},aG={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},U2={disabled:!1,...aG},Ot={valid(e){return e===null?null:e?{[B2]:""}:{[j2]:""}}}});function lt(e=!0){let t=jf.useContext(Jy);if(t.setValidityData===Le&&!e)throw new Error(Be(28));return t}var jf,cG,Jy,vo=a(()=>{"use strict";"use client";Vt();jf=c(P(),1);bt();Ea();Wo();cG={invalid:void 0,name:void 0,validityData:{state:As,errors:[],error:"",value:"",initialValue:null},setValidityData:Le,disabled:void 0,setTouched:Le,setDirty:Le,setFilled:Le,setFocused:Le,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:U2,registerFieldControl:Le,validation:{getValidationProps:(e,t=Ve)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Le,getInputControl:()=>null,commit:async()=>{},change:Le}},Jy=jf.createContext(cG)});function Pi(e,t,o,n,r=!0,i){let{registerFieldControl:s}=lt(),l=qe(()=>Symbol());j(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),j(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var id=a(()=>{"use strict";"use client";Ce();io();vo()});function po(){return zf.useContext(lG)}var zf,lG,Wr=a(()=>{"use strict";"use client";zf=c(P(),1);Ea();lG=zf.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Le,validationMode:"onSubmit",submitCountRef:{current:0}})});function _t(){return Uf.useContext(Qy)}var Uf,Qy,ln=a(()=>{"use strict";"use client";Uf=c(P(),1);Ea();Qy=Uf.createContext({controlId:void 0,registerControlId:Le,resetControlId:Le,labelId:void 0,setLabelId:Le,messageIds:[],setMessageIds:Le,getDescriptionProps:e=>e})});function Ii(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=_t(),s=at(),l=qe(()=>Symbol()),d=ew.useRef(!1),p=ew.useRef(!1),f=Y(()=>{!d.current||r===Le||(d.current=!1,r(l.current,void 0))});return j(()=>{if(!o||r===Le){f();return}let u;if(t!==void 0)p.current=!0,u=t;else if(p.current)u=s;else{i();return}if(u===void 0){f();return}d.current=!0,r(l.current,u)},[t,o,r,i,s,l,f]),j(()=>f,[f]),(o?n:void 0)??t??s}var ew,sd=a(()=>{"use strict";"use client";ew=c(P(),1);Ce();$e();io();Ea();Po();ln()});function pr(){return Wf.useContext(tw)?.direction??"ltr"}var Wf,tw,Ja=a(()=>{"use strict";"use client";Wf=c(P(),1),tw=Wf.createContext(void 0)});var nue,rue,ow=a(()=>{"use strict";fe();nue=Ae.popupOpen,rue=Ae.pressed});function Qa(e,t,o){let{setFocused:n,focusOwnerRef:r}=lt(),i=Y(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Gf=a(()=>{"use strict";"use client";Ce();$e();vo()});function G2(e,t){let o=dG(t);return e.clientX>=o.left-$f&&e.clientX<=o.right+$f&&e.clientY>=o.top-$f&&e.clientY<=o.bottom+$f}function dG(e){let t=e.getBoundingClientRect(),o=Fe(e);if(Qe.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,f=Math.max(t.width,s,d),u=Math.max(t.height,l,p),h=f-t.width,g=u-t.height;return{left:t.left-h/2,right:t.right+h/2,top:t.top-g/2,bottom:t.bottom+g/2}}var $f,$2=a(()=>{"use strict";Bt();on();$f=5});function q2(e){return e==null?void 0:`${e}-label`}function Y2(e,t){return e??t}var nw=a(()=>{"use strict";"use client"});function K2(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,f]=dn.useState(null),u=dn.useRef(null),h=sn(o),g=dn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=T5({...e,elements:{...g,...p&&{reference:p}}}),w=dn.useCallback(k=>{let v=Ee(k)?{getBoundingClientRect:()=>k.getBoundingClientRect(),getClientRects:()=>k.getClientRects(),contextElement:k}:k;f(v),b.refs.setReference(v)},[b.refs]),m=dn.useMemo(()=>({...b.refs,setPositionReference:w,domReference:u}),[b.refs,w]),x=dn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),y=dn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:m,elements:x,nodeId:t,rootStore:n}),[b,m,x,t,n,l,d]);return j(()=>{s&&(u.current=s)},[s]),j(()=>{n.context.dataRef.current.floatingContext=y;let k=h?.nodesRef.current.find(v=>v.id===t);k&&(k.context=y)}),dn.useMemo(()=>({...b,context:y,refs:m,elements:x,rootStore:n}),[b,m,x,y,n])}var dn,X2=a(()=>{"use strict";"use client";dn=c(P(),1);Ce();Ty();ct();jr()});var pG,Z2,J2=a(()=>{"use strict";Fr();pG=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:f=0}=ir(e,t)||{};if(p==null)return{};let u=Mu(f),h={x:o,y:n},g=Dl(r),b=Ol(g),w=await s.getDimensions(p),m=g==="y",x=m?"top":"left",y=m?"bottom":"right",k=m?"clientHeight":"clientWidth",v=i.reference[b]+i.reference[g]-h[g]-i.floating[b],_=h[g]-i.reference[g],C=l.floating[k]||i.floating[b],R=v/2-_/2,E=C/2-w[b]/2-1,M=Math.min(u[x],E),O=Math.min(u[y],E),N=M,U=C-w[b]-O,I=C/2-w[b]/2+R,V=Iu(N,I,U),A=!d.arrow&&zo(r)!=null&&I!==V&&i.reference[b]/2-(I<N?M:O)-w[b]/2<0,D=A?I<N?I-N:I-U:0;return{[g]:h[g]+D,data:{[g]:V,centerOffset:I-V-D,...A&&{alignmentOffset:D}},reset:A}}}),Z2=(e,t)=>{let{name:o,fn:n}=pG(e);return{name:o,fn:n,options:[e,t]}}});var Q2,eT=a(()=>{"use strict";Q2={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var ec,rw=a(()=>{"use strict";ec={sideX:"left",sideY:"top"}});var qf,Yf,tT,oT,nT,rT,iT,iw=a(()=>{"use strict";qf="--available-width",Yf="--available-height",tT="--anchor-width",oT="--anchor-height",nT="--transform-origin",rT="--positioner-width",iT="--positioner-height"});function pT(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function lT(e,t,o){let{rects:n,placement:r}=e;return{side:pT(t,Zt(r),o),align:zo(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function Kf(e){return uG(e,K2)}function uG(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:h=!1,inline:g,keepMounted:b=!1,floatingRootContext:w,mounted:m,collisionAvoidance:x,shift:y,nodeId:k,adaptiveOrigin:v,lazyFlip:_=!1,externalTree:C}=e,R=x.side||"flip",E=x.align||"flip",M=x.fallbackAxisSide||"end",O=y?.crossAxis??!1,N=y?.rootBoundary,U=typeof o=="function"?o:void 0,I=Y(U),V=U?I:o,A=Je(o),D=Je(m),B=pr()==="rtl",[L,F]=Go.useState(null);!m&&L!==null&&F(null);let K=_==="placement",G=L?Zt(L):null,Q=L&&K?zo(L)||"center":null,H=G||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],W=Q||s,Z=W==="center"?H:`${H}-${W}`,X=p;typeof X=="number"?X={top:X,right:X,bottom:X,left:X}:X&&(X={top:X.top||0,right:X.right||0,bottom:X.bottom||0,left:X.left||0});let me=1,oe=r==="bottom"?me:0,he=r==="top"?me:0,we=r==="right"?me:0,ce=r==="left"?me:0,be={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:X},ee=Go.useRef(null),ge=Je(i),ae=Je(l),Re=typeof i!="function"?i:0,Xe=typeof l!="function"?l:0,le=[];g&&le.push(g),le.push(Sy(Ue=>{let oo=lT(Ue,r,B),ho=typeof ge.current=="function"?ge.current(oo):ge.current,Xt=typeof ae.current=="function"?ae.current(oo):ae.current;return{mainAxis:ho,crossAxis:Xt,alignmentAxis:Xt}},[Re,Xe,B,r]));let Me=E==="none"&&R!=="shift",ne=!Me&&(f||O||R==="shift"),Ie=R==="none"?null:ky({...be,padding:{top:X.top+me+oe,right:X.right+me+ce,bottom:X.bottom+me+he,left:X.left+me+we},mainAxis:!O&&R==="flip",crossAxis:E==="flip"?"alignment":!1,fallbackAxisSideDirection:M}),it=Me?null:Ry({...be,rootBoundary:N,mainAxis:E!=="none",crossAxis:ne,limiter:f||O?void 0:Cy(Ue=>{if(!ee.current)return{};let{width:oo,height:ho}=ee.current.getBoundingClientRect(),Xt=Ao(Zt(Ue.placement)),Yn=Xt==="y"?oo:ho,Co=Xt==="y"?X.left+X.right:X.top+X.bottom;return{offset:Yn/2+Co/2}})},[be,f,O,N,X,E]);R==="shift"||E==="shift"||W==="center"?le.push(it,Ie):le.push(Ie,it),le.push(Ey({...be,apply({elements:{floating:Ue},availableWidth:oo,availableHeight:ho,rects:Xt}){if(!D.current)return;let Yn=Ue.style;Yn.setProperty(aT,`${oo}px`),Yn.setProperty(cT,`${ho}px`);let Co=Fe(Ue).devicePixelRatio||1,{x:wa,y:He,width:xt,height:no}=Xt.reference,Tn=(Math.round((wa+xt)*Co)-Math.round(wa*Co))/Co,Pn=(Math.round((He+no)*Co)-Math.round(He*Co))/Co;Yn.setProperty(tT,`${Tn}px`),Yn.setProperty(oT,`${Pn}px`)}}),Z2(Ue=>({element:ee.current||ve(Ue.elements.floating).createElement("div"),padding:ee.current?u:0}),[u]),{name:"transformOrigin",fn(Ue){let{elements:{floating:oo},middlewareData:ho,placement:Xt,platform:Yn,rects:Co,y:wa}=Ue,He=Zt(Xt),xt=zo(Xt),no=Ao(He)==="y",Tn=ee.current,Pn=typeof i=="function"?i(lT(Ue,r,B)):i,mi;if(!Tn&&xt&&Math.abs(no?ho.shift?.x||0:ho.shift?.y||0)<=1)mi=xt==="start"===(no&&Yn.isRTL?.(oo)===!0)?"100%":"0%";else{let ml=no?ho.arrow?.x||0:ho.arrow?.y||0,Lb=no?Tn?.clientWidth||0:Tn?.clientHeight||0;mi=`${ml+Lb/2}px`}let va=He==="top"||He==="left"?`calc(100% + ${Pn}px)`:`${-Pn}px`;return ne&&no&&Math.abs(ho.shift?.y||0)>Pn&&(va=`${Co.reference.y+Co.reference.height/2-wa}px`),oo.style.setProperty(nT,no?`${mi} ${va}`:`${va} ${mi}`),{}}},Q2,v),j(()=>{!m&&w&&w.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[m,w]);let pt=Go.useMemo(()=>({ancestorScroll:!h,elementResize:!h&&typeof ResizeObserver<"u",layoutShift:!h&&typeof IntersectionObserver<"u"}),[h]),{refs:z,elements:J,x:Te,y:re,middlewareData:pe,update:Tt,placement:ht,context:tt,isPositioned:Lt,floatingStyles:Vo}=t({rootContext:w,open:b?m:void 0,placement:Z,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...Ue)=>Xl(...Ue,pt),nodeId:k,externalTree:C}),{sideX:fi,sideY:Nr}=pe.adaptiveOrigin||ec,Fo=Lt?n:"fixed",kn=Go.useMemo(()=>{let Ue;return Lt?v?Ue={position:Fo,[fi]:Te,[Nr]:re}:Ue={...Vo,position:Fo}:Ue={position:Fo,top:0,left:0},Ue[aT]="100vw",Ue[cT]="100vh",Lt||(Ue.opacity=0),Ue},[v,Fo,fi,Te,Nr,re,Vo,Lt]),Jo=Go.useRef(null);j(()=>{if(!m)return;let Ue=A.current,oo=typeof Ue=="function"?Ue():Ue,Xt=(dT(oo)?oo.current:oo)||null||null;Xt!==Jo.current&&(z.setPositionReference(Xt),Jo.current=Xt)},[m,z,V,A]),Go.useEffect(()=>{if(!m)return;let Ue=A.current;typeof Ue!="function"&&dT(Ue)&&Ue.current!==Jo.current&&(z.setPositionReference(Ue.current),Jo.current=Ue.current)},[m,z,V,A]),Go.useEffect(()=>{if(b&&m&&J.reference&&J.floating)return Xl(J.reference,J.floating,Tt,pt)},[b,m,J,Tt,pt]);let En=Zt(ht),Mt=pT(r,En,B),Qo=zo(ht)||"center",$n=!!pe.hide?.referenceHidden;j(()=>{_&&m&&Lt&&(En!==H||K&&Qo!==W)&&F(ht)},[_,K,m,Lt,ht,En,Qo,H,W]);let qn=Go.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),ls=pe.arrow?.centerOffset!==0;return Go.useMemo(()=>({positionerStyles:kn,arrowStyles:qn,arrowRef:ee,arrowUncentered:ls,side:Mt,align:Qo,physicalSide:En,anchorHidden:$n,refs:z,context:tt,isPositioned:Lt,update:Tt}),[kn,qn,ee,ls,Mt,Qo,En,$n,z,tt,Lt,Tt])}function dT(e){return e!=null&&"current"in e}var Go,aT,cT,sw=a(()=>{"use strict";"use client";Go=c(P(),1);Fr();Bt();Ce();wi();$e();Uo();X2();Ja();J2();eT();rw();iw();aT=qf,cT=Yf});function tc(e){return e==="starting"?Yk:Ve}var Xf=a(()=>{"use strict";bt();Rs()});function Zf(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),ie("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},tc(n),r],stateAttributesMapping:Mn})}var aw=a(()=>{"use strict";"use client";fe();Ne();Xf()});function fT(e,t,o,n){let[r,i]=uT.useState(!1);j(()=>{if(!e||!t||o==null){i(!1);return}let s=ve(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-fG)},[e,t,o]),yu(e&&(!t||r),n)}var uT,fG,mT=a(()=>{"use strict";"use client";uT=c(P(),1);Bt();vx();Ce();fG=20});var gT,hT,bT=a(()=>{"use strict";"use client";gT=c(P(),1);Ne();hT=gT.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return ie("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var xT=a(()=>{"use strict"});var Yue,Kue,yT=a(()=>{"use strict";fe();Yue=Ae.popupOpen,Kue=Ae.pressed});var wT=a(()=>{"use strict"});var Zue,Jue,Que,cw=a(()=>{"use strict";fe();Zue=Ae.popupOpen,Jue=T.startingStyle,Que=T.endingStyle});var vT=a(()=>{"use strict";cw()});var ofe,nfe,rfe,ife,lw=a(()=>{"use strict";fe();ofe=T.open,nfe=T.closed,rfe=T.startingStyle,ife=T.endingStyle});var dw=a(()=>{"use strict"});var afe,cfe,lfe,dfe,pfe,pw=a(()=>{"use strict";fe();afe=T.open,cfe=T.closed,lfe=T.anchorHidden,dfe=T.side,pfe=T.align});var ffe,mfe,gfe,hfe,bfe,xfe,yfe,uw=a(()=>{"use strict";fe();ffe=T.open,mfe=T.closed,gfe=T.startingStyle,hfe=T.endingStyle,bfe=T.side,xfe=T.align,yfe=T.anchorHidden});var vfe,_fe,Sfe,Rfe,fw=a(()=>{"use strict";fe();vfe=T.open,_fe=T.closed,Sfe=T.side,Rfe=T.align});var ET=a(()=>{"use strict"});var TT=a(()=>{"use strict"});var Ai=a(()=>{"use strict"});var PT=a(()=>{"use strict";xT();yT();ow();wT();vT();lw();dw();pw();uw();fw();TT();Ai()});var IT,mw,AT=a(()=>{"use strict";"use client";IT=c(P(),1);hu();Ne();mw=IT.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:f,buttonRef:u}=Bo({disabled:i,focusableWhenDisabled:s,native:l});return ie("button",t,{state:{disabled:i},ref:[o,u],props:[p,f]})})});var MT=a(()=>{"use strict"});var gw=a(()=>{"use strict";AT();MT()});var NT=a(()=>{"use strict"});function Qf(){return Jf.useContext(hw)}var Jf,hw,em=a(()=>{"use strict";"use client";Jf=c(P(),1),hw=Jf.createContext({disabled:!1})});function DT(e,t,o,n=!0,r,i){let[s,l]=OT.useState(),d=at(r?`${r}-label`:void 0),p=!!i?.trim(),u=e??(p?void 0:t)??s;return j(()=>{let h=e||t||p||!n?void 0:SG(o.current,d);s!==h&&l(h)}),u}function SG(e,t){let o=RG(e);if(o)return!o.id&&t&&(o.id=t),o.id||void 0}function RG(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let o=e.id;if(o){let r=e.nextElementSibling;if(r&&r.htmlFor===o)return r}let n=e.labels;return n&&n[0]}var OT,LT=a(()=>{"use strict";"use client";OT=c(P(),1);Ce();Po()});var VT=a(()=>{"use strict"});var Lfe,Vfe,FT=a(()=>{"use strict";Pt();Lfe=Pe.startingStyle,Vfe=Pe.endingStyle});var HT=a(()=>{"use strict";VT();NT();FT()});function Ns(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var tm=a(()=>{"use strict"});function yw(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function BT(e,t){let o=null;for(let n of e.keys())if(yw(n,t)){if(!n.validity.valid)return n;o??=n}return o}function jT(e){return{...As,valid:!e,customError:e}}function xw(e){return e&&e.validationMessage?[e.validationMessage]:[]}function zT(e){let{elementRef:t,formRef:o}=po(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:h}=e,{controlId:g,getDescriptionProps:b}=_t(),w=nt(),m=Gr.useRef(null),x=qe(()=>new Map).current,y=Gr.useRef(0),k=Gr.useRef(null),v=Gr.useCallback((M,O)=>(x.set(M,O),()=>{x.delete(M)}),[x]),_=Y(()=>{let M=BT(x,t.current);return M&&x.get(M)?.controlRef.current||null}),C=Y(async(M,O=!1)=>{y.current+=1;let N=y.current;function U(H,W=l){let Z=h.current??g;if(Z==null)return;let X=o.current.fields.get(Z);if(!X)return;let me=Ns(H,W);o.current.fields.set(Z,{...X,validityData:me})}function I(H,W){let Z=H.valid===!1?W:[];return{value:M,state:H,error:Z[0]??"",errors:Z,initialValue:i.initialValue}}function V(H,W){let Z=H.validity.customError?H.validationMessage:"",X=W.replace(/\r\n?/g,`
`);H.setCustomValidity(X),k.current=[H,X,Z]}function A(){let H=k.current;k.current=null,H&&(!H[0].willValidate||H[0].validationMessage===H[1])&&H[0].setCustomValidity(H[2])}function D(H,W,Z){let X=I(H,W);U(X,Z),n(X)}function $(H){let W=bw.reduce((X,me)=>(X[me]=H.validity[me],X),{}),Z=!1;for(let X of bw)if(X!=="valid"){if(X==="valueMissing"&&W[X])Z=!0;else if(W[X])return W}return Z&&!d.current&&(W.valid=!0,W.valueMissing=!1),W}function B(){return x.size>0?BT(x,t.current):m.current}let L=B();function F(){return L=B(),L?.willValidate?$(L):jT(!1)}if(O){if(p.valid!==!1||!L)return;if(!L.validity.valueMissing){A();let H=B(),W=H?.validity.customError?xw(H):[];D(jT(W.length>0),W,!1);return}for(let H of bw)if(H!=="valid"&&H!=="valueMissing"&&H!=="customError"&&L.validity[H])return}w.clear(),A();let K=F(),G=xw(L),Q=f();if(G.length===0||Q){let H=Array.from(o.current.fields.values()).reduce((X,me)=>(me.name&&(X[me.name]=me.getValue()),X),{}),W=r(M,H),Z;if(typeof W=="object"&&W!==null&&"then"in W){if(K.valid===!1?D(K,G):(u==="onSubmit"||!i.state.customError)&&(K.valid=null,D(K,G)),Z=await W,N!==y.current)return;K=F()}else Z=W;G=Z?[].concat(Z).filter(Boolean):[],G.length>0?(K.valid=!1,K.customError=!0,L?.willValidate&&V(L,G.join(`
`))):G=xw(L)}D(K,G)}),R=Y((M,O=!1)=>{if(w.clear(),y.current+=1,O)return;let N=f();N&&M!==""&&s?w.start(s,()=>{C(M)}):C(M,!N)}),E=Gr.useCallback((M,O={})=>ot(b(O),p.valid===!1&&!p.disabled&&!M?{"aria-invalid":!0}:Ve),[b,p.disabled,p.valid]);return Gr.useMemo(()=>({getValidationProps:E,inputRef:m,registeredInputs:x,registerInput:v,getInputControl:_,commit:C,change:R}),[E,x,v,_,C,R])}var Gr,bw,ww=a(()=>{"use strict";"use client";Gr=c(P(),1);bt();so();$e();io();ln();gi();Wo();Wr();tm();bw=Object.keys(As)});var UT=a(()=>{"use strict"});var WT=a(()=>{"use strict";UT()});var GT=a(()=>{"use strict"});var $T=a(()=>{"use strict"});var Jfe,Qfe,qT=a(()=>{"use strict";Pt();Jfe=Pe.startingStyle,Qfe=Pe.endingStyle});var YT=a(()=>{"use strict";$T();qT();HC();GT();FC()});function KT(e,t){let o=at(e);return j(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var XT=a(()=>{"use strict";"use client";Ce();Po()});function om(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=_t(),d=Y(g=>{l(g),r?.(g)}),p=KT(t,d),f=s??o;function u(g){if(i){i(g,f);return}if(!f)return;let b=AG(g.currentTarget,f);Oe(b)&&MG(b)}function h(g){let b=Ye(g.nativeEvent);An(b,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!n&&u(g))}return n?{id:p,htmlFor:f,onMouseDown:h}:{id:p,onClick:h,onPointerDown(g){g.preventDefault()}}}function AG(e,t){let o=e.getRootNode();for(;Ho(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return ve(e).getElementById(t)}function MG(e){e.focus({focusVisible:!0})}var vw=a(()=>{"use strict";"use client";ct();Bt();$e();zr();XT();ln()});var oc,ZT,JT=a(()=>{"use strict";"use client";oc=c(P(),1);ka();bi();Ne();Pt();ZT=oc.memo(oc.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=oc.useRef(null),{transitionStatus:f,setMounted:u}=Zn(l),g=ie("span",t,{ref:[o,p],state:{selected:l,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:To});return Eo({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||u(!1)}}),g}))});var QT=a(()=>{"use strict"});var eP=a(()=>{"use strict"});var bme,xme,tP=a(()=>{"use strict";fe();bme=Ae.popupOpen,xme=Ae.pressed});var wme,vme,oP=a(()=>{"use strict";Pt();wme=Pe.startingStyle,vme=Pe.endingStyle});var nP=a(()=>{"use strict";QT();ow();eP();tP();lw();dw();pw();uw();fw();ET();oP();cw();Ai()});var _w=a(()=>{"use strict"});function iP(e){let t=nm.useContext(VG);if(t===void 0&&!e)throw new Error(Be(69));return t}var nm,VG,sP=a(()=>{"use strict";"use client";Vt();nm=c(P(),1),VG=nm.createContext(void 0)});function rm(e){let[t,o]=aP.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var aP,Sw=a(()=>{"use strict";"use client";aP=c(P(),1)});function Rw(e){let t=Ht(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(Si(o)!==i||Si(n)!==s)&&(o=i,n=s),{width:o,height:n}}var cP=a(()=>{"use strict";Fr();ct()});var ad,cd,Cw=a(()=>{"use strict";ad="--popup-width",cd="--popup-height"});function pP(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=Ca(t,!0),f=bo(),u=am.useRef(null),h=Y(i),g=Y(s),b=am.useMemo(()=>FG(l,d),[l,d]);j(()=>{if(!r){u.current=null;return}if(!t||!o)return;let w=dP(t,b);kw(t,"auto");let m=sm(t,"position","static"),x=sm(t,"transform","none"),y=sm(t,"scale","1"),k=dP(o,{[qf]:"max-content",[Yf]:"max-content"});function v(){m(),x(),k(),y()}if(h?.(),u.current===null){im(o,"max-content");let E=Rw(t);return u.current=E,im(o,E),v(),g?.(null,E),w}im(o,"max-content");let _=u.current,C=Rw(t);u.current=C,kw(t,_),v(),g?.(_,C),im(o,C);let R=new AbortController;return f.request(()=>{kw(t,C),p(()=>{t.style.setProperty(ad,"auto"),t.style.setProperty(cd,"auto")},R.signal)}),()=>{R.abort(),f.cancel(),w()}},[n,t,o,p,f,r,h,g,b])}function FG(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Ve:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function sm(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function dP(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(sm(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Le}function kw(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(ad,o),e.style.setProperty(cd,n)}function im(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(rT,o),e.style.setProperty(iT,n)}var am,uP=a(()=>{"use strict";"use client";am=c(P(),1);Xn();Ce();$e();bt();nu();cP();Cw();iw()});var fP,mP,cm,gP=a(()=>{"use strict";"use client";fP=c(P(),1);Ja();mP=c(S(),1),cm=function(t){let{direction:o="ltr"}=t,n=fP.useMemo(()=>({direction:o}),[o]);return(0,mP.jsx)(tw.Provider,{value:n,children:t.children})}});var hP=a(()=>{"use strict";gP();Ja()});var lm=a(()=>{"use strict";hP()});var bP,xP=a(()=>{"use strict";Bt();Fr();rw();bP={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=Fe(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:ec};let u=await i.getOffsetParent?.(r),h={width:0,height:0};if(s==="fixed"&&d?.visualViewport)h={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let y=ve(r);h={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(h=await i.getDimensions(u));let g=Zt(l),b=t,w=o;g==="left"&&(b=h.width-(t+n.width)),g==="top"&&(w=h.height-(o+n.height));let m=g==="left"?"right":ec.sideX,x=g==="top"?"bottom":ec.sideY;return{x:b,y:w,data:{sideX:m,sideY:x}}}}});var yP,wP=a(()=>{"use strict";yP="data-activation-direction"});function RP(e){let{store:t,side:o,children:n}=e,r=pr(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),h=rm(l?i:null),g=zG(s,d),b=eo.useRef(null),[w,m]=eo.useState(null),[x,y]=eo.useState(null),k=eo.useRef(null),v=eo.useRef(null),_=Ca(k,!0),C=bo(),R=eo.useRef(null),[E,M]=eo.useState(null),[O,N]=eo.useState(!1);j(()=>(t.set("adaptiveOrigin",bP),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let U=Y(()=>{k.current?.style.setProperty("animation","none"),k.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),I=Y(L=>{k.current?.style.removeProperty("animation"),k.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),L&&M(L)}),V=Y(()=>{R.current?.abort();let L=new AbortController;R.current=L,_(()=>{m(null),M(null),b.current=null},L.signal)}),A=eo.useRef(null);j(()=>{(!l||!p)&&(A.current=null)},[l,p]),j(()=>{if(l&&i&&h&&i!==h&&A.current!==i&&b.current){m(b.current),N(!0);let L=jG(h,i);y(L),A.current=i}},[l,i,h]),j(()=>{w!=null&&(R.current?.abort(),N(!0),C.request(()=>{_P.flushSync(()=>{N(!1)}),V()}))},[g,w,V,C]),j(()=>{let L=k.current;if(!L)return;let F=ve(L).createElement("div");for(let K of Array.from(L.childNodes))F.appendChild(K.cloneNode(!0));b.current=F});let D=w!=null,$;D?$=(0,nc.jsxs)(eo.Fragment,{children:[(0,nc.jsx)("div",{"data-previous":!0,inert:Xa(!0),ref:v,style:{...E?{[ad]:`${E.width}px`,[cd]:`${E.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,nc.jsx)("div",{"data-current":!0,ref:k,"data-starting-style":O?"":void 0,children:n},g)]}):$=(0,nc.jsx)("div",{"data-current":!0,ref:k,children:n},g),j(()=>{let L=v.current;!L||!w||L.replaceChildren(...Array.from(w.childNodes))},[w]),pP({popupElement:f,positionerElement:u,mounted:p,content:d,onMeasureLayout:U,onMeasureLayoutComplete:I,side:o,direction:r});let B={activationDirection:BG(x),transitioning:D};return{children:$,state:B}}function BG(e){if(e)return`${vP(e.horizontal,5,"right","left")} ${vP(e.vertical,5,"down","up")}`}function vP(e,t,o,n){return e>t?o:e<-t?n:""}function jG(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function zG(e,t){let[o,n]=eo.useState(0),r=eo.useRef(e),i=eo.useRef(t),s=eo.useRef(!1);return j(()=>{let l=r.current,d=i.current,p=e!==l,f=t!==d;p?(n(u=>u+1),s.current=!f):s.current&&f&&(n(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var eo,_P,nc,SP,CP=a(()=>{"use strict";"use client";eo=c(P(),1),_P=c(Kn(),1);Lf();Xn();Sw();Ce();$e();Bt();nu();uP();lm();xP();Cw();wP();nc=c(S(),1),SP={activationDirection:e=>e?{[yP]:e}:null}});function dm(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var Ew=a(()=>{"use strict"});var kP=a(()=>{"use strict"});var sge,age,cge,lge,Tw=a(()=>{"use strict";fe();sge=T.open,age=T.closed,cge=T.side,lge=T.align});var pge,uge,fge,mge,Pw=a(()=>{"use strict";fe();pge=T.open,uge=T.closed,fge=T.startingStyle,mge=T.endingStyle});var hge,bge,Iw=a(()=>{"use strict";Pt();hge=Pe.startingStyle,bge=Pe.endingStyle});var Aw=a(()=>{"use strict"});var Mw=a(()=>{"use strict"});var yge,wge,vge,_ge,Sge,Rge,Nw=a(()=>{"use strict";fe();yge=T.open,wge=T.closed,vge=T.startingStyle,_ge=T.endingStyle,Sge=T.side,Rge=T.align});var Ow=a(()=>{"use strict"});var kge,Ege,Tge,Pge,Ige,Dw=a(()=>{"use strict";fe();kge=T.open,Ege=T.closed,Tge=T.anchorHidden,Pge=T.side,Ige=T.align});var Lw=a(()=>{"use strict"});var Mge,Nge,Vw=a(()=>{"use strict";Pt();Mge=Pe.startingStyle,Nge=Pe.endingStyle});var Dge,Lge,VP=a(()=>{"use strict";fe();Dge=Ae.popupOpen,Lge=Ae.pressed});var FP=a(()=>{"use strict"});var HP=a(()=>{"use strict"});var Fge,Fw=a(()=>{"use strict";fe();Fge=Ae.popupOpen});var jP=a(()=>{"use strict"});var zP=a(()=>{"use strict"});var UP=a(()=>{"use strict";kP();Tw();Pw();_w();Iw();Aw();Mw();Nw();Ow();Dw();Lw();Vw();VP();FP();HP();Ai();Fw();jP();zP()});var WP=a(()=>{"use strict"});var jge,zge,GP=a(()=>{"use strict";fe();jge=Ae.popupOpen,zge=Ae.pressed});var $P=a(()=>{"use strict";WP();GP();Pw();Ow();Dw();Nw();Tw();Aw();_w();Iw();Mw();Lw();Vw();Fw();Ai()});function qP(){return pm.useContext(ZG)??JG}var pm,ZG,JG,YP=a(()=>{"use strict";"use client";pm=c(P(),1),ZG=pm.createContext(void 0),JG={disableStyleElements:!1}});var KP=a(()=>{"use strict"});var XP,ZP=a(()=>{"use strict";"use client";za();V5();XP=ql(function(t){return L5("dialog",t)})});var uo={};yt(uo,{Backdrop:()=>H5,Close:()=>z5,Description:()=>G5,Handle:()=>od,Popup:()=>Q5,Portal:()=>r2,Root:()=>XP,Title:()=>a2,Trigger:()=>m2,Viewport:()=>b2,createHandle:()=>y2});var JP=a(()=>{"use strict";B5();U5();$5();e2();i2();ZP();x2();c2();g2();w2()});var she,Hw=a(()=>{"use strict";fe();she=Ae.popupOpen});var Mi=a(()=>{"use strict";JP();Uy();Ff();Nf();Of();Gy();Hw()});var eI=a(()=>{"use strict"});var tI=a(()=>{"use strict"});var lhe,dhe,phe,uhe,oI=a(()=>{"use strict";fe();lhe=T.open,dhe=T.closed,phe=T.startingStyle,uhe=T.endingStyle});function Os(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var Bw=a(()=>{"use strict"});var ghe,hhe,nI=a(()=>{"use strict";fe();ghe=T.open,hhe=T.closed});var rI=a(()=>{"use strict"});var iI=a(()=>{"use strict"});var xhe,yhe,whe,vhe,sI=a(()=>{"use strict";fe();xhe=T.open,yhe=T.closed,whe=T.startingStyle,vhe=T.endingStyle});var She,Rhe,Che,khe,aI=a(()=>{"use strict";fe();She=T.open,Rhe=T.closed,Che=T.startingStyle,khe=T.endingStyle});var cI=a(()=>{"use strict";iI();tI();sI();eI();oI();nI();rI();aI();Hw();Ff()});function fm(e=!1){let t=um.useContext(a$);if(!t&&!e)throw new Error(Be(86));return t}var um,a$,jw=a(()=>{"use strict";"use client";Vt();um=c(P(),1),a$=um.createContext(void 0)});var Ni,lI,mm,dI=a(()=>{"use strict";"use client";Ni=c(P(),1);$e();io();Po();ln();lI=c(S(),1),mm=function(t){let o=at(),[n,r]=Ni.useState(o),[i,s]=Ni.useState(),[l,d]=Ni.useState([]),p=n===void 0?o:n,f=qe(()=>new Map),{messageIds:u}=_t(),h=Y((m,x)=>{let y=f.current;x===void 0?y.delete(m):y.set(m,x),r(k=>{if(y.size===0)return k;let v;for(let _ of y.values()){if(_===k)return k;v===void 0&&(v=_)}return v})}),g=Y(()=>{f.current.size===0&&r(o)}),b=Ni.useCallback(m=>{let x=m["aria-describedby"]?m["aria-describedby"].split(" "):[];return x.push(...u,...l),{...m,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[u,l]),w=Ni.useMemo(()=>({controlId:p,registerControlId:h,resetControlId:g,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,h,g,i,s,l,d,b]);return(0,lI.jsx)(Qy.Provider,{value:w,children:t.children})}});var zw=a(()=>{"use strict";dI()});function pI(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:f}=po(),u=gm.useRef(null),h=gm.useRef(null),g=gm.useRef(!1),b=Y(()=>{let _=h.current;if(_)return _.getValue?_.getValue():_.value});function w(_){return _.value===void 0?b():_.value}let m=Y(()=>{let _=h.current;if(r.current=!0,!_){o(p.value);return}o(w(_))});function x(){let _=h.current;!_||!_.id||f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Ns(p,n),validate:m})}function y(_=h.current?.id){_&&f.current.fields.delete(_)}function k(_){if(g.current)return;g.current=!0;let C=w(_);d(R=>R.initialValue===C?R:{...R,initialValue:C})}j(()=>{let _=h.current;!_||!_.id||(s(i?void 0:_.name),f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Ns(p,n),validate:m}))},[f,b,n,i,s,m,p]),j(()=>{let _=f.current.fields;return()=>{let C=h.current?.id;C&&_.delete(C)}},[f]);let v=Y((_,C)=>{if(!C){u.current===_&&(u.current=null,t(void 0,!0),y(),h.current=null,s(void 0),l.current=void 0);return}let R=h.current?.id,E=u.current;E&&E!==_&&t(void 0,!0),u.current=_,h.current=C,i||s(C.name),l.current=C.id,R&&R!==C.id&&y(R),k(C),x()});return[m,v]}var gm,uI=a(()=>{"use strict";"use client";gm=c(P(),1);Ce();$e();tm();Wr()});var zt,hm,c$,fI,mI=a(()=>{"use strict";"use client";zt=c(P(),1);Ce();$e();vo();Wo();jw();Wr();zw();Ne();ww();uI();hm=c(S(),1),c$=zt.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=po(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:f=r,name:u,disabled:h=!1,invalid:g,dirty:b,touched:w,actionsRef:m,style:x,...y}=t,k=fm(!0)?.disabled,v=Y(d||(()=>null)),_=k||h,[C,R]=zt.useState(!1),[E,M]=zt.useState(!1),[O,N]=zt.useState(!1),[U,I]=zt.useState(!1),V=zt.useRef(void 0),A=b??E,D=w??C,$=zt.useRef(A),B=zt.useRef(void 0),[L,F]=zt.useState(),K=u??L;j(()=>{b!==void 0&&($.current=b)},[b]);let G=Y(Re=>{b===void 0&&(Re&&($.current=!0),M(Re))}),Q=Y(Re=>{w===void 0&&R(Re)}),H=Y(()=>f==="onChange"||f==="onSubmit"&&i.current>0),W=K&&Object.hasOwn(n,K)?n[K]:null,Z=!!(Array.isArray(W)?W.length:W),X=g===!0||Z,[me,oe]=zt.useState({state:As,error:"",errors:[],value:null,initialValue:null}),he=!X&&(_?null:me.state.valid),we=zt.useMemo(()=>({disabled:_,touched:D,dirty:A,valid:he,filled:O,focused:U}),[_,D,A,he,O,U]),ce=zT({setValidityData:oe,validate:v,validityData:me,validationDebounceTime:p,invalid:X,markedDirtyRef:$,state:we,shouldValidateOnChange:H,validationMode:f,registeredFieldIdRef:B}),[be,ee]=pI({change:ce.change,commit:ce.commit,invalid:X,markedDirtyRef:$,name:u,setRegisteredFieldName:F,registeredFieldIdRef:B,setValidityData:oe,validityData:me});zt.useImperativeHandle(m,()=>({validate:be}),[be]);let ge=zt.useMemo(()=>({invalid:X,name:K,validityData:me,setValidityData:oe,disabled:_,setTouched:Q,setDirty:G,setFilled:N,setFocused:I,focusOwnerRef:V,validationMode:f,shouldValidateOnChange:H,state:we,registerFieldControl:ee,validation:ce}),[X,K,me,_,Q,G,N,I,f,H,we,ee,ce]),ae=ie("div",t,{ref:o,state:we,props:y,stateAttributesMapping:Ot});return(0,hm.jsx)(Jy.Provider,{value:ge,children:ae})}),fI=zt.forwardRef(function(t,o){return(0,hm.jsx)(mm,{children:(0,hm.jsx)(c$,{...t,ref:o})})})});var ld,gI,hI=a(()=>{"use strict";"use client";ld=c(P(),1);vo();Wo();Ne();ln();vw();em();gI=ld.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=lt(!1),f=Qf(),{labelId:u}=_t(),h={...p.state,disabled:p.disabled||f.disabled},g=ld.useRef(null),b=om({id:u??s,native:l});return ie("label",t,{ref:[o,g],state:h,props:[b,d],stateAttributesMapping:Ot})})});var Ds,Uw,l$,bI,xI=a(()=>{"use strict";"use client";Ds=c(P(),1);Ce();vo();ln();Wo();Wr();Ne();Po();bi();Pt();ka();Uw=c(S(),1),l$={...Ot,...To},bI=Ds.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=at(r),{validityData:f,state:u,name:h}=lt(!1),{setMessageIds:g}=_t(),{errors:b}=po(),w=h&&Object.hasOwn(b,h)?b[h]:null,m=!!(Array.isArray(w)?w.length:w),x=typeof s=="string",y=!1;s===!0?y=!0:u.disabled?y=!1:x?y=!!f.state[s]:y=m||f.state.valid===!1;let{mounted:k,transitionStatus:v,setMounted:_}=Zn(y);j(()=>{if(!(!y||!p))return g(D=>D.concat(p)),()=>{g(D=>D.filter($=>$!==p))}},[y,p,g]);let C=Ds.useRef(null),[R,E]=Ds.useState(null),[M,O]=Ds.useState(null),N=f.error;!x&&m?N=w:f.errors.length>1&&(N=f.errors);let U=N;Array.isArray(N)&&(U=N.length>1?(0,Uw.jsx)("ul",{children:N.map(D=>(0,Uw.jsx)("li",{children:D},D))}):N[0]);let I=Array.isArray(N)?JSON.stringify(N):N;y&&I!==M&&(O(I),E(U)),Eo({open:y,ref:C,onComplete(){y||_(!1)}});let V={...u,transitionStatus:v},A=ie("div",t,{ref:[o,C],state:V,props:[{id:p,children:y?U:R},d],stateAttributesMapping:l$,enabled:k});return k?A:null})});var yI,wI,vI=a(()=>{"use strict";"use client";yI=c(P(),1);Ce();vo();ln();Wo();Po();Ne();em();wI=yI.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=at(r),p=lt(!1),f=Qf(),{setMessageIds:u}=_t(),h={...p.state,disabled:p.disabled||f.disabled};return j(()=>{if(d)return u(b=>b.concat(d)),()=>{u(b=>b.filter(w=>w!==d))}},[d,u]),ie("p",t,{ref:o,state:h,props:[{id:d},l],stateAttributesMapping:Ot})})});var bm,_I,SI=a(()=>{"use strict";"use client";bm=c(P(),1);Ce();$e();so();vo();Gf();id();Wr();ln();sd();Wo();Ne();Za();ut();ft();_I=bm.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:f,autoFocus:u=!1,style:h,...g}=t,{state:b,name:w,disabled:m,setTouched:x,setDirty:y,validityData:k,setFilled:v,validationMode:_,validation:C}=lt(),{clearErrors:R,elementRef:E,submitCountRef:M}=po(),O=m||d,N=w??s,U={...b,disabled:O},{labelId:I}=_t(),V=Ii({id:i}),A=l!==void 0,D=l==null?void 0:String(l),$=Y(()=>C.inputRef.current?.value);Pi(C.inputRef,V,D,$,!O,s),j(()=>{let G=D??C.inputRef.current?.value;G!==void 0&&v(G!=="")},[D,f,C.inputRef,v]),dr(D,()=>{D!==void 0&&(R(N),y(D!==(k.initialValue??"")),C.change(D))});let B=bm.useRef(null),L=Qa(O,B),F=nt();return ie("input",t,{ref:[o,B],state:U,props:[{id:V,disabled:O,name:N,ref:C.inputRef,"aria-labelledby":I,autoFocus:u,...A?{value:l}:{defaultValue:f},onChange(G){let Q=G.currentTarget.value,H=ue(te.none,G.nativeEvent);p?.(Q,H),!A&&(y(Q!==(k.initialValue??"")),v(Q!==""),!G.nativeEvent.defaultPrevented&&!H.isCanceled&&(R(N),C.change(Q)))},onFocus(){L(!0)},onBlur(G){if(x(!0),L(!1),_==="onBlur"){let Q=G.currentTarget.value;C.commit(Q),A&&queueMicrotask(()=>{let H=C.inputRef.current?.value;H!==void 0&&H!==Q&&H!==(k.initialValue??"")&&C.commit(H)})}},onKeyDown(G){if(G.currentTarget.tagName==="INPUT"&&G.key==="Enter"){x(!0);let Q=G.currentTarget.value,H=G.currentTarget.form;if(H&&H===E.current&&!G.defaultPrevented){let W=G.currentTarget,Z=M.current;F.start(0,()=>{M.current===Z&&C.commit(W.value)})}else C.commit(Q)}}},g,G=>C.getValidationProps(O,G)],stateAttributesMapping:Ot})})});var dd,RI,CI,kI=a(()=>{"use strict";"use client";dd=c(P(),1);vo();tm();ka();RI=c(S(),1),CI=function(t){let{children:o}=t,{validityData:n,invalid:r}=lt(!1),i=dd.useMemo(()=>Ns(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=Zn(s),d=dd.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,RI.jsx)(dd.Fragment,{children:o(d)})}});var xm,Ww,EI,TI=a(()=>{"use strict";"use client";xm=c(P(),1);vo();Wo();Ne();em();zw();Ww=c(S(),1),EI=xm.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=lt(!1),f=p||s,u={...d,disabled:f},h=xm.useMemo(()=>({disabled:f}),[f]),g=ie("div",t,{ref:o,state:u,props:l,stateAttributesMapping:Ot});return(0,Ww.jsx)(mm,{children:(0,Ww.jsx)(hw.Provider,{value:h,children:g})})})});var St={};yt(St,{Control:()=>_I,Description:()=>wI,Error:()=>bI,Item:()=>EI,Label:()=>gI,Root:()=>fI,Validity:()=>CI});var PI=a(()=>{"use strict";mI();hI();xI();vI();SI();kI();TI()});var II=a(()=>{"use strict"});var AI=a(()=>{"use strict"});var rxe,ixe,MI=a(()=>{"use strict";Pt();rxe=Pe.startingStyle,ixe=Pe.endingStyle});var NI=a(()=>{"use strict"});var OI=a(()=>{"use strict"});var pn=a(()=>{"use strict";PI();II();AI();MI();NI();Zy();OI()});var DI=a(()=>{"use strict"});var LI=a(()=>{"use strict"});var VI=a(()=>{"use strict";DI();LI()});var FI=a(()=>{"use strict"});var HI,BI,pd,jI=a(()=>{"use strict";"use client";HI=c(P(),1);pn();BI=c(S(),1),pd=HI.forwardRef(function(t,o){return(0,BI.jsx)(St.Control,{ref:o,...t})})});var zI=a(()=>{"use strict"});var ym=a(()=>{"use strict";jI();zI()});var Gw,UI=a(()=>{"use strict";Gw="data-composite-item-active"});function WI(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:h=en}=e,[g,b]=Ls.useState(0),w=n!=null,m=Ls.useRef(null),x=ko(m,d),y=Ls.useRef([]),k=Ls.useRef(!1),v=Ls.useRef(null),_=s??g,C=Y((N,U=!1)=>{if(v.current=y.current[N]??null,(l??b)(N),U){let I=y.current[N];Ly(m.current,I,i,o)}}),R=Y(N=>{if(N.size===0)return;if(k.current){let A=y.current,D=A.indexOf(v.current);if(D===-1){let $=A[_];!$||Br(A,_,u)?C(x$(A,u)):v.current=$}else D!==_&&C(D);return}k.current=!0;let U=Array.from(N.keys()),I=U.find(A=>A?.hasAttribute(Gw))??null,V=I?N.get(I)?.index??-1:-1;if(V!==-1)C(V);else if(Br(U,_,u)){let A=Ri(U,{disabledIndices:u});Hr(U,A)||C(A)}Ly(m.current,I,i,o)});j(()=>{if(u==null||s!=null||!k.current)return;let N=y.current;if(Br(N,_,u)){let U=Ri(N,{disabledIndices:u});Hr(N,U)||C(U)}},[u,s,_,y,C]);let E=Y((N,U,I)=>r?r(N,U,I,y):I),M=Y(N=>{let U=N.key===Af||N.key===Mf;if(!Ka.has(N.key)||!p&&U||y$(N,h)||!m.current)return;let V=i==="rtl",A=V?Pf:If,D=V?If:Pf,$=o==="vertical"?Tf:A,B=o==="vertical"?Ef:D,L=Ye(N.nativeEvent);if(L!=null&&Dy(L)&&!dm(L)){let W=L.selectionStart,Z=L.selectionEnd,X=L.value;if(W==null||N.shiftKey||W!==Z||N.key!==B&&W<X.length||N.key!==$&&W>0)return}let F=_,K=vs(y,u),G=Da(y,u);n!=null&&(F=n({disabledIndices:u,elementsRef:y,event:N,highlightedIndex:_,loopFocus:t,maxIndex:G,minIndex:K,onLoop:E,orientation:o,rtl:V}));let Q=o!=="vertical"&&N.key===A||o!=="horizontal"&&N.key===Tf,H=o!=="vertical"&&N.key===D||o!=="horizontal"&&N.key===Ef;p&&(N.key===Af?F=K:N.key===Mf&&(F=G)),F===_&&(Q||H)&&(t&&F===G&&Q?(F=K,r&&(F=r(N,_,F,y))):t&&F===K&&H?(F=G,r&&(F=r(N,_,F,y))):F=Ri(y.current,{startingIndex:F,decrement:H,disabledIndices:u})),F!==_&&!Hr(y.current,F)&&(f&&N.stopPropagation(),(w||U||Q||H)&&N.preventDefault(),C(F,!0),queueMicrotask(()=>{y.current[F]?.focus()}))});return{props:{ref:x,onFocus(N){let U=m.current,I=Ye(N.nativeEvent);!U||I==null||!Dy(I)||I.setSelectionRange(0,I.value.length)},onKeyDown:M},highlightedIndex:_,onHighlightedIndexChange:C,elementsRef:y,onMapChange:R,relayKeyboardEvent:M}}function x$(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||Br(e,n,t))){if(r.hasAttribute(Gw))return n;o===-1&&(o=n)}}return Math.max(o,0)}function y$(e,t){for(let o of Y5)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var Ls,GI=a(()=>{"use strict";"use client";Ls=c(P(),1);Ew();$e();ds();Ce();bt();Jl();UI();zr()});function qI(e){let{render:t,className:o,style:n,refs:r=en,props:i=en,state:s=Ve,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:f,grid:u,loopFocus:h,onLoop:g,enableHomeAndEndKeys:b,onMapChange:w,stopEventPropagation:m=!0,rootRef:x,disabledIndices:y,modifierKeys:k,highlightItemOnHover:v=!1,tag:_="div",...C}=e,R=pr(),{props:E,highlightedIndex:M,onHighlightedIndexChange:O,elementsRef:N,onMapChange:U,relayKeyboardEvent:I}=WI({grid:u,loopFocus:h,onLoop:g,orientation:f,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:x,stopEventPropagation:m,enableHomeAndEndKeys:b,direction:R,disabledIndices:y,modifierKeys:k}),V=ie(_,e,{state:s,ref:r,props:[E,...i,C],stateAttributesMapping:l}),A=$I.useMemo(()=>({highlightedIndex:M,onHighlightedIndexChange:O,highlightItemOnHover:v,relayKeyboardEvent:I}),[M,O,v,I]);return(0,$w.jsx)(ax.Provider,{value:A,children:(0,$w.jsx)(su,{elementsRef:N,onMapChange:D=>{w?.(D),U(D)},children:V})})}var $I,$w,YI=a(()=>{"use strict";"use client";$I=c(P(),1);bt();rx();GI();cx();Ne();Ja();$w=c(S(),1)});var KI=a(()=>{"use strict"});var XI=a(()=>{"use strict";KI()});var ZI=a(()=>{"use strict"});var JI=a(()=>{"use strict";ZI()});var QI=a(()=>{"use strict"});var e4=a(()=>{"use strict"});var Nxe,Oxe,Dxe,Lxe,t4=a(()=>{"use strict";fe();Nxe=T.open,Oxe=T.closed,Dxe=T.startingStyle,Lxe=T.endingStyle});var o4=a(()=>{"use strict"});var Fxe,Hxe,n4=a(()=>{"use strict";fe();Fxe=Ae.popupOpen,Hxe=Ae.pressed});var jxe,zxe,Uxe,Wxe,Gxe,r4=a(()=>{"use strict";fe();jxe=T.open,zxe=T.closed,Uxe=T.anchorHidden,Wxe=T.side,Gxe=T.align});var qxe,Yxe,Kxe,Xxe,i4=a(()=>{"use strict";fe();qxe=T.open,Yxe=T.closed,Kxe=T.startingStyle,Xxe=T.endingStyle});var Jxe,Qxe,eye,tye,oye,nye,rye,s4=a(()=>{"use strict";fe();Jxe=T.open,Qxe=T.closed,eye=T.startingStyle,tye=T.endingStyle,oye=T.anchorHidden,nye=T.side,rye=T.align});var sye,aye,cye,lye,a4=a(()=>{"use strict";fe();sye=T.open,aye=T.closed,cye=T.side,lye=T.align});var c4=a(()=>{"use strict"});var pye,l4=a(()=>{"use strict";fe();pye=Ae.popupOpen});var d4=a(()=>{"use strict";o4();t4();n4();QI();r4();i4();e4();s4();a4();c4();l4()});var p4=a(()=>{"use strict"});var u4=a(()=>{"use strict"});var f4=a(()=>{"use strict"});var m4=a(()=>{"use strict"});var g4=a(()=>{"use strict"});var h4=a(()=>{"use strict"});var b4=a(()=>{"use strict"});var x4=a(()=>{"use strict"});var y4=a(()=>{"use strict";p4();u4();f4();m4();g4();h4();b4();x4()});var w4=a(()=>{"use strict"});var v4=a(()=>{"use strict"});var _4=a(()=>{"use strict"});var S4=a(()=>{"use strict";w4();v4();_4();Ai()});var R4=a(()=>{"use strict"});var hye,bye,C4=a(()=>{"use strict";fe();hye=Ae.popupOpen,bye=Ae.pressed});var k4=a(()=>{"use strict"});var yye,wye,vye,_ye,Sye,E4=a(()=>{"use strict";fe();yye=T.open,wye=T.closed,vye=T.anchorHidden,_ye=T.side,Sye=T.align});var T4=a(()=>{"use strict"});var Cye,kye,Eye,Tye,Pye,Iye,P4=a(()=>{"use strict";fe();Cye=T.open,kye=T.closed,Eye=T.startingStyle,Tye=T.endingStyle,Pye=T.side,Iye=T.align});var Mye,Nye,Oye,Dye,I4=a(()=>{"use strict";fe();Mye=T.open,Nye=T.closed,Oye=T.side,Dye=T.align});var Vye,Fye,Hye,Bye,A4=a(()=>{"use strict";fe();Vye=T.open,Fye=T.closed,Hye=T.startingStyle,Bye=T.endingStyle});var M4=a(()=>{"use strict"});var N4=a(()=>{"use strict"});var O4=a(()=>{"use strict";R4();C4();k4();E4();T4();P4();I4();A4();M4();N4()});var wm,D4,L4,V4,F4=a(()=>{"use strict";"use client";wm=c(P(),1),D4=c(Kn(),1);ju();L4=c(S(),1),V4=wm.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:f}=Bu({container:r,ref:o,componentProps:t,elementProps:d});return!f&&!p?null:(0,L4.jsxs)(wm.Fragment,{children:[f,p&&D4.createPortal(n,p)]})})});var H4=a(()=>{"use strict"});var Gye,B4=a(()=>{"use strict";fe();Gye=Ae.popupOpen});var j4=a(()=>{"use strict"});var qye,Yye,Kye,Xye,Zye,z4=a(()=>{"use strict";fe();qye=T.open,Yye=T.closed,Kye=T.anchorHidden,Xye=T.side,Zye=T.align});var Qye,ewe,twe,owe,nwe,rwe,U4=a(()=>{"use strict";fe();Qye=T.open,ewe=T.closed,twe=T.startingStyle,owe=T.endingStyle,nwe=T.side,rwe=T.align});var swe,awe,cwe,lwe,W4=a(()=>{"use strict";fe();swe=T.open,awe=T.closed,cwe=T.side,lwe=T.align});var pwe,uwe,fwe,mwe,G4=a(()=>{"use strict";fe();pwe=T.open,uwe=T.closed,fwe=T.startingStyle,mwe=T.endingStyle});var $4=a(()=>{"use strict"});var q4=a(()=>{"use strict"});var Y4=a(()=>{"use strict";H4();B4();j4();z4();U4();W4();G4();$4();q4()});var K4=a(()=>{"use strict"});var X4=a(()=>{"use strict"});var Z4=a(()=>{"use strict"});var J4=a(()=>{"use strict"});var Q4=a(()=>{"use strict"});var eA=a(()=>{"use strict"});var tA=a(()=>{"use strict";X4();K4();Z4();J4();Q4();eA()});var oA=a(()=>{"use strict"});var qw,nA,rA=a(()=>{"use strict";"use client";qw=c(P(),1),nA=qw.createContext(void 0)});var iA=a(()=>{"use strict"});var ywe,wwe,sA=a(()=>{"use strict";Pt();ywe=Pe.startingStyle,wwe=Pe.endingStyle});var aA=a(()=>{"use strict";iA();oA();sA()});var Dn,Yw,xq,Kw,cA=a(()=>{"use strict";"use client";Dn=c(P(),1);ru();Ce();ds();$e();Po();zr();Jl();YI();vo();id();Wo();ww();jw();Wr();ln();Za();rA();Yw=c(S(),1),xq=[Oy],Kw=Dn.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:f,form:u,name:h,inputRef:g,id:b,style:w,...m}=t,{setTouched:x,setFocused:y,validationMode:k,name:v,disabled:_,state:C,validation:R,setDirty:E,setFilled:M,validityData:O}=lt(),{labelId:N}=_t(),{clearErrors:U,elementRef:I}=po(),V=fm(!0),A=_||i,D=v??h,$=at(b),[B,L]=fs({controlled:p,default:f,name:"RadioGroup",state:"value"}),[F,K]=Dn.useState(!1),G=Y((ae,Re)=>{d?.(ae,Re),!Re.isCanceled&&L(ae)}),Q=R.getInputControl,H=Dn.useMemo(()=>({get current(){return Q()}}),[Q]),W=Dn.useRef(null),Z=Dn.useRef(null),X=ko(W,g),me=Dn.useRef(X),oe=Y(ae=>{W.current===ae&&me.current===X||(me.current=X,X?.(ae))});j(()=>{oe(W.current)},[X,oe]);let he=Y(ae=>{if(ae){if(!ae.disabled){Z.current||(Z.current=ae);let Re=W.current;(ae.checked||Re==null||Re.disabled)&&oe(ae)}return()=>{Z.current===ae&&(Z.current=null),W.current===ae&&oe(null)}}}),we=Y(()=>{let ae=I.current;if(!ae)return B??null;for(let Re of R.registeredInputs.keys())if(Re.checked&&yw(Re,ae))return B??null;return null});Pi(H,$,B??null,we,!A,h),dr(B,()=>{U(D),E(B!==O.initialValue),M(B!=null),R.change(B);let ae=Z.current;B==null&&ae&&!ae.disabled&&oe(ae)});let ce=N??V?.legendId,be={...C,disabled:A??!1,required:l??!1,readOnly:s??!1},ee=Dn.useMemo(()=>({checkedValue:B,disabled:A,form:u,validation:R,name:D,readOnly:s,registerInputRef:he,required:l,setCheckedValue:G,setTouched:K,touched:F}),[B,A,u,R,D,s,he,l,G,K,F]),ge={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":A||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(K(!1),x(!0),y(!1),k==="onBlur"&&R.commit(B))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&K(!0)}};return(0,Yw.jsx)(nA.Provider,{value:ee,children:(0,Yw.jsx)(qI,{render:n,className:r,style:w,state:be,props:[ge,m,ae=>R.getValidationProps(A??!1,ae)],refs:[o],stateAttributesMapping:Ot,enableHomeAndEndKeys:!1,modifierKeys:xq})})})});var lA=a(()=>{"use strict"});var Xw=a(()=>{"use strict";cA();lA()});var dA,vm,ud,Zw=a(()=>{"use strict";dA=c(S(),1),vm="base-ui-disable-scrollbar",ud={className:vm,getElement(e){return(0,dA.jsx)("style",{nonce:e,href:vm,precedence:"base-ui:low",children:`.${vm}{scrollbar-width:none}.${vm}::-webkit-scrollbar{display:none}`})}}});var pA=a(()=>{"use strict"});var uA=a(()=>{"use strict"});var fA=a(()=>{"use strict"});function rc(e,t){return Math.max(0,e-t)}function ic(e,t){if(t<=0)return 0;let o=Os(e,0,t),n=o,r=t-o,i=n<=$o,s=r<=$o;return i&&s?n<=r?0:t:i?0:s?t:o}var $o,_m=a(()=>{"use strict";Bw();$o=1});var mA=a(()=>{"use strict"});var gA=a(()=>{"use strict"});var hA=a(()=>{"use strict"});var bA=a(()=>{"use strict"});var xA=a(()=>{"use strict"});var yA=a(()=>{"use strict"});var wA=a(()=>{"use strict";hA();uA();pA();mA();bA();gA();fA();xA();yA()});function dt(){let e=sc.useContext(Jw);if(e===void 0)throw new Error(Be(60));return e}function Sm(){let e=sc.useContext(Qw);if(e===void 0)throw new Error(Be(61));return e}var sc,Jw,Qw,_o=a(()=>{"use strict";"use client";Vt();sc=c(P(),1),Jw=sc.createContext(void 0),Qw=sc.createContext(void 0)});var vA,_A=a(()=>{"use strict";rd();Bf();vA={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Ti(t,n)!==""},hasNullItemLabel:(e,t)=>t?F2(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>Ur(t,r,o)):Ur(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function SA(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:f,disabled:u=!1,readOnly:h=!1,required:g=!1,modal:b=!0,actionsRef:w,inputRef:m,onOpenChangeComplete:x,items:y,multiple:k=!1,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C=qy,highlightItemOnHover:R=!0,children:E}=e,{clearErrors:M}=po(),{setDirty:O,setTouched:N,setFocused:U,validityData:I,setFilled:V,name:A,disabled:D,validation:$,validationMode:B}=lt(),L=Ii({id:t}),F=D||u,K=A??d,[G,Q]=fs({controlled:o,default:k?n??en:n,name:"Select",state:"value"}),[H,W]=fs({controlled:i,default:s,name:"Select",state:"open"}),Z=gt.useRef([]),X=gt.useRef([]),me=gt.useRef(null),oe=gt.useRef(null),he=gt.useRef(0),we=gt.useRef(null),ce=gt.useRef([]),be=gt.useRef(!1),ee=gt.useRef(null),ge=gt.useRef(null),ae=gt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Re=gt.useRef(!1),Xe=gt.useRef(G),{openMethod:le,triggerProps:Me}=u2(H),ne=qe(()=>new an({id:L,labelId:void 0,modal:b,multiple:k,disabled:F,readOnly:h,required:g,highlightItemOnHover:R,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C,value:G,open:H,mounted:H,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Ve,triggerProps:Ve,itemRoot:{props:Ve,multiple:k,disabled:F,readOnly:h,isItemEqualToValue:C},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Le,setOpen:Le,handleScrollArrowVisibility:Le,onOpenChangeComplete:Le,listRef:Z,popupRef:me,scrollHandlerRef:oe,scrollArrowsMountedCountRef:he,valueRef:we,valuesRef:ce,labelsRef:X,typingRef:be,selectionRef:ae,firstItemTextRef:ee,selectedItemTextRef:ge,alignItemWithTriggerActiveRef:Re,initialValueRef:Xe},vA)).current,[Ie,it]=gt.useState(!1),{mounted:pt,transitionStatus:z,forceUnmount:J}=Uu({open:H,ref:me,preventUnmountOnClose:Ie,setPreventUnmountOnClose:it,onUnmount(){ne.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),Te=ne.useState("activeIndex"),re=ne.useState("selectedIndex"),pe=ne.useState("triggerElement"),Tt=ne.useState("positionerElement"),ht=rm(le),tt=le??ht,Lt=gt.useMemo(()=>k?"":Ti(G,_),[k,G,_]),Vo=gt.useMemo(()=>k&&Array.isArray(G)?G.map(He=>Ti(He,_)):Ti(G,_),[k,G,_]),fi=Je(pe),Nr=Y(()=>Vo);Pi(fi,L,G,Nr,!F,d);let Fo=k?Array.isArray(G)&&G.length>0:G!=null&&Lt!=="";j(()=>{V(Fo)},[Fo,V]),j(function(){let xt=Yy(ce.current,G,C,k);xt===null&&(ge.current=null),!H&&ne.set("selectedIndex",xt)},[k,H,G,C,ne]),dr(G,()=>{M(K),O(A2(G,I.initialValue,C)),$.change(G)});let kn=Y((He,xt)=>{let no=xt,Tn=Xx(no);l?.(He,no),!xt.isCanceled&&(He||it(Tn()),W(He),!He&&(xt.reason===te.focusOut||xt.reason===te.outsidePress)&&(N(!0),U(!1),B==="onBlur"&&$.commit(G)))});gt.useImperativeHandle(w,()=>({unmount:J,close:()=>{ne.state.open&&kn(!1,ue(te.imperativeAction))}}),[J,kn,ne]);let Jo=Y((He,xt)=>{r?.(He,xt),!xt.isCanceled&&Q(He)}),En=Y(He=>{let xt=rc(He.scrollHeight,He.clientHeight),no=ic(He.scrollTop,xt),Tn=no>0,Pn=no<xt;ne.set("scrollUpArrowVisible",Tn),ne.set("scrollDownArrowVisible",Pn)}),Mt=cy({open:H,onOpenChange:kn,elements:{reference:pe,floating:Tt}}),Qo=Wl(Mt,{enabled:!F,event:"mousedown"}),$n=Es(Mt),qn=hy(Mt,{enabled:!F,listRef:Z,activeIndex:Te,selectedIndex:re,disabledIndices:en,onNavigate(He){He===null&&!H||ne.set("activeIndex",He)},focusItemOnHover:R}),ls=by(Mt,{enabled:!F&&(H||!h&&!k),listRef:X,activeIndex:Te,selectedIndex:re,disabledIndices:He=>dm(Z.current[He]),onMatch(He){H?ne.set("activeIndex",He):Jo(ce.current[He],ue(te.none))},onTyping(He){be.current=He}}),Ue=gt.useMemo(()=>ot(ls.reference,qn.reference,$n.reference,Qo.reference,Me),[Qo.reference,ls.reference,qn.reference,$n.reference,Me]),oo=gt.useMemo(()=>ot(Ba,ls.floating,qn.floating,$n.floating),[ls.floating,qn.floating,$n.floating]),ho=qn.item??Ve,Xt=gt.useMemo(()=>({props:ho,multiple:k,disabled:F,readOnly:h,isItemEqualToValue:C}),[ho,k,F,h,C]);ne.useContextCallback("setValue",Jo),ne.useContextCallback("setOpen",kn),ne.useContextCallback("handleScrollArrowVisibility",En),ne.useContextCallback("onOpenChangeComplete",x),E2(()=>{ne.update({popupProps:oo,triggerProps:Ue,itemRoot:Xt})}),ne.useSyncedValues({id:L,modal:b,multiple:k,disabled:F,readOnly:h,required:g,highlightItemOnHover:R,value:G,open:H,mounted:pt,transitionStatus:z,popupProps:oo,triggerProps:Ue,itemRoot:Xt,items:y,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C,openMethod:tt});let Yn=ko(m,$.inputRef),Co=k?void 0:K,wa=gt.useMemo(()=>!k||!Array.isArray(G)||!K?null:G.map(He=>{let xt=Ti(He,_);return(0,ac.jsx)("input",{type:"hidden",form:p,name:K,value:xt,disabled:F},xt)}),[k,G,p,K,_,F]);return(0,ac.jsxs)(Jw.Provider,{value:ne,children:[(0,ac.jsx)(Qw.Provider,{value:Mt,children:E}),(0,ac.jsx)("input",{...$.getValidationProps(F,{onFocus(){ne.state.triggerElement?.focus({focusVisible:!0})},onChange(He){if(He.nativeEvent.defaultPrevented||F||h)return;let xt=He.currentTarget.value,no=ue(te.none,He.nativeEvent);function Tn(){if(k)return;let Pn=xt.toLowerCase(),mi=ce.current.findIndex(ml=>Ti(ml,_).toLowerCase()===Pn||Ky(ml,v).toLowerCase()===Pn);mi===-1&&(mi=ce.current.findIndex((ml,Lb)=>{let LR=X.current[Lb];return LR!=null&&LR.toLowerCase()===Pn}));let va=ce.current[mi];va!=null&&Jo(va,no)}ne.set("forceMount",!0),queueMicrotask(Tn)}}),id:L&&Co==null?`${L}-hidden-input`:void 0,form:p,name:Co,autoComplete:f,value:Lt,disabled:F,required:g&&!(k&&Fo),readOnly:h,ref:Yn,style:K?ku:Na,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),wa]})}var gt,ac,RA=a(()=>{"use strict";"use client";gt=c(P(),1);Eu();ds();io();T2();Sw();Ew();ru();Ce();$e();wi();Ua();bt();Uo();_o();vo();id();sd();qx();_A();ut();ft();Zx();Wr();Bf();rd();Za();zy();_m();cn();gi();Ea();ac=c(S(),1)});var CA,kA,EA=a(()=>{"use strict";"use client";CA=c(P(),1);Ne();vo();Wo();vw();nw();_o();kA=CA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=lt(),p=dt(),f=p.useState("triggerElement"),u=p.useState("id"),h=q2(u),g=om({id:h,fallbackControlId:f?.id??u,setLabelId(b){let w=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",w)}});return ie("div",t,{ref:o,state:d.state,props:[g,s],stateAttributesMapping:Ot})})});var Vve,Fve,TA,ev=a(()=>{"use strict";fe();Vve=Ae.popupOpen,Fve=Ae.pressed,TA="data-popup-side"});var cc,Pq,Iq,IA,AA=a(()=>{"use strict";"use client";cc=c(P(),1);Bt();so();wi();_o();vo();Gf();ln();fe();Wo();Ne();$2();zr();gi();Cl();ut();ft();sd();nw();ev();Pq=400,Iq={...yk,...Ot,popupSide:e=>e?{[TA]:e}:null,value:()=>null},IA=cc.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:f,validationMode:u,validation:h,state:g,disabled:b}=lt(),{labelId:w}=_t(),m=dt(),x=m.useState("readOnly"),y=m.useState("required"),k=m.useState("disabled"),v=b||k||s,_=m.useState("open"),C=m.useState("mounted"),R=m.useState("value"),E=m.useState("triggerProps"),M=m.useState("positionerElement"),O=m.useState("listElement"),N=m.useState("popupSide"),U=m.useState("id"),I=m.useState("labelId"),V=m.useState("hasSelectedValue"),A=C&&M?N:null,D=i??U,$=Y2(w,I);Ii({id:i});let B=Je(M),L=cc.useRef(null),F=Qa(v,L),{getButtonProps:K,buttonRef:G}=Bo({disabled:v,native:l}),Q=m.useStateSetter("triggerElement"),H=nt(),W=nt(),Z=nt();cc.useEffect(()=>{if(_)return Z.start(Pq,()=>{m.context.selectionRef.current.allowUnselectedMouseUp=!0,m.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{Z.clear()};m.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},W.clear()},[_,m,W,Z]);let X=ot(E,{id:D,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?O?.id??ys(M)?.id:void 0,"aria-labelledby":$,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:v?-1:0,onFocus(he){F(!0),_&&m.context.alignItemWithTriggerActiveRef.current&&m.context.setOpen(!1,ue(te.none,he.nativeEvent)),H.start(0,()=>{m.set("forceMount",!0)})},onBlur(he){de(M,he.relatedTarget)||(f(!0),F(!1),u==="onBlur"&&h.commit(R))},onMouseDown(he){if(_)return;let we=ve(he.currentTarget);function ce(be){if(!L.current)return;let ee=be.target;de(L.current,ee)||de(B.current,ee)||G2(be,L.current)||m.context.setOpen(!1,ue(te.cancelOpen,be))}W.start(0,()=>{we.addEventListener("mouseup",ce,{once:!0})})}},p,K),me=h.getValidationProps(v,X);me.role="combobox";let oe={...g,open:_,disabled:v,value:R,readOnly:x,popupSide:A,placeholder:!V};return ie("button",t,{ref:[o,L,G,Q],state:oe,stateAttributesMapping:Iq,props:me})})});var MA,Aq,NA,OA=a(()=>{"use strict";"use client";MA=c(P(),1);Ne();_o();Bf();Aq={value:()=>null},NA=MA.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=dt(),f=p.useState("value"),u=p.useState("items"),h=p.useState("itemToStringLabel"),g=p.useState("hasSelectedValue"),b=!g&&s!=null&&i==null,w=p.useState("hasNullItemLabel",b),m={value:f,placeholder:!g},x=null;return typeof i=="function"?x=i(f):i!=null?x=i:b&&!w?x=s:Array.isArray(f)?x=H2(f,u,h):x=Xy(f,u,h),ie("span",t,{state:m,ref:[o,p.context.valueRef],props:[{children:x},d],stateAttributesMapping:Aq})})});var DA,LA,VA=a(()=>{"use strict";"use client";DA=c(P(),1);Ne();_o();fe();LA=DA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:dt().useState("open")};return ie("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:Aa})})});var FA,HA,BA,jA=a(()=>{"use strict";"use client";FA=c(P(),1);Uo();_o();HA=c(S(),1),BA=FA.forwardRef(function(t,o){let n=dt(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,HA.jsx)(Bl,{ref:o,...t}):null})});var zA,Mq,UA,WA=a(()=>{"use strict";"use client";zA=c(P(),1);_o();fe();Pt();Ne();Mq={...Mn,...To},UA=zA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("open"),p=l.useState("mounted"),f=l.useState("transitionStatus");return ie("div",t,{state:{open:d,transitionStatus:f},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:Mq})})});function Oi(){let e=Rm.useContext(tv);if(!e)throw new Error(Be(59));return e}var Rm,tv,lc=a(()=>{"use strict";"use client";Vt();Rm=c(P(),1),tv=Rm.createContext(void 0)});function dc(e,t){e&&Object.assign(e.style,t)}var Cm,km=a(()=>{"use strict";Cm={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var un,fd,Nq,GA,$A=a(()=>{"use strict";"use client";un=c(P(),1);Lf();Ce();$e();_o();rx();sw();lc();By();Rs();km();ut();ft();rd();aw();mT();fd=c(S(),1),Nq={position:"fixed"},GA=un.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:h,arrowPadding:g,sticky:b,disableAnchorTracking:w,alignItemWithTrigger:m=!0,collisionAvoidance:x=Kk,style:y,...k}=t,v=dt(),_=Sm(),C=v.useState("open"),R=v.useState("mounted"),E=v.useState("modal"),M=v.useState("value"),O=v.useState("openMethod"),N=v.useState("positionerElement"),U=v.useState("triggerElement"),I=v.useState("isItemEqualToValue"),V=v.useState("transitionStatus"),A=un.useRef(null),D=un.useRef(null),[$,B]=un.useState(m),L=R&&$&&O!=="touch";!R&&$!==m&&B(m),un.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>L),fT((L||E)&&C,O==="touch",N,U);let F=Kf({anchor:n,floatingRootContext:_,positionMethod:s,mounted:R,side:l,sideOffset:p,align:d,alignOffset:f,arrowPadding:g,collisionBoundary:u,collisionPadding:h,sticky:b,disableAnchorTracking:w??L,collisionAvoidance:x,keepMounted:!0}),K=L?"none":F.side,G=L?Nq:F.positionerStyles,Q={open:C,side:K,align:F.align,anchorHidden:F.anchorHidden};j(()=>{v.set("popupSide",F.side)},[v,F.side]);let H=v.useStateSetter("positionerElement"),W=Zf(t,Q,{styles:G,transitionStatus:V,props:k,refs:[o,H],hidden:!R,inert:!C}),Z=un.useRef(0),X=Y(oe=>{if(v.context.valuesRef.current.length===0)return;let he=Z.current;Z.current=oe.size;let we=ue(te.none);if(he!==0&&!v.state.multiple&&M!==null&&nd(v.context.valuesRef.current,M,I)===-1){let be=v.context.initialValueRef.current,ge=be!=null&&nd(v.context.valuesRef.current,be,I)!==-1?be:null;v.context.setValue(ge,we),ge===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(he!==0&&v.state.multiple&&Array.isArray(M)){let ce=M.filter(be=>nd(v.context.valuesRef.current,be,I)!==-1);ce.length!==M.length&&(v.context.setValue(ce,we),ce.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(C&&L){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};dc(N,ce),dc(v.context.popupRef.current,ce)}}),me=un.useMemo(()=>({...F,side:K,alignItemWithTriggerActive:L,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:A,scrollDownArrowRef:D}),[F,K,L,B]);return(0,fd.jsx)(su,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:X,children:(0,fd.jsxs)(tv.Provider,{value:me,children:[R&&E&&(0,fd.jsx)(Vf,{inert:Xa(!C),cutout:U}),W]})})})});var ov,nv=a(()=>{"use strict";ov="--transform-origin"});function YA(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Em(e){return rc(e.scrollHeight,e.clientHeight)}function KA(e){return Kl.getScale(e)}function md(e,t,o){return e/o[t]}function Tm(e,t){return Vr({x:md(e.x,"x",t),y:md(e.y,"y",t),width:md(e.width,"x",t),height:md(e.height,"y",t)})}function Dq(e){let{style:t}=e,o={};for(let[n,r]of XA)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of XA){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var fn,Pm,Oq,ZA,XA,JA=a(()=>{"use strict";"use client";fn=c(P(),1);Fr();or();on();$e();Bt();Ce();Xn();Bw();Uo();_o();fe();lc();Zw();Pt();bi();Ne();km();ut();ft();sP();Jl();Xf();_m();YP();Ja();nv();Pm=c(S(),1),Oq={...Mn,...To},ZA=fn.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=dt(),p=d.useState("multiple"),f=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),h=Sm(),{side:g,align:b,alignItemWithTriggerActive:w,isPositioned:m,setControlledAlignItemWithTrigger:x}=Oi(),y=iP(!0)!=null,k=pr(),{nonce:v,disableStyleElements:_}=qP(),C=d.useState("id"),R=d.useState("open"),E=d.useState("openMethod"),M=d.useState("mounted"),O=d.useState("popupProps"),N=d.useState("transitionStatus"),U=d.useState("triggerElement"),I=d.useState("positionerElement"),V=d.useState("listElement"),A=fn.useRef(!1),D=fn.useRef(!1),$=fn.useRef({}),B=bo(),L=Y(Q=>{if(!I||!d.context.popupRef.current||!D.current)return;let H=I.style.top==="0px",W=I.style.bottom==="0px";if(A.current||!w||!H&&!W){d.context.handleScrollArrowVisibility(Q);return}let Z=KA(I),X=md(I.getBoundingClientRect().height,"y",Z),me=ve(I),oe=Fe(I),he=oe.getComputedStyle(I),we=parseFloat(he.marginTop),ce=parseFloat(he.marginBottom),be=YA(oe.getComputedStyle(d.context.popupRef.current)),ee=Math.min(me.documentElement.clientHeight-we-ce,be),ge=Q.scrollTop,ae=Em(Q),Re=null,Xe=Ie=>{I.style.height=`${Ie}px`},le=H?ae-ge:ge,Me=Math.min(X+le,ee);if(le<=$o){let Ie=Os(le,0,ee-X);Ie>0&&Xe(X+Ie),Q.scrollTop=H?ae:0,ee-(X+Ie)<=$o&&(A.current=!0),d.context.handleScrollArrowVisibility(Q);return}if(ee-Me>$o)Re=H?1/0:0;else if(W&&ge<ae){let Ie=X+le-ee;Re=ge-(le-Ie)}let ne=Math.ceil(Me);if(ne!==0&&Xe(ne),Re!=null){let Ie=Os(Re,0,Em(Q));Math.abs(Q.scrollTop-Ie)>$o&&(Q.scrollTop=Ie)}ne>=ee-$o&&(A.current=!0),d.context.handleScrollArrowVisibility(Q)});fn.useImperativeHandle(d.context.scrollHandlerRef,()=>L,[L]),Eo({open:R,ref:d.context.popupRef,onComplete(){R&&d.context.onOpenChangeComplete(!0)}});let F={open:R,transitionStatus:N,side:g,align:b};j(()=>{!I||!d.context.popupRef.current||Object.keys($.current).length||($.current={top:I.style.top||"0",left:I.style.left||"0",right:I.style.right,height:I.style.height,bottom:I.style.bottom,minHeight:I.style.minHeight,maxHeight:I.style.maxHeight,marginTop:I.style.marginTop,marginBottom:I.style.marginBottom})},[d,I]),j(()=>{R||w||(D.current=!1,A.current=!1,dc(I,$.current))},[R,w,I]),j(()=>{let Q=d.context.popupRef.current;if(!R||!U||!I||!Q||w&&!m||d.state.transitionStatus==="ending")return;if(D.current=!0,Q.style.removeProperty(ov),!w){B.request(()=>d.context.handleScrollArrowVisibility(V||Q));return}let H=Dq(Q);try{let W=d.context.selectedItemTextRef.current;W?.isConnected||(W=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let Z=d.context.valueRef.current,X=Fe(I),me=X.getComputedStyle(I),oe=X.getComputedStyle(Q),he=ve(U),we=KA(U),ce=Tm(U.getBoundingClientRect(),we),be=Tm(I.getBoundingClientRect(),we),ee=ce.height,ge=V||Q,ae=ge.scrollHeight,Re=parseFloat(oe.borderBottomWidth),Xe=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Me=parseFloat(me.minHeight)||100,ne=YA(oe),Ie=5,it=5,pt=20,z=he.documentElement.clientHeight-Xe-le,J=he.documentElement.clientWidth,Te=z-ce.bottom+ee,re,pe=k==="rtl"?ce.right-be.width:ce.left,Tt=0;if(W&&Z){let Mt=Tm(Z.getBoundingClientRect(),we);re=Tm(W.getBoundingClientRect(),we),pe=be.left+(k==="rtl"?Mt.right-re.right:Mt.left-re.left);let Qo=Mt.top-ce.top+Mt.height/2;Tt=re.top-be.top+re.height/2-Qo}let ht=Te+Tt+le+Re,tt=Math.min(z,ht),Lt=z-Xe-le,Vo=ht-tt,fi=J-it;I.style.left=`${Os(pe,Ie,fi-be.width)}px`,I.style.height=`${tt}px`,I.style.maxHeight="none",I.style.marginTop=`${Xe}px`,I.style.marginBottom=`${le}px`,Q.style.height="100%";let Nr=Em(ge),Fo=Vo>=Nr-$o;Fo&&(tt=Math.min(z,be.height)-(Vo-Nr));let kn=ce.top<pt||ce.bottom>z-pt||Math.ceil(tt)+$o<Math.min(ae,Me),Jo=(X.visualViewport?.scale??1)!==1&&Qe.engine.webkit;if(kn||Jo){dc(I,$.current),x(!1);return}let En=Math.max(Me,tt);if(Fo){let Mt=Math.max(0,z-ht);I.style.top=be.height>=Lt?"0":`${Mt}px`,I.style.height=`${tt}px`,ge.scrollTop=Em(ge)}else I.style.bottom="0",ge.scrollTop=Vo;if(re){let Mt=be.top,Qo=be.height,$n=re.top+re.height/2,qn=Os(Qo>0?($n-Mt)/Qo*100:50,0,100);Q.style.setProperty(ov,`50% ${qn}%`)}(En===z||tt>=ne)&&(A.current=!0),d.context.handleScrollArrowVisibility(ge),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{H()}},[d,R,I,U,w,x,B,V,u,k,m]),fn.useEffect(()=>{if(!w||!I||!R)return;let Q=Fe(I);function H(W){d.context.setOpen(!1,ue(te.windowResize,W))}return _e(Q,"resize",H)},[d,w,I,R]);let K={...V?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":f||void 0,id:`${C}-list`},onKeyDown(Q){y&&Ka.has(Q.key)&&Q.stopPropagation()},onScroll(Q){V||L(Q.currentTarget)},...w&&{style:V?{height:"100%"}:Cm},className:!V&&w?ud.className:void 0},G=ie("div",t,{ref:[o,d.context.popupRef],state:F,stateAttributesMapping:Oq,props:[O,K,tc(N),l]});return(0,Pm.jsxs)(fn.Fragment,{children:[!_&&ud.getElement(v),(0,Pm.jsx)(zl,{context:h,modal:!1,disabled:!M,openInteractionType:E,returnFocus:s,restoreFocus:!0,children:G})]})});XA=[["transform","none"],["scale","1"],["translate","0 0"]]});var QA,eM,tM=a(()=>{"use strict";"use client";QA=c(P(),1);_o();lc();Ne();Zw();km();eM=QA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:f}=Oi(),u=l.useState("hasScrollArrows"),h=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(m){l.context.scrollHandlerRef.current?.(m.currentTarget)},...f&&{style:Cm},className:u&&h!=="touch"?ud.className:void 0},w=l.useStateSetter("listElement");return ie("div",t,{ref:[o,w],props:[b,s]})})});function Am(){let e=Im.useContext(rv);if(!e)throw new Error(Be(57));return e}var Im,rv,Mm=a(()=>{"use strict";"use client";Vt();Im=c(P(),1),rv=Im.createContext(void 0)});var Ln,oM,nM,rM=a(()=>{"use strict";"use client";Ln=c(P(),1);Ce();_o();VC();Ne();Mm();Cl();ut();ft();rd();nn();oM=c(S(),1),nM=Ln.memo(Ln.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...f}=t,u=Ln.useRef(null),h=LC({guess:!0,label:l,textRef:u}),g=dt(),{props:b,multiple:w,disabled:m,readOnly:x,isItemEqualToValue:y}=g.useState("itemRoot"),k=m||d,v=g.useState("isActive",h.index),_=g.useState("open"),C=g.useState("isSelected",s),R=g.useState("isSelectedByFocus",h.index),E=h.index,M=Ln.useRef(null);j(()=>{let F=g.context.valuesRef.current;return F[E]=s,()=>{delete F[E]}},[E,s,g]),j(()=>{let F=g.state.value,K=g.state.selectedIndex,G=K,Q;w&&Array.isArray(F)?(G=M2(E,s,g.context.valuesRef.current,F,y,K),Q=G===E,E===K&&!Q&&(g.context.selectedItemTextRef.current=null)):(Q=F!==void 0&&Ur(s,F,y),Q&&(G=E)),g.set("selectedIndex",G),Q&&u.current&&(g.context.selectedItemTextRef.current=u.current)},[E,w,y,g,s]);let O=Ln.useRef("mouse"),N=Ln.useRef(!1),{getButtonProps:U,buttonRef:I}=Bo({disabled:k,focusableWhenDisabled:!0,native:p,composite:!0}),V={disabled:k,selected:C,highlighted:v};function A(F){if(m||x)return;let K=g.state.value;if(w){let G=Array.isArray(K)?K:[],Q=C?N2(G,s,y):[...G,s];g.context.setValue(Q,ue(te.itemPress,F))}else g.context.setValue(s,ue(te.itemPress,F)),g.context.setOpen(!1,ue(te.itemPress,F))}function D(){g.context.selectionRef.current.dragY=0}let $={role:"option","aria-selected":C,tabIndex:_&&v?0:-1,onKeyDown(F){g.set("activeIndex",E),F.key===" "&&g.context.typingRef.current&&F.preventDefault()},onClick(F){let K=O.current!=="touch",G=F.nativeEvent.pointerType,Q=K&&nr(F.nativeEvent)&&(G!==void 0||v),H=K&&!Q&&!N.current;N.current=!1,!(k||H)&&A(F.nativeEvent)},onPointerEnter(F){O.current=F.pointerType},onPointerMove(F){if(F.pointerType==="mouse"&&F.buttons===1){let K=g.context.selectionRef.current;K.dragY+=F.movementY,K.dragY**2>=64&&(K.allowUnselectedMouseUp=!0)}},onPointerDown(F){O.current=F.pointerType,N.current=!0,D()},onMouseUp(){if(D(),k||O.current==="touch"||N.current)return;let F=!g.context.selectionRef.current.allowSelectedMouseUp&&C,K=!g.context.selectionRef.current.allowUnselectedMouseUp&&!C;F||K||(N.current=!0,M.current?.click(),N.current=!1)}},B=ie("div",t,{ref:[I,o,h.ref,M],state:V,props:[b,$,f,U]}),L=Ln.useMemo(()=>({selected:C,index:E,textRef:u,selectedByFocus:R}),[C,E,u,R]);return(0,oM.jsx)(rv.Provider,{value:L,children:B})}))});var iM,sM,aM,cM=a(()=>{"use strict";"use client";iM=c(P(),1);Mm();JT();sM=c(S(),1),aM=iM.forwardRef(function(t,o){let{selected:n}=Am();return t.keepMounted||n?(0,sM.jsx)(ZT,{...t,selected:n,ref:o}):null})});var pc,lM,dM=a(()=>{"use strict";"use client";pc=c(P(),1);_o();Mm();Ne();lM=pc.memo(pc.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=Am(),s=dt(),{render:l,className:d,style:p,...f}=t,u=pc.useCallback(g=>{g&&(n===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,n,i]);return ie("div",t,{ref:[u,o,r],props:f})}))});var pM,uM,fM=a(()=>{"use strict";"use client";pM=c(P(),1);lc();_o();fe();Ne();uM=pM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),{side:d,align:p,arrowRef:f,arrowStyles:u,arrowUncentered:h,alignItemWithTriggerActive:g}=Oi(),w={open:l.useState("open"),side:d,align:p,uncentered:h},m=ie("div",t,{state:w,ref:[f,o],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:Ma});return g?null:m})});function Lq(e,t,o,n,r,i){if(t){let f=0,u=o+r-$o;for(let b=0;b<e.length;b+=1){let w=e[b];if(w&&w.offsetTop>=u){f=b;break}}let h=Math.max(0,f-1),g=e[h];return h<f&&g?ic(g.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+$o;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>l){s=Math.max(0,f-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?ic(p.offsetTop+p.offsetHeight-n+r,i):i}var mM,Nm,iv=a(()=>{"use strict";"use client";mM=c(P(),1);so();Ce();_o();lc();ka();bi();Ne();Pt();_m();Nm=mM.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",f=dt(),{side:u,scrollDownArrowRef:h,scrollUpArrowRef:g}=Oi(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",w=f.useState(b),m=f.useState("openMethod"),x=w&&m!=="touch",y=nt(),k=p?g:h,{mounted:v,transitionStatus:_,setMounted:C}=Zn(x);j(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),Eo({open:x,ref:k,onComplete(){x||C(!1)}});let M=ie("div",t,{ref:[o,k],state:{direction:s,visible:x,side:u,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(N){if(N.movementX===0&&N.movementY===0||y.isStarted())return;f.set("activeIndex",null);function U(){let I=f.state.listElement??f.context.popupRef.current;if(!I)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(I);let V=rc(I.scrollHeight,I.clientHeight),A=ic(I.scrollTop,V),D=A===(p?0:V),$=f.context.listRef.current;if(A!==I.scrollTop&&(I.scrollTop=A),D){y.clear();return}if($.length>0){let B=k.current?.offsetHeight||0;I.scrollTop=Lq($,p,A,I.clientHeight,B,V)}y.start(40,U)}y.start(40,U)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:To});return v||l?M:null})});var gM,hM,bM,xM=a(()=>{"use strict";"use client";gM=c(P(),1);iv();hM=c(S(),1),bM=gM.forwardRef(function(t,o){return(0,hM.jsx)(Nm,{...t,ref:o,direction:"down"})})});var yM,wM,vM,_M=a(()=>{"use strict";"use client";yM=c(P(),1);iv();wM=c(S(),1),vM=yM.forwardRef(function(t,o){return(0,wM.jsx)(Nm,{...t,ref:o,direction:"up"})})});function SM(){let e=Om.useContext(sv);if(e===void 0)throw new Error(Be(56));return e}var Om,sv,av=a(()=>{"use strict";"use client";Vt();Om=c(P(),1),sv=Om.createContext(void 0)});var uc,RM,CM,kM=a(()=>{"use strict";"use client";uc=c(P(),1);av();Ne();RM=c(S(),1),CM=uc.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=uc.useState(),p=uc.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),f=ie("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,RM.jsx)(sv.Provider,{value:p,children:f})})});var EM,TM,PM=a(()=>{"use strict";"use client";EM=c(P(),1);Ce();Po();av();Ne();TM=EM.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=SM(),p=at(s);return j(()=>(d(p),()=>{d(u=>u===p?void 0:u)}),[p,d]),ie("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var IM,AM=a(()=>{"use strict";"use client";bT();IM=hT});var je={};yt(je,{Arrow:()=>uM,Backdrop:()=>UA,Group:()=>CM,GroupLabel:()=>TM,Icon:()=>LA,Item:()=>nM,ItemIndicator:()=>aM,ItemText:()=>lM,Label:()=>kA,List:()=>eM,Popup:()=>ZA,Portal:()=>BA,Positioner:()=>GA,Root:()=>SA,ScrollDownArrow:()=>bM,ScrollUpArrow:()=>vM,Separator:()=>IM,Trigger:()=>IA,Value:()=>NA});var MM=a(()=>{"use strict";RA();EA();AA();OA();VA();jA();WA();$A();JA();tM();rM();cM();dM();fM();xM();_M();kM();PM();AM()});var NM=a(()=>{"use strict"});var O_e,OM=a(()=>{"use strict";fe();O_e=Ae.popupOpen});var L_e,V_e,F_e,H_e,DM=a(()=>{"use strict";fe();L_e=T.open,V_e=T.closed,F_e=T.startingStyle,H_e=T.endingStyle});var j_e,z_e,U_e,W_e,G_e,LM=a(()=>{"use strict";fe();j_e=T.open,z_e=T.closed,U_e=T.anchorHidden,W_e=T.side,G_e=T.align});var q_e,Y_e,K_e,X_e,Z_e,J_e,VM=a(()=>{"use strict";fe();q_e=T.open,Y_e=T.closed,K_e=T.startingStyle,X_e=T.endingStyle,Z_e=T.side,J_e=T.align});var FM=a(()=>{"use strict"});var eSe,tSe,HM=a(()=>{"use strict";Pt();eSe=Pe.startingStyle,tSe=Pe.endingStyle});var nSe,rSe,iSe,sSe,BM=a(()=>{"use strict";fe();nSe=T.open,rSe=T.closed,iSe=T.side,sSe=T.align});var cSe,lSe,dSe,jM=a(()=>{"use strict";fe();cSe=T.startingStyle,lSe=T.endingStyle,dSe=T.side});var uSe,fSe,mSe,zM=a(()=>{"use strict";fe();uSe=T.startingStyle,fSe=T.endingStyle,mSe=T.side});var fo=a(()=>{"use strict";MM();ev();NM();OM();DM();nv();LM();VM();FM();HM();BM();jM();zM();Ai()});var UM=a(()=>{"use strict";Ai()});var WM=a(()=>{"use strict"});var GM=a(()=>{"use strict"});var $M=a(()=>{"use strict"});var qM=a(()=>{"use strict"});var YM=a(()=>{"use strict"});var KM=a(()=>{"use strict"});var XM=a(()=>{"use strict"});var ZM=a(()=>{"use strict";GM();$M();qM();YM();KM();WM();XM()});function JM(){let e=Dm.useContext(cv);if(e===void 0)throw new Error(Be(63));return e}var Dm,cv,lv=a(()=>{"use strict";"use client";Vt();Dm=c(P(),1),cv=Dm.createContext(void 0)});var QM,eN,dv=a(()=>{"use strict";QM="data-checked",eN="data-unchecked"});var Lm,pv=a(()=>{"use strict";Wo();dv();Lm={...Ot,checked(e){return e?{[QM]:""}:{[eN]:""}}}});var Vs,gd,oN,nN=a(()=>{"use strict";"use client";Vs=c(P(),1);ru();ds();Ce();Eu();bt();Ne();Po();Cl();lv();pv();lx();vo();Gf();id();Wr();ln();LT();sd();ut();ft();Za();gd=c(S(),1),oN=Vs.forwardRef(function(t,o){let{checked:n,className:r,defaultChecked:i,"aria-labelledby":s,form:l,id:d,inputRef:p,name:f,nativeButton:u=!1,onCheckedChange:h,readOnly:g=!1,required:b=!1,disabled:w=!1,render:m,uncheckedValue:x,value:y,style:k,...v}=t,{clearErrors:_}=po(),{state:C,setTouched:R,setDirty:E,validityData:M,setFilled:O,validationMode:N,disabled:U,name:I,validation:V}=lt(),{labelId:A}=_t(),D=U||w,$=I??f,B=Vs.useRef(null),L=ko(B,p,V.inputRef),F=Vs.useRef(null),K=Qa(D,F),G=at(),Q=Ii({id:d}),H=u?void 0:Q,[W,Z]=fs({controlled:n,default:!!i,name:"Switch",state:"checked"});Pi(F,G,W,void 0,!D,f),j(()=>{O(W)},[W,O]),dr(W,()=>{_($),E(W!==M.initialValue),V.change(W)});let{getButtonProps:X,buttonRef:me}=Bo({disabled:D,native:u}),oe=DT(s,A,B,!u,H,v["aria-label"]),he={id:u?Q:G,role:"switch","aria-checked":W,"aria-readonly":g||void 0,"aria-required":b||void 0,"aria-labelledby":oe,onFocus(){K(!0)},onBlur(){let ee=B.current;!ee||D||(R(!0),K(!1),N==="onBlur"&&V.commit(ee.checked))},onClick(ee){if(g||D)return;ee.preventDefault();let ge=B.current;ge&&Ta(ge,ee)}},we={...V.getValidationProps(D),checked:W,disabled:D,form:l,id:H,name:$,required:b,style:$?ku:Na,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:L,onChange(ee){if(ee.nativeEvent.defaultPrevented)return;if(g){ee.preventDefault();return}let ge=ee.currentTarget.checked,ae=ue(te.none,ee.nativeEvent);h?.(ge,ae),!ae.isCanceled&&Z(ge)},onClick(ee){ee.stopPropagation()},onFocus(){F.current?.focus()},...y!==void 0?{value:y}:Ve},ce=Vs.useMemo(()=>({...C,checked:W,disabled:D,readOnly:g,required:b}),[C,W,D,g,b]),be=ie("span",t,{state:ce,ref:[o,F,me],props:[he,v,X,ee=>V.getValidationProps(D,ee)],stateAttributesMapping:Lm});return(0,gd.jsxs)(cv.Provider,{value:ce,children:[be,!W&&$&&x!==void 0&&(0,gd.jsx)("input",{type:"hidden",form:l,name:$,value:x,disabled:D}),(0,gd.jsx)("input",{...we,suppressHydrationWarning:!0})]})})});var rN,iN,sN=a(()=>{"use strict";"use client";rN=c(P(),1);lv();Ne();pv();iN=rN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=JM();return ie("span",t,{state:l,ref:o,stateAttributesMapping:Lm,props:s})})});var hd={};yt(hd,{Root:()=>oN,Thumb:()=>iN});var aN=a(()=>{"use strict";nN();sN()});var cN=a(()=>{"use strict"});var uv=a(()=>{"use strict";aN();dv();cN()});var lN=a(()=>{"use strict"});var dN=a(()=>{"use strict"});var JSe,QSe,pN=a(()=>{"use strict";Pt();JSe=Pe.startingStyle,QSe=Pe.endingStyle});var uN=a(()=>{"use strict"});var fN=a(()=>{"use strict"});var mN=a(()=>{"use strict"});var gN=a(()=>{"use strict"});var hN=a(()=>{"use strict";uN();lN();fN();dN();mN();pN();gN()});var bN=a(()=>{"use strict"});var xN=a(()=>{"use strict"});var oRe,nRe,yN=a(()=>{"use strict";Pt();oRe=Pe.startingStyle,nRe=Pe.endingStyle});var wN=a(()=>{"use strict"});var vN=a(()=>{"use strict"});var _N=a(()=>{"use strict"});var SN=a(()=>{"use strict"});var RN=a(()=>{"use strict"});var CN=a(()=>{"use strict"});var kN=a(()=>{"use strict"});var EN=a(()=>{"use strict"});var iRe,sRe,aRe,TN=a(()=>{"use strict";fe();iRe=T.anchorHidden,sRe=T.side,aRe=T.align});var lRe,dRe,PN=a(()=>{"use strict";fe();lRe=T.side,dRe=T.align});var IN=a(()=>{"use strict";wN();bN();vN();xN();yN();_N();SN();RN();CN();kN();EN();TN();PN()});var AN=a(()=>{"use strict"});var MN=a(()=>{"use strict";AN()});var NN=a(()=>{"use strict"});var ON=a(()=>{"use strict";NN()});var DN=a(()=>{"use strict"});var LN=a(()=>{"use strict"});var VN=a(()=>{"use strict"});var FN=a(()=>{"use strict"});var HN=a(()=>{"use strict"});var BN=a(()=>{"use strict"});var jN=a(()=>{"use strict"});var zN=a(()=>{"use strict";DN();LN();VN();FN();HN();BN();jN()});function mn(e){let t=Vm.useContext(fv);if(t===void 0&&!e)throw new Error(Be(72));return t}var Vm,fv,Di=a(()=>{"use strict";"use client";Vt();Vm=c(P(),1),fv=Vm.createContext(void 0)});function GN(){let e=new ar,t=new Ya(Object.freeze($N(void 0,e)),Object.freeze(qN(e)),WN);return Object.assign(t,{setOpen:Le,cancelPendingOpen:Le})}function $N(e,t,o,n=!1){return{...rf(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function qN(e){return{popupRef:UN.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var UN,WN,Fm,mv=a(()=>{"use strict";UN=c(P(),1);Ua();bt();ut();ft();Ay();cn();WN={...sf,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Fm=class extends an{constructor(t,o,n){let r=new ar;super($N(t,r,o,n),qN(r),WN)}setOpen=(t,o)=>{hE(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ue(te.triggerPress,t))}}});function IY({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=Es(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=Gx(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=fc.useMemo(()=>ot(i.reference,r.reference),[i.reference,r.reference]);return Ku(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Ve}),null}var fc,bd,YN,KN=a(()=>{"use strict";"use client";fc=c(P(),1);za();bt();Ce();Di();Uo();ut();cn();gi();mv();ft();bd=c(S(),1),YN=ql(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:f,triggerId:u,defaultTriggerId:h=null,children:g}=t,b=Wu((N,U)=>new Fm({open:n,openProp:r,activeTriggerId:h,triggerIdProp:u},N,U));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",u),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let w=b.useState("open"),m=!o&&w,x=b.useState("activeTriggerId"),y=b.useState("mounted"),k=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),qu(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:_}=Yu(m,b),C=b.useState("isInstantPhase"),R=b.useState("instantType"),E=b.useState("lastOpenChangeReason"),M=fc.useRef(null);j(()=>{w&&o&&b.setOpen(!1,ue(te.disabled))},[w,o,b]),j(()=>{_==="ending"&&E===te.none||_!=="ending"&&C?(R!=="delay"&&(M.current=R),b.set("instantType","delay")):M.current!==null&&(b.set("instantType",M.current),M.current=null)},[_,C,E,R,b]),j(()=>{m&&x==null&&b.set("payload",void 0)},[b,x,m]),fc.useImperativeHandle(l,()=>({unmount:v,close:()=>b.setOpen(!1,ue(te.imperativeAction))}),[v,b]);let O=m||y||!o&&s!=="none";return(0,bd.jsxs)(fv.Provider,{value:b,children:[f&&(0,bd.jsx)(Gu,{handle:f,store:b}),O&&(0,bd.jsx)(IY,{store:b,disabled:o,trackCursorAxis:s}),typeof g=="function"?g({payload:k}):g]})})});function XN(){return Hm.useContext(gv)}var Hm,gv,hv=a(()=>{"use strict";"use client";Hm=c(P(),1),gv=Hm.createContext(void 0)});function JN(e){let t=Ye(e);return Ee(t)?t:null}var Bm,ZN,QN,e6=a(()=>{"use strict";"use client";Vt();Bm=c(P(),1);ct();za();so();wi();Di();fe();Ne();cn();Po();hv();Uo();yo();nn();ut();ft();df();Al();Su();ZN="data-base-ui-tooltip-trigger";QN=Ju(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:f=!0,closeDelay:u,id:h,...g}=t,b=mn(!0),m=af(s)??b;if(!m)throw new Error(Be(82));let x=at(h),y=m.useState("isTriggerActive",x),k=m.useState("isOpenedByTrigger",x),v=m.useState("floatingRootContext"),_=Bm.useRef(null),C=u??0,{registerTrigger:R,isMountedByThisTrigger:E}=$u(x,_,m,{payload:l,closeOnClick:f,closeDelay:C}),M=XN(),{activeIdRef:O,delayRef:N,isInstantPhase:U,hasProvider:I}=Mx(v,{open:k}),V=$a(v);m.useSyncedValue("isInstantPhase",U);let A=m.useState("disabled"),D=d??A,$=Je(D),B=m.useState("trackCursorAxis"),L=m.useState("disableHoverablePopup"),F=Bm.useRef(!1),K=nt(),G=Bm.useRef(void 0);function Q(){return I&&O.current!=null?0:p??M??600}function H(ce){let be=_.current;if(!be||!ce)return!1;let ee=An(ce,`[${ZN}]`);return ee!==null&&ee!==be&&de(be,ee)}function W(ce){let be=H(ce);return F.current=be,be&&(V.openChangeTimeout.clear(),V.restTimeout.clear(),V.restTimeoutPending=!1,K.clear()),be}let Z=my(v,{enabled:!D,mouseOnly:!0,move:!1,handleClose:!L&&B!=="both"?xy():null,restMs:Q,delay(){return u==null&&I?{close:Nn(N.current,"close")}:{close:C}},triggerElementRef:_,isActiveTrigger:y,isClosing:()=>m.select("transitionStatus")==="ending",shouldOpen(){return!F.current}}),X=dy(v,{enabled:!D}).reference,me=ce=>{let be=F.current,ee=JN(ce),ge=W(ee),ae=_.current,Re=ae&&ee&&de(ae,ee);if(ge&&m.select("open")&&m.select("lastOpenChangeReason")===te.triggerHover){m.setOpen(!1,ue(te.triggerHover,ce));return}if(be&&!ge&&Re&&!$.current&&!m.select("open")&&ae&&jo(G.current)){let Xe=()=>{!F.current&&!$.current&&!m.select("open")&&m.setOpen(!0,ue(te.triggerHover,ce,ae))},le=Q();le===0?(K.clear(),Xe()):K.start(le,Xe)}},oe=m.useState("appliedTriggerProps",E||B!=="none");return ie("button",t,{state:{open:k},ref:[o,R,_],props:[Z,X,oe,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){H(JN(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){F.current=!1,K.clear(),G.current=void 0},onPointerEnter(ce){G.current=ce.pointerType},onPointerDown(ce){G.current=ce.pointerType,m.set("closeOnClick",f),f&&!m.select("open")&&m.cancelPendingOpen(ce.nativeEvent)},onClick(ce){f&&!m.select("open")&&m.cancelPendingOpen(ce.nativeEvent)},id:x,[Pl]:D?"":void 0,[ZN]:D?void 0:""},g],stateAttributesMapping:Aa})})});function t6(){let e=jm.useContext(bv);if(e===void 0)throw new Error(Be(70));return e}var jm,bv,xv=a(()=>{"use strict";"use client";Vt();jm=c(P(),1),bv=jm.createContext(void 0)});var o6,yv,n6,r6=a(()=>{"use strict";"use client";o6=c(P(),1);Di();xv();F4();yv=c(S(),1),n6=o6.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return mn().useState("mounted")||n?(0,yv.jsx)(bv.Provider,{value:n,children:(0,yv.jsx)(V4,{ref:o,...r})}):null})});function mc(){let e=zm.useContext(wv);if(e===void 0)throw new Error(Be(71));return e}var zm,wv,xd=a(()=>{"use strict";"use client";Vt();zm=c(P(),1),wv=zm.createContext(void 0)});var Um,i6,s6,a6=a(()=>{"use strict";"use client";Um=c(P(),1);Di();xd();sw();xv();Rs();aw();i6=c(S(),1),s6=Um.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:h=5,arrowPadding:g=5,sticky:b=!1,disableAnchorTracking:w=!1,collisionAvoidance:m=Xk,style:x,...y}=t,k=mn(),v=t6(),_=k.useState("open"),C=k.useState("mounted"),R=k.useState("trackCursorAxis"),E=k.useState("disableHoverablePopup"),M=k.useState("floatingRootContext"),O=k.useState("instantType"),N=k.useState("transitionStatus"),U=k.useState("adaptiveOrigin"),I=Kf({anchor:i,positionMethod:s,floatingRootContext:M,mounted:C,side:l,sideOffset:p,align:d,alignOffset:f,collisionBoundary:u,collisionPadding:h,sticky:b,arrowPadding:g,disableAnchorTracking:w,keepMounted:v,collisionAvoidance:m,adaptiveOrigin:U}),V=Um.useMemo(()=>({open:_,side:I.side,align:I.align,anchorHidden:I.anchorHidden,instant:R!=="none"?"tracking-cursor":O}),[_,I.side,I.align,I.anchorHidden,R,O]),A=Zf(t,V,{styles:I.positionerStyles,transitionStatus:N,props:y,refs:[o,k.useStateSetter("positionerElement")],hidden:!C,inert:!_||R==="both"||E});return(0,i6.jsx)(wv.Provider,{value:I,children:A})})});var c6,l6,d6=a(()=>{"use strict";"use client";c6=c(P(),1);Di();xd();fe();bi();Ne();Xf();Uo();cn();l6=c6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=mn(),{side:d,align:p}=mc(),f=l.useState("open"),u=l.useState("instantType"),h=l.useState("transitionStatus"),g=l.useState("popupProps"),b=l.useState("floatingRootContext"),w=l.useState("disabled"),m=l.useState("closeDelay");Eo({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}}),fy(b,{enabled:!w,closeDelay:m});let x=l.useStateSetter("popupElement");return ie("div",t,{state:{open:f,side:d,align:p,instant:u,transitionStatus:h},ref:[o,l.context.popupRef,x],props:[Ba,g,tc(h),s],stateAttributesMapping:Ma})})});var p6,u6,f6=a(()=>{"use strict";"use client";p6=c(P(),1);xd();fe();Ne();Di();u6=p6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=mn(),{arrowRef:d,side:p,align:f,arrowUncentered:u,arrowStyles:h}=mc(),g=l.useState("open"),b=l.useState("instantType");return ie("div",t,{state:{open:g,side:p,align:f,uncentered:u,instant:b},ref:[o,d],props:[{style:h,"aria-hidden":!0},s],stateAttributesMapping:Mn})})});var m6,vv,g6,h6=a(()=>{"use strict";"use client";m6=c(P(),1);Uo();hv();vv=c(S(),1),g6=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=m6.useMemo(()=>({open:o,close:n}),[o,n]);return(0,vv.jsx)(gv.Provider,{value:o,children:(0,vv.jsx)(Ax,{delay:i,timeoutMs:r,children:t.children})})}});var b6,x6,y6=a(()=>{"use strict";"use client";b6=c(P(),1);Di();xd();Ne();CP();x6=b6.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=mn(),p=mc(),f=d.useState("instantType"),{children:u,state:h}=RP({store:d,side:p.side,children:s}),g={activationDirection:h.activationDirection,transitioning:h.transitioning,instant:f};return ie("div",t,{state:g,ref:o,props:[l,{children:u}],stateAttributesMapping:SP})})});function w6(){return new yd}var yd,v6=a(()=>{"use strict";mv();zu();yd=class extends Ha{constructor(){super(GN(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Rt={};yt(Rt,{Arrow:()=>u6,Handle:()=>yd,Popup:()=>l6,Portal:()=>n6,Positioner:()=>s6,Provider:()=>g6,Root:()=>YN,Trigger:()=>QN,Viewport:()=>x6,createHandle:()=>w6});var _6=a(()=>{"use strict";KN();e6();r6();a6();d6();f6();h6();y6();v6()});var S6=a(()=>{"use strict"});var JCe,QCe,eke,tke,oke,R6=a(()=>{"use strict";fe();JCe=T.open,QCe=T.closed,eke=T.anchorHidden,tke=T.side,oke=T.align});var rke,ike,ske,ake,cke,lke,C6=a(()=>{"use strict";fe();rke=T.open,ike=T.closed,ske=T.startingStyle,ake=T.endingStyle,cke=T.side,lke=T.align});var pke,uke,fke,mke,k6=a(()=>{"use strict";fe();pke=T.open,uke=T.closed,fke=T.side,mke=T.align});var E6=a(()=>{"use strict"});var T6=a(()=>{"use strict"});var Vn=a(()=>{"use strict";_6();Su();S6();R6();C6();k6();E6();T6()});function mo(e){return ie(e.defaultTagName??"div",e,e)}var P6=a(()=>{"use strict";Ne()});var I6=a(()=>{"use strict";P6()});var ur=a(()=>{"use strict";ek();C2();PT();kC();gw();HT();WT();YT();nP();$P();KP();Mi();lm();cI();pn();VI();FI();ym();UP();XI();gi();JI();d4();y4();S4();O4();Y4();tA();aA();Xw();wA();fo();UM();ZM();uv();hN();IN();MN();ON();zN();Vn();I6();});var $r=Ze((lEe,A6)=>{"use strict";A6.exports=window.wp.compose});function Sv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&FY(document)),e.__wpStyleRuntime}function VY(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${_v}]`))if(o.getAttribute(_v)===t)return!0;return!1}function M6(e,t,o){if(!e.head)return;let n=Sv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(VY(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_v,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function FY(e){let t=Sv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)M6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function HY(e,t){let o=Sv();o.styles.set(e,t);for(let n of o.documents.keys())M6(n,e,t)}var _v,Rv,N6=a(()=>{"use strict";_v="data-wp-hash";typeof process>"u",HY("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");Rv={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var O6,Cv,kv,D6=a(()=>{"use strict";ye();O6=c(xe(),1);N6();Cv=c(S(),1),kv=(0,O6.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,Cv.jsx)("svg",{className:q(Rv.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,Cv.jsx)("path",{className:Rv.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var Ev=a(()=>{"use strict";D6()});function Pv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jY(document)),e.__wpStyleRuntime}function BY(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Tv}]`))if(o.getAttribute(Tv)===t)return!0;return!1}function L6(e,t,o){if(!e.head)return;let n=Pv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(BY(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Tv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function jY(e){let t=Pv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)L6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function zY(e,t){let o=Pv();o.styles.set(e,t);for(let n of o.documents.keys())L6(n,e,t)}var Tv,No,Wm=a(()=>{"use strict";Tv="data-wp-hash";typeof process>"u",zY("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');No={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function Av(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&WY(document)),e.__wpStyleRuntime}function UY(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Iv}]`))if(o.getAttribute(Iv)===t)return!0;return!1}function V6(e,t,o){if(!e.head)return;let n=Av(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(UY(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Iv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function WY(e){let t=Av();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)V6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function GY(e,t){let o=Av();o.styles.set(e,t);for(let n of o.documents.keys())V6(n,e,t)}var Iv,Li,wd=a(()=>{"use strict";Iv="data-wp-hash";typeof process>"u",GY("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");Li={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as $Y}from"@wordpress/a11y";var Gm,F6,$m,H6,B6=a(()=>{"use strict";gw();ye();Gm=c(xe(),1),F6=c(Ge(),1);Ev();Wm();Or();wd();Jn();$m=c(S(),1),H6=(0,Gm.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,F6.__)("Loading"),children:p,...f},u){let h=q(Ft.button,ao["box-sizing"],Li["outset-ring--focus-except-active"],o!=="unstyled"&&No.button,No[`is-${t}`],No[`is-${o}`],No[`is-${n}`],l&&No["is-loading"],r);return(0,Gm.useEffect)(()=>{l&&d&&$Y(d)},[l,d]),(0,$m.jsxs)(mw,{ref:u,className:h,focusableWhenDisabled:i,disabled:s??l,...f,children:[p,l&&o!=="unstyled"&&(0,$m.jsx)(kv,{className:No.spinner})]})})});var se=Ze((EEe,j6)=>{"use strict";j6.exports=window.wp.primitives});var z6,U6,W6,Ke,G6=a(()=>{"use strict";z6=c(xe(),1),U6=c(se(),1),W6=c(S(),1),Ke=(0,z6.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,W6.jsx)(U6.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var Vi=a(()=>{"use strict";G6()});var $6,q6,vd,Mv=a(()=>{"use strict";ye();$6=c(xe(),1);Vi();Wm();q6=c(S(),1),vd=(0,$6.forwardRef)(function({className:t,icon:o,...n},r){return(0,q6.jsx)(Ke,{ref:r,icon:o,className:q(No.icon,t),size:24,...n})})});var go,Nv=a(()=>{"use strict";B6();Mv();vd.displayName="Button.Icon";go=Object.assign(H6,{Icon:vd})});var qm,Ov,_d,Y6=a(()=>{"use strict";qm=c(se(),1),Ov=c(S(),1),_d=(0,Ov.jsx)(qm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Ov.jsx)(qm.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var Ym,Dv,gc,K6=a(()=>{"use strict";Ym=c(se(),1),Dv=c(S(),1),gc=(0,Dv.jsx)(Ym.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Dv.jsx)(Ym.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var Km,Lv,Sd,X6=a(()=>{"use strict";Km=c(se(),1),Lv=c(S(),1),Sd=(0,Lv.jsx)(Km.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Lv.jsx)(Km.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var Xm,Vv,Fv,Z6=a(()=>{"use strict";Xm=c(se(),1),Vv=c(S(),1),Fv=(0,Vv.jsx)(Xm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Vv.jsx)(Xm.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var Zm,Hv,hc,J6=a(()=>{"use strict";Zm=c(se(),1),Hv=c(S(),1),hc=(0,Hv.jsx)(Zm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Hv.jsx)(Zm.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Rd,Cd,kd,Q6=a(()=>{"use strict";Rd=c(se(),1),Cd=c(S(),1),kd=(0,Cd.jsxs)(Rd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Cd.jsx)(Rd.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Cd.jsx)(Rd.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var Jm,Bv,jv,e9=a(()=>{"use strict";Jm=c(se(),1),Bv=c(S(),1),jv=(0,Bv.jsx)(Jm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Bv.jsx)(Jm.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var Qm,zv,Fi,t9=a(()=>{"use strict";Qm=c(se(),1),zv=c(S(),1),Fi=(0,zv.jsx)(Qm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zv.jsx)(Qm.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Ed,Td,Uv,o9=a(()=>{"use strict";Ed=c(se(),1),Td=c(S(),1),Uv=(0,Td.jsxs)(Ed.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Td.jsx)(Ed.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Td.jsx)(Ed.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var Fs,Hs,eg,n9=a(()=>{"use strict";Fs=c(se(),1),Hs=c(S(),1),eg=(0,Hs.jsxs)(Fs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hs.jsx)(Fs.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,Hs.jsx)(Fs.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,Hs.jsx)(Fs.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,Hs.jsx)(Fs.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var tg,Wv,Gv,r9=a(()=>{"use strict";tg=c(se(),1),Wv=c(S(),1),Gv=(0,Wv.jsx)(tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Wv.jsx)(tg.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var og,$v,Hi,i9=a(()=>{"use strict";og=c(se(),1),$v=c(S(),1),Hi=(0,$v.jsx)(og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$v.jsx)(og.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var ng,qv,Pd,s9=a(()=>{"use strict";ng=c(se(),1),qv=c(S(),1),Pd=(0,qv.jsx)(ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qv.jsx)(ng.Path,{d:"M7 12L10 15L17 8"})})});var rg,Yv,Kv,a9=a(()=>{"use strict";rg=c(se(),1),Yv=c(S(),1),Kv=(0,Yv.jsx)(rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Yv.jsx)(rg.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var ig,Xv,Bs,c9=a(()=>{"use strict";ig=c(se(),1),Xv=c(S(),1),Bs=(0,Xv.jsx)(ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Xv.jsx)(ig.Path,{d:"M7 11L12 15L17 11"})})});var sg,Zv,Jv,l9=a(()=>{"use strict";sg=c(se(),1),Zv=c(S(),1),Jv=(0,Zv.jsx)(sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Zv.jsx)(sg.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var ag,Qv,js,d9=a(()=>{"use strict";ag=c(se(),1),Qv=c(S(),1),js=(0,Qv.jsx)(ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Qv.jsx)(ag.Path,{d:"M14 6.5L9 12L14 17.5"})})});var cg,e0,t0,p9=a(()=>{"use strict";cg=c(se(),1),e0=c(S(),1),t0=(0,e0.jsx)(cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e0.jsx)(cg.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var lg,o0,Id,u9=a(()=>{"use strict";lg=c(se(),1),o0=c(S(),1),Id=(0,o0.jsx)(lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o0.jsx)(lg.Path,{d:"M10 6.5L15 12L10 17.5"})})});var dg,n0,r0,f9=a(()=>{"use strict";dg=c(se(),1),n0=c(S(),1),r0=(0,n0.jsx)(dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n0.jsx)(dg.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var pg,i0,s0,m9=a(()=>{"use strict";pg=c(se(),1),i0=c(S(),1),s0=(0,i0.jsx)(pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i0.jsx)(pg.Path,{d:"M5 19L19 5M19 19L5 5"})})});var ug,a0,c0,g9=a(()=>{"use strict";ug=c(se(),1),a0=c(S(),1),c0=(0,a0.jsx)(ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a0.jsx)(ug.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var fg,l0,mg,h9=a(()=>{"use strict";fg=c(se(),1),l0=c(S(),1),mg=(0,l0.jsx)(fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l0.jsx)(fg.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var bc,xc,d0,b9=a(()=>{"use strict";bc=c(se(),1),xc=c(S(),1),d0=(0,xc.jsxs)(bc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,xc.jsx)(bc.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,xc.jsx)(bc.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,xc.jsx)(bc.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var gg,p0,qr,x9=a(()=>{"use strict";gg=c(se(),1),p0=c(S(),1),qr=(0,p0.jsx)(gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p0.jsx)(gg.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Ad,Md,Nd,y9=a(()=>{"use strict";Ad=c(se(),1),Md=c(S(),1),Nd=(0,Md.jsxs)(Ad.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Md.jsx)(Ad.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Md.jsx)(Ad.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var hg,u0,bg,w9=a(()=>{"use strict";hg=c(se(),1),u0=c(S(),1),bg=(0,u0.jsx)(hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u0.jsx)(hg.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var xg,f0,m0,v9=a(()=>{"use strict";xg=c(se(),1),f0=c(S(),1),m0=(0,f0.jsx)(xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f0.jsx)(xg.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var yg,g0,h0,_9=a(()=>{"use strict";yg=c(se(),1),g0=c(S(),1),h0=(0,g0.jsx)(yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g0.jsx)(yg.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Od,Dd,wg,S9=a(()=>{"use strict";Od=c(se(),1),Dd=c(S(),1),wg=(0,Dd.jsxs)(Od.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Dd.jsx)(Od.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Dd.jsx)(Od.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var vg,b0,x0,R9=a(()=>{"use strict";vg=c(se(),1),b0=c(S(),1),x0=(0,b0.jsx)(vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b0.jsx)(vg.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var _g,y0,Yr,C9=a(()=>{"use strict";_g=c(se(),1),y0=c(S(),1),Yr=(0,y0.jsx)(_g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y0.jsx)(_g.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Sg,w0,yc,k9=a(()=>{"use strict";Sg=c(se(),1),w0=c(S(),1),yc=(0,w0.jsx)(Sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w0.jsx)(Sg.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Ld,Vd,v0,E9=a(()=>{"use strict";Ld=c(se(),1),Vd=c(S(),1),v0=(0,Vd.jsxs)(Ld.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Vd.jsx)(Ld.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Vd.jsx)(Ld.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Fd,Hd,Bd,T9=a(()=>{"use strict";Fd=c(se(),1),Hd=c(S(),1),Bd=(0,Hd.jsxs)(Fd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hd.jsx)(Fd.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Hd.jsx)(Fd.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Rg,_0,wc,P9=a(()=>{"use strict";Rg=c(se(),1),_0=c(S(),1),wc=(0,_0.jsx)(Rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_0.jsx)(Rg.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Cg,S0,zs,I9=a(()=>{"use strict";Cg=c(se(),1),S0=c(S(),1),zs=(0,S0.jsx)(Cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S0.jsx)(Cg.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var kg,R0,C0,A9=a(()=>{"use strict";kg=c(se(),1),R0=c(S(),1),C0=(0,R0.jsx)(kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R0.jsx)(kg.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Eg,k0,E0,M9=a(()=>{"use strict";Eg=c(se(),1),k0=c(S(),1),E0=(0,k0.jsx)(Eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,k0.jsx)(Eg.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Tg,T0,P0,N9=a(()=>{"use strict";Tg=c(se(),1),T0=c(S(),1),P0=(0,T0.jsx)(Tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T0.jsx)(Tg.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Pg,I0,Ig,O9=a(()=>{"use strict";Pg=c(se(),1),I0=c(S(),1),Ig=(0,I0.jsx)(Pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,I0.jsx)(Pg.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Ag,A0,M0,D9=a(()=>{"use strict";Ag=c(se(),1),A0=c(S(),1),M0=(0,A0.jsx)(Ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,A0.jsx)(Ag.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var jd,zd,Mg,L9=a(()=>{"use strict";jd=c(se(),1),zd=c(S(),1),Mg=(0,zd.jsxs)(jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zd.jsx)(jd.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,zd.jsx)(jd.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Ng,N0,O0,V9=a(()=>{"use strict";Ng=c(se(),1),N0=c(S(),1),O0=(0,N0.jsx)(Ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,N0.jsx)(Ng.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Og,D0,Dg,F9=a(()=>{"use strict";Og=c(se(),1),D0=c(S(),1),Dg=(0,D0.jsx)(Og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,D0.jsx)(Og.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Ud,Wd,Lg,H9=a(()=>{"use strict";Ud=c(se(),1),Wd=c(S(),1),Lg=(0,Wd.jsxs)(Ud.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Wd.jsx)(Ud.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Wd.jsx)(Ud.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Vg,L0,vc,B9=a(()=>{"use strict";Vg=c(se(),1),L0=c(S(),1),vc=(0,L0.jsx)(Vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,L0.jsx)(Vg.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Gd,$d,Fg,j9=a(()=>{"use strict";Gd=c(se(),1),$d=c(S(),1),Fg=(0,$d.jsxs)(Gd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,$d.jsx)(Gd.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,$d.jsx)(Gd.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var qd,Yd,_c,z9=a(()=>{"use strict";qd=c(se(),1),Yd=c(S(),1),_c=(0,Yd.jsxs)(qd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Yd.jsx)(qd.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,Yd.jsx)(qd.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Hg,V0,Bi,U9=a(()=>{"use strict";Hg=c(se(),1),V0=c(S(),1),Bi=(0,V0.jsx)(Hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,V0.jsx)(Hg.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Bg,F0,H0,W9=a(()=>{"use strict";Bg=c(se(),1),F0=c(S(),1),H0=(0,F0.jsx)(Bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,F0.jsx)(Bg.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var jg,B0,j0,G9=a(()=>{"use strict";jg=c(se(),1),B0=c(S(),1),j0=(0,B0.jsx)(jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,B0.jsx)(jg.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var zg,z0,Sc,$9=a(()=>{"use strict";zg=c(se(),1),z0=c(S(),1),Sc=(0,z0.jsx)(zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,z0.jsx)(zg.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var Kd,Xd,U0,q9=a(()=>{"use strict";Kd=c(se(),1),Xd=c(S(),1),U0=(0,Xd.jsxs)(Kd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Xd.jsx)(Kd.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,Xd.jsx)(Kd.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Ug,W0,G0,Y9=a(()=>{"use strict";Ug=c(se(),1),W0=c(S(),1),G0=(0,W0.jsx)(Ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,W0.jsx)(Ug.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Wg,$0,Gg,K9=a(()=>{"use strict";Wg=c(se(),1),$0=c(S(),1),Gg=(0,$0.jsx)(Wg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$0.jsx)(Wg.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var $g,q0,Rc,X9=a(()=>{"use strict";$g=c(se(),1),q0=c(S(),1),Rc=(0,q0.jsx)($g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,q0.jsx)($g.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var qg,Y0,Yg,Z9=a(()=>{"use strict";qg=c(se(),1),Y0=c(S(),1),Yg=(0,Y0.jsx)(qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Y0.jsx)(qg.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var Kg,K0,Us,J9=a(()=>{"use strict";Kg=c(se(),1),K0=c(S(),1),Us=(0,K0.jsx)(Kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,K0.jsx)(Kg.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var Xg,X0,Kr,Q9=a(()=>{"use strict";Xg=c(se(),1),X0=c(S(),1),Kr=(0,X0.jsx)(Xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,X0.jsx)(Xg.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var Zg,Z0,Cc,eO=a(()=>{"use strict";Zg=c(se(),1),Z0=c(S(),1),Cc=(0,Z0.jsx)(Zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Z0.jsx)(Zg.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var Jg,J0,Qg,tO=a(()=>{"use strict";Jg=c(se(),1),J0=c(S(),1),Qg=(0,J0.jsx)(Jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,J0.jsx)(Jg.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var eh,Q0,e1,oO=a(()=>{"use strict";eh=c(se(),1),Q0=c(S(),1),e1=(0,Q0.jsx)(eh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q0.jsx)(eh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var th,t1,Ws,nO=a(()=>{"use strict";th=c(se(),1),t1=c(S(),1),Ws=(0,t1.jsx)(th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t1.jsx)(th.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var Zd,Jd,kc,rO=a(()=>{"use strict";Zd=c(se(),1),Jd=c(S(),1),kc=(0,Jd.jsxs)(Zd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Jd.jsx)(Zd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,Jd.jsx)(Zd.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var oh,o1,Qd,iO=a(()=>{"use strict";oh=c(se(),1),o1=c(S(),1),Qd=(0,o1.jsx)(oh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o1.jsx)(oh.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var ep,tp,n1,sO=a(()=>{"use strict";ep=c(se(),1),tp=c(S(),1),n1=(0,tp.jsxs)(ep.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tp.jsx)(ep.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,tp.jsx)(ep.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var op,np,nh,aO=a(()=>{"use strict";op=c(se(),1),np=c(S(),1),nh=(0,np.jsxs)(op.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,np.jsx)(op.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,np.jsx)(op.Path,{d:"M15 15L11.75 12.25V8"})]})});var rh,r1,ji,cO=a(()=>{"use strict";rh=c(se(),1),r1=c(S(),1),ji=(0,r1.jsx)(rh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r1.jsx)(rh.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var ih,i1,s1,lO=a(()=>{"use strict";ih=c(se(),1),i1=c(S(),1),s1=(0,i1.jsx)(ih.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i1.jsx)(ih.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var rp,ip,a1,dO=a(()=>{"use strict";rp=c(se(),1),ip=c(S(),1),a1=(0,ip.jsxs)(rp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ip.jsx)(rp.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,ip.jsx)(rp.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var sh,c1,l1,pO=a(()=>{"use strict";sh=c(se(),1),c1=c(S(),1),l1=(0,c1.jsx)(sh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c1.jsx)(sh.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Ec,Tc,Pc,uO=a(()=>{"use strict";Ec=c(se(),1),Tc=c(S(),1),Pc=(0,Tc.jsxs)(Ec.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Tc.jsx)(Ec.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Tc.jsx)(Ec.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Tc.jsx)(Ec.Path,{d:"M5 19.25H12"})]})});var ah,d1,sp,fO=a(()=>{"use strict";ah=c(se(),1),d1=c(S(),1),sp=(0,d1.jsx)(ah.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,d1.jsx)(ah.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var mO=a(()=>{"use strict";Y6();K6();X6();Z6();J6();Q6();e9();t9();o9();n9();r9();i9();s9();a9();c9();l9();d9();p9();u9();f9();m9();g9();h9();b9();x9();y9();w9();v9();_9();S9();R9();C9();k9();E9();T9();P9();I9();A9();M9();N9();O9();D9();L9();V9();F9();H9();B9();j9();z9();U9();W9();G9();$9();q9();Y9();K9();X9();Z9();J9();Q9();eO();tO();oO();nO();rO();iO();sO();aO();cO();lO();dO();pO();uO();fO()});var et=a(()=>{"use strict";mO()});function u1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&YY(document)),e.__wpStyleRuntime}function qY(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${p1}]`))if(o.getAttribute(p1)===t)return!0;return!1}function gO(e,t,o){if(!e.head)return;let n=u1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(qY(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(p1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function YY(e){let t=u1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)gO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function KY(e,t){let o=u1();o.styles.set(e,t);for(let n of o.documents.keys())gO(n,e,t)}var p1,hO,bO=a(()=>{"use strict";p1="data-wp-hash";typeof process>"u",KY("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");hO={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var xO,Gs,yO=a(()=>{"use strict";ur();xO=c(xe(),1);bO();Gs=(0,xO.forwardRef)(function({render:t,...o},n){return mo({render:t,ref:n,props:ot({className:hO["visually-hidden"]},o,{"data-visually-hidden":""})})})});var ap=a(()=>{"use strict";yO()});function wO({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,cp.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var cp,lh,ch,vO,_O,SO=a(()=>{"use strict";cp=c(xe(),1),lh=c(Ge(),1);ap();ch=c(S(),1);vO=(0,cp.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,ch.jsx)(Gs,{id:t,"aria-hidden":"true",render:(0,ch.jsx)("span",{ref:n}),children:(0,lh.sprintf)((0,lh.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),_O=(0,cp.forwardRef)(function({className:t,shortcut:o},n){return(0,ch.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function RO(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=qo.Children.toArray(e),s=(0,qo.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,qo.isValidElement)(d)&&d.type===o);if(XY&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function f1(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,qo.useId)(),s=(0,qo.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=RO(e,t),f=d?p??i:void 0,u=l.map((x,y)=>x??`${s}-${y}`),h=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),g=0,{Label:b,Description:w,descriptionValidationToken:m}=t;return{contentChildren:qo.Children.map(e,x=>{if(!(0,qo.isValidElement)(x))return x;if(x.type===b)return x.props.id===f?x:(0,qo.cloneElement)(x,{id:f});if(x.type!==w)return x;let y=u[g++];return!m&&x.props.id===y?x:(0,qo.cloneElement)(x,{id:y,...m&&{validationToken:m}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":h||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:f)}}}var qo,XY,CO=a(()=>{"use strict";qo=c(xe(),1),XY=!1});var kO=a(()=>{"use strict";CO()});function g1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&JY(document)),e.__wpStyleRuntime}function ZY(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${m1}]`))if(o.getAttribute(m1)===t)return!0;return!1}function EO(e,t,o){if(!e.head)return;let n=g1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(ZY(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(m1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function JY(e){let t=g1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)EO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function QY(e,t){let o=g1();o.styles.set(e,t);for(let n of o.documents.keys())EO(n,e,t)}var m1,h1,TO=a(()=>{"use strict";m1="data-wp-hash";typeof process>"u",QY("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');h1={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var PO,Xr,IO=a(()=>{"use strict";ur();ye();PO=c(xe(),1);TO();Jn();Xr=(0,PO.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return mo({render:o,defaultTagName:"span",ref:i,props:ot(r,{className:q(h1.text,Ft.heading,Ft.p,h1[t],n)})})})});var Ic=a(()=>{"use strict";IO()});function Ac(e,t,o){return(0,AO.cloneElement)(e??t,{children:o})}var AO,b1=a(()=>{"use strict";AO=c(xe(),1)});function y1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&tK(document)),e.__wpStyleRuntime}function eK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${x1}]`))if(o.getAttribute(x1)===t)return!0;return!1}function MO(e,t,o){if(!e.head)return;let n=y1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(eK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(x1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function tK(e){let t=y1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)MO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function oK(e,t){let o=y1();o.styles.set(e,t);for(let n of o.documents.keys())MO(n,e,t)}var x1,rt,fr=a(()=>{"use strict";x1="data-wp-hash";typeof process>"u",oK("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');rt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function NO(e="anchor"){switch(e){case"available":return rt["is-width-available"];case"content":return rt["is-width-content"];case"lg":return rt["is-width-lg"];case"md":return rt["is-width-md"];case"sm":return rt["is-width-sm"];case"anchor":return rt["is-width-anchor"];default:return!1}}var OO=a(()=>{"use strict";fr()});function v1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&rK(document)),e.__wpStyleRuntime}function nK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${w1}]`))if(o.getAttribute(w1)===t)return!0;return!1}function DO(e,t,o){if(!e.head)return;let n=v1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(nK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(w1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function rK(e){let t=v1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)DO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function iK(e,t){let o=v1();o.styles.set(e,t);for(let n of o.documents.keys())DO(n,e,t)}var w1,_1,LO=a(()=>{"use strict";w1="data-wp-hash";typeof process>"u",iK("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");_1={slot:"_9e7887c25dedb459__slot"}});function sK(){return typeof document>"u"?null:document}function aK(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function S1(e){return e.setAttribute("aria-hidden","false"),e}function cK(e){let t=e.createElement("div");return t.setAttribute(VO,""),_1.slot&&t.classList.add(_1.slot),e.body.appendChild(t),t}function dh(){if(typeof window>"u"||!aK()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=sK();if(!e||!e.body)return;if(mr&&mr.ownerDocument===e&&mr.isConnected)return S1(mr);let t=e.querySelector(`[${VO}]`);return t instanceof HTMLDivElement?(mr=S1(t),mr):(mr?.isConnected&&mr.remove(),mr=S1(cK(e)),mr)}var VO,mr,R1=a(()=>{"use strict";LO();VO="data-wp-compat-overlay-slot";mr=null});var FO,HO=a(()=>{"use strict";FO={align:"start",sideOffset:8,collisionPadding:12}});function ph({children:e}){return(0,jO.jsx)(cm,{direction:(0,BO.isRTL)()?"rtl":"ltr",children:e})}var BO,jO,C1=a(()=>{"use strict";lm();BO=c(Ge(),1),jO=c(S(),1)});function zO({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,Mc.useRef)(null),i=e??r,[s,l]=(0,Mc.useState)(t??!1),d=n??s;return(0,Mc.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,f){o?.(p,f),f.isCanceled||l(p)}}}var Mc,UO=a(()=>{"use strict";Mc=c(xe(),1)});var WO,GO,$O,qO=a(()=>{"use strict";Vn();WO=c(xe(),1);R1();GO=c(S(),1),$O=(0,WO.forwardRef)(function({container:t,...o},n){return(0,GO.jsx)(Rt.Portal,{container:t===void 0?dh():t,...o,ref:n})})});function E1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dK(document)),e.__wpStyleRuntime}function lK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${k1}]`))if(o.getAttribute(k1)===t)return!0;return!1}function YO(e,t,o){if(!e.head)return;let n=E1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(lK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(k1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function dK(e){let t=E1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)YO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function pK(e,t){let o=E1();o.styles.set(e,t);for(let n of o.documents.keys())YO(n,e,t)}var k1,uh,T1=a(()=>{"use strict";k1="data-wp-hash";typeof process>"u",pK("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');uh={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var KO,XO,ZO,JO=a(()=>{"use strict";ye();Vn();KO=c(xe(),1);Or();T1();XO=c(S(),1),ZO=(0,KO.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,XO.jsx)(Rt.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:q(ao["box-sizing"],uh.positioner,o)})})});var QO,fh,P1,e8=a(()=>{"use strict";ye();Vn();QO=c(xe(),1);qO();JO();b1();T1();fh=c(S(),1),P1=(0,QO.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,fh.jsx)(Rt.Popup,{ref:s,className:q(uh.popup,r),...i,children:n}),d=Ac(o,(0,fh.jsx)(ZO,{}),l);return Ac(t,(0,fh.jsx)($O,{}),d)})});var t8,o8,I1,n8=a(()=>{"use strict";Vn();t8=c(xe(),1),o8=c(S(),1),I1=(0,t8.forwardRef)(function(t,o){return(0,o8.jsx)(Rt.Trigger,{ref:o,...t})})});function M1(e){return(0,A1.jsx)(ph,{children:(0,A1.jsx)(Rt.Root,{...e})})}var A1,r8=a(()=>{"use strict";Vn();C1();A1=c(S(),1)});var i8=a(()=>{"use strict";e8();n8();r8()});function O1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mK(document)),e.__wpStyleRuntime}function fK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${N1}]`))if(o.getAttribute(N1)===t)return!0;return!1}function s8(e,t,o){if(!e.head)return;let n=O1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(fK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function mK(e){let t=O1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)s8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function gK(e,t){let o=O1();o.styles.set(e,t);for(let n of o.documents.keys())s8(n,e,t)}var N1,$s,a8=a(()=>{"use strict";N1="data-wp-hash";typeof process>"u",gK("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');$s={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var c8,l8,qs,lp,d8=a(()=>{"use strict";ur();ye();c8=c(xe(),1),l8=c(Ge(),1);Or();wd();a8();Jn();qs=c(S(),1),lp=(0,c8.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let f=r||/^_blank$/i.test(i??"");return mo({render:s,defaultTagName:"a",ref:p,props:ot(d,{className:q(Ft.a,ao["box-sizing"],Li["outset-ring--focus-except-active"],o!=="unstyled"&&$s.link,o!=="unstyled"&&f&&$s["link-with-icon"],o!=="unstyled"&&$s[`is-${n}`],o==="unstyled"&&$s["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,qs.jsxs)(qs.Fragment,{children:[f&&o!=="unstyled"?(0,qs.jsx)("span",{className:$s["link-contents"],children:t}):t,f&&(0,qs.jsx)("span",{className:$s["link-icon"],role:"img","aria-label":(0,l8.__)("(opens in a new tab)")})]})})})})});var D1=a(()=>{"use strict";d8()});function V1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bK(document)),e.__wpStyleRuntime}function hK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${L1}]`))if(o.getAttribute(L1)===t)return!0;return!1}function p8(e,t,o){if(!e.head)return;let n=V1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(hK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(L1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function bK(e){let t=V1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)p8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function xK(e,t){let o=V1();o.styles.set(e,t);for(let n of o.documents.keys())p8(n,e,t)}var L1,u8,f8=a(()=>{"use strict";L1="data-wp-hash";typeof process>"u",xK("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");u8={stack:"_8e8e79c1a2eec43b__stack"}});var m8,yK,gn,g8=a(()=>{"use strict";ur();m8=c(xe(),1);f8();yK={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},gn=(0,m8.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&yK[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return mo({render:s,ref:d,props:ot(l,{style:p,className:u8.stack})})})});var mh=a(()=>{"use strict";g8()});function H1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vK(document)),e.__wpStyleRuntime}function wK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${F1}]`))if(o.getAttribute(F1)===t)return!0;return!1}function h8(e,t,o){if(!e.head)return;let n=H1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(wK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function vK(e){let t=H1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)h8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function _K(e,t){let o=H1();o.styles.set(e,t);for(let n of o.documents.keys())h8(n,e,t)}var F1,B1,b8=a(()=>{"use strict";F1="data-wp-hash";typeof process>"u",_K("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");B1={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var x8,hn,ze,y8=a(()=>{"use strict";ye();x8=c(xe(),1);Nv();Vi();i8();SO();b8();hn=c(S(),1),ze=(0,x8.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":f,"aria-keyshortcuts":u,...h},g){let b=q(B1["icon-button"],o),{descriptionId:w,targetProps:m}=wO({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:d});return(0,hn.jsxs)(M1,{children:[(0,hn.jsxs)(I1,{ref:g,...m,disabled:r&&!i,render:(0,hn.jsx)(go,{...h,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,hn.jsx)(Ke,{icon:s,size:24,className:B1.icon}),d&&w&&(0,hn.jsx)(vO,{descriptionId:w,shortcut:d})]}),(0,hn.jsxs)(P1,{positioner:p,children:[t,d&&(0,hn.jsxs)(hn.Fragment,{children:[" ",(0,hn.jsx)(_O,{shortcut:d})]})]})]})})});var j1=a(()=>{"use strict";y8()});function U1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&RK(document)),e.__wpStyleRuntime}function SK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${z1}]`))if(o.getAttribute(z1)===t)return!0;return!1}function w8(e,t,o){if(!e.head)return;let n=U1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(SK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(z1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function RK(e){let t=U1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)w8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function CK(e,t){let o=U1();o.styles.set(e,t);for(let n of o.documents.keys())w8(n,e,t)}var z1,v8,_8=a(()=>{"use strict";z1="data-wp-hash";typeof process>"u",CK("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");v8={"button-link":"_536f317cc24e88ad__button-link"}});var S8,R8,C8,k8=a(()=>{"use strict";ye();S8=c(xe(),1);D1();Wm();_8();R8=c(S(),1),C8=(0,S8.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,R8.jsx)(lp,{ref:l,variant:"unstyled",className:q(v8["button-link"],o!=="unstyled"&&No.button,No[`is-${t}`],No[`is-${o}`],No[`is-${n}`],r),...s,children:i})})});var E8,T8,W1,P8=a(()=>{"use strict";E8=c(xe(),1);Mv();T8=c(S(),1),W1=(0,E8.forwardRef)(function(t,o){return(0,T8.jsx)(vd,{ref:o,...t})})});var cIe,I8=a(()=>{"use strict";k8();P8();W1.displayName="ButtonLink.Icon";cIe=Object.assign(C8,{Icon:W1})});function $1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&EK(document)),e.__wpStyleRuntime}function kK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${G1}]`))if(o.getAttribute(G1)===t)return!0;return!1}function A8(e,t,o){if(!e.head)return;let n=$1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(kK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function EK(e){let t=$1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)A8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function TK(e,t){let o=$1();o.styles.set(e,t);for(let n of o.documents.keys())A8(n,e,t)}var G1,Nc,M8=a(()=>{"use strict";G1="data-wp-hash";typeof process>"u",TK("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Nc={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var N8,Ys,q1,O8=a(()=>{"use strict";ye();N8=c(xe(),1);et();M8();Ic();Vi();Jn();Ys=c(S(),1),q1=(0,N8.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,Ys.jsxs)(Xr,{ref:l,className:q(Nc.badge,Nc[`is-${t}-intent`],o),...s,render:r?(0,Ys.jsx)(r.popover.Trigger,{className:q(Nc["infotip-trigger"],Ft.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,Ys.jsx)("span",{className:Nc.label,children:n}),r&&(0,Ys.jsx)(Ke,{icon:Bd,size:16,"aria-hidden":"true",className:Nc["infotip-icon"]})]});return r?(0,Ys.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var D8=a(()=>{"use strict";O8()});var L8=a(()=>{"use strict"});function K1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&IK(document)),e.__wpStyleRuntime}function PK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Y1}]`))if(o.getAttribute(Y1)===t)return!0;return!1}function V8(e,t,o){if(!e.head)return;let n=K1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(PK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Y1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function IK(e){let t=K1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)V8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function AK(e,t){let o=K1();o.styles.set(e,t);for(let n of o.documents.keys())V8(n,e,t)}var Y1,X1,F8=a(()=>{"use strict";Y1="data-wp-hash";typeof process>"u",AK("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");X1={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function J1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&NK(document)),e.__wpStyleRuntime}function MK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Z1}]`))if(o.getAttribute(Z1)===t)return!0;return!1}function H8(e,t,o){if(!e.head)return;let n=J1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(MK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Z1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function NK(e){let t=J1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)H8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function OK(e,t){let o=J1();o.styles.set(e,t);for(let n of o.documents.keys())H8(n,e,t)}var Z1,gr,Q1=a(()=>{"use strict";Z1="data-wp-hash";typeof process>"u",OK("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');gr={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var dp,pp,B8,j8=a(()=>{"use strict";ye();dp=c(xe(),1);Jn();Or();Q1();pp=c(S(),1),B8=(0,dp.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,pp.jsxs)("div",{ref:p,className:q(Ft.div,ao["box-sizing"],gr["input-layout"],gr[`is-size-${r}`],n&&gr["is-disabled"],i&&gr["is-borderless"],t),...d,children:[dp.Children.count(s)>0&&(0,pp.jsx)("div",{className:gr["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,dp.Children.count(l)>0&&(0,pp.jsx)("div",{className:gr["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var z8,U8,e_,W8=a(()=>{"use strict";ye();z8=c(xe(),1);Q1();U8=c(S(),1),e_=(0,z8.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,U8.jsx)("div",{ref:r,className:q(gr["input-layout-slot"],gr[`is-padding-${t}`],o),...n})});e_.displayName="InputLayout.Slot"});var Fn,Oc=a(()=>{"use strict";j8();W8();Fn=Object.assign(B8,{Slot:e_})});function G8(e){return e==null?"":String(e)}function $8(e){let{type:t,value:o,defaultValue:n,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,l=s&&o===void 0,d=(0,Dc.useRef)(null),[p,f]=(0,Dc.useState)(()=>G8(n));(0,Dc.useEffect)(()=>{let g=d.current;if(!l||!g)return;f(g.value);let b=m=>{m.target===g.form&&setTimeout(()=>f(g.value))},{ownerDocument:w}=g;return w.addEventListener("reset",b),()=>w.removeEventListener("reset",b)},[l]);let u=(g,b)=>{l&&f(g),i?.(g,b)},h=l?p:G8(o);return{ref:d,"aria-valuetext":s?h||void 0:r,onValueChange:u}}var Dc,q8=a(()=>{"use strict";Dc=c(xe(),1)});var Y8,K8,t_,zi,X8=a(()=>{"use strict";ym();ye();Y8=c($r(),1),K8=c(xe(),1);Jn();wd();F8();Oc();q8();t_=c(S(),1),zi=(0,K8.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,"aria-valuetext":s,onValueChange:l,...d},p){let{ref:f,...u}=$8({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:l}),h=(0,Y8.useMergeRefs)([p,f]);return(0,t_.jsx)(Fn,{className:q(X1.layout,Li["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:d.disabled,prefix:n,suffix:r,children:(0,t_.jsx)(pd,{ref:h,className:q(Ft.input,X1.input),...u,...d})})})});var gh=a(()=>{"use strict";X8()});function n_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&LK(document)),e.__wpStyleRuntime}function DK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${o_}]`))if(o.getAttribute(o_)===t)return!0;return!1}function Z8(e,t,o){if(!e.head)return;let n=n_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(DK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(o_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function LK(e){let t=n_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)Z8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function VK(e,t){let o=n_();o.styles.set(e,t);for(let n of o.documents.keys())Z8(n,e,t)}var o_,J8,Q8=a(()=>{"use strict";o_="data-wp-hash";typeof process>"u",VK("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");J8={"search-icon":"c77daded24059704__search-icon"}});function i_(){return(0,r_.jsx)(Fn.Slot,{padding:"minimal",children:(0,r_.jsx)(Ke,{icon:Us,className:J8["search-icon"]})})}var r_,e7=a(()=>{"use strict";et();Vi();Oc();Q8();r_=c(S(),1)});var t7=a(()=>{"use strict";e7()});function a_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&HK(document)),e.__wpStyleRuntime}function FK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${s_}]`))if(o.getAttribute(s_)===t)return!0;return!1}function o7(e,t,o){if(!e.head)return;let n=a_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(FK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(s_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function HK(e){let t=a_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)o7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function BK(e,t){let o=a_();o.styles.set(e,t);for(let n of o.documents.keys())o7(n,e,t)}var s_,Ks,n7=a(()=>{"use strict";s_="data-wp-hash";typeof process>"u",BK("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");Ks={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var r7,c_,jK,i7,s7=a(()=>{"use strict";ye();pn();r7=c(xe(),1);Or();mh();c_=c(S(),1),jK=e=>(0,c_.jsx)(gn,{...e,direction:"column",gap:"sm"}),i7=(0,r7.forwardRef)(function({className:t,render:o=jK,...n},r){return(0,c_.jsx)(St.Root,{ref:r,className:q(ao["box-sizing"],t),render:o,...n})})});var a7,c7,l7,d7=a(()=>{"use strict";pn();a7=c(xe(),1),c7=c(S(),1),l7=(0,a7.forwardRef)(function(t,o){return(0,c7.jsx)(St.Item,{ref:o,...t})})});function d_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&UK(document)),e.__wpStyleRuntime}function zK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${l_}]`))if(o.getAttribute(l_)===t)return!0;return!1}function p7(e,t,o){if(!e.head)return;let n=d_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(zK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(l_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function UK(e){let t=d_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)p7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function WK(e,t){let o=d_();o.styles.set(e,t);for(let n of o.documents.keys())p7(n,e,t)}var l_,hr,up=a(()=>{"use strict";l_="data-wp-hash";typeof process>"u",WK("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');hr={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var u7,p_,f7,m7=a(()=>{"use strict";ye();pn();u7=c(xe(),1);up();ap();p_=c(S(),1),f7=(0,u7.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,p_.jsx)(St.Label,{ref:i,className:q(hr.label,n&&hr[`is-${n}`],t),...r});return o?(0,p_.jsx)(Gs,{render:s}):s})});var g7,h7,b7,x7=a(()=>{"use strict";ye();pn();g7=c(xe(),1);Jn();up();h7=c(S(),1),b7=(0,g7.forwardRef)(function({className:t,...o},n){return(0,h7.jsx)(St.Description,{ref:n,className:q(Ft.p,hr.description,t),...o})})});var y7,w7,Ui,v7,_7=a(()=>{"use strict";ye();pn();y7=c(xe(),1),w7=c(Ge(),1);up();ap();Ui=c(S(),1),v7=(0,y7.forwardRef)(function({className:t,...o},n){return(0,Ui.jsxs)(Ui.Fragment,{children:[(0,Ui.jsx)(Gs,{render:(0,Ui.jsx)(St.Description,{}),children:(0,w7.__)("More details follow the field.")}),(0,Ui.jsx)("div",{ref:n,className:q(hr.description,t),...o})]})})});var S7,R7,C7,k7=a(()=>{"use strict";pn();S7=c(xe(),1),R7=c(S(),1),C7=(0,S7.forwardRef)(function(t,o){return(0,R7.jsx)(St.Control,{ref:o,...t})})});var E7,u_,T7=a(()=>{"use strict";ur();ye();E7=c(xe(),1);up();u_=(0,E7.forwardRef)(function({className:t,render:o,variant:n,...r},i){return mo({defaultTagName:"span",render:o,ref:i,props:ot(r,{className:q(hr.label,n&&hr[`is-${n}`],t)})})});u_.displayName="Field.VisualLabel"});var Ct={};yt(Ct,{Control:()=>C7,Description:()=>b7,Details:()=>v7,Item:()=>l7,Label:()=>f7,Root:()=>i7,VisualLabel:()=>u_});var P7=a(()=>{"use strict";s7();d7();m7();x7();_7();k7();T7()});var I7,A7,fp,f_=a(()=>{"use strict";fo();ye();I7=c(xe(),1);fr();A7=c(S(),1),fp=(0,I7.forwardRef)(function({className:t,children:o,...n},r){return(0,A7.jsx)(je.Group,{className:q(rt.group,t),ref:r,...n,children:o})})});var M7,m_,mp,g_=a(()=>{"use strict";fo();ye();M7=c(xe(),1);Ic();fr();m_=c(S(),1),mp=(0,M7.forwardRef)(function({className:t,children:o,...n},r){return(0,m_.jsx)(Xr,{variant:"heading-sm",className:q(rt["group-label"],t),render:(0,m_.jsx)(je.GroupLabel,{ref:r,...n}),children:o})})});var N7,O7,D7,Xs,hh=a(()=>{"use strict";ye();N7=c(xe(),1);Ic();fr();O7=c(S(),1),D7=Symbol(),Xs=(0,N7.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,O7.jsx)(Xr,{ref:o,variant:"body-sm",className:q(rt["item-description"],n),...i})})});var L7,h_,Zs,bh=a(()=>{"use strict";fo();ye();L7=c(xe(),1);Ic();fr();h_=c(S(),1),Zs=(0,L7.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,h_.jsx)(Xr,{ref:i,variant:"body-md",render:(0,h_.jsx)(je.ItemText,{render:n}),className:q(rt["item-label"],o),...r,children:t})})});var V7,Lc,GK,F7,H7=a(()=>{"use strict";fo();ye();V7=c(xe(),1);et();kO();Jn();fr();Or();Vi();hh();bh();Lc=c(S(),1),GK={Label:Zs,Description:Xs,descriptionValidationToken:D7,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},F7=(0,V7.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:f,itemAriaProps:u}=f1(r,GK,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,Lc.jsxs)(je.Item,{className:q(Ft.div,ao["box-sizing"],rt.item,n==="small"&&rt["is-size-small"],t),value:o,ref:p,...u,...d,children:[(0,Lc.jsx)("span",{className:rt["item-icon"],children:(0,Lc.jsx)(Ke,{icon:Pd,className:rt["item-indicator-icon"],size:20})}),(0,Lc.jsx)("div",{className:rt["item-text"],children:f})]})})});var B7,j7,xh,b_=a(()=>{"use strict";fo();B7=c(xe(),1);R1();j7=c(S(),1),xh=(0,B7.forwardRef)(function({container:t,...o},n){return(0,j7.jsx)(je.Portal,{container:t===void 0?dh():t,...o,ref:n})})});function y_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&qK(document)),e.__wpStyleRuntime}function $K(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${x_}]`))if(o.getAttribute(x_)===t)return!0;return!1}function z7(e,t,o){if(!e.head)return;let n=y_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if($K(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(x_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function qK(e){let t=y_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)z7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function YK(e,t){let o=y_();o.styles.set(e,t);for(let n of o.documents.keys())z7(n,e,t)}var x_,yh,w_=a(()=>{"use strict";x_="data-wp-hash";typeof process>"u",YK("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");yh={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var U7,W7,wh,v_=a(()=>{"use strict";ye();fo();U7=c(xe(),1);Or();fr();w_();HO();W7=c(S(),1),wh=(0,U7.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,W7.jsx)(je.Positioner,{...FO,...n,alignItemWithTrigger:o,ref:r,className:q(ao["box-sizing"],yh.positioner,o&&rt["is-align-item-with-trigger"],t)})})});var G7,gp,$7,q7=a(()=>{"use strict";fo();ye();G7=c(xe(),1);b_();v_();b1();fr();OO();w_();gp=c(S(),1),$7=(0,G7.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,gp.jsx)(je.Popup,{ref:l,className:q(rt.popup,NO(r),t),...s,children:(0,gp.jsx)(je.List,{className:q(rt["list-chrome"],rt["list-scroller"],yh.list),children:i})}),p=Ac(n,(0,gp.jsx)(wh,{}),d);return Ac(o,(0,gp.jsx)(xh,{}),p)})});function Y7(e){let t=zO(e);return(0,__.jsx)(ph,{children:(0,__.jsx)(je.Root,{...e,...t})})}var __,K7=a(()=>{"use strict";fo();C1();UO();__=c(S(),1)});var X7,Z7,vh,S_=a(()=>{"use strict";fo();ye();X7=c(xe(),1);fr();Z7=c(S(),1),vh=(0,X7.forwardRef)(function({className:t,orientation:o,...n},r){return(0,Z7.jsx)(je.Separator,{ref:r,className:q(rt.separator,t),...n})})});var J7,Q7,Vc,eD,tD=a(()=>{"use strict";fo();ye();J7=c(xe(),1);et();Q7=c(Ge(),1);wd();n7();Oc();Vi();Vc=c(S(),1),eD=(0,J7.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,Q7.__)("Select"),...s},l){return(0,Vc.jsx)(Fn,{className:q(Li["outset-ring--focus-within-except-active"],Ks["trigger-wrapper"],n==="minimal"&&Ks["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Vc.jsxs)(je.Trigger,{...s,className:q(Ks.trigger,n==="minimal"&&Ks["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,Vc.jsx)(je.Value,{placeholder:i,className:Ks["trigger-value"],children:r}),(0,Vc.jsx)(Ke,{className:Ks["trigger-caret"],icon:Bs,size:18})]})})})});var Hn={};yt(Hn,{Group:()=>fp,GroupLabel:()=>mp,Item:()=>F7,ItemDescription:()=>Xs,ItemLabel:()=>Zs,Popup:()=>$7,Portal:()=>xh,Positioner:()=>wh,Root:()=>Y7,Separator:()=>vh,Trigger:()=>eD});var oD=a(()=>{"use strict";f_();g_();H7();hh();bh();q7();b_();v_();K7();S_();tD()});function C_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&XK(document)),e.__wpStyleRuntime}function KK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${R_}]`))if(o.getAttribute(R_)===t)return!0;return!1}function nD(e,t,o){if(!e.head)return;let n=C_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(KK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(R_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function XK(e){let t=C_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)nD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function ZK(e,t){let o=C_();o.styles.set(e,t);for(let n of o.documents.keys())nD(n,e,t)}var R_,k_,rD=a(()=>{"use strict";R_="data-wp-hash";typeof process>"u",ZK("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");k_={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function JK(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Sh,Fc,_h,hp,Rh,iD=a(()=>{"use strict";ye();Sh=c($r(),1),Fc=c(xe(),1),_h=c(Ge(),1);et();j1();gh();Oc();t7();rD();hp=c(S(),1);Rh=(0,Fc.forwardRef)(function({className:t,"aria-label":o,placeholder:n=(0,_h.__)("Search"),autoComplete:r="off",...i},s){let l=(0,Fc.useRef)(null),d=(0,Sh.useMergeRefs)([l,s]),[p,f]=(0,Fc.useState)(!1);(0,Sh.useIsomorphicLayoutEffect)(()=>{f(!!l.current?.labels?.length)});let u=()=>{let h=l.current;h&&(h.focus(),JK(h))};return(0,hp.jsx)(zi,{ref:d,type:"search",className:q(k_["search-input"],t),"aria-label":o??(p?void 0:(0,_h.__)("Search")),placeholder:n,autoComplete:r,prefix:(0,hp.jsx)(i_,{}),suffix:(0,hp.jsx)(Fn.Slot,{padding:"minimal",className:k_["clear-slot"],children:(0,hp.jsx)(ze,{icon:r0,label:(0,_h.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var sD=a(()=>{"use strict";iD()});function T_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eX(document)),e.__wpStyleRuntime}function QK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${E_}]`))if(o.getAttribute(E_)===t)return!0;return!1}function aD(e,t,o){if(!e.head)return;let n=T_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(QK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(E_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function eX(e){let t=T_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)aD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function tX(e,t){let o=T_();o.styles.set(e,t);for(let n of o.documents.keys())aD(n,e,t)}var E_,Wi,cD=a(()=>{"use strict";E_="data-wp-hash";typeof process>"u",tX("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');Wi={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var lD,Js,Zr,oX,nX,Ch,dD=a(()=>{"use strict";uv();ye();lD=c(xe(),1),Js=c(se(),1);Or();cD();Zr=c(S(),1),oX=(0,Zr.jsx)(Js.SVG,{className:q(Wi.label,Wi["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Zr.jsx)(Js.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),nX=(0,Zr.jsx)(Js.SVG,{className:q(Wi.label,Wi["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Zr.jsx)(Js.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Ch=(0,lD.forwardRef)(function({className:t,...o},n){return(0,Zr.jsxs)(hd.Root,{ref:n,className:q(ao["box-sizing"],Wi.root,t),...o,children:[(0,Zr.jsxs)("span",{className:Wi.labels,children:[oX,nX]}),(0,Zr.jsx)(hd.Thumb,{className:Wi.thumb})]})})});var pD=a(()=>{"use strict";dD()});function I_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&iX(document)),e.__wpStyleRuntime}function rX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${P_}]`))if(o.getAttribute(P_)===t)return!0;return!1}function uD(e,t,o){if(!e.head)return;let n=I_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(rX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(P_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function iX(e){let t=I_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)uD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function sX(e,t){let o=I_();o.styles.set(e,t);for(let n of o.documents.keys())uD(n,e,t)}var P_,A_,fD=a(()=>{"use strict";P_="data-wp-hash";typeof process>"u",sX("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");A_={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var N_,M_,aX,kh,mD=a(()=>{"use strict";ur();ye();N_=c(xe(),1);fD();gh();Jn();M_=c(S(),1),aX=(0,N_.forwardRef)(function({render:t,...o},n){return mo({render:t,defaultTagName:"textarea",ref:n,props:o})}),kh=(0,N_.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,M_.jsx)(zi,{ref:f,className:q(A_.wrapper,t),style:l,render:(0,M_.jsx)(aX,{className:q(Ft.textarea,A_.textarea),rows:s,...p,render:i}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var gD=a(()=>{"use strict";mD()});var Gi=a(()=>{"use strict";P7();gh();Oc();oD();sD();pD();gD()});var hD=a(()=>{"use strict"});function D_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&lX(document)),e.__wpStyleRuntime}function cX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${O_}]`))if(o.getAttribute(O_)===t)return!0;return!1}function bD(e,t,o){if(!e.head)return;let n=D_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(cX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(O_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function lX(e){let t=D_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)bD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function dX(e,t){let o=D_();o.styles.set(e,t);for(let n of o.documents.keys())bD(n,e,t)}var O_,xD,yD=a(()=>{"use strict";O_="data-wp-hash";typeof process>"u",dX("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");xD={root:"df5861c8fb684609__root"}});var wD,Qs,bp,vD=a(()=>{"use strict";ye();wD=c(xe(),1);Gi();yD();Qs=c(S(),1),bp=(0,wD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,Qs.jsxs)(Ct.Root,{className:q(xD.root,t),children:[(0,Qs.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,Qs.jsx)(zi,{ref:l,...s}),n&&(0,Qs.jsx)(Ct.Description,{children:n}),r&&(0,Qs.jsx)(Ct.Details,{children:r})]})})});var _D=a(()=>{"use strict";vD()});var SD=a(()=>{"use strict"});var RD,CD,xp,L_=a(()=>{"use strict";RD=c(xe(),1);Gi();CD=c(S(),1),xp=(0,RD.forwardRef)(function(t,o){return(0,CD.jsx)(Hn.Item,{ref:o,...t})})});var kD,ED,yp,V_=a(()=>{"use strict";kD=c(xe(),1);Gi();ED=c(S(),1),yp=(0,kD.forwardRef)(function(t,o){return(0,ED.jsx)(Hn.Trigger,{ref:o,...t})})});var TD,bn,pX,PD,ID=a(()=>{"use strict";ur();TD=c(xe(),1);Gi();L_();V_();bn=c(S(),1),pX=(0,bn.jsx)(yp,{}),PD=(0,TD.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:f="default",trigger:u,...h},g){let b=mo({render:u??pX,ref:g,props:{placeholder:d,size:f}});return(0,bn.jsxs)(Ct.Root,{className:t,children:[(0,bn.jsx)(Ct.Label,{hideFromVision:l,children:r}),(0,bn.jsxs)(Hn.Root,{items:n,...h,children:[b,(0,bn.jsx)(Hn.Popup,{width:p,children:o!==void 0?o:n?.map(w=>(0,bn.jsxs)(xp,{value:w,label:w.label,disabled:w.disabled,children:[(0,bn.jsx)(Hn.ItemLabel,{children:w.label}),w.description?(0,bn.jsx)(Hn.ItemDescription,{children:w.description}):null]},w.value??"null"))})]}),i&&(0,bn.jsx)(Ct.Description,{children:i}),s&&(0,bn.jsx)(Ct.Details,{children:s})]})})});var AD,MD=a(()=>{"use strict";ID();f_();g_();hh();bh();S_();L_();V_();yp.displayName="SelectControl.Trigger";fp.displayName="SelectControl.Group";mp.displayName="SelectControl.GroupLabel";xp.displayName="SelectControl.Item";Zs.displayName="SelectControl.ItemLabel";Xs.displayName="SelectControl.ItemDescription";AD=Object.assign(PD,{Trigger:yp,Group:fp,GroupLabel:mp,Item:xp,ItemLabel:Zs,ItemDescription:Xs,Separator:vh})});function H_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fX(document)),e.__wpStyleRuntime}function uX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${F_}]`))if(o.getAttribute(F_)===t)return!0;return!1}function ND(e,t,o){if(!e.head)return;let n=H_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(uX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function fX(e){let t=H_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)ND(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function mX(e,t){let o=H_();o.styles.set(e,t);for(let n of o.documents.keys())ND(n,e,t)}var F_,wp,OD=a(()=>{"use strict";F_="data-wp-hash";typeof process>"u",mX("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");wp={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Eh,xn,gX,hX,B_,DD=a(()=>{"use strict";ye();Eh=c(xe(),1);Gi();mh();OD();xn=c(S(),1),gX=(0,xn.jsx)(gn,{gap:"sm",align:"start"}),hX=({isStack:e,...t})=>e?(0,xn.jsx)(gn,{direction:"column",gap:"xs",...t}):(0,xn.jsx)(Eh.Fragment,{...t}),B_=(0,Eh.forwardRef)(function({label:t,description:o,details:n,hideLabelFromVision:r,className:i,name:s,...l},d){let p=!!o||!!n;return(0,xn.jsxs)(Ct.Root,{name:s,className:q(wp.root,i),render:gX,children:[(0,xn.jsx)("div",{className:wp["switch-wrapper"],children:(0,xn.jsx)(Ch,{ref:d,className:wp.switch,...l})}),(0,xn.jsxs)(hX,{isStack:p,children:[(0,xn.jsx)(Ct.Label,{variant:"plain",hideFromVision:r,className:wp.label,children:t}),o&&(0,xn.jsx)(Ct.Description,{children:o}),n&&(0,xn.jsx)(Ct.Details,{children:n})]})]})})});var LD=a(()=>{"use strict";DD()});var VD,ea,j_,FD=a(()=>{"use strict";VD=c(xe(),1);Gi();ea=c(S(),1),j_=(0,VD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ea.jsxs)(Ct.Root,{className:t,children:[(0,ea.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,ea.jsx)(kh,{ref:l,...s}),n&&(0,ea.jsx)(Ct.Description,{children:n}),r&&(0,ea.jsx)(Ct.Details,{children:r})]})})});var HD=a(()=>{"use strict";FD()});var BD=a(()=>{"use strict"});var jD=a(()=>{"use strict"});var zD=a(()=>{"use strict";BD();jD()});var UD=a(()=>{"use strict";Gi();hD();_D();SD();MD();LD();HD();zD()});var WD=a(()=>{"use strict"});var wt=a(()=>{"use strict";D8();Nv();I8();L8();UD();Vi();j1();D1();WD();Ev();mh();Ic();ap()});var At=Ze((JNe,GD)=>{"use strict";GD.exports=window.wp.components});var Th=Ze((QNe,$D)=>{"use strict";$D.exports=window.wp.commands});var Ph=Ze((e6e,qD)=>{"use strict";qD.exports=window.wp.notices});var z_=Ze((t6e,YD)=>{"use strict";YD.exports=window.wp.plugins});var KD,Hc,Ih=a(()=>{"use strict";KD=c(P(),1),Hc=(0,KD.createContext)({})});function ZD({title:e,...t}){let o=(0,XD.useMemo)(()=>({title:e}),[e]);return(0,U_.jsx)(uo.Root,{...t,children:(0,U_.jsx)(Hc.Provider,{value:o,children:t.children})})}var XD,U_,JD=a(()=>{"use strict";Mi();XD=c(P(),1);Ih();U_=c(S(),1)});var QD,tL,eL,oL=a(()=>{"use strict";QD=c(P(),1);Mi();tL=c(S(),1),eL=(0,QD.forwardRef)(function(t,o){return(0,tL.jsx)(uo.Trigger,{ref:o,...t})})});var br,vp=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}br={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Ah,_p,nL,rL=a(()=>{"use strict";Ah=c(P(),1);ye();Mi();vp();Ih();_p=c(S(),1),nL=(0,Ah.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,Ah.useContext)(Hc);return(0,_p.jsxs)(uo.Portal,{children:[(0,_p.jsx)(uo.Backdrop,{className:br.backdrop}),(0,_p.jsx)(uo.Popup,{ref:i,className:q(br.popup,t,o&&br[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var iL,aL,sL,cL=a(()=>{"use strict";iL=c(P(),1);ye();vp();aL=c(S(),1),sL=(0,iL.forwardRef)(function({className:t,...o},n){return(0,aL.jsx)("div",{ref:n,className:q(br.header,t),...o})})});var Mh,dL,lL,pL=a(()=>{"use strict";Mh=c(P(),1);Mi();vp();Ih();dL=c(S(),1),lL=(0,Mh.forwardRef)(function(t,o){let{title:n}=(0,Mh.useContext)(Hc);return(0,dL.jsx)(uo.Title,{ref:o,className:br.heading,...t,children:n})})});var uL,fL,W_,mL,gL=a(()=>{"use strict";uL=c(P(),1);Mi();et();fL=c(Ge(),1);wt();W_=c(S(),1),mL=(0,uL.forwardRef)(function(t,o){return(0,W_.jsx)(uo.Close,{ref:o,render:(0,W_.jsx)(ze,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:s0,label:(0,fL.__)("Close","wpds")})})})});var hL,G_,bL,xL=a(()=>{"use strict";hL=c(P(),1);Mi();wt();G_=c(S(),1),bL=(0,hL.forwardRef)(function({render:t,...o},n){return(0,G_.jsx)(uo.Close,{ref:n,render:(0,G_.jsx)(go,{render:t}),...o})})});var yL,vL,wL,_L=a(()=>{"use strict";yL=c(P(),1);ye();vp();vL=c(S(),1),wL=(0,yL.forwardRef)(function({className:t,children:o,...n},r){return(0,vL.jsx)("div",{ref:r,className:q(br.footer,t),...n,children:o})})});var Jr={};yt(Jr,{Action:()=>bL,CloseIcon:()=>mL,Footer:()=>wL,Header:()=>sL,Heading:()=>lL,Popup:()=>nL,Root:()=>ZD,Trigger:()=>eL});var SL=a(()=>{"use strict";JD();oL();rL();cL();pL();gL();xL();_L()});var RL=a(()=>{"use strict"});var xr,Bc=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}xr={"box-sizing":"kgxacW-box-sizing"}});var Nh,$_=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Nh={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var CL=a(()=>{"use strict"});var Qr,q_=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Qr={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var kL,EL=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}kL={input:"d-Zr1W-input"}});var ei,Y_=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ei={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function PL(){return(0,Oh.useContext)(TL)}function K_({type:e,children:t}){return t==null?null:(0,IL.jsx)(TL.Provider,{value:e,children:t})}var Oh,IL,TL,X_=a(()=>{"use strict";Oh=c(P(),1),IL=c(S(),1),TL=(0,Oh.createContext)(null)});var AL,Sp,ML,NL=a(()=>{"use strict";ye();AL=c(P(),1);Bc();Y_();X_();Sp=c(S(),1),ML=(0,AL.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Sp.jsxs)("div",{ref:p,className:q(xr["box-sizing"],ei["input-layout"],ei[`is-size-${r}`],n&&ei["is-disabled"],i&&ei["is-borderless"],t),...d,children:[(0,Sp.jsx)(K_,{type:"prefix",children:s}),o,(0,Sp.jsx)(K_,{type:"suffix",children:l})]})})});var OL,DL,Z_,LL=a(()=>{"use strict";ye();OL=c(P(),1);Y_();X_();DL=c(S(),1),Z_=(0,OL.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=PL(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,DL.jsx)("div",{ref:i,className:q(ei["input-layout-slot"],ei[`is-${l}`],o!=="default"&&ei[`is-padding-${o}`],n),...r})});Z_.displayName="InputLayout.Slot"});var Dh,Lh=a(()=>{"use strict";NL();LL();Dh=Object.assign(ML,{Slot:Z_})});var VL,J_,Q_,FL=a(()=>{"use strict";ym();ye();VL=c(P(),1);$_();EL();Lh();J_=c(S(),1),Q_=(0,VL.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,J_.jsx)(Dh,{className:q(Nh["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,J_.jsx)(pd,{ref:l,className:kL.input,...s})})})});var eS=a(()=>{"use strict";FL()});var HL,BL=a(()=>{"use strict";HL=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var $i,jL=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}$i={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var zL=a(()=>{"use strict"});var Vh,UL=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Vh={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var WL,yX,So,GL=a(()=>{"use strict";WL=c(P(),1);ur();ye();UL();yX=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,So=(0,WL.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=q(Vh.stack,Vh[`is-direction-${t}`],Vh[`is-${i}`]),f={"--wp-ui-stack-gap":yX(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return mo({render:s,ref:d,props:ot({style:f,className:p},l)})})});var tS=a(()=>{"use strict";GL()});var $L,oS,wX,qL,YL=a(()=>{"use strict";ye();pn();$L=c(P(),1);Bc();tS();oS=c(S(),1),wX=e=>(0,oS.jsx)(So,{...e,direction:"column",gap:2}),qL=(0,$L.forwardRef)(function({className:t,render:o=wX,...n},r){return(0,oS.jsx)(St.Root,{ref:r,className:q(xr["box-sizing"],t),render:o,...n})})});var Rp,nS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Rp={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var KL,ZL,XL,JL=a(()=>{"use strict";ye();pn();KL=c(P(),1);nS();ZL=c(S(),1),XL=(0,KL.forwardRef)(function({className:t,variant:o,...n},r){return(0,ZL.jsx)(St.Label,{ref:r,className:q(Rp.label,o&&Rp[`is-${o}`],t),...n})})});var QL,t3,e3,o3=a(()=>{"use strict";ye();pn();QL=c(P(),1);nS();t3=c(S(),1),e3=(0,QL.forwardRef)(function({className:t,...o},n){return(0,t3.jsx)(St.Description,{ref:n,className:q(Rp.description,t),...o})})});var n3=a(()=>{"use strict"});var r3=a(()=>{"use strict"});var i3=a(()=>{"use strict"});var s3,a3,V9e,c3=a(()=>{"use strict";Xw();s3=c(P(),1),a3=c(S(),1),V9e=(0,s3.forwardRef)(function(t,o){return(0,a3.jsx)(Kw,{ref:o,...t})})});var l3,Cp,d3,p3=a(()=>{"use strict";fo();ye();l3=c(P(),1);et();wt();q_();Bc();Cp=c(S(),1),d3=(0,l3.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,Cp.jsxs)(je.Item,{className:q(xr["box-sizing"],Qr.item,Qr["is-default"],Qr[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,Cp.jsx)(Ke,{icon:Pd,className:q(Qr["item-indicator-icon"]),size:n==="small"?20:24}),(0,Cp.jsx)(je.ItemText,{children:r})]})})});var u3,f3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}u3={positioner:"wLaC4W-positioner"}});var m3,g3,ta,h3,b3=a(()=>{"use strict";fo();ye();m3=c(P(),1),g3=c(_a(),1);q_();Bc();f3();BL();ta=c(S(),1),h3=(0,m3.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,ta.jsx)(je.Portal,{children:(0,ta.jsx)(je.Positioner,{...HL,alignItemWithTrigger:!1,style:n,className:q(xr["box-sizing"],u3.positioner,t),children:(0,ta.jsx)(g3.ThemeProvider,{children:(0,ta.jsx)(je.Popup,{ref:i,className:Qr.popup,...r,children:(0,ta.jsx)(je.List,{className:Qr.list,children:(0,ta.jsx)("div",{className:Qr["list-scrollable-container"],children:o})})})})})})})});function x3(e){return(0,y3.jsx)(je.Root,{...e})}var y3,w3=a(()=>{"use strict";fo();y3=c(S(),1)});var v3,jc,_3,S3=a(()=>{"use strict";fo();ye();v3=c(P(),1);et();wt();$_();jL();Lh();jc=c(S(),1),_3=(0,v3.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,jc.jsx)(Dh,{className:q(Nh["outset-ring--focus-within-except-active"],$i["trigger-wrapper"],n==="minimal"&&$i["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,jc.jsxs)(je.Trigger,{...i,className:q($i.trigger,n==="minimal"&&$i["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,jc.jsx)(je.Value,{className:l=>q($i["trigger-value"],l.value===""&&$i["is-placeholder"]),children:r}),(0,jc.jsx)(Ke,{className:$i["trigger-caret"],icon:Bs,size:18})]})})})});var qi={};yt(qi,{Item:()=>d3,Popup:()=>h3,Root:()=>x3,Trigger:()=>_3});var R3=a(()=>{"use strict";p3();b3();w3();S3()});var rS,C3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}rS={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Fh,iS,SX,yOe,k3=a(()=>{"use strict";ye();Fh=c(P(),1);ur();C3();eS();iS=c(S(),1),SX=(e,t)=>function(n){return typeof e=="function"?e(ot(n,t)):(0,Fh.cloneElement)(e,ot(n,t))},yOe=(0,Fh.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,iS.jsx)(Q_,{className:q(rS.wrapper,t),style:l,render:SX(i||(u=>(0,iS.jsx)("textarea",{...u})),{className:rS.textarea,ref:f,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var Hh=a(()=>{"use strict";CL();zL();n3();r3();eS();Lh();i3();c3();R3();k3()});var E3=a(()=>{"use strict"});function T3({className:e,label:t,description:o,children:n}){return(0,kp.jsxs)(qL,{className:e,children:[(0,kp.jsx)(XL,{children:t}),n,o&&(0,kp.jsx)(e3,{children:o})]})}var kp,P3=a(()=>{"use strict";YL();JL();o3();kp=c(S(),1)});var I3=a(()=>{"use strict"});var A3=a(()=>{"use strict"});var Bh,sS,M3,aS=a(()=>{"use strict";Bh=c(P(),1),sS=(0,Bh.createContext)(void 0),M3=()=>(0,Bh.useContext)(sS)});var N3,O3,Ep,cS=a(()=>{"use strict";N3=c(P(),1);Hh();aS();O3=c(S(),1),Ep=(0,N3.forwardRef)(function({size:t,...o},n){let r=M3(),i=t??r;return(0,O3.jsx)(qi.Item,{size:i,ref:n,...o})})});var D3,Yi,L3,V3=a(()=>{"use strict";D3=c(P(),1);Hh();P3();aS();cS();Yi=c(S(),1),L3=(0,D3.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,Yi.jsx)(T3,{className:t,label:r,description:i,children:(0,Yi.jsxs)(qi.Root,{items:n,inputRef:p,...d,children:[(0,Yi.jsx)(qi.Trigger,{size:s,children:l}),(0,Yi.jsx)(qi.Popup,{children:(0,Yi.jsx)(sS.Provider,{value:s,children:o||n?.map(f=>(0,Yi.jsx)(Ep,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var $Oe,F3=a(()=>{"use strict";V3();cS();Ep.displayName="SelectControl.Item";$Oe=Object.assign(L3,{Item:Ep})});var H3=a(()=>{"use strict"});var B3=a(()=>{"use strict";Hh();E3();I3();A3();F3();H3()});var j3=a(()=>{"use strict"});var lS,z3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}lS={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var U3,W3,Tp,G3,$3=a(()=>{"use strict";U3=c(P(),1);ye();Vn();W3=c(_a(),1);Bc();z3();Tp=c(S(),1),G3=(0,U3.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,Tp.jsx)(Rt.Portal,{children:(0,Tp.jsx)(Rt.Positioner,{align:t,side:o,sideOffset:n,style:s,className:q(xr["box-sizing"],i,lS.positioner),children:(0,Tp.jsx)(W3.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Tp.jsx)(Rt.Popup,{ref:d,className:lS.popup,...l,children:r})})})})})});var q3,K3,Y3,X3=a(()=>{"use strict";q3=c(P(),1);Vn();K3=c(S(),1),Y3=(0,q3.forwardRef)(function({children:t,...o},n){return(0,K3.jsx)(Rt.Trigger,{ref:n,...o,children:t})})});function Z3(e){return(0,J3.jsx)(Rt.Root,{...e})}var J3,Q3=a(()=>{"use strict";Vn();J3=c(S(),1)});function eV({children:e,...t}){return(0,tV.jsx)(Rt.Provider,{...t,children:e})}var tV,oV=a(()=>{"use strict";Vn();tV=c(S(),1)});var oa={};yt(oa,{Popup:()=>G3,Provider:()=>eV,Root:()=>Z3,Trigger:()=>Y3});var nV=a(()=>{"use strict";$3();X3();Q3();oV()});var Ki=a(()=>{"use strict";SL();RL();B3();tS();j3();nV()});function CX(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function kX(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function EX(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function TX(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function PX(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function IX(e=rV,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...rV,...t.context}}return e}function AX(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function MX(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function NX(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var iV,rV,sV,aV=a(()=>{"use strict";iV=c(We(),1);rV={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};sV=(0,iV.combineReducers)({routes:CX,menuItems:kX,metaMenuItems:EX,dashboardWidgetTypes:TX,dashboardDefaultLayout:PX,dashboardContext:IX,nudges:AX,dashboardNotices:MX,modals:NX})});var dS={};yt(dS,{registerDashboardNotice:()=>WX,registerMenuItem:()=>LX,registerModal:()=>YX,registerRoute:()=>OX,registerSiteHubHelpMenuItem:()=>VX,setDashboardContext:()=>zX,setDashboardDefaultLayout:()=>qX,setDashboardWidgetTypes:()=>jX,setNudges:()=>UX,unregisterDashboardNotice:()=>GX,unregisterMenuItem:()=>HX,unregisterModal:()=>KX,unregisterRoute:()=>DX,unregisterSiteHubHelpMenuItem:()=>FX,updateDashboardNotice:()=>$X,updateMenuItem:()=>BX});function OX(e){return{type:"REGISTER_ROUTE",route:e}}function DX(e){return{type:"UNREGISTER_ROUTE",path:e}}function LX(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function VX(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function FX(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function HX(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function BX(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function jX(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function zX(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function UX(e){return{type:"SET_NUDGES",nudges:e}}function WX(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function GX(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function $X(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function qX(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function YX(e){return{type:"REGISTER_MODAL",modal:e}}function KX(e){return{type:"UNREGISTER_MODAL",id:e}}var cV=a(()=>{"use strict"});function lV(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var dV=a(()=>{"use strict"});var pS={};yt(pS,{getCurrentNudge:()=>oZ,getDashboardContext:()=>QX,getDashboardDefaultLayout:()=>eZ,getDashboardNotices:()=>aZ,getDashboardWidgetTypes:()=>JX,getMenuItems:()=>ZX,getMetaMenuItems:()=>iZ,getModals:()=>cZ,getNudgeByType:()=>nZ,getNudges:()=>tZ,getRoutes:()=>XX,getSettingsRoute:()=>sZ});function XX(e){return e.routes}function ZX(e){return e.menuItems}function JX(e){return e.dashboardWidgetTypes}function QX(e){return e.dashboardContext}function eZ(e){return e.dashboardDefaultLayout}function tZ(e){return e.nudges}function oZ(e){return e.nudges[0]??null}function nZ(e,t){return e.nudges?.find(n=>n.type===t)??null}function sZ(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function aZ(e){return e.dashboardNotices}function cZ(e){return e.modals}var pV,rZ,iZ,uV=a(()=>{"use strict";pV=c(We(),1);dV();rZ=[],iZ=(0,pV.createSelector)((e,t)=>lV(e.metaMenuItems).find(({id:r})=>r===t)?.children??rZ,e=>[e.metaMenuItems])});var jh,lZ,dZ,ke,Yo=a(()=>{"use strict";jh=c(We(),1);aV();cV();uV();lZ="spacepress-admin",dZ={reducer:sV,actions:dS,selectors:pS},ke=(0,jh.createReduxStore)(lZ,dZ);(0,jh.register)(ke)});var LV=Ze((w7e,DV)=>{"use strict";DV.exports=window.wp.htmlEntities});var FV=Ze((v7e,VV)=>{"use strict";VV.exports=window.wp.keycodes});function xS(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(HV);for(let n of Object.values(HV)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function yS(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function BV(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function oi(e,t,o=4.5){let n=BV(yS(e,t)),r=BV(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function jV(e){let t=xS();if(!t){e();return}let o=!1;for(let u of["primary","destructive"]){let h=t[u+"-fg"],g=t[u];((g[3]??1)<1||!oi(h,g)||!oi(h,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(o=!0))}let n=o?xS():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=u=>["field","muted","muted-hover"].filter(h=>r.some(g=>{let b=yS(u[h],g);return!oi(u.fg,b)||!oi(u["muted-fg"],b)})),s=i(n),l=u=>r.every(h=>oi(u["muted-fg"],h)),d=r.every(u=>(u[3]??1)===1&&oi(n.fg,u)&&oi(n.ring,u,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let u=xS();d=!!u&&l(u)&&!i(u).length}let p=u=>r.every(h=>{let g=n[u+"-text"];return oi(g,h)&&oi(g,yS(n[u+"-soft"],h))}),f=!p("destructive");f&&e("destructive-text","destructive-soft"),(!d||!p("warning")||f&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var HV,zV=a(()=>{"use strict";HV={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as CZ,setHostThemeColorSettings as kZ}from"@spacepress-admin/admin-toolkit";function Bn(){return Ji}function Gc(e){return`${e.pathname}${e.search}${e.hash}`}function WV(e){return e==="light"||e==="dark"?e:void 0}function TZ(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function GV(e,t){vS=e,kZ(e?CZ[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;wS.delete(i)&&o.style.removeProperty(i)};for(let r of UV){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;TZ(s)?(o.style.setProperty(i,s),wS.add(i)):n(r)}wS.size&&jV((...r)=>{for(let i of r.length?r:UV)n(i)})}function _S(){let e=new URLSearchParams;return Ji&&(e.set("embed","1"),vS&&e.set("theme",vS)),e}function qV(e){if(!Ji)return e;let t=new URL(e,window.location.origin);for(let[o,n]of _S())t.searchParams.set(o,n);return Gc(t)}function SS(e){let t=new URL(e,window.location.origin);for(let o of EZ)t.searchParams.delete(o);return Gc(t)}function RS(e){window.parent!==window&&window.parent.postMessage(e,"*")}function YV(e){Ji&&(RS({type:$V?"spacepress:route":"spacepress:ready",route:e}),$V=!0)}function KV(e){Ji&&RS({type:"spacepress:title",title:e})}function XV(e){Ji&&RS({type:"spacepress:dirty",dirty:e})}function ZV(e){Ji=e.embed===!0,Ji&&(document.documentElement.classList.add("is-embedded"),GV(WV(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=WV(n);i&&GV(i,r)}))}var EZ,UV,Ji,vS,wS,$V,ni=a(()=>{"use strict";zV();EZ=["embed","theme"],UV=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],Ji=!1,wS=new Set;$V=!1});function QV(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function PZ(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function eF(e){let t=QV();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=PZ(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}JV=t}function Ap(){return JV??QV()}var JV,Mp=a(()=>{"use strict"});function kS(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function nF(e){try{return decodeURIComponent(e)}catch{return e}}function MZ(e,t){let o=kS(nF(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function NZ(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=Ap();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function rF(e){return NZ().some(t=>MZ(e,t))}function ES(e){return e&&typeof e=="object"?e:{}}function Np(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>IZ||!t.startsWith("/")||t.startsWith("//")||tF.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(AZ.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return oF.test(o)||oF.test(n)||tF.test(n)||rF(kS(n))?null:t}function OZ(e){let t=new URLSearchParams(e),o=Np(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return Np(r.searchParams.get("return"))}catch{return null}return null}function DZ(){return Np(ES(window.history.state)[CS])}function Kh(e,t=$c){return t?{...ES(e),[CS]:t}:e}function LZ(e=$c){if(e)try{let t=window.history.state;if(ES(t)[CS]===e)return;window.history.replaceState(Kh(t,e),"")}catch{}}function iF(e={}){if(Bn()){$c=null;return}let t=Np(e.return_path)??OZ(window.location.search);if(t){$c=t,LZ(t);return}$c=DZ()}function ra(){return $c}function TS(e,t){let o=e??"/",n=Np(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=kS(nF(i.pathname));return rF(s)?o:i.href}catch{return o}}function PS(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Gc(t)):e}var CS,IZ,tF,AZ,oF,$c,Op=a(()=>{"use strict";ni();Mp();CS="spAdminReturnPath",IZ=1024,tF=/[\\\x00-\x20\x7f]/,AZ=/%(?![0-9a-fA-F]{2})/,oF=/(?:^|\/)\.\.(?:\/|$)/,$c=null});function sJ(e){return VS.add(e),()=>VS.delete(e)}function ob(){return(0,CF.useSyncExternalStore)(sJ,()=>os)}function Lp(e){os&&window.parent.postMessage({type:"spacepress:navigate",action:e},os.origin)}function FS(e){os&&window.parent.postMessage({type:"spacepress:editor",active:e},os.origin)}function kF(e){if(!Bn()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){os={origin:o.origin,compact:n.compact};for(let r of VS)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&os?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),os=void 0}}var CF,os,VS,HS=a(()=>{"use strict";CF=c(P(),1);ni();VS=new Set});var Vp=Ze((ODe,MF)=>{"use strict";MF.exports=window.wp.hooks});var ns=Ze((jDe,DF)=>{"use strict";DF.exports=window.wp.editor});var VF=Ze((zDe,LF)=>{"use strict";LF.exports=window.wp.mediaUtils});var FF=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as CJ,viewToQuery as kJ}from"@spacepress-admin/admin-toolkit";function EJ(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function AJ({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,sb.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,Ko.useState)(e),f=(0,ab.useRegistry)(),{record:u,hasResolved:h}=(0,da.useEntityRecord)("root","postType",t),g=(0,ab.useSelect)(O=>O(da.store).canUser("create",{kind:"postType",name:t}),[t]),[b,w]=(0,Ko.useState)();(0,Ko.useEffect)(()=>{if(h&&!b){let O=u?.default_view??HF;w({...O,type:"pickerGrid",layout:{}})}},[u?.default_view,h,b]);let m=(0,Ko.useMemo)(()=>b?kJ(b,t):{},[t,b]),x=(0,Ko.useMemo)(()=>({...m,...o}),[m,o]),{isLoading:y,fields:k}=s({postType:t}),{records:v,totalItems:_,totalPages:C,hasResolved:R}=PJ("postType",t,x,{enabled:h&&!!b}),E=(0,Ko.useMemo)(()=>[{id:"select",label:(0,sb.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let O={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},U=await f.resolveSelect(da.store).getEntityRecords("postType",t,O),I=r?U:U?.[0];I&&n(I)},supportsBulk:!!r}],[r,n,f,d,t,o]),M=(0,Ko.useCallback)(O=>{h&&w(O)},[w,h]);return(0,rs.jsxs)(rs.Fragment,{children:[g&&u&&"import_handler"in u&&(0,rs.jsx)(BF.DropZone,{onFilesDrop:O=>{let N=O,U=o?.media_type;if(U){let I=Array.isArray(U)?U:U.split(",");N=O.filter(V=>I.some(A=>V.type===A||V.type.startsWith(A.replace("*",""))))}N.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(I=>{EJ(I)&&I.default(f,N)}).catch(I=>{console.error("Error loading import handler:",I)})},label:(0,sb.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,rs.jsx)(l,{data:v??[],fields:k,view:b??HF,actions:E,defaultLayouts:{pickerGrid:{}},onChangeView:M,isLoading:!h||!R||y,paginationInfo:{totalItems:_??0,totalPages:C??0},selection:d,onChangeSelection:p,getItemId:IJ,itemListLabel:i})]})}var Ko,da,sb,BF,ab,rs,TJ,PJ,IJ,HF,MJ,jF,zF=a(()=>{"use strict";Ko=c(P(),1),da=c(ro(),1),sb=c(Ge(),1),BF=c(At(),1),ab=c(We(),1);FF();rs=c(S(),1);TJ=CJ(da.privateApis),PJ=TJ.useEntityRecordsWithPermissions,IJ=e=>e.id.toString(),HF={type:"pickerGrid",page:1,search:""};MJ=(0,Ko.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,rs.jsx)(AJ,{...n,usePostFields:e,DataViewsPicker:t})}}}),jF=MJ});var UF=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function KS({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,cb.useState)(!1),l=(0,YF.useRegistry)(),d=(0,cb.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,vr.jsxs)(vr.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,vr.jsx)(Zc.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Fp.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,vr.jsx)(Zc.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let f=p.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:h})=>h(l,u)).catch(h=>{let g=h instanceof Error&&h.message?h.message:(0,Fp.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(KF.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,vr.jsx)(Zc.Button,{icon:l1,onClick:p,children:(0,Fp.__)("Upload","spacepress-admin")})}),children:(0,vr.jsx)(GF.Suspense,{fallback:null,children:(0,vr.jsx)(jF,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map(WF):WF(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,Fp.__)("Media list","spacepress-admin")})})})]})}var GF,$F,Zc,cb,qF,Fp,YF,KF,vr,NJ,WF,lb=a(()=>{"use strict";GF=c(P(),1),$F=c(Vp(),1),Zc=c(At(),1),cb=c(xe(),1),qF=c(VF(),1),Fp=c(Ge(),1);et();YF=c(We(),1),KF=c(Ph(),1);zF();UF();vr=c(S(),1),NJ=e=>({...(0,qF.transformAttachment)(e),type:e.media_type}),WF=e=>NJ(e);(0,$F.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>KS,10)});import{useEntityValidity as OJ}from"@spacepress-admin/admin-toolkit";import{useParams as XF}from"@wordpress/route";function DJ(){let e=XF({from:"/collections/$collection/$slug",shouldThrow:!1}),t=XF({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,Jc.useSelect)(i=>{let s=i(Hp.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,pa.jsx)(_r.Suspense,{fallback:null,children:(0,pa.jsx)(VJ,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function LJ({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:f,collectionSpec:u,defaults:h,fromNative:g,toNative:b,useLoad:w,object:m,map:x}=r,[y]=(0,_r.useState)(()=>new i),{setIsEntityValid:k}=OJ(),{lockPostSaving:v,unlockPostSaving:_,lockPostAutosaving:C,unlockPostAutosaving:R}=(0,Jc.useDispatch)(Hp.store),E=w(()=>u(e),[e]),{base:M,edited:O,pending:N}=(0,Jc.useSelect)(B=>{let L=B(XS.store);return{base:L.getEntityRecord("postType",t,o),edited:L.getEditedEntityRecord("postType",t,o),pending:L.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:U}=(0,Jc.useDispatch)(XS.store),{record:I,values:V,omit:A}=(0,_r.useMemo)(()=>{let B=M&&O&&{...O,meta:{...x(m(M).meta??{}),...x(m(O).meta??{})}},L=E.kind==="ready"&&B?g(E.value,B):void 0;if(!n&&E.kind==="ready"&&L){let{role:K}=f(),G=h(E.value.columns,H=>p(H.create,K)),Q=g(E.value,N??{});for(let[H,W]of Object.entries(G))L[H]==null&&!(H in Q)&&(L[H]=W)}let F=E.kind==="ready"?[E.value.primaryKey,E.value.title??"",E.value.content??"",E.value.slug??"","status","publishedAt"]:[];return{record:B,values:L,omit:F}},[E,M,O,N,n,p,f,h,g,x,m]),D=l(E.kind==="ready"&&V?{fields:E.value.columns,values:V,objects:y,omit:A,editing:n}:void 0),$=D.valid;return(0,_r.useEffect)(()=>{let B=`spacepress-fields:${e}/${o}`;return k($),$||(v(B),C(B)),()=>{_(B),R(B),k(!0)}},[$,e,o,k,v,_,C,R]),I?(0,pa.jsx)(Hp.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:E.kind!=="ready"?(0,pa.jsx)(d,{state:E}):(0,pa.jsx)(s,{fields:E.value.columns,editing:n,values:V??{},objects:y,jsonDrafts:D,omit:A,onChange:(B,L)=>{let F=b(E.value,{[B]:L});U("postType",t,o,{...F,...F.meta?{meta:{...x(m(N??{}).meta??{}),...m(F.meta??{})}}:{}})}})}):null}var _r,ZF,Hp,Jc,XS,pa,VJ,JF=a(()=>{"use strict";_r=c(P(),1),ZF=c(z_(),1),Hp=c(ns(),1),Jc=c(We(),1),XS=c(ro(),1),pa=c(S(),1);VJ=(0,_r.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,pa.jsx)(LJ,{...o,collection:n,schemaMod:e})}}});(0,ZF.registerPlugin)("spacepress-admin-content-fields",{render:DJ})});import{unlock as FJ}from"@spacepress-admin/admin-toolkit";var QF,eH=a(()=>{"use strict";QF=c(Vp(),1);(0,QF.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=FJ(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});var ua=a(()=>{"use strict"});var jJ,sLe,fa=a(()=>{"use strict";ua();jJ=new Map([["published","publish"],["scheduled","future"]]),sLe=new Map([...jJ].map(([e,t])=>[t,e]))});var nH,zJ,ma=a(()=>{"use strict";nH=c(S(),1),zJ=c(P(),1)});var rH,Qc,pLe,el=a(()=>{"use strict";rH=c(S(),1),Qc=c(P(),1);fa();ma();pLe=(0,Qc.createContext)(null)});function qt(e,t="default",o){return{...UJ[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",o].filter(Boolean).join(" ")}}var UJ,Sr=a(()=>{"use strict";UJ={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var iH,sH,gLe,eR=a(()=>{"use strict";iH=c(S(),1),sH=c(P(),1);Sr();gLe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var oR,si,CLe,nR=a(()=>{"use strict";oR=c(S(),1),si=c(P(),1);Sr();fa();ua();el();eR();ma();CLe=(0,si.createContext)(null)});function rR(e,t){return t?t.kind==="text"?ai(e).trim()?[ai(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(o=>rR(o,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([o,n])=>rR(e[o],n)):[]:[]}function lH(e,t,o,n){let r=e.map(s=>({title:s.some(l=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[l]?.label??"")),text:s.flatMap(l=>rR(o[l],t[l])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r[0];return{title:i?.text??`Section ${n+1}`,summary:r.find(s=>s!==i)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function YJ({path:e,field:t,value:o,...n}){let{onChange:r,createItem:i,activePath:s}=n,l=Array.isArray(o)?o:[],d=t.item??{kind:"text"},p=u=>{let h=l.slice();u(h),r(e,h)},f=(u,h)=>p(g=>g.splice(h,0,...g.splice(u,1)));return(0,Se.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Se.jsx)("legend",{children:t.label}),l.map((u,h)=>{let g=`${e}.${h}`,b=`${t.label??"Item"} ${h+1}`,w=s===g||s?.startsWith(g+".");return(0,Se.jsxs)("div",{className:"sp-ui-content-item","data-active":w||void 0,children:[(0,Se.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Se.jsx)("span",{children:h+1}),(0,Se.jsx)(ze,{...qt("ghost","compact"),icon:hc,label:`Move ${b} up`,disabled:h===0,onClick:()=>f(h,h-1)}),(0,Se.jsx)(ze,{...qt("ghost","compact"),icon:gc,label:`Move ${b} down`,disabled:h===l.length-1,onClick:()=>f(h,h+1)}),(0,Se.jsx)(ze,{...qt("ghost","compact"),icon:Nd,label:`Duplicate ${b}`,onClick:()=>p(m=>m.splice(h+1,0,structuredClone(u)))}),(0,Se.jsx)(ze,{...qt("ghost","compact"),icon:s1,label:`Remove ${b}`,disabled:l.length<=(t.minItems??0),onClick:()=>p(m=>m.splice(h,1))})]}),(0,Se.jsx)(iR,{...n,path:g,field:{...d,label:d.label||b},value:u,hideLabel:d.kind!=="object",required:!0})]},h)}),(0,Se.jsxs)(go,{...qt("secondary","compact"),onClick:()=>p(u=>u.push(i(d))),children:[(0,Se.jsx)(go.Icon,{icon:G0})," Add"]})]})}function iR({path:e,field:t,value:o,required:n,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:l,activePath:d}=i,p=t.label||e,f={label:p,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Se.jsx)(YJ,{...i,path:e,field:t,value:o});case"object":return(0,Se.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":p,children:Object.entries(t.fields??{}).map(([u,h])=>(0,Se.jsx)(iR,{...i,path:`${e}.${u}`,field:{...h,label:h.label||u},value:o?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,Se.jsx)(B_,{label:p,checked:!!o,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(b=>({label:b,value:b})),h=n?u:[{label:"Not set",value:null},...u],g=ai(o)||(n?t.options?.[0]:null)||null;return(0,Se.jsx)(AD,{...f,items:h,value:h.find(b=>b.value===g)??null,onValueChange:b=>s(e,b?.value??void 0)})}case"media":return(0,Se.jsxs)("div",{className:"sp-ui-content-media",children:[l({value:ai(o),label:p,onSelect:u=>s(e,u)}),(0,Se.jsx)(bp,{...f,label:`${p} address`,value:ai(o),onValueChange:u=>s(e,u)})]});case"number":return(0,Se.jsx)(bp,{...f,type:"number",value:ai(o),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,Se.jsx)(bp,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:ai(o),onValueChange:u=>s(e,u)});default:return(0,Se.jsx)(j_,{...f,rows:1,value:ai(o),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function KJ({keys:e,label:t,values:o,onChange:n,activePath:r}){let i=(0,vn.useId)();return(0,Se.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Se.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,Se.jsx)(Fn,{role:"group","aria-labelledby":i,children:(0,Se.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,l)=>(0,Se.jsx)("textarea",{rows:1,value:ai(o[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${l+1} of ${e.length}`,onChange:d=>n(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function XJ({keys:e,fields:t,values:o,required:n,...r}){let i=e.filter(l=>t[l]?.kind==="text"&&!/ alt$/i.test(t[l]?.label??"")),s=i.length>1;return(0,Se.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Se.jsx)(KJ,{...r,keys:i,values:o,label:t[i[0]]?.label??"Text"}),e.filter(l=>t[l]&&!(s&&i.includes(l))).map(l=>(0,Se.jsx)(iR,{...r,path:l,field:t[l],value:o[l],required:n?.includes(l)},l))]})}function dH({fields:e,sections:t,required:o,values:n,active:r,onChange:i,onReveal:s,createItem:l,renderMedia:d}){let p=(0,vn.useMemo)(()=>{let _=(t??[]).map(E=>E.map(M=>M.filter(O=>e[O])).filter(M=>M.length)).filter(E=>E.length),C=new Set(_.flat(2)),R=Object.keys(e).filter(E=>!C.has(E)).map(E=>[E]);return R.length?[..._,R]:_},[e,t]),[f,u]=(0,vn.useState)(null),[h,g]=(0,vn.useState)(""),b=(0,vn.useRef)(null),w=p.length<2,m=w?0:f;if((0,vn.useEffect)(()=>{let _=r?.path;if(!_)return;let C=p.findIndex(R=>R.flat().includes(qJ(_)));C>=0&&u(C)},[r,p]),(0,vn.useEffect)(()=>{r&&b.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[r,m]),!p.length)return null;let x={onChange:i,createItem:l,renderMedia:d,activePath:r?.path??void 0},y=(0,Se.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:r?.path===null&&"The text you selected is set in the page's code."});function k(_){u(_),s?.(p[_].flat())}if(m===null||!p[m]){let _=h.trim().toLowerCase(),C=p.map((R,E)=>({index:E,...lH(R,e,n,E)})).filter(R=>R.search.includes(_));return(0,Se.jsxs)("div",{ref:b,className:"sp-ui-content",children:[y,p.length>8&&(0,Se.jsx)(Rh,{"aria-label":"Search page content",placeholder:"Search",value:h,onValueChange:g}),(0,Se.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:C.map(R=>(0,Se.jsx)("li",{children:(0,Se.jsxs)("button",{type:"button",onClick:()=>k(R.index),children:[(0,Se.jsx)("span",{children:R.title}),R.summary&&(0,Se.jsx)("small",{children:R.summary})]})},R.index))}),!C.length&&(0,Se.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let v=p[m];return(0,Se.jsxs)("div",{ref:b,className:"sp-ui-content",children:[y,!w&&(0,Se.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Se.jsx)(ze,{...qt("ghost","compact"),icon:js,label:"All sections",onClick:()=>u(null)}),(0,Se.jsx)("h2",{children:lH(v,e,n,m).title}),(0,Se.jsx)(ze,{...qt("ghost","compact"),icon:hc,label:"Previous section",disabled:m===0,onClick:()=>k(m-1)}),(0,Se.jsx)(ze,{...qt("ghost","compact"),icon:gc,label:"Next section",disabled:m===p.length-1,onClick:()=>k(m+1)})]}),(0,Se.jsx)("div",{className:"sp-ui-content-fields",children:v.map(_=>(0,Se.jsx)(XJ,{...x,keys:_,fields:e,values:n,required:o},_[0]))},m)]})}var Se,vn,qJ,ai,pH=a(()=>{"use strict";Se=c(S(),1);wt();et();vn=c(P(),1);Sr();qJ=e=>e.split(".")[0],ai=e=>typeof e=="string"||typeof e=="number"?String(e):""});var sR,Bp,aR=a(()=>{"use strict";sR=c(S(),1),Bp=c(P(),1);Sr();fa();ua();eR();nR();el();ma()});var cR,jp,JLe,fH=a(()=>{"use strict";cR=c(S(),1),jp=c(P(),1);Sr();fa();ua();el();ma();JLe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var lR,pb,mH=a(()=>{"use strict";lR=c(S(),1),pb=c(P(),1);Sr();fa();ua();aR();el();ma()});var gH,hH=a(()=>{"use strict";gH=c(S(),1);Sr();ma()});var bH,xH=a(()=>{"use strict";bH=c(S(),1);Sr()});var yH=a(()=>{"use strict";ua();fa();el();Sr();nR();pH();aR();fH();mH();hH();xH()});var ga=Ze((T3e,wH)=>{"use strict";wH.exports=window.wp.blockEditor});var ub,vH,dR,Rr,oQ,_H=a(()=>{"use strict";yH();ub=c(ga(),1),vH=c(Vp(),1),dR=c(Ge(),1);wt();Rr=c(S(),1),oQ=({value:e,onSelect:t})=>(0,Rr.jsxs)(Rr.Fragment,{children:[e&&(0,Rr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,Rr.jsx)(ub.MediaUploadCheck,{children:(0,Rr.jsx)(ub.MediaUpload,{allowedTypes:["image"],onSelect:o=>t(o.url),render:({open:o})=>(0,Rr.jsx)(go,{...qt("secondary","compact"),onClick:o,children:e?(0,dR.__)("Replace image","spacepress-admin"):(0,dR.__)("Choose image","spacepress-admin")})})})]});(0,vH.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,Rr.jsx)(dH,{...t,renderMedia:oQ}))});function nQ(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill",t.getAttribute("fill")==="none"?"none":"currentColor");for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),n.append(i)}return n}function fb(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function CH(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return nQ(e,o);if(!RH.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=fb(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=CH(e,s);l&&r.append(l)}return r}function kH(e){return Array.from(e.attributes).filter(({name:t})=>rQ.test(t))}function iQ(e,t){let o=e.ownerDocument,n=o.createElement("div");n.append(...[1,2,3].map(()=>o.createElement("sp-probe"))),o.body.append(n);let r=()=>Array.from(n.children,l=>{let d=o.defaultView.getComputedStyle(l);return[d.margin,d.padding,d.borderWidth,d.width,d.gridColumn,d.flex].join()}).join(),i=r();n.className=t;let s=r()!==i;return n.remove(),s}function SH(e,t,o=!0){let n=new Set,r=new Map;for(let d of t)for(let{name:p,value:f}of kH(d))p==="class"?d.classList.forEach(u=>{(d===t.at(-1)||!iQ(d,u))&&n.add(u)}):p.startsWith("data-")&&!e.hasAttribute(p)&&r.set(p,f);let i=Array.from(n).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,p)=>e.setAttribute(p,d)),o&&(e.dataset.spPlaced="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((d,p)=>e.removeAttribute(p)),delete e.dataset.spPlaced}}function pR(e,t){let o=[];for(let n=e.parentElement;n&&n!==t;n=n.parentElement)o.unshift(n);return o}function uR(e,t,o){let n=null,r;function i(){if(n?.isConnected)return;let l=e.querySelector(t);l&&(r?.(),n=l,r=o(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function EH(e){let t=e.createElement("div");t.style.minWidth="0";let o=e.createElement("canvas");return o.style.cssText="display:block;max-width:100%;height:0",t.append(o),t}function sQ(e,t,o){let n=e.createElement("template");n.innerHTML=t;let r=n.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=EH(e),l=new Set;for(let p=r[0].parentElement;p;p=p.parentElement)l.add(p);function d(p,f){for(let u of Array.from(p.childNodes))if(u===r[0])f.append(s);else if(l.has(u)){let h=u,g=e.createElement(RH.has(h.localName)?h.localName:"div");for(let{name:b,value:w}of kH(h))g.setAttribute(b,w);f.append(g),d(h,g)}else if(!o){let h=CH(e,u);h&&f.append(h)}}return d(n.content,i),{root:i,page:s}}function aQ(e,t,o,n){let r=e.ownerDocument,i=r.defaultView,s=sQ(r,t,o);if(!i||!s)return;let{root:l,page:d}=s,p=[d],f=l.querySelectorAll("h1[data-sp-title]"),u=f.length===1?f[0]:null,h=EH(r);u?u.replaceWith(h):d.before(h),p.push(h);let g=pR(h,l),b=pR(d,l),w=[];if(n)for(let R of l.querySelectorAll("[data-sp-image-field]")){let E=R.dataset.spImageField;if(!E||!Object.hasOwn(n.fields,E))continue;let M=r.createElement("span");M.style.display="contents",R.replaceWith(M),w.push({target:M,field:E,kind:n.fields[E],original:{src:R.getAttribute("src"),alt:R.getAttribute("alt")??"",className:R.className}}),p.push(M)}let m=new Set([l]);for(let R of p){m.add(R);for(let E of pR(R,l))m.add(E)}for(let R of m)if(!p.includes(R))for(let E of Array.from(R.children))m.has(E)||E.setAttribute("inert",""),E!==d&&E.setAttribute(E.contains(d)?"data-sp-wrapper":"data-sp-part","");e.prepend(l);let x=new Map;function y(){for(let[R,E]of x)R.style.setProperty("--sp-width","max-content"),E.firstElementChild.style.width=R.getBoundingClientRect().width+"px";for(let[R,E]of x)R.style.setProperty("--sp-width",E.getBoundingClientRect().width+"px");for(let[R,E]of x)E.style.height=R.offsetHeight+"px";for(let[R,E]of x){let M=i.getComputedStyle(E);for(let I of fR)R.style.setProperty("--sp-"+I,M.getPropertyValue(I));let O=E.getBoundingClientRect(),N=R.getBoundingClientRect(),U=I=>parseFloat(R.style.getPropertyValue(I))||0;R.style.setProperty("--sp-x",U("--sp-x")+O.left-N.left+"px"),R.style.setProperty("--sp-y",U("--sp-y")+O.top-N.top+"px")}}let k=i.ResizeObserver?new i.ResizeObserver(y):void 0;for(let R of[e,...m,...l.querySelectorAll("[data-sp-part]")])k?.observe(R);let v=i.matchMedia?.("(prefers-color-scheme: dark)");v?.addEventListener("change",y);function _(R,E,M){let O=SH(R,M);return x.set(R,E),k?.observe(R),y(),()=>{x.delete(R),k?.unobserve(R);for(let N of["x","y","width",...fR])R.style.removeProperty("--sp-"+N);O()}}let C=[uR(e,".is-root-container",R=>_(R,d,b)),uR(e,".editor-visual-editor__post-title-wrapper",R=>_(R,h,g))];return u&&C.push(uR(e,".editor-visual-editor__post-title-wrapper > h1",R=>SH(R,[u],!1))),n&&n.mount(w),()=>{C.forEach(R=>R()),k?.disconnect(),v?.removeEventListener("change",y),l.remove()}}function lQ(e){let{documentElement:t,body:o,defaultView:n}=e,r=i=>{let s=n?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(o)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function mb(e,t,o,n=!1,r){let i=mR(e,o);return i?.render(t,n,r),i?.dispose}function mR(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(g,b=!1,w){i=()=>{n?.();let m=g?aQ(e,g,b,w):void 0,x=lQ(o);n=()=>{x(),m?.()}},r||i()}function l(){--r===0&&i?.()}let d=o.createElement("style");d.textContent=cQ+`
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
	`,o.head.append(d);let p=t.map(g=>{let b=o.createElement("link");return b.rel="stylesheet",b.href=g,b.onload=b.onerror=l,o.head.append(b),b}),f=t.length>0&&!e.classList.contains("spacepress-app");f&&e.classList.add("spacepress-app");function u(){n?.(),d.remove(),f&&e.classList.remove("spacepress-app");for(let g of p)g.onload=g.onerror=null,g.remove()}function h(g,b){return g===e&&b.length===t.length&&b.every((w,m)=>w===t[m])}return{matches:h,render:s,dispose:u}}function gb(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var RH,rQ,fR,cQ,hb=a(()=>{"use strict";RH=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));rQ=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;fR=["color","direction","font-family","font-size","font-style","font-weight","font-feature-settings","letter-spacing","line-height","list-style","overflow-wrap","text-align","text-transform","text-wrap","word-spacing"];cQ=`
	:where([data-sp-placed]) {
		all: unset !important; display: flow-root !important; box-sizing: border-box !important;
		position: absolute !important; left: var(--sp-x, 0) !important; top: var(--sp-y, 0) !important;
		width: var(--sp-width, 100%) !important;
		transition: none !important; animation: none !important;
		${fR.map(e=>e+": var(--sp-"+e+") !important;").join(" ")}
	}
	:where([data-sp-placed])::before, :where([data-sp-placed])::after { content: none !important }
	:where(body:has(> [data-sp-placed])) { position: relative }
	body[data-sp-focus] [data-sp-part] { display: none !important }
	body[data-sp-focus="deck"] [data-sp-wrapper] {
		display: block !important; width: 100% !important; max-width: none !important;
		margin: 0 !important; padding: 0 !important; border: 0 !important;
	}
`});function hR(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function zp(e){return hR(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function dQ(e){return hR(e)?zp({...zp(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function PH({postType:e,postId:t,slot:o,interact:n}){let r=(0,wb.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:f,writable:u,loaded:h}=(0,wb.useSelect)(m=>{let x=m(bb.store),y=x.getEntityRecord("postType",e,t),k=x.getEntityRecordEdits("postType",e,t)?.meta,v=y&&"meta"in y&&hR(y.meta)?y.meta:void 0,_=k&&Object.hasOwn(k,i)?k[i]:v?.[i],C=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!v,value:_,attachment:C,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=h?s==="media"?dQ(f):zp(p):zp(d),b=fb(g.src),w=b&&(0,yb.jsx)("img",{className:d.className,src:b,alt:g.alt??"",width:g.width,height:g.height});return!u||n?(0,gR.createPortal)(w,l):(0,yb.jsx)(KS,{allowedTypes:["image"],render:({open:m})=>(0,gR.createPortal)((0,yb.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:m,"aria-label":b?(0,xb.__)("Replace image","spacepress-admin"):(0,xb.__)("Add image","spacepress-admin"),children:w||(0,xb.__)("Add image","spacepress-admin")}),l),onSelect:m=>{let x=Array.isArray(m)?m[0]:m;if(!x||x.media_type!=="image"||!fb(x.url))return;let y=r.select(TH.store),k=r.select(bb.store);if(!l.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||k.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=k.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:C}=zp(x.media_details),R=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof C=="number"&&{height:C}};r.dispatch(bb.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:R}})}})}var gR,wb,bb,TH,xb,yb,IH=a(()=>{"use strict";gR=c(xe(),1),wb=c(We(),1),bb=c(ro(),1),TH=c(ns(),1),xb=c(Ge(),1);lb();hb();yb=c(S(),1)});import{speak as NH}from"@wordpress/a11y";function bR(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function AH(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!bR(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function pQ({target:e,source:t,position:o,finish:n}){let r=(0,_n.useSelect)(Cr.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,_n.useDispatch)(Cr.store),{setIsInserterOpened:p}=(0,_n.useDispatch)(vb.store),f=(0,_n.useSelect)(w=>AH(w(Cr.store),e,t,o),[e,t,o]);if(!f)return null;function u(){let w=AH(r,e,t,o);w&&(n(),t?(l([t],r.getBlockRootClientId(t),w.root,w.index),d(t),NH((0,Yt.__)("Block moved.","spacepress-admin"))):p({rootClientId:w.root,insertionIndex:w.index}))}let h=()=>void s(f.root,f.marker),g=()=>void i(),b={before:t?(0,Yt.__)("Move before","spacepress-admin"):(0,Yt.__)("Insert before","spacepress-admin"),inside:t?(0,Yt.__)("Move inside","spacepress-admin"):(0,Yt.__)("Insert inside","spacepress-admin"),after:t?(0,Yt.__)("Move after","spacepress-admin"):(0,Yt.__)("Insert after","spacepress-admin")};return(0,to.jsx)(Un.MenuItem,{icon:{before:hc,inside:v0,after:gc}[o],onFocus:h,onBlur:g,onMouseEnter:h,onMouseLeave:g,onClick:u,children:b[o]})}function MH({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,_n.useDispatch)(Cr.store),i=(0,_n.useSelect)(d=>d(Cr.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,tl.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,to.jsxs)(Un.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Yt.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,to.jsx)(Cr.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function OH(){let[e,t]=(0,tl.useState)(null),[o,n]=(0,tl.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,_n.useDispatch)(Cr.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,_n.useDispatch)(vb.store),d=(0,_n.useSelect)(x=>x(vb.store).isInserterOpened(),[]),{target:p,parent:f,children:u,canMove:h,validSource:g}=(0,_n.useSelect)(x=>{let y=x(Cr.store),k=y.getSelectedBlockClientId(),v=C=>y.getBlockEditingMode(C)!=="disabled",_=k&&v(k)?k:null;return{target:_,parent:_&&y.getBlockParents(_,!0).find(v),children:_&&o&&!y.areInnerBlocksControlled(_)?y.getBlockOrder(_):null,canMove:o&&_&&bR(y,_),validSource:!e||bR(y,e)}},[e,o]);(0,tl.useEffect)(()=>{g?e&&p&&p!==e&&n(!0):t(null)},[e,p,g]);function b(){i(),n(!1)}function w(){t(null),b()}function m(x){b(),r(x)}return(0,to.jsx)(Un.DropdownMenu,{label:e?(0,Yt.__)("Place block","spacepress-admin"):(0,Yt.__)("Block placement","spacepress-admin"),text:e?(0,Yt.__)("Place","spacepress-admin"):void 0,icon:Dg,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:x=>{if(!x)return b();d&&l(!1),n(!0)},children:()=>(0,to.jsxs)(to.Fragment,{children:[p&&p!==e&&(0,to.jsxs)(Un.MenuGroup,{children:[["before","inside","after"].map(x=>(0,to.jsx)(pQ,{target:p,source:e,position:x,finish:w},x)),!e&&h&&(0,to.jsx)(Un.MenuItem,{icon:Dg,info:(0,Yt.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),NH((0,Yt.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Yt.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,to.jsx)(Un.MenuItem,{onClick:()=>{w(),r(e)},children:(0,Yt.__)("Cancel move","spacepress-admin")}),(0,to.jsxs)(Un.MenuGroup,{label:(0,Yt.__)("Select","spacepress-admin"),children:[f&&(0,to.jsx)(MH,{id:f,choose:m}),u?.map((x,y)=>(0,to.jsx)(MH,{id:x,index:y,choose:m},x)),(0,to.jsx)(Un.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Yt.__)("Open List View","spacepress-admin")})]})]})})}var tl,Cr,Un,_n,vb,Yt,to,DH=a(()=>{"use strict";tl=c(P(),1),Cr=c(ga(),1),Un=c(At(),1),_n=c(We(),1),vb=c(ns(),1),Yt=c(Ge(),1);et();to=c(S(),1)});var _b=Ze((F3e,LH)=>{"use strict";LH.exports=window.wp.blocks});function uQ(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function VH({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,ol.useState)(null),[s,l]=(0,ol.useState)(null),d=(0,nl.useSelect)(Sb.store),{selectBlock:p,duplicateBlocks:f,mergeBlocks:u}=(0,nl.useDispatch)(Sb.store),{setIsListViewOpened:h}=(0,nl.useDispatch)(xR.store),{order:g,current:b,multiple:w,canDuplicate:m,listOpen:x}=(0,nl.useSelect)(v=>{let _=v(Sb.store),C=_.getBlockOrder(),R=_.getSelectedBlockClientId(),M=[R&&_.getBlockHierarchyRootClientId(R),s,C[o??0],C[0]].find(N=>N!=null&&C.includes(N)),O=M&&_.getBlockName(M);return{order:C,current:M,multiple:_.hasMultiSelection(),canDuplicate:O&&_.getBlockEditingMode(M)==="default"&&(0,Rb.hasBlockSupport)(O,"multiple",!0)&&_.canInsertBlockType(O,""),listOpen:v(xR.store).isListViewOpened()}},[s,o]),y=(r??t)&&!w;if((0,ol.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,ol.useLayoutEffect)(()=>{if(!y||!b)return;let v=e.ownerDocument,_=v.createElement("style"),C='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			.is-root-container:has(> ${C}) > [data-block]:not(${C}) { display: none !important }
			.is-root-container > ${C} { margin-block: 0 !important }
		`,t&&(_.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${C} ),
				.is-root-container:has(> ${C}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${C} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${C}) { min-height: 100dvh !important; align-content: center !important }
				.is-root-container > ${C} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),v.head.append(_),e.dataset.spFocus=t?"deck":"section";let R=E=>{if(E.defaultPrevented||E.isComposing||E.key!=="Backspace"&&E.key!=="Delete")return;let M=E.key==="Backspace",O=M?-1:1;if(!d.getAdjacentBlockClientId(b,O))return;let N=uQ(v,M);if(!N||N!==b&&d.getBlockRootClientId(N)!==b)return;let U=N!==b&&d.getAdjacentBlockClientId(N,O);if(U&&M)return;E.preventDefault();let I=d.getBlockName(N);U&&I&&d.canRemoveBlock(N)&&d.canRemoveBlock(U)&&(0,Rb.getBlockType)(I)?.merge&&u(N,U)};return e.addEventListener("keydown",R,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",R,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+C)?.scrollIntoView({block:"center"})}},[e,b,y,t,d,u]),!b||g.length<2&&!y&&!t)return null;let k=g.indexOf(b);return(0,Sn.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Sn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:x0,label:t?(0,kr.__)("Focus slide","spacepress-admin"):(0,kr.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:w,onClick:()=>i(!y)}),y&&(0,Sn.jsxs)(Sn.Fragment,{children:[(0,Sn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:js,label:t?(0,kr.__)("Previous slide","spacepress-admin"):(0,kr.__)("Previous section","spacepress-admin"),disabled:k===0,onClick:()=>void p(g[k-1],null)}),(0,Sn.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,kr.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void h(!x),children:(0,Sn.jsxs)("span",{"aria-live":"polite",children:[k+1," / ",g.length]})}),(0,Sn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Id,label:t?(0,kr.__)("Next slide","spacepress-admin"):(0,kr.__)("Next section","spacepress-admin"),disabled:k===g.length-1,onClick:()=>void p(g[k+1],null)}),n&&m&&(0,Sn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:U0,label:t?(0,kr.__)("Duplicate slide","spacepress-admin"):(0,kr.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([b])})]})]})}var ol,Sb,Rb,nl,xR,kr,Sn,FH=a(()=>{"use strict";ol=c(P(),1),Sb=c(ga(),1),Rb=c(_b(),1),nl=c(We(),1),xR=c(ns(),1),kr=c(Ge(),1);et();wt();Sn=c(S(),1)});function HH(e,t,o,n){let[r,i]=(0,ha.useState)("design"),[s,l]=(0,ha.useState)(!1);(0,ha.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=t==="sp_tsx_page",p=d?"content":s?"interact":r;function f(u){u!=="interact"&&i(u),l(u==="interact")}return(0,ha.useLayoutEffect)(()=>{if(!e||n)return;e.dataset.spEditorMode=p;let u=d?e.ownerDocument.createElement("style"):null;return u&&(u.textContent=`
				.editor-visual-editor__post-title-wrapper { display: none !important; }
				body.editor-styles-wrapper .is-root-container,
				body.editor-styles-wrapper .is-root-container > .sp-inline-block {
					max-width: none !important;
					padding: 0;
					margin: 0;
				}
			`,e.ownerDocument.head.append(u)),()=>{u?.remove(),delete e.dataset.spEditorMode}},[e,n,p,d]),{mode:p,fixed:d,choose:f,exit:()=>l(!1)}}function BH({mode:e,choose:t}){let o={content:{icon:a1,title:(0,ci.__)("Content","spacepress-admin"),info:(0,ci.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Fi,title:(0,ci.__)("Design","spacepress-admin"),info:(0,ci.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:j0,title:(0,ci.__)("Interact","spacepress-admin"),info:(0,ci.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,rl.jsx)(is.DropdownMenu,{label:(0,ci.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:Bs,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,rl.jsx)(is.MenuGroup,{children:["content","design","interact"].map(r=>(0,rl.jsx)(is.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function jH({body:e,exit:t}){return(0,ha.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,rl.jsx)("div",{className:"spacepress-interact-exit",children:(0,rl.jsx)(is.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ci.__)("Back to editing","spacepress-admin")})})}var ha,is,ci,rl,yR=a(()=>{"use strict";ha=c(P(),1),is=c(At(),1),ci=c(Ge(),1);et();rl=c(S(),1)});function wR(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function GH(e,t){return t.isValid&&wR(e,t.clientId)&&(0,Oo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>GH(e,o))}function zH(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>wR(e,i)))return{};let n=new Set(t.filter(i=>(0,Oo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,Oo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&GH(e,s)&&e.getBlockParents(i).every(l=>wR(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function UH(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,Oo.createBlock)(e,n)}function $H(e){let[t,o]=(0,ba.useState)(!1),[n]=(0,ba.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,Ut.jsxs)(Ut.Fragment,{children:[(0,Ut.jsx)(ze,{variant:"minimal",tone:"neutral",icon:yc,label:(0,li.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,Ut.jsx)(fQ,{names:n,...e,close:()=>o(!1)})]}):null}function fQ({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,ba.useState)(""),[s,l]=(0,ba.useState)(),d=(0,Up.useSelect)(il.store),{insertBlocks:p}=(0,Up.useDispatch)(il.store),f=(0,Up.useSelect)(m=>zH(m(il.store),e),[e]),u=Object.entries(f).flatMap(([m,x])=>{let y=(0,Oo.getBlockType)(m);if(!y)return[];let k=x&&(Oo.getBlockLabel??Oo.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),v=y.title;return[v,k].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:m,title:v,label:k,block:x}]:[]}),h=u.find(m=>m.name===s)??u[0],g=(0,ba.useMemo)(()=>h&&UH(h.name,h.block),[h?.name,h?.block]),b=(0,WH.useRefEffect)(m=>gb(m,".block-editor-block-preview__content iframe",x=>mb(x,t,o,!0)),[t,o]);function w(){let m=zH(d,e);if(!h||!Object.hasOwn(m,h.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),k=UH(h.name,m[h.name]);n(),p([(0,Oo.cloneSanitizedBlock)(k)],x,y,!0,null)}return(0,Ut.jsx)(sl.Modal,{title:(0,li.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,Ut.jsxs)("div",{className:"spacepress-components",children:[(0,Ut.jsxs)("div",{className:"spacepress-components__browse",children:[(0,Ut.jsx)(sl.SearchControl,{label:(0,li.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,Ut.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:m,title:x,label:y})=>(0,Ut.jsxs)("button",{type:"button","aria-pressed":h.name===m,onClick:()=>l(m),children:[x,y&&y!==x&&(0,Ut.jsx)("span",{children:y})]},m))})]}),g?(0,Ut.jsxs)("div",{className:"spacepress-components__detail",children:[(0,Ut.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,Ut.jsx)(il.BlockPreview,{blocks:g},h.name)}),(0,Ut.jsx)(sl.Button,{variant:"primary",onClick:w,children:(0,li.sprintf)((0,li.__)("Insert %s","spacepress-admin"),h.title)})]}):(0,Ut.jsx)("p",{role:"status",children:r?(0,li.__)("No matching components.","spacepress-admin"):(0,li.__)("No components can be inserted here.","spacepress-admin")})]})})}var ba,il,Oo,WH,sl,Up,li,Ut,qH=a(()=>{"use strict";ba=c(P(),1),il=c(ga(),1),Oo=c(_b(),1),WH=c($r(),1);hb();sl=c(At(),1),Up=c(We(),1),li=c(Ge(),1);et();wt();Ut=c(S(),1)});import{unlock as mQ}from"@spacepress-admin/admin-toolkit";function KH({postId:e,current:t}){return(0,Wn.jsx)(Tr.DropdownMenu,{icon:c0,label:(0,Er.__)("Spacefast version history","spacepress-admin"),children:({onClose:o})=>(0,Wn.jsx)(Tr.MenuGroup,{label:(0,Er.sprintf)((0,Er.__)("Current build %s","spacepress-admin"),t),children:(0,Wn.jsx)(gQ,{postId:e,onClose:o})})})}function gQ({postId:e,onClose:t}){let[o,n]=(0,Wp.useState)(null),[r,i]=(0,Wp.useState)(!1),s=(0,Cb.useSelect)(d=>{let p=d(vR.store).getEditorSettings();return"disableVisualRevisions"in p&&!!p.disableVisualRevisions},[]),{setCurrentRevisionId:l}=mQ((0,Cb.useDispatch)(vR.store));return(0,Wp.useEffect)(()=>{let d=new AbortController;return(0,YH.default)({path:"/spacepress-admin/v1/page-canvas/"+e+"?history=1",signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?n(p):i(!0))}).catch(()=>{d.signal.aborted||i(!0)}),()=>d.abort()},[e]),r?(0,Wn.jsx)(Tr.MenuItem,{disabled:!0,children:(0,Er.__)("Could not load revisions.","spacepress-admin")}):o?o.length?(0,Wn.jsx)(Wn.Fragment,{children:o.map(d=>(0,Wn.jsx)(Tr.MenuItem,{disabled:s,info:d.versionId?(0,Er.sprintf)((0,Er.__)("Build %s","spacepress-admin"),d.versionId):(0,Er.__)("Build unknown","spacepress-admin"),onClick:()=>{t(),l(d.id)},children:new Date(d.date).toLocaleString()},d.id))}):(0,Wn.jsx)(Tr.MenuItem,{disabled:!0,children:(0,Er.__)("No saved revisions yet.","spacepress-admin")}):(0,Wn.jsx)(Tr.Spinner,{})}var Wp,YH,Tr,Cb,vR,Er,Wn,XH=a(()=>{"use strict";Wp=c(P(),1),YH=c(gl(),1),Tr=c(At(),1),Cb=c(We(),1),vR=c(ns(),1),Er=c(Ge(),1);et();Wn=c(S(),1)});import{errorMessage as hQ}from"@spacepress-admin/admin-toolkit";function JH({postId:e,postType:t}){let[o,n]=(0,xa.useState)(!1);return t!=="page"?null:(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Nd,label:(0,Rn.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Kt.jsx)(bQ,{postId:e,close:()=>n(!1)},e)]})}function bQ({postId:e,close:t}){let[o,n]=(0,xa.useState)(""),[r,i]=(0,xa.useState)(""),[s,l]=(0,xa.useState)(!1),[d,p]=(0,xa.useState)(""),[f,u]=(0,xa.useState)("");async function h(){if(!(s||!o.trim())){l(!0),p("");try{let g=await(0,ZH.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});u(g.edit)}catch(g){p(hQ(g,(0,Rn.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Kt.jsx)(Pr.Modal,{title:f?(0,Rn.__)("Draft created","spacepress-admin"):(0,Rn.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("p",{children:(0,Rn.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Kt.jsx)(Pr.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Rn.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Kt.jsxs)("form",{onSubmit:g=>{g.preventDefault(),h()},children:[(0,Kt.jsx)("p",{children:(0,Rn.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Kt.jsx)(Pr.Notice,{status:"error",isDismissible:!1,children:d}),(0,Kt.jsx)(Pr.TextControl,{label:(0,Rn.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Kt.jsx)(Pr.TextControl,{label:(0,Rn.__)("Slug","spacepress-admin"),disabled:s,help:(0,Rn.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Kt.jsx)(Pr.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,Rn.__)("Create draft","spacepress-admin")})]})})}var xa,ZH,Pr,Rn,Kt,QH=a(()=>{"use strict";xa=c(P(),1),ZH=c(gl(),1),Pr=c(At(),1);et();Rn=c(Ge(),1);wt();Kt=c(S(),1)});import{unlock as xQ}from"@spacepress-admin/admin-toolkit";function nB(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function eB(e,t){return nB(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function rB(e,t,o){let n=(0,ss.useSelect)(D=>D(ke).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,Wt.useState)(null),[l,d]=(0,Wt.useState)(null),[p,f]=(0,Wt.useState)(!0),[u,h]=(0,Wt.useState)(null),g=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:b,slug:w}=(0,ss.useSelect)(D=>{let $=g&&D(oB.store).getEntityRecord("postType",e,t);return{status:$&&"status"in $?$.status:void 0,slug:$&&"slug"in $?$.slug:void 0}},[g,e,t]),m=g&&u?.postId===t&&u.postType===e?u:null,x=(0,Wt.useMemo)(()=>m?.styles.length?m.styles:r?.styles??wQ,[m,r]);(0,Wt.useEffect)(()=>{if(!g)return;let D=new AbortController;return(0,tB.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:D.signal}).then($=>{D.signal.aborted||h($)}).catch(()=>{D.signal.aborted||h({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>D.abort()},[t,e,g,b,w]);let y=(0,Wt.useRef)(null),k=(0,ss.useSelect)(D=>{if(r?.block==null||y.current===r)return null;let $=D(al.store);return $.getCurrentPostType()!==e||String($.getCurrentPostId())!==t?null:D(kb.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:v}=(0,ss.useDispatch)(kb.store),_=(0,ss.useSelect)(D=>{let $=D(kb.store);return!o&&e==="sp_tsx_page"&&!$.hasSelectedBlock()?$.getBlockOrder()[0]??null:null},[o,e]),{enableComplementaryArea:C}=(0,ss.useDispatch)(yQ),R=(0,Wt.useRef)(!1);(0,Wt.useEffect)(()=>{!_||R.current||(R.current=!0,v(_,null),window.matchMedia("(min-width: 782px)").matches&&C("core","edit-post/block"))},[_,v,C]);let[E,M]=(0,Wt.useState)([]),O=(0,Wt.useRef)(void 0);(0,Wt.useLayoutEffect)(()=>{if(M([]),!i||!p||!m&&!r){O.current?.dispose(),O.current=void 0;return}O.current?.matches(i,x)||(O.current?.dispose(),O.current=mR(i,x)),O.current?.render(m?.layout,!1,m?.imageFields?{fields:m.imageFields,mount:M}:void 0)},[i,r,m,p,x]);let N=(0,Wt.useRef)(null),U=(0,Wt.useRef)(null),I=(0,Eb.useRefEffect)(D=>()=>{O.current?.dispose(),O.current=void 0;let B=Array.from(D.querySelectorAll(".is-root-container > [data-block]")).findIndex(L=>L.matches(".is-selected, .has-child-selected"));U.current=B<0?null:B},[]),V=(0,Eb.useRefEffect)(D=>{if(!(!m&&!r))return gb(D,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',$=>{let B=p?mb($,m?.layout,x):void 0,L=U.current??r?.block??null;N.current=L;let F=L===null?void 0:eB($,L);return()=>{F?.(),B?.()}})},[p,r,m,x]),A=(0,Eb.useRefEffect)(D=>{let $=N.current;if($!=null)return N.current=null,eB(D,$);if(r?.block==null||y.current===r)return;let B=()=>{y.current=r};return nB(D,()=>m&&k?D.querySelector('[data-block="'+k+'"]'):null,L=>{L.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),B(),k&&v(k,null)},B)},[r,m,k,v]);return{page:r,site:m,pageStyles:x,images:E,body:i,setBody:s,deck:l===r,styleRef:I,focusRef:A,revisionsRef:V,styled:p,setStyled:f}}function iB({page:e,site:t,pageStyles:o,styled:n,setStyled:r,body:i,deck:s,canvas:l,children:d}){function p(){if(Bn()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(ra()??"/")}}return(0,Ro.jsxs)("nav",{className:"spacepress-page-navigation","data-sp-page-exit":e?"":void 0,"aria-label":(0,Tb.__)("Page editing","spacepress-admin"),children:[e?(0,Ro.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Sd,label:(0,Tb.__)("Back to page","spacepress-admin"),onClick:p}):d,i&&!l.fixed&&(0,Ro.jsx)(BH,{...l}),t?.layout||o.length?(0,Ro.jsx)(ze,{variant:"minimal",tone:"neutral",icon:kc,label:(0,Tb.__)("Use page styles","spacepress-admin"),"aria-pressed":n,onClick:()=>r(!n)}):null,e&&i&&!l.fixed&&(0,Ro.jsx)(VH,{body:i,deck:s,initial:e.block,design:l.mode==="design"},e.postId),l.mode==="design"&&(0,Ro.jsxs)(Ro.Fragment,{children:[i&&(0,Ro.jsx)($H,{layout:t?.layout,styles:o}),(0,Ro.jsx)(OH,{})]}),t?.canCopyPage&&(0,Ro.jsx)(JH,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Ro.jsx)(KH,{postId:t.postId,current:t.versionId},t.postId),(e?.history||l.fixed)&&(0,Ro.jsx)(al.PostLastRevision,{})]})}var Wt,tB,al,kb,ss,oB,Eb,Tb,Ro,yQ,wQ,sB=a(()=>{"use strict";Wt=c(P(),1),tB=c(gl(),1);hb();DH();FH();yR();qH();XH();QH();wt();et();al=c(ns(),1),kb=c(ga(),1),ss=c(We(),1),oB=c(ro(),1),Eb=c($r(),1),Tb=c(Ge(),1);Yo();ni();Op();Ro=c(S(),1),{interfaceStore:yQ}=xQ(al.privateApis);wQ=[]});var aB=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='cf195296ea']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","cf195296ea"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as vQ,privateApis as _Q}from"@wordpress/route";import{unlock as SQ,useRouter as RQ}from"@spacepress-admin/admin-toolkit";function cB(e,t,o){let n=vQ(),r=RQ(),i=CQ(),s=(0,as.useRef)(t?null:e??null);(0,as.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,as.useCallback)(f=>{n({to:o(f.postType,f.postId)})},[n,o]),d=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,as.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var as,CQ,lB=a(()=>{"use strict";as=c(P(),1),{useCanGoBack:CQ}=SQ(_Q)});var pB=Ze((xVe,dB)=>{"use strict";dB.exports=window.wp.preferences});function kQ(){let e=(0,fB.useSelect)(t=>t(mB.store).get("core","showIconLabels"),[]);(0,uB.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var uB,fB,mB,gB,hB=a(()=>{"use strict";uB=c(P(),1),fB=c(We(),1),mB=c(pB(),1);gB=kQ});import{useNavigate as EQ}from"@wordpress/route";function yB(e,t,o){let n=EQ(),r=(0,Pb.useRef)(null),i=(0,bB.useSelect)(s=>{let l=s(xB.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,Pb.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var Pb,bB,xB,wB=a(()=>{"use strict";Pb=c(P(),1),bB=c(We(),1),xB=c(ro(),1)});import{useNavigate as TQ,useLinkProps as PQ}from"@wordpress/route";import{unlock as IQ,SiteIconBackButton as AQ}from"@spacepress-admin/admin-toolkit";function vB(){let{permalink:e,label:t}=(0,Gp.useSelect)(n=>{let r=n(di.store),i=r.getCurrentPostType(),s=i?n(_B.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,vt.jsx)(di.PluginMoreMenuItem,{icon:h0,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,cl.__)("View post","spacepress-admin")}):null}function LQ({to:e}){let t=ob(),o=(0,cs.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Cn.useEffect)(()=>{if(t)return FS(!0),()=>FS(!1)},[t]),t?.compact?(0,vt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,cl.__)("Dashboard","spacepress-admin"),children:[(0,vt.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Sd,label:(0,cl.__)("Go back","spacepress-admin"),onClick:()=>Lp("admin")}),(0,vt.jsx)(di.PluginMoreMenuItem,{icon:Us,onClick:()=>Lp("palette"),children:(0,cl.__)("Search","spacepress-admin")}),o&&(0,vt.jsx)(vB,{})]}):(0,vt.jsxs)(vt.Fragment,{children:[!t&&(0,vt.jsx)(AQ,{to:e}),o&&(0,vt.jsx)(vB,{})]})}function VQ(e,t,o){return e==="sp_tsx_page"?"/":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function FQ({settings:e,postType:t,postId:o,isPreview:n=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,o);gB(),yB(t,o,i);let l=TQ(),d=(0,Cn.useRef)(),p=(0,cs.useRefEffect)(A=>{A.inert=!0;function D(){r!==null&&l({to:s})}return A.parentElement?.addEventListener("click",D),()=>{A.parentElement?.removeEventListener("click",D),A.inert=!1}},[l,s,r]),{page:f,site:u,pageStyles:h,images:g,body:b,setBody:w,deck:m,styleRef:x,focusRef:y,revisionsRef:k,styled:v,setStyled:_}=rB(t,o,n),C=HH(b,t,o,n),R=(0,cs.useMergeRefs)([x,y,n?p:null,d,w]),E=(0,Cn.useRef)(null),M=PQ({to:s}),O=(0,cs.usePrevious)(n)??n;(0,Cn.useEffect)(()=>{n!==O&&(n?E.current?.focus():d.current?.focus())},[n,O]);let N=cB({postType:t,postId:o},n,i),U=(0,Gp.useSelect)(A=>A(di.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:I}=(0,Gp.useDispatch)(di.store);(0,Cn.useLayoutEffect)(()=>{U&&I("post-only")},[U,I]);let V=(0,Cn.useMemo)(()=>({...e,...N,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:C.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:C.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:C.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:n||C.mode==="interact"}),[e,n,N,C.mode]);return!t||!o?null:(0,vt.jsxs)("div",{ref:k,className:"spacepress-admin-site-editor","data-fixed-page":C.fixed||void 0,"data-editor-mode":C.mode,children:[(0,vt.jsxs)(MQ,{postType:t,postId:o,settings:V,styles:e.styles,forceDisableBlockTools:n,contentRef:R,iframeProps:{tabIndex:n?-1:0},children:[!n&&(0,vt.jsx)(OQ,{children:(0,vt.jsx)(iB,{canvas:C,page:f,site:u,pageStyles:h,body:b,deck:m,styled:v,setStyled:_,children:(0,vt.jsx)(LQ,{to:VQ(t,o,s)})})}),u&&g.map((A,D)=>(0,vt.jsx)(PH,{postId:o,postType:t,slot:A,interact:C.mode==="interact"},o+":"+D)),(0,vt.jsx)(DQ,{})]}),C.mode==="interact"&&(0,vt.jsx)(jH,{body:b,exit:C.exit}),(0,vt.jsx)(NQ,{isActive:!n}),n&&r!==null&&(0,vt.jsx)("a",{...M,className:q("spacepress-admin-site-editor__hyperlink",M.className),"aria-label":(0,cl.__)("Edit","spacepress-admin"),ref:E})]})}var Cn,_B,Gp,di,cl,cs,vt,MQ,NQ,OQ,DQ,HQ,SB,RB=a(()=>{"use strict";ye();wt();et();HS();Cn=c(P(),1),_B=c(ro(),1),Gp=c(We(),1),di=c(ns(),1),cl=c(Ge(),1),cs=c($r(),1);lb();JF();eH();_H();IH();sB();yR();aB();lB();hB();wB();vt=c(S(),1),{Editor:MQ,FullscreenMode:NQ,BackButton:OQ,PreferencesModal:DQ}=IQ(di.privateApis);HQ=(0,Cn.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,vt.jsx)(FQ,{...r,entityEditorPath:o})}return{default:t(e(n))}}),SB=HQ});function $p({children:e}){return(0,CB.jsx)(So,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var CB,_R=a(()=>{"use strict";Ki();CB=c(S(),1)});import{unlock as BQ}from"@spacepress-admin/admin-toolkit";function zQ({settings:e,template:t,postType:o,postId:n}){let r=(0,Ib.useRef)(null);return(0,pi.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,pi.jsx)(Ir.BlockContextProvider,{value:{postId:n,postType:o},children:(0,pi.jsx)(jQ,{value:t,settings:e,children:(0,pi.jsx)(Ir.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,pi.jsxs)(kB.Disabled,{children:[(0,pi.jsx)(Ir.__unstableEditorStyles,{styles:e.styles}),(0,pi.jsx)(Ir.BlockList,{renderAppender:!1})]})})})})})}var Ib,kB,Ir,pi,jQ,UQ,EB,TB=a(()=>{"use strict";Ib=c(P(),1),kB=c(At(),1),Ir=c(ga(),1);lb();pi=c(S(),1),{ExperimentalBlockEditorProvider:jQ}=BQ(Ir.privateApis);UQ=(0,Ib.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(zQ))}}),EB=UQ});function SR({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,IB.jsx)("iframe",{src:t.toString(),title:(0,PB.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var PB,IB,AB=a(()=>{"use strict";PB=c(Ge(),1),IB=c(S(),1)});var NB=Ze(($Ve,MB)=>{"use strict";MB.exports=window.wp.blockSerializationDefaultParser});function WQ(e){let t=(0,ui.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,ui.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,ui.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,ui.createBlock)("core/html",{content:e})]}function OB(e,t,o){if(!Kp(e))return;let n=(0,Ab.select)(RR.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,ui.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?WQ(s.originalContent):[s]);(0,Ab.dispatch)(RR.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var ui,RR,Ab,DB=a(()=>{"use strict";ui=c(_b(),1),RR=c(ro(),1),Ab=c(We(),1);Bb()});import{unlock as GQ}from"@spacepress-admin/admin-toolkit";function*VB(e){for(let t of e)yield t,t.innerBlocks&&(yield*VB(t.innerBlocks))}function CR(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function LB(e){return e?FB((0,kR.parse)(e)):void 0}async function FB(e){let t=[];for(let o of VB(e))if(o.blockName==="core/navigation"){t.push((0,Do.resolveSelect)(Lo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Do.resolveSelect)(Lo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Do.resolveSelect)(Lo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Do.resolveSelect)(Lo.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>LB(CR(r)))):t.push(GQ((0,Do.resolveSelect)(Lo.store)).getNavigationFallbackId().then(r=>(0,Do.resolveSelect)(Lo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>LB(CR(i)))))}else o.blockName==="core/page-list"&&t.push((0,Do.resolveSelect)(Lo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function $Q(e){if(e)return Promise.allSettled([(0,Do.resolveSelect)(Lo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Do.resolveSelect)(Lo.store).getEntityRecord("root","globalStyles",e)])}async function qp(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:o}=e;try{let{editorPost:n,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(n(t,o))}catch(n){throw new ll("Could not load editor assets",{cause:n})}await Promise.allSettled([(0,Do.resolveSelect)(Lo.store).getEntityRecord("postType",t,o).then(n=>{let r=CR(n),i=r?(0,kR.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&OB(t,o,r),FB(i)}),(0,Do.resolveSelect)(Lo.store).canUser("update",{kind:"root",name:"site"}),(0,Do.resolveSelect)(Lo.store).__experimentalGetCurrentGlobalStylesId().then($Q),(0,Do.resolveSelect)(Lo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Do,Lo,kR,ll,ER=a(()=>{"use strict";Do=c(We(),1),Lo=c(ro(),1),kR=c(NB(),1);DB();ll=class extends Error{}});var jB={};yt(jB,{default:()=>BB});import{privateApis as qQ}from"@wordpress/route";import{unlock as YQ}from"@spacepress-admin/admin-toolkit";function XQ(e){return"url"in e?(0,ya.jsx)(SR,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,ya.jsx)(EB,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,ya.jsx)(SB,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function BB({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=KQ({from:e})??{},[n,r]=(0,Yp.useState)(),[i,s]=(0,Yp.useState)({isLoaded:!1,template:[]});if((0,Yp.useEffect)(()=>{let p=!1;return t&&ZQ(t,o).then(f=>{p||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof ll){p||r(f);return}p||s({isLoaded:!0,template:void 0})}),()=>{p=!0}},[t,o]),n)throw n;if(!t)return null;let{component:l=XQ,...d}=t;return i.isLoaded?(0,ya.jsx)(l,{...d,template:i.template??[]}):(0,ya.jsx)($p,{children:(0,ya.jsx)(HB.ProgressBar,{})})}var Yp,HB,ya,KQ,ZQ,zB=a(()=>{"use strict";Yp=c(xe(),1),HB=c(At(),1);RB();_R();TB();AB();ER();ya=c(S(),1),{useLoaderData:KQ}=YQ(qQ);ZQ=async(e,t)=>{try{await(t??qp(e))}catch(n){if(!t||!(n instanceof ll))throw n;await qp(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var aj=c(HR(),1),cj=c(gl(),1);var WR=c(ro(),1),GR=c(We(),1),$R=c(Hb(),1);Bb();var qR=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,GR.select)(WR.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&Kp(p));return t(l?{...e,path:(0,$R.addQueryArgs)(o,{_embed:"author"})}:e)};var Db=c(P(),1),Zo=c(We(),1),UFe=c(_a(),1);import{privateApis as kee}from"@wordpress/route";import{unlock as Eee}from"@spacepress-admin/admin-toolkit";var DR=c(P(),1),JB=c(_a(),1);ye();var QB=c(Ge(),1),MR=c(We(),1),NR=c(ro(),1);import{privateApis as pee}from"@wordpress/route";import{Page as uee,useColorPreference as fee,unlock as mee}from"@spacepress-admin/admin-toolkit";ye();var Et=c(P(),1);wt();var Mb=c(_a(),1);et();var Ar=c(At(),1),WB=c(ro(),1),dl=c(Ge(),1),Nb=c($r(),1),GB=c(Th(),1),Gn=c(We(),1),Ob=c(Ph(),1),$B=c(z_(),1);import{NavigableRegion as JQ,useColorPreference as QQ,Page as eee,unlock as tee,EntityValidityProvider as oee,formatDocumentTitle as UB,useRouterState as PR,useSiteName as nee}from"@spacepress-admin/admin-toolkit";import{speak as ree}from"@wordpress/a11y";import{privateApis as iee}from"@wordpress/route";var sa=c(P(),1);Ki();var ts=c(Ge(),1),DS=c(We(),1);et();Yo();ye();wt();var SV=c(At(),1);et();var fV=c(P(),1),mV=c(At(),1),gV=c(S(),1);import{privateApis as pZ}from"@wordpress/route";import{unlock as uZ}from"@spacepress-admin/admin-toolkit";var{createLink:fZ}=uZ(pZ);function mZ(e,t){return(0,gV.jsx)(mV.__experimentalItem,{as:"a",ref:t,...e})}var gZ=(0,fV.forwardRef)(mZ),hZ=fZ(gZ),zh=hZ;var wV=c(P(),1);wt();Ki();var Wh=c(At(),1),vV=c(Ge(),1);et();wt();var hV=c(S(),1);function uS({badge:e}){return e==null||e===""?null:(0,hV.jsx)(q1,{children:String(e)})}var _V=c(se(),1);et();var Uh={home:wc,dashboard:wc,page:vc,pages:vc,post:Pc,verse:Pc,book:Rc,docs:Rc,postContent:Rc,postList:Yg,list:Yg,listView:Ig,table:Qd,database:Qd,grid:yc,image:zs,media:zs,brush:Fi,calendar:Uv,design:Fi,settings:Kr,cog:Kr,gear:Kr,clock:nh,location:Mg,star:Qg,person:Gg,mail:bg,people:Bi,pin:H0,users:Bi,plugins:Sc,postAuthor:Gg,comment:qr,comments:qr,commentContent:qr,envelope:bg,store:Ws,commerce:Ws,cart:Ws,products:Ws,globe:Yr,globals:Yr,shield:Cc,starEmpty:Qg,identity:Cc,lock:M0,mapMarker:Mg,key:E0,tool:ji,tools:ji,chartBar:Hi,analytics:Hi,layout:P0,box:jv,archive:_d,bell:kd,tag:n1,time:nh,category:eg,code:mg,file:wg,wordpress:sp,styles:kc,navigation:Lg,payment:_c,paragraph:Fg,"admin-home":wc,"admin-page":vc,"admin-post":Pc,"admin-media":zs,"admin-comments":qr,"admin-appearance":Fi,"admin-plugins":Sc,"admin-users":Bi,"admin-tools":ji,"admin-settings":Kr,"admin-generic":Kr,"admin-site":Yr,"admin-site-alt3":Yr,"admin-network":Yr,"admin-customizer":kc,"admin-links":Lg,"book-alt":Rc,"chart-bar":Hi,"chart-area":Hi,"chart-line":Hi,"chart-pie":Hi,"editor-code":mg,"editor-table":Qd,"grid-view":yc,"list-view":Ig,"media-document":wg,"media-archive":_d,"shield-alt":Cc,"wordpress-alt":sp,groups:Bi,networking:Yr,"products-alt":Ws,money:_c,"money-alt":_c,art:Fi,category_icon:eg};function bV(e){let t=e.trim();if(t){if(Object.hasOwn(Uh,t))return Uh[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(Uh,o))return Uh[o]}}}var bZ={dashboard:wc,settings:Kr,"settings-general":Kr,"settings-users":Bi,"settings-reading":Fg,"settings-discussion":qr,"settings-plugins":Sc,"settings-tools":ji,"settings-deployments":_d,"settings-experiments":ji,page:vc,post:Pc,plugins:Sc,attachment:zs,media:zs,comment:qr,comments:qr,globals:Yr,tools:ji,users:Bi,"users-identity":Cc,classic:sp,finance:_c};function xV(e){for(let[t,o]of Object.entries(bZ))e(t,{icon:o})}var yr=c(S(),1);function yV(e){return(0,wV.isValidElement)(e)&&(e.type===_V.SVG||e.type==="svg")}function fS(e){if(yV(e))return(0,yr.jsx)(Ke,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,yr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=bV(e);if(yV(t))return(0,yr.jsx)(Ke,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,yr.jsx)(Wh.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function Gh(){return(0,yr.jsx)(Ke,{icon:(0,vV.isRTL)()?Jv:t0})}function Xi({icon:e,badge:t,trailing:o,children:n}){return(0,yr.jsxs)(So,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[fS(e),(0,yr.jsx)(Wh.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,yr.jsx)(uS,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var zc=c(S(),1);function Pp({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,zc.jsx)(Xi,{icon:t,badge:n,children:o});return s?(0,zc.jsxs)(SV.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:q("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,zc.jsx)(Ke,{icon:Fv,size:20})]}):(0,zc.jsx)(zh,{to:r,className:q("spacepress-admin-sidebar-navigation-item",e),children:l})}ye();var RV=c(At(),1);var $h=c(S(),1);function mS({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,$h.jsx)(RV.__experimentalItem,{className:q("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,$h.jsx)(Xi,{icon:o,badge:r,trailing:(0,$h.jsx)(Gh,{}),children:n})})}ye();var CV=c(P(),1);wt();var Uc=c(At(),1);et();var kV=c($r(),1),EV=c(We(),1);Yo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var ti=c(S(),1),xZ=.2;function gS({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,EV.useSelect)(f=>f(ke).getMenuItems(),[]),d=(0,CV.useMemo)(()=>l.filter(f=>f.parent===t),[l,t]),p=(0,kV.useReducedMotion)();return(0,ti.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,ti.jsx)(Uc.__experimentalItem,{className:q("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,ti.jsx)(Xi,{icon:o,badge:r,trailing:(0,ti.jsx)(Ke,{icon:Kv,className:q("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,ti.jsx)(Uc.__unstableAnimatePresence,{initial:!1,children:i&&(0,ti.jsx)(Uc.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:xZ,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((f,u)=>(0,ti.jsx)(Pp,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var qh=c(S(),1);function hS({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,qh.jsx)(zh,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,qh.jsx)(Xi,{icon:o,badge:r,trailing:(0,qh.jsx)(Gh,{}),children:n})})}wt();Ki();var Wc=c(At(),1),Yh=c(Ge(),1);et();var PV=c($r(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var Zi=c(S(),1);import{useNavigate as yZ}from"@wordpress/route";var wZ=.3,TV=e=>({x:e==="forward"?100:-100,opacity:0}),vZ={initial:TV,animate:{x:0,opacity:1},exit:TV};function bS({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,navigationKey:i,onNavigate:s}){let l=(0,Yh.isRTL)()?Id:js,d=(0,PV.useReducedMotion)(),p=yZ(),f=async u=>{u.preventDefault(),await p({to:r?.to??""}),s({id:r?.id,direction:"backward"})};return(0,Zi.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,Zi.jsx)(Wc.__unstableAnimatePresence,{initial:!1,children:(0,Zi.jsxs)(Wc.__unstableMotion.div,{custom:n,variants:vZ,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:d?0:wZ,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,Zi.jsxs)(So,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,Zi.jsx)(ze,{icon:l,onClick:f,label:(0,Yh.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,Zi.jsx)(Wc.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},i)})})}wt();Ki();var IV=c(At(),1);et();var Ip=c(Ge(),1),AV=c(xe(),1),MV=c(We(),1),NV=c(ro(),1);Yo();import{Link as _Z}from"@wordpress/route";import{unlock as SZ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var $t=c(S(),1),{Menu:na}=SZ(IV.privateApis);function RZ(){let{currentUser:e,logoutUrl:t}=(0,MV.useSelect)(i=>{let{getCurrentUser:s}=i(NV.store),{getDashboardContext:l}=i(ke);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,AV.useState)();return(0,$t.jsx)(oa.Provider,{delay:0,children:(0,$t.jsxs)(oa.Root,{children:[(0,$t.jsxs)(na,{onOpenChange:()=>{},children:[(0,$t.jsx)(na.TriggerButton,{render:(0,$t.jsx)(oa.Trigger,{"aria-label":(0,Ip.__)("Account","spacepress-admin"),render:(0,$t.jsx)(go,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,$t.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,$t.jsx)(Ke,{size:22,icon:d0})})}),(0,$t.jsxs)(na.Popover,{children:[(0,$t.jsx)(na.Item,{render:(0,$t.jsx)(_Z,{to:"/profile"}),children:(0,$t.jsx)(na.ItemLabel,{children:(0,Ip.__)("Profile","spacepress-admin")})}),(0,$t.jsx)(na.Item,{render:(0,$t.jsx)("a",{href:t}),children:(0,$t.jsx)(na.ItemLabel,{children:(0,Ip.__)("Log out","spacepress-admin")})})]})]}),(0,$t.jsx)(oa.Popup,{children:(0,Ip.__)("Account","spacepress-admin")})]})})}var OV=RZ;ye();wt();var Xh=c(We(),1),Qi=c(Ge(),1),sF=c(ro(),1),aF=c(LV(),1);et();var qc=c(FV(),1),cF=c(Th(),1),IS=c(Hb(),1);Op();import{SiteIconLink as VZ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var wr=c(S(),1),FZ={displayShortcut:qc.displayShortcut.primary("k"),ariaKeyShortcut:qc.rawShortcut.primary("k"),label:qc.shortcutAriaLabel.primary("k")};function HZ(){let{homeUrl:e,siteTitle:t}=(0,Xh.useSelect)(l=>{let{getEntityRecord:d}=l(sF.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,IS.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,Xh.useDispatch)(cF.store),n=(0,Qi.__)("Open command palette","spacepress-admin"),r=ra(),i,s;return r?r==="/"?(i={href:TS(e,r),"aria-label":(0,Qi.__)("Back to site","spacepress-admin")},s=(0,Qi.__)("\u2190 Back to site","spacepress-admin")):(i={href:TS(e,r),"aria-label":(0,Qi.sprintf)((0,Qi.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,IS.filterURLForDisplay)(e):"/"),(0,wr.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,wr.jsx)(VZ,{to:"/","aria-label":(0,Qi.__)("Go to the Dashboard","spacepress-admin")}),(0,wr.jsx)(lp,{...i,className:q("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,wr.jsxs)("span",{children:[(0,wr.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,aF.decodeEntities)(t)}),(0,wr.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,wr.jsx)(gn,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,wr.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Us,onClick:()=>o(),size:"compact",label:n,shortcut:FZ})})]})}var lF=HZ;var Dp=c(P(),1),uF=c(We(),1);Yo();import{useMatches as jZ}from"@spacepress-admin/admin-toolkit";var dF=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},BZ=(e,t,o)=>{if(!o||o===e)return!1;let n=dF(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},Zh=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=dF(e),r=null,i=0;for(let s of t)s.to&&BZ(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Yc=(e,t)=>e?t.find(o=>o.id===e):void 0,AS=(e,t)=>{let o=Yc(Yc(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:AS(o.id,t)},pF=(e,t)=>{let o=Yc(Yc(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},MS=(e,t)=>{let o=Yc(e,t);if(o)return o.parent_type==="submenu"?o.id:MS(Yc(o.parent,t)?.id,t)};var zZ=(e,t)=>{if(e)return e.parent_type==="drilldown"?AS(e.id,t):MS(e.id,t)},NS=(e,t)=>{let o=Zh(e,t);return[zZ(o,t),pF(o?.id,t)]};function fF(){let e=jZ(),t=(0,uF.useSelect)(l=>l(ke).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,Dp.useState)(()=>NS(o,t)[0]),[i,s]=(0,Dp.useState)(()=>NS(o,t)[1]);return(0,Dp.useEffect)(()=>{let[l,d]=NS(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}wt();var gF=c(At(),1);et();var es=c(Ge(),1);import{Link as UZ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var jn=c(S(),1),WZ={info:C0,warning:Gv,star:e1,bell:kd},mF={primary:"solid",secondary:"outline",link:"minimal"},GZ={info:(0,es.__)("Information","spacepress-admin"),warning:(0,es.__)("Warning","spacepress-admin"),urgent:(0,es.__)("Urgent","spacepress-admin"),error:(0,es.__)("Error","spacepress-admin")},$Z={info:"info",warning:"warning",urgent:"error",error:"error"};function hF({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?WZ[e.icon]:void 0,o=e.action?.style&&mF[e.action.style]?mF[e.action.style]:"outline";return(0,jn.jsx)(gF.Notice,{status:$Z[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,jn.jsxs)(gn,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,jn.jsx)(Ke,{icon:t,size:24,"aria-label":(0,es.sprintf)((0,es.__)("%s notification","spacepress-admin"),GZ[e.severity]||e.severity)}),(0,jn.jsxs)(gn,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,jn.jsxs)(gn,{direction:"column",children:[(0,jn.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,jn.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,jn.jsx)(go,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,jn.jsx)(UZ,{to:e.action.url}),children:e.action.text})]})]})})}var bF=c(P(),1);Ki();var Jh=c(Ge(),1),Qh=c(At(),1),ia=c(S(),1);import{Page as qZ}from"@spacepress-admin/admin-toolkit";var ri=class extends bF.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,ia.jsx)(qZ,{title:(0,Jh.__)("Something went wrong","spacepress-admin"),children:(0,ia.jsxs)(So,{direction:"column",gap:4,align:"flex-start",children:[(0,ia.jsx)("div",{style:{width:"100%"},children:(0,ia.jsx)(Qh.Notice,{status:"error",isDismissible:!1,children:(0,Jh.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,ia.jsx)(Qh.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,Jh.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var eb=c(P(),1);wt();var xF=c(We(),1),tb=c(Ge(),1),yF=c(At(),1);Yo();var Dt=c(S(),1);import{Link as YZ,useNavigate as KZ}from"@wordpress/route";import{unlock as XZ}from"@spacepress-admin/admin-toolkit";var{Menu:yn}=XZ(yF.privateApis);function wF(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function vF(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!wF(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function ZZ(e){if(!(e.callback||!e.to))return wF(e)?(0,Dt.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,Dt.jsx)(YZ,{to:e.to})}function JZ(e,t){return(0,Dt.jsx)(yn.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:vF(e,t),children:e.label?(0,Dt.jsx)(yn.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function QZ(e,t){return(0,Dt.jsxs)(eb.default.Fragment,{children:[(0,Dt.jsx)(yn.Separator,{}),(0,Dt.jsxs)(yn.Group,{children:[e.label&&(0,Dt.jsx)(yn.GroupLabel,{children:e.label}),OS(e.children,t)]})]},`group-${e.id}`)}function eJ(e,t){return(0,Dt.jsxs)(yn,{children:[(0,Dt.jsx)(yn.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,Dt.jsx)(yn.ItemLabel,{children:e.label})}),(0,Dt.jsx)(yn.Popover,{children:OS(e.children,t)})]},`submenu-${e.id}`)}function OS(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?QZ({...o,children:n},t):eJ({...o,children:n},t):JZ(o,t)})}function tJ({icon:e,item:t}){let[o,n]=(0,eb.useState)(!1),r=vF(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,Dt.jsx)(ze,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,tb.sprintf)((0,tb.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:ZZ(t)})}function oJ({parent:e,icon:t,label:o}){let n=(0,xF.useSelect)(s=>s(ke).getMetaMenuItems(e),[e]),r=n.length,i=KZ();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,Dt.jsx)(tJ,{icon:t,item:n[0]}):(0,Dt.jsxs)(yn,{children:[(0,Dt.jsx)(yn.TriggerButton,{render:(0,Dt.jsx)(ze,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,Dt.jsx)(yn.Popover,{className:"spacepress-admin-site-hub_help-menu",children:OS(n,i)})]})}var _F=oJ;var kt=c(S(),1),SF=["home","content","commerce","data","site","extensions"],RF={content:(0,ts.__)("Content","spacepress-admin"),commerce:(0,ts.__)("Commerce","spacepress-admin"),data:(0,ts.__)("Data","spacepress-admin"),site:(0,ts.__)("Manage","spacepress-admin"),extensions:(0,ts.__)("Extensions","spacepress-admin"),system:(0,ts.__)("System","spacepress-admin")};function nJ(e,t){return t||(e in RF?RF[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function rJ(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:nJ(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!SF.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...SF,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function iJ(){let e=(0,DS.useSelect)(m=>m(ke).getCurrentNudge(),[]),[t,o]=(0,sa.useState)(),[n,r,i,s]=fF(),l=(0,DS.useSelect)(m=>m(ke).getMenuItems(),[]),d=(0,sa.useMemo)(()=>l.find(m=>m.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",f=({id:m,direction:x})=>{o(x),r(m)},u=m=>{s(i===m?void 0:m)},h=(0,sa.useMemo)(()=>l.filter(m=>m.parent===n),[l,n]),g=(0,sa.useMemo)(()=>d?.parent!==void 0?l.find(({id:m})=>m===d.parent):l[0],[d,l]),b=m=>m.parent_type==="dropdown"?(0,kt.jsx)(gS,{id:m.id,className:"spacepress-admin-sidebar-navigation-item",icon:m.icon,badge:m.badge,isExpanded:i===m.id,onToggle:()=>u(m.id),children:m.label},m.id):m.parent_type==="drilldown"?(0,kt.jsx)(mS,{id:m.id,icon:m.icon,badge:m.badge,onNavigate:f,children:m.label},m.id):m.parent_type==="submenu"?(0,kt.jsx)(hS,{id:m.id,to:m.to,icon:m.icon,badge:m.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:m.label},m.id):(0,kt.jsx)(Pp,{to:m.to,icon:m.icon,badge:m.badge,children:m.label},m.id),w=(0,sa.useMemo)(()=>d?null:rJ(h),[d,h]);return(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,kt.jsx)(lF,{}),(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,kt.jsx)(bS,{isRoot:!d,title:d?d.label:"",backMenuItem:g,animationDirection:t,navigationKey:p,onNavigate:f,content:w?(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:w.map(m=>(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":m.key,children:[m.label&&(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:m.label}),(0,kt.jsx)("div",{role:"list",children:m.items.map(b)})]},m.key))}):(0,kt.jsx)("div",{role:"list",children:h.map(b)})})}),e&&(0,kt.jsx)(ri,{children:(0,kt.jsx)(hF,{nudge:e})}),(0,kt.jsx)(So,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,kt.jsxs)(So,{direction:"row",align:"center",justify:"space-between",children:[(0,kt.jsx)(OV,{}),(0,kt.jsx)(So,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,kt.jsx)(_F,{parent:"wp-logo",icon:Bd,label:(0,ts.__)("Help","spacepress-admin")})})]})})]})}var LS=iJ;var aa=c(Th(),1),ca=c(xe(),1),Kc=c(Ge(),1);HS();var nb=c(We(),1);import{useNavigate as aJ}from"@wordpress/route";Yo();function cJ(){let e=aJ(),t=(0,nb.useSelect)(n=>n(ke).getMenuItems(),[]);return{commands:(0,ca.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,Kc._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,Kc.sprintf)((0,Kc.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:fS(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,f=p?p.to:l.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),d()}}))},[t,e])}}function EF(){return(0,aa.useCommandLoader)({name:"spacepress-admin/navigate",hook:cJ}),null}function TF(){let e=(0,nb.useRegistry)(),t=ob(),o=(0,ca.useRef)(!1);(0,ca.useLayoutEffect)(()=>kF(()=>{o.current=!0,e.dispatch(aa.store).open()}),[e]),(0,ca.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(aa.store).isOpen()?o.current||(e.dispatch(aa.store).close(),Lp("palette")):o.current=!1},aa.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='07d10fc7cb']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","07d10fc7cb"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
`)),document.head.appendChild(e)}var rb=c(We(),1),PF="core",BS=!1;async function jS(){if(!BS){BS=!0;try{await(0,rb.resolveSelect)(PF).getPostTypes({per_page:-1})}catch{BS=!1}}}function lJ(){try{let t=(0,rb.select)(PF)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var dJ=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function pJ(e,t){let o=t.filter(n=>n.slug!=="product");return dJ.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function uJ(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function fJ(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=uJ(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function zS(e,t){try{let o=lJ(),n=e.flatMap(i=>pJ(i.path,o));return{menuItems:fJ(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Yo();var US=c(xe(),1);ni();var IF=c(We(),1),AF=c(ro(),1);import{useEntityValidity as mJ}from"@spacepress-admin/admin-toolkit";function ib(){let{isEntityValid:e,documentChanges:t}=mJ(),o=(0,IF.useSelect)(i=>i(AF.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function WS(){let{isDirty:e}=ib();return(0,US.useEffect)(()=>{XV(e)},[e]),(0,US.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Xc=c(P(),1);import{unlock as gJ}from"@spacepress-admin/admin-toolkit";import{privateApis as hJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var GS=c(S(),1),{useRouterState:bJ}=gJ(hJ),xJ=150;function $S(){let{isLoading:e,isTransitioning:t}=bJ({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,Xc.useState)(0),[r,i]=(0,Xc.useState)(!1);return(0,Xc.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},xJ);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Xc.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,GS.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,GS.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}ni();wt();Ki();var qS=c(ro(),1),la=c(We(),1),NF=c(Vp(),1),zn=c(Ge(),1);et();var OF=c(Ph(),1),ii=c(P(),1);import{errorMessage as yJ,getNoticeFromSettledResults as wJ,saveDirtyEntitiesSettled as vJ,useBlocker as _J,useRouter as SJ}from"@spacepress-admin/admin-toolkit";var wn=c(S(),1),RJ={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function YS(){let e=SJ(),t=(0,la.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=ib(),{clearEntityRecordEdits:s}=(0,la.useDispatch)(qS.store),{createErrorNotice:l}=(0,la.useDispatch)(OF.store),d=(0,la.useSelect)(R=>i.some(E=>R(qS.store).isSavingEntityRecord(E.kind,E.name,E.key)),[i]),[p,f]=(0,ii.useState)(!1),u=(0,ii.useRef)(!1),h=(0,ii.useRef)(!1),g=(0,ii.useRef)(i),b=(0,ii.useRef)(n);b.current=n;let w=p||d||!!r?.saving,m=_J({shouldBlockFn:({current:R,next:E})=>b.current&&R.pathname!==E.pathname,withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,ii.useEffect)(()=>e.subscribe("onResolved",()=>{if(h.current){for(let R of g.current)R.key!==void 0&&s(R.kind,R.name,R.key);h.current=!1,g.current=[]}}),[s,e]);let x=o?(0,zn.__)("Save changes before leaving?","spacepress-admin"):(0,zn.__)("Fix errors before leaving?","spacepress-admin"),y=o?(0,zn.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,zn.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),k=(0,zn.__)("Discard changes","spacepress-admin"),v=o?(0,zn.__)("Save changes","spacepress-admin"):(0,zn.__)("Continue editing","spacepress-admin"),_=R=>void l(R,{...RJ,icon:(0,wn.jsx)(Ke,{icon:m0})}),C=()=>{h.current=!1,g.current=[],m.reset?.()};return m.status==="blocked"?(0,wn.jsx)(Jr.Root,{open:!0,title:x,onOpenChange:R=>{R||C()},children:(0,wn.jsxs)(Jr.Popup,{children:[(0,wn.jsxs)(Jr.Header,{children:[(0,wn.jsx)(Jr.Heading,{}),(0,wn.jsx)(Jr.CloseIcon,{})]}),(0,wn.jsx)("p",{children:y}),(0,wn.jsxs)(Jr.Footer,{children:[(0,wn.jsx)(go,{variant:"minimal",tone:"neutral",disabled:w,onClick:()=>{h.current=!0,g.current=[...i],(0,NF.doAction)("spAdmin.unsavedChangesDiscarded"),m.proceed()},children:k}),(0,wn.jsx)(go,{loading:o&&w,disabled:w,loadingAnnouncement:(0,zn.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){C();return}if(!u.current){u.current=!0,f(!0),h.current=!1,g.current=[];try{let R=await vJ({registry:t,dirtyEntityRecords:i});if(r?.dirty&&R.push(...await Promise.allSettled([r.save()])),R.every(M=>M.status==="fulfilled")){m.proceed();return}let E=wJ({results:R,messages:{error:(0,zn.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});E.kind==="error"&&_(E.message)}catch(R){_(yJ(R,(0,zn.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:v})]})]})}):null}var De=c(S(),1),see=(0,Et.lazy)(()=>import("@spacepress-admin/ai-agent")),aee=(0,Et.lazy)(()=>Promise.resolve().then(()=>(zB(),jB))),{Outlet:TR,useLoaderData:qB}=tee(iee),cee=.2,pl=(0,Et.createContext)("");function lee(e){let t=(0,Et.useRef)(!1),o=PR({select:h=>h.location.pathname}),n=qB({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=nee(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,Gn.useSelect)(h=>({labels:!l&&i?h(WB.store).getPostType(i)?.labels:void 0,menuItems:h(ke).getMenuItems()}),[l,i]),{fullTitle:f,leafTitle:u}=(0,Et.useMemo)(()=>{let h=l;!h&&i&&(h=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=Zh(o,p);if(h){let w=g?.label&&g.to!=="/"&&g.label!==h?g.label:void 0;return{fullTitle:UB(h,w,s),leafTitle:h}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let b=g.parent?p.find(w=>w.id===g.parent)?.label:void 0;return{fullTitle:UB(g.label,b,s),leafTitle:g.label}},[o,l,i,d,p,s]);(0,Et.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,Et.useEffect)(()=>{u&&KV(u)},[u]),(0,Et.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&ree(u,"assertive")},[u])}function dee(){let e=(0,Gn.useSelect)(m=>m(ke).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=QQ(),o=(0,Nb.useViewportMatch)("medium","<"),[n,r]=(0,Et.useState)(!1),i=(0,Ar.__unstableUseNavigateRegions)(),s=(0,Nb.useReducedMotion)(),l=PR({select:m=>String(m.matches.at(-1)?.routeId??"")}),d=PR({select:m=>m.location.pathname});lee(l),EF(),TF();let{createErrorNotice:p}=(0,Gn.useDispatch)(Ob.store);function f(m){p((0,dl.sprintf)((0,dl.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),m))}let{canvas:u}=qB({from:l})??{};(0,Et.useEffect)(()=>{r(!1)},[d,o]);let h=Bn(),g=u?.isPreview&&o&&!h;(0,Et.useEffect)(()=>{YV(d)},[d]),(0,Et.useEffect)(()=>{if(!e)return;let m=!0,x;return jS(),import("@spacepress-admin/ai-agent").then(({store:y})=>{m&&(x=y,(0,Gn.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>zS((0,Gn.select)(ke).getRoutes(),(0,Gn.select)(ke).getMenuItems())}))}).catch(()=>{}),()=>{m=!1,x&&(0,Gn.dispatch)(x).removeContextEntry("sitemap")}},[e]);let b=(0,De.jsx)(ze,{variant:"minimal",tone:"neutral",icon:O0,onClick:()=>r(!0),label:(0,dl.__)("Open sidebar","spacepress-admin"),size:"compact"}),w={type:"tween",duration:s?0:cee,ease:"easeOut"};return(0,De.jsx)(Ar.SlotFillProvider,{children:(0,De.jsxs)(oee,{children:[(0,De.jsxs)(Mb.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,De.jsx)($S,{}),(0,De.jsxs)(Mb.ThemeProvider,{color:t.sidebar,children:[o&&!h&&(0,De.jsx)(eee.SidebarToggleFill,{children:b}),(0,De.jsx)(WS,{}),(0,De.jsx)(YS,{}),(0,De.jsx)(GB.CommandMenu,{}),(0,De.jsx)(Ob.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,De.jsx)("div",{...i,ref:i.ref,className:q("spacepress-admin-layout",i.className,{"is-embedded":h,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,De.jsx)(Ar.__unstableAnimatePresence,{children:o&&n&&(0,De.jsx)(Ar.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:w,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:m=>{m.key==="Escape"&&r(!1)}})}),(0,De.jsx)(Ar.__unstableAnimatePresence,{children:o&&n&&!h&&(0,De.jsx)(Ar.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:w,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,De.jsx)(LS,{})})}),!o&&!h&&(0,De.jsx)(JQ,{ariaLabel:(0,dl.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,De.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,De.jsx)(LS,{})})}),(0,De.jsx)(pl.Provider,{value:"base",children:(0,De.jsx)(TR,{})}),(0,De.jsx)(pl.Provider,{value:"stage",children:(0,De.jsx)(TR,{})}),(0,De.jsx)(pl.Provider,{value:"inspector",children:(0,De.jsx)(TR,{})}),u&&(0,De.jsx)(Mb.ThemeProvider,{color:t.app,children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,De.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,De.jsx)("div",{className:q("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":g}),children:(0,De.jsx)(ri,{children:(0,De.jsx)(Et.Suspense,{fallback:null,children:(0,De.jsx)(aee,{currentRouteId:l})})})})]})})]})})]})]}),(0,De.jsx)($B.PluginArea,{onError:f}),e&&(0,De.jsx)(ri,{children:(0,De.jsx)(Et.Suspense,{fallback:null,children:(0,De.jsx)(see,{})})})]})})}var IR=dee;_R();ER();function YB(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Mp();ni();Op();var Xo=c(S(),1),{createRootRoute:gee,createRoute:KB,createRouter:hee,createLazyRoute:bee,createBrowserHistory:ej,useLoaderData:xee,parseHref:tj}=mee(pee),ul=e=>import(e);function OR({children:e,wrapperClassname:t}){let{themeColorSettings:o}=fee();return(0,Xo.jsx)(JB.ThemeProvider,{color:o.app,children:(0,Xo.jsx)("div",{className:q("spacepress-admin-layout__surface",t),children:(0,Xo.jsx)(ri,{children:e})})})}function yee(){let e=(0,DR.useContext)(pl);if(!e)return(0,Xo.jsx)(IR,{});if(e==="stage")return(0,Xo.jsx)(OR,{wrapperClassname:"is-stage",children:(0,Xo.jsx)(uee,{children:(0,Xo.jsx)($p,{children:(0,Xo.jsx)("h1",{children:(0,QB.__)("Route not found","spacepress-admin")})})})})}var AR=gee({component:IR,loader:async()=>{await Promise.all([(0,MR.resolveSelect)(NR.store).getEntityRecord("root","__unstableBase"),(0,MR.resolveSelect)(NR.store).getCurrentUser()])}});function XB(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=qp(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function wee(e,t){return function(){let{inspector:n}=xee({from:e})??{};switch((0,DR.useContext)(pl)){case"inspector":return t.inspector&&n?(0,Xo.jsx)(OR,{wrapperClassname:"is-inspector",children:(0,Xo.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,Xo.jsx)(OR,{wrapperClassname:"is-stage",children:(0,Xo.jsx)(t.stage,{})}):null}return null}}var ZB=({search:e})=>({search:e});function vee(e,t,o){return o?e.lazy(()=>ul(o).then(n=>bee(t)({component:wee(t,n)}))):e}var _ee=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?KB({getParentRoute:()=>AR,loaderDeps:ZB,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await ul(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await ul(n);if(s)return XB({...o,...s})(i)}}):KB({getParentRoute:()=>AR,loaderDeps:ZB,path:o.path,loader:XB(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return vee(r,o.path,o.content_module)});return AR.addChildren(t)};function oj(e){let t=ra();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),Gc(o)}function See(e){return ej({parseLocation:()=>{let t=new URL(window.location.href),o=PS(SS(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return tj(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of _S())n.set(r,i);return oj(`${window.location.pathname}?${n}`)}})}function Ree(){let e=Bn();return ej({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=PS(e?SS(t):t);return tj(o,window.history.state)},createHref:e?qV:oj})}function Cee(e){if(!ra())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,Kh(i),s),e.replace=(r,i,s)=>n(r,Kh(i),s),e}var nj=(e=[])=>{let t=_ee(e),{mountPath:o}=Ap(),n=YB(window.location.pathname,o)==="browser"?Ree():See(o),r=Cee(n);return hee({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:yee,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Mp();ni();Op();Yo();var rj=c(We(),1);Yo();var sj=c(S(),1);function ij(){let t=(0,rj.useSelect)(r=>r(ke).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,sj.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var fl=c(S(),1),{RouterProvider:Tee}=Eee(kee);cj.default.use(qR);function Pee(){let e=(0,Zo.useSelect)(o=>o(ke).getRoutes(),[]),t=(0,Db.useMemo)(()=>nj(e),[e]);return(0,fl.jsx)(Tee,{router:t})}async function Iee(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};eF(l),ZV(l),iF(l),e=await Promise.all(e.map(async p=>{if(p.route_module&&p.before_load){let{route:f}=await ul(p.route_module);return{...p,...f}}return p})),e.forEach((0,Zo.dispatch)(ke).registerRoute),t.forEach(p=>{(0,Zo.dispatch)(ke).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,Zo.dispatch)(ke).registerSiteHubHelpMenuItem(p.id,p)}),xV((0,Zo.dispatch)(ke).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let f=await ul(p);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${p}:`,f)}})),r?.dashboard_widget_types&&(0,Zo.dispatch)(ke).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Zo.dispatch)(ke).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Zo.dispatch)(ke).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,aj.createRoot)(s);return d.render((0,fl.jsxs)(Db.StrictMode,{children:[(0,fl.jsx)(Pee,{}),(0,fl.jsx)(ij,{})]})),()=>{d.unmount();for(let p of e)(0,Zo.dispatch)(ke).unregisterRoute(p.path);for(let p of t)(0,Zo.dispatch)(ke).unregisterMenuItem(p.id);for(let p of o)(0,Zo.dispatch)(ke).unregisterSiteHubHelpMenuItem(p.id)}}var Aee=Iee;var Mr=c(We(),1);Yo();function Mee(e,t){(0,Mr.dispatch)(ke).updateMenuItem(e,t)}function Nee(e){(0,Mr.dispatch)(ke).unregisterSiteHubHelpMenuItem(e)}function Oee(e){(0,Mr.dispatch)(ke).setNudges(e)}function Dee(e){(0,Mr.dispatch)(ke).registerDashboardNotice(e)}function Lee(e){(0,Mr.dispatch)(ke).unregisterDashboardNotice(e)}function Vee(e,t){(0,Mr.dispatch)(ke).updateDashboardNotice(e,t)}function Fee(e){(0,Mr.dispatch)(ke).registerModal(e)}function Hee(e){(0,Mr.dispatch)(ke).unregisterModal(e)}function Bee(e){(0,Mr.dispatch)(ke).setDashboardContext(e)}Yo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Mp();ni();export{zS as buildSitemapData,Aee as init,Bn as isEmbedded,jS as preloadSitemapData,Dee as registerDashboardNotice,Fee as registerModal,Bee as setDashboardContext,Oee as setNudges,Ap as siteConfig,ke as store,Lee as unregisterDashboardNotice,Hee as unregisterModal,Nee as unregisterSiteHubHelpMenuItem,Vee as updateDashboardNotice,Mee as updateMenuItem};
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
