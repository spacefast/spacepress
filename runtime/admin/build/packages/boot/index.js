import '__i18n__';
var yj=Object.create;var zb=Object.defineProperty;var wj=Object.getOwnPropertyDescriptor;var vj=Object.getOwnPropertyNames;var _j=Object.getPrototypeOf,Sj=Object.prototype.hasOwnProperty;var a=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ze=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),yt=(e,t)=>{for(var o in t)zb(e,o,{get:t[o],enumerable:!0})},Rj=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of vj(t))!Sj.call(e,r)&&r!==o&&zb(e,r,{get:()=>t[r],enumerable:!(n=wj(t,r))||n.enumerable});return e};var c=(e,t,o)=>(o=e!=null?yj(_j(e)):{},Rj(t||!e||!e.__esModule?zb(o,"default",{value:e,enumerable:!0}):o,e));var Xn=Ze((ite,UR)=>{"use strict";UR.exports=window.ReactDOM});var $R=Ze(Ub=>{"use strict";var WR=Xn();Ub.createRoot=WR.createRoot,Ub.hydrateRoot=WR.hydrateRoot;var ste});var gl=Ze((cte,GR)=>{"use strict";GR.exports=window.wp.apiFetch});var Zt=Ze((lte,qR)=>{"use strict";qR.exports=window.wp.coreData});var Ue=Ze((dte,YR)=>{"use strict";YR.exports=window.wp.data});var Wb=Ze((pte,KR)=>{"use strict";KR.exports=window.wp.url});function Jp(e){return e!=="attachment"&&!e.startsWith("wp_")}var $b=a(()=>{"use strict"});var P=Ze((gte,eC)=>{"use strict";eC.exports=window.React});var Sa=Ze((hte,tC)=>{"use strict";tC.exports=window.wp.theme});function oC(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=oC(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function Cj(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=oC(e))&&(n&&(n+=" "),n+=t);return n}var q,ye=a(()=>{"use strict";q=Cj});var $e=Ze((xte,nC)=>{"use strict";nC.exports=window.wp.i18n});function qe(e,t){let o=iC.useRef(rC);return o.current===rC&&(o.current=e(t)),o}var iC,rC,io=a(()=>{"use strict";"use client";iC=c(P(),1),rC={}});function ko(e,t,o,n){let r=qe(aC).current;return kj(r,e,t,o,n)&&cC(r,[e,t,o,n]),r.callback}function sC(e){let t=qe(aC).current;return Ej(t,e)&&cC(t,e),t.callback}function aC(){return{callback:null,cleanup:null,refs:[]}}function kj(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function Ej(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function cC(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var fs=a(()=>{"use strict";io()});function Ra(e){return Tj>=e}var lC,Tj,Qp=a(()=>{"use strict";lC=c(P(),1),Tj=parseInt(lC.version,10)});function Gb(e){if(!dC.isValidElement(e))return null;let t=e,o=t.props;return(Ra(19)?o?.ref:t.ref)??null}var dC,pC=a(()=>{"use strict";dC=c(P(),1);Qp()});function hl(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var qb=a(()=>{"use strict"});function Le(){}var tn,Ve,bt=a(()=>{"use strict";tn=Object.freeze([]),Ve=Object.freeze({})});function uC(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var fC=a(()=>{"use strict"});function mC(e,t){return typeof e=="function"?e(t):e}var gC=a(()=>{"use strict"});function hC(e,t){return typeof e=="function"?e(t):e}var bC=a(()=>{"use strict"});function ot(e,t,o,n,r){if(!o&&!n&&!r&&!e)return eu(t);let i=eu(e);return t&&(i=bl(i,t)),o&&(i=bl(i,o)),n&&(i=bl(i,n)),r&&(i=bl(i,r)),i}function yC(e){if(e.length===0)return xC;if(e.length===1)return eu(e[0]);let t=eu(e[0]);for(let o=1;o<e.length;o+=1)t=bl(t,e[o]);return t}function eu(e){return vC(e)?{...e(xC)}:Pj(e)}function bl(e,t){return vC(t)?t(e):Ij(e,t)}function Pj(e){let t={...e};for(let o in t){let n=t[o];wC(o,n)&&(t[o]=_C(n))}return t}function Ij(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=hl(e.style,n);break}case"className":{e[o]=Yb(e.className,n);break}default:wC(o,n)?e[o]=Nj(e[o],n):e[o]=n}}return e}function wC(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function vC(e){return typeof e=="function"}function Nj(e,t){return t?e?(...o)=>{let n=o[0];if(SC(n)){let i=n;xl(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:_C(t):e}function _C(e){return e&&((...t)=>{let o=t[0];return SC(o)&&xl(o),e(...t)})}function xl(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Yb(e,t){return t?e?t+" "+e:t:e}function SC(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var xC,RC=a(()=>{"use strict";qb();xC={}});var hi=a(()=>{"use strict";RC()});function ie(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=Dj(n));let r=Aj(t,o,n);if(o.enabled===!1)return null;let i=o.state??Ve;return Lj(e,n,r,i)}function Aj(e,t,o){let{className:n,style:r}=e,{state:i=Ve,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,f=p?mC(n,i):void 0,u=p?hC(r,i):void 0,g=p?uC(i,d):Ve,h=p&&l?Mj(l):void 0,b=p?hl(g,h)??{}:Ve;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=sC([b.ref,Gb(o),...s]):b.ref=ko(b.ref,Gb(o),s):ko(null,null)),p?(f!==void 0&&(b.className=Yb(b.className,f)),u!==void 0&&(b.style=hl(b.style,u)),b):Ve}function Mj(e){return Array.isArray(e)?yC(e):ot(void 0,e)}function Dj(e){if(e?.$$typeof!==Oj)return e;let t=bi.Children.toArray(e)[0];return bi.isValidElement(t)?t:e}function Lj(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=ot(o,t.props);return r.ref=o.ref,bi.cloneElement(t,r)}return Vj(e,o)}function Vj(e,t){return e==="button"?(0,Kb.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Kb.createElement)("img",{alt:"",...t,key:t.key}):bi.createElement(e,t)}var bi,Kb,Oj,Me=a(()=>{"use strict";bi=c(P(),1);fs();pC();qb();bt();fC();gC();bC();hi();Kb=c(P(),1);Oj=Symbol.for("react.lazy")});function Fj(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var Hj,Be,Vt=a(()=>{"use strict";Hj=Fj("https://base-ui.com/production-error","Base UI"),Be=Hj});var R=Ze((Wte,CC)=>{"use strict";CC.exports=window.ReactJSXRuntime});var Bj,yl,Xb=a(()=>{"use strict";Bj=c(P(),1),yl={...Bj}});function Y(e){let t=qe(zj).current;return t.next=e,jj(t.effect),t.trampoline}function zj(){let e={next:void 0,callback:Uj,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Uj(){}var Zb,jj,Ge=a(()=>{"use strict";"use client";Xb();io();Zb=yl.useInsertionEffect,jj=Zb&&Zb!==yl.useLayoutEffect?Zb:e=>e()});var kC,Wj,j,Ce=a(()=>{"use strict";"use client";kC=c(P(),1),Wj=()=>{},j=typeof document<"u"?kC.useLayoutEffect:Wj});function Ca(e){EC.useEffect(e,tn)}var EC,tu=a(()=>{"use strict";"use client";EC=c(P(),1);bt()});function bo(){let e=qe(on.create).current;return Ca(e.disposeEffect),e}var ou,eoe,Jb,nu,on,Zn=a(()=>{"use strict";"use client";io();tu();ou=null,eoe=globalThis.requestAnimationFrame,Jb=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},nu=new Jb,on=class e{static create(){return new e}static request(t){return nu.request(t)}static cancel(t){return nu.cancel(t)}currentId=ou;request(t){this.cancel(),this.currentId=nu.request(()=>{this.currentId=ou,t()})}cancel=()=>{this.currentId!==ou&&(nu.cancel(this.currentId),this.currentId=ou)};disposeEffect=()=>this.cancel}});function In(e){return e==null?e:"current"in e?e.current:e}var Qb=a(()=>{"use strict"});function ex(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var TC=a(()=>{"use strict"});var Pe={};yt(Pe,{endingStyle:()=>wl,startingStyle:()=>ms});var ms,wl,ru=a(()=>{"use strict";ms="data-starting-style",wl="data-ending-style"});function $j(e){if(!iu){let t=[];iu=t,queueMicrotask(()=>{iu=null,tx.flushSync(()=>{for(let o of t)o()})})}iu.push(e)}function ka(e,t=!1,o=!1){let n=bo();return Y((r,i=null)=>{n.cancel();let s=In(e);if(s==null)return;let l=s,d=()=>{if(!o){tx.flushSync(r);return}$j(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(ex(l).map(f=>f.finished.then(Le))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(ex(l).some(u=>u.pending||u.playState!=="finished")){p();return}d()})}if(t){let f=ms;if(!l.hasAttribute(f)){n.request(p);return}let u=new MutationObserver(()=>{l.hasAttribute(f)||(u.disconnect(),p())});u.observe(l,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}n.request(p)})}var tx,iu,su=a(()=>{"use strict";"use client";tx=c(Xn(),1);Zn();Ge();bt();Qb();TC();ru();iu=null});function Eo(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=Y(i),l=ka(n,o,r);PC.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var PC,xi=a(()=>{"use strict";"use client";PC=c(P(),1);Ge();su()});var Gj,qj,To,Pt=a(()=>{"use strict";ru();Gj={[ms]:""},qj={[wl]:""},To={transitionStatus(e){return e==="starting"?Gj:e==="ending"?qj:null}}});function Jn(e,t=!1,o=!1,n=!1){let[r,i]=ox.useState(e&&t?"idle":void 0),[s,l]=ox.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),j(()=>{if(!e&&s&&r!=="ending"&&o){let d=on.request(()=>{i("ending")});return()=>{on.cancel(d)}}},[e,s,r,o]),j(()=>{if(!e||t||r===void 0)return;let d=on.request(()=>{i(void 0)});return()=>{on.cancel(d)}},[t,e,r]),j(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=on.request(()=>{i("idle")});return()=>{on.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var ox,Ea=a(()=>{"use strict";"use client";ox=c(P(),1);Ce();Zn()});var Ta=a(()=>{"use strict";bt()});function nt(){let e=qe(xo.create).current;return Ca(e.disposeEffect),e}var vl,xo,so=a(()=>{"use strict";"use client";io();tu();vl=0,xo=class e{static create(){return new e}currentId=vl;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=vl,o()},t)}isStarted(){return this.currentId!==vl}clear=()=>{this.currentId!==vl&&(clearTimeout(this.currentId),this.currentId=vl)};disposeEffect=()=>this.clear}});var IC=a(()=>{"use strict"});var Soe,Roe,NC=a(()=>{"use strict";Pt();Soe=Pe.startingStyle,Roe=Pe.endingStyle});var AC=a(()=>{"use strict";IC();NC()});var xe=Ze((koe,MC)=>{"use strict";MC.exports=window.wp.element});function rx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Zj(document)),e.__wpStyleRuntime}function Xj(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${nx}]`))if(o.getAttribute(nx)===t)return!0;return!1}function OC(e,t,o){if(!e.head)return;let n=rx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Xj(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(nx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Zj(e){let t=rx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)OC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Jj(e,t){let o=rx();o.styles.set(e,t);for(let n of o.documents.keys())OC(n,e,t)}var nx,ao,Or=a(()=>{"use strict";nx="data-wp-hash";typeof process>"u",Jj("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");ao={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function sx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ez(document)),e.__wpStyleRuntime}function Qj(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${ix}]`))if(o.getAttribute(ix)===t)return!0;return!1}function DC(e,t,o){if(!e.head)return;let n=sx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Qj(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ix,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function ez(e){let t=sx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)DC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function tz(e,t){let o=sx();o.styles.set(e,t);for(let n of o.documents.keys())DC(n,e,t)}var ix,Ft,Qn=a(()=>{"use strict";ix="data-wp-hash";typeof process>"u",tz("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');Ft={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function hs({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=gs.useRef(e!==void 0),[i,s]=gs.useState(()=>t),l=r&&e!==void 0?e:i,d=gs.useCallback(p=>{r||s(p)},[]);return[l,d]}var gs,au=a(()=>{"use strict";"use client";gs=c(P(),1)});function LC(){return cu.useContext(ax)}var cu,ax,cx=a(()=>{"use strict";"use client";cu=c(P(),1),ax=cu.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function lu(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=Y(r),[,s]=Dr.useState(0),l=qe(nz).current,d=qe(oz).current,p=Dr.useRef(0),f=Dr.useRef(!0),u=Dr.useRef(null),g=Dr.useRef(null),h=Y(()=>{f.current||(f.current=!0,s(_=>_+1))}),b=Y((_,S)=>{d.set(_,S),h()}),v=Y(_=>{d.delete(_),h()}),m=Y(_=>{let S=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(k=>{S.set(k.element,{...k.registration.metadata??{},index:k.index}),o.current[k.index]=k.element,n&&(n.current[k.index]=k.registration.label!==void 0?k.registration.label:k.registration.textRef?.current?.textContent??k.element.textContent)}),p.current=o.current.length,S});function x(_){if(g.current?.disconnect(),g.current=null,typeof MutationObserver!="function"||_.length<2)return;let S=new MutationObserver(E=>{if(!sz(E))return;let N=null;for(let O of _)if(O.isConnected){if(N&&FC(N,O)>0){S.disconnect(),h();return}N=O}});g.current=S;let k=new Set;for(let E=1;E<_.length;E+=1){let N=iz(_[E-1],_[E]);N&&k.add(N)}k.forEach(E=>S.observe(E,{childList:!0}))}let y=Y(()=>{let[_,S]=rz(d),k=m(_),E=u.current,N=!E||E.length!==_.length||_.some((O,M)=>{let W=E[M];return O.index!==W.index||O.element!==W.element||O.registration.index!==W.registration.index||O.registration.metadata!==W.registration.metadata});x(S),u.current=_,f.current=!1,N&&(l.forEach(O=>O(k)),i(k))});j(()=>(!f.current&&u.current&&m(u.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,m]),j(()=>{f.current&&y()}),j(()=>()=>{g.current?.disconnect(),f.current=!0},[]);let C=Y(_=>(l.add(_),()=>{l.delete(_)})),w=Dr.useMemo(()=>({register:b,unregister:v,subscribeMapChange:C,nextIndexRef:p}),[b,v,C,p]);return(0,VC.jsx)(ax.Provider,{value:w,children:t})}function oz(){return new Map}function nz(){return new Set}function rz(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>FC(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function iz(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function sz(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function FC(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Dr,VC,lx=a(()=>{"use strict";"use client";Dr=c(P(),1);io();Ge();Ce();cx();VC=c(R(),1)});function pu(){let[,e]=du.useState({});return du.useCallback(()=>{e({})},[])}var du,dx=a(()=>{"use strict";"use client";du=c(P(),1)});function az(e,t="mui"){let o=uu.useRef(void 0),n=pu(),r=e??o.current;return uu.useEffect(()=>{o.current==null&&(HC+=1,o.current=`${t}-${HC}`,e==null&&n())},[e,t,n]),r}function yi(e,t){if(BC!==void 0){let o=BC();return e??(t?`${t}-${o}`:o)}return az(e,t)}var uu,HC,BC,_l=a(()=>{"use strict";"use client";uu=c(P(),1);Xb();dx();HC=0;BC=yl.useId});function at(e){return yi(e,"base-ui")}var Po=a(()=>{"use strict";"use client";_l()});function ue(e,t,o,n){let r=!1,i=!1,s=n??Ve;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ut=a(()=>{"use strict";bt()});var te={};yt(te,{cancelOpen:()=>Lz,chipRemovePress:()=>bz,clearPress:()=>hz,closePress:()=>mz,closeWatcher:()=>Tz,decrementPress:()=>wz,disabled:()=>Fz,drag:()=>Az,escapeKey:()=>Ez,focusOut:()=>kz,imperativeAction:()=>jz,incrementPress:()=>yz,initial:()=>Bz,inputBlur:()=>Sz,inputChange:()=>vz,inputClear:()=>_z,inputPaste:()=>Rz,inputPress:()=>Cz,itemPress:()=>fz,keyboard:()=>Iz,linkPress:()=>gz,listNavigation:()=>Pz,missing:()=>Hz,none:()=>cz,outsidePress:()=>uz,pointer:()=>Nz,popupClose:()=>Dz,scrub:()=>Oz,siblingOpen:()=>Vz,swipe:()=>zz,trackPress:()=>xz,triggerFocus:()=>pz,triggerHover:()=>dz,triggerPress:()=>lz,wheel:()=>Mz,windowResize:()=>Uz});var cz,lz,dz,pz,uz,fz,mz,gz,hz,bz,xz,yz,wz,vz,_z,Sz,Rz,Cz,kz,Ez,Tz,Pz,Iz,Nz,Az,Mz,Oz,Dz,Lz,Vz,Fz,Hz,Bz,jz,zz,Uz,jC=a(()=>{"use strict";cz="none",lz="trigger-press",dz="trigger-hover",pz="trigger-focus",uz="outside-press",fz="item-press",mz="close-press",gz="link-press",hz="clear-press",bz="chip-remove-press",xz="track-press",yz="increment-press",wz="decrement-press",vz="input-change",_z="input-clear",Sz="input-blur",Rz="input-paste",Cz="input-press",kz="focus-out",Ez="escape-key",Tz="close-watcher",Pz="list-navigation",Iz="keyboard",Nz="pointer",Az="drag",Mz="wheel",Oz="scrub",Dz="popup-close",Lz="cancel-open",Vz="sibling-open",Fz="disabled",Hz="missing",Bz="initial",jz="imperative-action",zz="swipe",Uz="window-resize"});var ft=a(()=>{"use strict";jC()});function zC(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=LC(),f=bs.useRef(-1),[u,g]=bs.useState(i==null&&t?()=>{if(f.current===-1){let m=p.current;p.current+=1,f.current=m}return f.current}:-1),h=i??u,b=bs.useRef(null),v=bs.useCallback(m=>{let x=b.current;x&&l(x),b.current=m,m&&s(m,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return j(()=>{if(i==null)return d(m=>{let x=b.current?m.get(b.current)?.index:null;x!=null&&g(x)})},[i,d]),{ref:v,index:h}}var bs,UC=a(()=>{"use strict";"use client";bs=c(P(),1);Ce();cx()});var Koe,Xoe,WC=a(()=>{"use strict";Pt();Koe=Pe.startingStyle,Xoe=Pe.endingStyle});var $C=a(()=>{"use strict"});var GC=a(()=>{"use strict"});function fu(){return typeof window<"u"}function It(e){return mu(e)?(e.nodeName||"").toLowerCase():"#document"}function Fe(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function tr(e){var t;return(t=(mu(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function mu(e){return fu()?e instanceof Node||e instanceof Fe(e).Node:!1}function Ee(e){return fu()?e instanceof Element||e instanceof Fe(e).Element:!1}function Oe(e){return fu()?e instanceof HTMLElement||e instanceof Fe(e).HTMLElement:!1}function Bo(e){return!fu()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Fe(e).ShadowRoot}function ys(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Ht(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function qC(e){return/^(table|td|th)$/.test(It(e))}function Sl(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function gu(e){let t=Ee(e)?Ht(e):e;return xs(t.transform)||xs(t.translate)||xs(t.scale)||xs(t.rotate)||xs(t.perspective)||!hu()&&(xs(t.backdropFilter)||xs(t.filter))||qz.test(t.willChange||"")||Yz.test(t.contain||"")}function YC(e){let t=er(e);for(;Oe(t)&&!or(t);){if(gu(t))return t;if(Sl(t))return null;t=er(t)}return null}function hu(){return px==null&&(px=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),px}function or(e){return/^(html|body|#document)$/.test(It(e))}function Ht(e){return Fe(e).getComputedStyle(e)}function Rl(e){return Ee(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function er(e){if(It(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Bo(e)&&e.host||tr(e);return Bo(t)?t.host:t}function KC(e){let t=er(e);return or(t)?(e.ownerDocument||e).body:Oe(t)&&ys(t)?t:KC(t)}function wi(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=KC(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Fe(r);if(i){let l=bu(s);return t.concat(s,s.visualViewport||[],ys(r)?r:[],l&&o?wi(l):[])}else return t.concat(r,wi(r,[],o))}function bu(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var qz,Yz,xs,px,ct=a(()=>{"use strict";qz=/transform|translate|scale|rotate|perspective|filter/,Yz=/paint|layout|strict|content/,xs=e=>!!e&&e!=="none"});function XC(e=!1){let t=xu.useContext(ux);if(t===void 0&&!e)throw new Error(Be(16));return t}var xu,ux,fx=a(()=>{"use strict";"use client";Vt();xu=c(P(),1),ux=xu.createContext(void 0)});function JC(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:ZC.useMemo(()=>{let p={onKeyDown(f){o&&t&&f.key!=="Tab"&&f.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var ZC,QC=a(()=>{"use strict";"use client";ZC=c(P(),1)});function ve(e){return e?.ownerDocument||document}var Bt=a(()=>{"use strict";ct()});function Pa(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(Fe(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var mx=a(()=>{"use strict";Bt()});function jo(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=Ia.useRef(null),l=XC(!0),d=i??l!==void 0,{props:p}=JC({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),f=Ia.useCallback(()=>{let h=s.current;gx(h)&&d&&t&&p.disabled===void 0&&h.disabled&&(h.disabled=!1)},[t,p.disabled,d]);j(f,[f]);let u=Ia.useCallback((h={})=>{let{onClick:b,onMouseDown:v,onKeyUp:m,onKeyDown:x,onPointerDown:y,...C}=h;return ot({onClick(w){if(t){w.preventDefault();return}b?.(w)},onMouseDown(w){t||v?.(w)},onKeyDown(w){if(t||(xl(w),x?.(w),w.baseUIHandlerPrevented))return;let _=w.target===w.currentTarget,S=w.currentTarget,k=gx(S),E=!r&&Kz(S),N=_&&(r?k:!E),O=w.key==="Enter",M=w.key===" ",W=S.getAttribute("role"),A=W?.startsWith("menuitem")||W==="option"||W==="gridcell";if(_&&d&&M){if(w.defaultPrevented&&A)return;w.preventDefault(),(!r||k)&&(w.preventBaseUIHandler(),Pa(S,w));return}if(!N||r||!M&&!O){_&&E&&M&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),O&&(w.preventBaseUIHandler(),Pa(S,w)))},onKeyUp(w){if(!t){if(xl(w),m?.(w),w.target===w.currentTarget&&r&&d&&gx(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!d&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),Pa(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}y?.(w)}},r?{type:"button"}:{role:"button"},p,C)},[t,p,d,r]),g=Y(h=>{s.current=h,f()});return{getButtonProps:u,buttonRef:g}}function gx(e){return Oe(e)&&e.tagName==="BUTTON"}function Kz(e){return Oe(e)&&e.tagName==="A"&&!!e.href}var Ia,yu=a(()=>{"use strict";"use client";Ia=c(P(),1);ct();Ge();Ce();hi();fx();QC();mx()});var Cl=a(()=>{"use strict";yu()});function _e(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var nr=a(()=>{"use strict"});function Je(e){let t=qe(Xz,e).current;return t.next=e,j(t.effect),t}function Xz(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var vi=a(()=>{"use strict";"use client";Ce();io()});var ek=a(()=>{"use strict"});var tk=a(()=>{"use strict"});var ok=a(()=>{"use strict"});var nk=a(()=>{"use strict"});var rk=a(()=>{"use strict"});var wne,vne,ik=a(()=>{"use strict";Pt();wne=Pe.startingStyle,vne=Pe.endingStyle});var sk=a(()=>{"use strict";tk();ok();GC();nk();rk();ek();ik()});function nU(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var rU,iU,ak,ws,vs,wu=a(()=>{"use strict";({userAgent:rU,platform:iU,maxTouchPoints:ak}=nU()),ws=rU.toLowerCase(),vs=iU.toLowerCase()});var xx={};yt(xx,{android:()=>lk,apple:()=>bx,ios:()=>hx,linux:()=>aU,mac:()=>dk,windows:()=>sU});var hx,ck,lk,dk,sU,aU,bx,yx=a(()=>{"use strict";wu();hx=/^i(os$|p)/.test(vs)||vs==="macintel"&&ak>1,ck="android",lk=vs===ck||ws.includes(ck),dk=!hx&&vs.startsWith("mac"),sU=vs.startsWith("win"),aU=!lk&&/^(linux|chrome os)/.test(vs),bx=dk||hx});var vx={};yt(vx,{blink:()=>lU,gecko:()=>cU,webkit:()=>wx});var wx,cU,lU,pk=a(()=>{"use strict";wu();wx=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),cU=!wx&&ws.includes("firefox"),lU=!wx&&ws.includes("chrom")});var _x={};yt(_x,{voiceOver:()=>dU});var dU,uk=a(()=>{"use strict";yx();dU=bx});var Sx={};yt(Sx,{jsdom:()=>pU});var pU,fk=a(()=>{"use strict";wu();pU=/jsdom|happydom/.test(ws)});var Rx={};yt(Rx,{iOS:()=>uU});var uU,mk=a(()=>{"use strict";uU="@supports (-webkit-touch-callout: none)"});var Qe={};yt(Qe,{engine:()=>vx,env:()=>Sx,mediaQuery:()=>Rx,os:()=>xx,screenReader:()=>_x});var gk=a(()=>{"use strict";yx();pk();uk();fk();mk()});var nn=a(()=>{"use strict";gk()});function vu(e,t){return ys(e)?e:t}function yk(e,t,o){return/hidden|clip/.test(e.getComputedStyle(vu(t,o)).overflowY)}function fU(e){if(typeof document>"u")return!1;let t=ve(e);return Fe(t).innerWidth-t.documentElement.clientWidth>0}function mU(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=ve(e),n=o.documentElement,r=o.body,i=vu(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function gU(e){let t=ve(e),o=t.documentElement,n=t.body,r=vu(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function hU(e){let t=ve(e),o=t.documentElement,n=t.body,r=Fe(o),i=0,s=0,l=!1,d=on.create();if(Qe.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let h=r.getComputedStyle(o),b=r.getComputedStyle(n),x=(h.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,hk={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},xk=o.style.scrollBehavior,bk={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let y=o.scrollHeight>o.clientHeight,C=o.scrollWidth>o.clientWidth,w=h.overflowY==="scroll"||b.overflowY==="scroll",_=h.overflowX==="scroll"||b.overflowX==="scroll",S=Math.max(0,r.innerWidth-n.clientWidth),k=Math.max(0,r.innerHeight-n.clientHeight),E=parseFloat(b.marginTop)+parseFloat(b.marginBottom),N=parseFloat(b.marginLeft)+parseFloat(b.marginRight),O=vu(o,n);if(l=mU(e),l){o.style.scrollbarGutter=x,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||w)&&(o.style.overflowY="scroll"),(C||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:E||k?`calc(100dvh - ${E+k}px)`:"100dvh",width:N||S?`calc(100vw - ${N+S}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function f(){Object.assign(o.style,hk),Object.assign(n.style,bk),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=xk)}function u(){f(),d.request(p)}p();let g=_e(r,"resize",u);return()=>{d.cancel(),f(),typeof r.removeEventListener=="function"&&g()}}function _u(e=!0,t=null){j(()=>{if(e)return bU.acquire(t)},[e,t])}var hk,bk,xk,Cx,bU,kx=a(()=>{"use strict";"use client";ct();nr();nn();Bt();Ce();so();Zn();hk={},bk={},xk="";Cx=class{lockCount=0;restore=null;timeoutLock=xo.create();timeoutUnlock=xo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=ve(t),n=o.documentElement,r=o.body,i=Fe(n);if(yk(i,n,r)){let l=new i.MutationObserver(()=>{yk(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=Qe.os.ios||!fU(t);this.restore=s?gU(t):hU(t)}},bU=new Cx});function Io(e){e.preventDefault(),e.stopPropagation()}function wk(e){return"nativeEvent"in e}function rr(e){return e.pointerType===""&&e.isTrusted?!0:Qe.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Na(e){return Qe.env.jsdom?!1:!Qe.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(Qe.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function zo(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function vk(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var rn=a(()=>{"use strict";nn()});function jt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Bo(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function Nn(e,t){let o=e;for(;o;){if(Ee(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Bo(o)?o.host:null)}return null}function Ye(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var _k=a(()=>{"use strict";ct()});var kl,Ex,El,Tl,Tx,Su,Ru=a(()=>{"use strict";kl="data-base-ui-focusable",Ex="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",El="ArrowLeft",Tl="ArrowRight",Tx="ArrowUp",Su="ArrowDown"});var T={};yt(T,{align:()=>vU,anchorHidden:()=>Nx,closed:()=>Ix,endingStyle:()=>yU,open:()=>Px,side:()=>wU,startingStyle:()=>xU});var Px,Ix,xU,yU,Nx,wU,vU,Sk=a(()=>{"use strict";ru();Px="data-open",Ix="data-closed",xU=ms,yU=wl,Nx="data-anchor-hidden",wU="data-side",vU="data-align"});var Ne={};yt(Ne,{popupOpen:()=>Cu,pressed:()=>Ax});var Cu,Ax,Rk=a(()=>{"use strict";Cu="data-popup-open",Ax="data-pressed"});var _U,SU,RU,CU,kU,Aa,Ck,An,Ma,fe=a(()=>{"use strict";Pt();Sk();Rk();_U={[Cu]:""},SU={[Cu]:"",[Ax]:""},RU={[Px]:""},CU={[Ix]:""},kU={[Nx]:""},Aa={open(e){return e?_U:null}},Ck={open(e){return e?SU:null}},An={open(e){return e?RU:CU},anchorHidden(e){return e?kU:null}},Ma={...An,...To}});var $ne,Pl,ku=a(()=>{"use strict";fe();$ne=Ne.popupOpen,Pl="data-trigger-disabled"});function _i(e,t){if(!Ee(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Pl);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(Pl);return!1}function Eu(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function kk(e){return e.matches("html,body")}function Lr(e){return Oe(e)&&e.matches(Ex)}function Ox(e){return Nn(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Ex}`)!=null}function Il(e){return e?e.getAttribute("role")==="combobox"&&Lr(e):!1}function Ek(e){if(!e||Qe.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function _s(e){return e?e.hasAttribute(kl)?e:e.querySelector(`[${kl}]`)||e:null}var yo=a(()=>{"use strict";ct();nn();_k();Ru();ku()});function EU(e,t){return t!=null&&!zo(t)?0:typeof e=="function"?e():e}function Mn(e,t,o){let n=EU(e,o);return typeof n=="number"?n:n?.[t]}function Dx(e){return typeof e=="function"?e():e}function Tu(e,t){return t||e==="click"||e==="mousedown"}function Tk(e){return e?.includes("mouse")&&e!=="mousedown"}var Nl=a(()=>{"use strict";rn();yo()});function TU(e,t){e.current=t.current}function Lx(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=wo.useRef(o),i=wo.useRef(o),s=wo.useRef(null),l=wo.useRef(null),d=nt();return j(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:Mn(r.current,"open"),close:Mn(o,"close")}},[o,s,r,i]),(0,Pk.jsx)(Ik.Provider,{value:wo.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function Vx(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=wo.useContext(Ik),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:f,timeout:u}=r,[g,h]=wo.useState(!1),b=wo.useRef(o);return j(()=>{b.current=o},[o]),j(()=>{function v(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,u.clear()}if(i.current&&!o&&i.current===n){if(h(!1),l){let m=n;return u.start(l,()=>{e.select("open")||i.current&&i.current!==m||v()}),()=>{(b.current||i.current!==m)&&u.clear()}}v()}},[o,n,i,s,l,d,p,u,e]),j(()=>{if(!o)return;let v=p.current,m=i.current;u.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:h},i.current=n,s.current={open:0,close:Mn(d.current,"close")},m!==null&&m!==n?(h(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,ue(te.none))):(h(!1),v?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,u]),j(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,TU(s,d),u.clear()}},[p,i,s,n,d,u]),wo.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:g}),[i,f,s,g])}var wo,Pk,Ik,Nk=a(()=>{"use strict";"use client";wo=c(P(),1);so();Ce();Nl();ut();ft();Pk=c(R(),1),Ik=wo.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new xo,currentIdRef:{current:null},currentContextRef:{current:null}})});function co(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Ss=a(()=>{"use strict"});var Ak,Oa,Pu,Iu=a(()=>{"use strict";Ak={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Oa={...Ak,position:"fixed",margin:0,top:0,left:0},Pu={...Ak,position:"absolute"}});var Nu,Mk,Da,Fx=a(()=>{"use strict";"use client";Nu=c(P(),1);Ce();nn();Iu();Mk=c(R(),1),Da=Nu.forwardRef(function(t,o){let[n,r]=Nu.useState();return j(()=>{Qe.screenReader.voiceOver&&Qe.engine.webkit&&r("button")},[]),(0,Mk.jsx)("span",{...t,ref:o,style:Oa,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function Mu(e,t,o){return On(e,Si(t,o))}function sr(e,t){return typeof e=="function"?e(t):e}function Jt(e){return e.split("-")[0]}function Uo(e){return e.split("-")[1]}function Ou(e){return e==="x"?"y":"x"}function Ol(e){return e==="y"?"height":"width"}function No(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Dl(e){return Ou(No(e))}function Lk(e,t,o){o===void 0&&(o=!1);let n=Uo(e),r=Dl(e),i=Ol(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Al(s)),[s,Al(s)]}function Vk(e){let t=Al(e);return[Au(e),t,Au(t)]}function Au(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function AU(e,t,o){switch(e){case"top":case"bottom":return o?t?Dk:Ok:t?Ok:Dk;case"left":case"right":return t?IU:NU;default:return[]}}function Fk(e,t,o,n){let r=Uo(e),i=AU(Jt(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Au)))),i}function Al(e){let t=Jt(e);return PU[t]+e.slice(t.length)}function MU(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function Du(e){return typeof e!="number"?MU(e):{top:e,right:e,bottom:e,left:e}}function Vr(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var Si,On,Ri,Ml,ir,PU,Ok,Dk,IU,NU,Fr=a(()=>{"use strict";Si=Math.min,On=Math.max,Ri=Math.round,Ml=Math.floor,ir=e=>({x:e,y:e}),PU={left:"right",right:"left",bottom:"top",top:"bottom"};Ok=["left","right"],Dk=["right","left"],IU=["top","bottom"],NU=["bottom","top"]});function Hr(e,t){return t<0||t>=e.length}function Rs(e,t){return Ci(e.current,{disabledIndices:t})}function La(e,t){return Ci(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function Hk(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>Ci(e,{startingIndex:t,decrement:n,disabledIndices:s}),f,u=!1;if(!r)f=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let g=n?-1:e.length;i&&t!==g?f=-1:(f=n?d:l,u=!0)}else f=p();return{index:Hr(e,f)?-1:f,wrapped:u}}function Ci(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&Br(e,i,n));return i}function Br(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!Cs(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function OU(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Cs(e,t=e?Ht(e):null){return!e||!e.isConnected||!t||OU(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Va=a(()=>{"use strict";ct()});function LU(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Bo(o)?o.host:null}function Bx(e){for(let t of Array.from(e.children))if(It(t)==="summary")return t;return null}function VU(e,t){let o=Bx(t);return!!o&&(e===o||de(o,e))}function Bk(e){let t=e?It(e):"";return e!=null&&e.matches(DU)&&(t!=="summary"||e.parentElement!=null&&It(e.parentElement)==="details"&&Bx(e.parentElement)===e)&&(t!=="details"||Bx(e)==null)&&(t!=="input"||e.type!=="hidden")}function jk(e){if(!Bk(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=LU(t)){let o=t!==e,n=It(t)==="slot";if(t.hasAttribute("inert")||o&&It(t)==="details"&&!t.open&&!VU(e,t)||t.hasAttribute("hidden")||!n&&!FU(t,o))return!1}return!0}function FU(e,t){let o=Ht(e);return t?o.display!=="none":Cs(e,o)}function zk(e){let t=e.tabIndex;if(t<0){let o=It(e);if(o==="details"||o==="audio"||o==="video"||Oe(e)&&e.isContentEditable)return 0}return t}function Hx(e){if(It(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function HU(e,t){let o=Hx(e);if(!o)return!0;let n=t.find(r=>{let i=Hx(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=Hx(r);return i?.name===o.name&&i.form===o.form})===o}function Uk(e){if(Oe(e)&&It(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Oe(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function Wk(e,t){Uk(e).forEach(o=>{Bk(o)&&t.push(o),Wk(o,t)})}function $k(e,t,o){Uk(e).forEach(n=>{Oe(n)&&n.matches(t)&&o.push(n),$k(n,t,o)})}function Lu(e){return jk(e)&&zk(e)>=0}function jx(e){let t=[];return Wk(e,t),t.filter(jk)}function Ll(e){let t=jx(e);return t.filter(o=>zk(o)>=0&&HU(o,t))}function Gk(e,t){let o=Ll(e),n=o.length;if(n===0)return;let r=jt(ve(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function Vu(e){return Gk(ve(e).body,1)||e}function Fu(e){return Gk(ve(e).body,-1)||e}function ks(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function qk(e){Ll(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function zx(e){let t=[];$k(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var DU,Hu=a(()=>{"use strict";ct();Bt();yo();Va();DU='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function sn(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...sn(e,r.id,o)])}function Ux(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var Fa=a(()=>{"use strict"});function ar(e){return`data-base-ui-${e}`}var Vl=a(()=>{"use strict"});function Ha(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(Bu);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Le;let s=requestAnimationFrame(i);return Bu=s,()=>{Bu===s&&(cancelAnimationFrame(s),Bu=0)}}var Bu,Wx=a(()=>{"use strict";bt();Bu=0});function Jk(e){return e?Bo(e)?e.host:Jk(e.parentNode):null}function BU(e,t,o,{mark:n=!0}){let r=Kk(t,e),i=n?Zk(t,Xk(r),new Set(r)):[],s=[],l=[];if(o){let d=Kk(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);Zk(t,Xk(p),new Set(p)).forEach(u=>{let g=u.getAttribute("aria-hidden"),h=g!==null&&g!=="false",b=(Fl.get(u)||0)+1;Fl.set(u,b),s.push(u),b===1&&h&&ju.add(u),h||u.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(Hl.get(d)||0)+1;Hl.set(d,p),l.push(d),p===1&&d.setAttribute(Yk,"")}),$x+=1,()=>{s.forEach(d=>{let p=(Fl.get(d)||0)-1;Fl.set(d,p),p||(ju.has(d)||d.removeAttribute("aria-hidden"),ju.delete(d))}),n&&l.forEach(d=>{let p=(Hl.get(d)||0)-1;Hl.set(d,p),p||d.removeAttribute(Yk)}),$x-=1,$x||(Fl=new WeakMap,ju=new WeakSet,Hl=new WeakMap)}}function Gx(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=ve(e[0]).body;return BU(e,r,o,{mark:n})}var Yk,Fl,ju,Hl,$x,Kk,Xk,Zk,Qk=a(()=>{"use strict";ct();Bt();Yk="data-base-ui-inert",Fl=new WeakMap,ju=new WeakSet,Hl=new WeakMap,$x=0;Kk=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=Jk(o);return e.contains(n)?n:null}).filter(o=>o!=null),Xk=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},Zk=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{It(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var eE,zu,jU,zU,Ere,Tre,tE,oE,nE,Es=a(()=>{"use strict";eE={style:{transition:"none"}},zu="data-base-ui-click-trigger",jU="data-base-ui-swipe-ignore",zU="data-swipe-ignore",Ere=`[${jU}]`,Tre=`[${zU}]`,tE={fallbackAxisSide:"none"},oE={fallbackAxisSide:"end"},nE={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Uu(e={}){let{ref:t,container:o,componentProps:n=Ve,elementProps:r}=e,i=yi(),l=Yx()?.portalNode,[d,p]=mt.useState(null),[f,u]=mt.useState(null),g=Y(m=>{m!==null&&u(m)}),h=mt.useRef(null);j(()=>{if(o===null){h.current&&(h.current=null,u(null),p(null));return}let m=(o&&(mu(o)?o:o.current))??l??document.body;if(m==null){h.current&&(h.current=null,u(null),p(null));return}h.current!==m&&(h.current=m,u(null),p(m))},[o,l]);let b=ie("div",n,{ref:[t,g],props:[{id:i,[UU]:""},r]}),v=d&&b?qx.createPortal(b,d):null;return{node:f,nodeId:mt.isValidElement(b)?b.props.id:void 0,subtree:v}}var mt,qx,Ts,rE,Yx,UU,Bl,Wu=a(()=>{"use strict";"use client";mt=c(P(),1),qx=c(Xn(),1);ct();nr();Ss();_l();Ce();Ge();bt();Fx();Hu();ut();ft();Vl();Me();Es();Ts=c(R(),1),rE=mt.createContext(null),Yx=()=>mt.useContext(rE),UU=ar("portal");Bl=mt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:f,nodeId:u,subtree:g}=Uu({container:l,ref:o,componentProps:t,elementProps:p}),h=mt.useRef(null),b=mt.useRef(null),v=mt.useRef(null),m=mt.useRef(null),[x,y]=mt.useState(null),C=mt.useRef(!1),w=x?.modal,_=x?.open,S=!!x&&!x.modal&&x.open&&!!f;mt.useEffect(()=>{if(!f||w)return;function E(N){f&&N.relatedTarget&&ks(N)&&(N.type==="focusin"?C.current&&(zx(f),C.current=!1):(qk(f),C.current=!0))}return co(_e(f,"focusin",E,!0),_e(f,"focusout",E,!0))},[f,w]),j(()=>{!f||_!==!0||!C.current||(zx(f),C.current=!1)},[_,f]);let k=mt.useMemo(()=>({beforeOutsideRef:h,afterOutsideRef:b,beforeInsideRef:v,afterInsideRef:m,portalNode:f,setFocusManagerState:y}),[f]);return(0,Ts.jsxs)(mt.Fragment,{children:[g,(0,Ts.jsxs)(rE.Provider,{value:k,children:[S&&f&&(0,Ts.jsx)(Da,{"data-type":"outside",ref:h,onFocus:E=>{if(ks(E,f))v.current?.focus();else{let N=x?x.domReference:null;Fu(N)?.focus()}}}),S&&f&&(0,Ts.jsx)("span",{role:d,"aria-owns":u,style:nE}),f&&qx.createPortal(s,f),S&&f&&(0,Ts.jsx)(Da,{"data-type":"outside",ref:b,onFocus:E=>{if(ks(E,f))m.current?.focus();else{let N=x?x.domReference:null;Vu(N)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ue(te.focusOut,E.nativeEvent))}}})]})]})})});function iE(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var sE=a(()=>{"use strict"});var Ps,WU,$U,GU,ki,an,jr=a(()=>{"use strict";"use client";Ps=c(P(),1),WU=c(R(),1),$U=Ps.createContext(null),GU=Ps.createContext(null),ki=()=>Ps.useContext($U)?.id||null,an=e=>{let t=Ps.useContext(GU);return e??t}});function qU(e,t){let o=Fe(Ye(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(rr(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function Kx(){Ei=Ei.filter(e=>e.deref()?.isConnected)}function cE(e){Kx(),e&&It(e)!=="body"&&(Ei.push(new WeakRef(e)),Ei.length>aE&&(Ei=Ei.slice(-aE)))}function lE(){return Kx(),Ei[Ei.length-1]?.deref()}function YU(e){return e?Lu(e)?e:Ll(e)[0]||e:null}function dE(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=jx(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Lu(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function zl(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:g,beforeContentFocusGuardRef:h,externalTree:b,getInsideElements:v}=e,m=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:C,dataRef:w}=t.context,_=Y(()=>w.current.floatingContext?.nodeId),S=r===!1,k=Il(x)&&S,E=Je(r),N=Je(i),O=Je(s),M=Je(f),W=Je(m),A=an(b),V=Yx(),I=Qt.useRef(!1),D=Qt.useRef(!1),G=Qt.useRef(!1),B=Qt.useRef(null),L=Qt.useRef(""),F=Qt.useRef(""),K=Qt.useRef(null),$=Qt.useRef(null),Q=ko(K,h,V?.beforeInsideRef),H=ko($,V?.afterInsideRef),U=nt(),Z=nt(),X=bo(),me=V!=null,oe=_s(y),he=Y((ee=oe)=>ee?Ll(ee):[]),we=Y(()=>v?.().filter(ee=>ee!=null)??[]);Qt.useEffect(()=>{if(n||!d)return;function ee(ae){ae.key==="Tab"&&de(oe,jt(ve(oe)))&&he().length===0&&!k&&Io(ae)}let ge=ve(oe);return _e(ge,"keydown",ee)},[n,oe,d,k,he]),Qt.useEffect(()=>{if(n||!m)return;let ee=ve(oe);function ge(){G.current=!1}function ae(Xe){let le=Ye(Xe),Ae=we(),ne=de(y,le)||de(x,le)||de(V?.portalNode,le)||Ae.some(Ie=>Ie===le||de(Ie,le));G.current=!ne,F.current=Xe.pointerType||"keyboard",Nn(le,`[${zu}]`)&&(D.current=!0,Z.start(0,()=>{D.current=!1}))}function Re(){F.current="keyboard"}return co(_e(ee,"pointerdown",ae,!0),_e(ee,"pointerup",ge,!0),_e(ee,"pointercancel",ge,!0),_e(ee,"keydown",Re,!0),ge)},[n,y,x,oe,m,V,Z,we]),Qt.useEffect(()=>{if(n||!p)return;let ee=ve(oe);function ge(){D.current=!0,Z.start(0,()=>{D.current=!1})}function ae(Ae){let ne=Ye(Ae);Lu(ne)&&(B.current=ne)}function Re(Ae){let ne=Ae.relatedTarget,Ie=Ae.currentTarget,it=Ye(Ae);d&&ne==null&&it!=null&&de(y,it)&&cE(it),queueMicrotask(()=>{let pt=_(),z=t.context.triggerElements,J=we(),Te=ne?.hasAttribute(ar("focus-guard"))&&[K.current,$.current,V?.beforeInsideRef.current,V?.afterInsideRef.current,V?.beforeOutsideRef.current,V?.afterOutsideRef.current,In(g),In(u)].includes(ne),re=!(de(x,ne)||de(y,ne)||de(ne,y)||de(V?.portalNode,ne)||J.some(pe=>pe===ne||de(pe,ne))||z.hasMatchingElement(pe=>de(pe,ne))||Te||A&&(sn(A.nodesRef.current,pt).find(pe=>de(pe.context?.elements.floating,ne)||de(pe.context?.elements.domReference,ne))||Ux(A.nodesRef.current,pt).find(pe=>[pe.context?.elements.floating,_s(pe.context?.elements.floating)].includes(ne)||pe.context?.elements.domReference===ne)));if(Ie===x&&oe&&dE(oe),l&&Ie!==x&&!Cs(it)&&jt(ee)===ee.body){if(Oe(oe)&&(oe.focus(),l==="popup")){X.request(()=>{oe.focus()});return}let pe=he(),Tt=B.current,ht=(Tt&&pe.includes(Tt)?Tt:null)||pe[pe.length-1]||oe;Oe(ht)&&ht.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(k||!d)&&ne&&re&&!D.current&&(k||ne!==lE())&&(I.current=!0,t.setOpen(!1,ue(te.focusOut,Ae)))})}function Xe(){G.current||(w.current.insideReactTree=!0,U.start(0,()=>{w.current.insideReactTree=!1}))}let le=Oe(x)?x:null;if(!(!y&&!le))return co(le&&_e(le,"focusout",Re),le&&_e(le,"pointerdown",ge),y&&_e(y,"focusin",ae),y&&_e(y,"focusout",Re),y&&V&&_e(y,"focusout",Xe,!0))},[n,x,y,oe,d,A,V,t,p,l,he,k,_,w,U,Z,X,u,g,we]),Qt.useEffect(()=>{if(n||!y||!m)return;let ee=Array.from(V?.portalNode?.querySelectorAll(`[${ar("portal")}]`)||[]),ae=(A?Ux(A.nodesRef.current,_()):[]).find(Ie=>Il(Ie.context?.elements.domReference||null))?.context?.elements.domReference,Xe=[...[y,...ee,K.current,$.current,V?.beforeOutsideRef.current,V?.afterOutsideRef.current,...we()],ae,In(g),In(u),k?x:null].filter(Ie=>Ie!=null),le=Gx(Xe,{ariaHidden:d||k,mark:!1}),Ae=[y,...ee].filter(Ie=>Ie!=null),ne=Gx(Ae);return()=>{ne(),le()}},[m,n,x,y,d,V,k,A,_,u,g,we]),j(()=>{if(!m||n||!Oe(oe))return;L.current="",F.current="";let ee=ve(oe),ge=jt(ee);queueMicrotask(()=>{let ae=E.current,Re=typeof ae=="function"?ae(M.current||""):ae;if(Re===void 0||Re===!1||de(oe,ge))return;let le=null,Ae=()=>(le==null&&(le=he(oe)),le[0]||oe),ne;Re===!0||Re===null?ne=Ae():ne=In(Re),ne=ne||Ae();let Ie=de(oe,jt(ee)),it=w.current.openEvent,pt=it?.type==="mousedown"&&rr(it);Ha(ne,{sync:pt,preventScroll:ne===oe,shouldFocus(){if(!W.current)return!1;if(Ie)return!0;let z=jt(ee);return!(z!==ne&&de(oe,z))}})})},[n,m,oe,he,E,M,W,w]);let ce=Qt.useRef(null);j(()=>{if(n||!oe){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ee=ve(oe),ge=jt(ee),ae=M.current==null;cE(ge);function Re(le){if(le.open||(L.current=qU(le.nativeEvent,F.current)),(le.reason===te.focusOut&&le.triggerElement?.hasAttribute(ar("focus-guard"))||le.reason===te.triggerHover&&le.nativeEvent.type==="mouseleave")&&(I.current=!0),le.reason===te.outsidePress)if(le.nested)I.current=!1;else if(rr(le.nativeEvent)||Na(le.nativeEvent))I.current=!1;else{let Ae=!1;ve(oe).createElement("div").focus({get preventScroll(){return Ae=!0,!1}}),Ae?I.current=!1:I.current=!0}}C.on("openchange",Re);function Xe(le){let Ae=N.current,ne=typeof Ae=="function"?Ae(le):Ae;if(ne===void 0||ne===!1)return null;ne===null&&(ne=!0);let Ie=x?.isConnected?x:null,it=ge?.isConnected&&It(ge)!=="body"?ge:null,pt=ae?it||Ie:Ie||it;return pt||(pt=lE()||null),typeof ne=="boolean"?pt:In(ne)||pt||null}return()=>{C.off("openchange",Re);let le=jt(ee),Ae=we(),ne=de(y,le)||Ae.some(J=>J===le||de(J,le))||A&&sn(A.nodesRef.current,_(),!1).some(J=>de(J.context?.elements.floating,le)),Ie=N.current,it=L.current,pt=Xe(it),z={cancelled:!1};ce.current=z,queueMicrotask(()=>{ce.current===z&&(ce.current=null);let J=YU(pt),Te=O.current??typeof Ie!="boolean";if(!z.cancelled&&Ie&&!I.current&&Oe(J)&&(!(!Te&&J!==le&&le!==ee.body)||ne)){let re={preventScroll:!0};it==="keyboard"&&(re.focusVisible=!0),J.focus(re)}I.current=!1})}},[n,y,oe,N,O,M,C,A,x,_,we]),j(()=>{if(!Qe.engine.webkit||m||!y)return;let ee=jt(ve(y));!Oe(ee)||!Lr(ee)||de(y,ee)&&ee.blur()},[m,y]),j(()=>{if(!(n||!V))return V.setFocusManagerState({modal:d,closeOnFocusOut:p,open:m,onOpenChange:t.setOpen,domReference:x}),()=>{V.setFocusManagerState(null)}},[n,V,d,m,t,p,x]),j(()=>{if(!(n||!oe))return dE(oe),()=>{queueMicrotask(Kx)}},[n,oe]);let be=!n&&(d?!k:!0)&&(me||d);return(0,jl.jsxs)(Qt.Fragment,{children:[be&&(0,jl.jsx)(Da,{"data-type":"inside",ref:Q,onFocus:ee=>{if(d){let ge=he();Ha(ge[ge.length-1])}else V?.portalNode&&(I.current=!1,ks(ee,V.portalNode)?Vu(x)?.focus():In(g??V.beforeOutsideRef)?.focus())}}),o,be&&(0,jl.jsx)(Da,{"data-type":"inside",ref:H,onFocus:ee=>{d?Ha(he()[0]):V?.portalNode&&(p&&(I.current=!0),ks(ee,V.portalNode)?Fu(x)?.focus():In(u??V.afterOutsideRef)?.focus())}})]})}var Qt,jl,aE,Ei,pE=a(()=>{"use strict";"use client";Qt=c(P(),1);ct();nr();Ss();fs();vi();Ge();Ce();so();nn();Zn();Bt();Fx();yo();rn();Hu();Fa();Va();ut();ft();Vl();Wx();Qk();Wu();jr();Es();Qb();jl=c(R(),1);aE=20,Ei=[]});function Wl(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=te.triggerPress}=t,p=e.context.dataRef,f=Ul.useRef(void 0),u=bo(),g=nt(),h=Ul.useMemo(()=>{function b(m,x,y,C){let w=ue(d,x,y);m&&C==="touch"&&l>0?g.start(l,()=>{e.setOpen(!0,w)}):e.setOpen(m,w)}function v(m,x,y){let C=p.current.openEvent,w=e.select("domReferenceElement")!==x;return m&&w||!m||!r?!0:C&&(typeof s=="function"?s():s)?!y(C.type):!1}return{onPointerDown(m){f.current=zo(m.pointerType,!0)&&Na(m.nativeEvent)?"virtual":m.pointerType},onMouseDown(m){let x=f.current,y=m.nativeEvent,C=e.select("open");if(m.button!==0||n==="click"||zo(x,!0)&&i)return;let w=v(C,m.currentTarget,E=>E==="click"||E==="mousedown"),_=Ye(y),S=Lr(_);if(S||x==="virtual"){b(w,y,S?_:m.currentTarget,x);return}let k=m.currentTarget;u.request(()=>{b(w,y,k,x)})},onClick(m){if(n==="mousedown-only")return;let x=f.current;if(n==="mousedown"&&x){f.current=void 0;return}if(zo(x,!0)&&i)return;let y=e.select("open"),C=v(y,m.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");b(C,m.nativeEvent,m.currentTarget,x)},onKeyDown(){f.current=void 0}}},[p,n,i,d,e,s,r,u,g,l]);return Ul.useMemo(()=>o?{reference:h}:Ve,[o,h])}var Ul,uE=a(()=>{"use strict";"use client";Ul=c(P(),1);Zn();so();bt();yo();rn();ut();ft()});function KU(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,g=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),u-=o||0,g-=n||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,g=l&&t.y!=null?t.y:g),r=!0,{width:p,height:f,x:u,y:g,top:g,right:u+p,bottom:g+f,left:u}}}}function fE(e){return e!=null&&e.clientX!=null}function Xx(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=Ao.useRef(!1),p=Ao.useRef(null),[f,u]=Ao.useState(),[g,h]=Ao.useState([]),b=Y(C=>{e.set("positionReference",C)}),v=Y((C,w,_)=>{d.current||l.current.openEvent&&!fE(l.current.openEvent)||e.set("positionReference",KU(_??s,{x:C,y:w,axis:n,dataRef:l,pointerType:f}))}),m=Y(C=>{r?p.current||(v(C.clientX,C.clientY,C.currentTarget),h([])):v(C.clientX,C.clientY,C.currentTarget)}),x=zo(f)?i:r;Ao.useEffect(()=>{if(!o){b(s);return}if(!x)return;function C(){p.current?.(),p.current=null}let w=Fe(i);function _(S){let k=Ye(S);de(i,k)?C():v(S.clientX,S.clientY)}return!l.current.openEvent||fE(l.current.openEvent)?p.current=_e(w,"mousemove",_):b(s),C},[x,o,i,l,s,e,v,b,g]),Ao.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Ao.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),Ao.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let y=Ao.useMemo(()=>{function C(w){u(w.pointerType)}return{onPointerDown:C,onPointerEnter:C,onMouseMove:m,onMouseEnter:m}},[m]);return Ao.useMemo(()=>o?{reference:y,trigger:y}:{},[o,y])}var Ao,mE=a(()=>{"use strict";"use client";Ao=c(P(),1);nr();Ge();ct();yo();rn()});function XU(){return!1}function ZU(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Is(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=XU,bubbles:l,externalTree:d}=t,p=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:g}=e.context,h=an(d),b=Y(typeof r=="function"?r:()=>!1),v=typeof r=="function"?b:r,m=v!==!1,x=Y(()=>i),{escapeKey:y,outsidePress:C}=ZU(l),w=lo.useRef(!1),_=lo.useRef(!1),S=lo.useRef(!1),k=lo.useRef(!1),E=lo.useRef(!1),N=lo.useRef(""),O=lo.useRef(null),M=nt(),W=nt(),A=nt(),V=Y(()=>{W.clear(),u.current.insideReactTree=!1}),I=Y(H=>{let U=u.current.floatingContext?.nodeId;return(h?sn(h.nodesRef.current,U):[]).some(X=>X.context?.open&&!X.context.dataRef.current[H])}),D=Y(H=>Eu(H,e.select("floatingElement"))||Eu(H,e.select("domReferenceElement"))),G=Y(H=>{s()&&e.setOpen(!1,ue(te.triggerPress,H.nativeEvent))}),B=Y(H=>{if(!p||!o||!n||H.key!=="Escape")return;let U=wk(H)?H.nativeEvent:H;if(E.current||U.isComposing||!y&&I("__escapeKeyBubbles"))return;let Z=ue(te.escapeKey,U);e.setOpen(!1,Z),Z.isCanceled||H.preventDefault(),!y&&!Z.isPropagationAllowed&&H.stopPropagation()}),L=Y(()=>{u.current.insideReactTree=!0,W.start(0,V)}),F=Y(H=>{if(!p||!o||H.button!==0)return;let U=Ye(H.nativeEvent);de(e.select("floatingElement"),U)&&(w.current||(w.current=!0,_.current=!1))}),K=Y(H=>{!p||!o||(H.defaultPrevented||H.nativeEvent.defaultPrevented)&&w.current&&(_.current=!0)});lo.useEffect(()=>{function H(U){U.open||(k.current=!1)}return g.on("openchange",H),()=>{g.off("openchange",H)}},[g]),lo.useEffect(()=>V,[V]),lo.useEffect(()=>{if(!p||!o)return p||(k.current=!1,E.current=!1,N.current="",O.current=null),V;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=C;let H=new xo,U=ve(f);function Z(){A.clear(),E.current=!0}function X(){E.current=!0,A.start(Qe.engine.webkit?5:0,()=>{E.current=!1})}function me(){S.current=!0,H.start(0,()=>{S.current=!1})}function oe(){w.current=!1,_.current=!1}function he(){let z=N.current,J=z==="pen"||!z?"mouse":z,Te=x(),re=typeof Te=="function"?Te():Te;return typeof re=="string"?re:re[J]}function we(z){let J=he();return J==="intentional"&&z.type!=="click"||J==="sloppy"&&z.type==="click"}function ce(z){let J=u.current.floatingContext?.nodeId,Te=h&&sn(h.nodesRef.current,J).some(re=>Eu(z,re.context?.elements.floating));return D(z)||Te}function be(z){if(we(z)){z.type!=="click"&&!D(z)&&(H.clear(),S.current=!1),V();return}if(u.current.insideReactTree){V();return}let J=Ye(z),Te=`[${ar("inert")}]`,re=Ee(J)?J.getRootNode():null,pe=Array.from((Bo(re)?re:ve(e.select("floatingElement"))).querySelectorAll(Te)),Tt=e.context.triggerElements;if(J&&(Tt.hasElement(J)||Tt.hasMatchingElement(tt=>de(tt,J))))return;let ht=Ee(J)?J:null;for(;ht&&!or(ht);){let tt=er(ht);if(or(tt)||!Ee(tt))break;ht=tt}if(!(pe.length&&Ee(J)&&!kk(J)&&!de(J,e.select("floatingElement"))&&pe.every(tt=>!de(ht,tt)))){if(Oe(J)&&!("touches"in z)){let tt=or(J),Lt=Ht(J),Fo=/auto|scroll/,mi=tt||Fo.test(Lt.overflowX),Mr=tt||Fo.test(Lt.overflowY),Ho=mi&&J.clientWidth>0&&J.scrollWidth>J.clientWidth,kn=Mr&&J.clientHeight>0&&J.scrollHeight>J.clientHeight,Qo=Lt.direction==="rtl",En=kn&&(Qo?z.offsetX<=J.offsetWidth-J.clientWidth:z.offsetX>J.clientWidth),At=Ho&&z.offsetY>J.clientHeight;if(En||At)return}if(!ce(z)){if(he()==="intentional"){if(z.detail!==0&&!rr(z)&&!k.current)return;if(S.current){H.clear(),S.current=!1;return}}typeof v=="function"&&!v(z)||I("__outsidePressBubbles")||(e.setOpen(!1,ue(te.outsidePress,z)),V())}}}function ee(z){he()!=="sloppy"||z.pointerType==="touch"||!e.select("open")||!o||D(z)||be(z)}function ge(z){if(he()!=="sloppy"||!e.select("open")||!o||D(z))return;let J=z.touches[0];J&&(O.current={startTime:Date.now(),startX:J.clientX,startY:J.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},M.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function ae(z,J){let Te=Ye(z);if(!Te)return;let re=_e(Te,z.type,()=>{J(z),re()})}function Re(z){N.current="touch",ae(z,ge)}function Xe(z){M.clear(),z.type==="pointerdown"&&(z.button===0&&(k.current=!0),N.current=z.pointerType),!(z.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&ae(z,J=>{J.type==="pointerdown"?ee(J):be(J)})}function le(z){if(z.type==="pointercancel"&&(k.current=!1),!w.current)return;let J=_.current;if(oe(),he()==="intentional"){if(z.type==="pointercancel"){J&&me();return}if(!ce(z)){if(J){me();return}typeof v=="function"&&!v(z)||(H.clear(),S.current=!0,V())}}}function Ae(z){if(he()!=="sloppy"||!O.current||D(z))return;let J=z.touches[0];if(!J)return;let Te=Math.abs(J.clientX-O.current.startX),re=Math.abs(J.clientY-O.current.startY),pe=Math.sqrt(Te*Te+re*re);pe>5&&(O.current.dismissOnTouchEnd=!0),pe>10&&(be(z),M.clear(),O.current=null)}function ne(z){ae(z,Ae)}function Ie(z){he()!=="sloppy"||!O.current||D(z)||(O.current.dismissOnTouchEnd&&be(z),M.clear(),O.current=null)}function it(z){ae(z,Ie)}let pt=co(n&&co(_e(U,"keydown",B),_e(U,"compositionstart",Z),_e(U,"compositionend",X)),m&&co(_e(U,"click",Xe,!0),_e(U,"pointerdown",Xe,!0),_e(U,"pointerup",le,!0),_e(U,"pointercancel",le,!0),_e(U,"mousedown",Xe,!0),_e(U,"mouseup",le,!0),_e(U,"touchstart",Re,{capture:!0,passive:!0}),_e(U,"touchmove",ne,{capture:!0,passive:!0}),_e(U,"touchend",it,{capture:!0,passive:!0})));return()=>{pt(),H.clear(),oe(),S.current=!1}},[u,f,n,m,v,p,o,y,C,B,V,x,I,D,h,e,M,A]);let $=lo.useMemo(()=>({onKeyDown:B,onPointerDown:G,onClick:G}),[B,G]),Q=lo.useMemo(()=>({onKeyDown:B,onPointerDown:K,onMouseDown:K,onClickCapture:L,onMouseDownCapture(H){L(),F(H)},onPointerDownCapture(H){L(),F(H)},onMouseUpCapture:L,onTouchEndCapture:L,onTouchMoveCapture:L}),[B,L,F,K]);return lo.useMemo(()=>o?{reference:$,floating:Q,trigger:$}:{},[o,$,Q])}var lo,gE=a(()=>{"use strict";"use client";lo=c(P(),1);nr();Ss();Bt();Ge();so();ct();nn();jr();ut();ft();Vl();yo();rn();Fa()});var hE=a(()=>{"use strict"});var Ba,$u=a(()=>{"use strict";Vt();ut();ft();Ba=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(Be(99,this.componentName,t,this.componentName));o.setOpen(!0,ue(te.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ue(te.imperativeAction))}}});function bE(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),j(()=>{let u={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ee(d)&&(u.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(u.positionReference=d),n.update(u)},[l,r,d,p,n]),n.context.onOpenChange=f,n.context.nested=i,n}var xE=a(()=>{"use strict";"use client";Ce();ct()});function Gu(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=Y(r),{mounted:d,setMounted:p,transitionStatus:f}=Jn(t,!1,!1,s),u=t?!1:n;j(()=>{t&&l(!1)},[t,l]);let g=Zx.useRef(d),h=Zx.useRef(!1),b=pu(),v=()=>{g.current=!1,p(!1),i()};j(()=>{g.current=d,h.current&&(h.current=!1,!t&&d&&v())});let m=Y(()=>{if(g.current){if(t){h.current=!0,b();return}v()}});return Eo({enabled:d&&!t&&!u,open:t,ref:o,onComplete(){t||m()}}),{mounted:d,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:m}}var Zx,Jx=a(()=>{"use strict";"use client";Zx=c(P(),1);Ge();Ce();dx();Ea();xi()});function vE(e){return t=>t==="touch"?e.current:!0}function qu(e,t=!1){let o=yi(),n=ki()!=null,r=qe(()=>e(o,n)).current;return bE({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function Yu({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function yE(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function JU(e,t){let o=Qx.useRef(null);return Y(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),yE(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),yE(t))})}function ey(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function ty(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function _E(e,t,o,n={}){let r=o.reason,i=r===te.triggerHover,s=t&&r===te.triggerFocus,l=!t&&(r===te.triggerPress||r===te.escapeKey),d=ty(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let f=ey(e.state,t,o.trigger,d()),u={...n.extraState,...f};s?u.instantType="focus":l?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?wE.flushSync(p):p()}function Ku(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=JU(e,o),s=Y(d=>{let p=o.select("open"),f=o.select("activeTriggerId");if(f===e){let u={activeTriggerElement:d,...p?n:null};o.update(u);return}if(f==null&&p&&!o.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(u)}}),l=Y(d=>{i(d),d&&s(d)});return j(()=>(l(t.current),()=>l(null)),[l,t,o,e]),j(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function Xu(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=Qx.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");j(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let f=e.select("activeTriggerId"),u=null;if(f){let g=e.context.triggerElements.getById(f);if(g)n.current=f,g!==e.state.activeTriggerElement&&(p.activeTriggerElement=g);else{for(let[h,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h;break}p.activeTriggerId===void 0&&(n.current===f?u=f:n.current=null)}}else n.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&d===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[h,b]=g.value;p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),u&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let g=ue(te.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function Zu(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=Gu({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return qe(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Ju(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve})},[e])}function SE(e,t){j(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),j(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var Qx,wE,ja,oy=a(()=>{"use strict";"use client";Qx=c(P(),1),wE=c(Xn(),1);bt();_l();Ge();Ce();io();Ru();jr();xE();Jx();ut();ft();ja={tabIndex:-1,[kl]:""}});var cr,RE=a(()=>{"use strict";cr=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var CE=a(()=>{"use strict"});function $l(){return{s:tW,v:void 0,o:null,p:null}}function oW(e){return e instanceof EE?e.deref():e}function nW(e,t={}){let o=$l(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,f=!1;function u(){l>=r&&(s=o,o=$l(),l=0)}function g(){let h=o,{length:b}=arguments;for(let x=0,y=b;x<y;x++){let C=arguments[x];if(typeof C=="function"||typeof C=="object"&&C!==null){let w=h.o;w===null&&(h.o=w=new WeakMap);let _=w.get(C);_===void 0?(h=$l(),w.set(C,h)):h=_}else{let w=h.p;w===null&&(h.p=w=new Map);let _=w.get(C);_===void 0?(h=$l(),w.set(C,h),l++):h=_}}if(h.s===Qu)return h.v;if(s!==null){let x=s;for(let y=0,C=b;y<C;y++){let w=arguments[y],_;if(typeof w=="function"||typeof w=="object"&&w!==null){let S=x.o;_=S!==null?S.get(w):void 0}else{let S=x.p;_=S!==null?S.get(w):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===Qu){let y=h;return y.s=Qu,y.v=x.v,u(),x.v}}let v=h,m=e.apply(null,arguments);if(p++,n){let x=oW(d);x!=null&&n(x,m)&&(m=x,p!==0&&p--),d=typeof m=="object"&&m!==null||typeof m=="function"?new EE(m):m}return v.s=Qu,v.v=m,i&&u(),m}return g.clearCache=()=>{o=$l(),s=null,l=0,g.resetResultsCount()},g.resultsCount=()=>p,g.resetResultsCount=()=>{p=0},g}function rW(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function iW(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function sW(e){let t=Array.isArray(e[0])?e[0]:e;return iW(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function TE(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),rW(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let f={...o,...d},{memoize:u,memoizeOptions:g=[],argsMemoize:h=nW,argsMemoizeOptions:b=[]}=f,v=kE(g),m=kE(b),x=sW(r),y=u(function(){return i++,p.apply(null,arguments)},...v),C=!0,w=h(function(){s++;let{length:S}=x,k=new Array(S);for(let E=0;E<S;E++)k[E]=x[E].apply(null,arguments);return l=y.apply(null,k),l},...m);return Object.assign(w,{resultFunc:p,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}function aW(e){let t;return{get(o){return t&&e(t.key,o)?t.value:ny},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function cW(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return ny}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:f}=p;for(let u=0;u<f;u++){let g=p[u];if(d(g.value,l))return g}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function dW(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function ry(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=lW,maxSize:r=1,resultEqualityCheck:i}=o,s=dW(n),l=0,d=r<=1?aW(s):cW(r,s);function p(){let f=d.get(arguments);if(f===ny){if(f=e.apply(null,arguments),l++,i){let u=d.findMatchingEntry(f,i);u&&(f=u.value,l!==0&&l--)}d.put(arguments,f)}return f}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var QU,eW,EE,tW,Qu,ny,kE,lW,iy=a(()=>{"use strict";QU=class{constructor(e){this.value=e}deref(){return this.value}},eW=()=>typeof WeakRef>"u"?QU:WeakRef,EE=eW(),tW=0,Qu=1;ny=Symbol("NOT_FOUND");kE=e=>Array.isArray(e)?e:[e];lW=(e,t)=>e===t});var PE=a(()=>{"use strict";iy()});var IE,pW,uW,Ise,NE=a(()=>{"use strict";Vt();iy();PE();IE={maxSize:1,equalityCheck:Object.is},pW=TE({memoize:ry,memoizeOptions:IE}),uW=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...IE,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[u=>u,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(Be(2));return(u,g,h,b)=>{let v=u.__cacheKey__;v||(v={id:i},u.__cacheKey__=v,i+=1);let m=r.get(v);if(!m){let x=l,y=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{x=[...l.slice(0,-1),()=>y[0],s];break}case 2:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}o&&(x=[...x,o]),m=pW(...x),m.selectorArgs=y,r.set(v,m)}switch(p){case 3:m.selectorArgs[2]=b;case 2:m.selectorArgs[1]=h;case 1:m.selectorArgs[0]=g;case 0:default:}switch(p){case 0:return m(u);case 1:return m(u,g);case 2:return m(u,g,h);default:return m(u,g,h,b)}}}},Ise=uW()});var ME=Ze(AE=>{"use strict";var za=P();function fW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var mW=typeof Object.is=="function"?Object.is:fW,gW=za.useState,hW=za.useEffect,bW=za.useLayoutEffect,xW=za.useDebugValue;function yW(e,t){var o=t(),n=gW({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return bW(function(){r.value=o,r.getSnapshot=t,sy(r)&&i({inst:r})},[e,o,t]),hW(function(){return sy(r)&&i({inst:r}),e(function(){sy(r)&&i({inst:r})})},[e]),xW(o),o}function sy(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!mW(e,o)}catch{return!0}}function wW(e,t){return t()}var vW=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?wW:yW;AE.useSyncExternalStore=za.useSyncExternalStore!==void 0?za.useSyncExternalStore:vW});var Gl=Ze((Mse,OE)=>{"use strict";OE.exports=ME()});var LE=Ze(DE=>{"use strict";var ef=P(),_W=Gl();function SW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var RW=typeof Object.is=="function"?Object.is:SW,CW=_W.useSyncExternalStore,kW=ef.useRef,EW=ef.useEffect,TW=ef.useMemo,PW=ef.useDebugValue;DE.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=kW(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=TW(function(){function d(h){if(!p){if(p=!0,f=h,h=n(h),r!==void 0&&s.hasValue){var b=s.value;if(r(b,h))return u=b}return u=h}if(b=u,RW(f,h))return b;var v=n(h);return r!==void 0&&r(b,v)?(f=h,b):(f=h,u=v)}var p=!1,f,u,g=o===void 0?null:o;return[function(){return d(t())},g===null?void 0:function(){return d(g())}]},[t,o,n,r]);var l=CW(e,i[0],i[1]);return EW(function(){s.hasValue=!0,s.value=l},[l]),PW(l),l}});var FE=Ze((Dse,VE)=>{"use strict";VE.exports=LE()});function BE(){return cy}function jE(e){ay.push(e)}function ql(e){let t=(o,n)=>{let r=qe(IW).current,i;try{cy=r;for(let s of ay)s.before(r);i=e(o,n);for(let s of ay)s.after(r);r.didInitialize=!0}finally{cy=void 0}return i};return t.displayName=e.displayName||e.name,t}function tf(e){return HE.forwardRef(ql(e))}function IW(){return{didInitialize:!1}}var HE,ay,cy,Ua=a(()=>{"use strict";HE=c(P(),1);io();ay=[]});function of(e,t,o,n,r){return AW(e,t,o,n,r)}function MW(e,t,o,n,r){let i=zE.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,ly.useSyncExternalStore)(e.subscribe,i,i)}function OW(e,t,o,n,r){let i=BE();if(!i)return MW(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function DW(e,t,o,n,r){return(0,UE.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var zE,ly,UE,NW,AW,nf=a(()=>{"use strict";zE=c(P(),1),ly=c(Gl(),1),UE=c(FE(),1);Qp();Ua();NW=Ra(19),AW=NW?OW:DW;jE({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,ly.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var rf,dy=a(()=>{"use strict";nf();rf=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return of(this,t,o,n,r)}}});var Ns,cn,WE=a(()=>{"use strict";"use client";Ns=c(P(),1);dy();nf();Ge();Ce();bt();cn=class extends rf{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){Ns.useDebugValue(t);let n=this;j(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;j(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);j(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){Ns.useDebugValue(t);let n=this,r=o!==void 0;j(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return Ns.useDebugValue(t),of(this,this.selectors[t],o,n,r)}useContextCallback(t,o){Ns.useDebugValue(t);let n=Y(o??Le);this.context[t]=n}useStateSetter(t){let o=Ns.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var sf,LW,VW,$E,GE=a(()=>{"use strict";"use client";sf=c(P(),1),LW=c(Xn(),1),VW=c(Gl(),1),$E=c(R(),1)});var Wa=a(()=>{"use strict";CE();NE();nf();dy();WE();GE()});var zr=a(()=>{"use strict";yo();Fa();rn();Va();Hu()});var FW,$a,py=a(()=>{"use strict";Wa();sE();zr();FW={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},$a=class extends cn{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:iE(),nested:n,triggerElements:i},FW),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&vk(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function cf(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new $a({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve}}function YE(e,t){return t!==void 0&&af(e)&&Yl(e)===t}function HW(e,t){return YE(e,t)?!0:t!==void 0&&af(e)&&Yl(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Yl,af,qE,lf,KE=a(()=>{"use strict";bt();py();Yl=e=>e.triggerIdProp??e.activeTriggerId,af=e=>e.openProp??e.open,qE=e=>(e.popupElement?.id??e.floatingId)||void 0;lf={open:af,mounted:e=>e.mounted,transitionStatus:e=>af(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Yl,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:qE,isTriggerActive:(e,t)=>t!==void 0&&Yl(e)===t,isOpenedByTrigger:(e,t)=>YE(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Yl(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>HW(e,t)?qE(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function df(e){let t=uy.useCallback(n=>e===void 0?Le:e.subscribeStore(n),[e]),o=uy.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,XE.useSyncExternalStore)(t,o,()=>e?.serverStore)}var uy,XE,ZE=a(()=>{"use strict";"use client";uy=c(P(),1),XE=c(Gl(),1);bt()});var ln=a(()=>{"use strict";hE();$u();oy();RE();KE();ZE()});function fy(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=yi(),i=ki()!=null,s=qe(()=>new $a({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new cr,floatingId:r,syncOnly:!1,nested:i})).current;return j(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ee(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var JE=a(()=>{"use strict";"use client";ct();_l();Ce();io();ln();jr();py()});function gy(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=lr.useRef(!1),l=lr.useRef(null),d=lr.useRef(!0),p=nt();lr.useEffect(()=>{let u=e.select("domReferenceElement");if(!o)return;let g=Fe(u);function h(){let m=e.select("domReferenceElement");!e.select("open")&&Oe(m)&&m===jt(ve(m))&&(s.current=!0,l.current=m)}function b(){d.current=!0}function v(){d.current=!1}return co(_e(g,"blur",h),my&&_e(g,"keydown",b,!0),my&&_e(g,"pointerdown",v,!0))},[e,o]),lr.useEffect(()=>{if(!o)return;function u(g){if(g.reason===te.triggerPress||g.reason===te.escapeKey){let h=e.select("domReferenceElement");Ee(h)&&(l.current=h,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,o,e]);let f=lr.useMemo(()=>{function u(){s.current=!1,l.current=null}return{onMouseLeave(){u()},onFocus(g){let h=g.currentTarget;if(s.current){if(l.current===h)return;u()}let b=Ye(g.nativeEvent);if(Ee(b)){if(my&&!g.relatedTarget){if(!d.current&&!Lr(b))return}else if(!Ek(b))return}let v=_i(g.relatedTarget,e.context.triggerElements),{nativeEvent:m,currentTarget:x}=g;if(e.select("open")&&v||!n){e.setOpen(!0,ue(te.triggerFocus,m,x));return}p.start(n,()=>{s.current||e.setOpen(!0,ue(te.triggerFocus,m,x))})},onBlur(g){u();let h=g.relatedTarget,b=g.nativeEvent,v=Ee(h)&&h.hasAttribute(ar("focus-guard"))&&h.getAttribute("data-type")==="outside";p.start(0,()=>{let m=e.select("domReferenceElement"),x=jt(ve(m));!h&&x===m||de(i.current.floatingContext?.refs.floating.current,x)||de(m,x)||v||_i(h??x,e.context.triggerElements)||e.setOpen(!1,ue(te.triggerFocus,b))})}}},[i,n,e,p]);return lr.useMemo(()=>o?{reference:f,trigger:f}:{},[o,f])}var lr,my,QE=a(()=>{"use strict";"use client";lr=c(P(),1);nr();nn();Ss();Bt();so();ct();Vl();yo();ut();ft();my=Qe.os.mac&&Qe.engine.webkit});function Ga(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&pf.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),pf.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function uf(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=pf.get(o);i&&i!==e&&Ga(i),Ga(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,pf.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function qa(e){let t=e.context.dataRef.current,o=qe(()=>t.hoverInteractionState??hy.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Ca(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var hy,pf,ff=a(()=>{"use strict";"use client";tu();io();so();zr();hy=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new xo;restTimeout=new xo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},pf=new WeakMap});function xy(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=an(),f=ki(),u=qa(e),g=nt(),h=Y(()=>Tu(d.current.openEvent?.type,u.interactedInside)),b=Y(()=>Tk(d.current.openEvent?.type)),v=Y(()=>{Ga(u)});j(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,v())},[i,u,v]),by.useEffect(()=>v,[v]),j(()=>{if(o&&i&&u.handleCloseOptions?.blockPointerEvents&&b()&&Ee(l)&&s){let m=l,x=s,y=ve(s),C=p?.nodesRef.current.find(k=>k.id===f)?.context?.elements.floating;C&&(C.style.pointerEvents="");let w=u.pointerEventsScopeElement!==x?u.pointerEventsScopeElement:null,_=C!==x?C:null,S=u.handleCloseOptions?.getScope?.()??w??_??Nn(m,"[data-rootownerid]")??y.body;return uf(u,{scopeElement:S,referenceElement:m,floatingElement:x}),()=>{v()}}},[o,i,l,s,u,b,p,f,v]),by.useEffect(()=>{if(!o)return;function m(){return!!(p&&f&&sn(p.nodesRef.current,f).length>0)}function x(k){let E=Mn(n,"close",u.pointerType),N=()=>{e.setOpen(!1,ue(te.triggerHover,k)),p?.events.emit("floating.closed",k)};E?u.openChangeTimeout.start(E,N):(u.openChangeTimeout.clear(),N())}function y(k){let E=Ye(k);if(!Ox(E)){u.interactedInside=!1;return}u.interactedInside=Nn(E,"[aria-haspopup]")!=null}function C(){u.openChangeTimeout.clear(),g.clear(),p?.events.off("floating.closed",_),v()}function w(k){if(m()&&p){p.events.on("floating.closed",_);return}if(_i(k.relatedTarget,e.context.triggerElements))return;let E=d.current.floatingContext?.nodeId??r,N=k.relatedTarget;if(!(p&&E&&Ee(N)&&sn(p.nodesRef.current,E,!1).some(M=>de(M.context?.elements.floating,N)))){if(u.handler){u.handler(k);return}v(),b()&&!h()&&x(k)}}function _(k){!p||!f||m()||g.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,ue(te.triggerHover,k)),p.events.emit("floating.closed",k)})}let S=s;return co(S&&_e(S,"mouseenter",C),S&&_e(S,"mouseleave",w),S&&_e(S,"pointerdown",y,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,h,v,u,p,f,g])}var by,e5=a(()=>{"use strict";"use client";by=c(P(),1);nr();Ss();Ce();Bt();Ge();so();ct();ut();ft();jr();yo();Fa();ff();Nl()});function yy(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=BW,externalTree:p,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:g,shouldOpen:h,guardStaleOpen:b=!1}=t,{dataRef:v,events:m}=e.context,x=an(p),y=qa(e),C=Ti.useRef(!1),w=Je(r),_=Je(n),S=Je(s),k=Je(o),E=Je(h),N=Je(g),O=Y(()=>Tu(v.current.openEvent?.type,y.interactedInside)),M=Y(()=>E.current?.()!==!1),W=Y((I,D,G)=>{let B=e.context.triggerElements;if(B.hasElement(D))return!I||!de(I,D);if(!Ee(G))return!1;let L=G;return B.hasMatchingElement(F=>de(F,L))&&(!I||!de(I,L))}),A=Y(()=>{if(!y.handler)return;ve(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),V=Y(()=>{Ga(y)});return f&&(y.handleCloseOptions=r?.__options),Ti.useEffect(()=>A,[A]),Ti.useEffect(()=>{if(!o)return;function I(D){D.open?C.current=!1:(C.current=D.reason===te.triggerHover,A(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return m.on("openchange",I),()=>{m.off("openchange",I)}},[o,m,y,A]),Ti.useEffect(()=>{if(!o)return;function I(K,$=!0){let Q=Mn(_.current,"close",y.pointerType);Q?y.openChangeTimeout.start(Q,()=>{e.setOpen(!1,ue(te.triggerHover,K)),x?.events.emit("floating.closed",K)}):$&&(y.openChangeTimeout.clear(),e.setOpen(!1,ue(te.triggerHover,K)),x?.events.emit("floating.closed",K))}let D=d.current??(f?e.select("domReferenceElement"):null);if(!Ee(D))return;function G(K){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!zo(y.pointerType))return;let $=Dx(S.current),Q=Mn(_.current,"open",y.pointerType),H=Ye(K),U=K.currentTarget??null,Z=e.select("domReferenceElement"),X=U;if(Ee(H)&&!e.context.triggerElements.hasElement(H)){for(let ae of e.context.triggerElements.elements())if(de(ae,H)){X=ae;break}}Ee(U)&&Ee(Z)&&!e.context.triggerElements.hasElement(U)&&de(U,Z)&&(X=Z);let me=X==null?!1:W(Z,X,H),oe=e.select("open"),he=N.current?.()??e.select("transitionStatus")==="ending",we=!oe&&he&&C.current,ce=!me&&Ee(X)&&Ee(Z)&&de(Z,X)&&we,be=$>0&&!Q,ee=me&&(oe||we)||ce,ge=!oe||me;if(ee){M()&&e.setOpen(!0,ue(te.triggerHover,K,X));return}be||(Q?y.openChangeTimeout.start(Q,()=>{ge&&M()&&e.setOpen(!0,ue(te.triggerHover,K,X))}):ge&&M()&&e.setOpen(!0,ue(te.triggerHover,K,X)))}function B(K){if(O()){V();return}A();let $=e.select("domReferenceElement"),Q=ve($);y.restTimeout.clear(),y.restTimeoutPending=!1;let H=v.current.floatingContext??u?.();if(_i(K.relatedTarget,e.context.triggerElements))return;if(w.current&&H){e.select("open")||y.openChangeTimeout.clear();let Z=d.current;y.handler=w.current({...H,tree:x,x:K.clientX,y:K.clientY,onClose(){V(),A(),k.current&&!O()&&Z===e.select("domReferenceElement")&&I(K,!0)}}),Q.addEventListener("mousemove",y.handler),y.handler(K);return}(y.pointerType==="touch"?!de(e.select("floatingElement"),K.relatedTarget):!0)&&I(K)}function L(K){de(D,K.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let F=b?_e(D,"mouseout",L):void 0;return l?co(_e(D,"mousemove",G,{once:!0}),_e(D,"mouseenter",G),_e(D,"mouseleave",B),F):co(_e(D,"mouseenter",G),_e(D,"mouseleave",B),F)},[A,V,v,_,e,o,w,y,f,W,O,i,l,S,d,x,k,u,N,M,b]),Ti.useMemo(()=>{if(!o)return;function I(D){y.pointerType=D.pointerType}return{onPointerDown:I,onPointerEnter:I,onMouseMove(D){let{nativeEvent:G}=D,B=D.currentTarget,L=e.select("domReferenceElement"),F=e.select("open"),K=W(L,B,D.target);if(i&&!zo(y.pointerType))return;if(F&&K&&y.handleCloseOptions?.blockPointerEvents){let H=e.select("floatingElement");if(H){let U=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;uf(y,{scopeElement:U,referenceElement:B,floatingElement:H})}}let $=Dx(S.current);if(F&&!K||$===0||!K&&y.restTimeoutPending&&D.movementX**2+D.movementY**2<2)return;y.restTimeout.clear();function Q(){if(y.restTimeoutPending=!1,O())return;let H=e.select("open");!y.blockMouseMove&&(!H||K)&&M()&&e.setOpen(!0,ue(te.triggerHover,G,B))}y.pointerType==="touch"?t5.flushSync(()=>{Q()}):K&&F?Q():(y.restTimeoutPending=!0,y.restTimeout.start($,Q))}}},[o,y,O,W,i,e,S,M])}var Ti,t5,BW,o5=a(()=>{"use strict";"use client";Ti=c(P(),1),t5=c(Xn(),1);nr();Ss();Bt();Ge();vi();ct();ut();ft();jr();yo();rn();ff();Nl();BW={current:null}});function n5(e){return Qe.engine.webkit&&e.movementX===0&&e.movementY===0}function gf(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function mf(e,t){return gf(t,e===Tx||e===Su,e===El||e===Tl)}function wy(e,t,o){return gf(t,e===Su,o?e===El:e===Tl)||e==="Enter"||e===" "||e===""}function jW(e,t,o){return gf(t,o?e===El:e===Tl,e===Su)}function zW(e,t,o,n){let r=o?e===Tl:e===El,i=e===Tx;return t==="both"||t==="horizontal"&&n?e==="Escape":gf(t,r,i)}function vy(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:g="auto",focusItemOnHover:h=!0,openOnArrowKeyDown:b=!0,disabledIndices:v=void 0,orientation:m="vertical",triggerOrientation:x=m,parentOrientation:y,id:C,resetOnPointerLeave:w=!0,externalTree:_,nestedReturnFocusRef:S,grid:k}=t,E=k!=null,N=e.useState("open"),O=e.useState("floatingElement"),M=e.useState("domReferenceElement"),W=e.context.dataRef,A=_s(O),V=Il(M),I=Je(A),D=ki(),G=an(_),B=eo.useRef(g),L=eo.useRef(s??-1),F=eo.useRef(null),K=eo.useRef(!0),$=Y(z=>{r(L.current===-1?null:L.current,z)}),Q=eo.useRef(!!O),H=eo.useRef(N),U=eo.useRef(!1),Z=eo.useRef(!1),X=eo.useRef(null),me=Je(v),oe=Je(N),he=Je(s),we=Je(w),ce=bo(),be=bo(),ee=Y(()=>{ce.cancel();function z(pe){u||(X.current=Ha(pe,{sync:U.current,preventScroll:!0}))}let J=o.current[L.current],Te=Z.current;J&&z(J),(U.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[L.current]||J;if(!pe)return;J||z(pe),Ae&&(Te||!K.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});j(()=>{W.current.orientation=m},[W,m]),j(()=>{N||(F.current=null),(!N||g!=="auto")&&(B.current=g)},[N,g]),j(()=>{i&&(N&&O?(L.current=s??-1,B.current&&s!=null&&(Z.current=!0,$())):Q.current&&(L.current=-1,$()))},[i,N,O,s,$]),j(()=>{if(i){if(!N){U.current=!1;return}if(O)if(n==null){if(U.current=!1,he.current!=null)return;if(Q.current&&(L.current=-1,ee()),(!H.current||!Q.current)&&B.current&&(F.current!=null||B.current===!0&&F.current==null)){let z=0,J=()=>{o.current[0]==null?(z<2&&(z?re=>be.request(re):queueMicrotask)(J),z+=1):(L.current=F.current==null||wy(F.current,x,f)||p?Rs(o):La(o),F.current=null,$())};J()}}else Hr(o.current,n)||(L.current=n,ee(),Z.current=!1)}},[i,N,O,n,he,p,o,x,f,$,ee,be]),j(()=>{if(!i||O||!G||u||!Q.current)return;let z=G.nodesRef.current,J=z.find(pe=>pe.id===D)?.context?.elements.floating,Te=jt(ve(M??J??null)),re=z.some(pe=>pe.context&&de(pe.context.elements.floating,Te));J&&!re&&K.current&&J.focus({preventScroll:!0})},[i,O,M,G,D,u]),j(()=>{H.current=N,Q.current=!!O});let ge=n!=null,ae=Y(z=>{if(!oe.current)return;let J=o.current.indexOf(z.currentTarget);J!==-1&&(L.current!==J||n!==J)&&(L.current=J,$(z))}),Re=Y(()=>y??G?.nodesRef.current.find(z=>z.id===D)?.context?.dataRef?.current.orientation),Xe=Y(()=>Rs(o,me.current)),le=Y(z=>{if(K.current=!1,U.current=!0,z.which===229||!oe.current&&z.currentTarget===I.current)return;if(p&&zW(z.key,m,f,E)){mf(z.key,Re())||Io(z),e.setOpen(!1,ue(te.listNavigation,z.nativeEvent));let pe=S?.current??M;Oe(pe)&&pe.focus();return}n!=null&&n!==L.current&&!Hr(o.current,n)&&(L.current=n);let J=L.current,Te=Rs(o,v),re=La(o,v);if(V||(z.key==="Home"&&(Io(z),L.current=Te,$(z)),z.key==="End"&&(Io(z),L.current=re,$(z))),k!=null){let pe=k(z,L.current,o,m,d,f,v,Te,re);if(pe!=null&&pe!==L.current&&(L.current=pe,$(z)),m==="both")return}if(mf(z.key,m)){Io(z);let pe=jt(z.currentTarget.ownerDocument);if(N&&!u&&de(z.currentTarget,pe)&&!o.current.some(tt=>tt!=null&&de(tt,pe))){L.current=wy(z.key,m,f)?Te:re,$(z),n===L.current&&ee();return}let{index:Tt,wrapped:ht}=Hk(o.current,J,{decrement:!wy(z.key,m,f),loopFocus:d,allowEscape:l,disabledIndices:v,minIndex:Te,maxIndex:re});ht&&(U.current=!1),L.current=Tt,$(z)}}),Ae=eo.useMemo(()=>({onFocus(J){U.current=!0,ae(J)},onClick({currentTarget:J}){u||J.focus({preventScroll:!0})},onMouseMove(J){n5(J)||(U.current=!0,Z.current=!1,h&&ae(J))},onPointerLeave(J){if(!oe.current||!K.current||J.pointerType==="touch")return;U.current=!0;let Te=J.relatedTarget;if(!(!h||o.current.includes(Te))&&we.current&&(X.current?.(),X.current=null,L.current=-1,$(J),!u)){let re=I.current,pe=jt(ve(re));re&&de(re,pe)&&re.focus({preventScroll:!0})}}}),[ae,oe,I,h,o,$,we,u]),ne=eo.useMemo(()=>u&&N&&ge&&{"aria-activedescendant":`${C}-${n}`},[u,N,ge,C,n]),Ie=eo.useMemo(()=>({...V?{}:ne,onKeyDown(z){if(z.key==="Tab"&&z.shiftKey&&N&&!u){let J=Ye(z.nativeEvent);if(J&&!de(I.current,J))return;Io(z);let Te=ue(te.focusOut,z.nativeEvent);e.setOpen(!1,Te);let re=S?.current??M;!Te.isCanceled&&Oe(re)&&re.focus();return}le(z)},onPointerMove(z){n5(z)||(K.current=!0)}}),[ne,le,I,V,e,N,u,M,S]),it=eo.useMemo(()=>{function z(re){e.setOpen(!0,ue(te.listNavigation,re.nativeEvent,re.currentTarget))}function J(re){g==="auto"&&rr(re.nativeEvent)&&(B.current=!u)}function Te(re){B.current=g,g==="auto"&&Na(re.nativeEvent)&&(B.current=!0)}return{onKeyDown(re){let pe=e.select("open");K.current=!1;let Tt=re.key.startsWith("Arrow"),ht=jW(re.key,Re(),f),tt=mf(re.key,pe?m:x),Lt=(p?ht:tt)||re.key==="Enter"||re.key.trim()==="";if(u&&pe&&(!p||Lr(re.currentTarget)))return le(re);if(!(!pe&&!b&&Tt)){if(Lt){let Fo=mf(re.key,Re());F.current=p&&Fo?null:re.key}if(p){ht&&(Io(re),pe?(L.current=Xe(),$(re),u&&I.current?.focus()):z(re));return}tt&&(he.current!=null&&(L.current=he.current),Io(re),!pe&&b?z(re):le(re),pe&&$(re))}},onFocus(re){re.target===re.currentTarget&&e.select("open")&&!u&&(L.current=-1,$(re))},onPointerDown:Te,onPointerEnter:Te,onMouseDown:J,onClick:J}},[le,g,Xe,p,$,e,b,m,x,Re,f,he,u,I]),pt=eo.useMemo(()=>({...ne,...it}),[ne,it]);return eo.useMemo(()=>i?{reference:pt,floating:Ie,item:Ae,trigger:it}:{},[i,pt,Ie,it,Ae])}var eo,r5=a(()=>{"use strict";"use client";eo=c(P(),1);Zn();Ce();Bt();Ge();vi();nn();ct();ut();ft();jr();Va();Ru();yo();Wx();rn()});function _y(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:f=null}=t,u=Y(l),g=e.useState("open"),h=nt(),b=As.useRef(""),v=As.useRef(f??r??-1),m=As.useRef(null),x=Y(w=>{function _(V){return n?.current[V]}function S(V){let I=_(V);return I&&!Cs(I)||I?.matches(":disabled")?!1:s==null||!Br(tn,V,s)}function k(V,I,D=0){if(V.length===0)return-1;let G=(D%V.length+V.length)%V.length,B=I.toLowerCase();for(let L=0;L<V.length;L+=1){let F=(G+L)%V.length;if(!(!V[F]?.toLowerCase().startsWith(B)||!S(F)))return F}return-1}let E=o.current;if(b.current.length>0&&w.key===" "&&(Io(w),u?.(!0)),b.current.length>0&&b.current[0]!==" "&&k(E,b.current)===-1&&w.key!==" "&&u?.(!1),E==null||w.key.length!==1||w.ctrlKey||w.metaKey||w.altKey)return;g&&w.key!==" "&&(Io(w),u?.(!0));let N=b.current==="";N&&(v.current=f??r??-1),E.every((V,I)=>V&&S(I)?V[0]?.toLowerCase()!==V[1]?.toLowerCase():!0)&&b.current===w.key&&(b.current="",v.current=m.current),b.current+=w.key,h.start(p,()=>{b.current="",v.current=m.current,u?.(!1)});let W=((N?f??r??-1:v.current)??0)+1,A=k(E,b.current,W);A!==-1?(i?.(A,w),m.current=A):w.key!==" "&&(b.current="",u?.(!1))}),y=Y(w=>{let _=w.relatedTarget,S=e.select("domReferenceElement"),k=e.select("floatingElement");de(S,_)||de(k,_)||(h.clear(),b.current="",v.current=m.current,u?.(!1))});j(()=>{!g&&f!==null||(h.clear(),m.current=null,b.current!==""&&(b.current="",u?.(!1)))},[g,f,h,u]);let C=As.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return As.useMemo(()=>d?{reference:C,floating:C}:{},[d,C])}var As,i5=a(()=>{"use strict";"use client";As=c(P(),1);Ce();Ge();so();bt();Va();yo();rn()});function hf(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function bf(e,t,o,n,r,i,s,l,d,p){let f=!1;return hf(e,t,o,n,r,i)&&(f=!f),hf(e,t,r,i,s,l)&&(f=!f),hf(e,t,s,l,d,p)&&(f=!f),hf(e,t,d,p,o,n)&&(f=!f),f}function WW(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function xf(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function Sy(e={}){let{blockPointerEvents:t=!1}=e,o=new xo,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:f})=>{let u=s?.split("-")[0],g=!1,h=null,b=null,v=typeof performance<"u"?performance.now():0;function m(y,C){let w=performance.now(),_=w-v;if(h===null||b===null||_===0)return h=y,b=C,v=w,!1;let S=y-h,k=C-b,E=S*S+k*k,N=_*_*UW;return h=y,b=C,v=w,E<N}function x(){o.clear(),d()}return function(C){o.clear();let w=l.domReference,_=l.floating;if(!w||!_||u==null||r==null||i==null)return;let{clientX:S,clientY:k}=C,E=Ye(C),N=C.type==="mouseleave",O=de(_,E),M=de(w,E);if(O&&(g=!0,!N))return;if(M&&(g=!1,!N)){g=!0;return}if(N&&Ee(C.relatedTarget)&&de(_,C.relatedTarget))return;function W(){return!!(f&&sn(f.nodesRef.current,p).length>0)}function A(){W()||x()}if(W())return;let V=w.getBoundingClientRect(),I=_.getBoundingClientRect(),D=r>I.right-I.width/2,G=i>I.bottom-I.height/2,B=I.width>V.width,L=I.height>V.height,F=(B?V:I).left,K=(B?V:I).right,$=(L?V:I).top,Q=(L?V:I).bottom;if(u==="top"&&i>=V.bottom-1||u==="bottom"&&i<=V.top+1||u==="left"&&r>=V.right-1||u==="right"&&r<=V.left+1){A();return}let H=!1;switch(u){case"top":H=xf(S,k,F,V.top+1,K,I.bottom-1);break;case"bottom":H=xf(S,k,F,I.top+1,K,V.bottom-1);break;case"left":H=xf(S,k,I.right-1,Q,V.left+1,$);break;case"right":H=xf(S,k,V.right-1,Q,I.left+1,$);break;default:}if(H)return;if(g&&!WW(S,k,V)){A();return}if(!N&&m(S,k)){A();return}let U=!1;switch(u){case"top":{let Z=B?st/2:st*4,X=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i+st+1,he=D||B?I.bottom-st:I.top,we=D?B?I.bottom-st:I.top:I.bottom-st;U=bf(S,k,X,oe,me,oe,I.left,he,I.right,we);break}case"bottom":{let Z=B?st/2:st*4,X=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i-st,he=D||B?I.top+st:I.bottom,we=D?B?I.top+st:I.bottom:I.top+st;U=bf(S,k,X,oe,me,oe,I.left,he,I.right,we);break}case"left":{let Z=L?st/2:st*4,X=L||G?i+Z:i-Z,me=L?i-Z:G?i+Z:i-Z,oe=r+st+1,he=G||L?I.right-st:I.left,we=G?L?I.right-st:I.left:I.right-st;U=bf(S,k,he,I.top,we,I.bottom,oe,X,oe,me);break}case"right":{let Z=L?st/2:st*4,X=L||G?i+Z:i-Z,me=L?i-Z:G?i+Z:i-Z,oe=r-st,he=G||L?I.left+st:I.right,we=G?L?I.left+st:I.right:I.left+st;U=bf(S,k,oe,X,oe,me,he,I.top,we,I.bottom);break}default:}U?g||o.start(40,A):A()}};return n.__options={...e,blockPointerEvents:t},n}var s5,UW,st,a5=a(()=>{"use strict";ct();so();yo();Fa();s5=.1,UW=s5*s5,st=.5});function c5(e,t,o){let{reference:n,floating:r}=e,i=No(t),s=Dl(t),l=Ol(s),d=Jt(t),p=i==="y",f=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,g=n[l]/2-r[l]/2,h;switch(d){case"top":h={x:f,y:n.y-r.height};break;case"bottom":h={x:f,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:u};break;case"left":h={x:n.x-r.width,y:u};break;default:h={x:n.x,y:n.y}}let b=Uo(t);return b&&(h[s]+=g*(b==="end"?1:-1)*(o&&p?-1:1)),h}async function l5(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:g=!1,padding:h=0}=sr(t,e),b=Du(h),m=l[g?u==="floating"?"reference":"floating":u],x=Vr(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(m)))==null||o?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:f,strategy:d})),y=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,C=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),w=await(i.isElement==null?void 0:i.isElement(C))&&await(i.getScale==null?void 0:i.getScale(C))||{x:1,y:1},_=Vr(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:C,strategy:d}):y);return{top:(x.top-_.top+b.top)/w.y,bottom:(_.bottom-x.bottom+b.bottom)/w.y,left:(x.left-_.left+b.left)/w.x,right:(_.right-x.right+b.right)/w.x}}async function GW(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=Jt(o),l=Uo(o),d=No(o)==="y",p=u5.has(s)?-1:1,f=i&&d?-1:1,u=sr(t,e),{mainAxis:g,crossAxis:h,alignmentAxis:b}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return l&&typeof b=="number"&&(h=l==="end"?b*-1:b),d?{x:h*f,y:g*p}:{x:g*p,y:h*f}}var $W,d5,p5,u5,f5,m5,g5,h5,b5=a(()=>{"use strict";Fr();Fr();$W=50,d5=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:l5},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=c5(p,n,d),g=n,h=0,b={};for(let v=0;v<i.length;v++){let m=i[v];if(!m)continue;let{name:x,fn:y}=m,{x:C,y:w,data:_,reset:S}=await y({x:f,y:u,initialPlacement:n,placement:g,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});f=C??f,u=w??u,b[x]={...b[x],..._},S&&h<$W&&(h++,typeof S=="object"&&(S.placement&&(g=S.placement),S.rects&&(p=S.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):S.rects),{x:f,y:u}=c5(p,g,d)),v=-1)}return{x:f,y:u,placement:g,strategy:r,middlewareData:b}},p5=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:g,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:v=!0,...m}=sr(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let x=Jt(r),y=No(l),C=Jt(l)===l,w=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=g||(C||!v?[Al(l)]:Vk(l)),S=b!=="none";!g&&S&&_.push(...Fk(l,v,b,w));let k=[l,..._],E=await d.detectOverflow(t,m),N=[],O=((n=i.flip)==null?void 0:n.overflows)||[];if(f&&N.push(E[x]),u){let V=Lk(r,s,w);N.push(E[V[0]],E[V[1]])}if(O=[...O,{placement:r,overflows:N}],!N.every(V=>V<=0)){var M,W;let V=(((M=i.flip)==null?void 0:M.index)||0)+1,I=k[V];if(I&&(!(u==="alignment"?y!==No(I):!1)||O.every(B=>No(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:V,overflows:O},reset:{placement:I}};let D=(W=O.filter(G=>G.overflows[0]<=0).sort((G,B)=>G.overflows[1]-B.overflows[1])[0])==null?void 0:W.placement;if(!D)switch(h){case"bestFit":{var A;let G=(A=O.filter(B=>{if(S){let L=No(B.placement);return L===y||L==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(L=>L>0).reduce((L,F)=>L+F,0)]).sort((B,L)=>B[1]-L[1])[0])==null?void 0:A[0];G&&(D=G);break}case"initialPlacement":D=l;break}if(r!==D)return{reset:{placement:D}}}return{}}}},u5=new Set(["left","top"]);f5=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await GW(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},m5=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:y=>{let{x:C,y:w}=y;return{x:C,y:w}}},...p}=sr(e,t),f={x:o,y:n},u=await i.detectOverflow(t,p),g=No(r),h=Ou(g),b=f[h],v=f[g],m=(y,C)=>Mu(C+u[y==="y"?"top":"left"],C,C-u[y==="y"?"bottom":"right"]);s&&(b=m(h,b)),l&&(v=m(g,v));let x=d.fn({...t,[h]:b,[g]:v});return{...x,data:{x:x.x-o,y:x.y-n,enabled:{[h]:s,[g]:l}}}}}},g5=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:f=!0,crossAxis:u=!0}=sr(e,t),g={x:r,y:i},h=No(s),b=Ou(h),v=g[b],m=g[h],x=sr(p,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(o=x.mainAxis)!=null?o:0,crossAxis:(n=x.crossAxis)!=null?n:0};if(f){let _=b==="y"?"height":"width",S=l.reference[b]-l.floating[_]+y.mainAxis,k=l.reference[b]+l.reference[_]-y.mainAxis;v<S?v=S:v>k&&(v=k)}if(u){var C,w;let _=b==="y"?"width":"height",S=u5.has(Jt(s)),k=l.reference[h]-l.floating[_]+(S&&((C=d.offset)==null?void 0:C[h])||0)+(S?0:y.crossAxis),E=l.reference[h]+l.reference[_]+(S?0:((w=d.offset)==null?void 0:w[h])||0)-(S?y.crossAxis:0);m<k?m=k:m>E&&(m=E)}return{[b]:v,[h]:m}}}},h5=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=sr(e,t),d=await r.detectOverflow(t,l),p=Jt(o),f=Uo(o),u=No(o)==="y",{width:g,height:h}=n.floating,b,v;p==="top"||p==="bottom"?(b=p,v=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=p,b=f==="end"?"top":"bottom");let m=h-d.top-d.bottom,x=g-d.left-d.right,y=Si(h-d[b],m),C=Si(g-d[v],x),w=t.middlewareData.shift,_=!w,S=y,k=C;w!=null&&w.enabled.x&&(k=x),w!=null&&w.enabled.y&&(S=m),_&&!f&&(u?k=g-2*On(d.left,d.right):S=h-2*On(d.top,d.bottom)),await s({...t,availableWidth:k,availableHeight:S});let E=await r.getDimensions(i.floating);return g!==E.width||h!==E.height?{reset:{rects:!0}}:{}}}}});function w5(e){let t=Ht(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=Ri(o)!==i||Ri(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function Cy(e){return Ee(e)?e:e.contextElement}function Ya(e){let t=Cy(e);if(!Oe(t))return ir(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=w5(t),s=(i?Ri(o.width):o.width)/n,l=(i?Ri(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function v5(e){let t=Fe(e);return!hu()||!t.visualViewport?qW:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function YW(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Fe(e)}function Ms(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=Cy(e),s=ir(1);t&&(n?Ee(n)&&(s=Ya(n)):s=Ya(e));let l=YW(i,o,n)?v5(i):ir(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&n){let g=Fe(i),h=Ee(n)?Fe(n):n,b=g,v=bu(b);for(;v&&h!==b;){let m=Ya(v),x=v.getBoundingClientRect(),y=Ht(v),C=x.left+(v.clientLeft+parseFloat(y.paddingLeft))*m.x,w=x.top+(v.clientTop+parseFloat(y.paddingTop))*m.y;d*=m.x,p*=m.y,f*=m.x,u*=m.y,d+=C,p+=w,b=Fe(v),v=bu(b)}}return Vr({width:f,height:u,x:d,y:p})}function yf(e,t){let o=Rl(e).scrollLeft;return t?t.left+o:Ms(tr(e)).left+o}function _5(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-yf(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function KW(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=tr(n),l=t?Sl(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=ir(1),f=ir(0),u=Oe(n);if((u||!i)&&((It(n)!=="body"||ys(s))&&(d=Rl(n)),u)){let h=Ms(n);p=Ya(n),f.x=h.x+n.clientLeft,f.y=h.y+n.clientTop}let g=s&&!u&&!i?_5(s,d):ir(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+f.x+g.x,y:o.y*p.y-d.scrollTop*p.y+f.y+g.y}}function XW(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function ZW(e){let t=Rl(e),o=e.ownerDocument.body,n=On(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=On(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+yf(e),s=-t.scrollTop;return Ht(o).direction==="rtl"&&(i+=On(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function QW(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Fe(e),i=tr(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,f=0;if(s){let g=!hu()||t==="fixed";n?g||(p=-s.offsetLeft,f=-s.offsetTop):(l=s.width,d=s.height,g&&(p=s.offsetLeft,f=s.offsetTop))}if(yf(i)<=0){let g=i.ownerDocument,h=g.body,b=getComputedStyle(h),v=g.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,m=Math.abs(i.clientWidth-h.clientWidth-v),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?m/2:m;x<=JW&&(l-=x)}return{width:l,height:d,x:p,y:f}}function e$(e,t){let o=Ms(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=Ya(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function x5(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=QW(e,o,t);else if(t==="document")n=ZW(tr(e));else if(Ee(t))n=e$(t,o);else{let r=v5(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Vr(n)}function t$(e,t){let o=t.get(e);if(o)return o;let n=wi(e,[],!1).filter(l=>Ee(l)&&It(l)!=="body"),r=null,i=Ht(e).position==="fixed",s=i?er(e):e;for(;Ee(s)&&!or(s);){let l=Ht(s),d=gu(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(u=>u!==s):r=l,s=er(s)}return t.set(e,n),n}function o$(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Sl(t)?[]:t$(t,this._c):[].concat(o),n],l=x5(t,s[0],r),d=l.top,p=l.right,f=l.bottom,u=l.left;for(let g=1;g<s.length;g++){let h=x5(t,s[g],r);d=On(h.top,d),p=Si(h.right,p),f=Si(h.bottom,f),u=On(h.left,u)}return{width:p-u,height:f-d,x:u,y:d}}function n$(e){let{width:t,height:o}=w5(e);return{width:t,height:o}}function r$(e,t,o){let n=Oe(t),r=tr(t),i=o==="fixed",s=Ms(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=ir(0);if((n||!i)&&((It(t)!=="body"||ys(r))&&(l=Rl(t)),n)){let g=Ms(t,!0,i,t);d.x=g.x+t.clientLeft,d.y=g.y+t.clientTop}!n&&r&&(d.x=yf(r));let p=r&&!n&&!i?_5(r,l):ir(0),f=s.left+l.scrollLeft-d.x-p.x,u=s.top+l.scrollTop-d.y-p.y;return{x:f,y:u,width:s.width,height:s.height}}function Ry(e){return Ht(e).position==="static"}function y5(e,t){if(!Oe(e)||Ht(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return tr(e)===o&&(o=o.ownerDocument.body),o}function S5(e,t){let o=Fe(e);if(Sl(e))return o;if(!Oe(e)){let r=er(e);for(;r&&!or(r);){if(Ee(r)&&!Ry(r))return r;r=er(r)}return o}let n=y5(e,t);for(;n&&qC(n)&&Ry(n);)n=y5(n,t);return n&&or(n)&&Ry(n)&&!gu(n)?o:n||YC(e)||o}function s$(e){return Ht(e).direction==="rtl"}function R5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function a$(e,t,o){let n=null,r,i=tr(e);function s(){var f;clearTimeout(r),(f=n)==null||f.disconnect(),n=null}function l(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let g=e.getBoundingClientRect(),{left:h,top:b,width:v,height:m}=g;if(f||t(),!v||!m)return;let x=Ml(b),y=Ml(i.clientWidth-(h+v)),C=Ml(i.clientHeight-(b+m)),w=Ml(h),S={rootMargin:-x+"px "+-y+"px "+-C+"px "+-w+"px",threshold:On(0,Si(1,u))||1},k=!0;function E(N){let O=N[0].intersectionRatio;if(!R5(g,e.getBoundingClientRect()))return l();if(O!==u){if(!k)return l();O?l(!1,O):r=setTimeout(()=>{l(!1,1e-7)},1e3)}k=!1}try{n=new IntersectionObserver(E,{...S,root:i.ownerDocument})}catch{n=new IntersectionObserver(E,S)}n.observe(e)}let d=Fe(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function Xl(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=Cy(e),f=r||i?[...p?wi(p):[],...t?wi(t):[]]:[];f.forEach(x=>{r&&x.addEventListener("scroll",o),i&&x.addEventListener("resize",o)});let u=p&&l?a$(p,o,i):null,g=-1,h=null;s&&(h=new ResizeObserver(x=>{let[y]=x;y&&y.target===p&&h&&t&&(h.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var C;(C=h)==null||C.observe(t)})),o()}),p&&!d&&h.observe(p),t&&h.observe(t));let b,v=d?Ms(e):null;d&&m();function m(){let x=Ms(e);v&&!R5(v,x)&&o(),v=x,b=requestAnimationFrame(m)}return o(),()=>{var x;f.forEach(y=>{r&&y.removeEventListener("scroll",o),i&&y.removeEventListener("resize",o)}),u?.(),(x=h)==null||x.disconnect(),h=null,d&&cancelAnimationFrame(b)}}var qW,JW,i$,Kl,C5,k5,E5,T5,P5,wf,ky=a(()=>{"use strict";b5();Fr();ct();qW=ir(0);JW=25;i$=async function(e){let t=this.getOffsetParent||S5,o=this.getDimensions,n=await o(e.floating);return{reference:r$(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};Kl={convertOffsetParentRelativeRectToViewportRelativeRect:KW,getDocumentElement:tr,getClippingRect:o$,getOffsetParent:S5,getElementRects:i$,getClientRects:XW,getDimensions:n$,getScale:Ya,isElement:Ee,isRTL:s$};C5=f5,k5=m5,E5=p5,T5=h5,P5=g5,wf=(e,t,o)=>{let n=new Map,r=o??{},i={...Kl,...r.platform,_c:n};return d5(e,t,{...r,platform:i})}});function _f(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!_f(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!_f(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function M5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function I5(e,t){let o=M5(e);return Math.round(t*o)/o}function Ey(e){let t=Mt.useRef(e);return vf(()=>{t.current=e}),t}function O5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[f,u]=Mt.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[g,h]=Mt.useState(n);_f(g,n)||h(n);let[b,v]=Mt.useState(null),[m,x]=Mt.useState(null),y=Mt.useCallback(B=>{B!==S.current&&(S.current=B,v(B))},[]),C=Mt.useCallback(B=>{B!==k.current&&(k.current=B,x(B))},[]),w=i||b,_=s||m,S=Mt.useRef(null),k=Mt.useRef(null),E=Mt.useRef(f),N=d!=null,O=Ey(d),M=Ey(r),W=Ey(p),A=Mt.useCallback(()=>{if(!S.current||!k.current)return;let B={placement:t,strategy:o,middleware:g};M.current&&(B.platform=M.current),wf(S.current,k.current,B).then(L=>{let F={...L,isPositioned:W.current!==!1};V.current&&!_f(E.current,F)&&(E.current=F,A5.flushSync(()=>{u(F)}))})},[g,t,o,M,W]);vf(()=>{p===!1&&E.current.isPositioned&&(E.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[p]);let V=Mt.useRef(!1);vf(()=>(V.current=!0,()=>{V.current=!1}),[]),vf(()=>{if(w&&(S.current=w),_&&(k.current=_),w&&_){if(O.current)return O.current(w,_,A);A()}},[w,_,A,O,N]);let I=Mt.useMemo(()=>({reference:S,floating:k,setReference:y,setFloating:C}),[y,C]),D=Mt.useMemo(()=>({reference:w,floating:_}),[w,_]),G=Mt.useMemo(()=>{let B={position:o,left:0,top:0};if(!D.floating)return B;let L=I5(D.floating,f.x),F=I5(D.floating,f.y);return l?{...B,transform:"translate("+L+"px, "+F+"px)",...M5(D.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:L,top:F}},[o,l,D.floating,f.x,f.y]);return Mt.useMemo(()=>({...f,update:A,refs:I,elements:D,floatingStyles:G}),[f,A,I,D,G])}var Mt,N5,A5,l$,d$,vf,Ty,Py,Iy,Ny,Ay,My=a(()=>{"use strict";ky();ky();Mt=c(P(),1),N5=c(P(),1),A5=c(Xn(),1),l$=typeof document<"u",d$=function(){},vf=l$?N5.useLayoutEffect:d$;Ty=(e,t)=>{let o=C5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Py=(e,t)=>{let o=k5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Iy=(e,t)=>({fn:P5(e).fn,options:[e,t]}),Ny=(e,t)=>{let o=E5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Ay=(e,t)=>{let o=T5(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var Wo=a(()=>{"use strict";Nk();pE();Wu();uE();mE();gE();JE();QE();e5();o5();r5();i5();a5();My()});function D5({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,f]=Oy.useState(0),[u,g]=Oy.useState(0),h=p===0,b=Is(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let m=Ye(v);if(h&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===m||y===m||de(m,l)&&!m?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:h});return _u(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(v,m)=>{!e.select("open")&&!e.select("mounted")||(f(v),g(m))}),j(()=>{!n&&!r&&(f(0),g(0))},[n,r]),j(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,u+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,u,t]),Ju(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:u}),null}var Oy,L5=a(()=>{"use strict";"use client";Oy=c(P(),1);Ce();kx();Wo();zr();ln()});function Gt(e){let t=Sf.useContext(Dy);if(!e&&t===void 0)throw new Error(Be(27));return t}var Sf,Dy,dr=a(()=>{"use strict";"use client";Vt();Sf=c(P(),1),Dy=Sf.createContext(void 0)});var Ka,Ly=a(()=>{"use strict";Wa();Ka=class extends cn{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function F5(){let e=new cr;return new Ka(Object.freeze(H5(void 0,e)),Object.freeze(B5(e)),V5)}function H5(e,t,o,n=!1){return{...cf(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function B5(e){return{popupRef:Rf.createRef(),backdropRef:Rf.createRef(),internalBackdropRef:Rf.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Rf,V5,Cf,Vy=a(()=>{"use strict";Rf=c(P(),1);Wa();Ly();ln();V5={...lf,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Cf=class extends cn{constructor(t,o,n){let r=new cr,i=H5(t,r,o,n);super(i,B5(r),V5)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(ey(this.state,t,o.trigger)))}}});function z5(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:f,triggerId:u,defaultTriggerId:g=null}=t,h=e==="drawer",b=e==="alert-dialog",v=b?!0:d,m=b||l,x=b?"alertdialog":"dialog",y=Gt(!0),C=y!=null,w={modal:v,disablePointerDismissal:m,nested:C,role:x},_=qu((M,W)=>new Cf({open:r,openProp:n,activeTriggerId:g,triggerIdProp:u,...w},M,W),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",u),_.useSyncedValues(w),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let S=_.useState("open"),k=_.useState("mounted"),E=_.useState("payload");SE(_,S),Xu(_);let{forceUnmount:N}=Zu(S,_);j5.useImperativeHandle(p,()=>({unmount:N,close:()=>_.setOpen(!1,ue(te.imperativeAction))}),[N,_]);let O=S||k||f!=null;return(0,Zl.jsxs)(Dy.Provider,{value:_,children:[f&&(0,Zl.jsx)(Yu,{handle:f,store:_}),O&&(0,Zl.jsx)(D5,{store:_,parentContext:y?.context,isDrawer:h}),typeof o=="function"?o({payload:E}):o]})}var j5,Zl,U5=a(()=>{"use strict";"use client";j5=c(P(),1);L5();dr();Vy();ut();ft();ln();Zl=c(R(),1)});var W5,$5,G5=a(()=>{"use strict";"use client";W5=c(P(),1);dr();Me();fe();$5=W5.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Gt(),p=d.useState("open"),f=d.useState("nested"),u=d.useState("mounted"),g=d.useState("transitionStatus");return ie("div",t,{state:{open:p,transitionStatus:g},ref:[d.context.backdropRef,o],stateAttributesMapping:Ma,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!f})})});var q5,Y5,K5=a(()=>{"use strict";"use client";q5=c(P(),1);dr();Me();Cl();ut();ft();Y5=q5.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Gt(),f=p.useState("open"),{getButtonProps:u,buttonRef:g}=jo({disabled:s,native:l}),h={disabled:s};function b(v){f&&p.setOpen(!1,ue(te.closePress,v.nativeEvent))}return ie("button",t,{state:h,ref:[o,g],props:[{onClick:b},d,u]})})});var X5,Z5,J5=a(()=>{"use strict";"use client";X5=c(P(),1);dr();Me();Po();Z5=X5.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),ie("p",t,{ref:o,props:[{id:p},l]})})});function Ef(){let e=kf.useContext(Fy);if(e===void 0)throw new Error(Be(26));return e}var kf,Fy,Tf=a(()=>{"use strict";"use client";Vt();kf=c(P(),1),Fy=kf.createContext(void 0)});function p$(e){return Oe(e)&&e.tagName==="INPUT"}function By(e){return!!(p$(e)&&e.selectionStart!=null||Oe(e)&&e.tagName==="TEXTAREA")}function jy(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=Q5(e,t,"left"),p=Pf(e),f=Pf(t);o==="ltr"&&(d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-f.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-f.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=Q5(e,t,"top"),p=Pf(e),f=Pf(t);d-f.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-f.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function Q5(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function Pf(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var If,Nf,Af,Mf,Of,Df,Xa,Hy,e2,Jl=a(()=>{"use strict";ct();zr();If="ArrowUp",Nf="ArrowDown",Af="ArrowLeft",Mf="ArrowRight",Of="Home",Df="End",Xa=new Set([If,Nf,Af,Mf,Of,Df]),Hy="Shift",e2=[Hy,"Control","Alt","Meta"]});var t2,Lf=a(()=>{"use strict";t2="--nested-dialogs"});var Cde,kde,Ede,Tde,o2,Vf=a(()=>{"use strict";fe();Cde=T.open,kde=T.closed,Ede=T.startingStyle,Tde=T.endingStyle,o2="data-nested-dialog-open"});var Ff,Wy=a(()=>{"use strict";Pt();fe();Vf();Ff={...An,...To,nestedDialogOpen(e){return e?{[o2]:""}:null}}});var n2,r2,i2,s2=a(()=>{"use strict";"use client";n2=c(P(),1);Wo();dr();Me();Tf();xi();Jl();ln();Lf();Wy();r2=c(R(),1),i2=n2.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Gt(),f=p.useState("descriptionElementId"),u=p.useState("disablePointerDismissal"),g=p.useState("floatingRootContext"),h=p.useState("popupProps"),b=p.useState("modal"),v=p.useState("mounted"),m=p.useState("nested"),x=p.useState("nestedOpenDialogCount"),y=p.useState("open"),C=p.useState("openMethod"),w=p.useState("titleElementId"),_=p.useState("transitionStatus"),S=p.useState("role"),k=g.useState("floatingId");Ef(),Eo({open:y,ref:p.context.popupRef,onComplete(){y&&p.context.onOpenChangeComplete?.(!0)}});let E=l===void 0?vE(p.context.popupRef):l,N=x>0,O=p.useStateSetter("popupElement"),W=ie("div",t,{state:{open:y,nested:m,transitionStatus:_,nestedDialogOpen:N},props:[h,{id:k,"aria-labelledby":w,"aria-describedby":f,role:S,...ja,hidden:!v,onKeyDown(A){Xa.has(A.key)&&A.stopPropagation()},style:{[t2]:x}},d],ref:[o,p.context.popupRef,O],stateAttributesMapping:Ff});return(0,r2.jsx)(zl,{context:g,openInteractionType:C,disabled:!v,closeOnFocusOut:!u,initialFocus:E,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:W})})});function Za(e){return Ra(19)?e:e?"true":void 0}var Hf=a(()=>{"use strict";Qp()});var a2,c2,Bf,$y=a(()=>{"use strict";a2=c(P(),1),c2=c(R(),1),Bf=a2.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,c2.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var l2,Ql,d2,p2=a(()=>{"use strict";"use client";l2=c(P(),1);Hf();Wo();dr();Tf();$y();Ql=c(R(),1),d2=l2.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Gt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,Ql.jsx)(Fy.Provider,{value:n,children:(0,Ql.jsxs)(Bl,{ref:o,...r,children:[s&&l===!0&&(0,Ql.jsx)(Bf,{ref:i.context.internalBackdropRef,inert:Za(!d)}),t.children]})}):null})});var u2,f2,m2=a(()=>{"use strict";"use client";u2=c(P(),1);dr();Me();Po();f2=u2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("titleElementId",p),ie("h2",t,{ref:o,props:[{id:p},l]})})});function g2(e){let t=ed.useRef(""),o=ed.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:ed.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var ed,h2=a(()=>{"use strict";"use client";ed=c(P(),1)});function pr(e,t){let o=b2.useRef(e),n=Y(t);j(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var b2,Ja=a(()=>{"use strict";"use client";b2=c(P(),1);Ce();Ge()});function Gy(e,t){let o=Y((i,s)=>{(typeof e=="function"?e():e)||t(s||(Qe.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=g2(o);return td.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function x2(e){let[t,o]=td.useState(null),n=Gy(e,o);return pr(e,r=>{r&&!e&&o(null)}),td.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var td,qy=a(()=>{"use strict";"use client";td=c(P(),1);Ge();h2();nn();Ja()});var y2,w2,v2=a(()=>{"use strict";"use client";Vt();y2=c(P(),1);Ua();dr();yu();Me();fe();Es();ln();Po();Wo();qy();w2=tf(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:f,...u}=t,g=Gt(!0),b=df(f)??g;if(!b)throw new Error(Be(79));let v=at(d),m=b.useState("floatingRootContext"),x=b.useState("isOpenedByTrigger",v),y=b.useState("triggerPopupId",v),C=y2.useRef(null),{registerTrigger:w,isMountedByThisTrigger:_}=Ku(v,C,b,{payload:p}),{getButtonProps:S,buttonRef:k}=jo({disabled:s,native:l}),E=Wl(m),N=Gy(()=>b.select("open"),W=>{b.set("openMethod",W)}),O={disabled:s,open:x},M=b.useState("triggerProps",_);return ie("button",t,{state:O,ref:[k,o,w,C],props:[E.reference,M,N,{[zu]:"",id:v,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},u,S],stateAttributesMapping:Aa})})});var _2,S2,R2=a(()=>{"use strict";"use client";_2=c(P(),1);Me();dr();Tf();Wy();S2=_2.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=Ef(),p=Gt(),f=p.useState("open"),u=p.useState("nested"),g=p.useState("transitionStatus"),h=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),v=p.useStateSetter("viewportElement"),m=h>0;return ie("div",t,{enabled:d||b,state:{open:f,nested:u,transitionStatus:g,nestedDialogOpen:m},ref:[o,v],stateAttributesMapping:Ff,props:[{role:"presentation",hidden:!b,style:{pointerEvents:f?void 0:"none"},children:s},l]})})});function C2(){return new od}var od,k2=a(()=>{"use strict";Vy();ut();ft();$u();od=class extends Ba{constructor(){super(F5(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ue(te.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var E2=a(()=>{"use strict"});var Ape,Mpe,Ope,Dpe,Yy=a(()=>{"use strict";fe();Ape=T.open,Mpe=T.closed,Ope=T.startingStyle,Dpe=T.endingStyle});var jf=a(()=>{"use strict"});var Vpe,P2=a(()=>{"use strict";fe();Vpe=Ne.popupOpen});var Hpe,Bpe,jpe,zpe,Xy=a(()=>{"use strict";fe();Hpe=T.open,Bpe=T.closed,jpe=T.startingStyle,zpe=T.endingStyle});var N2=a(()=>{"use strict";E2();Yy();jf();Lf();Vf();P2();Xy()});function M2(e){let t=A2.useRef(!0);t.current&&(t.current=!1,e())}var A2,O2=a(()=>{"use strict";"use client";A2=c(P(),1)});function D2(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var L2=a(()=>{"use strict"});function Ur(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function V2(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!D2(e,t,(n,r)=>Ur(n,r,o)):e!==t}function Zy(e,t,o){return e?e.some(n=>n===void 0?!1:Ur(t,n,o)):!1}function nd(e,t,o){return e?e.findIndex(n=>n===void 0?!1:Ur(n,t,o)):-1}function m$(e,t){if(t!==Jy)return n=>Zy(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function Qy(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(m$(t,o)):nd(e,t,o);return r===-1?null:r}function F2(e,t,o,n,r,i){return Zy(n,t,r)?i!=null&&e>i&&Zy(n,o[i],r)?i:e:e===i?Qy(o,n,r,!0):i}function H2(e,t,o){return e.filter(n=>!Ur(t,n,o))}var Jy,rd=a(()=>{"use strict";L2();Jy=(e,t)=>Object.is(e,t)});function zf(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var B2=a(()=>{"use strict"});function g$(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function U2(e){return g$(e?.[0])}function h$(e){return U2(e)?e.flatMap(t=>t.items):e}function W2(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(U2(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function ew(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return zf(e)}function Pi(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?zf(e.value):zf(e)}function tw(e,t,o){function n(){return ew(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=h$(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function $2(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,z2.jsx)(j2.Fragment,{children:tw(r,t,o)},i)),n),[])}var j2,z2,Uf=a(()=>{"use strict";"use client";j2=c(P(),1);B2();z2=c(R(),1)});var G2,q2,ow=a(()=>{"use strict";G2="data-valid",q2="data-invalid"});var Os,b$,K2,Ot,$o=a(()=>{"use strict";ow();Os={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},b$={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},K2={disabled:!1,...b$},Ot={valid(e){return e===null?null:e?{[G2]:""}:{[q2]:""}}}});function lt(e=!0){let t=Wf.useContext(nw);if(t.setValidityData===Le&&!e)throw new Error(Be(28));return t}var Wf,x$,nw,vo=a(()=>{"use strict";"use client";Vt();Wf=c(P(),1);bt();Ta();$o();x$={invalid:void 0,name:void 0,validityData:{state:Os,errors:[],error:"",value:"",initialValue:null},setValidityData:Le,disabled:void 0,setTouched:Le,setDirty:Le,setFilled:Le,setFocused:Le,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:K2,registerFieldControl:Le,validation:{getValidationProps:(e,t=Ve)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Le,getInputControl:()=>null,commit:async()=>{},change:Le}},nw=Wf.createContext(x$)});function Ii(e,t,o,n,r=!0,i){let{registerFieldControl:s}=lt(),l=qe(()=>Symbol());j(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),j(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var id=a(()=>{"use strict";"use client";Ce();io();vo()});function po(){return $f.useContext(y$)}var $f,y$,Wr=a(()=>{"use strict";"use client";$f=c(P(),1);Ta();y$=$f.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Le,validationMode:"onSubmit",submitCountRef:{current:0}})});function _t(){return Gf.useContext(rw)}var Gf,rw,dn=a(()=>{"use strict";"use client";Gf=c(P(),1);Ta();rw=Gf.createContext({controlId:void 0,registerControlId:Le,resetControlId:Le,labelId:void 0,setLabelId:Le,messageIds:[],setMessageIds:Le,getDescriptionProps:e=>e})});function Ni(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=_t(),s=at(),l=qe(()=>Symbol()),d=iw.useRef(!1),p=iw.useRef(!1),f=Y(()=>{!d.current||r===Le||(d.current=!1,r(l.current,void 0))});return j(()=>{if(!o||r===Le){f();return}let u;if(t!==void 0)p.current=!0,u=t;else if(p.current)u=s;else{i();return}if(u===void 0){f();return}d.current=!0,r(l.current,u)},[t,o,r,i,s,l,f]),j(()=>f,[f]),(o?n:void 0)??t??s}var iw,sd=a(()=>{"use strict";"use client";iw=c(P(),1);Ce();Ge();io();Ta();Po();dn()});function ur(){return qf.useContext(sw)?.direction??"ltr"}var qf,sw,Qa=a(()=>{"use strict";"use client";qf=c(P(),1),sw=qf.createContext(void 0)});var wue,vue,aw=a(()=>{"use strict";fe();wue=Ne.popupOpen,vue=Ne.pressed});function ec(e,t,o){let{setFocused:n,focusOwnerRef:r}=lt(),i=Y(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Yf=a(()=>{"use strict";"use client";Ce();Ge();vo()});function Z2(e,t){let o=w$(t);return e.clientX>=o.left-Kf&&e.clientX<=o.right+Kf&&e.clientY>=o.top-Kf&&e.clientY<=o.bottom+Kf}function w$(e){let t=e.getBoundingClientRect(),o=Fe(e);if(Qe.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,f=Math.max(t.width,s,d),u=Math.max(t.height,l,p),g=f-t.width,h=u-t.height;return{left:t.left-g/2,right:t.right+g/2,top:t.top-h/2,bottom:t.bottom+h/2}}var Kf,J2=a(()=>{"use strict";Bt();nn();Kf=5});function Q2(e){return e==null?void 0:`${e}-label`}function eT(e,t){return e??t}var cw=a(()=>{"use strict";"use client"});function tT(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,f]=pn.useState(null),u=pn.useRef(null),g=an(o),h=pn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=O5({...e,elements:{...h,...p&&{reference:p}}}),v=pn.useCallback(C=>{let w=Ee(C)?{getBoundingClientRect:()=>C.getBoundingClientRect(),getClientRects:()=>C.getClientRects(),contextElement:C}:C;f(w),b.refs.setReference(w)},[b.refs]),m=pn.useMemo(()=>({...b.refs,setPositionReference:v,domReference:u}),[b.refs,v]),x=pn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),y=pn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:m,elements:x,nodeId:t,rootStore:n}),[b,m,x,t,n,l,d]);return j(()=>{s&&(u.current=s)},[s]),j(()=>{n.context.dataRef.current.floatingContext=y;let C=g?.nodesRef.current.find(w=>w.id===t);C&&(C.context=y)}),pn.useMemo(()=>({...b,context:y,refs:m,elements:x,rootStore:n}),[b,m,x,y,n])}var pn,oT=a(()=>{"use strict";"use client";pn=c(P(),1);Ce();My();ct();jr()});var v$,nT,rT=a(()=>{"use strict";Fr();v$=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:f=0}=sr(e,t)||{};if(p==null)return{};let u=Du(f),g={x:o,y:n},h=Dl(r),b=Ol(h),v=await s.getDimensions(p),m=h==="y",x=m?"top":"left",y=m?"bottom":"right",C=m?"clientHeight":"clientWidth",w=i.reference[b]+i.reference[h]-g[h]-i.floating[b],_=g[h]-i.reference[h],S=l.floating[C]||i.floating[b],k=w/2-_/2,E=S/2-v[b]/2-1,N=Math.min(u[x],E),O=Math.min(u[y],E),M=N,W=S-v[b]-O,A=S/2-v[b]/2+k,V=Mu(M,A,W),I=!d.arrow&&Uo(r)!=null&&A!==V&&i.reference[b]/2-(A<M?N:O)-v[b]/2<0,D=I?A<M?A-M:A-W:0;return{[h]:g[h]+D,data:{[h]:V,centerOffset:A-V-D,...I&&{alignmentOffset:D}},reset:I}}}),nT=(e,t)=>{let{name:o,fn:n}=v$(e);return{name:o,fn:n,options:[e,t]}}});var iT,sT=a(()=>{"use strict";iT={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var tc,lw=a(()=>{"use strict";tc={sideX:"left",sideY:"top"}});var Xf,Zf,aT,cT,lT,dT,pT,dw=a(()=>{"use strict";Xf="--available-width",Zf="--available-height",aT="--anchor-width",cT="--anchor-height",lT="--transform-origin",dT="--positioner-width",pT="--positioner-height"});function bT(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function gT(e,t,o){let{rects:n,placement:r}=e;return{side:bT(t,Jt(r),o),align:Uo(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function Jf(e){return _$(e,tT)}function _$(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:g=!1,inline:h,keepMounted:b=!1,floatingRootContext:v,mounted:m,collisionAvoidance:x,shift:y,nodeId:C,adaptiveOrigin:w,lazyFlip:_=!1,externalTree:S}=e,k=x.side||"flip",E=x.align||"flip",N=x.fallbackAxisSide||"end",O=y?.crossAxis??!1,M=y?.rootBoundary,W=typeof o=="function"?o:void 0,A=Y(W),V=W?A:o,I=Je(o),D=Je(m),B=ur()==="rtl",[L,F]=Go.useState(null);!m&&L!==null&&F(null);let K=_==="placement",$=L?Jt(L):null,Q=L&&K?Uo(L)||"center":null,H=$||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],U=Q||s,Z=U==="center"?H:`${H}-${U}`,X=p;typeof X=="number"?X={top:X,right:X,bottom:X,left:X}:X&&(X={top:X.top||0,right:X.right||0,bottom:X.bottom||0,left:X.left||0});let me=1,oe=r==="bottom"?me:0,he=r==="top"?me:0,we=r==="right"?me:0,ce=r==="left"?me:0,be={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:X},ee=Go.useRef(null),ge=Je(i),ae=Je(l),Re=typeof i!="function"?i:0,Xe=typeof l!="function"?l:0,le=[];h&&le.push(h),le.push(Ty(We=>{let no=gT(We,r,B),ho=typeof ge.current=="function"?ge.current(no):ge.current,Xt=typeof ae.current=="function"?ae.current(no):ae.current;return{mainAxis:ho,crossAxis:Xt,alignmentAxis:Xt}},[Re,Xe,B,r]));let Ae=E==="none"&&k!=="shift",ne=!Ae&&(f||O||k==="shift"),Ie=k==="none"?null:Ny({...be,padding:{top:X.top+me+oe,right:X.right+me+ce,bottom:X.bottom+me+he,left:X.left+me+we},mainAxis:!O&&k==="flip",crossAxis:E==="flip"?"alignment":!1,fallbackAxisSideDirection:N}),it=Ae?null:Py({...be,rootBoundary:M,mainAxis:E!=="none",crossAxis:ne,limiter:f||O?void 0:Iy(We=>{if(!ee.current)return{};let{width:no,height:ho}=ee.current.getBoundingClientRect(),Xt=No(Jt(We.placement)),Kn=Xt==="y"?no:ho,Co=Xt==="y"?X.left+X.right:X.top+X.bottom;return{offset:Kn/2+Co/2}})},[be,f,O,M,X,E]);k==="shift"||E==="shift"||U==="center"?le.push(it,Ie):le.push(Ie,it),le.push(Ay({...be,apply({elements:{floating:We},availableWidth:no,availableHeight:ho,rects:Xt}){if(!D.current)return;let Kn=We.style;Kn.setProperty(fT,`${no}px`),Kn.setProperty(mT,`${ho}px`);let Co=Fe(We).devicePixelRatio||1,{x:va,y:He,width:xt,height:ro}=Xt.reference,Tn=(Math.round((va+xt)*Co)-Math.round(va*Co))/Co,Pn=(Math.round((He+ro)*Co)-Math.round(He*Co))/Co;Kn.setProperty(aT,`${Tn}px`),Kn.setProperty(cT,`${Pn}px`)}}),nT(We=>({element:ee.current||ve(We.elements.floating).createElement("div"),padding:ee.current?u:0}),[u]),{name:"transformOrigin",fn(We){let{elements:{floating:no},middlewareData:ho,placement:Xt,platform:Kn,rects:Co,y:va}=We,He=Jt(Xt),xt=Uo(Xt),ro=No(He)==="y",Tn=ee.current,Pn=typeof i=="function"?i(gT(We,r,B)):i,gi;if(!Tn&&xt&&Math.abs(ro?ho.shift?.x||0:ho.shift?.y||0)<=1)gi=xt==="start"===(ro&&Kn.isRTL?.(no)===!0)?"100%":"0%";else{let ml=ro?ho.arrow?.x||0:ho.arrow?.y||0,jb=ro?Tn?.clientWidth||0:Tn?.clientHeight||0;gi=`${ml+jb/2}px`}let _a=He==="top"||He==="left"?`calc(100% + ${Pn}px)`:`${-Pn}px`;return ne&&ro&&Math.abs(ho.shift?.y||0)>Pn&&(_a=`${Co.reference.y+Co.reference.height/2-va}px`),no.style.setProperty(lT,ro?`${gi} ${_a}`:`${_a} ${gi}`),{}}},iT,w),j(()=>{!m&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[m,v]);let pt=Go.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:z,elements:J,x:Te,y:re,middlewareData:pe,update:Tt,placement:ht,context:tt,isPositioned:Lt,floatingStyles:Fo}=t({rootContext:v,open:b?m:void 0,placement:Z,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...We)=>Xl(...We,pt),nodeId:C,externalTree:S}),{sideX:mi,sideY:Mr}=pe.adaptiveOrigin||tc,Ho=Lt?n:"fixed",kn=Go.useMemo(()=>{let We;return Lt?w?We={position:Ho,[mi]:Te,[Mr]:re}:We={...Fo,position:Ho}:We={position:Ho,top:0,left:0},We[fT]="100vw",We[mT]="100vh",Lt||(We.opacity=0),We},[w,Ho,mi,Te,Mr,re,Fo,Lt]),Qo=Go.useRef(null);j(()=>{if(!m)return;let We=I.current,no=typeof We=="function"?We():We,Xt=(hT(no)?no.current:no)||null||null;Xt!==Qo.current&&(z.setPositionReference(Xt),Qo.current=Xt)},[m,z,V,I]),Go.useEffect(()=>{if(!m)return;let We=I.current;typeof We!="function"&&hT(We)&&We.current!==Qo.current&&(z.setPositionReference(We.current),Qo.current=We.current)},[m,z,V,I]),Go.useEffect(()=>{if(b&&m&&J.reference&&J.floating)return Xl(J.reference,J.floating,Tt,pt)},[b,m,J,Tt,pt]);let En=Jt(ht),At=bT(r,En,B),en=Uo(ht)||"center",qn=!!pe.hide?.referenceHidden;j(()=>{_&&m&&Lt&&(En!==H||K&&en!==U)&&F(ht)},[_,K,m,Lt,ht,En,en,H,U]);let Yn=Go.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),us=pe.arrow?.centerOffset!==0;return Go.useMemo(()=>({positionerStyles:kn,arrowStyles:Yn,arrowRef:ee,arrowUncentered:us,side:At,align:en,physicalSide:En,anchorHidden:qn,refs:z,context:tt,isPositioned:Lt,update:Tt}),[kn,Yn,ee,us,At,en,En,qn,z,tt,Lt,Tt])}function hT(e){return e!=null&&"current"in e}var Go,fT,mT,pw=a(()=>{"use strict";"use client";Go=c(P(),1);Fr();Bt();Ce();vi();Ge();Wo();oT();Qa();rT();sT();lw();dw();fT=Xf,mT=Zf});function oc(e){return e==="starting"?eE:Ve}var Qf=a(()=>{"use strict";bt();Es()});function em(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),ie("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},oc(n),r],stateAttributesMapping:An})}var uw=a(()=>{"use strict";"use client";fe();Me();Qf()});function yT(e,t,o,n){let[r,i]=xT.useState(!1);j(()=>{if(!e||!t||o==null){i(!1);return}let s=ve(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-S$)},[e,t,o]),_u(e&&(!t||r),n)}var xT,S$,wT=a(()=>{"use strict";"use client";xT=c(P(),1);Bt();kx();Ce();S$=20});var vT,_T,ST=a(()=>{"use strict";"use client";vT=c(P(),1);Me();_T=vT.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return ie("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var RT=a(()=>{"use strict"});var pfe,ufe,CT=a(()=>{"use strict";fe();pfe=Ne.popupOpen,ufe=Ne.pressed});var kT=a(()=>{"use strict"});var mfe,gfe,hfe,fw=a(()=>{"use strict";fe();mfe=Ne.popupOpen,gfe=T.startingStyle,hfe=T.endingStyle});var ET=a(()=>{"use strict";fw()});var yfe,wfe,vfe,_fe,mw=a(()=>{"use strict";fe();yfe=T.open,wfe=T.closed,vfe=T.startingStyle,_fe=T.endingStyle});var gw=a(()=>{"use strict"});var Rfe,Cfe,kfe,Efe,Tfe,hw=a(()=>{"use strict";fe();Rfe=T.open,Cfe=T.closed,kfe=T.anchorHidden,Efe=T.side,Tfe=T.align});var Ife,Nfe,Afe,Mfe,Ofe,Dfe,Lfe,bw=a(()=>{"use strict";fe();Ife=T.open,Nfe=T.closed,Afe=T.startingStyle,Mfe=T.endingStyle,Ofe=T.side,Dfe=T.align,Lfe=T.anchorHidden});var Ffe,Hfe,Bfe,jfe,xw=a(()=>{"use strict";fe();Ffe=T.open,Hfe=T.closed,Bfe=T.side,jfe=T.align});var MT=a(()=>{"use strict"});var OT=a(()=>{"use strict"});var Ai=a(()=>{"use strict"});var DT=a(()=>{"use strict";RT();CT();aw();kT();ET();mw();gw();hw();bw();xw();OT();Ai()});var LT,yw,VT=a(()=>{"use strict";"use client";LT=c(P(),1);yu();Me();yw=LT.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:f,buttonRef:u}=jo({disabled:i,focusableWhenDisabled:s,native:l});return ie("button",t,{state:{disabled:i},ref:[o,u],props:[p,f]})})});var FT=a(()=>{"use strict"});var ww=a(()=>{"use strict";VT();FT()});var HT=a(()=>{"use strict"});function om(){return tm.useContext(vw)}var tm,vw,nm=a(()=>{"use strict";"use client";tm=c(P(),1),vw=tm.createContext({disabled:!1})});function jT(e,t,o,n=!0,r,i){let[s,l]=BT.useState(),d=at(r?`${r}-label`:void 0),p=!!i?.trim(),u=e??(p?void 0:t)??s;return j(()=>{let g=e||t||p||!n?void 0:M$(o.current,d);s!==g&&l(g)}),u}function M$(e,t){let o=O$(e);if(o)return!o.id&&t&&(o.id=t),o.id||void 0}function O$(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let o=e.id;if(o){let r=e.nextElementSibling;if(r&&r.htmlFor===o)return r}let n=e.labels;return n&&n[0]}var BT,zT=a(()=>{"use strict";"use client";BT=c(P(),1);Ce();Po()});var UT=a(()=>{"use strict"});var Qfe,eme,WT=a(()=>{"use strict";Pt();Qfe=Pe.startingStyle,eme=Pe.endingStyle});var $T=a(()=>{"use strict";UT();HT();WT()});function Ls(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var rm=a(()=>{"use strict"});function Rw(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function GT(e,t){let o=null;for(let n of e.keys())if(Rw(n,t)){if(!n.validity.valid)return n;o??=n}return o}function qT(e){return{...Os,valid:!e,customError:e}}function Sw(e){return e&&e.validationMessage?[e.validationMessage]:[]}function YT(e){let{elementRef:t,formRef:o}=po(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:g}=e,{controlId:h,getDescriptionProps:b}=_t(),v=nt(),m=$r.useRef(null),x=qe(()=>new Map).current,y=$r.useRef(0),C=$r.useRef(null),w=$r.useCallback((N,O)=>(x.set(N,O),()=>{x.delete(N)}),[x]),_=Y(()=>{let N=GT(x,t.current);return N&&x.get(N)?.controlRef.current||null}),S=Y(async(N,O=!1)=>{y.current+=1;let M=y.current;function W(H,U=l){let Z=g.current??h;if(Z==null)return;let X=o.current.fields.get(Z);if(!X)return;let me=Ls(H,U);o.current.fields.set(Z,{...X,validityData:me})}function A(H,U){let Z=H.valid===!1?U:[];return{value:N,state:H,error:Z[0]??"",errors:Z,initialValue:i.initialValue}}function V(H,U){let Z=H.validity.customError?H.validationMessage:"",X=U.replace(/\r\n?/g,`
`);H.setCustomValidity(X),C.current=[H,X,Z]}function I(){let H=C.current;C.current=null,H&&(!H[0].willValidate||H[0].validationMessage===H[1])&&H[0].setCustomValidity(H[2])}function D(H,U,Z){let X=A(H,U);W(X,Z),n(X)}function G(H){let U=_w.reduce((X,me)=>(X[me]=H.validity[me],X),{}),Z=!1;for(let X of _w)if(X!=="valid"){if(X==="valueMissing"&&U[X])Z=!0;else if(U[X])return U}return Z&&!d.current&&(U.valid=!0,U.valueMissing=!1),U}function B(){return x.size>0?GT(x,t.current):m.current}let L=B();function F(){return L=B(),L?.willValidate?G(L):qT(!1)}if(O){if(p.valid!==!1||!L)return;if(!L.validity.valueMissing){I();let H=B(),U=H?.validity.customError?Sw(H):[];D(qT(U.length>0),U,!1);return}for(let H of _w)if(H!=="valid"&&H!=="valueMissing"&&H!=="customError"&&L.validity[H])return}v.clear(),I();let K=F(),$=Sw(L),Q=f();if($.length===0||Q){let H=Array.from(o.current.fields.values()).reduce((X,me)=>(me.name&&(X[me.name]=me.getValue()),X),{}),U=r(N,H),Z;if(typeof U=="object"&&U!==null&&"then"in U){if(K.valid===!1?D(K,$):(u==="onSubmit"||!i.state.customError)&&(K.valid=null,D(K,$)),Z=await U,M!==y.current)return;K=F()}else Z=U;$=Z?[].concat(Z).filter(Boolean):[],$.length>0?(K.valid=!1,K.customError=!0,L?.willValidate&&V(L,$.join(`
`))):$=Sw(L)}D(K,$)}),k=Y((N,O=!1)=>{if(v.clear(),y.current+=1,O)return;let M=f();M&&N!==""&&s?v.start(s,()=>{S(N)}):S(N,!M)}),E=$r.useCallback((N,O={})=>ot(b(O),p.valid===!1&&!p.disabled&&!N?{"aria-invalid":!0}:Ve),[b,p.disabled,p.valid]);return $r.useMemo(()=>({getValidationProps:E,inputRef:m,registeredInputs:x,registerInput:w,getInputControl:_,commit:S,change:k}),[E,x,w,_,S,k])}var $r,_w,Cw=a(()=>{"use strict";"use client";$r=c(P(),1);bt();so();Ge();io();dn();hi();$o();Wr();rm();_w=Object.keys(Os)});var KT=a(()=>{"use strict"});var XT=a(()=>{"use strict";KT()});var ZT=a(()=>{"use strict"});var JT=a(()=>{"use strict"});var gme,hme,QT=a(()=>{"use strict";Pt();gme=Pe.startingStyle,hme=Pe.endingStyle});var eP=a(()=>{"use strict";JT();QT();$C();ZT();WC()});function tP(e,t){let o=at(e);return j(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var oP=a(()=>{"use strict";"use client";Ce();Po()});function im(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=_t(),d=Y(h=>{l(h),r?.(h)}),p=tP(t,d),f=s??o;function u(h){if(i){i(h,f);return}if(!f)return;let b=j$(h.currentTarget,f);Oe(b)&&z$(b)}function g(h){let b=Ye(h.nativeEvent);Nn(b,"button,input,select,textarea")||(!h.defaultPrevented&&h.detail>1&&h.preventDefault(),!n&&u(h))}return n?{id:p,htmlFor:f,onMouseDown:g}:{id:p,onClick:g,onPointerDown(h){h.preventDefault()}}}function j$(e,t){let o=e.getRootNode();for(;Bo(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return ve(e).getElementById(t)}function z$(e){e.focus({focusVisible:!0})}var kw=a(()=>{"use strict";"use client";ct();Bt();Ge();zr();oP();dn()});var nc,nP,rP=a(()=>{"use strict";"use client";nc=c(P(),1);Ea();xi();Me();Pt();nP=nc.memo(nc.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=nc.useRef(null),{transitionStatus:f,setMounted:u}=Jn(l),h=ie("span",t,{ref:[o,p],state:{selected:l,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:To});return Eo({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||u(!1)}}),h}))});var iP=a(()=>{"use strict"});var sP=a(()=>{"use strict"});var Ome,Dme,aP=a(()=>{"use strict";fe();Ome=Ne.popupOpen,Dme=Ne.pressed});var Vme,Fme,cP=a(()=>{"use strict";Pt();Vme=Pe.startingStyle,Fme=Pe.endingStyle});var lP=a(()=>{"use strict";iP();aw();sP();aP();mw();gw();hw();bw();xw();MT();cP();fw();Ai()});var Ew=a(()=>{"use strict"});function pP(e){let t=sm.useContext(q$);if(t===void 0&&!e)throw new Error(Be(69));return t}var sm,q$,uP=a(()=>{"use strict";"use client";Vt();sm=c(P(),1),q$=sm.createContext(void 0)});function am(e){let[t,o]=fP.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var fP,Tw=a(()=>{"use strict";"use client";fP=c(P(),1)});function Pw(e){let t=Ht(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(Ri(o)!==i||Ri(n)!==s)&&(o=i,n=s),{width:o,height:n}}var mP=a(()=>{"use strict";Fr();ct()});var ad,cd,Iw=a(()=>{"use strict";ad="--popup-width",cd="--popup-height"});function bP(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=ka(t,!0),f=bo(),u=dm.useRef(null),g=Y(i),h=Y(s),b=dm.useMemo(()=>Y$(l,d),[l,d]);j(()=>{if(!r){u.current=null;return}if(!t||!o)return;let v=hP(t,b);Nw(t,"auto");let m=lm(t,"position","static"),x=lm(t,"transform","none"),y=lm(t,"scale","1"),C=hP(o,{[Xf]:"max-content",[Zf]:"max-content"});function w(){m(),x(),C(),y()}if(g?.(),u.current===null){cm(o,"max-content");let E=Pw(t);return u.current=E,cm(o,E),w(),h?.(null,E),v}cm(o,"max-content");let _=u.current,S=Pw(t);u.current=S,Nw(t,_),w(),h?.(_,S),cm(o,S);let k=new AbortController;return f.request(()=>{Nw(t,S),p(()=>{t.style.setProperty(ad,"auto"),t.style.setProperty(cd,"auto")},k.signal)}),()=>{k.abort(),f.cancel(),v()}},[n,t,o,p,f,r,g,h,b])}function Y$(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Ve:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function lm(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function hP(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(lm(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Le}function Nw(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(ad,o),e.style.setProperty(cd,n)}function cm(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(dT,o),e.style.setProperty(pT,n)}var dm,xP=a(()=>{"use strict";"use client";dm=c(P(),1);Zn();Ce();Ge();bt();su();mP();Iw();dw()});var yP,wP,pm,vP=a(()=>{"use strict";"use client";yP=c(P(),1);Qa();wP=c(R(),1),pm=function(t){let{direction:o="ltr"}=t,n=yP.useMemo(()=>({direction:o}),[o]);return(0,wP.jsx)(sw.Provider,{value:n,children:t.children})}});var _P=a(()=>{"use strict";vP();Qa()});var um=a(()=>{"use strict";_P()});var SP,RP=a(()=>{"use strict";Bt();Fr();lw();SP={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=Fe(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:tc};let u=await i.getOffsetParent?.(r),g={width:0,height:0};if(s==="fixed"&&d?.visualViewport)g={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let y=ve(r);g={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(g=await i.getDimensions(u));let h=Jt(l),b=t,v=o;h==="left"&&(b=g.width-(t+n.width)),h==="top"&&(v=g.height-(o+n.height));let m=h==="left"?"right":tc.sideX,x=h==="top"?"bottom":tc.sideY;return{x:b,y:v,data:{sideX:m,sideY:x}}}}});var CP,kP=a(()=>{"use strict";CP="data-activation-direction"});function IP(e){let{store:t,side:o,children:n}=e,r=ur(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),g=am(l?i:null),h=J$(s,d),b=to.useRef(null),[v,m]=to.useState(null),[x,y]=to.useState(null),C=to.useRef(null),w=to.useRef(null),_=ka(C,!0),S=bo(),k=to.useRef(null),[E,N]=to.useState(null),[O,M]=to.useState(!1);j(()=>(t.set("adaptiveOrigin",SP),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let W=Y(()=>{C.current?.style.setProperty("animation","none"),C.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),A=Y(L=>{C.current?.style.removeProperty("animation"),C.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),L&&N(L)}),V=Y(()=>{k.current?.abort();let L=new AbortController;k.current=L,_(()=>{m(null),N(null),b.current=null},L.signal)}),I=to.useRef(null);j(()=>{(!l||!p)&&(I.current=null)},[l,p]),j(()=>{if(l&&i&&g&&i!==g&&I.current!==i&&b.current){m(b.current),M(!0);let L=Z$(g,i);y(L),I.current=i}},[l,i,g]),j(()=>{v!=null&&(k.current?.abort(),M(!0),S.request(()=>{TP.flushSync(()=>{M(!1)}),V()}))},[h,v,V,S]),j(()=>{let L=C.current;if(!L)return;let F=ve(L).createElement("div");for(let K of Array.from(L.childNodes))F.appendChild(K.cloneNode(!0));b.current=F});let D=v!=null,G;D?G=(0,rc.jsxs)(to.Fragment,{children:[(0,rc.jsx)("div",{"data-previous":!0,inert:Za(!0),ref:w,style:{...E?{[ad]:`${E.width}px`,[cd]:`${E.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,rc.jsx)("div",{"data-current":!0,ref:C,"data-starting-style":O?"":void 0,children:n},h)]}):G=(0,rc.jsx)("div",{"data-current":!0,ref:C,children:n},h),j(()=>{let L=w.current;!L||!v||L.replaceChildren(...Array.from(v.childNodes))},[v]),bP({popupElement:f,positionerElement:u,mounted:p,content:d,onMeasureLayout:W,onMeasureLayoutComplete:A,side:o,direction:r});let B={activationDirection:X$(x),transitioning:D};return{children:G,state:B}}function X$(e){if(e)return`${EP(e.horizontal,5,"right","left")} ${EP(e.vertical,5,"down","up")}`}function EP(e,t,o,n){return e>t?o:e<-t?n:""}function Z$(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function J$(e,t){let[o,n]=to.useState(0),r=to.useRef(e),i=to.useRef(t),s=to.useRef(!1);return j(()=>{let l=r.current,d=i.current,p=e!==l,f=t!==d;p?(n(u=>u+1),s.current=!f):s.current&&f&&(n(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var to,TP,rc,PP,NP=a(()=>{"use strict";"use client";to=c(P(),1),TP=c(Xn(),1);Hf();Zn();Tw();Ce();Ge();Bt();su();xP();um();RP();Iw();kP();rc=c(R(),1),PP={activationDirection:e=>e?{[CP]:e}:null}});function fm(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var Aw=a(()=>{"use strict"});var AP=a(()=>{"use strict"});var Sge,Rge,Cge,kge,Mw=a(()=>{"use strict";fe();Sge=T.open,Rge=T.closed,Cge=T.side,kge=T.align});var Tge,Pge,Ige,Nge,Ow=a(()=>{"use strict";fe();Tge=T.open,Pge=T.closed,Ige=T.startingStyle,Nge=T.endingStyle});var Mge,Oge,Dw=a(()=>{"use strict";Pt();Mge=Pe.startingStyle,Oge=Pe.endingStyle});var Lw=a(()=>{"use strict"});var Vw=a(()=>{"use strict"});var Lge,Vge,Fge,Hge,Bge,jge,Fw=a(()=>{"use strict";fe();Lge=T.open,Vge=T.closed,Fge=T.startingStyle,Hge=T.endingStyle,Bge=T.side,jge=T.align});var Hw=a(()=>{"use strict"});var Uge,Wge,$ge,Gge,qge,Bw=a(()=>{"use strict";fe();Uge=T.open,Wge=T.closed,$ge=T.anchorHidden,Gge=T.side,qge=T.align});var jw=a(()=>{"use strict"});var Kge,Xge,zw=a(()=>{"use strict";Pt();Kge=Pe.startingStyle,Xge=Pe.endingStyle});var Jge,Qge,UP=a(()=>{"use strict";fe();Jge=Ne.popupOpen,Qge=Ne.pressed});var WP=a(()=>{"use strict"});var $P=a(()=>{"use strict"});var the,Uw=a(()=>{"use strict";fe();the=Ne.popupOpen});var qP=a(()=>{"use strict"});var YP=a(()=>{"use strict"});var KP=a(()=>{"use strict";AP();Mw();Ow();Ew();Dw();Lw();Vw();Fw();Hw();Bw();jw();zw();UP();WP();$P();Ai();Uw();qP();YP()});var XP=a(()=>{"use strict"});var rhe,ihe,ZP=a(()=>{"use strict";fe();rhe=Ne.popupOpen,ihe=Ne.pressed});var JP=a(()=>{"use strict";XP();ZP();Ow();Hw();Bw();Fw();Mw();Lw();Ew();Dw();Vw();jw();zw();Uw();Ai()});function QP(){return mm.useContext(aG)??cG}var mm,aG,cG,eI=a(()=>{"use strict";"use client";mm=c(P(),1),aG=mm.createContext(void 0),cG={disableStyleElements:!1}});var tI=a(()=>{"use strict"});var oI,nI=a(()=>{"use strict";"use client";Ua();U5();oI=ql(function(t){return z5("dialog",t)})});var uo={};yt(uo,{Backdrop:()=>$5,Close:()=>Y5,Description:()=>Z5,Handle:()=>od,Popup:()=>i2,Portal:()=>d2,Root:()=>oI,Title:()=>f2,Trigger:()=>w2,Viewport:()=>S2,createHandle:()=>C2});var rI=a(()=>{"use strict";G5();K5();J5();s2();p2();nI();R2();m2();v2();k2()});var She,Ww=a(()=>{"use strict";fe();She=Ne.popupOpen});var Mi=a(()=>{"use strict";rI();Yy();jf();Lf();Vf();Xy();Ww()});var sI=a(()=>{"use strict"});var aI=a(()=>{"use strict"});var khe,Ehe,The,Phe,cI=a(()=>{"use strict";fe();khe=T.open,Ehe=T.closed,The=T.startingStyle,Phe=T.endingStyle});function Vs(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var $w=a(()=>{"use strict"});var Ahe,Mhe,lI=a(()=>{"use strict";fe();Ahe=T.open,Mhe=T.closed});var dI=a(()=>{"use strict"});var pI=a(()=>{"use strict"});var Dhe,Lhe,Vhe,Fhe,uI=a(()=>{"use strict";fe();Dhe=T.open,Lhe=T.closed,Vhe=T.startingStyle,Fhe=T.endingStyle});var Bhe,jhe,zhe,Uhe,fI=a(()=>{"use strict";fe();Bhe=T.open,jhe=T.closed,zhe=T.startingStyle,Uhe=T.endingStyle});var mI=a(()=>{"use strict";pI();aI();uI();sI();cI();lI();dI();fI();Ww();jf()});function hm(e=!1){let t=gm.useContext(bG);if(!t&&!e)throw new Error(Be(86));return t}var gm,bG,Gw=a(()=>{"use strict";"use client";Vt();gm=c(P(),1),bG=gm.createContext(void 0)});var Oi,gI,bm,hI=a(()=>{"use strict";"use client";Oi=c(P(),1);Ge();io();Po();dn();gI=c(R(),1),bm=function(t){let o=at(),[n,r]=Oi.useState(o),[i,s]=Oi.useState(),[l,d]=Oi.useState([]),p=n===void 0?o:n,f=qe(()=>new Map),{messageIds:u}=_t(),g=Y((m,x)=>{let y=f.current;x===void 0?y.delete(m):y.set(m,x),r(C=>{if(y.size===0)return C;let w;for(let _ of y.values()){if(_===C)return C;w===void 0&&(w=_)}return w})}),h=Y(()=>{f.current.size===0&&r(o)}),b=Oi.useCallback(m=>{let x=m["aria-describedby"]?m["aria-describedby"].split(" "):[];return x.push(...u,...l),{...m,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[u,l]),v=Oi.useMemo(()=>({controlId:p,registerControlId:g,resetControlId:h,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,g,h,i,s,l,d,b]);return(0,gI.jsx)(rw.Provider,{value:v,children:t.children})}});var qw=a(()=>{"use strict";hI()});function bI(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:f}=po(),u=xm.useRef(null),g=xm.useRef(null),h=xm.useRef(!1),b=Y(()=>{let _=g.current;if(_)return _.getValue?_.getValue():_.value});function v(_){return _.value===void 0?b():_.value}let m=Y(()=>{let _=g.current;if(r.current=!0,!_){o(p.value);return}o(v(_))});function x(){let _=g.current;!_||!_.id||f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Ls(p,n),validate:m})}function y(_=g.current?.id){_&&f.current.fields.delete(_)}function C(_){if(h.current)return;h.current=!0;let S=v(_);d(k=>k.initialValue===S?k:{...k,initialValue:S})}j(()=>{let _=g.current;!_||!_.id||(s(i?void 0:_.name),f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Ls(p,n),validate:m}))},[f,b,n,i,s,m,p]),j(()=>{let _=f.current.fields;return()=>{let S=g.current?.id;S&&_.delete(S)}},[f]);let w=Y((_,S)=>{if(!S){u.current===_&&(u.current=null,t(void 0,!0),y(),g.current=null,s(void 0),l.current=void 0);return}let k=g.current?.id,E=u.current;E&&E!==_&&t(void 0,!0),u.current=_,g.current=S,i||s(S.name),l.current=S.id,k&&k!==S.id&&y(k),C(S),x()});return[m,w]}var xm,xI=a(()=>{"use strict";"use client";xm=c(P(),1);Ce();Ge();rm();Wr()});var zt,ym,xG,yI,wI=a(()=>{"use strict";"use client";zt=c(P(),1);Ce();Ge();vo();$o();Gw();Wr();qw();Me();Cw();xI();ym=c(R(),1),xG=zt.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=po(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:f=r,name:u,disabled:g=!1,invalid:h,dirty:b,touched:v,actionsRef:m,style:x,...y}=t,C=hm(!0)?.disabled,w=Y(d||(()=>null)),_=C||g,[S,k]=zt.useState(!1),[E,N]=zt.useState(!1),[O,M]=zt.useState(!1),[W,A]=zt.useState(!1),V=zt.useRef(void 0),I=b??E,D=v??S,G=zt.useRef(I),B=zt.useRef(void 0),[L,F]=zt.useState(),K=u??L;j(()=>{b!==void 0&&(G.current=b)},[b]);let $=Y(Re=>{b===void 0&&(Re&&(G.current=!0),N(Re))}),Q=Y(Re=>{v===void 0&&k(Re)}),H=Y(()=>f==="onChange"||f==="onSubmit"&&i.current>0),U=K&&Object.hasOwn(n,K)?n[K]:null,Z=!!(Array.isArray(U)?U.length:U),X=h===!0||Z,[me,oe]=zt.useState({state:Os,error:"",errors:[],value:null,initialValue:null}),he=!X&&(_?null:me.state.valid),we=zt.useMemo(()=>({disabled:_,touched:D,dirty:I,valid:he,filled:O,focused:W}),[_,D,I,he,O,W]),ce=YT({setValidityData:oe,validate:w,validityData:me,validationDebounceTime:p,invalid:X,markedDirtyRef:G,state:we,shouldValidateOnChange:H,validationMode:f,registeredFieldIdRef:B}),[be,ee]=bI({change:ce.change,commit:ce.commit,invalid:X,markedDirtyRef:G,name:u,setRegisteredFieldName:F,registeredFieldIdRef:B,setValidityData:oe,validityData:me});zt.useImperativeHandle(m,()=>({validate:be}),[be]);let ge=zt.useMemo(()=>({invalid:X,name:K,validityData:me,setValidityData:oe,disabled:_,setTouched:Q,setDirty:$,setFilled:M,setFocused:A,focusOwnerRef:V,validationMode:f,shouldValidateOnChange:H,state:we,registerFieldControl:ee,validation:ce}),[X,K,me,_,Q,$,M,A,f,H,we,ee,ce]),ae=ie("div",t,{ref:o,state:we,props:y,stateAttributesMapping:Ot});return(0,ym.jsx)(nw.Provider,{value:ge,children:ae})}),yI=zt.forwardRef(function(t,o){return(0,ym.jsx)(bm,{children:(0,ym.jsx)(xG,{...t,ref:o})})})});var ld,vI,_I=a(()=>{"use strict";"use client";ld=c(P(),1);vo();$o();Me();dn();kw();nm();vI=ld.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=lt(!1),f=om(),{labelId:u}=_t(),g={...p.state,disabled:p.disabled||f.disabled},h=ld.useRef(null),b=im({id:u??s,native:l});return ie("label",t,{ref:[o,h],state:g,props:[b,d],stateAttributesMapping:Ot})})});var Fs,Yw,yG,SI,RI=a(()=>{"use strict";"use client";Fs=c(P(),1);Ce();vo();dn();$o();Wr();Me();Po();xi();Pt();Ea();Yw=c(R(),1),yG={...Ot,...To},SI=Fs.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=at(r),{validityData:f,state:u,name:g}=lt(!1),{setMessageIds:h}=_t(),{errors:b}=po(),v=g&&Object.hasOwn(b,g)?b[g]:null,m=!!(Array.isArray(v)?v.length:v),x=typeof s=="string",y=!1;s===!0?y=!0:u.disabled?y=!1:x?y=!!f.state[s]:y=m||f.state.valid===!1;let{mounted:C,transitionStatus:w,setMounted:_}=Jn(y);j(()=>{if(!(!y||!p))return h(D=>D.concat(p)),()=>{h(D=>D.filter(G=>G!==p))}},[y,p,h]);let S=Fs.useRef(null),[k,E]=Fs.useState(null),[N,O]=Fs.useState(null),M=f.error;!x&&m?M=v:f.errors.length>1&&(M=f.errors);let W=M;Array.isArray(M)&&(W=M.length>1?(0,Yw.jsx)("ul",{children:M.map(D=>(0,Yw.jsx)("li",{children:D},D))}):M[0]);let A=Array.isArray(M)?JSON.stringify(M):M;y&&A!==N&&(O(A),E(W)),Eo({open:y,ref:S,onComplete(){y||_(!1)}});let V={...u,transitionStatus:w},I=ie("div",t,{ref:[o,S],state:V,props:[{id:p,children:y?W:k},d],stateAttributesMapping:yG,enabled:C});return C?I:null})});var CI,kI,EI=a(()=>{"use strict";"use client";CI=c(P(),1);Ce();vo();dn();$o();Po();Me();nm();kI=CI.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=at(r),p=lt(!1),f=om(),{setMessageIds:u}=_t(),g={...p.state,disabled:p.disabled||f.disabled};return j(()=>{if(d)return u(b=>b.concat(d)),()=>{u(b=>b.filter(v=>v!==d))}},[d,u]),ie("p",t,{ref:o,state:g,props:[{id:d},l],stateAttributesMapping:Ot})})});var wm,TI,PI=a(()=>{"use strict";"use client";wm=c(P(),1);Ce();Ge();so();vo();Yf();id();Wr();dn();sd();$o();Me();Ja();ut();ft();TI=wm.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:f,autoFocus:u=!1,style:g,...h}=t,{state:b,name:v,disabled:m,setTouched:x,setDirty:y,validityData:C,setFilled:w,validationMode:_,validation:S}=lt(),{clearErrors:k,elementRef:E,submitCountRef:N}=po(),O=m||d,M=v??s,W={...b,disabled:O},{labelId:A}=_t(),V=Ni({id:i}),I=l!==void 0,D=l==null?void 0:String(l),G=Y(()=>S.inputRef.current?.value);Ii(S.inputRef,V,D,G,!O,s),j(()=>{let $=D??S.inputRef.current?.value;$!==void 0&&w($!=="")},[D,f,S.inputRef,w]),pr(D,()=>{D!==void 0&&(k(M),y(D!==(C.initialValue??"")),S.change(D))});let B=wm.useRef(null),L=ec(O,B),F=nt();return ie("input",t,{ref:[o,B],state:W,props:[{id:V,disabled:O,name:M,ref:S.inputRef,"aria-labelledby":A,autoFocus:u,...I?{value:l}:{defaultValue:f},onChange($){let Q=$.currentTarget.value,H=ue(te.none,$.nativeEvent);p?.(Q,H),!I&&(y(Q!==(C.initialValue??"")),w(Q!==""),!$.nativeEvent.defaultPrevented&&!H.isCanceled&&(k(M),S.change(Q)))},onFocus(){L(!0)},onBlur($){if(x(!0),L(!1),_==="onBlur"){let Q=$.currentTarget.value;S.commit(Q),I&&queueMicrotask(()=>{let H=S.inputRef.current?.value;H!==void 0&&H!==Q&&H!==(C.initialValue??"")&&S.commit(H)})}},onKeyDown($){if($.currentTarget.tagName==="INPUT"&&$.key==="Enter"){x(!0);let Q=$.currentTarget.value,H=$.currentTarget.form;if(H&&H===E.current&&!$.defaultPrevented){let U=$.currentTarget,Z=N.current;F.start(0,()=>{N.current===Z&&S.commit(U.value)})}else S.commit(Q)}}},h,$=>S.getValidationProps(O,$)],stateAttributesMapping:Ot})})});var dd,II,NI,AI=a(()=>{"use strict";"use client";dd=c(P(),1);vo();rm();Ea();II=c(R(),1),NI=function(t){let{children:o}=t,{validityData:n,invalid:r}=lt(!1),i=dd.useMemo(()=>Ls(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=Jn(s),d=dd.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,II.jsx)(dd.Fragment,{children:o(d)})}});var vm,Kw,MI,OI=a(()=>{"use strict";"use client";vm=c(P(),1);vo();$o();Me();nm();qw();Kw=c(R(),1),MI=vm.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=lt(!1),f=p||s,u={...d,disabled:f},g=vm.useMemo(()=>({disabled:f}),[f]),h=ie("div",t,{ref:o,state:u,props:l,stateAttributesMapping:Ot});return(0,Kw.jsx)(bm,{children:(0,Kw.jsx)(vw.Provider,{value:g,children:h})})})});var St={};yt(St,{Control:()=>TI,Description:()=>kI,Error:()=>SI,Item:()=>MI,Label:()=>vI,Root:()=>yI,Validity:()=>NI});var DI=a(()=>{"use strict";wI();_I();RI();EI();PI();AI();OI()});var LI=a(()=>{"use strict"});var VI=a(()=>{"use strict"});var vxe,_xe,FI=a(()=>{"use strict";Pt();vxe=Pe.startingStyle,_xe=Pe.endingStyle});var HI=a(()=>{"use strict"});var BI=a(()=>{"use strict"});var un=a(()=>{"use strict";DI();LI();VI();FI();HI();ow();BI()});var jI=a(()=>{"use strict"});var zI=a(()=>{"use strict"});var UI=a(()=>{"use strict";jI();zI()});var WI=a(()=>{"use strict"});var $I,GI,pd,qI=a(()=>{"use strict";"use client";$I=c(P(),1);un();GI=c(R(),1),pd=$I.forwardRef(function(t,o){return(0,GI.jsx)(St.Control,{ref:o,...t})})});var YI=a(()=>{"use strict"});var _m=a(()=>{"use strict";qI();YI()});var Xw,KI=a(()=>{"use strict";Xw="data-composite-item-active"});function XI(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:g=tn}=e,[h,b]=Hs.useState(0),v=n!=null,m=Hs.useRef(null),x=ko(m,d),y=Hs.useRef([]),C=Hs.useRef(!1),w=Hs.useRef(null),_=s??h,S=Y((M,W=!1)=>{if(w.current=y.current[M]??null,(l??b)(M),W){let A=y.current[M];jy(m.current,A,i,o)}}),k=Y(M=>{if(M.size===0)return;if(C.current){let I=y.current,D=I.indexOf(w.current);if(D===-1){let G=I[_];!G||Br(I,_,u)?S(TG(I,u)):w.current=G}else D!==_&&S(D);return}C.current=!0;let W=Array.from(M.keys()),A=W.find(I=>I?.hasAttribute(Xw))??null,V=A?M.get(A)?.index??-1:-1;if(V!==-1)S(V);else if(Br(W,_,u)){let I=Ci(W,{disabledIndices:u});Hr(W,I)||S(I)}jy(m.current,A,i,o)});j(()=>{if(u==null||s!=null||!C.current)return;let M=y.current;if(Br(M,_,u)){let W=Ci(M,{disabledIndices:u});Hr(M,W)||S(W)}},[u,s,_,y,S]);let E=Y((M,W,A)=>r?r(M,W,A,y):A),N=Y(M=>{let W=M.key===Of||M.key===Df;if(!Xa.has(M.key)||!p&&W||PG(M,g)||!m.current)return;let V=i==="rtl",I=V?Af:Mf,D=V?Mf:Af,G=o==="vertical"?Nf:I,B=o==="vertical"?If:D,L=Ye(M.nativeEvent);if(L!=null&&By(L)&&!fm(L)){let U=L.selectionStart,Z=L.selectionEnd,X=L.value;if(U==null||M.shiftKey||U!==Z||M.key!==B&&U<X.length||M.key!==G&&U>0)return}let F=_,K=Rs(y,u),$=La(y,u);n!=null&&(F=n({disabledIndices:u,elementsRef:y,event:M,highlightedIndex:_,loopFocus:t,maxIndex:$,minIndex:K,onLoop:E,orientation:o,rtl:V}));let Q=o!=="vertical"&&M.key===I||o!=="horizontal"&&M.key===Nf,H=o!=="vertical"&&M.key===D||o!=="horizontal"&&M.key===If;p&&(M.key===Of?F=K:M.key===Df&&(F=$)),F===_&&(Q||H)&&(t&&F===$&&Q?(F=K,r&&(F=r(M,_,F,y))):t&&F===K&&H?(F=$,r&&(F=r(M,_,F,y))):F=Ci(y.current,{startingIndex:F,decrement:H,disabledIndices:u})),F!==_&&!Hr(y.current,F)&&(f&&M.stopPropagation(),(v||W||Q||H)&&M.preventDefault(),S(F,!0),queueMicrotask(()=>{y.current[F]?.focus()}))});return{props:{ref:x,onFocus(M){let W=m.current,A=Ye(M.nativeEvent);!W||A==null||!By(A)||A.setSelectionRange(0,A.value.length)},onKeyDown:N},highlightedIndex:_,onHighlightedIndexChange:S,elementsRef:y,onMapChange:k,relayKeyboardEvent:N}}function TG(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||Br(e,n,t))){if(r.hasAttribute(Xw))return n;o===-1&&(o=n)}}return Math.max(o,0)}function PG(e,t){for(let o of e2)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var Hs,ZI=a(()=>{"use strict";"use client";Hs=c(P(),1);Aw();Ge();fs();Ce();bt();Jl();KI();zr()});function QI(e){let{render:t,className:o,style:n,refs:r=tn,props:i=tn,state:s=Ve,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:f,grid:u,loopFocus:g,onLoop:h,enableHomeAndEndKeys:b,onMapChange:v,stopEventPropagation:m=!0,rootRef:x,disabledIndices:y,modifierKeys:C,highlightItemOnHover:w=!1,tag:_="div",...S}=e,k=ur(),{props:E,highlightedIndex:N,onHighlightedIndexChange:O,elementsRef:M,onMapChange:W,relayKeyboardEvent:A}=XI({grid:u,loopFocus:g,onLoop:h,orientation:f,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:x,stopEventPropagation:m,enableHomeAndEndKeys:b,direction:k,disabledIndices:y,modifierKeys:C}),V=ie(_,e,{state:s,ref:r,props:[E,...i,S],stateAttributesMapping:l}),I=JI.useMemo(()=>({highlightedIndex:N,onHighlightedIndexChange:O,highlightItemOnHover:w,relayKeyboardEvent:A}),[N,O,w,A]);return(0,Zw.jsx)(ux.Provider,{value:I,children:(0,Zw.jsx)(lu,{elementsRef:M,onMapChange:D=>{v?.(D),W(D)},children:V})})}var JI,Zw,e4=a(()=>{"use strict";"use client";JI=c(P(),1);bt();lx();ZI();fx();Me();Qa();Zw=c(R(),1)});var t4=a(()=>{"use strict"});var o4=a(()=>{"use strict";t4()});var n4=a(()=>{"use strict"});var r4=a(()=>{"use strict";n4()});var i4=a(()=>{"use strict"});var s4=a(()=>{"use strict"});var Xxe,Zxe,Jxe,Qxe,a4=a(()=>{"use strict";fe();Xxe=T.open,Zxe=T.closed,Jxe=T.startingStyle,Qxe=T.endingStyle});var c4=a(()=>{"use strict"});var tye,oye,l4=a(()=>{"use strict";fe();tye=Ne.popupOpen,oye=Ne.pressed});var rye,iye,sye,aye,cye,d4=a(()=>{"use strict";fe();rye=T.open,iye=T.closed,sye=T.anchorHidden,aye=T.side,cye=T.align});var dye,pye,uye,fye,p4=a(()=>{"use strict";fe();dye=T.open,pye=T.closed,uye=T.startingStyle,fye=T.endingStyle});var gye,hye,bye,xye,yye,wye,vye,u4=a(()=>{"use strict";fe();gye=T.open,hye=T.closed,bye=T.startingStyle,xye=T.endingStyle,yye=T.anchorHidden,wye=T.side,vye=T.align});var Sye,Rye,Cye,kye,f4=a(()=>{"use strict";fe();Sye=T.open,Rye=T.closed,Cye=T.side,kye=T.align});var m4=a(()=>{"use strict"});var Tye,g4=a(()=>{"use strict";fe();Tye=Ne.popupOpen});var h4=a(()=>{"use strict";c4();a4();l4();i4();d4();p4();s4();u4();f4();m4();g4()});var b4=a(()=>{"use strict"});var x4=a(()=>{"use strict"});var y4=a(()=>{"use strict"});var w4=a(()=>{"use strict"});var v4=a(()=>{"use strict"});var _4=a(()=>{"use strict"});var S4=a(()=>{"use strict"});var R4=a(()=>{"use strict"});var C4=a(()=>{"use strict";b4();x4();y4();w4();v4();_4();S4();R4()});var k4=a(()=>{"use strict"});var E4=a(()=>{"use strict"});var T4=a(()=>{"use strict"});var P4=a(()=>{"use strict";k4();E4();T4();Ai()});var I4=a(()=>{"use strict"});var Mye,Oye,N4=a(()=>{"use strict";fe();Mye=Ne.popupOpen,Oye=Ne.pressed});var A4=a(()=>{"use strict"});var Lye,Vye,Fye,Hye,Bye,M4=a(()=>{"use strict";fe();Lye=T.open,Vye=T.closed,Fye=T.anchorHidden,Hye=T.side,Bye=T.align});var O4=a(()=>{"use strict"});var zye,Uye,Wye,$ye,Gye,qye,D4=a(()=>{"use strict";fe();zye=T.open,Uye=T.closed,Wye=T.startingStyle,$ye=T.endingStyle,Gye=T.side,qye=T.align});var Kye,Xye,Zye,Jye,L4=a(()=>{"use strict";fe();Kye=T.open,Xye=T.closed,Zye=T.side,Jye=T.align});var ewe,twe,owe,nwe,V4=a(()=>{"use strict";fe();ewe=T.open,twe=T.closed,owe=T.startingStyle,nwe=T.endingStyle});var F4=a(()=>{"use strict"});var H4=a(()=>{"use strict"});var B4=a(()=>{"use strict";I4();N4();A4();M4();O4();D4();L4();V4();F4();H4()});var Sm,j4,z4,U4,W4=a(()=>{"use strict";"use client";Sm=c(P(),1),j4=c(Xn(),1);Wu();z4=c(R(),1),U4=Sm.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:f}=Uu({container:r,ref:o,componentProps:t,elementProps:d});return!f&&!p?null:(0,z4.jsxs)(Sm.Fragment,{children:[f,p&&j4.createPortal(n,p)]})})});var $4=a(()=>{"use strict"});var cwe,G4=a(()=>{"use strict";fe();cwe=Ne.popupOpen});var q4=a(()=>{"use strict"});var dwe,pwe,uwe,fwe,mwe,Y4=a(()=>{"use strict";fe();dwe=T.open,pwe=T.closed,uwe=T.anchorHidden,fwe=T.side,mwe=T.align});var hwe,bwe,xwe,ywe,wwe,vwe,K4=a(()=>{"use strict";fe();hwe=T.open,bwe=T.closed,xwe=T.startingStyle,ywe=T.endingStyle,wwe=T.side,vwe=T.align});var Swe,Rwe,Cwe,kwe,X4=a(()=>{"use strict";fe();Swe=T.open,Rwe=T.closed,Cwe=T.side,kwe=T.align});var Twe,Pwe,Iwe,Nwe,Z4=a(()=>{"use strict";fe();Twe=T.open,Pwe=T.closed,Iwe=T.startingStyle,Nwe=T.endingStyle});var J4=a(()=>{"use strict"});var Q4=a(()=>{"use strict"});var eN=a(()=>{"use strict";$4();G4();q4();Y4();K4();X4();Z4();J4();Q4()});var tN=a(()=>{"use strict"});var oN=a(()=>{"use strict"});var nN=a(()=>{"use strict"});var rN=a(()=>{"use strict"});var iN=a(()=>{"use strict"});var sN=a(()=>{"use strict"});var aN=a(()=>{"use strict";oN();tN();nN();rN();iN();sN()});var cN=a(()=>{"use strict"});var Jw,lN,dN=a(()=>{"use strict";"use client";Jw=c(P(),1),lN=Jw.createContext(void 0)});var pN=a(()=>{"use strict"});var Lwe,Vwe,uN=a(()=>{"use strict";Pt();Lwe=Pe.startingStyle,Vwe=Pe.endingStyle});var fN=a(()=>{"use strict";pN();cN();uN()});var Dn,Qw,Tq,ev,mN=a(()=>{"use strict";"use client";Dn=c(P(),1);au();Ce();fs();Ge();Po();zr();Jl();e4();vo();id();$o();Cw();Gw();Wr();dn();Ja();dN();Qw=c(R(),1),Tq=[Hy],ev=Dn.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:f,form:u,name:g,inputRef:h,id:b,style:v,...m}=t,{setTouched:x,setFocused:y,validationMode:C,name:w,disabled:_,state:S,validation:k,setDirty:E,setFilled:N,validityData:O}=lt(),{labelId:M}=_t(),{clearErrors:W,elementRef:A}=po(),V=hm(!0),I=_||i,D=w??g,G=at(b),[B,L]=hs({controlled:p,default:f,name:"RadioGroup",state:"value"}),[F,K]=Dn.useState(!1),$=Y((ae,Re)=>{d?.(ae,Re),!Re.isCanceled&&L(ae)}),Q=k.getInputControl,H=Dn.useMemo(()=>({get current(){return Q()}}),[Q]),U=Dn.useRef(null),Z=Dn.useRef(null),X=ko(U,h),me=Dn.useRef(X),oe=Y(ae=>{U.current===ae&&me.current===X||(me.current=X,X?.(ae))});j(()=>{oe(U.current)},[X,oe]);let he=Y(ae=>{if(ae){if(!ae.disabled){Z.current||(Z.current=ae);let Re=U.current;(ae.checked||Re==null||Re.disabled)&&oe(ae)}return()=>{Z.current===ae&&(Z.current=null),U.current===ae&&oe(null)}}}),we=Y(()=>{let ae=A.current;if(!ae)return B??null;for(let Re of k.registeredInputs.keys())if(Re.checked&&Rw(Re,ae))return B??null;return null});Ii(H,G,B??null,we,!I,g),pr(B,()=>{W(D),E(B!==O.initialValue),N(B!=null),k.change(B);let ae=Z.current;B==null&&ae&&!ae.disabled&&oe(ae)});let ce=M??V?.legendId,be={...S,disabled:I??!1,required:l??!1,readOnly:s??!1},ee=Dn.useMemo(()=>({checkedValue:B,disabled:I,form:u,validation:k,name:D,readOnly:s,registerInputRef:he,required:l,setCheckedValue:$,setTouched:K,touched:F}),[B,I,u,k,D,s,he,l,$,K,F]),ge={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":I||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(K(!1),x(!0),y(!1),C==="onBlur"&&k.commit(B))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&K(!0)}};return(0,Qw.jsx)(lN.Provider,{value:ee,children:(0,Qw.jsx)(QI,{render:n,className:r,style:v,state:be,props:[ge,m,ae=>k.getValidationProps(I??!1,ae)],refs:[o],stateAttributesMapping:Ot,enableHomeAndEndKeys:!1,modifierKeys:Tq})})})});var gN=a(()=>{"use strict"});var tv=a(()=>{"use strict";mN();gN()});var hN,Rm,ud,ov=a(()=>{"use strict";hN=c(R(),1),Rm="base-ui-disable-scrollbar",ud={className:Rm,getElement(e){return(0,hN.jsx)("style",{nonce:e,href:Rm,precedence:"base-ui:low",children:`.${Rm}{scrollbar-width:none}.${Rm}::-webkit-scrollbar{display:none}`})}}});var bN=a(()=>{"use strict"});var xN=a(()=>{"use strict"});var yN=a(()=>{"use strict"});function ic(e,t){return Math.max(0,e-t)}function sc(e,t){if(t<=0)return 0;let o=Vs(e,0,t),n=o,r=t-o,i=n<=qo,s=r<=qo;return i&&s?n<=r?0:t:i?0:s?t:o}var qo,Cm=a(()=>{"use strict";$w();qo=1});var wN=a(()=>{"use strict"});var vN=a(()=>{"use strict"});var _N=a(()=>{"use strict"});var SN=a(()=>{"use strict"});var RN=a(()=>{"use strict"});var CN=a(()=>{"use strict"});var kN=a(()=>{"use strict";_N();xN();bN();wN();SN();vN();yN();RN();CN()});function dt(){let e=ac.useContext(nv);if(e===void 0)throw new Error(Be(60));return e}function km(){let e=ac.useContext(rv);if(e===void 0)throw new Error(Be(61));return e}var ac,nv,rv,_o=a(()=>{"use strict";"use client";Vt();ac=c(P(),1),nv=ac.createContext(void 0),rv=ac.createContext(void 0)});var EN,TN=a(()=>{"use strict";rd();Uf();EN={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Pi(t,n)!==""},hasNullItemLabel:(e,t)=>t?W2(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>Ur(t,r,o)):Ur(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function PN(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:f,disabled:u=!1,readOnly:g=!1,required:h=!1,modal:b=!0,actionsRef:v,inputRef:m,onOpenChangeComplete:x,items:y,multiple:C=!1,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:S=Jy,highlightItemOnHover:k=!0,children:E}=e,{clearErrors:N}=po(),{setDirty:O,setTouched:M,setFocused:W,validityData:A,setFilled:V,name:I,disabled:D,validation:G,validationMode:B}=lt(),L=Ni({id:t}),F=D||u,K=I??d,[$,Q]=hs({controlled:o,default:C?n??tn:n,name:"Select",state:"value"}),[H,U]=hs({controlled:i,default:s,name:"Select",state:"open"}),Z=gt.useRef([]),X=gt.useRef([]),me=gt.useRef(null),oe=gt.useRef(null),he=gt.useRef(0),we=gt.useRef(null),ce=gt.useRef([]),be=gt.useRef(!1),ee=gt.useRef(null),ge=gt.useRef(null),ae=gt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Re=gt.useRef(!1),Xe=gt.useRef($),{openMethod:le,triggerProps:Ae}=x2(H),ne=qe(()=>new cn({id:L,labelId:void 0,modal:b,multiple:C,disabled:F,readOnly:g,required:h,highlightItemOnHover:k,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:S,value:$,open:H,mounted:H,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Ve,triggerProps:Ve,itemRoot:{props:Ve,multiple:C,disabled:F,readOnly:g,isItemEqualToValue:S},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Le,setOpen:Le,handleScrollArrowVisibility:Le,onOpenChangeComplete:Le,listRef:Z,popupRef:me,scrollHandlerRef:oe,scrollArrowsMountedCountRef:he,valueRef:we,valuesRef:ce,labelsRef:X,typingRef:be,selectionRef:ae,firstItemTextRef:ee,selectedItemTextRef:ge,alignItemWithTriggerActiveRef:Re,initialValueRef:Xe},EN)).current,[Ie,it]=gt.useState(!1),{mounted:pt,transitionStatus:z,forceUnmount:J}=Gu({open:H,ref:me,preventUnmountOnClose:Ie,setPreventUnmountOnClose:it,onUnmount(){ne.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),Te=ne.useState("activeIndex"),re=ne.useState("selectedIndex"),pe=ne.useState("triggerElement"),Tt=ne.useState("positionerElement"),ht=am(le),tt=le??ht,Lt=gt.useMemo(()=>C?"":Pi($,_),[C,$,_]),Fo=gt.useMemo(()=>C&&Array.isArray($)?$.map(He=>Pi(He,_)):Pi($,_),[C,$,_]),mi=Je(pe),Mr=Y(()=>Fo);Ii(mi,L,$,Mr,!F,d);let Ho=C?Array.isArray($)&&$.length>0:$!=null&&Lt!=="";j(()=>{V(Ho)},[Ho,V]),j(function(){let xt=Qy(ce.current,$,S,C);xt===null&&(ge.current=null),!H&&ne.set("selectedIndex",xt)},[C,H,$,S,ne]),pr($,()=>{N(K),O(V2($,A.initialValue,S)),G.change($)});let kn=Y((He,xt)=>{let ro=xt,Tn=ty(ro);l?.(He,ro),!xt.isCanceled&&(He||it(Tn()),U(He),!He&&(xt.reason===te.focusOut||xt.reason===te.outsidePress)&&(M(!0),W(!1),B==="onBlur"&&G.commit($)))});gt.useImperativeHandle(v,()=>({unmount:J,close:()=>{ne.state.open&&kn(!1,ue(te.imperativeAction))}}),[J,kn,ne]);let Qo=Y((He,xt)=>{r?.(He,xt),!xt.isCanceled&&Q(He)}),En=Y(He=>{let xt=ic(He.scrollHeight,He.clientHeight),ro=sc(He.scrollTop,xt),Tn=ro>0,Pn=ro<xt;ne.set("scrollUpArrowVisible",Tn),ne.set("scrollDownArrowVisible",Pn)}),At=fy({open:H,onOpenChange:kn,elements:{reference:pe,floating:Tt}}),en=Wl(At,{enabled:!F,event:"mousedown"}),qn=Is(At),Yn=vy(At,{enabled:!F,listRef:Z,activeIndex:Te,selectedIndex:re,disabledIndices:tn,onNavigate(He){He===null&&!H||ne.set("activeIndex",He)},focusItemOnHover:k}),us=_y(At,{enabled:!F&&(H||!g&&!C),listRef:X,activeIndex:Te,selectedIndex:re,disabledIndices:He=>fm(Z.current[He]),onMatch(He){H?ne.set("activeIndex",He):Qo(ce.current[He],ue(te.none))},onTyping(He){be.current=He}}),We=gt.useMemo(()=>ot(us.reference,Yn.reference,qn.reference,en.reference,Ae),[en.reference,us.reference,Yn.reference,qn.reference,Ae]),no=gt.useMemo(()=>ot(ja,us.floating,Yn.floating,qn.floating),[us.floating,Yn.floating,qn.floating]),ho=Yn.item??Ve,Xt=gt.useMemo(()=>({props:ho,multiple:C,disabled:F,readOnly:g,isItemEqualToValue:S}),[ho,C,F,g,S]);ne.useContextCallback("setValue",Qo),ne.useContextCallback("setOpen",kn),ne.useContextCallback("handleScrollArrowVisibility",En),ne.useContextCallback("onOpenChangeComplete",x),M2(()=>{ne.update({popupProps:no,triggerProps:We,itemRoot:Xt})}),ne.useSyncedValues({id:L,modal:b,multiple:C,disabled:F,readOnly:g,required:h,highlightItemOnHover:k,value:$,open:H,mounted:pt,transitionStatus:z,popupProps:no,triggerProps:We,itemRoot:Xt,items:y,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:S,openMethod:tt});let Kn=ko(m,G.inputRef),Co=C?void 0:K,va=gt.useMemo(()=>!C||!Array.isArray($)||!K?null:$.map(He=>{let xt=Pi(He,_);return(0,cc.jsx)("input",{type:"hidden",form:p,name:K,value:xt,disabled:F},xt)}),[C,$,p,K,_,F]);return(0,cc.jsxs)(nv.Provider,{value:ne,children:[(0,cc.jsx)(rv.Provider,{value:At,children:E}),(0,cc.jsx)("input",{...G.getValidationProps(F,{onFocus(){ne.state.triggerElement?.focus({focusVisible:!0})},onChange(He){if(He.nativeEvent.defaultPrevented||F||g)return;let xt=He.currentTarget.value,ro=ue(te.none,He.nativeEvent);function Tn(){if(C)return;let Pn=xt.toLowerCase(),gi=ce.current.findIndex(ml=>Pi(ml,_).toLowerCase()===Pn||ew(ml,w).toLowerCase()===Pn);gi===-1&&(gi=ce.current.findIndex((ml,jb)=>{let zR=X.current[jb];return zR!=null&&zR.toLowerCase()===Pn}));let _a=ce.current[gi];_a!=null&&Qo(_a,ro)}ne.set("forceMount",!0),queueMicrotask(Tn)}}),id:L&&Co==null?`${L}-hidden-input`:void 0,form:p,name:Co,autoComplete:f,value:Lt,disabled:F,required:h&&!(C&&Ho),readOnly:g,ref:Kn,style:K?Pu:Oa,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),va]})}var gt,cc,IN=a(()=>{"use strict";"use client";gt=c(P(),1);Iu();fs();io();O2();Tw();Aw();au();Ce();Ge();vi();Wa();bt();Wo();_o();vo();id();sd();Jx();TN();ut();ft();oy();Wr();Uf();rd();Ja();qy();Cm();ln();hi();Ta();cc=c(R(),1)});var NN,AN,MN=a(()=>{"use strict";"use client";NN=c(P(),1);Me();vo();$o();kw();cw();_o();AN=NN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=lt(),p=dt(),f=p.useState("triggerElement"),u=p.useState("id"),g=Q2(u),h=im({id:g,fallbackControlId:f?.id??u,setLabelId(b){let v=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",v)}});return ie("div",t,{ref:o,state:d.state,props:[h,s],stateAttributesMapping:Ot})})});var e0e,t0e,ON,iv=a(()=>{"use strict";fe();e0e=Ne.popupOpen,t0e=Ne.pressed,ON="data-popup-side"});var lc,Hq,Bq,LN,VN=a(()=>{"use strict";"use client";lc=c(P(),1);Bt();so();vi();_o();vo();Yf();dn();fe();$o();Me();J2();zr();hi();Cl();ut();ft();sd();cw();iv();Hq=400,Bq={...Ck,...Ot,popupSide:e=>e?{[ON]:e}:null,value:()=>null},LN=lc.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:f,validationMode:u,validation:g,state:h,disabled:b}=lt(),{labelId:v}=_t(),m=dt(),x=m.useState("readOnly"),y=m.useState("required"),C=m.useState("disabled"),w=b||C||s,_=m.useState("open"),S=m.useState("mounted"),k=m.useState("value"),E=m.useState("triggerProps"),N=m.useState("positionerElement"),O=m.useState("listElement"),M=m.useState("popupSide"),W=m.useState("id"),A=m.useState("labelId"),V=m.useState("hasSelectedValue"),I=S&&N?M:null,D=i??W,G=eT(v,A);Ni({id:i});let B=Je(N),L=lc.useRef(null),F=ec(w,L),{getButtonProps:K,buttonRef:$}=jo({disabled:w,native:l}),Q=m.useStateSetter("triggerElement"),H=nt(),U=nt(),Z=nt();lc.useEffect(()=>{if(_)return Z.start(Hq,()=>{m.context.selectionRef.current.allowUnselectedMouseUp=!0,m.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{Z.clear()};m.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},U.clear()},[_,m,U,Z]);let X=ot(E,{id:D,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?O?.id??_s(N)?.id:void 0,"aria-labelledby":G,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:w?-1:0,onFocus(he){F(!0),_&&m.context.alignItemWithTriggerActiveRef.current&&m.context.setOpen(!1,ue(te.none,he.nativeEvent)),H.start(0,()=>{m.set("forceMount",!0)})},onBlur(he){de(N,he.relatedTarget)||(f(!0),F(!1),u==="onBlur"&&g.commit(k))},onMouseDown(he){if(_)return;let we=ve(he.currentTarget);function ce(be){if(!L.current)return;let ee=be.target;de(L.current,ee)||de(B.current,ee)||Z2(be,L.current)||m.context.setOpen(!1,ue(te.cancelOpen,be))}U.start(0,()=>{we.addEventListener("mouseup",ce,{once:!0})})}},p,K),me=g.getValidationProps(w,X);me.role="combobox";let oe={...h,open:_,disabled:w,value:k,readOnly:x,popupSide:I,placeholder:!V};return ie("button",t,{ref:[o,L,$,Q],state:oe,stateAttributesMapping:Bq,props:me})})});var FN,jq,HN,BN=a(()=>{"use strict";"use client";FN=c(P(),1);Me();_o();Uf();jq={value:()=>null},HN=FN.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=dt(),f=p.useState("value"),u=p.useState("items"),g=p.useState("itemToStringLabel"),h=p.useState("hasSelectedValue"),b=!h&&s!=null&&i==null,v=p.useState("hasNullItemLabel",b),m={value:f,placeholder:!h},x=null;return typeof i=="function"?x=i(f):i!=null?x=i:b&&!v?x=s:Array.isArray(f)?x=$2(f,u,g):x=tw(f,u,g),ie("span",t,{state:m,ref:[o,p.context.valueRef],props:[{children:x},d],stateAttributesMapping:jq})})});var jN,zN,UN=a(()=>{"use strict";"use client";jN=c(P(),1);Me();_o();fe();zN=jN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:dt().useState("open")};return ie("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:Aa})})});var WN,$N,GN,qN=a(()=>{"use strict";"use client";WN=c(P(),1);Wo();_o();$N=c(R(),1),GN=WN.forwardRef(function(t,o){let n=dt(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,$N.jsx)(Bl,{ref:o,...t}):null})});var YN,zq,KN,XN=a(()=>{"use strict";"use client";YN=c(P(),1);_o();fe();Pt();Me();zq={...An,...To},KN=YN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("open"),p=l.useState("mounted"),f=l.useState("transitionStatus");return ie("div",t,{state:{open:d,transitionStatus:f},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:zq})})});function Di(){let e=Em.useContext(sv);if(!e)throw new Error(Be(59));return e}var Em,sv,dc=a(()=>{"use strict";"use client";Vt();Em=c(P(),1),sv=Em.createContext(void 0)});function pc(e,t){e&&Object.assign(e.style,t)}var Tm,Pm=a(()=>{"use strict";Tm={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var fn,fd,Uq,ZN,JN=a(()=>{"use strict";"use client";fn=c(P(),1);Hf();Ce();Ge();_o();lx();pw();dc();$y();Es();Pm();ut();ft();rd();uw();wT();fd=c(R(),1),Uq={position:"fixed"},ZN=fn.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:g,arrowPadding:h,sticky:b,disableAnchorTracking:v,alignItemWithTrigger:m=!0,collisionAvoidance:x=tE,style:y,...C}=t,w=dt(),_=km(),S=w.useState("open"),k=w.useState("mounted"),E=w.useState("modal"),N=w.useState("value"),O=w.useState("openMethod"),M=w.useState("positionerElement"),W=w.useState("triggerElement"),A=w.useState("isItemEqualToValue"),V=w.useState("transitionStatus"),I=fn.useRef(null),D=fn.useRef(null),[G,B]=fn.useState(m),L=k&&G&&O!=="touch";!k&&G!==m&&B(m),fn.useImperativeHandle(w.context.alignItemWithTriggerActiveRef,()=>L),yT((L||E)&&S,O==="touch",M,W);let F=Jf({anchor:n,floatingRootContext:_,positionMethod:s,mounted:k,side:l,sideOffset:p,align:d,alignOffset:f,arrowPadding:h,collisionBoundary:u,collisionPadding:g,sticky:b,disableAnchorTracking:v??L,collisionAvoidance:x,keepMounted:!0}),K=L?"none":F.side,$=L?Uq:F.positionerStyles,Q={open:S,side:K,align:F.align,anchorHidden:F.anchorHidden};j(()=>{w.set("popupSide",F.side)},[w,F.side]);let H=w.useStateSetter("positionerElement"),U=em(t,Q,{styles:$,transitionStatus:V,props:C,refs:[o,H],hidden:!k,inert:!S}),Z=fn.useRef(0),X=Y(oe=>{if(w.context.valuesRef.current.length===0)return;let he=Z.current;Z.current=oe.size;let we=ue(te.none);if(he!==0&&!w.state.multiple&&N!==null&&nd(w.context.valuesRef.current,N,A)===-1){let be=w.context.initialValueRef.current,ge=be!=null&&nd(w.context.valuesRef.current,be,A)!==-1?be:null;w.context.setValue(ge,we),ge===null&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null)}if(he!==0&&w.state.multiple&&Array.isArray(N)){let ce=N.filter(be=>nd(w.context.valuesRef.current,be,A)!==-1);ce.length!==N.length&&(w.context.setValue(ce,we),ce.length===0&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null))}if(S&&L){w.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};pc(M,ce),pc(w.context.popupRef.current,ce)}}),me=fn.useMemo(()=>({...F,side:K,alignItemWithTriggerActive:L,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:I,scrollDownArrowRef:D}),[F,K,L,B]);return(0,fd.jsx)(lu,{elementsRef:w.context.listRef,labelsRef:w.context.labelsRef,onMapChange:X,children:(0,fd.jsxs)(sv.Provider,{value:me,children:[k&&E&&(0,fd.jsx)(Bf,{inert:Za(!S),cutout:W}),U]})})})});var av,cv=a(()=>{"use strict";av="--transform-origin"});function eA(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Im(e){return ic(e.scrollHeight,e.clientHeight)}function tA(e){return Kl.getScale(e)}function md(e,t,o){return e/o[t]}function Nm(e,t){return Vr({x:md(e.x,"x",t),y:md(e.y,"y",t),width:md(e.width,"x",t),height:md(e.height,"y",t)})}function $q(e){let{style:t}=e,o={};for(let[n,r]of oA)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of oA){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var mn,Am,Wq,nA,oA,rA=a(()=>{"use strict";"use client";mn=c(P(),1);Fr();nr();nn();Ge();Bt();Ce();Zn();$w();Wo();_o();fe();dc();ov();Pt();xi();Me();Pm();ut();ft();uP();Jl();Qf();Cm();eI();Qa();cv();Am=c(R(),1),Wq={...An,...To},nA=mn.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=dt(),p=d.useState("multiple"),f=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),g=km(),{side:h,align:b,alignItemWithTriggerActive:v,isPositioned:m,setControlledAlignItemWithTrigger:x}=Di(),y=pP(!0)!=null,C=ur(),{nonce:w,disableStyleElements:_}=QP(),S=d.useState("id"),k=d.useState("open"),E=d.useState("openMethod"),N=d.useState("mounted"),O=d.useState("popupProps"),M=d.useState("transitionStatus"),W=d.useState("triggerElement"),A=d.useState("positionerElement"),V=d.useState("listElement"),I=mn.useRef(!1),D=mn.useRef(!1),G=mn.useRef({}),B=bo(),L=Y(Q=>{if(!A||!d.context.popupRef.current||!D.current)return;let H=A.style.top==="0px",U=A.style.bottom==="0px";if(I.current||!v||!H&&!U){d.context.handleScrollArrowVisibility(Q);return}let Z=tA(A),X=md(A.getBoundingClientRect().height,"y",Z),me=ve(A),oe=Fe(A),he=oe.getComputedStyle(A),we=parseFloat(he.marginTop),ce=parseFloat(he.marginBottom),be=eA(oe.getComputedStyle(d.context.popupRef.current)),ee=Math.min(me.documentElement.clientHeight-we-ce,be),ge=Q.scrollTop,ae=Im(Q),Re=null,Xe=Ie=>{A.style.height=`${Ie}px`},le=H?ae-ge:ge,Ae=Math.min(X+le,ee);if(le<=qo){let Ie=Vs(le,0,ee-X);Ie>0&&Xe(X+Ie),Q.scrollTop=H?ae:0,ee-(X+Ie)<=qo&&(I.current=!0),d.context.handleScrollArrowVisibility(Q);return}if(ee-Ae>qo)Re=H?1/0:0;else if(U&&ge<ae){let Ie=X+le-ee;Re=ge-(le-Ie)}let ne=Math.ceil(Ae);if(ne!==0&&Xe(ne),Re!=null){let Ie=Vs(Re,0,Im(Q));Math.abs(Q.scrollTop-Ie)>qo&&(Q.scrollTop=Ie)}ne>=ee-qo&&(I.current=!0),d.context.handleScrollArrowVisibility(Q)});mn.useImperativeHandle(d.context.scrollHandlerRef,()=>L,[L]),Eo({open:k,ref:d.context.popupRef,onComplete(){k&&d.context.onOpenChangeComplete(!0)}});let F={open:k,transitionStatus:M,side:h,align:b};j(()=>{!A||!d.context.popupRef.current||Object.keys(G.current).length||(G.current={top:A.style.top||"0",left:A.style.left||"0",right:A.style.right,height:A.style.height,bottom:A.style.bottom,minHeight:A.style.minHeight,maxHeight:A.style.maxHeight,marginTop:A.style.marginTop,marginBottom:A.style.marginBottom})},[d,A]),j(()=>{k||v||(D.current=!1,I.current=!1,pc(A,G.current))},[k,v,A]),j(()=>{let Q=d.context.popupRef.current;if(!k||!W||!A||!Q||v&&!m||d.state.transitionStatus==="ending")return;if(D.current=!0,Q.style.removeProperty(av),!v){B.request(()=>d.context.handleScrollArrowVisibility(V||Q));return}let H=$q(Q);try{let U=d.context.selectedItemTextRef.current;U?.isConnected||(U=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let Z=d.context.valueRef.current,X=Fe(A),me=X.getComputedStyle(A),oe=X.getComputedStyle(Q),he=ve(W),we=tA(W),ce=Nm(W.getBoundingClientRect(),we),be=Nm(A.getBoundingClientRect(),we),ee=ce.height,ge=V||Q,ae=ge.scrollHeight,Re=parseFloat(oe.borderBottomWidth),Xe=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Ae=parseFloat(me.minHeight)||100,ne=eA(oe),Ie=5,it=5,pt=20,z=he.documentElement.clientHeight-Xe-le,J=he.documentElement.clientWidth,Te=z-ce.bottom+ee,re,pe=C==="rtl"?ce.right-be.width:ce.left,Tt=0;if(U&&Z){let At=Nm(Z.getBoundingClientRect(),we);re=Nm(U.getBoundingClientRect(),we),pe=be.left+(C==="rtl"?At.right-re.right:At.left-re.left);let en=At.top-ce.top+At.height/2;Tt=re.top-be.top+re.height/2-en}let ht=Te+Tt+le+Re,tt=Math.min(z,ht),Lt=z-Xe-le,Fo=ht-tt,mi=J-it;A.style.left=`${Vs(pe,Ie,mi-be.width)}px`,A.style.height=`${tt}px`,A.style.maxHeight="none",A.style.marginTop=`${Xe}px`,A.style.marginBottom=`${le}px`,Q.style.height="100%";let Mr=Im(ge),Ho=Fo>=Mr-qo;Ho&&(tt=Math.min(z,be.height)-(Fo-Mr));let kn=ce.top<pt||ce.bottom>z-pt||Math.ceil(tt)+qo<Math.min(ae,Ae),Qo=(X.visualViewport?.scale??1)!==1&&Qe.engine.webkit;if(kn||Qo){pc(A,G.current),x(!1);return}let En=Math.max(Ae,tt);if(Ho){let At=Math.max(0,z-ht);A.style.top=be.height>=Lt?"0":`${At}px`,A.style.height=`${tt}px`,ge.scrollTop=Im(ge)}else A.style.bottom="0",ge.scrollTop=Fo;if(re){let At=be.top,en=be.height,qn=re.top+re.height/2,Yn=Vs(en>0?(qn-At)/en*100:50,0,100);Q.style.setProperty(av,`50% ${Yn}%`)}(En===z||tt>=ne)&&(I.current=!0),d.context.handleScrollArrowVisibility(ge),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{H()}},[d,k,A,W,v,x,B,V,u,C,m]),mn.useEffect(()=>{if(!v||!A||!k)return;let Q=Fe(A);function H(U){d.context.setOpen(!1,ue(te.windowResize,U))}return _e(Q,"resize",H)},[d,v,A,k]);let K={...V?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":f||void 0,id:`${S}-list`},onKeyDown(Q){y&&Xa.has(Q.key)&&Q.stopPropagation()},onScroll(Q){V||L(Q.currentTarget)},...v&&{style:V?{height:"100%"}:Tm},className:!V&&v?ud.className:void 0},$=ie("div",t,{ref:[o,d.context.popupRef],state:F,stateAttributesMapping:Wq,props:[O,K,oc(M),l]});return(0,Am.jsxs)(mn.Fragment,{children:[!_&&ud.getElement(w),(0,Am.jsx)(zl,{context:g,modal:!1,disabled:!N,openInteractionType:E,returnFocus:s,restoreFocus:!0,children:$})]})});oA=[["transform","none"],["scale","1"],["translate","0 0"]]});var iA,sA,aA=a(()=>{"use strict";"use client";iA=c(P(),1);_o();dc();Me();ov();Pm();sA=iA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:f}=Di(),u=l.useState("hasScrollArrows"),g=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(m){l.context.scrollHandlerRef.current?.(m.currentTarget)},...f&&{style:Tm},className:u&&g!=="touch"?ud.className:void 0},v=l.useStateSetter("listElement");return ie("div",t,{ref:[o,v],props:[b,s]})})});function Om(){let e=Mm.useContext(lv);if(!e)throw new Error(Be(57));return e}var Mm,lv,Dm=a(()=>{"use strict";"use client";Vt();Mm=c(P(),1),lv=Mm.createContext(void 0)});var Ln,cA,lA,dA=a(()=>{"use strict";"use client";Ln=c(P(),1);Ce();_o();UC();Me();Dm();Cl();ut();ft();rd();rn();cA=c(R(),1),lA=Ln.memo(Ln.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...f}=t,u=Ln.useRef(null),g=zC({guess:!0,label:l,textRef:u}),h=dt(),{props:b,multiple:v,disabled:m,readOnly:x,isItemEqualToValue:y}=h.useState("itemRoot"),C=m||d,w=h.useState("isActive",g.index),_=h.useState("open"),S=h.useState("isSelected",s),k=h.useState("isSelectedByFocus",g.index),E=g.index,N=Ln.useRef(null);j(()=>{let F=h.context.valuesRef.current;return F[E]=s,()=>{delete F[E]}},[E,s,h]),j(()=>{let F=h.state.value,K=h.state.selectedIndex,$=K,Q;v&&Array.isArray(F)?($=F2(E,s,h.context.valuesRef.current,F,y,K),Q=$===E,E===K&&!Q&&(h.context.selectedItemTextRef.current=null)):(Q=F!==void 0&&Ur(s,F,y),Q&&($=E)),h.set("selectedIndex",$),Q&&u.current&&(h.context.selectedItemTextRef.current=u.current)},[E,v,y,h,s]);let O=Ln.useRef("mouse"),M=Ln.useRef(!1),{getButtonProps:W,buttonRef:A}=jo({disabled:C,focusableWhenDisabled:!0,native:p,composite:!0}),V={disabled:C,selected:S,highlighted:w};function I(F){if(m||x)return;let K=h.state.value;if(v){let $=Array.isArray(K)?K:[],Q=S?H2($,s,y):[...$,s];h.context.setValue(Q,ue(te.itemPress,F))}else h.context.setValue(s,ue(te.itemPress,F)),h.context.setOpen(!1,ue(te.itemPress,F))}function D(){h.context.selectionRef.current.dragY=0}let G={role:"option","aria-selected":S,tabIndex:_&&w?0:-1,onKeyDown(F){h.set("activeIndex",E),F.key===" "&&h.context.typingRef.current&&F.preventDefault()},onClick(F){let K=O.current!=="touch",$=F.nativeEvent.pointerType,Q=K&&rr(F.nativeEvent)&&($!==void 0||w),H=K&&!Q&&!M.current;M.current=!1,!(C||H)&&I(F.nativeEvent)},onPointerEnter(F){O.current=F.pointerType},onPointerMove(F){if(F.pointerType==="mouse"&&F.buttons===1){let K=h.context.selectionRef.current;K.dragY+=F.movementY,K.dragY**2>=64&&(K.allowUnselectedMouseUp=!0)}},onPointerDown(F){O.current=F.pointerType,M.current=!0,D()},onMouseUp(){if(D(),C||O.current==="touch"||M.current)return;let F=!h.context.selectionRef.current.allowSelectedMouseUp&&S,K=!h.context.selectionRef.current.allowUnselectedMouseUp&&!S;F||K||(M.current=!0,N.current?.click(),M.current=!1)}},B=ie("div",t,{ref:[A,o,g.ref,N],state:V,props:[b,G,f,W]}),L=Ln.useMemo(()=>({selected:S,index:E,textRef:u,selectedByFocus:k}),[S,E,u,k]);return(0,cA.jsx)(lv.Provider,{value:L,children:B})}))});var pA,uA,fA,mA=a(()=>{"use strict";"use client";pA=c(P(),1);Dm();rP();uA=c(R(),1),fA=pA.forwardRef(function(t,o){let{selected:n}=Om();return t.keepMounted||n?(0,uA.jsx)(nP,{...t,selected:n,ref:o}):null})});var uc,gA,hA=a(()=>{"use strict";"use client";uc=c(P(),1);_o();Dm();Me();gA=uc.memo(uc.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=Om(),s=dt(),{render:l,className:d,style:p,...f}=t,u=uc.useCallback(h=>{h&&(n===0&&(s.context.firstItemTextRef.current=h),i&&(s.context.selectedItemTextRef.current=h))},[s,n,i]);return ie("div",t,{ref:[u,o,r],props:f})}))});var bA,xA,yA=a(()=>{"use strict";"use client";bA=c(P(),1);dc();_o();fe();Me();xA=bA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),{side:d,align:p,arrowRef:f,arrowStyles:u,arrowUncentered:g,alignItemWithTriggerActive:h}=Di(),v={open:l.useState("open"),side:d,align:p,uncentered:g},m=ie("div",t,{state:v,ref:[f,o],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:Ma});return h?null:m})});function Gq(e,t,o,n,r,i){if(t){let f=0,u=o+r-qo;for(let b=0;b<e.length;b+=1){let v=e[b];if(v&&v.offsetTop>=u){f=b;break}}let g=Math.max(0,f-1),h=e[g];return g<f&&h?sc(h.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+qo;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>l){s=Math.max(0,f-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?sc(p.offsetTop+p.offsetHeight-n+r,i):i}var wA,Lm,dv=a(()=>{"use strict";"use client";wA=c(P(),1);so();Ce();_o();dc();Ea();xi();Me();Pt();Cm();Lm=wA.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",f=dt(),{side:u,scrollDownArrowRef:g,scrollUpArrowRef:h}=Di(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",v=f.useState(b),m=f.useState("openMethod"),x=v&&m!=="touch",y=nt(),C=p?h:g,{mounted:w,transitionStatus:_,setMounted:S}=Jn(x);j(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),Eo({open:x,ref:C,onComplete(){x||S(!1)}});let N=ie("div",t,{ref:[o,C],state:{direction:s,visible:x,side:u,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(M){if(M.movementX===0&&M.movementY===0||y.isStarted())return;f.set("activeIndex",null);function W(){let A=f.state.listElement??f.context.popupRef.current;if(!A)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(A);let V=ic(A.scrollHeight,A.clientHeight),I=sc(A.scrollTop,V),D=I===(p?0:V),G=f.context.listRef.current;if(I!==A.scrollTop&&(A.scrollTop=I),D){y.clear();return}if(G.length>0){let B=C.current?.offsetHeight||0;A.scrollTop=Gq(G,p,I,A.clientHeight,B,V)}y.start(40,W)}y.start(40,W)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:To});return w||l?N:null})});var vA,_A,SA,RA=a(()=>{"use strict";"use client";vA=c(P(),1);dv();_A=c(R(),1),SA=vA.forwardRef(function(t,o){return(0,_A.jsx)(Lm,{...t,ref:o,direction:"down"})})});var CA,kA,EA,TA=a(()=>{"use strict";"use client";CA=c(P(),1);dv();kA=c(R(),1),EA=CA.forwardRef(function(t,o){return(0,kA.jsx)(Lm,{...t,ref:o,direction:"up"})})});function PA(){let e=Vm.useContext(pv);if(e===void 0)throw new Error(Be(56));return e}var Vm,pv,uv=a(()=>{"use strict";"use client";Vt();Vm=c(P(),1),pv=Vm.createContext(void 0)});var fc,IA,NA,AA=a(()=>{"use strict";"use client";fc=c(P(),1);uv();Me();IA=c(R(),1),NA=fc.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=fc.useState(),p=fc.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),f=ie("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,IA.jsx)(pv.Provider,{value:p,children:f})})});var MA,OA,DA=a(()=>{"use strict";"use client";MA=c(P(),1);Ce();Po();uv();Me();OA=MA.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=PA(),p=at(s);return j(()=>(d(p),()=>{d(u=>u===p?void 0:u)}),[p,d]),ie("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var LA,VA=a(()=>{"use strict";"use client";ST();LA=_T});var je={};yt(je,{Arrow:()=>xA,Backdrop:()=>KN,Group:()=>NA,GroupLabel:()=>OA,Icon:()=>zN,Item:()=>lA,ItemIndicator:()=>fA,ItemText:()=>gA,Label:()=>AN,List:()=>sA,Popup:()=>nA,Portal:()=>GN,Positioner:()=>ZN,Root:()=>PN,ScrollDownArrow:()=>SA,ScrollUpArrow:()=>EA,Separator:()=>LA,Trigger:()=>LN,Value:()=>HN});var FA=a(()=>{"use strict";IN();MN();VN();BN();UN();qN();XN();JN();rA();aA();dA();mA();hA();yA();RA();TA();AA();DA();VA()});var HA=a(()=>{"use strict"});var Z_e,BA=a(()=>{"use strict";fe();Z_e=Ne.popupOpen});var Q_e,eSe,tSe,oSe,jA=a(()=>{"use strict";fe();Q_e=T.open,eSe=T.closed,tSe=T.startingStyle,oSe=T.endingStyle});var rSe,iSe,sSe,aSe,cSe,zA=a(()=>{"use strict";fe();rSe=T.open,iSe=T.closed,sSe=T.anchorHidden,aSe=T.side,cSe=T.align});var dSe,pSe,uSe,fSe,mSe,gSe,UA=a(()=>{"use strict";fe();dSe=T.open,pSe=T.closed,uSe=T.startingStyle,fSe=T.endingStyle,mSe=T.side,gSe=T.align});var WA=a(()=>{"use strict"});var bSe,xSe,$A=a(()=>{"use strict";Pt();bSe=Pe.startingStyle,xSe=Pe.endingStyle});var wSe,vSe,_Se,SSe,GA=a(()=>{"use strict";fe();wSe=T.open,vSe=T.closed,_Se=T.side,SSe=T.align});var CSe,kSe,ESe,qA=a(()=>{"use strict";fe();CSe=T.startingStyle,kSe=T.endingStyle,ESe=T.side});var PSe,ISe,NSe,YA=a(()=>{"use strict";fe();PSe=T.startingStyle,ISe=T.endingStyle,NSe=T.side});var fo=a(()=>{"use strict";FA();iv();HA();BA();jA();cv();zA();UA();WA();$A();GA();qA();YA();Ai()});var KA=a(()=>{"use strict";Ai()});var XA=a(()=>{"use strict"});var ZA=a(()=>{"use strict"});var JA=a(()=>{"use strict"});var QA=a(()=>{"use strict"});var eM=a(()=>{"use strict"});var tM=a(()=>{"use strict"});var oM=a(()=>{"use strict"});var nM=a(()=>{"use strict";ZA();JA();QA();eM();tM();XA();oM()});function rM(){let e=Fm.useContext(fv);if(e===void 0)throw new Error(Be(63));return e}var Fm,fv,mv=a(()=>{"use strict";"use client";Vt();Fm=c(P(),1),fv=Fm.createContext(void 0)});var iM,sM,gv=a(()=>{"use strict";iM="data-checked",sM="data-unchecked"});var Hm,hv=a(()=>{"use strict";$o();gv();Hm={...Ot,checked(e){return e?{[iM]:""}:{[sM]:""}}}});var Bs,gd,cM,lM=a(()=>{"use strict";"use client";Bs=c(P(),1);au();fs();Ce();Iu();bt();Me();Po();Cl();mv();hv();mx();vo();Yf();id();Wr();dn();zT();sd();ut();ft();Ja();gd=c(R(),1),cM=Bs.forwardRef(function(t,o){let{checked:n,className:r,defaultChecked:i,"aria-labelledby":s,form:l,id:d,inputRef:p,name:f,nativeButton:u=!1,onCheckedChange:g,readOnly:h=!1,required:b=!1,disabled:v=!1,render:m,uncheckedValue:x,value:y,style:C,...w}=t,{clearErrors:_}=po(),{state:S,setTouched:k,setDirty:E,validityData:N,setFilled:O,validationMode:M,disabled:W,name:A,validation:V}=lt(),{labelId:I}=_t(),D=W||v,G=A??f,B=Bs.useRef(null),L=ko(B,p,V.inputRef),F=Bs.useRef(null),K=ec(D,F),$=at(),Q=Ni({id:d}),H=u?void 0:Q,[U,Z]=hs({controlled:n,default:!!i,name:"Switch",state:"checked"});Ii(F,$,U,void 0,!D,f),j(()=>{O(U)},[U,O]),pr(U,()=>{_(G),E(U!==N.initialValue),V.change(U)});let{getButtonProps:X,buttonRef:me}=jo({disabled:D,native:u}),oe=jT(s,I,B,!u,H,w["aria-label"]),he={id:u?Q:$,role:"switch","aria-checked":U,"aria-readonly":h||void 0,"aria-required":b||void 0,"aria-labelledby":oe,onFocus(){K(!0)},onBlur(){let ee=B.current;!ee||D||(k(!0),K(!1),M==="onBlur"&&V.commit(ee.checked))},onClick(ee){if(h||D)return;ee.preventDefault();let ge=B.current;ge&&Pa(ge,ee)}},we={...V.getValidationProps(D),checked:U,disabled:D,form:l,id:H,name:G,required:b,style:G?Pu:Oa,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:L,onChange(ee){if(ee.nativeEvent.defaultPrevented)return;if(h){ee.preventDefault();return}let ge=ee.currentTarget.checked,ae=ue(te.none,ee.nativeEvent);g?.(ge,ae),!ae.isCanceled&&Z(ge)},onClick(ee){ee.stopPropagation()},onFocus(){F.current?.focus()},...y!==void 0?{value:y}:Ve},ce=Bs.useMemo(()=>({...S,checked:U,disabled:D,readOnly:h,required:b}),[S,U,D,h,b]),be=ie("span",t,{state:ce,ref:[o,F,me],props:[he,w,X,ee=>V.getValidationProps(D,ee)],stateAttributesMapping:Hm});return(0,gd.jsxs)(fv.Provider,{value:ce,children:[be,!U&&G&&x!==void 0&&(0,gd.jsx)("input",{type:"hidden",form:l,name:G,value:x,disabled:D}),(0,gd.jsx)("input",{...we,suppressHydrationWarning:!0})]})})});var dM,pM,uM=a(()=>{"use strict";"use client";dM=c(P(),1);mv();Me();hv();pM=dM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=rM();return ie("span",t,{state:l,ref:o,stateAttributesMapping:Hm,props:s})})});var hd={};yt(hd,{Root:()=>cM,Thumb:()=>pM});var fM=a(()=>{"use strict";lM();uM()});var mM=a(()=>{"use strict"});var bv=a(()=>{"use strict";fM();gv();mM()});var gM=a(()=>{"use strict"});var hM=a(()=>{"use strict"});var gRe,hRe,bM=a(()=>{"use strict";Pt();gRe=Pe.startingStyle,hRe=Pe.endingStyle});var xM=a(()=>{"use strict"});var yM=a(()=>{"use strict"});var wM=a(()=>{"use strict"});var vM=a(()=>{"use strict"});var _M=a(()=>{"use strict";xM();gM();yM();hM();wM();bM();vM()});var SM=a(()=>{"use strict"});var RM=a(()=>{"use strict"});var yRe,wRe,CM=a(()=>{"use strict";Pt();yRe=Pe.startingStyle,wRe=Pe.endingStyle});var kM=a(()=>{"use strict"});var EM=a(()=>{"use strict"});var TM=a(()=>{"use strict"});var PM=a(()=>{"use strict"});var IM=a(()=>{"use strict"});var NM=a(()=>{"use strict"});var AM=a(()=>{"use strict"});var MM=a(()=>{"use strict"});var _Re,SRe,RRe,OM=a(()=>{"use strict";fe();_Re=T.anchorHidden,SRe=T.side,RRe=T.align});var kRe,ERe,DM=a(()=>{"use strict";fe();kRe=T.side,ERe=T.align});var LM=a(()=>{"use strict";kM();SM();EM();RM();CM();TM();PM();IM();NM();AM();MM();OM();DM()});var VM=a(()=>{"use strict"});var FM=a(()=>{"use strict";VM()});var HM=a(()=>{"use strict"});var BM=a(()=>{"use strict";HM()});var jM=a(()=>{"use strict"});var zM=a(()=>{"use strict"});var UM=a(()=>{"use strict"});var WM=a(()=>{"use strict"});var $M=a(()=>{"use strict"});var GM=a(()=>{"use strict"});var qM=a(()=>{"use strict"});var YM=a(()=>{"use strict";jM();zM();UM();WM();$M();GM();qM()});function gn(e){let t=Bm.useContext(xv);if(t===void 0&&!e)throw new Error(Be(72));return t}var Bm,xv,Li=a(()=>{"use strict";"use client";Vt();Bm=c(P(),1),xv=Bm.createContext(void 0)});function ZM(){let e=new cr,t=new Ka(Object.freeze(JM(void 0,e)),Object.freeze(QM(e)),XM);return Object.assign(t,{setOpen:Le,cancelPendingOpen:Le})}function JM(e,t,o,n=!1){return{...cf(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function QM(e){return{popupRef:KM.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var KM,XM,jm,yv=a(()=>{"use strict";KM=c(P(),1);Wa();bt();ut();ft();Ly();ln();XM={...lf,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},jm=class extends cn{constructor(t,o,n){let r=new cr;super(JM(t,r,o,n),QM(r),XM)}setOpen=(t,o)=>{_E(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ue(te.triggerPress,t))}}});function BY({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=Is(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=Xx(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=mc.useMemo(()=>ot(i.reference,r.reference),[i.reference,r.reference]);return Ju(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Ve}),null}var mc,bd,e6,t6=a(()=>{"use strict";"use client";mc=c(P(),1);Ua();bt();Ce();Li();Wo();ut();ln();hi();yv();ft();bd=c(R(),1),e6=ql(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:f,triggerId:u,defaultTriggerId:g=null,children:h}=t,b=qu((M,W)=>new jm({open:n,openProp:r,activeTriggerId:g,triggerIdProp:u},M,W));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",u),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let v=b.useState("open"),m=!o&&v,x=b.useState("activeTriggerId"),y=b.useState("mounted"),C=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),Xu(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:_}=Zu(m,b),S=b.useState("isInstantPhase"),k=b.useState("instantType"),E=b.useState("lastOpenChangeReason"),N=mc.useRef(null);j(()=>{v&&o&&b.setOpen(!1,ue(te.disabled))},[v,o,b]),j(()=>{_==="ending"&&E===te.none||_!=="ending"&&S?(k!=="delay"&&(N.current=k),b.set("instantType","delay")):N.current!==null&&(b.set("instantType",N.current),N.current=null)},[_,S,E,k,b]),j(()=>{m&&x==null&&b.set("payload",void 0)},[b,x,m]),mc.useImperativeHandle(l,()=>({unmount:w,close:()=>b.setOpen(!1,ue(te.imperativeAction))}),[w,b]);let O=m||y||!o&&s!=="none";return(0,bd.jsxs)(xv.Provider,{value:b,children:[f&&(0,bd.jsx)(Yu,{handle:f,store:b}),O&&(0,bd.jsx)(BY,{store:b,disabled:o,trackCursorAxis:s}),typeof h=="function"?h({payload:C}):h]})})});function o6(){return zm.useContext(wv)}var zm,wv,vv=a(()=>{"use strict";"use client";zm=c(P(),1),wv=zm.createContext(void 0)});function r6(e){let t=Ye(e);return Ee(t)?t:null}var Um,n6,i6,s6=a(()=>{"use strict";"use client";Vt();Um=c(P(),1);ct();Ua();so();vi();Li();fe();Me();ln();Po();vv();Wo();yo();rn();ut();ft();ff();Nl();ku();n6="data-base-ui-tooltip-trigger";i6=tf(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:f=!0,closeDelay:u,id:g,...h}=t,b=gn(!0),m=df(s)??b;if(!m)throw new Error(Be(82));let x=at(g),y=m.useState("isTriggerActive",x),C=m.useState("isOpenedByTrigger",x),w=m.useState("floatingRootContext"),_=Um.useRef(null),S=u??0,{registerTrigger:k,isMountedByThisTrigger:E}=Ku(x,_,m,{payload:l,closeOnClick:f,closeDelay:S}),N=o6(),{activeIdRef:O,delayRef:M,isInstantPhase:W,hasProvider:A}=Vx(w,{open:C}),V=qa(w);m.useSyncedValue("isInstantPhase",W);let I=m.useState("disabled"),D=d??I,G=Je(D),B=m.useState("trackCursorAxis"),L=m.useState("disableHoverablePopup"),F=Um.useRef(!1),K=nt(),$=Um.useRef(void 0);function Q(){return A&&O.current!=null?0:p??N??600}function H(ce){let be=_.current;if(!be||!ce)return!1;let ee=Nn(ce,`[${n6}]`);return ee!==null&&ee!==be&&de(be,ee)}function U(ce){let be=H(ce);return F.current=be,be&&(V.openChangeTimeout.clear(),V.restTimeout.clear(),V.restTimeoutPending=!1,K.clear()),be}let Z=yy(w,{enabled:!D,mouseOnly:!0,move:!1,handleClose:!L&&B!=="both"?Sy():null,restMs:Q,delay(){return u==null&&A?{close:Mn(M.current,"close")}:{close:S}},triggerElementRef:_,isActiveTrigger:y,isClosing:()=>m.select("transitionStatus")==="ending",shouldOpen(){return!F.current}}),X=gy(w,{enabled:!D}).reference,me=ce=>{let be=F.current,ee=r6(ce),ge=U(ee),ae=_.current,Re=ae&&ee&&de(ae,ee);if(ge&&m.select("open")&&m.select("lastOpenChangeReason")===te.triggerHover){m.setOpen(!1,ue(te.triggerHover,ce));return}if(be&&!ge&&Re&&!G.current&&!m.select("open")&&ae&&zo($.current)){let Xe=()=>{!F.current&&!G.current&&!m.select("open")&&m.setOpen(!0,ue(te.triggerHover,ce,ae))},le=Q();le===0?(K.clear(),Xe()):K.start(le,Xe)}},oe=m.useState("appliedTriggerProps",E||B!=="none");return ie("button",t,{state:{open:C},ref:[o,k,_],props:[Z,X,oe,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){H(r6(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){F.current=!1,K.clear(),$.current=void 0},onPointerEnter(ce){$.current=ce.pointerType},onPointerDown(ce){$.current=ce.pointerType,m.set("closeOnClick",f),f&&!m.select("open")&&m.cancelPendingOpen(ce.nativeEvent)},onClick(ce){f&&!m.select("open")&&m.cancelPendingOpen(ce.nativeEvent)},id:x,[Pl]:D?"":void 0,[n6]:D?void 0:""},h],stateAttributesMapping:Aa})})});function a6(){let e=Wm.useContext(_v);if(e===void 0)throw new Error(Be(70));return e}var Wm,_v,Sv=a(()=>{"use strict";"use client";Vt();Wm=c(P(),1),_v=Wm.createContext(void 0)});var c6,Rv,l6,d6=a(()=>{"use strict";"use client";c6=c(P(),1);Li();Sv();W4();Rv=c(R(),1),l6=c6.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return gn().useState("mounted")||n?(0,Rv.jsx)(_v.Provider,{value:n,children:(0,Rv.jsx)(U4,{ref:o,...r})}):null})});function gc(){let e=$m.useContext(Cv);if(e===void 0)throw new Error(Be(71));return e}var $m,Cv,xd=a(()=>{"use strict";"use client";Vt();$m=c(P(),1),Cv=$m.createContext(void 0)});var Gm,p6,u6,f6=a(()=>{"use strict";"use client";Gm=c(P(),1);Li();xd();pw();Sv();Es();uw();p6=c(R(),1),u6=Gm.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:g=5,arrowPadding:h=5,sticky:b=!1,disableAnchorTracking:v=!1,collisionAvoidance:m=oE,style:x,...y}=t,C=gn(),w=a6(),_=C.useState("open"),S=C.useState("mounted"),k=C.useState("trackCursorAxis"),E=C.useState("disableHoverablePopup"),N=C.useState("floatingRootContext"),O=C.useState("instantType"),M=C.useState("transitionStatus"),W=C.useState("adaptiveOrigin"),A=Jf({anchor:i,positionMethod:s,floatingRootContext:N,mounted:S,side:l,sideOffset:p,align:d,alignOffset:f,collisionBoundary:u,collisionPadding:g,sticky:b,arrowPadding:h,disableAnchorTracking:v,keepMounted:w,collisionAvoidance:m,adaptiveOrigin:W}),V=Gm.useMemo(()=>({open:_,side:A.side,align:A.align,anchorHidden:A.anchorHidden,instant:k!=="none"?"tracking-cursor":O}),[_,A.side,A.align,A.anchorHidden,k,O]),I=em(t,V,{styles:A.positionerStyles,transitionStatus:M,props:y,refs:[o,C.useStateSetter("positionerElement")],hidden:!S,inert:!_||k==="both"||E});return(0,p6.jsx)(Cv.Provider,{value:A,children:I})})});var m6,g6,h6=a(()=>{"use strict";"use client";m6=c(P(),1);Li();xd();fe();xi();Me();Qf();Wo();ln();g6=m6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=gn(),{side:d,align:p}=gc(),f=l.useState("open"),u=l.useState("instantType"),g=l.useState("transitionStatus"),h=l.useState("popupProps"),b=l.useState("floatingRootContext"),v=l.useState("disabled"),m=l.useState("closeDelay");Eo({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}}),xy(b,{enabled:!v,closeDelay:m});let x=l.useStateSetter("popupElement");return ie("div",t,{state:{open:f,side:d,align:p,instant:u,transitionStatus:g},ref:[o,l.context.popupRef,x],props:[ja,h,oc(g),s],stateAttributesMapping:Ma})})});var b6,x6,y6=a(()=>{"use strict";"use client";b6=c(P(),1);xd();fe();Me();Li();x6=b6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=gn(),{arrowRef:d,side:p,align:f,arrowUncentered:u,arrowStyles:g}=gc(),h=l.useState("open"),b=l.useState("instantType");return ie("div",t,{state:{open:h,side:p,align:f,uncentered:u,instant:b},ref:[o,d],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:An})})});var w6,kv,v6,_6=a(()=>{"use strict";"use client";w6=c(P(),1);Wo();vv();kv=c(R(),1),v6=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=w6.useMemo(()=>({open:o,close:n}),[o,n]);return(0,kv.jsx)(wv.Provider,{value:o,children:(0,kv.jsx)(Lx,{delay:i,timeoutMs:r,children:t.children})})}});var S6,R6,C6=a(()=>{"use strict";"use client";S6=c(P(),1);Li();xd();Me();NP();R6=S6.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=gn(),p=gc(),f=d.useState("instantType"),{children:u,state:g}=IP({store:d,side:p.side,children:s}),h={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:f};return ie("div",t,{state:h,ref:o,props:[l,{children:u}],stateAttributesMapping:PP})})});function k6(){return new yd}var yd,E6=a(()=>{"use strict";yv();$u();yd=class extends Ba{constructor(){super(ZM(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Rt={};yt(Rt,{Arrow:()=>x6,Handle:()=>yd,Popup:()=>g6,Portal:()=>l6,Positioner:()=>u6,Provider:()=>v6,Root:()=>e6,Trigger:()=>i6,Viewport:()=>R6,createHandle:()=>k6});var T6=a(()=>{"use strict";t6();s6();d6();f6();h6();y6();_6();C6();E6()});var P6=a(()=>{"use strict"});var gke,hke,bke,xke,yke,I6=a(()=>{"use strict";fe();gke=T.open,hke=T.closed,bke=T.anchorHidden,xke=T.side,yke=T.align});var vke,_ke,Ske,Rke,Cke,kke,N6=a(()=>{"use strict";fe();vke=T.open,_ke=T.closed,Ske=T.startingStyle,Rke=T.endingStyle,Cke=T.side,kke=T.align});var Tke,Pke,Ike,Nke,A6=a(()=>{"use strict";fe();Tke=T.open,Pke=T.closed,Ike=T.side,Nke=T.align});var M6=a(()=>{"use strict"});var O6=a(()=>{"use strict"});var Vn=a(()=>{"use strict";T6();ku();P6();I6();N6();A6();M6();O6()});function mo(e){return ie(e.defaultTagName??"div",e,e)}var D6=a(()=>{"use strict";Me()});var L6=a(()=>{"use strict";D6()});var fr=a(()=>{"use strict";sk();N2();DT();AC();ww();$T();XT();eP();lP();JP();tI();Mi();um();mI();un();UI();WI();_m();KP();o4();hi();r4();h4();C4();P4();B4();eN();aN();fN();tv();kN();fo();KA();nM();bv();_M();LM();FM();BM();YM();Vn();L6();});var Gr=Ze((kEe,V6)=>{"use strict";V6.exports=window.wp.compose});function Tv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&YY(document)),e.__wpStyleRuntime}function qY(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Ev}]`))if(o.getAttribute(Ev)===t)return!0;return!1}function F6(e,t,o){if(!e.head)return;let n=Tv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(qY(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ev,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function YY(e){let t=Tv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)F6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function KY(e,t){let o=Tv();o.styles.set(e,t);for(let n of o.documents.keys())F6(n,e,t)}var Ev,Pv,H6=a(()=>{"use strict";Ev="data-wp-hash";typeof process>"u",KY("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");Pv={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var B6,Iv,Nv,j6=a(()=>{"use strict";ye();B6=c(xe(),1);H6();Iv=c(R(),1),Nv=(0,B6.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,Iv.jsx)("svg",{className:q(Pv.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,Iv.jsx)("path",{className:Pv.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var Av=a(()=>{"use strict";j6()});function Ov(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ZY(document)),e.__wpStyleRuntime}function XY(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Mv}]`))if(o.getAttribute(Mv)===t)return!0;return!1}function z6(e,t,o){if(!e.head)return;let n=Ov(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(XY(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Mv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function ZY(e){let t=Ov();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)z6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function JY(e,t){let o=Ov();o.styles.set(e,t);for(let n of o.documents.keys())z6(n,e,t)}var Mv,Mo,qm=a(()=>{"use strict";Mv="data-wp-hash";typeof process>"u",JY("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Mo={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function Lv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eK(document)),e.__wpStyleRuntime}function QY(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Dv}]`))if(o.getAttribute(Dv)===t)return!0;return!1}function U6(e,t,o){if(!e.head)return;let n=Lv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(QY(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Dv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function eK(e){let t=Lv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)U6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function tK(e,t){let o=Lv();o.styles.set(e,t);for(let n of o.documents.keys())U6(n,e,t)}var Dv,Vi,wd=a(()=>{"use strict";Dv="data-wp-hash";typeof process>"u",tK("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");Vi={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as oK}from"@wordpress/a11y";var Ym,W6,Km,$6,G6=a(()=>{"use strict";ww();ye();Ym=c(xe(),1),W6=c($e(),1);Av();qm();Or();wd();Qn();Km=c(R(),1),$6=(0,Ym.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,W6.__)("Loading"),children:p,...f},u){let g=q(Ft.button,ao["box-sizing"],Vi["outset-ring--focus-except-active"],o!=="unstyled"&&Mo.button,Mo[`is-${t}`],Mo[`is-${o}`],Mo[`is-${n}`],l&&Mo["is-loading"],r);return(0,Ym.useEffect)(()=>{l&&d&&oK(d)},[l,d]),(0,Km.jsxs)(yw,{ref:u,className:g,focusableWhenDisabled:i,disabled:s??l,...f,children:[p,l&&o!=="unstyled"&&(0,Km.jsx)(Nv,{className:Mo.spinner})]})})});var se=Ze((WEe,q6)=>{"use strict";q6.exports=window.wp.primitives});var Y6,K6,X6,Ke,Z6=a(()=>{"use strict";Y6=c(xe(),1),K6=c(se(),1),X6=c(R(),1),Ke=(0,Y6.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,X6.jsx)(K6.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var Fi=a(()=>{"use strict";Z6()});var J6,Q6,vd,Vv=a(()=>{"use strict";ye();J6=c(xe(),1);Fi();qm();Q6=c(R(),1),vd=(0,J6.forwardRef)(function({className:t,icon:o,...n},r){return(0,Q6.jsx)(Ke,{ref:r,icon:o,className:q(Mo.icon,t),size:24,...n})})});var go,Fv=a(()=>{"use strict";G6();Vv();vd.displayName="Button.Icon";go=Object.assign($6,{Icon:vd})});var Xm,Hv,_d,e9=a(()=>{"use strict";Xm=c(se(),1),Hv=c(R(),1),_d=(0,Hv.jsx)(Xm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Hv.jsx)(Xm.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var Zm,Bv,hc,t9=a(()=>{"use strict";Zm=c(se(),1),Bv=c(R(),1),hc=(0,Bv.jsx)(Zm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Bv.jsx)(Zm.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var Jm,jv,Sd,o9=a(()=>{"use strict";Jm=c(se(),1),jv=c(R(),1),Sd=(0,jv.jsx)(Jm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jv.jsx)(Jm.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var Qm,zv,Uv,n9=a(()=>{"use strict";Qm=c(se(),1),zv=c(R(),1),Uv=(0,zv.jsx)(Qm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zv.jsx)(Qm.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var eg,Wv,bc,r9=a(()=>{"use strict";eg=c(se(),1),Wv=c(R(),1),bc=(0,Wv.jsx)(eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Wv.jsx)(eg.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Rd,Cd,kd,i9=a(()=>{"use strict";Rd=c(se(),1),Cd=c(R(),1),kd=(0,Cd.jsxs)(Rd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Cd.jsx)(Rd.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Cd.jsx)(Rd.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var tg,$v,Gv,s9=a(()=>{"use strict";tg=c(se(),1),$v=c(R(),1),Gv=(0,$v.jsx)(tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$v.jsx)(tg.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var og,qv,Hi,a9=a(()=>{"use strict";og=c(se(),1),qv=c(R(),1),Hi=(0,qv.jsx)(og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qv.jsx)(og.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Ed,Td,Yv,c9=a(()=>{"use strict";Ed=c(se(),1),Td=c(R(),1),Yv=(0,Td.jsxs)(Ed.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Td.jsx)(Ed.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Td.jsx)(Ed.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var js,zs,ng,l9=a(()=>{"use strict";js=c(se(),1),zs=c(R(),1),ng=(0,zs.jsxs)(js.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zs.jsx)(js.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,zs.jsx)(js.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,zs.jsx)(js.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,zs.jsx)(js.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var rg,Kv,Xv,d9=a(()=>{"use strict";rg=c(se(),1),Kv=c(R(),1),Xv=(0,Kv.jsx)(rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Kv.jsx)(rg.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var ig,Zv,Bi,p9=a(()=>{"use strict";ig=c(se(),1),Zv=c(R(),1),Bi=(0,Zv.jsx)(ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Zv.jsx)(ig.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var sg,Jv,Pd,u9=a(()=>{"use strict";sg=c(se(),1),Jv=c(R(),1),Pd=(0,Jv.jsx)(sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Jv.jsx)(sg.Path,{d:"M7 12L10 15L17 8"})})});var ag,Qv,e0,f9=a(()=>{"use strict";ag=c(se(),1),Qv=c(R(),1),e0=(0,Qv.jsx)(ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Qv.jsx)(ag.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var cg,t0,Us,m9=a(()=>{"use strict";cg=c(se(),1),t0=c(R(),1),Us=(0,t0.jsx)(cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t0.jsx)(cg.Path,{d:"M7 11L12 15L17 11"})})});var lg,o0,n0,g9=a(()=>{"use strict";lg=c(se(),1),o0=c(R(),1),n0=(0,o0.jsx)(lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o0.jsx)(lg.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var dg,r0,Ws,h9=a(()=>{"use strict";dg=c(se(),1),r0=c(R(),1),Ws=(0,r0.jsx)(dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r0.jsx)(dg.Path,{d:"M14 6.5L9 12L14 17.5"})})});var pg,i0,s0,b9=a(()=>{"use strict";pg=c(se(),1),i0=c(R(),1),s0=(0,i0.jsx)(pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i0.jsx)(pg.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var ug,a0,Id,x9=a(()=>{"use strict";ug=c(se(),1),a0=c(R(),1),Id=(0,a0.jsx)(ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a0.jsx)(ug.Path,{d:"M10 6.5L15 12L10 17.5"})})});var fg,c0,l0,y9=a(()=>{"use strict";fg=c(se(),1),c0=c(R(),1),l0=(0,c0.jsx)(fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c0.jsx)(fg.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var mg,d0,p0,w9=a(()=>{"use strict";mg=c(se(),1),d0=c(R(),1),p0=(0,d0.jsx)(mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d0.jsx)(mg.Path,{d:"M5 19L19 5M19 19L5 5"})})});var gg,u0,f0,v9=a(()=>{"use strict";gg=c(se(),1),u0=c(R(),1),f0=(0,u0.jsx)(gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u0.jsx)(gg.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var hg,m0,bg,_9=a(()=>{"use strict";hg=c(se(),1),m0=c(R(),1),bg=(0,m0.jsx)(hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m0.jsx)(hg.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var xc,yc,g0,S9=a(()=>{"use strict";xc=c(se(),1),yc=c(R(),1),g0=(0,yc.jsxs)(xc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,yc.jsx)(xc.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,yc.jsx)(xc.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,yc.jsx)(xc.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var xg,h0,qr,R9=a(()=>{"use strict";xg=c(se(),1),h0=c(R(),1),qr=(0,h0.jsx)(xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h0.jsx)(xg.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Nd,Ad,Md,C9=a(()=>{"use strict";Nd=c(se(),1),Ad=c(R(),1),Md=(0,Ad.jsxs)(Nd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ad.jsx)(Nd.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Ad.jsx)(Nd.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var yg,b0,wg,k9=a(()=>{"use strict";yg=c(se(),1),b0=c(R(),1),wg=(0,b0.jsx)(yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b0.jsx)(yg.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var vg,x0,y0,E9=a(()=>{"use strict";vg=c(se(),1),x0=c(R(),1),y0=(0,x0.jsx)(vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x0.jsx)(vg.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var _g,w0,v0,T9=a(()=>{"use strict";_g=c(se(),1),w0=c(R(),1),v0=(0,w0.jsx)(_g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w0.jsx)(_g.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Od,Dd,Sg,P9=a(()=>{"use strict";Od=c(se(),1),Dd=c(R(),1),Sg=(0,Dd.jsxs)(Od.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Dd.jsx)(Od.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Dd.jsx)(Od.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Rg,_0,S0,I9=a(()=>{"use strict";Rg=c(se(),1),_0=c(R(),1),S0=(0,_0.jsx)(Rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_0.jsx)(Rg.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Cg,R0,Yr,N9=a(()=>{"use strict";Cg=c(se(),1),R0=c(R(),1),Yr=(0,R0.jsx)(Cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R0.jsx)(Cg.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var kg,C0,wc,A9=a(()=>{"use strict";kg=c(se(),1),C0=c(R(),1),wc=(0,C0.jsx)(kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C0.jsx)(kg.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Ld,Vd,k0,M9=a(()=>{"use strict";Ld=c(se(),1),Vd=c(R(),1),k0=(0,Vd.jsxs)(Ld.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Vd.jsx)(Ld.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Vd.jsx)(Ld.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Fd,Hd,Bd,O9=a(()=>{"use strict";Fd=c(se(),1),Hd=c(R(),1),Bd=(0,Hd.jsxs)(Fd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hd.jsx)(Fd.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Hd.jsx)(Fd.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Eg,E0,vc,D9=a(()=>{"use strict";Eg=c(se(),1),E0=c(R(),1),vc=(0,E0.jsx)(Eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E0.jsx)(Eg.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Tg,T0,$s,L9=a(()=>{"use strict";Tg=c(se(),1),T0=c(R(),1),$s=(0,T0.jsx)(Tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T0.jsx)(Tg.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Pg,P0,I0,V9=a(()=>{"use strict";Pg=c(se(),1),P0=c(R(),1),I0=(0,P0.jsx)(Pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,P0.jsx)(Pg.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Ig,N0,A0,F9=a(()=>{"use strict";Ig=c(se(),1),N0=c(R(),1),A0=(0,N0.jsx)(Ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,N0.jsx)(Ig.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Ng,M0,O0,H9=a(()=>{"use strict";Ng=c(se(),1),M0=c(R(),1),O0=(0,M0.jsx)(Ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,M0.jsx)(Ng.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Ag,D0,Mg,B9=a(()=>{"use strict";Ag=c(se(),1),D0=c(R(),1),Mg=(0,D0.jsx)(Ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,D0.jsx)(Ag.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Og,L0,V0,j9=a(()=>{"use strict";Og=c(se(),1),L0=c(R(),1),V0=(0,L0.jsx)(Og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,L0.jsx)(Og.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var jd,zd,Dg,z9=a(()=>{"use strict";jd=c(se(),1),zd=c(R(),1),Dg=(0,zd.jsxs)(jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zd.jsx)(jd.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,zd.jsx)(jd.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Lg,F0,H0,U9=a(()=>{"use strict";Lg=c(se(),1),F0=c(R(),1),H0=(0,F0.jsx)(Lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,F0.jsx)(Lg.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Vg,B0,Fg,W9=a(()=>{"use strict";Vg=c(se(),1),B0=c(R(),1),Fg=(0,B0.jsx)(Vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,B0.jsx)(Vg.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Ud,Wd,Hg,$9=a(()=>{"use strict";Ud=c(se(),1),Wd=c(R(),1),Hg=(0,Wd.jsxs)(Ud.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Wd.jsx)(Ud.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Wd.jsx)(Ud.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Bg,j0,_c,G9=a(()=>{"use strict";Bg=c(se(),1),j0=c(R(),1),_c=(0,j0.jsx)(Bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,j0.jsx)(Bg.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var $d,Gd,jg,q9=a(()=>{"use strict";$d=c(se(),1),Gd=c(R(),1),jg=(0,Gd.jsxs)($d.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Gd.jsx)($d.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,Gd.jsx)($d.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var qd,Yd,Sc,Y9=a(()=>{"use strict";qd=c(se(),1),Yd=c(R(),1),Sc=(0,Yd.jsxs)(qd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Yd.jsx)(qd.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,Yd.jsx)(qd.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var zg,z0,ji,K9=a(()=>{"use strict";zg=c(se(),1),z0=c(R(),1),ji=(0,z0.jsx)(zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,z0.jsx)(zg.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Ug,U0,W0,X9=a(()=>{"use strict";Ug=c(se(),1),U0=c(R(),1),W0=(0,U0.jsx)(Ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,U0.jsx)(Ug.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Wg,$0,G0,Z9=a(()=>{"use strict";Wg=c(se(),1),$0=c(R(),1),G0=(0,$0.jsx)(Wg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$0.jsx)(Wg.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var $g,q0,Rc,J9=a(()=>{"use strict";$g=c(se(),1),q0=c(R(),1),Rc=(0,q0.jsx)($g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,q0.jsx)($g.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var Kd,Xd,Y0,Q9=a(()=>{"use strict";Kd=c(se(),1),Xd=c(R(),1),Y0=(0,Xd.jsxs)(Kd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Xd.jsx)(Kd.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,Xd.jsx)(Kd.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Gg,K0,X0,eO=a(()=>{"use strict";Gg=c(se(),1),K0=c(R(),1),X0=(0,K0.jsx)(Gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,K0.jsx)(Gg.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var qg,Z0,Yg,tO=a(()=>{"use strict";qg=c(se(),1),Z0=c(R(),1),Yg=(0,Z0.jsx)(qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Z0.jsx)(qg.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var Kg,J0,Cc,oO=a(()=>{"use strict";Kg=c(se(),1),J0=c(R(),1),Cc=(0,J0.jsx)(Kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,J0.jsx)(Kg.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var Xg,Q0,Zg,nO=a(()=>{"use strict";Xg=c(se(),1),Q0=c(R(),1),Zg=(0,Q0.jsx)(Xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q0.jsx)(Xg.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var Jg,e1,Gs,rO=a(()=>{"use strict";Jg=c(se(),1),e1=c(R(),1),Gs=(0,e1.jsx)(Jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e1.jsx)(Jg.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var Qg,t1,Kr,iO=a(()=>{"use strict";Qg=c(se(),1),t1=c(R(),1),Kr=(0,t1.jsx)(Qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t1.jsx)(Qg.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var eh,o1,kc,sO=a(()=>{"use strict";eh=c(se(),1),o1=c(R(),1),kc=(0,o1.jsx)(eh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o1.jsx)(eh.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var th,n1,oh,aO=a(()=>{"use strict";th=c(se(),1),n1=c(R(),1),oh=(0,n1.jsx)(th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n1.jsx)(th.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var nh,r1,i1,cO=a(()=>{"use strict";nh=c(se(),1),r1=c(R(),1),i1=(0,r1.jsx)(nh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r1.jsx)(nh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var rh,s1,qs,lO=a(()=>{"use strict";rh=c(se(),1),s1=c(R(),1),qs=(0,s1.jsx)(rh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s1.jsx)(rh.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var Zd,Jd,Ec,dO=a(()=>{"use strict";Zd=c(se(),1),Jd=c(R(),1),Ec=(0,Jd.jsxs)(Zd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Jd.jsx)(Zd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,Jd.jsx)(Zd.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var ih,a1,Qd,pO=a(()=>{"use strict";ih=c(se(),1),a1=c(R(),1),Qd=(0,a1.jsx)(ih.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a1.jsx)(ih.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var ep,tp,c1,uO=a(()=>{"use strict";ep=c(se(),1),tp=c(R(),1),c1=(0,tp.jsxs)(ep.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tp.jsx)(ep.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,tp.jsx)(ep.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var op,np,sh,fO=a(()=>{"use strict";op=c(se(),1),np=c(R(),1),sh=(0,np.jsxs)(op.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,np.jsx)(op.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,np.jsx)(op.Path,{d:"M15 15L11.75 12.25V8"})]})});var ah,l1,zi,mO=a(()=>{"use strict";ah=c(se(),1),l1=c(R(),1),zi=(0,l1.jsx)(ah.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l1.jsx)(ah.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var ch,d1,p1,gO=a(()=>{"use strict";ch=c(se(),1),d1=c(R(),1),p1=(0,d1.jsx)(ch.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d1.jsx)(ch.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var rp,ip,u1,hO=a(()=>{"use strict";rp=c(se(),1),ip=c(R(),1),u1=(0,ip.jsxs)(rp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ip.jsx)(rp.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,ip.jsx)(rp.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var lh,f1,m1,bO=a(()=>{"use strict";lh=c(se(),1),f1=c(R(),1),m1=(0,f1.jsx)(lh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f1.jsx)(lh.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Tc,Pc,Ic,xO=a(()=>{"use strict";Tc=c(se(),1),Pc=c(R(),1),Ic=(0,Pc.jsxs)(Tc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Pc.jsx)(Tc.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Pc.jsx)(Tc.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Pc.jsx)(Tc.Path,{d:"M5 19.25H12"})]})});var dh,g1,sp,yO=a(()=>{"use strict";dh=c(se(),1),g1=c(R(),1),sp=(0,g1.jsx)(dh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,g1.jsx)(dh.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var wO=a(()=>{"use strict";e9();t9();o9();n9();r9();i9();s9();a9();c9();l9();d9();p9();u9();f9();m9();g9();h9();b9();x9();y9();w9();v9();_9();S9();R9();C9();k9();E9();T9();P9();I9();N9();A9();M9();O9();D9();L9();V9();F9();H9();B9();j9();z9();U9();W9();$9();G9();q9();Y9();K9();X9();Z9();J9();Q9();eO();tO();oO();nO();rO();iO();sO();aO();cO();lO();dO();pO();uO();fO();mO();gO();hO();bO();xO();yO()});var et=a(()=>{"use strict";wO()});function b1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&rK(document)),e.__wpStyleRuntime}function nK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${h1}]`))if(o.getAttribute(h1)===t)return!0;return!1}function vO(e,t,o){if(!e.head)return;let n=b1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(nK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(h1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function rK(e){let t=b1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)vO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function iK(e,t){let o=b1();o.styles.set(e,t);for(let n of o.documents.keys())vO(n,e,t)}var h1,_O,SO=a(()=>{"use strict";h1="data-wp-hash";typeof process>"u",iK("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");_O={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var RO,Ys,CO=a(()=>{"use strict";fr();RO=c(xe(),1);SO();Ys=(0,RO.forwardRef)(function({render:t,...o},n){return mo({render:t,ref:n,props:ot({className:_O["visually-hidden"]},o,{"data-visually-hidden":""})})})});var ap=a(()=>{"use strict";CO()});function kO({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,cp.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var cp,uh,ph,EO,TO,PO=a(()=>{"use strict";cp=c(xe(),1),uh=c($e(),1);ap();ph=c(R(),1);EO=(0,cp.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,ph.jsx)(Ys,{id:t,"aria-hidden":"true",render:(0,ph.jsx)("span",{ref:n}),children:(0,uh.sprintf)((0,uh.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),TO=(0,cp.forwardRef)(function({className:t,shortcut:o},n){return(0,ph.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function IO(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=Yo.Children.toArray(e),s=(0,Yo.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,Yo.isValidElement)(d)&&d.type===o);if(sK&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function x1(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,Yo.useId)(),s=(0,Yo.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=IO(e,t),f=d?p??i:void 0,u=l.map((x,y)=>x??`${s}-${y}`),g=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),h=0,{Label:b,Description:v,descriptionValidationToken:m}=t;return{contentChildren:Yo.Children.map(e,x=>{if(!(0,Yo.isValidElement)(x))return x;if(x.type===b)return x.props.id===f?x:(0,Yo.cloneElement)(x,{id:f});if(x.type!==v)return x;let y=u[h++];return!m&&x.props.id===y?x:(0,Yo.cloneElement)(x,{id:y,...m&&{validationToken:m}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":g||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:f)}}}var Yo,sK,NO=a(()=>{"use strict";Yo=c(xe(),1),sK=!1});var AO=a(()=>{"use strict";NO()});function w1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&cK(document)),e.__wpStyleRuntime}function aK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${y1}]`))if(o.getAttribute(y1)===t)return!0;return!1}function MO(e,t,o){if(!e.head)return;let n=w1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(aK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(y1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function cK(e){let t=w1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)MO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function lK(e,t){let o=w1();o.styles.set(e,t);for(let n of o.documents.keys())MO(n,e,t)}var y1,v1,OO=a(()=>{"use strict";y1="data-wp-hash";typeof process>"u",lK("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');v1={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var DO,Xr,LO=a(()=>{"use strict";fr();ye();DO=c(xe(),1);OO();Qn();Xr=(0,DO.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return mo({render:o,defaultTagName:"span",ref:i,props:ot(r,{className:q(v1.text,Ft.heading,Ft.p,v1[t],n)})})})});var Nc=a(()=>{"use strict";LO()});function Ac(e,t,o){return(0,VO.cloneElement)(e??t,{children:o})}var VO,_1=a(()=>{"use strict";VO=c(xe(),1)});function R1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pK(document)),e.__wpStyleRuntime}function dK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${S1}]`))if(o.getAttribute(S1)===t)return!0;return!1}function FO(e,t,o){if(!e.head)return;let n=R1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(dK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(S1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function pK(e){let t=R1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)FO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function uK(e,t){let o=R1();o.styles.set(e,t);for(let n of o.documents.keys())FO(n,e,t)}var S1,rt,mr=a(()=>{"use strict";S1="data-wp-hash";typeof process>"u",uK("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');rt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function HO(e="anchor"){switch(e){case"available":return rt["is-width-available"];case"content":return rt["is-width-content"];case"lg":return rt["is-width-lg"];case"md":return rt["is-width-md"];case"sm":return rt["is-width-sm"];case"anchor":return rt["is-width-anchor"];default:return!1}}var BO=a(()=>{"use strict";mr()});function k1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mK(document)),e.__wpStyleRuntime}function fK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${C1}]`))if(o.getAttribute(C1)===t)return!0;return!1}function jO(e,t,o){if(!e.head)return;let n=k1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(fK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(C1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function mK(e){let t=k1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)jO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function gK(e,t){let o=k1();o.styles.set(e,t);for(let n of o.documents.keys())jO(n,e,t)}var C1,E1,zO=a(()=>{"use strict";C1="data-wp-hash";typeof process>"u",gK("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");E1={slot:"_9e7887c25dedb459__slot"}});function hK(){return typeof document>"u"?null:document}function bK(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function T1(e){return e.setAttribute("aria-hidden","false"),e}function xK(e){let t=e.createElement("div");return t.setAttribute(UO,""),E1.slot&&t.classList.add(E1.slot),e.body.appendChild(t),t}function fh(){if(typeof window>"u"||!bK()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=hK();if(!e||!e.body)return;if(gr&&gr.ownerDocument===e&&gr.isConnected)return T1(gr);let t=e.querySelector(`[${UO}]`);return t instanceof HTMLDivElement?(gr=T1(t),gr):(gr?.isConnected&&gr.remove(),gr=T1(xK(e)),gr)}var UO,gr,P1=a(()=>{"use strict";zO();UO="data-wp-compat-overlay-slot";gr=null});var WO,$O=a(()=>{"use strict";WO={align:"start",sideOffset:8,collisionPadding:12}});function mh({children:e}){return(0,qO.jsx)(pm,{direction:(0,GO.isRTL)()?"rtl":"ltr",children:e})}var GO,qO,I1=a(()=>{"use strict";um();GO=c($e(),1),qO=c(R(),1)});function YO({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,Mc.useRef)(null),i=e??r,[s,l]=(0,Mc.useState)(t??!1),d=n??s;return(0,Mc.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,f){o?.(p,f),f.isCanceled||l(p)}}}var Mc,KO=a(()=>{"use strict";Mc=c(xe(),1)});var XO,ZO,JO,QO=a(()=>{"use strict";Vn();XO=c(xe(),1);P1();ZO=c(R(),1),JO=(0,XO.forwardRef)(function({container:t,...o},n){return(0,ZO.jsx)(Rt.Portal,{container:t===void 0?fh():t,...o,ref:n})})});function A1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&wK(document)),e.__wpStyleRuntime}function yK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${N1}]`))if(o.getAttribute(N1)===t)return!0;return!1}function e8(e,t,o){if(!e.head)return;let n=A1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(yK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function wK(e){let t=A1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)e8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function vK(e,t){let o=A1();o.styles.set(e,t);for(let n of o.documents.keys())e8(n,e,t)}var N1,gh,M1=a(()=>{"use strict";N1="data-wp-hash";typeof process>"u",vK("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');gh={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var t8,o8,n8,r8=a(()=>{"use strict";ye();Vn();t8=c(xe(),1);Or();M1();o8=c(R(),1),n8=(0,t8.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,o8.jsx)(Rt.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:q(ao["box-sizing"],gh.positioner,o)})})});var i8,hh,O1,s8=a(()=>{"use strict";ye();Vn();i8=c(xe(),1);QO();r8();_1();M1();hh=c(R(),1),O1=(0,i8.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,hh.jsx)(Rt.Popup,{ref:s,className:q(gh.popup,r),...i,children:n}),d=Ac(o,(0,hh.jsx)(n8,{}),l);return Ac(t,(0,hh.jsx)(JO,{}),d)})});var a8,c8,D1,l8=a(()=>{"use strict";Vn();a8=c(xe(),1),c8=c(R(),1),D1=(0,a8.forwardRef)(function(t,o){return(0,c8.jsx)(Rt.Trigger,{ref:o,...t})})});function V1(e){return(0,L1.jsx)(mh,{children:(0,L1.jsx)(Rt.Root,{...e})})}var L1,d8=a(()=>{"use strict";Vn();I1();L1=c(R(),1)});var p8=a(()=>{"use strict";s8();l8();d8()});function H1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&RK(document)),e.__wpStyleRuntime}function SK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${F1}]`))if(o.getAttribute(F1)===t)return!0;return!1}function u8(e,t,o){if(!e.head)return;let n=H1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(SK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function RK(e){let t=H1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)u8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function CK(e,t){let o=H1();o.styles.set(e,t);for(let n of o.documents.keys())u8(n,e,t)}var F1,Ks,f8=a(()=>{"use strict";F1="data-wp-hash";typeof process>"u",CK("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Ks={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var m8,g8,Xs,lp,h8=a(()=>{"use strict";fr();ye();m8=c(xe(),1),g8=c($e(),1);Or();wd();f8();Qn();Xs=c(R(),1),lp=(0,m8.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let f=r||/^_blank$/i.test(i??"");return mo({render:s,defaultTagName:"a",ref:p,props:ot(d,{className:q(Ft.a,ao["box-sizing"],Vi["outset-ring--focus-except-active"],o!=="unstyled"&&Ks.link,o!=="unstyled"&&f&&Ks["link-with-icon"],o!=="unstyled"&&Ks[`is-${n}`],o==="unstyled"&&Ks["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,Xs.jsxs)(Xs.Fragment,{children:[f&&o!=="unstyled"?(0,Xs.jsx)("span",{className:Ks["link-contents"],children:t}):t,f&&(0,Xs.jsx)("span",{className:Ks["link-icon"],role:"img","aria-label":(0,g8.__)("(opens in a new tab)")})]})})})})});var B1=a(()=>{"use strict";h8()});function z1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&EK(document)),e.__wpStyleRuntime}function kK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${j1}]`))if(o.getAttribute(j1)===t)return!0;return!1}function b8(e,t,o){if(!e.head)return;let n=z1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(kK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(j1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function EK(e){let t=z1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)b8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function TK(e,t){let o=z1();o.styles.set(e,t);for(let n of o.documents.keys())b8(n,e,t)}var j1,x8,y8=a(()=>{"use strict";j1="data-wp-hash";typeof process>"u",TK("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");x8={stack:"_8e8e79c1a2eec43b__stack"}});var w8,PK,hn,v8=a(()=>{"use strict";fr();w8=c(xe(),1);y8();PK={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},hn=(0,w8.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&PK[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return mo({render:s,ref:d,props:ot(l,{style:p,className:x8.stack})})})});var bh=a(()=>{"use strict";v8()});function W1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&NK(document)),e.__wpStyleRuntime}function IK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${U1}]`))if(o.getAttribute(U1)===t)return!0;return!1}function _8(e,t,o){if(!e.head)return;let n=W1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(IK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(U1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function NK(e){let t=W1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)_8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function AK(e,t){let o=W1();o.styles.set(e,t);for(let n of o.documents.keys())_8(n,e,t)}var U1,$1,S8=a(()=>{"use strict";U1="data-wp-hash";typeof process>"u",AK("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");$1={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var R8,bn,ze,C8=a(()=>{"use strict";ye();R8=c(xe(),1);Fv();Fi();p8();PO();S8();bn=c(R(),1),ze=(0,R8.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":f,"aria-keyshortcuts":u,...g},h){let b=q($1["icon-button"],o),{descriptionId:v,targetProps:m}=kO({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:d});return(0,bn.jsxs)(V1,{children:[(0,bn.jsxs)(D1,{ref:h,...m,disabled:r&&!i,render:(0,bn.jsx)(go,{...g,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,bn.jsx)(Ke,{icon:s,size:24,className:$1.icon}),d&&v&&(0,bn.jsx)(EO,{descriptionId:v,shortcut:d})]}),(0,bn.jsxs)(O1,{positioner:p,children:[t,d&&(0,bn.jsxs)(bn.Fragment,{children:[" ",(0,bn.jsx)(TO,{shortcut:d})]})]})]})})});var G1=a(()=>{"use strict";C8()});function Y1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&OK(document)),e.__wpStyleRuntime}function MK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${q1}]`))if(o.getAttribute(q1)===t)return!0;return!1}function k8(e,t,o){if(!e.head)return;let n=Y1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(MK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(q1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function OK(e){let t=Y1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)k8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function DK(e,t){let o=Y1();o.styles.set(e,t);for(let n of o.documents.keys())k8(n,e,t)}var q1,E8,T8=a(()=>{"use strict";q1="data-wp-hash";typeof process>"u",DK("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");E8={"button-link":"_536f317cc24e88ad__button-link"}});var P8,I8,N8,A8=a(()=>{"use strict";ye();P8=c(xe(),1);B1();qm();T8();I8=c(R(),1),N8=(0,P8.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,I8.jsx)(lp,{ref:l,variant:"unstyled",className:q(E8["button-link"],o!=="unstyled"&&Mo.button,Mo[`is-${t}`],Mo[`is-${o}`],Mo[`is-${n}`],r),...s,children:i})})});var M8,O8,K1,D8=a(()=>{"use strict";M8=c(xe(),1);Vv();O8=c(R(),1),K1=(0,M8.forwardRef)(function(t,o){return(0,O8.jsx)(vd,{ref:o,...t})})});var CIe,L8=a(()=>{"use strict";A8();D8();K1.displayName="ButtonLink.Icon";CIe=Object.assign(N8,{Icon:K1})});function Z1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&VK(document)),e.__wpStyleRuntime}function LK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${X1}]`))if(o.getAttribute(X1)===t)return!0;return!1}function V8(e,t,o){if(!e.head)return;let n=Z1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(LK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(X1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function VK(e){let t=Z1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)V8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function FK(e,t){let o=Z1();o.styles.set(e,t);for(let n of o.documents.keys())V8(n,e,t)}var X1,Oc,F8=a(()=>{"use strict";X1="data-wp-hash";typeof process>"u",FK("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Oc={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var H8,Zs,J1,B8=a(()=>{"use strict";ye();H8=c(xe(),1);et();F8();Nc();Fi();Qn();Zs=c(R(),1),J1=(0,H8.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,Zs.jsxs)(Xr,{ref:l,className:q(Oc.badge,Oc[`is-${t}-intent`],o),...s,render:r?(0,Zs.jsx)(r.popover.Trigger,{className:q(Oc["infotip-trigger"],Ft.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,Zs.jsx)("span",{className:Oc.label,children:n}),r&&(0,Zs.jsx)(Ke,{icon:Bd,size:16,"aria-hidden":"true",className:Oc["infotip-icon"]})]});return r?(0,Zs.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var j8=a(()=>{"use strict";B8()});var z8=a(()=>{"use strict"});function e_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&BK(document)),e.__wpStyleRuntime}function HK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Q1}]`))if(o.getAttribute(Q1)===t)return!0;return!1}function U8(e,t,o){if(!e.head)return;let n=e_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(HK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Q1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function BK(e){let t=e_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)U8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function jK(e,t){let o=e_();o.styles.set(e,t);for(let n of o.documents.keys())U8(n,e,t)}var Q1,t_,W8=a(()=>{"use strict";Q1="data-wp-hash";typeof process>"u",jK("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");t_={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function n_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&UK(document)),e.__wpStyleRuntime}function zK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${o_}]`))if(o.getAttribute(o_)===t)return!0;return!1}function $8(e,t,o){if(!e.head)return;let n=n_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(zK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(o_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function UK(e){let t=n_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)$8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function WK(e,t){let o=n_();o.styles.set(e,t);for(let n of o.documents.keys())$8(n,e,t)}var o_,hr,r_=a(()=>{"use strict";o_="data-wp-hash";typeof process>"u",WK("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');hr={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var dp,pp,G8,q8=a(()=>{"use strict";ye();dp=c(xe(),1);Qn();Or();r_();pp=c(R(),1),G8=(0,dp.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,pp.jsxs)("div",{ref:p,className:q(Ft.div,ao["box-sizing"],hr["input-layout"],hr[`is-size-${r}`],n&&hr["is-disabled"],i&&hr["is-borderless"],t),...d,children:[dp.Children.count(s)>0&&(0,pp.jsx)("div",{className:hr["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,dp.Children.count(l)>0&&(0,pp.jsx)("div",{className:hr["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var Y8,K8,i_,X8=a(()=>{"use strict";ye();Y8=c(xe(),1);r_();K8=c(R(),1),i_=(0,Y8.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,K8.jsx)("div",{ref:r,className:q(hr["input-layout-slot"],hr[`is-padding-${t}`],o),...n})});i_.displayName="InputLayout.Slot"});var Fn,Dc=a(()=>{"use strict";q8();X8();Fn=Object.assign(G8,{Slot:i_})});function Z8(e){return e==null?"":String(e)}function J8(e){let{type:t,value:o,defaultValue:n,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,l=s&&o===void 0,d=(0,Lc.useRef)(null),[p,f]=(0,Lc.useState)(()=>Z8(n));(0,Lc.useEffect)(()=>{let h=d.current;if(!l||!h)return;f(h.value);let b=m=>{m.target===h.form&&setTimeout(()=>f(h.value))},{ownerDocument:v}=h;return v.addEventListener("reset",b),()=>v.removeEventListener("reset",b)},[l]);let u=(h,b)=>{l&&f(h),i?.(h,b)},g=l?p:Z8(o);return{ref:d,"aria-valuetext":s?g||void 0:r,onValueChange:u}}var Lc,Q8=a(()=>{"use strict";Lc=c(xe(),1)});var e7,t7,s_,Ui,o7=a(()=>{"use strict";_m();ye();e7=c(Gr(),1),t7=c(xe(),1);Qn();wd();W8();Dc();Q8();s_=c(R(),1),Ui=(0,t7.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,"aria-valuetext":s,onValueChange:l,...d},p){let{ref:f,...u}=J8({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:l}),g=(0,e7.useMergeRefs)([p,f]);return(0,s_.jsx)(Fn,{className:q(t_.layout,Vi["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:d.disabled,prefix:n,suffix:r,children:(0,s_.jsx)(pd,{ref:g,className:q(Ft.input,t_.input),...u,...d})})})});var xh=a(()=>{"use strict";o7()});function c_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&GK(document)),e.__wpStyleRuntime}function $K(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${a_}]`))if(o.getAttribute(a_)===t)return!0;return!1}function n7(e,t,o){if(!e.head)return;let n=c_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if($K(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(a_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function GK(e){let t=c_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)n7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function qK(e,t){let o=c_();o.styles.set(e,t);for(let n of o.documents.keys())n7(n,e,t)}var a_,r7,i7=a(()=>{"use strict";a_="data-wp-hash";typeof process>"u",qK("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");r7={"search-icon":"c77daded24059704__search-icon"}});function d_(){return(0,l_.jsx)(Fn.Slot,{padding:"minimal",children:(0,l_.jsx)(Ke,{icon:Gs,className:r7["search-icon"]})})}var l_,s7=a(()=>{"use strict";et();Fi();Dc();i7();l_=c(R(),1)});var a7=a(()=>{"use strict";s7()});function u_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&KK(document)),e.__wpStyleRuntime}function YK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${p_}]`))if(o.getAttribute(p_)===t)return!0;return!1}function c7(e,t,o){if(!e.head)return;let n=u_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(YK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(p_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function KK(e){let t=u_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)c7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function XK(e,t){let o=u_();o.styles.set(e,t);for(let n of o.documents.keys())c7(n,e,t)}var p_,Js,l7=a(()=>{"use strict";p_="data-wp-hash";typeof process>"u",XK("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");Js={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var d7,f_,ZK,p7,u7=a(()=>{"use strict";ye();un();d7=c(xe(),1);Or();bh();f_=c(R(),1),ZK=e=>(0,f_.jsx)(hn,{...e,direction:"column",gap:"sm"}),p7=(0,d7.forwardRef)(function({className:t,render:o=ZK,...n},r){return(0,f_.jsx)(St.Root,{ref:r,className:q(ao["box-sizing"],t),render:o,...n})})});var f7,m7,g7,h7=a(()=>{"use strict";un();f7=c(xe(),1),m7=c(R(),1),g7=(0,f7.forwardRef)(function(t,o){return(0,m7.jsx)(St.Item,{ref:o,...t})})});function g_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&QK(document)),e.__wpStyleRuntime}function JK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${m_}]`))if(o.getAttribute(m_)===t)return!0;return!1}function b7(e,t,o){if(!e.head)return;let n=g_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(JK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(m_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function QK(e){let t=g_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)b7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function eX(e,t){let o=g_();o.styles.set(e,t);for(let n of o.documents.keys())b7(n,e,t)}var m_,br,up=a(()=>{"use strict";m_="data-wp-hash";typeof process>"u",eX("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');br={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var x7,h_,y7,w7=a(()=>{"use strict";ye();un();x7=c(xe(),1);up();ap();h_=c(R(),1),y7=(0,x7.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,h_.jsx)(St.Label,{ref:i,className:q(br.label,n&&br[`is-${n}`],t),...r});return o?(0,h_.jsx)(Ys,{render:s}):s})});var v7,_7,S7,R7=a(()=>{"use strict";ye();un();v7=c(xe(),1);Qn();up();_7=c(R(),1),S7=(0,v7.forwardRef)(function({className:t,...o},n){return(0,_7.jsx)(St.Description,{ref:n,className:q(Ft.p,br.description,t),...o})})});var C7,k7,Wi,E7,T7=a(()=>{"use strict";ye();un();C7=c(xe(),1),k7=c($e(),1);up();ap();Wi=c(R(),1),E7=(0,C7.forwardRef)(function({className:t,...o},n){return(0,Wi.jsxs)(Wi.Fragment,{children:[(0,Wi.jsx)(Ys,{render:(0,Wi.jsx)(St.Description,{}),children:(0,k7.__)("More details follow the field.")}),(0,Wi.jsx)("div",{ref:n,className:q(br.description,t),...o})]})})});var P7,I7,N7,A7=a(()=>{"use strict";un();P7=c(xe(),1),I7=c(R(),1),N7=(0,P7.forwardRef)(function(t,o){return(0,I7.jsx)(St.Control,{ref:o,...t})})});var M7,b_,O7=a(()=>{"use strict";fr();ye();M7=c(xe(),1);up();b_=(0,M7.forwardRef)(function({className:t,render:o,variant:n,...r},i){return mo({defaultTagName:"span",render:o,ref:i,props:ot(r,{className:q(br.label,n&&br[`is-${n}`],t)})})});b_.displayName="Field.VisualLabel"});var Ct={};yt(Ct,{Control:()=>N7,Description:()=>S7,Details:()=>E7,Item:()=>g7,Label:()=>y7,Root:()=>p7,VisualLabel:()=>b_});var D7=a(()=>{"use strict";u7();h7();w7();R7();T7();A7();O7()});var L7,V7,fp,x_=a(()=>{"use strict";fo();ye();L7=c(xe(),1);mr();V7=c(R(),1),fp=(0,L7.forwardRef)(function({className:t,children:o,...n},r){return(0,V7.jsx)(je.Group,{className:q(rt.group,t),ref:r,...n,children:o})})});var F7,y_,mp,w_=a(()=>{"use strict";fo();ye();F7=c(xe(),1);Nc();mr();y_=c(R(),1),mp=(0,F7.forwardRef)(function({className:t,children:o,...n},r){return(0,y_.jsx)(Xr,{variant:"heading-sm",className:q(rt["group-label"],t),render:(0,y_.jsx)(je.GroupLabel,{ref:r,...n}),children:o})})});var H7,B7,j7,Qs,yh=a(()=>{"use strict";ye();H7=c(xe(),1);Nc();mr();B7=c(R(),1),j7=Symbol(),Qs=(0,H7.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,B7.jsx)(Xr,{ref:o,variant:"body-sm",className:q(rt["item-description"],n),...i})})});var z7,v_,ea,wh=a(()=>{"use strict";fo();ye();z7=c(xe(),1);Nc();mr();v_=c(R(),1),ea=(0,z7.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,v_.jsx)(Xr,{ref:i,variant:"body-md",render:(0,v_.jsx)(je.ItemText,{render:n}),className:q(rt["item-label"],o),...r,children:t})})});var U7,Vc,tX,W7,$7=a(()=>{"use strict";fo();ye();U7=c(xe(),1);et();AO();Qn();mr();Or();Fi();yh();wh();Vc=c(R(),1),tX={Label:ea,Description:Qs,descriptionValidationToken:j7,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},W7=(0,U7.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:f,itemAriaProps:u}=x1(r,tX,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,Vc.jsxs)(je.Item,{className:q(Ft.div,ao["box-sizing"],rt.item,n==="small"&&rt["is-size-small"],t),value:o,ref:p,...u,...d,children:[(0,Vc.jsx)("span",{className:rt["item-icon"],children:(0,Vc.jsx)(Ke,{icon:Pd,className:rt["item-indicator-icon"],size:20})}),(0,Vc.jsx)("div",{className:rt["item-text"],children:f})]})})});var G7,q7,vh,__=a(()=>{"use strict";fo();G7=c(xe(),1);P1();q7=c(R(),1),vh=(0,G7.forwardRef)(function({container:t,...o},n){return(0,q7.jsx)(je.Portal,{container:t===void 0?fh():t,...o,ref:n})})});function R_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nX(document)),e.__wpStyleRuntime}function oX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${S_}]`))if(o.getAttribute(S_)===t)return!0;return!1}function Y7(e,t,o){if(!e.head)return;let n=R_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(oX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(S_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function nX(e){let t=R_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)Y7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function rX(e,t){let o=R_();o.styles.set(e,t);for(let n of o.documents.keys())Y7(n,e,t)}var S_,_h,C_=a(()=>{"use strict";S_="data-wp-hash";typeof process>"u",rX("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");_h={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var K7,X7,Sh,k_=a(()=>{"use strict";ye();fo();K7=c(xe(),1);Or();mr();C_();$O();X7=c(R(),1),Sh=(0,K7.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,X7.jsx)(je.Positioner,{...WO,...n,alignItemWithTrigger:o,ref:r,className:q(ao["box-sizing"],_h.positioner,o&&rt["is-align-item-with-trigger"],t)})})});var Z7,gp,J7,Q7=a(()=>{"use strict";fo();ye();Z7=c(xe(),1);__();k_();_1();mr();BO();C_();gp=c(R(),1),J7=(0,Z7.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,gp.jsx)(je.Popup,{ref:l,className:q(rt.popup,HO(r),t),...s,children:(0,gp.jsx)(je.List,{className:q(rt["list-chrome"],rt["list-scroller"],_h.list),children:i})}),p=Ac(n,(0,gp.jsx)(Sh,{}),d);return Ac(o,(0,gp.jsx)(vh,{}),p)})});function eD(e){let t=YO(e);return(0,E_.jsx)(mh,{children:(0,E_.jsx)(je.Root,{...e,...t})})}var E_,tD=a(()=>{"use strict";fo();I1();KO();E_=c(R(),1)});var oD,nD,Rh,T_=a(()=>{"use strict";fo();ye();oD=c(xe(),1);mr();nD=c(R(),1),Rh=(0,oD.forwardRef)(function({className:t,orientation:o,...n},r){return(0,nD.jsx)(je.Separator,{ref:r,className:q(rt.separator,t),...n})})});var rD,iD,Fc,sD,aD=a(()=>{"use strict";fo();ye();rD=c(xe(),1);et();iD=c($e(),1);wd();l7();Dc();Fi();Fc=c(R(),1),sD=(0,rD.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,iD.__)("Select"),...s},l){return(0,Fc.jsx)(Fn,{className:q(Vi["outset-ring--focus-within-except-active"],Js["trigger-wrapper"],n==="minimal"&&Js["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Fc.jsxs)(je.Trigger,{...s,className:q(Js.trigger,n==="minimal"&&Js["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,Fc.jsx)(je.Value,{placeholder:i,className:Js["trigger-value"],children:r}),(0,Fc.jsx)(Ke,{className:Js["trigger-caret"],icon:Us,size:18})]})})})});var Hn={};yt(Hn,{Group:()=>fp,GroupLabel:()=>mp,Item:()=>W7,ItemDescription:()=>Qs,ItemLabel:()=>ea,Popup:()=>J7,Portal:()=>vh,Positioner:()=>Sh,Root:()=>eD,Separator:()=>Rh,Trigger:()=>sD});var cD=a(()=>{"use strict";x_();w_();$7();yh();wh();Q7();__();k_();tD();T_();aD()});function I_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&sX(document)),e.__wpStyleRuntime}function iX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${P_}]`))if(o.getAttribute(P_)===t)return!0;return!1}function lD(e,t,o){if(!e.head)return;let n=I_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(iX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(P_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function sX(e){let t=I_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)lD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function aX(e,t){let o=I_();o.styles.set(e,t);for(let n of o.documents.keys())lD(n,e,t)}var P_,N_,dD=a(()=>{"use strict";P_="data-wp-hash";typeof process>"u",aX("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");N_={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function cX(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var kh,Hc,Ch,hp,Eh,pD=a(()=>{"use strict";ye();kh=c(Gr(),1),Hc=c(xe(),1),Ch=c($e(),1);et();G1();xh();Dc();a7();dD();hp=c(R(),1);Eh=(0,Hc.forwardRef)(function({className:t,"aria-label":o,placeholder:n=(0,Ch.__)("Search"),autoComplete:r="off",...i},s){let l=(0,Hc.useRef)(null),d=(0,kh.useMergeRefs)([l,s]),[p,f]=(0,Hc.useState)(!1);(0,kh.useIsomorphicLayoutEffect)(()=>{f(!!l.current?.labels?.length)});let u=()=>{let g=l.current;g&&(g.focus(),cX(g))};return(0,hp.jsx)(Ui,{ref:d,type:"search",className:q(N_["search-input"],t),"aria-label":o??(p?void 0:(0,Ch.__)("Search")),placeholder:n,autoComplete:r,prefix:(0,hp.jsx)(d_,{}),suffix:(0,hp.jsx)(Fn.Slot,{padding:"minimal",className:N_["clear-slot"],children:(0,hp.jsx)(ze,{icon:l0,label:(0,Ch.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var uD=a(()=>{"use strict";pD()});function M_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dX(document)),e.__wpStyleRuntime}function lX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${A_}]`))if(o.getAttribute(A_)===t)return!0;return!1}function fD(e,t,o){if(!e.head)return;let n=M_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(lX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(A_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function dX(e){let t=M_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)fD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function pX(e,t){let o=M_();o.styles.set(e,t);for(let n of o.documents.keys())fD(n,e,t)}var A_,$i,mD=a(()=>{"use strict";A_="data-wp-hash";typeof process>"u",pX("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');$i={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var gD,ta,Zr,uX,fX,Th,hD=a(()=>{"use strict";bv();ye();gD=c(xe(),1),ta=c(se(),1);Or();mD();Zr=c(R(),1),uX=(0,Zr.jsx)(ta.SVG,{className:q($i.label,$i["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Zr.jsx)(ta.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),fX=(0,Zr.jsx)(ta.SVG,{className:q($i.label,$i["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Zr.jsx)(ta.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Th=(0,gD.forwardRef)(function({className:t,...o},n){return(0,Zr.jsxs)(hd.Root,{ref:n,className:q(ao["box-sizing"],$i.root,t),...o,children:[(0,Zr.jsxs)("span",{className:$i.labels,children:[uX,fX]}),(0,Zr.jsx)(hd.Thumb,{className:$i.thumb})]})})});var bD=a(()=>{"use strict";hD()});function D_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&gX(document)),e.__wpStyleRuntime}function mX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${O_}]`))if(o.getAttribute(O_)===t)return!0;return!1}function xD(e,t,o){if(!e.head)return;let n=D_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(mX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(O_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function gX(e){let t=D_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)xD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function hX(e,t){let o=D_();o.styles.set(e,t);for(let n of o.documents.keys())xD(n,e,t)}var O_,L_,yD=a(()=>{"use strict";O_="data-wp-hash";typeof process>"u",hX("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");L_={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var F_,V_,bX,Ph,wD=a(()=>{"use strict";fr();ye();F_=c(xe(),1);yD();xh();Qn();V_=c(R(),1),bX=(0,F_.forwardRef)(function({render:t,...o},n){return mo({render:t,defaultTagName:"textarea",ref:n,props:o})}),Ph=(0,F_.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,V_.jsx)(Ui,{ref:f,className:q(L_.wrapper,t),style:l,render:(0,V_.jsx)(bX,{className:q(Ft.textarea,L_.textarea),rows:s,...p,render:i}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var vD=a(()=>{"use strict";wD()});var Gi=a(()=>{"use strict";D7();xh();Dc();cD();uD();bD();vD()});var _D=a(()=>{"use strict"});function B_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yX(document)),e.__wpStyleRuntime}function xX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${H_}]`))if(o.getAttribute(H_)===t)return!0;return!1}function SD(e,t,o){if(!e.head)return;let n=B_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(xX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(H_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function yX(e){let t=B_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)SD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function wX(e,t){let o=B_();o.styles.set(e,t);for(let n of o.documents.keys())SD(n,e,t)}var H_,RD,CD=a(()=>{"use strict";H_="data-wp-hash";typeof process>"u",wX("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");RD={root:"df5861c8fb684609__root"}});var kD,oa,bp,ED=a(()=>{"use strict";ye();kD=c(xe(),1);Gi();CD();oa=c(R(),1),bp=(0,kD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,oa.jsxs)(Ct.Root,{className:q(RD.root,t),children:[(0,oa.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,oa.jsx)(Ui,{ref:l,...s}),n&&(0,oa.jsx)(Ct.Description,{children:n}),r&&(0,oa.jsx)(Ct.Details,{children:r})]})})});var TD=a(()=>{"use strict";ED()});var PD=a(()=>{"use strict"});var ID,ND,xp,j_=a(()=>{"use strict";ID=c(xe(),1);Gi();ND=c(R(),1),xp=(0,ID.forwardRef)(function(t,o){return(0,ND.jsx)(Hn.Item,{ref:o,...t})})});var AD,MD,yp,z_=a(()=>{"use strict";AD=c(xe(),1);Gi();MD=c(R(),1),yp=(0,AD.forwardRef)(function(t,o){return(0,MD.jsx)(Hn.Trigger,{ref:o,...t})})});var OD,xn,vX,DD,LD=a(()=>{"use strict";fr();OD=c(xe(),1);Gi();j_();z_();xn=c(R(),1),vX=(0,xn.jsx)(yp,{}),DD=(0,OD.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:f="default",trigger:u,...g},h){let b=mo({render:u??vX,ref:h,props:{placeholder:d,size:f}});return(0,xn.jsxs)(Ct.Root,{className:t,children:[(0,xn.jsx)(Ct.Label,{hideFromVision:l,children:r}),(0,xn.jsxs)(Hn.Root,{items:n,...g,children:[b,(0,xn.jsx)(Hn.Popup,{width:p,children:o!==void 0?o:n?.map(v=>(0,xn.jsxs)(xp,{value:v,label:v.label,disabled:v.disabled,children:[(0,xn.jsx)(Hn.ItemLabel,{children:v.label}),v.description?(0,xn.jsx)(Hn.ItemDescription,{children:v.description}):null]},v.value??"null"))})]}),i&&(0,xn.jsx)(Ct.Description,{children:i}),s&&(0,xn.jsx)(Ct.Details,{children:s})]})})});var VD,FD=a(()=>{"use strict";LD();x_();w_();yh();wh();T_();j_();z_();yp.displayName="SelectControl.Trigger";fp.displayName="SelectControl.Group";mp.displayName="SelectControl.GroupLabel";xp.displayName="SelectControl.Item";ea.displayName="SelectControl.ItemLabel";Qs.displayName="SelectControl.ItemDescription";VD=Object.assign(DD,{Trigger:yp,Group:fp,GroupLabel:mp,Item:xp,ItemLabel:ea,ItemDescription:Qs,Separator:Rh})});function W_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&SX(document)),e.__wpStyleRuntime}function _X(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${U_}]`))if(o.getAttribute(U_)===t)return!0;return!1}function HD(e,t,o){if(!e.head)return;let n=W_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(_X(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(U_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function SX(e){let t=W_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)HD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function RX(e,t){let o=W_();o.styles.set(e,t);for(let n of o.documents.keys())HD(n,e,t)}var U_,wp,BD=a(()=>{"use strict";U_="data-wp-hash";typeof process>"u",RX("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");wp={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Ih,yn,CX,kX,$_,jD=a(()=>{"use strict";ye();Ih=c(xe(),1);Gi();bh();BD();yn=c(R(),1),CX=(0,yn.jsx)(hn,{gap:"sm",align:"start"}),kX=({isStack:e,...t})=>e?(0,yn.jsx)(hn,{direction:"column",gap:"xs",...t}):(0,yn.jsx)(Ih.Fragment,{...t}),$_=(0,Ih.forwardRef)(function({label:t,description:o,details:n,hideLabelFromVision:r,className:i,name:s,...l},d){let p=!!o||!!n;return(0,yn.jsxs)(Ct.Root,{name:s,className:q(wp.root,i),render:CX,children:[(0,yn.jsx)("div",{className:wp["switch-wrapper"],children:(0,yn.jsx)(Th,{ref:d,className:wp.switch,...l})}),(0,yn.jsxs)(kX,{isStack:p,children:[(0,yn.jsx)(Ct.Label,{variant:"plain",hideFromVision:r,className:wp.label,children:t}),o&&(0,yn.jsx)(Ct.Description,{children:o}),n&&(0,yn.jsx)(Ct.Details,{children:n})]})]})})});var zD=a(()=>{"use strict";jD()});var UD,na,G_,WD=a(()=>{"use strict";UD=c(xe(),1);Gi();na=c(R(),1),G_=(0,UD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,na.jsxs)(Ct.Root,{className:t,children:[(0,na.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,na.jsx)(Ph,{ref:l,...s}),n&&(0,na.jsx)(Ct.Description,{children:n}),r&&(0,na.jsx)(Ct.Details,{children:r})]})})});var $D=a(()=>{"use strict";WD()});var GD=a(()=>{"use strict"});var qD=a(()=>{"use strict"});var YD=a(()=>{"use strict";GD();qD()});var KD=a(()=>{"use strict";Gi();_D();TD();PD();FD();zD();$D();YD()});var XD=a(()=>{"use strict"});var wt=a(()=>{"use strict";j8();Fv();L8();z8();KD();Fi();G1();B1();XD();Av();bh();Nc();ap()});var Nt=Ze((g6e,ZD)=>{"use strict";ZD.exports=window.wp.components});var Nh=Ze((h6e,JD)=>{"use strict";JD.exports=window.wp.commands});var vp=Ze((b6e,QD)=>{"use strict";QD.exports=window.wp.notices});var q_=Ze((x6e,eL)=>{"use strict";eL.exports=window.wp.plugins});var tL,Bc,Ah=a(()=>{"use strict";tL=c(P(),1),Bc=(0,tL.createContext)({})});function nL({title:e,...t}){let o=(0,oL.useMemo)(()=>({title:e}),[e]);return(0,Y_.jsx)(uo.Root,{...t,children:(0,Y_.jsx)(Bc.Provider,{value:o,children:t.children})})}var oL,Y_,rL=a(()=>{"use strict";Mi();oL=c(P(),1);Ah();Y_=c(R(),1)});var iL,aL,sL,cL=a(()=>{"use strict";iL=c(P(),1);Mi();aL=c(R(),1),sL=(0,iL.forwardRef)(function(t,o){return(0,aL.jsx)(uo.Trigger,{ref:o,...t})})});var xr,_p=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}xr={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Mh,Sp,lL,dL=a(()=>{"use strict";Mh=c(P(),1);ye();Mi();_p();Ah();Sp=c(R(),1),lL=(0,Mh.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,Mh.useContext)(Bc);return(0,Sp.jsxs)(uo.Portal,{children:[(0,Sp.jsx)(uo.Backdrop,{className:xr.backdrop}),(0,Sp.jsx)(uo.Popup,{ref:i,className:q(xr.popup,t,o&&xr[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var pL,fL,uL,mL=a(()=>{"use strict";pL=c(P(),1);ye();_p();fL=c(R(),1),uL=(0,pL.forwardRef)(function({className:t,...o},n){return(0,fL.jsx)("div",{ref:n,className:q(xr.header,t),...o})})});var Oh,hL,gL,bL=a(()=>{"use strict";Oh=c(P(),1);Mi();_p();Ah();hL=c(R(),1),gL=(0,Oh.forwardRef)(function(t,o){let{title:n}=(0,Oh.useContext)(Bc);return(0,hL.jsx)(uo.Title,{ref:o,className:xr.heading,...t,children:n})})});var xL,yL,K_,wL,vL=a(()=>{"use strict";xL=c(P(),1);Mi();et();yL=c($e(),1);wt();K_=c(R(),1),wL=(0,xL.forwardRef)(function(t,o){return(0,K_.jsx)(uo.Close,{ref:o,render:(0,K_.jsx)(ze,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:p0,label:(0,yL.__)("Close","wpds")})})})});var _L,X_,SL,RL=a(()=>{"use strict";_L=c(P(),1);Mi();wt();X_=c(R(),1),SL=(0,_L.forwardRef)(function({render:t,...o},n){return(0,X_.jsx)(uo.Close,{ref:n,render:(0,X_.jsx)(go,{render:t}),...o})})});var CL,EL,kL,TL=a(()=>{"use strict";CL=c(P(),1);ye();_p();EL=c(R(),1),kL=(0,CL.forwardRef)(function({className:t,children:o,...n},r){return(0,EL.jsx)("div",{ref:r,className:q(xr.footer,t),...n,children:o})})});var Jr={};yt(Jr,{Action:()=>SL,CloseIcon:()=>wL,Footer:()=>kL,Header:()=>uL,Heading:()=>gL,Popup:()=>lL,Root:()=>nL,Trigger:()=>sL});var PL=a(()=>{"use strict";rL();cL();dL();mL();bL();vL();RL();TL()});var IL=a(()=>{"use strict"});var yr,jc=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}yr={"box-sizing":"kgxacW-box-sizing"}});var Dh,Z_=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Dh={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var NL=a(()=>{"use strict"});var Qr,J_=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Qr={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var AL,ML=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}AL={input:"d-Zr1W-input"}});var ei,Q_=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ei={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function DL(){return(0,Lh.useContext)(OL)}function eS({type:e,children:t}){return t==null?null:(0,LL.jsx)(OL.Provider,{value:e,children:t})}var Lh,LL,OL,tS=a(()=>{"use strict";Lh=c(P(),1),LL=c(R(),1),OL=(0,Lh.createContext)(null)});var VL,Rp,FL,HL=a(()=>{"use strict";ye();VL=c(P(),1);jc();Q_();tS();Rp=c(R(),1),FL=(0,VL.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Rp.jsxs)("div",{ref:p,className:q(yr["box-sizing"],ei["input-layout"],ei[`is-size-${r}`],n&&ei["is-disabled"],i&&ei["is-borderless"],t),...d,children:[(0,Rp.jsx)(eS,{type:"prefix",children:s}),o,(0,Rp.jsx)(eS,{type:"suffix",children:l})]})})});var BL,jL,oS,zL=a(()=>{"use strict";ye();BL=c(P(),1);Q_();tS();jL=c(R(),1),oS=(0,BL.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=DL(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,jL.jsx)("div",{ref:i,className:q(ei["input-layout-slot"],ei[`is-${l}`],o!=="default"&&ei[`is-padding-${o}`],n),...r})});oS.displayName="InputLayout.Slot"});var Vh,Fh=a(()=>{"use strict";HL();zL();Vh=Object.assign(FL,{Slot:oS})});var UL,nS,rS,WL=a(()=>{"use strict";_m();ye();UL=c(P(),1);Z_();ML();Fh();nS=c(R(),1),rS=(0,UL.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,nS.jsx)(Vh,{className:q(Dh["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,nS.jsx)(pd,{ref:l,className:AL.input,...s})})})});var iS=a(()=>{"use strict";WL()});var $L,GL=a(()=>{"use strict";$L=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var qi,qL=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}qi={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var YL=a(()=>{"use strict"});var Hh,KL=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Hh={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var XL,PX,So,ZL=a(()=>{"use strict";XL=c(P(),1);fr();ye();KL();PX=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,So=(0,XL.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=q(Hh.stack,Hh[`is-direction-${t}`],Hh[`is-${i}`]),f={"--wp-ui-stack-gap":PX(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return mo({render:s,ref:d,props:ot({style:f,className:p},l)})})});var sS=a(()=>{"use strict";ZL()});var JL,aS,IX,QL,e3=a(()=>{"use strict";ye();un();JL=c(P(),1);jc();sS();aS=c(R(),1),IX=e=>(0,aS.jsx)(So,{...e,direction:"column",gap:2}),QL=(0,JL.forwardRef)(function({className:t,render:o=IX,...n},r){return(0,aS.jsx)(St.Root,{ref:r,className:q(yr["box-sizing"],t),render:o,...n})})});var Cp,cS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Cp={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var t3,n3,o3,r3=a(()=>{"use strict";ye();un();t3=c(P(),1);cS();n3=c(R(),1),o3=(0,t3.forwardRef)(function({className:t,variant:o,...n},r){return(0,n3.jsx)(St.Label,{ref:r,className:q(Cp.label,o&&Cp[`is-${o}`],t),...n})})});var i3,a3,s3,c3=a(()=>{"use strict";ye();un();i3=c(P(),1);cS();a3=c(R(),1),s3=(0,i3.forwardRef)(function({className:t,...o},n){return(0,a3.jsx)(St.Description,{ref:n,className:q(Cp.description,t),...o})})});var l3=a(()=>{"use strict"});var d3=a(()=>{"use strict"});var p3=a(()=>{"use strict"});var u3,f3,eOe,m3=a(()=>{"use strict";tv();u3=c(P(),1),f3=c(R(),1),eOe=(0,u3.forwardRef)(function(t,o){return(0,f3.jsx)(ev,{ref:o,...t})})});var g3,kp,h3,b3=a(()=>{"use strict";fo();ye();g3=c(P(),1);et();wt();J_();jc();kp=c(R(),1),h3=(0,g3.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,kp.jsxs)(je.Item,{className:q(yr["box-sizing"],Qr.item,Qr["is-default"],Qr[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,kp.jsx)(Ke,{icon:Pd,className:q(Qr["item-indicator-icon"]),size:n==="small"?20:24}),(0,kp.jsx)(je.ItemText,{children:r})]})})});var x3,y3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}x3={positioner:"wLaC4W-positioner"}});var w3,v3,ra,_3,S3=a(()=>{"use strict";fo();ye();w3=c(P(),1),v3=c(Sa(),1);J_();jc();y3();GL();ra=c(R(),1),_3=(0,w3.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,ra.jsx)(je.Portal,{children:(0,ra.jsx)(je.Positioner,{...$L,alignItemWithTrigger:!1,style:n,className:q(yr["box-sizing"],x3.positioner,t),children:(0,ra.jsx)(v3.ThemeProvider,{children:(0,ra.jsx)(je.Popup,{ref:i,className:Qr.popup,...r,children:(0,ra.jsx)(je.List,{className:Qr.list,children:(0,ra.jsx)("div",{className:Qr["list-scrollable-container"],children:o})})})})})})})});function R3(e){return(0,C3.jsx)(je.Root,{...e})}var C3,k3=a(()=>{"use strict";fo();C3=c(R(),1)});var E3,zc,T3,P3=a(()=>{"use strict";fo();ye();E3=c(P(),1);et();wt();Z_();qL();Fh();zc=c(R(),1),T3=(0,E3.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,zc.jsx)(Vh,{className:q(Dh["outset-ring--focus-within-except-active"],qi["trigger-wrapper"],n==="minimal"&&qi["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,zc.jsxs)(je.Trigger,{...i,className:q(qi.trigger,n==="minimal"&&qi["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,zc.jsx)(je.Value,{className:l=>q(qi["trigger-value"],l.value===""&&qi["is-placeholder"]),children:r}),(0,zc.jsx)(Ke,{className:qi["trigger-caret"],icon:Us,size:18})]})})})});var Yi={};yt(Yi,{Item:()=>h3,Popup:()=>_3,Root:()=>R3,Trigger:()=>T3});var I3=a(()=>{"use strict";b3();S3();k3();P3()});var lS,N3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}lS={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Bh,dS,MX,LOe,A3=a(()=>{"use strict";ye();Bh=c(P(),1);fr();N3();iS();dS=c(R(),1),MX=(e,t)=>function(n){return typeof e=="function"?e(ot(n,t)):(0,Bh.cloneElement)(e,ot(n,t))},LOe=(0,Bh.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,dS.jsx)(rS,{className:q(lS.wrapper,t),style:l,render:MX(i||(u=>(0,dS.jsx)("textarea",{...u})),{className:lS.textarea,ref:f,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var jh=a(()=>{"use strict";NL();YL();l3();d3();iS();Fh();p3();m3();I3();A3()});var M3=a(()=>{"use strict"});function O3({className:e,label:t,description:o,children:n}){return(0,Ep.jsxs)(QL,{className:e,children:[(0,Ep.jsx)(o3,{children:t}),n,o&&(0,Ep.jsx)(s3,{children:o})]})}var Ep,D3=a(()=>{"use strict";e3();r3();c3();Ep=c(R(),1)});var L3=a(()=>{"use strict"});var V3=a(()=>{"use strict"});var zh,pS,F3,uS=a(()=>{"use strict";zh=c(P(),1),pS=(0,zh.createContext)(void 0),F3=()=>(0,zh.useContext)(pS)});var H3,B3,Tp,fS=a(()=>{"use strict";H3=c(P(),1);jh();uS();B3=c(R(),1),Tp=(0,H3.forwardRef)(function({size:t,...o},n){let r=F3(),i=t??r;return(0,B3.jsx)(Yi.Item,{size:i,ref:n,...o})})});var j3,Ki,z3,U3=a(()=>{"use strict";j3=c(P(),1);jh();D3();uS();fS();Ki=c(R(),1),z3=(0,j3.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,Ki.jsx)(O3,{className:t,label:r,description:i,children:(0,Ki.jsxs)(Yi.Root,{items:n,inputRef:p,...d,children:[(0,Ki.jsx)(Yi.Trigger,{size:s,children:l}),(0,Ki.jsx)(Yi.Popup,{children:(0,Ki.jsx)(pS.Provider,{value:s,children:o||n?.map(f=>(0,Ki.jsx)(Tp,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var l8e,W3=a(()=>{"use strict";U3();fS();Tp.displayName="SelectControl.Item";l8e=Object.assign(z3,{Item:Tp})});var $3=a(()=>{"use strict"});var G3=a(()=>{"use strict";jh();M3();L3();V3();W3();$3()});var q3=a(()=>{"use strict"});var mS,Y3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}mS={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var K3,X3,Pp,Z3,J3=a(()=>{"use strict";K3=c(P(),1);ye();Vn();X3=c(Sa(),1);jc();Y3();Pp=c(R(),1),Z3=(0,K3.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,Pp.jsx)(Rt.Portal,{children:(0,Pp.jsx)(Rt.Positioner,{align:t,side:o,sideOffset:n,style:s,className:q(yr["box-sizing"],i,mS.positioner),children:(0,Pp.jsx)(X3.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Pp.jsx)(Rt.Popup,{ref:d,className:mS.popup,...l,children:r})})})})})});var Q3,tV,eV,oV=a(()=>{"use strict";Q3=c(P(),1);Vn();tV=c(R(),1),eV=(0,Q3.forwardRef)(function({children:t,...o},n){return(0,tV.jsx)(Rt.Trigger,{ref:n,...o,children:t})})});function nV(e){return(0,rV.jsx)(Rt.Root,{...e})}var rV,iV=a(()=>{"use strict";Vn();rV=c(R(),1)});function sV({children:e,...t}){return(0,aV.jsx)(Rt.Provider,{...t,children:e})}var aV,cV=a(()=>{"use strict";Vn();aV=c(R(),1)});var ia={};yt(ia,{Popup:()=>Z3,Provider:()=>sV,Root:()=>nV,Trigger:()=>eV});var lV=a(()=>{"use strict";J3();oV();iV();cV()});var Xi=a(()=>{"use strict";PL();IL();G3();sS();q3();lV()});function DX(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function LX(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function VX(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function FX(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function HX(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function BX(e=dV,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...dV,...t.context}}return e}function jX(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function zX(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function UX(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var pV,dV,uV,fV=a(()=>{"use strict";pV=c(Ue(),1);dV={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};uV=(0,pV.combineReducers)({routes:DX,menuItems:LX,metaMenuItems:VX,dashboardWidgetTypes:FX,dashboardDefaultLayout:HX,dashboardContext:BX,nudges:jX,dashboardNotices:zX,modals:UX})});var gS={};yt(gS,{registerDashboardNotice:()=>eZ,registerMenuItem:()=>GX,registerModal:()=>rZ,registerRoute:()=>WX,registerSiteHubHelpMenuItem:()=>qX,setDashboardContext:()=>JX,setDashboardDefaultLayout:()=>nZ,setDashboardWidgetTypes:()=>ZX,setNudges:()=>QX,unregisterDashboardNotice:()=>tZ,unregisterMenuItem:()=>KX,unregisterModal:()=>iZ,unregisterRoute:()=>$X,unregisterSiteHubHelpMenuItem:()=>YX,updateDashboardNotice:()=>oZ,updateMenuItem:()=>XX});function WX(e){return{type:"REGISTER_ROUTE",route:e}}function $X(e){return{type:"UNREGISTER_ROUTE",path:e}}function GX(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function qX(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function YX(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function KX(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function XX(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function ZX(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function JX(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function QX(e){return{type:"SET_NUDGES",nudges:e}}function eZ(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function tZ(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function oZ(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function nZ(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function rZ(e){return{type:"REGISTER_MODAL",modal:e}}function iZ(e){return{type:"UNREGISTER_MODAL",id:e}}var mV=a(()=>{"use strict"});function gV(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var hV=a(()=>{"use strict"});var hS={};yt(hS,{getCurrentNudge:()=>uZ,getDashboardContext:()=>lZ,getDashboardDefaultLayout:()=>dZ,getDashboardNotices:()=>bZ,getDashboardWidgetTypes:()=>cZ,getMenuItems:()=>aZ,getMetaMenuItems:()=>gZ,getModals:()=>xZ,getNudgeByType:()=>fZ,getNudges:()=>pZ,getRoutes:()=>sZ,getSettingsRoute:()=>hZ});function sZ(e){return e.routes}function aZ(e){return e.menuItems}function cZ(e){return e.dashboardWidgetTypes}function lZ(e){return e.dashboardContext}function dZ(e){return e.dashboardDefaultLayout}function pZ(e){return e.nudges}function uZ(e){return e.nudges[0]??null}function fZ(e,t){return e.nudges?.find(n=>n.type===t)??null}function hZ(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function bZ(e){return e.dashboardNotices}function xZ(e){return e.modals}var bV,mZ,gZ,xV=a(()=>{"use strict";bV=c(Ue(),1);hV();mZ=[],gZ=(0,bV.createSelector)((e,t)=>gV(e.metaMenuItems).find(({id:r})=>r===t)?.children??mZ,e=>[e.metaMenuItems])});var Uh,yZ,wZ,ke,Ko=a(()=>{"use strict";Uh=c(Ue(),1);fV();mV();xV();yZ="spacepress-admin",wZ={reducer:uV,actions:gS,selectors:hS},ke=(0,Uh.createReduxStore)(yZ,wZ);(0,Uh.register)(ke)});var zV=Ze((V7e,jV)=>{"use strict";jV.exports=window.wp.htmlEntities});var WV=Ze((F7e,UV)=>{"use strict";UV.exports=window.wp.keycodes});function SS(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys($V);for(let n of Object.values($V)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function RS(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function GV(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function oi(e,t,o=4.5){let n=GV(RS(e,t)),r=GV(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function qV(e){let t=SS();if(!t){e();return}let o=!1;for(let u of["primary","destructive"]){let g=t[u+"-fg"],h=t[u];((h[3]??1)<1||!oi(g,h)||!oi(g,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(o=!0))}let n=o?SS():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=u=>["field","muted","muted-hover"].filter(g=>r.some(h=>{let b=RS(u[g],h);return!oi(u.fg,b)||!oi(u["muted-fg"],b)})),s=i(n),l=u=>r.every(g=>oi(u["muted-fg"],g)),d=r.every(u=>(u[3]??1)===1&&oi(n.fg,u)&&oi(n.ring,u,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let u=SS();d=!!u&&l(u)&&!i(u).length}let p=u=>r.every(g=>{let h=n[u+"-text"];return oi(h,g)&&oi(h,RS(n[u+"-soft"],g))}),f=!p("destructive");f&&e("destructive-text","destructive-soft"),(!d||!p("warning")||f&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var $V,YV=a(()=>{"use strict";$V={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as DZ,setHostThemeColorSettings as LZ}from"@spacepress-admin/admin-toolkit";function Bn(){return Qi}function Gc(e){return`${e.pathname}${e.search}${e.hash}`}function XV(e){return e==="light"||e==="dark"?e:void 0}function FZ(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function ZV(e,t){kS=e,LZ(e?DZ[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;CS.delete(i)&&o.style.removeProperty(i)};for(let r of KV){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;FZ(s)?(o.style.setProperty(i,s),CS.add(i)):n(r)}CS.size&&qV((...r)=>{for(let i of r.length?r:KV)n(i)})}function ES(){let e=new URLSearchParams;return Qi&&(e.set("embed","1"),kS&&e.set("theme",kS)),e}function QV(e){if(!Qi)return e;let t=new URL(e,window.location.origin);for(let[o,n]of ES())t.searchParams.set(o,n);return Gc(t)}function TS(e){let t=new URL(e,window.location.origin);for(let o of VZ)t.searchParams.delete(o);return Gc(t)}function PS(e){window.parent!==window&&window.parent.postMessage(e,"*")}function eF(e){Qi&&(PS({type:JV?"spacepress:route":"spacepress:ready",route:e}),JV=!0)}function tF(e){Qi&&PS({type:"spacepress:title",title:e})}function oF(e){Qi&&PS({type:"spacepress:dirty",dirty:e})}function nF(e){Qi=e.embed===!0,Qi&&(document.documentElement.classList.add("is-embedded"),ZV(XV(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=XV(n);i&&ZV(i,r)}))}var VZ,KV,Qi,kS,CS,JV,ni=a(()=>{"use strict";YV();VZ=["embed","theme"],KV=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],Qi=!1,CS=new Set;JV=!1});function iF(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function HZ(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function sF(e){let t=iF();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=HZ(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}rF=t}function Ap(){return rF??iF()}var rF,Mp=a(()=>{"use strict"});function NS(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function lF(e){try{return decodeURIComponent(e)}catch{return e}}function zZ(e,t){let o=NS(lF(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function UZ(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=Ap();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function dF(e){return UZ().some(t=>zZ(e,t))}function AS(e){return e&&typeof e=="object"?e:{}}function Op(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>BZ||!t.startsWith("/")||t.startsWith("//")||aF.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(jZ.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return cF.test(o)||cF.test(n)||aF.test(n)||dF(NS(n))?null:t}function WZ(e){let t=new URLSearchParams(e),o=Op(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return Op(r.searchParams.get("return"))}catch{return null}return null}function $Z(){return Op(AS(window.history.state)[IS])}function Zh(e,t=qc){return t?{...AS(e),[IS]:t}:e}function GZ(e=qc){if(e)try{let t=window.history.state;if(AS(t)[IS]===e)return;window.history.replaceState(Zh(t,e),"")}catch{}}function pF(e={}){if(Bn()){qc=null;return}let t=Op(e.return_path)??WZ(window.location.search);if(t){qc=t,GZ(t);return}qc=$Z()}function aa(){return qc}function MS(e,t){let o=e??"/",n=Op(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=NS(lF(i.pathname));return dF(s)?o:i.href}catch{return o}}function OS(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Gc(t)):e}var IS,BZ,aF,jZ,cF,qc,Dp=a(()=>{"use strict";ni();Mp();IS="spAdminReturnPath",BZ=1024,aF=/[\\\x00-\x20\x7f]/,jZ=/%(?![0-9a-fA-F]{2})/,cF=/(?:^|\/)\.\.(?:\/|$)/,qc=null});function hJ(e){return zS.add(e),()=>zS.delete(e)}function rb(){return(0,NF.useSyncExternalStore)(hJ,()=>ns)}function Vp(e){ns&&window.parent.postMessage({type:"spacepress:navigate",action:e},ns.origin)}function US(e){ns&&window.parent.postMessage({type:"spacepress:editor",active:e},ns.origin)}function AF(e){if(!Bn()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){ns={origin:o.origin,compact:n.compact};for(let r of zS)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&ns?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),ns=void 0}}var NF,ns,zS,WS=a(()=>{"use strict";NF=c(P(),1);ni();zS=new Set});var Fp=Ze((ZDe,FF)=>{"use strict";FF.exports=window.wp.hooks});var rs=Ze((rLe,jF)=>{"use strict";jF.exports=window.wp.editor});var UF=Ze((iLe,zF)=>{"use strict";zF.exports=window.wp.mediaUtils});var WF=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as DJ,viewToQuery as LJ}from"@spacepress-admin/admin-toolkit";function VJ(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function jJ({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,cb.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,Xo.useState)(e),f=(0,lb.useRegistry)(),{record:u,hasResolved:g}=(0,fa.useEntityRecord)("root","postType",t),h=(0,lb.useSelect)(O=>O(fa.store).canUser("create",{kind:"postType",name:t}),[t]),[b,v]=(0,Xo.useState)();(0,Xo.useEffect)(()=>{if(g&&!b){let O=u?.default_view??$F;v({...O,type:"pickerGrid",layout:{}})}},[u?.default_view,g,b]);let m=(0,Xo.useMemo)(()=>b?LJ(b,t):{},[t,b]),x=(0,Xo.useMemo)(()=>({...m,...o}),[m,o]),{isLoading:y,fields:C}=s({postType:t}),{records:w,totalItems:_,totalPages:S,hasResolved:k}=HJ("postType",t,x,{enabled:g&&!!b}),E=(0,Xo.useMemo)(()=>[{id:"select",label:(0,cb.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let O={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},W=await f.resolveSelect(fa.store).getEntityRecords("postType",t,O),A=r?W:W?.[0];A&&n(A)},supportsBulk:!!r}],[r,n,f,d,t,o]),N=(0,Xo.useCallback)(O=>{g&&v(O)},[v,g]);return(0,is.jsxs)(is.Fragment,{children:[h&&u&&"import_handler"in u&&(0,is.jsx)(GF.DropZone,{onFilesDrop:O=>{let M=O,W=o?.media_type;if(W){let A=Array.isArray(W)?W:W.split(",");M=O.filter(V=>A.some(I=>V.type===I||V.type.startsWith(I.replace("*",""))))}M.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(A=>{VJ(A)&&A.default(f,M)}).catch(A=>{console.error("Error loading import handler:",A)})},label:(0,cb.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,is.jsx)(l,{data:w??[],fields:C,view:b??$F,actions:E,defaultLayouts:{pickerGrid:{}},onChangeView:N,isLoading:!g||!k||y,paginationInfo:{totalItems:_??0,totalPages:S??0},selection:d,onChangeSelection:p,getItemId:BJ,itemListLabel:i})]})}var Xo,fa,cb,GF,lb,is,FJ,HJ,BJ,$F,zJ,qF,YF=a(()=>{"use strict";Xo=c(P(),1),fa=c(Zt(),1),cb=c($e(),1),GF=c(Nt(),1),lb=c(Ue(),1);WF();is=c(R(),1);FJ=DJ(fa.privateApis),HJ=FJ.useEntityRecordsWithPermissions,BJ=e=>e.id.toString(),$F={type:"pickerGrid",page:1,search:""};zJ=(0,Xo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,is.jsx)(jJ,{...n,usePostFields:e,DataViewsPicker:t})}}}),qF=zJ});var KF=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function eR({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,db.useState)(!1),l=(0,eH.useRegistry)(),d=(0,db.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,_r.jsxs)(_r.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,_r.jsx)(Jc.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Hp.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,_r.jsx)(Jc.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let f=p.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:g})=>g(l,u)).catch(g=>{let h=g instanceof Error&&g.message?g.message:(0,Hp.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(tH.store).createErrorNotice(h,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,_r.jsx)(Jc.Button,{icon:m1,onClick:p,children:(0,Hp.__)("Upload","spacepress-admin")})}),children:(0,_r.jsx)(ZF.Suspense,{fallback:null,children:(0,_r.jsx)(qF,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map(XF):XF(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,Hp.__)("Media list","spacepress-admin")})})})]})}var ZF,JF,Jc,db,QF,Hp,eH,tH,_r,UJ,XF,pb=a(()=>{"use strict";ZF=c(P(),1),JF=c(Fp(),1),Jc=c(Nt(),1),db=c(xe(),1),QF=c(UF(),1),Hp=c($e(),1);et();eH=c(Ue(),1),tH=c(vp(),1);YF();KF();_r=c(R(),1),UJ=e=>({...(0,QF.transformAttachment)(e),type:e.media_type}),XF=e=>UJ(e);(0,JF.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>eR,10)});import{useEntityValidity as WJ}from"@spacepress-admin/admin-toolkit";import{useParams as oH}from"@wordpress/route";function $J(){let e=oH({from:"/collections/$collection/$slug",shouldThrow:!1}),t=oH({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,Qc.useSelect)(i=>{let s=i(Bp.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,ma.jsx)(Sr.Suspense,{fallback:null,children:(0,ma.jsx)(qJ,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function GJ({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:f,collectionSpec:u,defaults:g,fromNative:h,toNative:b,useLoad:v,object:m,map:x}=r,[y]=(0,Sr.useState)(()=>new i),{setIsEntityValid:C}=WJ(),{lockPostSaving:w,unlockPostSaving:_,lockPostAutosaving:S,unlockPostAutosaving:k}=(0,Qc.useDispatch)(Bp.store),E=v(()=>u(e),[e]),{base:N,edited:O,pending:M}=(0,Qc.useSelect)(B=>{let L=B(tR.store);return{base:L.getEntityRecord("postType",t,o),edited:L.getEditedEntityRecord("postType",t,o),pending:L.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:W}=(0,Qc.useDispatch)(tR.store),{record:A,values:V,omit:I}=(0,Sr.useMemo)(()=>{let B=N&&O&&{...O,meta:{...x(m(N).meta??{}),...x(m(O).meta??{})}},L=E.kind==="ready"&&B?h(E.value,B):void 0;if(!n&&E.kind==="ready"&&L){let{role:K}=f(),$=g(E.value.columns,H=>p(H.create,K)),Q=h(E.value,M??{});for(let[H,U]of Object.entries($))L[H]==null&&!(H in Q)&&(L[H]=U)}let F=E.kind==="ready"?[E.value.primaryKey,E.value.title??"",E.value.content??"",E.value.slug??"","status","publishedAt"]:[];return{record:B,values:L,omit:F}},[E,N,O,M,n,p,f,g,h,x,m]),D=l(E.kind==="ready"&&V?{fields:E.value.columns,values:V,objects:y,omit:I,editing:n}:void 0),G=D.valid;return(0,Sr.useEffect)(()=>{let B=`spacepress-fields:${e}/${o}`;return C(G),G||(w(B),S(B)),()=>{_(B),k(B),C(!0)}},[G,e,o,C,w,_,S,k]),A?(0,ma.jsx)(Bp.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:E.kind!=="ready"?(0,ma.jsx)(d,{state:E}):(0,ma.jsx)(s,{fields:E.value.columns,editing:n,values:V??{},objects:y,jsonDrafts:D,omit:I,onChange:(B,L)=>{let F=b(E.value,{[B]:L});W("postType",t,o,{...F,...F.meta?{meta:{...x(m(M??{}).meta??{}),...m(F.meta??{})}}:{}})}})}):null}var Sr,nH,Bp,Qc,tR,ma,qJ,rH=a(()=>{"use strict";Sr=c(P(),1),nH=c(q_(),1),Bp=c(rs(),1),Qc=c(Ue(),1),tR=c(Zt(),1),ma=c(R(),1);qJ=(0,Sr.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,ma.jsx)(GJ,{...o,collection:n,schemaMod:e})}}});(0,nH.registerPlugin)("spacepress-admin-content-fields",{render:$J})});import{unlock as YJ}from"@spacepress-admin/admin-toolkit";var iH,sH=a(()=>{"use strict";iH=c(Fp(),1);(0,iH.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=YJ(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});var si=a(()=>{"use strict"});var XJ,RLe,ss=a(()=>{"use strict";si();XJ=new Map([["published","publish"],["scheduled","future"]]),RLe=new Map([...XJ].map(([e,t])=>[t,e]))});var lH,ZJ,as=a(()=>{"use strict";lH=c(R(),1),ZJ=c(P(),1)});var dH,el,PLe,ga=a(()=>{"use strict";dH=c(R(),1),el=c(P(),1);ss();as();PLe=(0,el.createContext)(null)});function Ut(e,t="default",o){return{...JJ[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",o].filter(Boolean).join(" ")}}var JJ,Un=a(()=>{"use strict";JJ={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var pH,uH,MLe,rR=a(()=>{"use strict";pH=c(R(),1),uH=c(P(),1);Un();MLe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var sR,ai,ULe,aR=a(()=>{"use strict";sR=c(R(),1),ai=c(P(),1);Un();ss();si();ga();rR();as();ULe=(0,ai.createContext)(null)});function cR(e,t){return t?t.kind==="text"?ci(e).trim()?[ci(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(o=>cR(o,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([o,n])=>cR(e[o],n)):[]:[]}function mH(e,t,o,n){let r=e.map(s=>({title:s.some(l=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[l]?.label??"")),text:s.flatMap(l=>cR(o[l],t[l])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r[0];return{title:i?.text??`Section ${n+1}`,summary:r.find(s=>s!==i)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function nQ({path:e,field:t,value:o,...n}){let{onChange:r,createItem:i,activePath:s}=n,l=Array.isArray(o)?o:[],d=t.item??{kind:"text"},p=u=>{let g=l.slice();u(g),r(e,g)},f=(u,g)=>p(h=>h.splice(g,0,...h.splice(u,1)));return(0,Se.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Se.jsx)("legend",{children:t.label}),l.map((u,g)=>{let h=`${e}.${g}`,b=`${t.label??"Item"} ${g+1}`,v=s===h||s?.startsWith(h+".");return(0,Se.jsxs)("div",{className:"sp-ui-content-item","data-active":v||void 0,children:[(0,Se.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Se.jsx)("span",{children:g+1}),(0,Se.jsx)(ze,{...Ut("ghost","compact"),icon:bc,label:`Move ${b} up`,disabled:g===0,onClick:()=>f(g,g-1)}),(0,Se.jsx)(ze,{...Ut("ghost","compact"),icon:hc,label:`Move ${b} down`,disabled:g===l.length-1,onClick:()=>f(g,g+1)}),(0,Se.jsx)(ze,{...Ut("ghost","compact"),icon:Md,label:`Duplicate ${b}`,onClick:()=>p(m=>m.splice(g+1,0,structuredClone(u)))}),(0,Se.jsx)(ze,{...Ut("ghost","compact"),icon:p1,label:`Remove ${b}`,disabled:l.length<=(t.minItems??0),onClick:()=>p(m=>m.splice(g,1))})]}),(0,Se.jsx)(lR,{...n,path:h,field:{...d,label:d.label||b},value:u,hideLabel:d.kind!=="object",required:!0})]},g)}),(0,Se.jsxs)(go,{...Ut("secondary","compact"),onClick:()=>p(u=>u.push(i(d))),children:[(0,Se.jsx)(go.Icon,{icon:X0})," Add"]})]})}function lR({path:e,field:t,value:o,required:n,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:l,activePath:d}=i,p=t.label||e,f={label:p,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Se.jsx)(nQ,{...i,path:e,field:t,value:o});case"object":return(0,Se.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":p,children:Object.entries(t.fields??{}).map(([u,g])=>(0,Se.jsx)(lR,{...i,path:`${e}.${u}`,field:{...g,label:g.label||u},value:o?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,Se.jsx)($_,{label:p,checked:!!o,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(b=>({label:b,value:b})),g=n?u:[{label:"Not set",value:null},...u],h=ci(o)||(n?t.options?.[0]:null)||null;return(0,Se.jsx)(VD,{...f,items:g,value:g.find(b=>b.value===h)??null,onValueChange:b=>s(e,b?.value??void 0)})}case"media":return(0,Se.jsxs)("div",{className:"sp-ui-content-media",children:[l({value:ci(o),label:p,onSelect:u=>s(e,u)}),(0,Se.jsx)(bp,{...f,label:`${p} address`,value:ci(o),onValueChange:u=>s(e,u)})]});case"number":return(0,Se.jsx)(bp,{...f,type:"number",value:ci(o),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,Se.jsx)(bp,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:ci(o),onValueChange:u=>s(e,u)});default:return(0,Se.jsx)(G_,{...f,rows:1,value:ci(o),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function rQ({keys:e,label:t,values:o,onChange:n,activePath:r}){let i=(0,Oo.useId)();return(0,Se.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Se.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,Se.jsx)(Fn,{role:"group","aria-labelledby":i,children:(0,Se.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,l)=>(0,Se.jsx)("textarea",{rows:1,value:ci(o[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${l+1} of ${e.length}`,onChange:d=>n(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function iQ({keys:e,fields:t,values:o,required:n,...r}){let i=e.filter(l=>t[l]?.kind==="text"&&!/ alt$/i.test(t[l]?.label??"")),s=i.length>1;return(0,Se.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Se.jsx)(rQ,{...r,keys:i,values:o,label:t[i[0]]?.label??"Text"}),e.filter(l=>t[l]&&!(s&&i.includes(l))).map(l=>(0,Se.jsx)(lR,{...r,path:l,field:t[l],value:o[l],required:n?.includes(l)},l))]})}function gH({fields:e,sections:t,required:o,values:n,active:r,onChange:i,onReveal:s,createItem:l,renderMedia:d}){let p=(0,Oo.useMemo)(()=>{let S=(t??[]).map(N=>N.map(O=>O.filter(M=>e[M])).filter(O=>O.length)).filter(N=>N.length),k=new Set(S.flat(2)),E=Object.keys(e).filter(N=>!k.has(N)).map(N=>[N]);return E.length?[...S,E]:S},[e,t]),[f,u]=(0,Oo.useState)(null),[g,h]=(0,Oo.useState)(""),b=(0,Oo.useRef)(null),v=(0,Oo.useRef)(null),m=p.length<2,x=m?0:f;if((0,Oo.useEffect)(()=>{let S=r?.path;if(!S)return;let k=p.findIndex(E=>E.flat().includes(oQ(S)));k>=0&&u(k)},[r,p]),(0,Oo.useEffect)(()=>{r&&b.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[r,x]),(0,Oo.useEffect)(()=>{v.current&&(b.current?.querySelector(v.current)?.focus(),v.current=null)},[x]),!p.length)return null;let y={onChange:i,createItem:l,renderMedia:d,activePath:r?.path??void 0},C=(0,Se.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:r?.path===null&&"The text you selected is set in the page's code."});function w(S){u(S),s?.(p[S].flat())}if(x===null||!p[x]){let S=g.trim().toLowerCase(),k=p.map((E,N)=>({index:N,...mH(E,e,n,N)})).filter(E=>E.search.includes(S));return(0,Se.jsxs)("div",{ref:b,className:"sp-ui-content",children:[C,p.length>8&&(0,Se.jsx)(Eh,{"aria-label":"Search page content",placeholder:"Search",value:g,onValueChange:h}),(0,Se.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:k.map(E=>(0,Se.jsx)("li",{children:(0,Se.jsxs)("button",{type:"button","data-section":E.index,onClick:()=>{v.current="h2",w(E.index)},children:[(0,Se.jsx)("span",{children:E.title}),E.summary&&(0,Se.jsx)("small",{children:E.summary})]})},E.index))}),!k.length&&(0,Se.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let _=p[x];return(0,Se.jsxs)("div",{ref:b,className:"sp-ui-content",children:[C,!m&&(0,Se.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Se.jsx)(ze,{...Ut("ghost","compact"),icon:Ws,label:"All sections",onClick:()=>{v.current=`[data-section="${x}"]`,u(null)}}),(0,Se.jsx)("h2",{tabIndex:-1,children:mH(_,e,n,x).title}),(0,Se.jsx)(ze,{...Ut("ghost","compact"),icon:bc,label:"Previous section",disabled:x===0,onClick:()=>w(x-1)}),(0,Se.jsx)(ze,{...Ut("ghost","compact"),icon:hc,label:"Next section",disabled:x===p.length-1,onClick:()=>w(x+1)})]}),(0,Se.jsx)("div",{className:"sp-ui-content-fields",children:_.map(S=>(0,Se.jsx)(iQ,{...y,keys:S,fields:e,values:n,required:o},S[0]))},x)]})}var Se,Oo,oQ,ci,hH=a(()=>{"use strict";Se=c(R(),1);wt();et();Oo=c(P(),1);Un();oQ=e=>e.split(".")[0],ci=e=>typeof e=="string"||typeof e=="number"?String(e):""});var dR,Up,mb=a(()=>{"use strict";dR=c(R(),1),Up=c(P(),1);Un();ss();si();rR();aR();ga();as()});var pR=a(()=>{"use strict";si()});var uR,Wp,w3e,yH=a(()=>{"use strict";uR=c(R(),1),Wp=c(P(),1);Un();pR();ss();si();ga();as();w3e=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var fR,gQ,mR=a(()=>{"use strict";fR=c(R(),1),gQ=c(P(),1);ss();si();mb();Un();pR();ga();as()});var gR,gb,wH=a(()=>{"use strict";gR=c(R(),1),gb=c(P(),1);Un();ss();si();mb();mR();ga();as()});var vH,_H=a(()=>{"use strict";vH=c(R(),1);Un();as()});var SH,RH=a(()=>{"use strict";SH=c(R(),1);Un()});var CH=a(()=>{"use strict";si();ss();ga();Un();aR();hH();mb();yH();wH();mR();_H();RH()});var ha=Ze((lVe,kH)=>{"use strict";kH.exports=window.wp.blockEditor});var hb,EH,hR,Rr,hQ,TH=a(()=>{"use strict";CH();hb=c(ha(),1),EH=c(Fp(),1),hR=c($e(),1);wt();Rr=c(R(),1),hQ=({value:e,onSelect:t})=>(0,Rr.jsxs)(Rr.Fragment,{children:[e&&(0,Rr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,Rr.jsx)(hb.MediaUploadCheck,{children:(0,Rr.jsx)(hb.MediaUpload,{allowedTypes:["image"],onSelect:o=>t(o.url),render:({open:o})=>(0,Rr.jsx)(go,{...Ut("secondary","compact"),onClick:o,children:e?(0,hR.__)("Replace image","spacepress-admin"):(0,hR.__)("Choose image","spacepress-admin")})})})]});(0,EH.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,Rr.jsx)(gH,{...t,renderMedia:hQ}))});function bQ(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}if(n.setAttribute("fill",t.getAttribute("fill")==="none"?"none":"currentColor"),![null,"none"].includes(t.getAttribute("stroke"))){n.setAttribute("stroke","currentColor");for(let r of["stroke-width","stroke-linecap","stroke-linejoin"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}}for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd");for(let s of["fill","stroke"])r.getAttribute(s)==="none"&&i.setAttribute(s,"none");n.append(i)}return n}function bb(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function AH(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return bQ(e,o);if(!NH.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=bb(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=AH(e,s);l&&r.append(l)}return r}function MH(e){return Array.from(e.attributes).filter(({name:t})=>xQ.test(t))}function PH(e,t,o=!0){let n=new Set,r=new Map;for(let d of t)for(let{name:p,value:f}of MH(d))p==="class"?d.classList.forEach(u=>n.add(u)):p.startsWith("data-")&&!e.hasAttribute(p)&&r.set(p,f);let i=Array.from(n).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,p)=>e.setAttribute(p,d)),o&&(e.dataset.spNested="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((d,p)=>e.removeAttribute(p)),delete e.dataset.spNested}}function bR(e,t){let o=[];for(let n=e.parentElement;n&&n!==t;n=n.parentElement)o.unshift(n);return o}function IH(e,t,o){let n=null,r;function i(){if(n&&e.contains(n))return;let l=e.querySelector(t);l&&(r?.(),n=l,r=o(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function xR(e,t,o){let n=e.ownerDocument,r=e.contains(n.activeElement)?n.activeElement:null,i=n.getSelection(),{anchorNode:s,anchorOffset:l=0,focusNode:d,focusOffset:p=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,o):t.insertBefore(e,o),r&&n.hasFocus()&&n.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,l,d,p)}function yQ(e,t){let{removeChild:o,insertBefore:n}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):o.call(this,r)},e.insertBefore=function(r,i){return n.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function wQ(e,t,o){let n=e.createElement("template");n.innerHTML=t;let r=n.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),l=new Set;for(let p=r[0].parentElement;p;p=p.parentElement)l.add(p);function d(p,f){for(let u of Array.from(p.childNodes))if(u===r[0])f.append(s);else if(l.has(u)){let g=u,h=e.createElement(NH.has(g.localName)?g.localName:"div");for(let{name:b,value:v}of MH(g))h.setAttribute(b,v);f.append(h),d(g,h)}else if(!o){let g=AH(e,u);g&&f.append(g)}}return d(n.content,i),{root:i,page:s}}function vQ(e,t,o,n){let r=e.ownerDocument,i=wQ(r,t,o);if(!i)return;let{root:s,page:l}=i,d=[l],p=s.querySelectorAll("h1[data-sp-title]"),f=p.length===1?p[0]:null,u=r.createElement("div");u.hidden=!0,f?f.replaceWith(u):l.before(u),d.push(u);let g=bR(u,s),h=bR(l,s),b=[];if(n)for(let w of s.querySelectorAll("[data-sp-image-field]")){let _=w.dataset.spImageField;if(!_||!Object.hasOwn(n.fields,_))continue;let S=r.createElement("span");S.style.display="contents",w.replaceWith(S),b.push({target:S,field:_,kind:n.fields[_],original:{src:w.getAttribute("src"),alt:w.getAttribute("alt")??"",className:w.className}}),d.push(S)}let v=new Set([s]);for(let w of d){v.add(w);for(let _ of bR(w,s))v.add(_)}for(let w of v)if(!d.includes(w))for(let _ of Array.from(w.children))v.has(_)||_.setAttribute("inert",""),_!==l&&_.setAttribute(_.contains(l)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let m=new Map,x=yQ(e,m);function y(w,_,S){return IH(e,w,k=>{let E=r.createComment("");k.before(E),m.set(k,E),_===l?xR(k,l,null):xR(k,_.parentNode,_);let N=PH(k,S.slice(-1));return()=>{N(),m.delete(k),e.contains(k)&&xR(k,e,E),E.remove()}})}let C=[y(".is-root-container",l,h),y(".editor-visual-editor__post-title-wrapper",u,g)];return f&&C.push(IH(e,".editor-visual-editor__post-title-wrapper > h1",w=>PH(w,[f],!1))),n&&n.mount(b),()=>{C.forEach(w=>w()),x(),s.remove()}}function SQ(e){let{documentElement:t,body:o,defaultView:n}=e,r=i=>{let s=n?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(o)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function CQ(e){let t=[];for(let{sheet:o}of e.querySelectorAll(RQ))!o||o.disabled||(o.disabled=!0,t.push(o));return()=>{for(let o of t)o.disabled=!1}}function xb(e,t,o,n=!1,r){let i=yR(e,o);return i?.render(t,n,r),i?.dispose}function yR(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(x,y=!1,C){i=()=>{n?.();let w=x?vQ(e,x,y,C):void 0,_=SQ(o);n=()=>{_(),w?.()}},d()}let l=!1;function d(){r||l||(i?.(),i=void 0)}function p(){r--,d()}function f(x){l=x.type==="compositionstart",l||setTimeout(d)}o.addEventListener("compositionstart",f),o.addEventListener("compositionend",f);let u=o.createElement("style");u.textContent=_Q+`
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
	`,t.length>0&&(u.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),o.head.append(u);let g=t.map(x=>{let y=o.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=y.onerror=p,o.head.append(y),y}),h=t.length>0?CQ(o):void 0,b=t.length>0&&!e.classList.contains("spacepress-app");b&&e.classList.add("spacepress-app");function v(){o.removeEventListener("compositionstart",f),o.removeEventListener("compositionend",f),i=void 0,n?.(),u.remove(),h?.(),b&&e.classList.remove("spacepress-app");for(let x of g)x.onload=x.onerror=null,x.remove()}function m(x,y){return x===e&&y.length===t.length&&y.every((C,w)=>C===t[w])}return{matches:m,render:s,dispose:v}}function yb(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var NH,xQ,_Q,RQ,wb=a(()=>{"use strict";NH=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));xQ=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;_Q=`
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
`;RQ=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function vR(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function $p(e){return vR(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function kQ(e){return vR(e)?$p({...$p(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function DH({postType:e,postId:t,slot:o,interact:n}){let r=(0,Rb.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:f,writable:u,loaded:g}=(0,Rb.useSelect)(m=>{let x=m(vb.store),y=x.getEntityRecord("postType",e,t),C=x.getEntityRecordEdits("postType",e,t)?.meta,w=y&&"meta"in y&&vR(y.meta)?y.meta:void 0,_=C&&Object.hasOwn(C,i)?C[i]:w?.[i],S=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!w,value:_,attachment:S,writable:!!w&&Object.hasOwn(w,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),h=g?s==="media"?kQ(f):$p(p):$p(d),b=bb(h.src),v=b&&(0,Sb.jsx)("img",{className:d.className,src:b,alt:h.alt??"",width:h.width,height:h.height});return!u||n?(0,wR.createPortal)(v,l):(0,Sb.jsx)(eR,{allowedTypes:["image"],render:({open:m})=>(0,wR.createPortal)((0,Sb.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:m,"aria-label":b?(0,_b.__)("Replace image","spacepress-admin"):(0,_b.__)("Add image","spacepress-admin"),children:v||(0,_b.__)("Add image","spacepress-admin")}),l),onSelect:m=>{let x=Array.isArray(m)?m[0]:m;if(!x||x.media_type!=="image"||!bb(x.url))return;let y=r.select(OH.store),C=r.select(vb.store);if(!l.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||C.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let w=C.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:S}=$p(x.media_details),k=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof S=="number"&&{height:S}};r.dispatch(vb.store).editEntityRecord("postType",e,t,{meta:{...w,[i]:k}})}})}var wR,Rb,vb,OH,_b,Sb,LH=a(()=>{"use strict";wR=c(xe(),1),Rb=c(Ue(),1),vb=c(Zt(),1),OH=c(rs(),1),_b=c($e(),1);pb();wb();Sb=c(R(),1)});import{speak as HH}from"@wordpress/a11y";function _R(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function VH(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!_R(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function EQ({target:e,source:t,position:o,finish:n}){let r=(0,_n.useSelect)(Cr.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,_n.useDispatch)(Cr.store),{setIsInserterOpened:p}=(0,_n.useDispatch)(Cb.store),f=(0,_n.useSelect)(v=>VH(v(Cr.store),e,t,o),[e,t,o]);if(!f)return null;function u(){let v=VH(r,e,t,o);v&&(n(),t?(l([t],r.getBlockRootClientId(t),v.root,v.index),d(t),HH((0,Yt.__)("Block moved.","spacepress-admin"))):p({rootClientId:v.root,insertionIndex:v.index}))}let g=()=>void s(f.root,f.marker),h=()=>void i(),b={before:t?(0,Yt.__)("Move before","spacepress-admin"):(0,Yt.__)("Insert before","spacepress-admin"),inside:t?(0,Yt.__)("Move inside","spacepress-admin"):(0,Yt.__)("Insert inside","spacepress-admin"),after:t?(0,Yt.__)("Move after","spacepress-admin"):(0,Yt.__)("Insert after","spacepress-admin")};return(0,oo.jsx)(Wn.MenuItem,{icon:{before:bc,inside:k0,after:hc}[o],onFocus:g,onBlur:h,onMouseEnter:g,onMouseLeave:h,onClick:u,children:b[o]})}function FH({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,_n.useDispatch)(Cr.store),i=(0,_n.useSelect)(d=>d(Cr.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,tl.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,oo.jsxs)(Wn.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Yt.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,oo.jsx)(Cr.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function BH(){let[e,t]=(0,tl.useState)(null),[o,n]=(0,tl.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,_n.useDispatch)(Cr.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,_n.useDispatch)(Cb.store),d=(0,_n.useSelect)(x=>x(Cb.store).isInserterOpened(),[]),{target:p,parent:f,children:u,canMove:g,validSource:h}=(0,_n.useSelect)(x=>{let y=x(Cr.store),C=y.getSelectedBlockClientId(),w=S=>y.getBlockEditingMode(S)!=="disabled",_=C&&w(C)?C:null;return{target:_,parent:_&&y.getBlockParents(_,!0).find(w),children:_&&o&&!y.areInnerBlocksControlled(_)?y.getBlockOrder(_):null,canMove:o&&_&&_R(y,_),validSource:!e||_R(y,e)}},[e,o]);(0,tl.useEffect)(()=>{h?e&&p&&p!==e&&n(!0):t(null)},[e,p,h]);function b(){i(),n(!1)}function v(){t(null),b()}function m(x){b(),r(x)}return(0,oo.jsx)(Wn.DropdownMenu,{label:e?(0,Yt.__)("Place block","spacepress-admin"):(0,Yt.__)("Block placement","spacepress-admin"),text:e?(0,Yt.__)("Place","spacepress-admin"):void 0,icon:Fg,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:x=>{if(!x)return b();d&&l(!1),n(!0)},children:()=>(0,oo.jsxs)(oo.Fragment,{children:[p&&p!==e&&(0,oo.jsxs)(Wn.MenuGroup,{children:[["before","inside","after"].map(x=>(0,oo.jsx)(EQ,{target:p,source:e,position:x,finish:v},x)),!e&&g&&(0,oo.jsx)(Wn.MenuItem,{icon:Fg,info:(0,Yt.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),HH((0,Yt.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Yt.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,oo.jsx)(Wn.MenuItem,{onClick:()=>{v(),r(e)},children:(0,Yt.__)("Cancel move","spacepress-admin")}),(0,oo.jsxs)(Wn.MenuGroup,{label:(0,Yt.__)("Select","spacepress-admin"),children:[f&&(0,oo.jsx)(FH,{id:f,choose:m}),u?.map((x,y)=>(0,oo.jsx)(FH,{id:x,index:y,choose:m},x)),(0,oo.jsx)(Wn.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Yt.__)("Open List View","spacepress-admin")})]})]})})}var tl,Cr,Wn,_n,Cb,Yt,oo,jH=a(()=>{"use strict";tl=c(P(),1),Cr=c(ha(),1),Wn=c(Nt(),1),_n=c(Ue(),1),Cb=c(rs(),1),Yt=c($e(),1);et();oo=c(R(),1)});var kb=Ze((yVe,zH)=>{"use strict";zH.exports=window.wp.blocks});function TQ(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function UH({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,ol.useState)(null),[s,l]=(0,ol.useState)(null),d=(0,nl.useSelect)(Eb.store),{selectBlock:p,duplicateBlocks:f,mergeBlocks:u}=(0,nl.useDispatch)(Eb.store),{setIsListViewOpened:g}=(0,nl.useDispatch)(SR.store),{order:h,current:b,multiple:v,canDuplicate:m,listOpen:x}=(0,nl.useSelect)(w=>{let _=w(Eb.store),S=_.getBlockOrder(),k=_.getSelectedBlockClientId(),N=[k&&_.getBlockHierarchyRootClientId(k),s,S[o??0],S[0]].find(M=>M!=null&&S.includes(M)),O=N&&_.getBlockName(N);return{order:S,current:N,multiple:_.hasMultiSelection(),canDuplicate:O&&_.getBlockEditingMode(N)==="default"&&(0,Tb.hasBlockSupport)(O,"multiple",!0)&&_.canInsertBlockType(O,""),listOpen:w(SR.store).isListViewOpened()}},[s,o]),y=(r??t)&&!v;if((0,ol.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,ol.useLayoutEffect)(()=>{if(!y||!b)return;let w=e.ownerDocument,_=w.createElement("style"),S='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			.is-root-container:has(> ${S}) > [data-block]:not(${S}) { display: none !important }
			.is-root-container > ${S} { margin-block: 0 !important }
		`,t&&(_.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${S} ),
				.is-root-container:has(> ${S}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${S} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${S}) { min-height: 100dvh !important; align-content: center !important }
				.is-root-container > ${S} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),w.head.append(_),e.dataset.spFocus=t?"deck":"section";let k=E=>{if(E.defaultPrevented||E.isComposing||E.key!=="Backspace"&&E.key!=="Delete")return;let N=E.key==="Backspace",O=N?-1:1;if(!d.getAdjacentBlockClientId(b,O))return;let M=TQ(w,N);if(!M||M!==b&&d.getBlockRootClientId(M)!==b)return;let W=M!==b&&d.getAdjacentBlockClientId(M,O);if(W&&N)return;E.preventDefault();let A=d.getBlockName(M);W&&A&&d.canRemoveBlock(M)&&d.canRemoveBlock(W)&&(0,Tb.getBlockType)(A)?.merge&&u(M,W)};return e.addEventListener("keydown",k,!0),w.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",k,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+S)?.scrollIntoView({block:"center"})}},[e,b,y,t,d,u]),!b||h.length<2&&!y&&!t)return null;let C=h.indexOf(b);return(0,Sn.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Sn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:S0,label:t?(0,kr.__)("Focus slide","spacepress-admin"):(0,kr.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:v,onClick:()=>i(!y)}),y&&(0,Sn.jsxs)(Sn.Fragment,{children:[(0,Sn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Ws,label:t?(0,kr.__)("Previous slide","spacepress-admin"):(0,kr.__)("Previous section","spacepress-admin"),disabled:C===0,onClick:()=>void p(h[C-1],null)}),(0,Sn.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,kr.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void g(!x),children:(0,Sn.jsxs)("span",{"aria-live":"polite",children:[C+1," / ",h.length]})}),(0,Sn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Id,label:t?(0,kr.__)("Next slide","spacepress-admin"):(0,kr.__)("Next section","spacepress-admin"),disabled:C===h.length-1,onClick:()=>void p(h[C+1],null)}),n&&m&&(0,Sn.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Y0,label:t?(0,kr.__)("Duplicate slide","spacepress-admin"):(0,kr.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([b])})]})]})}var ol,Eb,Tb,nl,SR,kr,Sn,WH=a(()=>{"use strict";ol=c(P(),1),Eb=c(ha(),1),Tb=c(kb(),1),nl=c(Ue(),1),SR=c(rs(),1),kr=c($e(),1);et();wt();Sn=c(R(),1)});function $H(e,t,o,n){let[r,i]=(0,ba.useState)("design"),[s,l]=(0,ba.useState)(!1);(0,ba.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=t==="sp_tsx_page",p=d?"content":s?"interact":r;function f(u){u!=="interact"&&i(u),l(u==="interact")}return(0,ba.useLayoutEffect)(()=>{if(!e||n)return;e.dataset.spEditorMode=p;let u=d?e.ownerDocument.createElement("style"):null;return u&&(u.textContent=`
				.editor-visual-editor__post-title-wrapper { display: none !important; }
				/* Gutenberg's room to scroll past the last block. A component's page ends at its footer. */
				body.editor-styles-wrapper::after { height: revert-layer; }
				body.editor-styles-wrapper .is-root-container,
				body.editor-styles-wrapper .is-root-container > .sp-inline-block {
					max-width: none !important;
					padding: 0;
					margin: 0;
				}
			`,e.ownerDocument.head.append(u)),()=>{u?.remove(),delete e.dataset.spEditorMode}},[e,n,p,d]),{mode:p,fixed:d,choose:f,exit:()=>l(!1)}}function GH({mode:e,choose:t}){let o={content:{icon:u1,title:(0,li.__)("Content","spacepress-admin"),info:(0,li.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Hi,title:(0,li.__)("Design","spacepress-admin"),info:(0,li.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:G0,title:(0,li.__)("Interact","spacepress-admin"),info:(0,li.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,rl.jsx)(cs.DropdownMenu,{label:(0,li.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:Us,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,rl.jsx)(cs.MenuGroup,{children:["content","design","interact"].map(r=>(0,rl.jsx)(cs.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function qH({body:e,exit:t}){return(0,ba.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,rl.jsx)("div",{className:"spacepress-interact-exit",children:(0,rl.jsx)(cs.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,li.__)("Back to editing","spacepress-admin")})})}var ba,cs,li,rl,RR=a(()=>{"use strict";ba=c(P(),1),cs=c(Nt(),1),li=c($e(),1);et();rl=c(R(),1)});function CR(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function ZH(e,t){return t.isValid&&CR(e,t.clientId)&&(0,Do.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>ZH(e,o))}function YH(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>CR(e,i)))return{};let n=new Set(t.filter(i=>(0,Do.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,Do.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&ZH(e,s)&&e.getBlockParents(i).every(l=>CR(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function KH(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,Do.createBlock)(e,n)}function JH(e){let[t,o]=(0,xa.useState)(!1),[n]=(0,xa.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,Wt.jsxs)(Wt.Fragment,{children:[(0,Wt.jsx)(ze,{variant:"minimal",tone:"neutral",icon:wc,label:(0,di.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,Wt.jsx)(PQ,{names:n,...e,close:()=>o(!1)})]}):null}function PQ({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,xa.useState)(""),[s,l]=(0,xa.useState)(),d=(0,Gp.useSelect)(il.store),{insertBlocks:p}=(0,Gp.useDispatch)(il.store),f=(0,Gp.useSelect)(m=>YH(m(il.store),e),[e]),u=Object.entries(f).flatMap(([m,x])=>{let y=(0,Do.getBlockType)(m);if(!y)return[];let C=x&&(Do.getBlockLabel??Do.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),w=y.title;return[w,C].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:m,title:w,label:C,block:x}]:[]}),g=u.find(m=>m.name===s)??u[0],h=(0,xa.useMemo)(()=>g&&KH(g.name,g.block),[g?.name,g?.block]),b=(0,XH.useRefEffect)(m=>yb(m,".block-editor-block-preview__content iframe",x=>xb(x,t,o,!0)),[t,o]);function v(){let m=YH(d,e);if(!g||!Object.hasOwn(m,g.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),C=KH(g.name,m[g.name]);n(),p([(0,Do.cloneSanitizedBlock)(C)],x,y,!0,null)}return(0,Wt.jsx)(sl.Modal,{title:(0,di.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,Wt.jsxs)("div",{className:"spacepress-components",children:[(0,Wt.jsxs)("div",{className:"spacepress-components__browse",children:[(0,Wt.jsx)(sl.SearchControl,{label:(0,di.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,Wt.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:m,title:x,label:y})=>(0,Wt.jsxs)("button",{type:"button","aria-pressed":g.name===m,onClick:()=>l(m),children:[x,y&&y!==x&&(0,Wt.jsx)("span",{children:y})]},m))})]}),h?(0,Wt.jsxs)("div",{className:"spacepress-components__detail",children:[(0,Wt.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,Wt.jsx)(il.BlockPreview,{blocks:h},g.name)}),(0,Wt.jsx)(sl.Button,{variant:"primary",onClick:v,children:(0,di.sprintf)((0,di.__)("Insert %s","spacepress-admin"),g.title)})]}):(0,Wt.jsx)("p",{role:"status",children:r?(0,di.__)("No matching components.","spacepress-admin"):(0,di.__)("No components can be inserted here.","spacepress-admin")})]})})}var xa,il,Do,XH,sl,Gp,di,Wt,QH=a(()=>{"use strict";xa=c(P(),1),il=c(ha(),1),Do=c(kb(),1),XH=c(Gr(),1);wb();sl=c(Nt(),1),Gp=c(Ue(),1),di=c($e(),1);et();wt();Wt=c(R(),1)});import{unlock as IQ}from"@spacepress-admin/admin-toolkit";function tB({postId:e,current:t}){return(0,$n.jsx)(Tr.DropdownMenu,{icon:f0,label:(0,Er.__)("Spacefast version history","spacepress-admin"),children:({onClose:o})=>(0,$n.jsx)(Tr.MenuGroup,{label:(0,Er.sprintf)((0,Er.__)("Current build %s","spacepress-admin"),t),children:(0,$n.jsx)(NQ,{postId:e,onClose:o})})})}function NQ({postId:e,onClose:t}){let[o,n]=(0,qp.useState)(null),[r,i]=(0,qp.useState)(!1),s=(0,Pb.useSelect)(d=>{let p=d(kR.store).getEditorSettings();return"disableVisualRevisions"in p&&!!p.disableVisualRevisions},[]),{setCurrentRevisionId:l}=IQ((0,Pb.useDispatch)(kR.store));return(0,qp.useEffect)(()=>{let d=new AbortController;return(0,eB.default)({path:"/spacepress-admin/v1/page-canvas/"+e+"?history=1",signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?n(p):i(!0))}).catch(()=>{d.signal.aborted||i(!0)}),()=>d.abort()},[e]),r?(0,$n.jsx)(Tr.MenuItem,{disabled:!0,children:(0,Er.__)("Could not load revisions.","spacepress-admin")}):o?o.length?(0,$n.jsx)($n.Fragment,{children:o.map(d=>(0,$n.jsx)(Tr.MenuItem,{disabled:s,info:d.versionId?(0,Er.sprintf)((0,Er.__)("Build %s","spacepress-admin"),d.versionId):(0,Er.__)("Build unknown","spacepress-admin"),onClick:()=>{t(),l(d.id)},children:new Date(d.date).toLocaleString()},d.id))}):(0,$n.jsx)(Tr.MenuItem,{disabled:!0,children:(0,Er.__)("No saved revisions yet.","spacepress-admin")}):(0,$n.jsx)(Tr.Spinner,{})}var qp,eB,Tr,Pb,kR,Er,$n,oB=a(()=>{"use strict";qp=c(P(),1),eB=c(gl(),1),Tr=c(Nt(),1),Pb=c(Ue(),1),kR=c(rs(),1),Er=c($e(),1);et();$n=c(R(),1)});import{errorMessage as AQ}from"@spacepress-admin/admin-toolkit";function rB({postId:e,postType:t}){let[o,n]=(0,ya.useState)(!1);return t!=="page"?null:(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Md,label:(0,Rn.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Kt.jsx)(MQ,{postId:e,close:()=>n(!1)},e)]})}function MQ({postId:e,close:t}){let[o,n]=(0,ya.useState)(""),[r,i]=(0,ya.useState)(""),[s,l]=(0,ya.useState)(!1),[d,p]=(0,ya.useState)(""),[f,u]=(0,ya.useState)("");async function g(){if(!(s||!o.trim())){l(!0),p("");try{let h=await(0,nB.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});u(h.edit)}catch(h){p(AQ(h,(0,Rn.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Kt.jsx)(Pr.Modal,{title:f?(0,Rn.__)("Draft created","spacepress-admin"):(0,Rn.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("p",{children:(0,Rn.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Kt.jsx)(Pr.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Rn.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Kt.jsxs)("form",{onSubmit:h=>{h.preventDefault(),g()},children:[(0,Kt.jsx)("p",{children:(0,Rn.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Kt.jsx)(Pr.Notice,{status:"error",isDismissible:!1,children:d}),(0,Kt.jsx)(Pr.TextControl,{label:(0,Rn.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Kt.jsx)(Pr.TextControl,{label:(0,Rn.__)("Slug","spacepress-admin"),disabled:s,help:(0,Rn.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Kt.jsx)(Pr.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,Rn.__)("Create draft","spacepress-admin")})]})})}var ya,nB,Pr,Rn,Kt,iB=a(()=>{"use strict";ya=c(P(),1),nB=c(gl(),1),Pr=c(Nt(),1);et();Rn=c($e(),1);wt();Kt=c(R(),1)});import{unlock as OQ}from"@spacepress-admin/admin-toolkit";function lB(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function sB(e,t){return lB(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function dB(e,t,o){let n=(0,ls.useSelect)(D=>D(ke).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,$t.useState)(null),[l,d]=(0,$t.useState)(null),[p,f]=(0,$t.useState)(!0),[u,g]=(0,$t.useState)(null),h=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:b,slug:v}=(0,ls.useSelect)(D=>{let G=h&&D(cB.store).getEntityRecord("postType",e,t);return{status:G&&"status"in G?G.status:void 0,slug:G&&"slug"in G?G.slug:void 0}},[h,e,t]),m=h&&u?.postId===t&&u.postType===e?u:null,x=(0,$t.useMemo)(()=>m?.styles.length?m.styles:r?.styles??LQ,[m,r]);(0,$t.useEffect)(()=>{if(!h)return;let D=new AbortController;return(0,aB.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:D.signal}).then(G=>{D.signal.aborted||g(G)}).catch(()=>{D.signal.aborted||g({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>D.abort()},[t,e,h,b,v]);let y=(0,$t.useRef)(null),C=(0,ls.useSelect)(D=>{if(r?.block==null||y.current===r)return null;let G=D(al.store);return G.getCurrentPostType()!==e||String(G.getCurrentPostId())!==t?null:D(Ib.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:w}=(0,ls.useDispatch)(Ib.store),_=(0,ls.useSelect)(D=>{let G=D(Ib.store);return!o&&e==="sp_tsx_page"&&!G.hasSelectedBlock()?G.getBlockOrder()[0]??null:null},[o,e]),{enableComplementaryArea:S}=(0,ls.useDispatch)(DQ),k=(0,$t.useRef)(null);(0,$t.useEffect)(()=>{!_||k.current===t||(k.current=t,w(_,null),window.matchMedia("(min-width: 782px)").matches&&S("core","edit-post/block"))},[_,t,w,S]);let[E,N]=(0,$t.useState)([]),O=(0,$t.useRef)(void 0);(0,$t.useLayoutEffect)(()=>{if(N([]),!i||!p||!m&&!r){O.current?.dispose(),O.current=void 0;return}O.current?.matches(i,x)||(O.current?.dispose(),O.current=yR(i,x)),O.current?.render(m?.layout,!1,m?.imageFields?{fields:m.imageFields,mount:N}:void 0)},[i,r,m,p,x]);let M=(0,$t.useRef)(null),W=(0,$t.useRef)(null),A=(0,Nb.useRefEffect)(D=>()=>{O.current?.dispose(),O.current=void 0;let B=Array.from(D.querySelectorAll(".is-root-container > [data-block]")).findIndex(L=>L.matches(".is-selected, .has-child-selected"));W.current=B<0?null:B},[]),V=(0,Nb.useRefEffect)(D=>{if(!(!m&&!r))return yb(D,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',G=>{let B=p?xb(G,m?.layout,x):void 0,L=W.current??r?.block??null;M.current=L;let F=L===null?void 0:sB(G,L);return()=>{F?.(),B?.()}})},[p,r,m,x]),I=(0,Nb.useRefEffect)(D=>{let G=M.current;if(G!=null)return M.current=null,sB(D,G);if(r?.block==null||y.current===r)return;let B=()=>{y.current=r};return lB(D,()=>m&&C?D.querySelector('[data-block="'+C+'"]'):null,L=>{L.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),B(),C&&w(C,null)},B)},[r,m,C,w]);return{page:r,site:m,pageStyles:x,images:E,body:i,setBody:s,deck:l===r,styleRef:A,focusRef:I,revisionsRef:V,styled:p,setStyled:f}}function pB({page:e,site:t,pageStyles:o,styled:n,setStyled:r,body:i,deck:s,canvas:l,children:d}){function p(){if(Bn()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(aa()??"/")}}return(0,Ro.jsxs)("nav",{className:"spacepress-page-navigation","data-sp-page-exit":e?"":void 0,"aria-label":(0,Ab.__)("Page editing","spacepress-admin"),children:[e?(0,Ro.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Sd,label:(0,Ab.__)("Back to page","spacepress-admin"),onClick:p}):d,i&&!l.fixed&&(0,Ro.jsx)(GH,{...l}),t?.layout||o.length?(0,Ro.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Ec,label:(0,Ab.__)("Use page styles","spacepress-admin"),"aria-pressed":n,onClick:()=>r(!n)}):null,e&&i&&!l.fixed&&(0,Ro.jsx)(UH,{body:i,deck:s,initial:e.block,design:l.mode==="design"},e.postId),l.mode==="design"&&(0,Ro.jsxs)(Ro.Fragment,{children:[i&&(0,Ro.jsx)(JH,{layout:t?.layout,styles:o}),(0,Ro.jsx)(BH,{})]}),t?.canCopyPage&&(0,Ro.jsx)(rB,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Ro.jsx)(tB,{postId:t.postId,current:t.versionId},t.postId),(e?.history||l.fixed)&&(0,Ro.jsx)(al.PostLastRevision,{})]})}var $t,aB,al,Ib,ls,cB,Nb,Ab,Ro,DQ,LQ,uB=a(()=>{"use strict";$t=c(P(),1),aB=c(gl(),1);wb();jH();WH();RR();QH();oB();iB();wt();et();al=c(rs(),1),Ib=c(ha(),1),ls=c(Ue(),1),cB=c(Zt(),1),Nb=c(Gr(),1),Ab=c($e(),1);Ko();ni();Dp();Ro=c(R(),1),{interfaceStore:DQ}=OQ(al.privateApis);LQ=[]});var fB=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='cf195296ea']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","cf195296ea"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as VQ,privateApis as FQ}from"@wordpress/route";import{unlock as HQ,useRouter as BQ}from"@spacepress-admin/admin-toolkit";function mB(e,t,o){let n=VQ(),r=BQ(),i=jQ(),s=(0,ds.useRef)(t?null:e??null);(0,ds.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,ds.useCallback)(f=>{n({to:o(f.postType,f.postId)})},[n,o]),d=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,ds.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var ds,jQ,gB=a(()=>{"use strict";ds=c(P(),1),{useCanGoBack:jQ}=HQ(FQ)});var bB=Ze((QVe,hB)=>{"use strict";hB.exports=window.wp.preferences});function zQ(){let e=(0,yB.useSelect)(t=>t(wB.store).get("core","showIconLabels"),[]);(0,xB.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var xB,yB,wB,vB,_B=a(()=>{"use strict";xB=c(P(),1),yB=c(Ue(),1),wB=c(bB(),1);vB=zQ});import{useNavigate as UQ}from"@wordpress/route";function CB(e,t,o){let n=UQ(),r=(0,Mb.useRef)(null),i=(0,SB.useSelect)(s=>{let l=s(RB.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,Mb.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var Mb,SB,RB,kB=a(()=>{"use strict";Mb=c(P(),1),SB=c(Ue(),1),RB=c(Zt(),1)});function PB(e,t){let o=(0,Ob.useSelect)(r=>{let i=r(TB.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!WQ.includes(i.code))return null;let s=r(ER.store).getNotices().find(l=>l.id==="editor-save"&&l.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:n}=(0,Ob.useDispatch)(ER.store);(0,EB.useEffect)(()=>{o&&n(o,{id:"editor-save"})},[o,n])}var EB,Ob,TB,ER,WQ,IB=a(()=>{"use strict";EB=c(P(),1),Ob=c(Ue(),1),TB=c(Zt(),1),ER=c(vp(),1),WQ=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as $Q,useLinkProps as GQ}from"@wordpress/route";import{unlock as qQ,SiteIconBackButton as YQ}from"@spacepress-admin/admin-toolkit";function NB(){let{permalink:e,label:t}=(0,Yp.useSelect)(n=>{let r=n(pi.store),i=r.getCurrentPostType(),s=i?n(AB.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,vt.jsx)(pi.PluginMoreMenuItem,{icon:v0,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,cl.__)("View post","spacepress-admin")}):null}function QQ({to:e}){let t=rb(),o=(0,ps.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Cn.useEffect)(()=>{if(t)return US(!0),()=>US(!1)},[t]),t?.compact?(0,vt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,cl.__)("Dashboard","spacepress-admin"),children:[(0,vt.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Sd,label:(0,cl.__)("Go back","spacepress-admin"),onClick:()=>Vp("admin")}),(0,vt.jsx)(pi.PluginMoreMenuItem,{icon:Gs,onClick:()=>Vp("palette"),children:(0,cl.__)("Search","spacepress-admin")}),o&&(0,vt.jsx)(NB,{})]}):(0,vt.jsxs)(vt.Fragment,{children:[!t&&(0,vt.jsx)(YQ,{to:e}),o&&(0,vt.jsx)(NB,{})]})}function eee(e,t,o){return e==="sp_tsx_page"?"/":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function tee({settings:e,postType:t,postId:o,isPreview:n=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,o);vB(),CB(t,o,i),PB(t,o);let l=$Q(),d=(0,Cn.useRef)(),p=(0,ps.useRefEffect)(I=>{I.inert=!0;function D(){r!==null&&l({to:s})}return I.parentElement?.addEventListener("click",D),()=>{I.parentElement?.removeEventListener("click",D),I.inert=!1}},[l,s,r]),{page:f,site:u,pageStyles:g,images:h,body:b,setBody:v,deck:m,styleRef:x,focusRef:y,revisionsRef:C,styled:w,setStyled:_}=dB(t,o,n),S=$H(b,t,o,n),k=(0,ps.useMergeRefs)([x,y,n?p:null,d,v]),E=(0,Cn.useRef)(null),N=GQ({to:s}),O=(0,ps.usePrevious)(n)??n;(0,Cn.useEffect)(()=>{n!==O&&(n?E.current?.focus():d.current?.focus())},[n,O]);let M=mB({postType:t,postId:o},n,i),W=(0,Yp.useSelect)(I=>I(pi.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:A}=(0,Yp.useDispatch)(pi.store);(0,Cn.useLayoutEffect)(()=>{W&&A("post-only")},[W,A]);let V=(0,Cn.useMemo)(()=>({...e,...M,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:S.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:S.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:S.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:n||S.mode==="interact"}),[e,n,M,S.mode]);return!t||!o?null:(0,vt.jsxs)("div",{ref:C,className:"spacepress-admin-site-editor","data-fixed-page":S.fixed||void 0,"data-editor-mode":S.mode,children:[(0,vt.jsxs)(KQ,{postType:t,postId:o,settings:V,styles:e.styles,forceDisableBlockTools:n,contentRef:k,iframeProps:{tabIndex:n?-1:0},children:[!n&&(0,vt.jsx)(ZQ,{children:(0,vt.jsx)(pB,{canvas:S,page:f,site:u,pageStyles:g,body:b,deck:m,styled:w,setStyled:_,children:(0,vt.jsx)(QQ,{to:eee(t,o,s)})})}),u&&h.map((I,D)=>(0,vt.jsx)(DH,{postId:o,postType:t,slot:I,interact:S.mode==="interact"},o+":"+D)),(0,vt.jsx)(JQ,{})]}),S.mode==="interact"&&(0,vt.jsx)(qH,{body:b,exit:S.exit}),(0,vt.jsx)(XQ,{isActive:!n}),n&&r!==null&&(0,vt.jsx)("a",{...N,className:q("spacepress-admin-site-editor__hyperlink",N.className),"aria-label":(0,cl.__)("Edit","spacepress-admin"),ref:E})]})}var Cn,AB,Yp,pi,cl,ps,vt,KQ,XQ,ZQ,JQ,oee,MB,OB=a(()=>{"use strict";ye();wt();et();WS();Cn=c(P(),1),AB=c(Zt(),1),Yp=c(Ue(),1),pi=c(rs(),1),cl=c($e(),1),ps=c(Gr(),1);pb();rH();sH();TH();LH();uB();RR();fB();gB();_B();kB();IB();vt=c(R(),1),{Editor:KQ,FullscreenMode:XQ,BackButton:ZQ,PreferencesModal:JQ}=qQ(pi.privateApis);oee=(0,Cn.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,vt.jsx)(tee,{...r,entityEditorPath:o})}return{default:t(e(n))}}),MB=oee});function Kp({children:e}){return(0,DB.jsx)(So,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var DB,TR=a(()=>{"use strict";Xi();DB=c(R(),1)});import{unlock as nee}from"@spacepress-admin/admin-toolkit";function iee({settings:e,template:t,postType:o,postId:n}){let r=(0,Db.useRef)(null);return(0,ui.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,ui.jsx)(Ir.BlockContextProvider,{value:{postId:n,postType:o},children:(0,ui.jsx)(ree,{value:t,settings:e,children:(0,ui.jsx)(Ir.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,ui.jsxs)(LB.Disabled,{children:[(0,ui.jsx)(Ir.__unstableEditorStyles,{styles:e.styles}),(0,ui.jsx)(Ir.BlockList,{renderAppender:!1})]})})})})})}var Db,LB,Ir,ui,ree,see,VB,FB=a(()=>{"use strict";Db=c(P(),1),LB=c(Nt(),1),Ir=c(ha(),1);pb();ui=c(R(),1),{ExperimentalBlockEditorProvider:ree}=nee(Ir.privateApis);see=(0,Db.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(iee))}}),VB=see});function PR({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,BB.jsx)("iframe",{src:t.toString(),title:(0,HB.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var HB,BB,jB=a(()=>{"use strict";HB=c($e(),1),BB=c(R(),1)});var UB=Ze((PFe,zB)=>{"use strict";zB.exports=window.wp.blockSerializationDefaultParser});function aee(e){let t=(0,fi.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,fi.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,fi.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,fi.createBlock)("core/html",{content:e})]}function WB(e,t,o){if(!Jp(e))return;let n=(0,Lb.select)(IR.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,fi.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?aee(s.originalContent):[s]);(0,Lb.dispatch)(IR.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var fi,IR,Lb,$B=a(()=>{"use strict";fi=c(kb(),1),IR=c(Zt(),1),Lb=c(Ue(),1);$b()});import{unlock as cee}from"@spacepress-admin/admin-toolkit";function*qB(e){for(let t of e)yield t,t.innerBlocks&&(yield*qB(t.innerBlocks))}function NR(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function GB(e){return e?YB((0,AR.parse)(e)):void 0}async function YB(e){let t=[];for(let o of qB(e))if(o.blockName==="core/navigation"){t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>GB(NR(r)))):t.push(cee((0,Lo.resolveSelect)(Vo.store)).getNavigationFallbackId().then(r=>(0,Lo.resolveSelect)(Vo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>GB(NR(i)))))}else o.blockName==="core/page-list"&&t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function lee(e){if(e)return Promise.allSettled([(0,Lo.resolveSelect)(Vo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Lo.resolveSelect)(Vo.store).getEntityRecord("root","globalStyles",e)])}async function Xp(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:o}=e;try{let{editorPost:n,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(n(t,o))}catch(n){throw new ll("Could not load editor assets",{cause:n})}await Promise.allSettled([(0,Lo.resolveSelect)(Vo.store).getEntityRecord("postType",t,o).then(n=>{let r=NR(n),i=r?(0,AR.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&WB(t,o,r),YB(i)}),(0,Lo.resolveSelect)(Vo.store).canUser("update",{kind:"root",name:"site"}),(0,Lo.resolveSelect)(Vo.store).__experimentalGetCurrentGlobalStylesId().then(lee),(0,Lo.resolveSelect)(Vo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Lo,Vo,AR,ll,MR=a(()=>{"use strict";Lo=c(Ue(),1),Vo=c(Zt(),1),AR=c(UB(),1);$B();ll=class extends Error{}});var ZB={};yt(ZB,{default:()=>XB});import{privateApis as dee}from"@wordpress/route";import{unlock as pee}from"@spacepress-admin/admin-toolkit";function fee(e){return"url"in e?(0,wa.jsx)(PR,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,wa.jsx)(VB,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,wa.jsx)(MB,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function XB({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=uee({from:e})??{},[n,r]=(0,Zp.useState)(),[i,s]=(0,Zp.useState)({isLoaded:!1,template:[]});if((0,Zp.useEffect)(()=>{let p=!1;return t&&mee(t,o).then(f=>{p||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof ll){p||r(f);return}p||s({isLoaded:!0,template:void 0})}),()=>{p=!0}},[t,o]),n)throw n;if(!t)return null;let{component:l=fee,...d}=t;return i.isLoaded?(0,wa.jsx)(l,{...d,template:i.template??[]}):(0,wa.jsx)(Kp,{children:(0,wa.jsx)(KB.ProgressBar,{})})}var Zp,KB,wa,uee,mee,JB=a(()=>{"use strict";Zp=c(xe(),1),KB=c(Nt(),1);OB();TR();FB();jB();MR();wa=c(R(),1),{useLoaderData:uee}=pee(dee);mee=async(e,t)=>{try{await(t??Xp(e))}catch(n){if(!t||!(n instanceof ll))throw n;await Xp(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var bj=c($R(),1),xj=c(gl(),1);var XR=c(Zt(),1),ZR=c(Ue(),1),JR=c(Wb(),1);$b();var QR=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,ZR.select)(XR.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&Jp(p));return t(l?{...e,path:(0,JR.addQueryArgs)(o,{_embed:"author"})}:e)};var Bb=c(P(),1),Jo=c(Ue(),1),kHe=c(Sa(),1);import{privateApis as Uee}from"@wordpress/route";import{unlock as Wee}from"@spacepress-admin/admin-toolkit";var jR=c(P(),1),cj=c(Sa(),1);ye();var lj=c($e(),1),FR=c(Ue(),1),HR=c(Zt(),1);import{privateApis as Tee}from"@wordpress/route";import{Page as Pee,useColorPreference as Iee,unlock as Nee}from"@spacepress-admin/admin-toolkit";ye();var Et=c(P(),1);wt();var Vb=c(Sa(),1);et();var Nr=c(Nt(),1),ej=c(Zt(),1),dl=c($e(),1),Fb=c(Gr(),1),tj=c(Nh(),1),Gn=c(Ue(),1),Hb=c(vp(),1),oj=c(q_(),1);import{NavigableRegion as gee,useColorPreference as hee,Page as bee,unlock as xee,EntityValidityProvider as yee,formatDocumentTitle as QB,useRouterState as DR,useSiteName as wee}from"@spacepress-admin/admin-toolkit";import{speak as vee}from"@wordpress/a11y";import{privateApis as _ee}from"@wordpress/route";var la=c(P(),1);Xi();var os=c($e(),1),BS=c(Ue(),1);et();Ko();ye();wt();var PV=c(Nt(),1);et();var yV=c(P(),1),wV=c(Nt(),1),vV=c(R(),1);import{privateApis as vZ}from"@wordpress/route";import{unlock as _Z}from"@spacepress-admin/admin-toolkit";var{createLink:SZ}=_Z(vZ);function RZ(e,t){return(0,vV.jsx)(wV.__experimentalItem,{as:"a",ref:t,...e})}var CZ=(0,yV.forwardRef)(RZ),kZ=SZ(CZ),Wh=kZ;var kV=c(P(),1);wt();Xi();var Gh=c(Nt(),1),EV=c($e(),1);et();wt();var _V=c(R(),1);function bS({badge:e}){return e==null||e===""?null:(0,_V.jsx)(J1,{children:String(e)})}var TV=c(se(),1);et();var $h={home:vc,dashboard:vc,page:_c,pages:_c,post:Ic,verse:Ic,book:Cc,docs:Cc,postContent:Cc,postList:Zg,list:Zg,listView:Mg,table:Qd,database:Qd,grid:wc,image:$s,media:$s,brush:Hi,calendar:Yv,design:Hi,settings:Kr,cog:Kr,gear:Kr,clock:sh,location:Dg,star:oh,person:Yg,mail:wg,people:ji,pin:W0,users:ji,plugins:Rc,postAuthor:Yg,comment:qr,comments:qr,commentContent:qr,envelope:wg,store:qs,commerce:qs,cart:qs,products:qs,globe:Yr,globals:Yr,shield:kc,starEmpty:oh,identity:kc,lock:V0,mapMarker:Dg,key:A0,tool:zi,tools:zi,chartBar:Bi,analytics:Bi,layout:O0,box:Gv,archive:_d,bell:kd,tag:c1,time:sh,category:ng,code:bg,file:Sg,wordpress:sp,styles:Ec,navigation:Hg,payment:Sc,paragraph:jg,"admin-home":vc,"admin-page":_c,"admin-post":Ic,"admin-media":$s,"admin-comments":qr,"admin-appearance":Hi,"admin-plugins":Rc,"admin-users":ji,"admin-tools":zi,"admin-settings":Kr,"admin-generic":Kr,"admin-site":Yr,"admin-site-alt3":Yr,"admin-network":Yr,"admin-customizer":Ec,"admin-links":Hg,"book-alt":Cc,"chart-bar":Bi,"chart-area":Bi,"chart-line":Bi,"chart-pie":Bi,"editor-code":bg,"editor-table":Qd,"grid-view":wc,"list-view":Mg,"media-document":Sg,"media-archive":_d,"shield-alt":kc,"wordpress-alt":sp,groups:ji,networking:Yr,"products-alt":qs,money:Sc,"money-alt":Sc,art:Hi,category_icon:ng};function SV(e){let t=e.trim();if(t){if(Object.hasOwn($h,t))return $h[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn($h,o))return $h[o]}}}var EZ={dashboard:vc,settings:Kr,"settings-general":Kr,"settings-users":ji,"settings-reading":jg,"settings-discussion":qr,"settings-plugins":Rc,"settings-tools":zi,"settings-deployments":_d,"settings-experiments":zi,page:_c,post:Ic,plugins:Rc,attachment:$s,media:$s,comment:qr,comments:qr,globals:Yr,tools:zi,users:ji,"users-identity":kc,classic:sp,finance:Sc};function RV(e){for(let[t,o]of Object.entries(EZ))e(t,{icon:o})}var wr=c(R(),1);function CV(e){return(0,kV.isValidElement)(e)&&(e.type===TV.SVG||e.type==="svg")}function xS(e){if(CV(e))return(0,wr.jsx)(Ke,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,wr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=SV(e);if(CV(t))return(0,wr.jsx)(Ke,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,wr.jsx)(Gh.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function qh(){return(0,wr.jsx)(Ke,{icon:(0,EV.isRTL)()?n0:s0})}function Zi({icon:e,badge:t,trailing:o,children:n}){return(0,wr.jsxs)(So,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[xS(e),(0,wr.jsx)(Gh.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,wr.jsx)(bS,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var Uc=c(R(),1);function Ip({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,Uc.jsx)(Zi,{icon:t,badge:n,children:o});return s?(0,Uc.jsxs)(PV.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:q("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,Uc.jsx)(Ke,{icon:Uv,size:20})]}):(0,Uc.jsx)(Wh,{to:r,className:q("spacepress-admin-sidebar-navigation-item",e),children:l})}ye();var IV=c(Nt(),1);var Yh=c(R(),1);function yS({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,Yh.jsx)(IV.__experimentalItem,{className:q("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,Yh.jsx)(Zi,{icon:o,badge:r,trailing:(0,Yh.jsx)(qh,{}),children:n})})}ye();var NV=c(P(),1);wt();var Wc=c(Nt(),1);et();var AV=c(Gr(),1),MV=c(Ue(),1);Ko();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var ti=c(R(),1),TZ=.2;function wS({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,MV.useSelect)(f=>f(ke).getMenuItems(),[]),d=(0,NV.useMemo)(()=>l.filter(f=>f.parent===t),[l,t]),p=(0,AV.useReducedMotion)();return(0,ti.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,ti.jsx)(Wc.__experimentalItem,{className:q("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,ti.jsx)(Zi,{icon:o,badge:r,trailing:(0,ti.jsx)(Ke,{icon:e0,className:q("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,ti.jsx)(Wc.__unstableAnimatePresence,{initial:!1,children:i&&(0,ti.jsx)(Wc.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:TZ,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((f,u)=>(0,ti.jsx)(Ip,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var Kh=c(R(),1);function vS({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,Kh.jsx)(Wh,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,Kh.jsx)(Zi,{icon:o,badge:r,trailing:(0,Kh.jsx)(qh,{}),children:n})})}wt();Xi();var $c=c(Nt(),1),Xh=c($e(),1);et();var DV=c(Gr(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var Ji=c(R(),1);import{useNavigate as PZ}from"@wordpress/route";var IZ=.3,OV=e=>({x:e==="forward"?100:-100,opacity:0}),NZ={initial:OV,animate:{x:0,opacity:1},exit:OV};function _S({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,navigationKey:i,onNavigate:s}){let l=(0,Xh.isRTL)()?Id:Ws,d=(0,DV.useReducedMotion)(),p=PZ(),f=async u=>{u.preventDefault(),await p({to:r?.to??""}),s({id:r?.id,direction:"backward"})};return(0,Ji.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,Ji.jsx)($c.__unstableAnimatePresence,{initial:!1,children:(0,Ji.jsxs)($c.__unstableMotion.div,{custom:n,variants:NZ,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:d?0:IZ,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,Ji.jsxs)(So,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,Ji.jsx)(ze,{icon:l,onClick:f,label:(0,Xh.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,Ji.jsx)($c.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},i)})})}wt();Xi();var LV=c(Nt(),1);et();var Np=c($e(),1),VV=c(xe(),1),FV=c(Ue(),1),HV=c(Zt(),1);Ko();import{Link as AZ}from"@wordpress/route";import{unlock as MZ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var qt=c(R(),1),{Menu:sa}=MZ(LV.privateApis);function OZ(){let{currentUser:e,logoutUrl:t}=(0,FV.useSelect)(i=>{let{getCurrentUser:s}=i(HV.store),{getDashboardContext:l}=i(ke);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,VV.useState)();return(0,qt.jsx)(ia.Provider,{delay:0,children:(0,qt.jsxs)(ia.Root,{children:[(0,qt.jsxs)(sa,{onOpenChange:()=>{},children:[(0,qt.jsx)(sa.TriggerButton,{render:(0,qt.jsx)(ia.Trigger,{"aria-label":(0,Np.__)("Account","spacepress-admin"),render:(0,qt.jsx)(go,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,qt.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,qt.jsx)(Ke,{size:22,icon:g0})})}),(0,qt.jsxs)(sa.Popover,{children:[(0,qt.jsx)(sa.Item,{render:(0,qt.jsx)(AZ,{to:"/profile"}),children:(0,qt.jsx)(sa.ItemLabel,{children:(0,Np.__)("Profile","spacepress-admin")})}),(0,qt.jsx)(sa.Item,{render:(0,qt.jsx)("a",{href:t}),children:(0,qt.jsx)(sa.ItemLabel,{children:(0,Np.__)("Log out","spacepress-admin")})})]})]}),(0,qt.jsx)(ia.Popup,{children:(0,Np.__)("Account","spacepress-admin")})]})})}var BV=OZ;ye();wt();var Jh=c(Ue(),1),es=c($e(),1),uF=c(Zt(),1),fF=c(zV(),1);et();var Yc=c(WV(),1),mF=c(Nh(),1),DS=c(Wb(),1);Dp();import{SiteIconLink as qZ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var vr=c(R(),1),YZ={displayShortcut:Yc.displayShortcut.primary("k"),ariaKeyShortcut:Yc.rawShortcut.primary("k"),label:Yc.shortcutAriaLabel.primary("k")};function KZ(){let{homeUrl:e,siteTitle:t}=(0,Jh.useSelect)(l=>{let{getEntityRecord:d}=l(uF.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,DS.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,Jh.useDispatch)(mF.store),n=(0,es.__)("Open command palette","spacepress-admin"),r=aa(),i,s;return r?r==="/"?(i={href:MS(e,r),"aria-label":(0,es.__)("Back to site","spacepress-admin")},s=(0,es.__)("\u2190 Back to site","spacepress-admin")):(i={href:MS(e,r),"aria-label":(0,es.sprintf)((0,es.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,DS.filterURLForDisplay)(e):"/"),(0,vr.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,vr.jsx)(qZ,{to:"/","aria-label":(0,es.__)("Go to the Dashboard","spacepress-admin")}),(0,vr.jsx)(lp,{...i,className:q("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,vr.jsxs)("span",{children:[(0,vr.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,fF.decodeEntities)(t)}),(0,vr.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,vr.jsx)(hn,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,vr.jsx)(ze,{variant:"minimal",tone:"neutral",icon:Gs,onClick:()=>o(),size:"compact",label:n,shortcut:YZ})})]})}var gF=KZ;var Lp=c(P(),1),xF=c(Ue(),1);Ko();import{useMatches as ZZ}from"@spacepress-admin/admin-toolkit";var hF=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},XZ=(e,t,o)=>{if(!o||o===e)return!1;let n=hF(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},Qh=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=hF(e),r=null,i=0;for(let s of t)s.to&&XZ(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Kc=(e,t)=>e?t.find(o=>o.id===e):void 0,LS=(e,t)=>{let o=Kc(Kc(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:LS(o.id,t)},bF=(e,t)=>{let o=Kc(Kc(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},VS=(e,t)=>{let o=Kc(e,t);if(o)return o.parent_type==="submenu"?o.id:VS(Kc(o.parent,t)?.id,t)};var JZ=(e,t)=>{if(e)return e.parent_type==="drilldown"?LS(e.id,t):VS(e.id,t)},FS=(e,t)=>{let o=Qh(e,t);return[JZ(o,t),bF(o?.id,t)]};function yF(){let e=ZZ(),t=(0,xF.useSelect)(l=>l(ke).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,Lp.useState)(()=>FS(o,t)[0]),[i,s]=(0,Lp.useState)(()=>FS(o,t)[1]);return(0,Lp.useEffect)(()=>{let[l,d]=FS(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}wt();var vF=c(Nt(),1);et();var ts=c($e(),1);import{Link as QZ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var jn=c(R(),1),eJ={info:I0,warning:Xv,star:i1,bell:kd},wF={primary:"solid",secondary:"outline",link:"minimal"},tJ={info:(0,ts.__)("Information","spacepress-admin"),warning:(0,ts.__)("Warning","spacepress-admin"),urgent:(0,ts.__)("Urgent","spacepress-admin"),error:(0,ts.__)("Error","spacepress-admin")},oJ={info:"info",warning:"warning",urgent:"error",error:"error"};function _F({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?eJ[e.icon]:void 0,o=e.action?.style&&wF[e.action.style]?wF[e.action.style]:"outline";return(0,jn.jsx)(vF.Notice,{status:oJ[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,jn.jsxs)(hn,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,jn.jsx)(Ke,{icon:t,size:24,"aria-label":(0,ts.sprintf)((0,ts.__)("%s notification","spacepress-admin"),tJ[e.severity]||e.severity)}),(0,jn.jsxs)(hn,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,jn.jsxs)(hn,{direction:"column",children:[(0,jn.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,jn.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,jn.jsx)(go,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,jn.jsx)(QZ,{to:e.action.url}),children:e.action.text})]})]})})}var SF=c(P(),1);Xi();var eb=c($e(),1),tb=c(Nt(),1),ca=c(R(),1);import{Page as nJ}from"@spacepress-admin/admin-toolkit";var ri=class extends SF.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,ca.jsx)(nJ,{title:(0,eb.__)("Something went wrong","spacepress-admin"),children:(0,ca.jsxs)(So,{direction:"column",gap:4,align:"flex-start",children:[(0,ca.jsx)("div",{style:{width:"100%"},children:(0,ca.jsx)(tb.Notice,{status:"error",isDismissible:!1,children:(0,eb.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,ca.jsx)(tb.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,eb.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var ob=c(P(),1);wt();var RF=c(Ue(),1),nb=c($e(),1),CF=c(Nt(),1);Ko();var Dt=c(R(),1);import{Link as rJ,useNavigate as iJ}from"@wordpress/route";import{unlock as sJ}from"@spacepress-admin/admin-toolkit";var{Menu:wn}=sJ(CF.privateApis);function kF(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function EF(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!kF(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function aJ(e){if(!(e.callback||!e.to))return kF(e)?(0,Dt.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,Dt.jsx)(rJ,{to:e.to})}function cJ(e,t){return(0,Dt.jsx)(wn.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:EF(e,t),children:e.label?(0,Dt.jsx)(wn.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function lJ(e,t){return(0,Dt.jsxs)(ob.default.Fragment,{children:[(0,Dt.jsx)(wn.Separator,{}),(0,Dt.jsxs)(wn.Group,{children:[e.label&&(0,Dt.jsx)(wn.GroupLabel,{children:e.label}),HS(e.children,t)]})]},`group-${e.id}`)}function dJ(e,t){return(0,Dt.jsxs)(wn,{children:[(0,Dt.jsx)(wn.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,Dt.jsx)(wn.ItemLabel,{children:e.label})}),(0,Dt.jsx)(wn.Popover,{children:HS(e.children,t)})]},`submenu-${e.id}`)}function HS(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?lJ({...o,children:n},t):dJ({...o,children:n},t):cJ(o,t)})}function pJ({icon:e,item:t}){let[o,n]=(0,ob.useState)(!1),r=EF(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,Dt.jsx)(ze,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,nb.sprintf)((0,nb.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:aJ(t)})}function uJ({parent:e,icon:t,label:o}){let n=(0,RF.useSelect)(s=>s(ke).getMetaMenuItems(e),[e]),r=n.length,i=iJ();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,Dt.jsx)(pJ,{icon:t,item:n[0]}):(0,Dt.jsxs)(wn,{children:[(0,Dt.jsx)(wn.TriggerButton,{render:(0,Dt.jsx)(ze,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,Dt.jsx)(wn.Popover,{className:"spacepress-admin-site-hub_help-menu",children:HS(n,i)})]})}var TF=uJ;var kt=c(R(),1),PF=["home","content","commerce","data","site","extensions"],IF={content:(0,os.__)("Content","spacepress-admin"),commerce:(0,os.__)("Commerce","spacepress-admin"),data:(0,os.__)("Data","spacepress-admin"),site:(0,os.__)("Manage","spacepress-admin"),extensions:(0,os.__)("Extensions","spacepress-admin"),system:(0,os.__)("System","spacepress-admin")};function fJ(e,t){return t||(e in IF?IF[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function mJ(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:fJ(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!PF.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...PF,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function gJ(){let e=(0,BS.useSelect)(m=>m(ke).getCurrentNudge(),[]),[t,o]=(0,la.useState)(),[n,r,i,s]=yF(),l=(0,BS.useSelect)(m=>m(ke).getMenuItems(),[]),d=(0,la.useMemo)(()=>l.find(m=>m.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",f=({id:m,direction:x})=>{o(x),r(m)},u=m=>{s(i===m?void 0:m)},g=(0,la.useMemo)(()=>l.filter(m=>m.parent===n),[l,n]),h=(0,la.useMemo)(()=>d?.parent!==void 0?l.find(({id:m})=>m===d.parent):l[0],[d,l]),b=m=>m.parent_type==="dropdown"?(0,kt.jsx)(wS,{id:m.id,className:"spacepress-admin-sidebar-navigation-item",icon:m.icon,badge:m.badge,isExpanded:i===m.id,onToggle:()=>u(m.id),children:m.label},m.id):m.parent_type==="drilldown"?(0,kt.jsx)(yS,{id:m.id,icon:m.icon,badge:m.badge,onNavigate:f,children:m.label},m.id):m.parent_type==="submenu"?(0,kt.jsx)(vS,{id:m.id,to:m.to,icon:m.icon,badge:m.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:m.label},m.id):(0,kt.jsx)(Ip,{to:m.to,icon:m.icon,badge:m.badge,children:m.label},m.id),v=(0,la.useMemo)(()=>d?null:mJ(g),[d,g]);return(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,kt.jsx)(gF,{}),(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,kt.jsx)(_S,{isRoot:!d,title:d?d.label:"",backMenuItem:h,animationDirection:t,navigationKey:p,onNavigate:f,content:v?(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:v.map(m=>(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":m.key,children:[m.label&&(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:m.label}),(0,kt.jsx)("div",{role:"list",children:m.items.map(b)})]},m.key))}):(0,kt.jsx)("div",{role:"list",children:g.map(b)})})}),e&&(0,kt.jsx)(ri,{children:(0,kt.jsx)(_F,{nudge:e})}),(0,kt.jsx)(So,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,kt.jsxs)(So,{direction:"row",align:"center",justify:"space-between",children:[(0,kt.jsx)(BV,{}),(0,kt.jsx)(So,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,kt.jsx)(TF,{parent:"wp-logo",icon:Bd,label:(0,os.__)("Help","spacepress-admin")})})]})})]})}var jS=gJ;var da=c(Nh(),1),pa=c(xe(),1),Xc=c($e(),1);WS();var ib=c(Ue(),1);import{useNavigate as bJ}from"@wordpress/route";Ko();function xJ(){let e=bJ(),t=(0,ib.useSelect)(n=>n(ke).getMenuItems(),[]);return{commands:(0,pa.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,Xc._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,Xc.sprintf)((0,Xc.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:xS(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,f=p?p.to:l.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),d()}}))},[t,e])}}function MF(){return(0,da.useCommandLoader)({name:"spacepress-admin/navigate",hook:xJ}),null}function OF(){let e=(0,ib.useRegistry)(),t=rb(),o=(0,pa.useRef)(!1);(0,pa.useLayoutEffect)(()=>AF(()=>{o.current=!0,e.dispatch(da.store).open()}),[e]),(0,pa.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(da.store).isOpen()?o.current||(e.dispatch(da.store).close(),Vp("palette")):o.current=!1},da.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='691136f520']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","691136f520"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
`)),document.head.appendChild(e)}var sb=c(Ue(),1),DF="core",$S=!1;async function GS(){if(!$S){$S=!0;try{await(0,sb.resolveSelect)(DF).getPostTypes({per_page:-1})}catch{$S=!1}}}function yJ(){try{let t=(0,sb.select)(DF)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var wJ=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function vJ(e,t){let o=t.filter(n=>n.slug!=="product");return wJ.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function _J(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function SJ(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=_J(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function qS(e,t){try{let o=yJ(),n=e.flatMap(i=>vJ(i.path,o));return{menuItems:SJ(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Ko();var YS=c(xe(),1);ni();var LF=c(Ue(),1),VF=c(Zt(),1);import{useEntityValidity as RJ}from"@spacepress-admin/admin-toolkit";function ab(){let{isEntityValid:e,documentChanges:t}=RJ(),o=(0,LF.useSelect)(i=>i(VF.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function KS(){let{isDirty:e}=ab();return(0,YS.useEffect)(()=>{oF(e)},[e]),(0,YS.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Zc=c(P(),1);import{unlock as CJ}from"@spacepress-admin/admin-toolkit";import{privateApis as kJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var XS=c(R(),1),{useRouterState:EJ}=CJ(kJ),TJ=150;function ZS(){let{isLoading:e,isTransitioning:t}=EJ({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,Zc.useState)(0),[r,i]=(0,Zc.useState)(!1);return(0,Zc.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},TJ);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Zc.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,XS.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,XS.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}ni();wt();Xi();var JS=c(Zt(),1),ua=c(Ue(),1),HF=c(Fp(),1),zn=c($e(),1);et();var BF=c(vp(),1),ii=c(P(),1);import{errorMessage as PJ,getNoticeFromSettledResults as IJ,saveDirtyEntitiesSettled as NJ,useBlocker as AJ,useRouter as MJ}from"@spacepress-admin/admin-toolkit";var vn=c(R(),1),OJ={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function QS(){let e=MJ(),t=(0,ua.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=ab(),{clearEntityRecordEdits:s}=(0,ua.useDispatch)(JS.store),{createErrorNotice:l}=(0,ua.useDispatch)(BF.store),d=(0,ua.useSelect)(k=>i.some(E=>k(JS.store).isSavingEntityRecord(E.kind,E.name,E.key)),[i]),[p,f]=(0,ii.useState)(!1),u=(0,ii.useRef)(!1),g=(0,ii.useRef)(!1),h=(0,ii.useRef)(i),b=(0,ii.useRef)(n);b.current=n;let v=p||d||!!r?.saving,m=AJ({shouldBlockFn:({current:k,next:E})=>b.current&&k.pathname!==E.pathname,withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,ii.useEffect)(()=>e.subscribe("onResolved",()=>{if(g.current){for(let k of h.current)k.key!==void 0&&s(k.kind,k.name,k.key);g.current=!1,h.current=[]}}),[s,e]);let x=o?(0,zn.__)("Save changes before leaving?","spacepress-admin"):(0,zn.__)("Fix errors before leaving?","spacepress-admin"),y=o?(0,zn.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,zn.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),C=(0,zn.__)("Discard changes","spacepress-admin"),w=o?(0,zn.__)("Save changes","spacepress-admin"):(0,zn.__)("Continue editing","spacepress-admin"),_=k=>void l(k,{...OJ,icon:(0,vn.jsx)(Ke,{icon:y0})}),S=()=>{g.current=!1,h.current=[],m.reset?.()};return m.status==="blocked"?(0,vn.jsx)(Jr.Root,{open:!0,title:x,onOpenChange:k=>{k||S()},children:(0,vn.jsxs)(Jr.Popup,{children:[(0,vn.jsxs)(Jr.Header,{children:[(0,vn.jsx)(Jr.Heading,{}),(0,vn.jsx)(Jr.CloseIcon,{})]}),(0,vn.jsx)("p",{children:y}),(0,vn.jsxs)(Jr.Footer,{children:[(0,vn.jsx)(go,{variant:"minimal",tone:"neutral",disabled:v,onClick:()=>{g.current=!0,h.current=[...i],(0,HF.doAction)("spAdmin.unsavedChangesDiscarded"),m.proceed()},children:C}),(0,vn.jsx)(go,{loading:o&&v,disabled:v,loadingAnnouncement:(0,zn.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){S();return}if(!u.current){u.current=!0,f(!0),g.current=!1,h.current=[];try{let k=await NJ({registry:t,dirtyEntityRecords:i});if(r?.dirty&&k.push(...await Promise.allSettled([r.save()])),k.every(N=>N.status==="fulfilled")){m.proceed();return}let E=IJ({results:k,messages:{error:(0,zn.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});E.kind==="error"&&_(E.message)}catch(k){_(PJ(k,(0,zn.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:w})]})]})}):null}var De=c(R(),1),See=(0,Et.lazy)(()=>import("@spacepress-admin/ai-agent")),Ree=(0,Et.lazy)(()=>Promise.resolve().then(()=>(JB(),ZB))),{Outlet:OR,useLoaderData:nj}=xee(_ee),Cee=.2,pl=(0,Et.createContext)("");function kee(e){let t=(0,Et.useRef)(!1),o=DR({select:g=>g.location.pathname}),n=nj({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=wee(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,Gn.useSelect)(g=>({labels:!l&&i?g(ej.store).getPostType(i)?.labels:void 0,menuItems:g(ke).getMenuItems()}),[l,i]),{fullTitle:f,leafTitle:u}=(0,Et.useMemo)(()=>{let g=l;!g&&i&&(g=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let h=Qh(o,p);if(g){let v=h?.label&&h.to!=="/"&&h.label!==g?h.label:void 0;return{fullTitle:QB(g,v,s),leafTitle:g}}if(!h?.label)return{fullTitle:void 0,leafTitle:void 0};let b=h.parent?p.find(v=>v.id===h.parent)?.label:void 0;return{fullTitle:QB(h.label,b,s),leafTitle:h.label}},[o,l,i,d,p,s]);(0,Et.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,Et.useEffect)(()=>{u&&tF(u)},[u]),(0,Et.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&vee(u,"assertive")},[u])}function Eee(){let e=(0,Gn.useSelect)(m=>m(ke).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=hee(),o=(0,Fb.useViewportMatch)("medium","<"),[n,r]=(0,Et.useState)(!1),i=(0,Nr.__unstableUseNavigateRegions)(),s=(0,Fb.useReducedMotion)(),l=DR({select:m=>String(m.matches.at(-1)?.routeId??"")}),d=DR({select:m=>m.location.pathname});kee(l),MF(),OF();let{createErrorNotice:p}=(0,Gn.useDispatch)(Hb.store);function f(m){p((0,dl.sprintf)((0,dl.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),m))}let{canvas:u}=nj({from:l})??{};(0,Et.useEffect)(()=>{r(!1)},[d,o]);let g=Bn(),h=u?.isPreview&&o&&!g;(0,Et.useEffect)(()=>{eF(d)},[d]),(0,Et.useEffect)(()=>{if(!e)return;let m=!0,x;return GS(),import("@spacepress-admin/ai-agent").then(({store:y})=>{m&&(x=y,(0,Gn.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>qS((0,Gn.select)(ke).getRoutes(),(0,Gn.select)(ke).getMenuItems())}))}).catch(()=>{}),()=>{m=!1,x&&(0,Gn.dispatch)(x).removeContextEntry("sitemap")}},[e]);let b=(0,De.jsx)(ze,{variant:"minimal",tone:"neutral",icon:H0,onClick:()=>r(!0),label:(0,dl.__)("Open sidebar","spacepress-admin"),size:"compact"}),v={type:"tween",duration:s?0:Cee,ease:"easeOut"};return(0,De.jsx)(Nr.SlotFillProvider,{children:(0,De.jsxs)(yee,{children:[(0,De.jsxs)(Vb.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,De.jsx)(ZS,{}),(0,De.jsxs)(Vb.ThemeProvider,{color:t.sidebar,children:[o&&!g&&(0,De.jsx)(bee.SidebarToggleFill,{children:b}),(0,De.jsx)(KS,{}),(0,De.jsx)(QS,{}),(0,De.jsx)(tj.CommandMenu,{}),(0,De.jsx)(Hb.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,De.jsx)("div",{...i,ref:i.ref,className:q("spacepress-admin-layout",i.className,{"is-embedded":g,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,De.jsx)(Nr.__unstableAnimatePresence,{children:o&&n&&(0,De.jsx)(Nr.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:v,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:m=>{m.key==="Escape"&&r(!1)}})}),(0,De.jsx)(Nr.__unstableAnimatePresence,{children:o&&n&&!g&&(0,De.jsx)(Nr.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:v,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,De.jsx)(jS,{})})}),!o&&!g&&(0,De.jsx)(gee,{ariaLabel:(0,dl.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,De.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,De.jsx)(jS,{})})}),(0,De.jsx)(pl.Provider,{value:"base",children:(0,De.jsx)(OR,{})}),(0,De.jsx)(pl.Provider,{value:"stage",children:(0,De.jsx)(OR,{})}),(0,De.jsx)(pl.Provider,{value:"inspector",children:(0,De.jsx)(OR,{})}),u&&(0,De.jsx)(Vb.ThemeProvider,{color:t.app,children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[h&&(0,De.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,De.jsx)("div",{className:q("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":h}),children:(0,De.jsx)(ri,{children:(0,De.jsx)(Et.Suspense,{fallback:null,children:(0,De.jsx)(Ree,{currentRouteId:l})})})})]})})]})})]})]}),(0,De.jsx)(oj.PluginArea,{onError:f}),e&&(0,De.jsx)(ri,{children:(0,De.jsx)(Et.Suspense,{fallback:null,children:(0,De.jsx)(See,{})})})]})})}var LR=Eee;TR();MR();function rj(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Mp();ni();Dp();var Zo=c(R(),1),{createRootRoute:Aee,createRoute:ij,createRouter:Mee,createLazyRoute:Oee,createBrowserHistory:dj,useLoaderData:Dee,parseHref:pj}=Nee(Tee),ul=e=>import(e);function BR({children:e,wrapperClassname:t}){let{themeColorSettings:o}=Iee();return(0,Zo.jsx)(cj.ThemeProvider,{color:o.app,children:(0,Zo.jsx)("div",{className:q("spacepress-admin-layout__surface",t),children:(0,Zo.jsx)(ri,{children:e})})})}function Lee(){let e=(0,jR.useContext)(pl);if(!e)return(0,Zo.jsx)(LR,{});if(e==="stage")return(0,Zo.jsx)(BR,{wrapperClassname:"is-stage",children:(0,Zo.jsx)(Pee,{children:(0,Zo.jsx)(Kp,{children:(0,Zo.jsx)("h1",{children:(0,lj.__)("Route not found","spacepress-admin")})})})})}var VR=Aee({component:LR,loader:async()=>{await Promise.all([(0,FR.resolveSelect)(HR.store).getEntityRecord("root","__unstableBase"),(0,FR.resolveSelect)(HR.store).getCurrentUser()])}});function sj(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=Xp(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function Vee(e,t){return function(){let{inspector:n}=Dee({from:e})??{};switch((0,jR.useContext)(pl)){case"inspector":return t.inspector&&n?(0,Zo.jsx)(BR,{wrapperClassname:"is-inspector",children:(0,Zo.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,Zo.jsx)(BR,{wrapperClassname:"is-stage",children:(0,Zo.jsx)(t.stage,{})}):null}return null}}var aj=({search:e})=>({search:e});function Fee(e,t,o){return o?e.lazy(()=>ul(o).then(n=>Oee(t)({component:Vee(t,n)}))):e}var Hee=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?ij({getParentRoute:()=>VR,loaderDeps:aj,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await ul(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await ul(n);if(s)return sj({...o,...s})(i)}}):ij({getParentRoute:()=>VR,loaderDeps:aj,path:o.path,loader:sj(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return Fee(r,o.path,o.content_module)});return VR.addChildren(t)};function uj(e){let t=aa();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),Gc(o)}function Bee(e){return dj({parseLocation:()=>{let t=new URL(window.location.href),o=OS(TS(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return pj(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of ES())n.set(r,i);return uj(`${window.location.pathname}?${n}`)}})}function jee(){let e=Bn();return dj({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=OS(e?TS(t):t);return pj(o,window.history.state)},createHref:e?QV:uj})}function zee(e){if(!aa())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,Zh(i),s),e.replace=(r,i,s)=>n(r,Zh(i),s),e}var fj=(e=[])=>{let t=Hee(e),{mountPath:o}=Ap(),n=rj(window.location.pathname,o)==="browser"?jee():Bee(o),r=zee(n);return Mee({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:Lee,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Mp();ni();Dp();Ko();var mj=c(Ue(),1);Ko();var hj=c(R(),1);function gj(){let t=(0,mj.useSelect)(r=>r(ke).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,hj.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var fl=c(R(),1),{RouterProvider:$ee}=Wee(Uee);xj.default.use(QR);function Gee(){let e=(0,Jo.useSelect)(o=>o(ke).getRoutes(),[]),t=(0,Bb.useMemo)(()=>fj(e),[e]);return(0,fl.jsx)($ee,{router:t})}async function qee(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};sF(l),nF(l),pF(l),e=await Promise.all(e.map(async p=>{if(p.route_module&&p.before_load){let{route:f}=await ul(p.route_module);return{...p,...f}}return p})),e.forEach((0,Jo.dispatch)(ke).registerRoute),t.forEach(p=>{(0,Jo.dispatch)(ke).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,Jo.dispatch)(ke).registerSiteHubHelpMenuItem(p.id,p)}),RV((0,Jo.dispatch)(ke).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let f=await ul(p);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${p}:`,f)}})),r?.dashboard_widget_types&&(0,Jo.dispatch)(ke).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Jo.dispatch)(ke).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Jo.dispatch)(ke).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,bj.createRoot)(s);return d.render((0,fl.jsxs)(Bb.StrictMode,{children:[(0,fl.jsx)(Gee,{}),(0,fl.jsx)(gj,{})]})),()=>{d.unmount();for(let p of e)(0,Jo.dispatch)(ke).unregisterRoute(p.path);for(let p of t)(0,Jo.dispatch)(ke).unregisterMenuItem(p.id);for(let p of o)(0,Jo.dispatch)(ke).unregisterSiteHubHelpMenuItem(p.id)}}var Yee=qee;var Ar=c(Ue(),1);Ko();function Kee(e,t){(0,Ar.dispatch)(ke).updateMenuItem(e,t)}function Xee(e){(0,Ar.dispatch)(ke).unregisterSiteHubHelpMenuItem(e)}function Zee(e){(0,Ar.dispatch)(ke).setNudges(e)}function Jee(e){(0,Ar.dispatch)(ke).registerDashboardNotice(e)}function Qee(e){(0,Ar.dispatch)(ke).unregisterDashboardNotice(e)}function ete(e,t){(0,Ar.dispatch)(ke).updateDashboardNotice(e,t)}function tte(e){(0,Ar.dispatch)(ke).registerModal(e)}function ote(e){(0,Ar.dispatch)(ke).unregisterModal(e)}function nte(e){(0,Ar.dispatch)(ke).setDashboardContext(e)}Ko();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Mp();ni();export{qS as buildSitemapData,Yee as init,Bn as isEmbedded,GS as preloadSitemapData,Jee as registerDashboardNotice,tte as registerModal,nte as setDashboardContext,Zee as setNudges,Ap as siteConfig,ke as store,Qee as unregisterDashboardNotice,ote as unregisterModal,Xee as unregisterSiteHubHelpMenuItem,ete as updateDashboardNotice,Kee as updateMenuItem};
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
