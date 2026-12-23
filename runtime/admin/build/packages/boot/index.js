import '__i18n__';
var Vj=Object.create;var Jb=Object.defineProperty;var Fj=Object.getOwnPropertyDescriptor;var Hj=Object.getOwnPropertyNames;var Bj=Object.getPrototypeOf,jj=Object.prototype.hasOwnProperty;var a=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ze=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),yt=(e,t)=>{for(var o in t)Jb(e,o,{get:t[o],enumerable:!0})},zj=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Hj(t))!jj.call(e,r)&&r!==o&&Jb(e,r,{get:()=>t[r],enumerable:!(n=Fj(t,r))||n.enumerable});return e};var c=(e,t,o)=>(o=e!=null?Vj(Bj(e)):{},zj(t||!e||!e.__esModule?Jb(o,"default",{value:e,enumerable:!0}):o,e));var Zn=Ze((kte,eC)=>{"use strict";eC.exports=window.ReactDOM});var oC=Ze(Qb=>{"use strict";var tC=Zn();Qb.createRoot=tC.createRoot,Qb.hydrateRoot=tC.hydrateRoot;var Ete});var yl=Ze((Pte,nC)=>{"use strict";nC.exports=window.wp.apiFetch});var Jt=Ze((Ite,rC)=>{"use strict";rC.exports=window.wp.coreData});var Be=Ze((Nte,iC)=>{"use strict";iC.exports=window.wp.data});var ex=Ze((Ate,sC)=>{"use strict";sC.exports=window.wp.url});function ru(e){return e!=="attachment"&&!e.startsWith("wp_")}var tx=a(()=>{"use strict"});var P=Ze((Lte,pC)=>{"use strict";pC.exports=window.React});var Ca=Ze((Vte,uC)=>{"use strict";uC.exports=window.wp.theme});function fC(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=fC(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function Uj(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=fC(e))&&(n&&(n+=" "),n+=t);return n}var G,we=a(()=>{"use strict";G=Uj});var $e=Ze((Hte,mC)=>{"use strict";mC.exports=window.wp.i18n});function Ye(e,t){let o=hC.useRef(gC);return o.current===gC&&(o.current=e(t)),o}var hC,gC,so=a(()=>{"use strict";"use client";hC=c(P(),1),gC={}});function Eo(e,t,o,n){let r=Ye(xC).current;return Wj(r,e,t,o,n)&&yC(r,[e,t,o,n]),r.callback}function bC(e){let t=Ye(xC).current;return $j(t,e)&&yC(t,e),t.callback}function xC(){return{callback:null,cleanup:null,refs:[]}}function Wj(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function $j(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function yC(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var gs=a(()=>{"use strict";so()});function ka(e){return Gj>=e}var wC,Gj,iu=a(()=>{"use strict";wC=c(P(),1),Gj=parseInt(wC.version,10)});function ox(e){if(!vC.isValidElement(e))return null;let t=e,o=t.props;return(ka(19)?o?.ref:t.ref)??null}var vC,_C=a(()=>{"use strict";vC=c(P(),1);iu()});function wl(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var nx=a(()=>{"use strict"});function Le(){}var tn,Ve,bt=a(()=>{"use strict";tn=Object.freeze([]),Ve=Object.freeze({})});function SC(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var RC=a(()=>{"use strict"});function CC(e,t){return typeof e=="function"?e(t):e}var kC=a(()=>{"use strict"});function EC(e,t){return typeof e=="function"?e(t):e}var TC=a(()=>{"use strict"});function ot(e,t,o,n,r){if(!o&&!n&&!r&&!e)return su(t);let i=su(e);return t&&(i=vl(i,t)),o&&(i=vl(i,o)),n&&(i=vl(i,n)),r&&(i=vl(i,r)),i}function IC(e){if(e.length===0)return PC;if(e.length===1)return su(e[0]);let t=su(e[0]);for(let o=1;o<e.length;o+=1)t=vl(t,e[o]);return t}function su(e){return AC(e)?{...e(PC)}:qj(e)}function vl(e,t){return AC(t)?t(e):Yj(e,t)}function qj(e){let t={...e};for(let o in t){let n=t[o];NC(o,n)&&(t[o]=MC(n))}return t}function Yj(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=wl(e.style,n);break}case"className":{e[o]=rx(e.className,n);break}default:NC(o,n)?e[o]=Kj(e[o],n):e[o]=n}}return e}function NC(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function AC(e){return typeof e=="function"}function Kj(e,t){return t?e?(...o)=>{let n=o[0];if(OC(n)){let i=n;_l(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:MC(t):e}function MC(e){return e&&((...t)=>{let o=t[0];return OC(o)&&_l(o),e(...t)})}function _l(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function rx(e,t){return t?e?t+" "+e:t:e}function OC(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var PC,DC=a(()=>{"use strict";nx();PC={}});var wi=a(()=>{"use strict";DC()});function se(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=Qj(n));let r=Xj(t,o,n);if(o.enabled===!1)return null;let i=o.state??Ve;return ez(e,n,r,i)}function Xj(e,t,o){let{className:n,style:r}=e,{state:i=Ve,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,u=p?CC(n,i):void 0,f=p?EC(r,i):void 0,m=p?SC(i,d):Ve,h=p&&l?Zj(l):void 0,b=p?wl(m,h)??{}:Ve;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=bC([b.ref,ox(o),...s]):b.ref=Eo(b.ref,ox(o),s):Eo(null,null)),p?(u!==void 0&&(b.className=rx(b.className,u)),f!==void 0&&(b.style=wl(b.style,f)),b):Ve}function Zj(e){return Array.isArray(e)?IC(e):ot(void 0,e)}function Qj(e){if(e?.$$typeof!==Jj)return e;let t=vi.Children.toArray(e)[0];return vi.isValidElement(t)?t:e}function ez(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=ot(o,t.props);return r.ref=o.ref,vi.cloneElement(t,r)}return tz(e,o)}function tz(e,t){return e==="button"?(0,ix.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,ix.createElement)("img",{alt:"",...t,key:t.key}):vi.createElement(e,t)}var vi,ix,Jj,Me=a(()=>{"use strict";vi=c(P(),1);gs();_C();nx();bt();RC();kC();TC();wi();ix=c(P(),1);Jj=Symbol.for("react.lazy")});function oz(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var nz,je,Ft=a(()=>{"use strict";nz=oz("https://base-ui.com/production-error","Base UI"),je=nz});var S=Ze((poe,LC)=>{"use strict";LC.exports=window.ReactJSXRuntime});var rz,Sl,sx=a(()=>{"use strict";rz=c(P(),1),Sl={...rz}});function q(e){let t=Ye(sz).current;return t.next=e,iz(t.effect),t.trampoline}function sz(){let e={next:void 0,callback:az,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function az(){}var ax,iz,Ge=a(()=>{"use strict";"use client";sx();so();ax=Sl.useInsertionEffect,iz=ax&&ax!==Sl.useLayoutEffect?ax:e=>e()});var VC,cz,j,Ce=a(()=>{"use strict";"use client";VC=c(P(),1),cz=()=>{},j=typeof document<"u"?VC.useLayoutEffect:cz});function Ea(e){FC.useEffect(e,tn)}var FC,au=a(()=>{"use strict";"use client";FC=c(P(),1);bt()});function xo(){let e=Ye(on.create).current;return Ea(e.disposeEffect),e}var cu,voe,cx,lu,on,Jn=a(()=>{"use strict";"use client";so();au();cu=null,voe=globalThis.requestAnimationFrame,cx=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},lu=new cx,on=class e{static create(){return new e}static request(t){return lu.request(t)}static cancel(t){return lu.cancel(t)}currentId=cu;request(t){this.cancel(),this.currentId=lu.request(()=>{this.currentId=cu,t()})}cancel=()=>{this.currentId!==cu&&(lu.cancel(this.currentId),this.currentId=cu)};disposeEffect=()=>this.cancel}});function In(e){return e==null?e:"current"in e?e.current:e}var lx=a(()=>{"use strict"});function dx(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var HC=a(()=>{"use strict"});var Pe={};yt(Pe,{endingStyle:()=>Rl,startingStyle:()=>hs});var hs,Rl,du=a(()=>{"use strict";hs="data-starting-style",Rl="data-ending-style"});function lz(e){if(!pu){let t=[];pu=t,queueMicrotask(()=>{pu=null,px.flushSync(()=>{for(let o of t)o()})})}pu.push(e)}function Ta(e,t=!1,o=!1){let n=xo();return q((r,i=null)=>{n.cancel();let s=In(e);if(s==null)return;let l=s,d=()=>{if(!o){px.flushSync(r);return}lz(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(dx(l).map(u=>u.finished.then(Le))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(dx(l).some(f=>f.pending||f.playState!=="finished")){p();return}d()})}if(t){let u=hs;if(!l.hasAttribute(u)){n.request(p);return}let f=new MutationObserver(()=>{l.hasAttribute(u)||(f.disconnect(),p())});f.observe(l,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}n.request(p)})}var px,pu,uu=a(()=>{"use strict";"use client";px=c(Zn(),1);Jn();Ge();bt();lx();HC();du();pu=null});function To(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=q(i),l=Ta(n,o,r);BC.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var BC,_i=a(()=>{"use strict";"use client";BC=c(P(),1);Ge();uu()});var dz,pz,Po,It=a(()=>{"use strict";du();dz={[hs]:""},pz={[Rl]:""},Po={transitionStatus(e){return e==="starting"?dz:e==="ending"?pz:null}}});function Qn(e,t=!1,o=!1,n=!1){let[r,i]=ux.useState(e&&t?"idle":void 0),[s,l]=ux.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),j(()=>{if(!e&&s&&r!=="ending"&&o){let d=on.request(()=>{i("ending")});return()=>{on.cancel(d)}}},[e,s,r,o]),j(()=>{if(!e||t||r===void 0)return;let d=on.request(()=>{i(void 0)});return()=>{on.cancel(d)}},[t,e,r]),j(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=on.request(()=>{i("idle")});return()=>{on.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var ux,Pa=a(()=>{"use strict";"use client";ux=c(P(),1);Ce();Jn()});var Ia=a(()=>{"use strict";bt()});function nt(){let e=Ye(yo.create).current;return Ea(e.disposeEffect),e}var Cl,yo,ao=a(()=>{"use strict";"use client";so();au();Cl=0,yo=class e{static create(){return new e}currentId=Cl;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Cl,o()},t)}isStarted(){return this.currentId!==Cl}clear=()=>{this.currentId!==Cl&&(clearTimeout(this.currentId),this.currentId=Cl)};disposeEffect=()=>this.clear}});var jC=a(()=>{"use strict"});var Woe,$oe,zC=a(()=>{"use strict";It();Woe=Pe.startingStyle,$oe=Pe.endingStyle});var UC=a(()=>{"use strict";jC();zC()});var ye=Ze((qoe,WC)=>{"use strict";WC.exports=window.wp.element});function mx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&gz(document)),e.__wpStyleRuntime}function mz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${fx}]`))if(o.getAttribute(fx)===t)return!0;return!1}function $C(e,t,o){if(!e.head)return;let n=mx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(mz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(fx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function gz(e){let t=mx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)$C(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function hz(e,t){let o=mx();o.styles.set(e,t);for(let n of o.documents.keys())$C(n,e,t)}var fx,co,Lr=a(()=>{"use strict";fx="data-wp-hash";typeof process>"u",hz("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");co={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function hx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&xz(document)),e.__wpStyleRuntime}function bz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${gx}]`))if(o.getAttribute(gx)===t)return!0;return!1}function GC(e,t,o){if(!e.head)return;let n=hx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(bz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(gx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function xz(e){let t=hx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)GC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function yz(e,t){let o=hx();o.styles.set(e,t);for(let n of o.documents.keys())GC(n,e,t)}var gx,Ht,er=a(()=>{"use strict";gx="data-wp-hash";typeof process>"u",yz("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');Ht={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function xs({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=bs.useRef(e!==void 0),[i,s]=bs.useState(()=>t),l=r&&e!==void 0?e:i,d=bs.useCallback(p=>{r||s(p)},[]);return[l,d]}var bs,fu=a(()=>{"use strict";"use client";bs=c(P(),1)});function qC(){return mu.useContext(bx)}var mu,bx,xx=a(()=>{"use strict";"use client";mu=c(P(),1),bx=mu.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function gu(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=q(r),[,s]=Vr.useState(0),l=Ye(vz).current,d=Ye(wz).current,p=Vr.useRef(0),u=Vr.useRef(!0),f=Vr.useRef(null),m=Vr.useRef(null),h=q(()=>{u.current||(u.current=!0,s(_=>_+1))}),b=q((_,R)=>{d.set(_,R),h()}),v=q(_=>{d.delete(_),h()}),g=q(_=>{let R=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(k=>{R.set(k.element,{...k.registration.metadata??{},index:k.index}),o.current[k.index]=k.element,n&&(n.current[k.index]=k.registration.label!==void 0?k.registration.label:k.registration.textRef?.current?.textContent??k.element.textContent)}),p.current=o.current.length,R});function y(_){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||_.length<2)return;let R=new MutationObserver(E=>{if(!Rz(E))return;let N=null;for(let M of _)if(M.isConnected){if(N&&KC(N,M)>0){R.disconnect(),h();return}N=M}});m.current=R;let k=new Set;for(let E=1;E<_.length;E+=1){let N=Sz(_[E-1],_[E]);N&&k.add(N)}k.forEach(E=>R.observe(E,{childList:!0}))}let x=q(()=>{let[_,R]=_z(d),k=g(_),E=f.current,N=!E||E.length!==_.length||_.some((M,O)=>{let U=E[O];return M.index!==U.index||M.element!==U.element||M.registration.index!==U.registration.index||M.registration.metadata!==U.registration.metadata});y(R),f.current=_,u.current=!1,N&&(l.forEach(M=>M(k)),i(k))});j(()=>(!u.current&&f.current&&g(f.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,g]),j(()=>{u.current&&x()}),j(()=>()=>{m.current?.disconnect(),u.current=!0},[]);let C=q(_=>(l.add(_),()=>{l.delete(_)})),w=Vr.useMemo(()=>({register:b,unregister:v,subscribeMapChange:C,nextIndexRef:p}),[b,v,C,p]);return(0,YC.jsx)(bx.Provider,{value:w,children:t})}function wz(){return new Map}function vz(){return new Set}function _z(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>KC(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function Sz(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function Rz(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function KC(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Vr,YC,yx=a(()=>{"use strict";"use client";Vr=c(P(),1);so();Ge();Ce();xx();YC=c(S(),1)});function bu(){let[,e]=hu.useState({});return hu.useCallback(()=>{e({})},[])}var hu,wx=a(()=>{"use strict";"use client";hu=c(P(),1)});function Cz(e,t="mui"){let o=xu.useRef(void 0),n=bu(),r=e??o.current;return xu.useEffect(()=>{o.current==null&&(XC+=1,o.current=`${t}-${XC}`,e==null&&n())},[e,t,n]),r}function Si(e,t){if(ZC!==void 0){let o=ZC();return e??(t?`${t}-${o}`:o)}return Cz(e,t)}var xu,XC,ZC,kl=a(()=>{"use strict";"use client";xu=c(P(),1);sx();wx();XC=0;ZC=Sl.useId});function at(e){return Si(e,"base-ui")}var Io=a(()=>{"use strict";"use client";kl()});function ue(e,t,o,n){let r=!1,i=!1,s=n??Ve;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ut=a(()=>{"use strict";bt()});var te={};yt(te,{cancelOpen:()=>eU,chipRemovePress:()=>Dz,clearPress:()=>Oz,closePress:()=>Az,closeWatcher:()=>Gz,decrementPress:()=>Fz,disabled:()=>oU,drag:()=>Xz,escapeKey:()=>$z,focusOut:()=>Wz,imperativeAction:()=>iU,incrementPress:()=>Vz,initial:()=>rU,inputBlur:()=>jz,inputChange:()=>Hz,inputClear:()=>Bz,inputPaste:()=>zz,inputPress:()=>Uz,itemPress:()=>Nz,keyboard:()=>Yz,linkPress:()=>Mz,listNavigation:()=>qz,missing:()=>nU,none:()=>kz,outsidePress:()=>Iz,pointer:()=>Kz,popupClose:()=>Qz,scrub:()=>Jz,siblingOpen:()=>tU,swipe:()=>sU,trackPress:()=>Lz,triggerFocus:()=>Pz,triggerHover:()=>Tz,triggerPress:()=>Ez,wheel:()=>Zz,windowResize:()=>aU});var kz,Ez,Tz,Pz,Iz,Nz,Az,Mz,Oz,Dz,Lz,Vz,Fz,Hz,Bz,jz,zz,Uz,Wz,$z,Gz,qz,Yz,Kz,Xz,Zz,Jz,Qz,eU,tU,oU,nU,rU,iU,sU,aU,JC=a(()=>{"use strict";kz="none",Ez="trigger-press",Tz="trigger-hover",Pz="trigger-focus",Iz="outside-press",Nz="item-press",Az="close-press",Mz="link-press",Oz="clear-press",Dz="chip-remove-press",Lz="track-press",Vz="increment-press",Fz="decrement-press",Hz="input-change",Bz="input-clear",jz="input-blur",zz="input-paste",Uz="input-press",Wz="focus-out",$z="escape-key",Gz="close-watcher",qz="list-navigation",Yz="keyboard",Kz="pointer",Xz="drag",Zz="wheel",Jz="scrub",Qz="popup-close",eU="cancel-open",tU="sibling-open",oU="disabled",nU="missing",rU="initial",iU="imperative-action",sU="swipe",aU="window-resize"});var ft=a(()=>{"use strict";JC()});function QC(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=qC(),u=ys.useRef(-1),[f,m]=ys.useState(i==null&&t?()=>{if(u.current===-1){let g=p.current;p.current+=1,u.current=g}return u.current}:-1),h=i??f,b=ys.useRef(null),v=ys.useCallback(g=>{let y=b.current;y&&l(y),b.current=g,g&&s(g,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return j(()=>{if(i==null)return d(g=>{let y=b.current?g.get(b.current)?.index:null;y!=null&&m(y)})},[i,d]),{ref:v,index:h}}var ys,ek=a(()=>{"use strict";"use client";ys=c(P(),1);Ce();xx()});var hne,bne,tk=a(()=>{"use strict";It();hne=Pe.startingStyle,bne=Pe.endingStyle});var ok=a(()=>{"use strict"});var nk=a(()=>{"use strict"});function yu(){return typeof window<"u"}function Nt(e){return wu(e)?(e.nodeName||"").toLowerCase():"#document"}function Fe(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function or(e){var t;return(t=(wu(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function wu(e){return yu()?e instanceof Node||e instanceof Fe(e).Node:!1}function Ee(e){return yu()?e instanceof Element||e instanceof Fe(e).Element:!1}function Oe(e){return yu()?e instanceof HTMLElement||e instanceof Fe(e).HTMLElement:!1}function Bo(e){return!yu()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Fe(e).ShadowRoot}function vs(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Bt(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function rk(e){return/^(table|td|th)$/.test(Nt(e))}function El(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function vu(e){let t=Ee(e)?Bt(e):e;return ws(t.transform)||ws(t.translate)||ws(t.scale)||ws(t.rotate)||ws(t.perspective)||!_u()&&(ws(t.backdropFilter)||ws(t.filter))||pU.test(t.willChange||"")||uU.test(t.contain||"")}function ik(e){let t=tr(e);for(;Oe(t)&&!nr(t);){if(vu(t))return t;if(El(t))return null;t=tr(t)}return null}function _u(){return vx==null&&(vx=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),vx}function nr(e){return/^(html|body|#document)$/.test(Nt(e))}function Bt(e){return Fe(e).getComputedStyle(e)}function Tl(e){return Ee(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function tr(e){if(Nt(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Bo(e)&&e.host||or(e);return Bo(t)?t.host:t}function sk(e){let t=tr(e);return nr(t)?(e.ownerDocument||e).body:Oe(t)&&vs(t)?t:sk(t)}function Ri(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=sk(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Fe(r);if(i){let l=Su(s);return t.concat(s,s.visualViewport||[],vs(r)?r:[],l&&o?Ri(l):[])}else return t.concat(r,Ri(r,[],o))}function Su(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var pU,uU,ws,vx,ct=a(()=>{"use strict";pU=/transform|translate|scale|rotate|perspective|filter/,uU=/paint|layout|strict|content/,ws=e=>!!e&&e!=="none"});function ak(e=!1){let t=Ru.useContext(_x);if(t===void 0&&!e)throw new Error(je(16));return t}var Ru,_x,Sx=a(()=>{"use strict";"use client";Ft();Ru=c(P(),1),_x=Ru.createContext(void 0)});function lk(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:ck.useMemo(()=>{let p={onKeyDown(u){o&&t&&u.key!=="Tab"&&u.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var ck,dk=a(()=>{"use strict";"use client";ck=c(P(),1)});function _e(e){return e?.ownerDocument||document}var jt=a(()=>{"use strict";ct()});function Na(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(Fe(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var Rx=a(()=>{"use strict";jt()});function jo(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=Aa.useRef(null),l=ak(!0),d=i??l!==void 0,{props:p}=lk({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),u=Aa.useCallback(()=>{let h=s.current;Cx(h)&&d&&t&&p.disabled===void 0&&h.disabled&&(h.disabled=!1)},[t,p.disabled,d]);j(u,[u]);let f=Aa.useCallback((h={})=>{let{onClick:b,onMouseDown:v,onKeyUp:g,onKeyDown:y,onPointerDown:x,...C}=h;return ot({onClick(w){if(t){w.preventDefault();return}b?.(w)},onMouseDown(w){t||v?.(w)},onKeyDown(w){if(t||(_l(w),y?.(w),w.baseUIHandlerPrevented))return;let _=w.target===w.currentTarget,R=w.currentTarget,k=Cx(R),E=!r&&fU(R),N=_&&(r?k:!E),M=w.key==="Enter",O=w.key===" ",U=R.getAttribute("role"),A=U?.startsWith("menuitem")||U==="option"||U==="gridcell";if(_&&d&&O){if(w.defaultPrevented&&A)return;w.preventDefault(),(!r||k)&&(w.preventBaseUIHandler(),Na(R,w));return}if(!N||r||!O&&!M){_&&E&&O&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),M&&(w.preventBaseUIHandler(),Na(R,w)))},onKeyUp(w){if(!t){if(_l(w),g?.(w),w.target===w.currentTarget&&r&&d&&Cx(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!d&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),Na(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}x?.(w)}},r?{type:"button"}:{role:"button"},p,C)},[t,p,d,r]),m=q(h=>{s.current=h,u()});return{getButtonProps:f,buttonRef:m}}function Cx(e){return Oe(e)&&e.tagName==="BUTTON"}function fU(e){return Oe(e)&&e.tagName==="A"&&!!e.href}var Aa,Cu=a(()=>{"use strict";"use client";Aa=c(P(),1);ct();Ge();Ce();wi();Sx();dk();Rx()});var Pl=a(()=>{"use strict";Cu()});function Se(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var rr=a(()=>{"use strict"});function Je(e){let t=Ye(mU,e).current;return t.next=e,j(t.effect),t}function mU(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Ci=a(()=>{"use strict";"use client";Ce();so()});var pk=a(()=>{"use strict"});var uk=a(()=>{"use strict"});var fk=a(()=>{"use strict"});var mk=a(()=>{"use strict"});var gk=a(()=>{"use strict"});var jne,zne,hk=a(()=>{"use strict";It();jne=Pe.startingStyle,zne=Pe.endingStyle});var bk=a(()=>{"use strict";uk();fk();nk();mk();gk();pk();hk()});function vU(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var _U,SU,xk,_s,Ss,ku=a(()=>{"use strict";({userAgent:_U,platform:SU,maxTouchPoints:xk}=vU()),_s=_U.toLowerCase(),Ss=SU.toLowerCase()});var Tx={};yt(Tx,{android:()=>wk,apple:()=>Ex,ios:()=>kx,linux:()=>CU,mac:()=>vk,windows:()=>RU});var kx,yk,wk,vk,RU,CU,Ex,Px=a(()=>{"use strict";ku();kx=/^i(os$|p)/.test(Ss)||Ss==="macintel"&&xk>1,yk="android",wk=Ss===yk||_s.includes(yk),vk=!kx&&Ss.startsWith("mac"),RU=Ss.startsWith("win"),CU=!wk&&/^(linux|chrome os)/.test(Ss),Ex=vk||kx});var Nx={};yt(Nx,{blink:()=>EU,gecko:()=>kU,webkit:()=>Ix});var Ix,kU,EU,_k=a(()=>{"use strict";ku();Ix=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),kU=!Ix&&_s.includes("firefox"),EU=!Ix&&_s.includes("chrom")});var Ax={};yt(Ax,{voiceOver:()=>TU});var TU,Sk=a(()=>{"use strict";Px();TU=Ex});var Mx={};yt(Mx,{jsdom:()=>PU});var PU,Rk=a(()=>{"use strict";ku();PU=/jsdom|happydom/.test(_s)});var Ox={};yt(Ox,{iOS:()=>IU});var IU,Ck=a(()=>{"use strict";IU="@supports (-webkit-touch-callout: none)"});var Qe={};yt(Qe,{engine:()=>Nx,env:()=>Mx,mediaQuery:()=>Ox,os:()=>Tx,screenReader:()=>Ax});var kk=a(()=>{"use strict";Px();_k();Sk();Rk();Ck()});var nn=a(()=>{"use strict";kk()});function Eu(e,t){return vs(e)?e:t}function Ik(e,t,o){return/hidden|clip/.test(e.getComputedStyle(Eu(t,o)).overflowY)}function NU(e){if(typeof document>"u")return!1;let t=_e(e);return Fe(t).innerWidth-t.documentElement.clientWidth>0}function AU(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=_e(e),n=o.documentElement,r=o.body,i=Eu(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function MU(e){let t=_e(e),o=t.documentElement,n=t.body,r=Eu(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function OU(e){let t=_e(e),o=t.documentElement,n=t.body,r=Fe(o),i=0,s=0,l=!1,d=on.create();if(Qe.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let h=r.getComputedStyle(o),b=r.getComputedStyle(n),y=(h.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,Ek={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},Pk=o.style.scrollBehavior,Tk={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let x=o.scrollHeight>o.clientHeight,C=o.scrollWidth>o.clientWidth,w=h.overflowY==="scroll"||b.overflowY==="scroll",_=h.overflowX==="scroll"||b.overflowX==="scroll",R=Math.max(0,r.innerWidth-n.clientWidth),k=Math.max(0,r.innerHeight-n.clientHeight),E=parseFloat(b.marginTop)+parseFloat(b.marginBottom),N=parseFloat(b.marginLeft)+parseFloat(b.marginRight),M=Eu(o,n);if(l=AU(e),l){o.style.scrollbarGutter=y,M.style.overflowY="hidden",M.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:y,overflowY:"hidden",overflowX:"hidden"}),(x||w)&&(o.style.overflowY="scroll"),(C||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:E||k?`calc(100dvh - ${E+k}px)`:"100dvh",width:N||R?`calc(100vw - ${N+R}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function u(){Object.assign(o.style,Ek),Object.assign(n.style,Tk),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=Pk)}function f(){u(),d.request(p)}p();let m=Se(r,"resize",f);return()=>{d.cancel(),u(),typeof r.removeEventListener=="function"&&m()}}function Tu(e=!0,t=null){j(()=>{if(e)return DU.acquire(t)},[e,t])}var Ek,Tk,Pk,Dx,DU,Lx=a(()=>{"use strict";"use client";ct();rr();nn();jt();Ce();ao();Jn();Ek={},Tk={},Pk="";Dx=class{lockCount=0;restore=null;timeoutLock=yo.create();timeoutUnlock=yo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=_e(t),n=o.documentElement,r=o.body,i=Fe(n);if(Ik(i,n,r)){let l=new i.MutationObserver(()=>{Ik(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=Qe.os.ios||!NU(t);this.restore=s?MU(t):OU(t)}},DU=new Dx});function No(e){e.preventDefault(),e.stopPropagation()}function Nk(e){return"nativeEvent"in e}function ir(e){return e.pointerType===""&&e.isTrusted?!0:Qe.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Ma(e){return Qe.env.jsdom?!1:!Qe.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(Qe.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function zo(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function Ak(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var rn=a(()=>{"use strict";nn()});function zt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Bo(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function Nn(e,t){let o=e;for(;o;){if(Ee(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Bo(o)?o.host:null)}return null}function Ke(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var Mk=a(()=>{"use strict";ct()});var Il,Vx,Nl,Al,Fx,Pu,Iu=a(()=>{"use strict";Il="data-base-ui-focusable",Vx="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Nl="ArrowLeft",Al="ArrowRight",Fx="ArrowUp",Pu="ArrowDown"});var T={};yt(T,{align:()=>HU,anchorHidden:()=>jx,closed:()=>Bx,endingStyle:()=>VU,open:()=>Hx,side:()=>FU,startingStyle:()=>LU});var Hx,Bx,LU,VU,jx,FU,HU,Ok=a(()=>{"use strict";du();Hx="data-open",Bx="data-closed",LU=hs,VU=Rl,jx="data-anchor-hidden",FU="data-side",HU="data-align"});var Ne={};yt(Ne,{popupOpen:()=>Nu,pressed:()=>zx});var Nu,zx,Dk=a(()=>{"use strict";Nu="data-popup-open",zx="data-pressed"});var BU,jU,zU,UU,WU,Oa,Lk,An,Da,fe=a(()=>{"use strict";It();Ok();Dk();BU={[Nu]:""},jU={[Nu]:"",[zx]:""},zU={[Hx]:""},UU={[Bx]:""},WU={[jx]:""},Oa={open(e){return e?BU:null}},Lk={open(e){return e?jU:null}},An={open(e){return e?zU:UU},anchorHidden(e){return e?WU:null}},Da={...An,...Po}});var ure,Ml,Au=a(()=>{"use strict";fe();ure=Ne.popupOpen,Ml="data-trigger-disabled"});function ki(e,t){if(!Ee(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Ml);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(Ml);return!1}function Mu(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function Vk(e){return e.matches("html,body")}function Fr(e){return Oe(e)&&e.matches(Vx)}function Wx(e){return Nn(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Vx}`)!=null}function Ol(e){return e?e.getAttribute("role")==="combobox"&&Fr(e):!1}function Fk(e){if(!e||Qe.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Rs(e){return e?e.hasAttribute(Il)?e:e.querySelector(`[${Il}]`)||e:null}var wo=a(()=>{"use strict";ct();nn();Mk();Iu();Au()});function $U(e,t){return t!=null&&!zo(t)?0:typeof e=="function"?e():e}function Mn(e,t,o){let n=$U(e,o);return typeof n=="number"?n:n?.[t]}function $x(e){return typeof e=="function"?e():e}function Ou(e,t){return t||e==="click"||e==="mousedown"}function Hk(e){return e?.includes("mouse")&&e!=="mousedown"}var Dl=a(()=>{"use strict";rn();wo()});function GU(e,t){e.current=t.current}function Gx(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=vo.useRef(o),i=vo.useRef(o),s=vo.useRef(null),l=vo.useRef(null),d=nt();return j(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:Mn(r.current,"open"),close:Mn(o,"close")}},[o,s,r,i]),(0,Bk.jsx)(jk.Provider,{value:vo.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function qx(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=vo.useContext(jk),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:u,timeout:f}=r,[m,h]=vo.useState(!1),b=vo.useRef(o);return j(()=>{b.current=o},[o]),j(()=>{function v(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,f.clear()}if(i.current&&!o&&i.current===n){if(h(!1),l){let g=n;return f.start(l,()=>{e.select("open")||i.current&&i.current!==g||v()}),()=>{(b.current||i.current!==g)&&f.clear()}}v()}},[o,n,i,s,l,d,p,f,e]),j(()=>{if(!o)return;let v=p.current,g=i.current;f.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:h},i.current=n,s.current={open:0,close:Mn(d.current,"close")},g!==null&&g!==n?(h(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,ue(te.none))):(h(!1),v?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,f]),j(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,GU(s,d),f.clear()}},[p,i,s,n,d,f]),vo.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:m}),[i,u,s,m])}var vo,Bk,jk,zk=a(()=>{"use strict";"use client";vo=c(P(),1);ao();Ce();Dl();ut();ft();Bk=c(S(),1),jk=vo.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new yo,currentIdRef:{current:null},currentContextRef:{current:null}})});function lo(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Cs=a(()=>{"use strict"});var Uk,La,Du,Lu=a(()=>{"use strict";Uk={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},La={...Uk,position:"fixed",margin:0,top:0,left:0},Du={...Uk,position:"absolute"}});var Vu,Wk,Va,Yx=a(()=>{"use strict";"use client";Vu=c(P(),1);Ce();nn();Lu();Wk=c(S(),1),Va=Vu.forwardRef(function(t,o){let[n,r]=Vu.useState();return j(()=>{Qe.screenReader.voiceOver&&Qe.engine.webkit&&r("button")},[]),(0,Wk.jsx)("span",{...t,ref:o,style:La,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function Hu(e,t,o){return On(e,Ei(t,o))}function ar(e,t){return typeof e=="function"?e(t):e}function Qt(e){return e.split("-")[0]}function Uo(e){return e.split("-")[1]}function Bu(e){return e==="x"?"y":"x"}function Fl(e){return e==="y"?"height":"width"}function Ao(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Hl(e){return Bu(Ao(e))}function qk(e,t,o){o===void 0&&(o=!1);let n=Uo(e),r=Hl(e),i=Fl(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Ll(s)),[s,Ll(s)]}function Yk(e){let t=Ll(e);return[Fu(e),t,Fu(t)]}function Fu(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function XU(e,t,o){switch(e){case"top":case"bottom":return o?t?Gk:$k:t?$k:Gk;case"left":case"right":return t?YU:KU;default:return[]}}function Kk(e,t,o,n){let r=Uo(e),i=XU(Qt(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Fu)))),i}function Ll(e){let t=Qt(e);return qU[t]+e.slice(t.length)}function ZU(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function ju(e){return typeof e!="number"?ZU(e):{top:e,right:e,bottom:e,left:e}}function Hr(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var Ei,On,Ti,Vl,sr,qU,$k,Gk,YU,KU,Br=a(()=>{"use strict";Ei=Math.min,On=Math.max,Ti=Math.round,Vl=Math.floor,sr=e=>({x:e,y:e}),qU={left:"right",right:"left",bottom:"top",top:"bottom"};$k=["left","right"],Gk=["right","left"],YU=["top","bottom"],KU=["bottom","top"]});function jr(e,t){return t<0||t>=e.length}function ks(e,t){return Pi(e.current,{disabledIndices:t})}function Fa(e,t){return Pi(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function Xk(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>Pi(e,{startingIndex:t,decrement:n,disabledIndices:s}),u,f=!1;if(!r)u=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let m=n?-1:e.length;i&&t!==m?u=-1:(u=n?d:l,f=!0)}else u=p();return{index:jr(e,u)?-1:u,wrapped:f}}function Pi(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&zr(e,i,n));return i}function zr(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!Es(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function JU(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Es(e,t=e?Bt(e):null){return!e||!e.isConnected||!t||JU(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Ha=a(()=>{"use strict";ct()});function eW(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Bo(o)?o.host:null}function Xx(e){for(let t of Array.from(e.children))if(Nt(t)==="summary")return t;return null}function tW(e,t){let o=Xx(t);return!!o&&(e===o||de(o,e))}function Zk(e){let t=e?Nt(e):"";return e!=null&&e.matches(QU)&&(t!=="summary"||e.parentElement!=null&&Nt(e.parentElement)==="details"&&Xx(e.parentElement)===e)&&(t!=="details"||Xx(e)==null)&&(t!=="input"||e.type!=="hidden")}function Jk(e){if(!Zk(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=eW(t)){let o=t!==e,n=Nt(t)==="slot";if(t.hasAttribute("inert")||o&&Nt(t)==="details"&&!t.open&&!tW(e,t)||t.hasAttribute("hidden")||!n&&!oW(t,o))return!1}return!0}function oW(e,t){let o=Bt(e);return t?o.display!=="none":Es(e,o)}function Qk(e){let t=e.tabIndex;if(t<0){let o=Nt(e);if(o==="details"||o==="audio"||o==="video"||Oe(e)&&e.isContentEditable)return 0}return t}function Kx(e){if(Nt(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function nW(e,t){let o=Kx(e);if(!o)return!0;let n=t.find(r=>{let i=Kx(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=Kx(r);return i?.name===o.name&&i.form===o.form})===o}function eE(e){if(Oe(e)&&Nt(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Oe(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function tE(e,t){eE(e).forEach(o=>{Zk(o)&&t.push(o),tE(o,t)})}function oE(e,t,o){eE(e).forEach(n=>{Oe(n)&&n.matches(t)&&o.push(n),oE(n,t,o)})}function zu(e){return Jk(e)&&Qk(e)>=0}function Zx(e){let t=[];return tE(e,t),t.filter(Jk)}function Bl(e){let t=Zx(e);return t.filter(o=>Qk(o)>=0&&nW(o,t))}function nE(e,t){let o=Bl(e),n=o.length;if(n===0)return;let r=zt(_e(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function Uu(e){return nE(_e(e).body,1)||e}function Wu(e){return nE(_e(e).body,-1)||e}function Ts(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function rE(e){Bl(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function Jx(e){let t=[];oE(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var QU,$u=a(()=>{"use strict";ct();jt();wo();Ha();QU='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function sn(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...sn(e,r.id,o)])}function Qx(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var Ba=a(()=>{"use strict"});function cr(e){return`data-base-ui-${e}`}var jl=a(()=>{"use strict"});function ja(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(Gu);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Le;let s=requestAnimationFrame(i);return Gu=s,()=>{Gu===s&&(cancelAnimationFrame(s),Gu=0)}}var Gu,ey=a(()=>{"use strict";bt();Gu=0});function lE(e){return e?Bo(e)?e.host:lE(e.parentNode):null}function rW(e,t,o,{mark:n=!0}){let r=sE(t,e),i=n?cE(t,aE(r),new Set(r)):[],s=[],l=[];if(o){let d=sE(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);cE(t,aE(p),new Set(p)).forEach(f=>{let m=f.getAttribute("aria-hidden"),h=m!==null&&m!=="false",b=(zl.get(f)||0)+1;zl.set(f,b),s.push(f),b===1&&h&&qu.add(f),h||f.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(Ul.get(d)||0)+1;Ul.set(d,p),l.push(d),p===1&&d.setAttribute(iE,"")}),ty+=1,()=>{s.forEach(d=>{let p=(zl.get(d)||0)-1;zl.set(d,p),p||(qu.has(d)||d.removeAttribute("aria-hidden"),qu.delete(d))}),n&&l.forEach(d=>{let p=(Ul.get(d)||0)-1;Ul.set(d,p),p||d.removeAttribute(iE)}),ty-=1,ty||(zl=new WeakMap,qu=new WeakSet,Ul=new WeakMap)}}function oy(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=_e(e[0]).body;return rW(e,r,o,{mark:n})}var iE,zl,qu,Ul,ty,sE,aE,cE,dE=a(()=>{"use strict";ct();jt();iE="data-base-ui-inert",zl=new WeakMap,qu=new WeakSet,Ul=new WeakMap,ty=0;sE=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=lE(o);return e.contains(n)?n:null}).filter(o=>o!=null),aE=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},cE=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{Nt(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var pE,Yu,iW,sW,Yre,Kre,uE,fE,mE,Ps=a(()=>{"use strict";pE={style:{transition:"none"}},Yu="data-base-ui-click-trigger",iW="data-base-ui-swipe-ignore",sW="data-swipe-ignore",Yre=`[${iW}]`,Kre=`[${sW}]`,uE={fallbackAxisSide:"none"},fE={fallbackAxisSide:"end"},mE={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Ku(e={}){let{ref:t,container:o,componentProps:n=Ve,elementProps:r}=e,i=Si(),l=ry()?.portalNode,[d,p]=mt.useState(null),[u,f]=mt.useState(null),m=q(g=>{g!==null&&f(g)}),h=mt.useRef(null);j(()=>{if(o===null){h.current&&(h.current=null,f(null),p(null));return}let g=(o&&(wu(o)?o:o.current))??l??document.body;if(g==null){h.current&&(h.current=null,f(null),p(null));return}h.current!==g&&(h.current=g,f(null),p(g))},[o,l]);let b=se("div",n,{ref:[t,m],props:[{id:i,[aW]:""},r]}),v=d&&b?ny.createPortal(b,d):null;return{node:u,nodeId:mt.isValidElement(b)?b.props.id:void 0,subtree:v}}var mt,ny,Is,gE,ry,aW,Wl,Xu=a(()=>{"use strict";"use client";mt=c(P(),1),ny=c(Zn(),1);ct();rr();Cs();kl();Ce();Ge();bt();Yx();$u();ut();ft();jl();Me();Ps();Is=c(S(),1),gE=mt.createContext(null),ry=()=>mt.useContext(gE),aW=cr("portal");Wl=mt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:u,nodeId:f,subtree:m}=Ku({container:l,ref:o,componentProps:t,elementProps:p}),h=mt.useRef(null),b=mt.useRef(null),v=mt.useRef(null),g=mt.useRef(null),[y,x]=mt.useState(null),C=mt.useRef(!1),w=y?.modal,_=y?.open,R=!!y&&!y.modal&&y.open&&!!u;mt.useEffect(()=>{if(!u||w)return;function E(N){u&&N.relatedTarget&&Ts(N)&&(N.type==="focusin"?C.current&&(Jx(u),C.current=!1):(rE(u),C.current=!0))}return lo(Se(u,"focusin",E,!0),Se(u,"focusout",E,!0))},[u,w]),j(()=>{!u||_!==!0||!C.current||(Jx(u),C.current=!1)},[_,u]);let k=mt.useMemo(()=>({beforeOutsideRef:h,afterOutsideRef:b,beforeInsideRef:v,afterInsideRef:g,portalNode:u,setFocusManagerState:x}),[u]);return(0,Is.jsxs)(mt.Fragment,{children:[m,(0,Is.jsxs)(gE.Provider,{value:k,children:[R&&u&&(0,Is.jsx)(Va,{"data-type":"outside",ref:h,onFocus:E=>{if(Ts(E,u))v.current?.focus();else{let N=y?y.domReference:null;Wu(N)?.focus()}}}),R&&u&&(0,Is.jsx)("span",{role:d,"aria-owns":f,style:mE}),u&&ny.createPortal(s,u),R&&u&&(0,Is.jsx)(Va,{"data-type":"outside",ref:b,onFocus:E=>{if(Ts(E,u))g.current?.focus();else{let N=y?y.domReference:null;Uu(N)?.focus(),y?.closeOnFocusOut&&y?.onOpenChange(!1,ue(te.focusOut,E.nativeEvent))}}})]})]})})});function hE(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var bE=a(()=>{"use strict"});var Ns,cW,lW,dW,Ii,an,Ur=a(()=>{"use strict";"use client";Ns=c(P(),1),cW=c(S(),1),lW=Ns.createContext(null),dW=Ns.createContext(null),Ii=()=>Ns.useContext(lW)?.id||null,an=e=>{let t=Ns.useContext(dW);return e??t}});function pW(e,t){let o=Fe(Ke(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(ir(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function iy(){Ni=Ni.filter(e=>e.deref()?.isConnected)}function yE(e){iy(),e&&Nt(e)!=="body"&&(Ni.push(new WeakRef(e)),Ni.length>xE&&(Ni=Ni.slice(-xE)))}function wE(){return iy(),Ni[Ni.length-1]?.deref()}function uW(e){return e?zu(e)?e:Bl(e)[0]||e:null}function vE(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=Zx(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return zu(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Gl(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:u="",nextFocusableElement:f,previousFocusableElement:m,beforeContentFocusGuardRef:h,externalTree:b,getInsideElements:v}=e,g=t.useState("open"),y=t.useState("domReferenceElement"),x=t.useState("floatingElement"),{events:C,dataRef:w}=t.context,_=q(()=>w.current.floatingContext?.nodeId),R=r===!1,k=Ol(y)&&R,E=Je(r),N=Je(i),M=Je(s),O=Je(u),U=Je(g),A=an(b),L=ry(),I=eo.useRef(!1),D=eo.useRef(!1),X=eo.useRef(!1),B=eo.useRef(null),V=eo.useRef(""),H=eo.useRef(""),Y=eo.useRef(null),$=eo.useRef(null),Q=Eo(Y,h,L?.beforeInsideRef),F=Eo($,L?.afterInsideRef),W=nt(),Z=nt(),K=xo(),me=L!=null,oe=Rs(x),be=q((ee=oe)=>ee?Bl(ee):[]),ve=q(()=>v?.().filter(ee=>ee!=null)??[]);eo.useEffect(()=>{if(n||!d)return;function ee(ae){ae.key==="Tab"&&de(oe,zt(_e(oe)))&&be().length===0&&!k&&No(ae)}let ge=_e(oe);return Se(ge,"keydown",ee)},[n,oe,d,k,be]),eo.useEffect(()=>{if(n||!g)return;let ee=_e(oe);function ge(){X.current=!1}function ae(Xe){let le=Ke(Xe),Ae=ve(),ne=de(x,le)||de(y,le)||de(L?.portalNode,le)||Ae.some(Ie=>Ie===le||de(Ie,le));X.current=!ne,H.current=Xe.pointerType||"keyboard",Nn(le,`[${Yu}]`)&&(D.current=!0,Z.start(0,()=>{D.current=!1}))}function Re(){H.current="keyboard"}return lo(Se(ee,"pointerdown",ae,!0),Se(ee,"pointerup",ge,!0),Se(ee,"pointercancel",ge,!0),Se(ee,"keydown",Re,!0),ge)},[n,x,y,oe,g,L,Z,ve]),eo.useEffect(()=>{if(n||!p)return;let ee=_e(oe);function ge(){D.current=!0,Z.start(0,()=>{D.current=!1})}function ae(Ae){let ne=Ke(Ae);zu(ne)&&(B.current=ne)}function Re(Ae){let ne=Ae.relatedTarget,Ie=Ae.currentTarget,it=Ke(Ae);d&&ne==null&&it!=null&&de(x,it)&&yE(it),queueMicrotask(()=>{let pt=_(),z=t.context.triggerElements,J=ve(),Te=ne?.hasAttribute(cr("focus-guard"))&&[Y.current,$.current,L?.beforeInsideRef.current,L?.afterInsideRef.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,In(m),In(f)].includes(ne),re=!(de(y,ne)||de(x,ne)||de(ne,x)||de(L?.portalNode,ne)||J.some(pe=>pe===ne||de(pe,ne))||z.hasMatchingElement(pe=>de(pe,ne))||Te||A&&(sn(A.nodesRef.current,pt).find(pe=>de(pe.context?.elements.floating,ne)||de(pe.context?.elements.domReference,ne))||Qx(A.nodesRef.current,pt).find(pe=>[pe.context?.elements.floating,Rs(pe.context?.elements.floating)].includes(ne)||pe.context?.elements.domReference===ne)));if(Ie===y&&oe&&vE(oe),l&&Ie!==y&&!Es(it)&&zt(ee)===ee.body){if(Oe(oe)&&(oe.focus(),l==="popup")){K.request(()=>{oe.focus()});return}let pe=be(),Pt=B.current,ht=(Pt&&pe.includes(Pt)?Pt:null)||pe[pe.length-1]||oe;Oe(ht)&&ht.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(k||!d)&&ne&&re&&!D.current&&(k||ne!==wE())&&(I.current=!0,t.setOpen(!1,ue(te.focusOut,Ae)))})}function Xe(){X.current||(w.current.insideReactTree=!0,W.start(0,()=>{w.current.insideReactTree=!1}))}let le=Oe(y)?y:null;if(!(!x&&!le))return lo(le&&Se(le,"focusout",Re),le&&Se(le,"pointerdown",ge),x&&Se(x,"focusin",ae),x&&Se(x,"focusout",Re),x&&L&&Se(x,"focusout",Xe,!0))},[n,y,x,oe,d,A,L,t,p,l,be,k,_,w,W,Z,K,f,m,ve]),eo.useEffect(()=>{if(n||!x||!g)return;let ee=Array.from(L?.portalNode?.querySelectorAll(`[${cr("portal")}]`)||[]),ae=(A?Qx(A.nodesRef.current,_()):[]).find(Ie=>Ol(Ie.context?.elements.domReference||null))?.context?.elements.domReference,Xe=[...[x,...ee,Y.current,$.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,...ve()],ae,In(m),In(f),k?y:null].filter(Ie=>Ie!=null),le=oy(Xe,{ariaHidden:d||k,mark:!1}),Ae=[x,...ee].filter(Ie=>Ie!=null),ne=oy(Ae);return()=>{ne(),le()}},[g,n,y,x,d,L,k,A,_,f,m,ve]),j(()=>{if(!g||n||!Oe(oe))return;V.current="",H.current="";let ee=_e(oe),ge=zt(ee);queueMicrotask(()=>{let ae=E.current,Re=typeof ae=="function"?ae(O.current||""):ae;if(Re===void 0||Re===!1||de(oe,ge))return;let le=null,Ae=()=>(le==null&&(le=be(oe)),le[0]||oe),ne;Re===!0||Re===null?ne=Ae():ne=In(Re),ne=ne||Ae();let Ie=de(oe,zt(ee)),it=w.current.openEvent,pt=it?.type==="mousedown"&&ir(it);ja(ne,{sync:pt,preventScroll:ne===oe,shouldFocus(){if(!U.current)return!1;if(Ie)return!0;let z=zt(ee);return!(z!==ne&&de(oe,z))}})})},[n,g,oe,be,E,O,U,w]);let ce=eo.useRef(null);j(()=>{if(n||!oe){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ee=_e(oe),ge=zt(ee),ae=O.current==null;yE(ge);function Re(le){if(le.open||(V.current=pW(le.nativeEvent,H.current)),(le.reason===te.focusOut&&le.triggerElement?.hasAttribute(cr("focus-guard"))||le.reason===te.triggerHover&&le.nativeEvent.type==="mouseleave")&&(I.current=!0),le.reason===te.outsidePress)if(le.nested)I.current=!1;else if(ir(le.nativeEvent)||Ma(le.nativeEvent))I.current=!1;else{let Ae=!1;_e(oe).createElement("div").focus({get preventScroll(){return Ae=!0,!1}}),Ae?I.current=!1:I.current=!0}}C.on("openchange",Re);function Xe(le){let Ae=N.current,ne=typeof Ae=="function"?Ae(le):Ae;if(ne===void 0||ne===!1)return null;ne===null&&(ne=!0);let Ie=y?.isConnected?y:null,it=ge?.isConnected&&Nt(ge)!=="body"?ge:null,pt=ae?it||Ie:Ie||it;return pt||(pt=wE()||null),typeof ne=="boolean"?pt:In(ne)||pt||null}return()=>{C.off("openchange",Re);let le=zt(ee),Ae=ve(),ne=de(x,le)||Ae.some(J=>J===le||de(J,le))||A&&sn(A.nodesRef.current,_(),!1).some(J=>de(J.context?.elements.floating,le)),Ie=N.current,it=V.current,pt=Xe(it),z={cancelled:!1};ce.current=z,queueMicrotask(()=>{ce.current===z&&(ce.current=null);let J=uW(pt),Te=M.current??typeof Ie!="boolean";if(!z.cancelled&&Ie&&!I.current&&Oe(J)&&(!(!Te&&J!==le&&le!==ee.body)||ne)){let re={preventScroll:!0};it==="keyboard"&&(re.focusVisible=!0),J.focus(re)}I.current=!1})}},[n,x,oe,N,M,O,C,A,y,_,ve]),j(()=>{if(!Qe.engine.webkit||g||!x)return;let ee=zt(_e(x));!Oe(ee)||!Fr(ee)||de(x,ee)&&ee.blur()},[g,x]),j(()=>{if(!(n||!L))return L.setFocusManagerState({modal:d,closeOnFocusOut:p,open:g,onOpenChange:t.setOpen,domReference:y}),()=>{L.setFocusManagerState(null)}},[n,L,d,g,t,p,y]),j(()=>{if(!(n||!oe))return vE(oe),()=>{queueMicrotask(iy)}},[n,oe]);let xe=!n&&(d?!k:!0)&&(me||d);return(0,$l.jsxs)(eo.Fragment,{children:[xe&&(0,$l.jsx)(Va,{"data-type":"inside",ref:Q,onFocus:ee=>{if(d){let ge=be();ja(ge[ge.length-1])}else L?.portalNode&&(I.current=!1,Ts(ee,L.portalNode)?Uu(y)?.focus():In(m??L.beforeOutsideRef)?.focus())}}),o,xe&&(0,$l.jsx)(Va,{"data-type":"inside",ref:F,onFocus:ee=>{d?ja(be()[0]):L?.portalNode&&(p&&(I.current=!0),Ts(ee,L.portalNode)?Wu(y)?.focus():In(f??L.afterOutsideRef)?.focus())}})]})}var eo,$l,xE,Ni,_E=a(()=>{"use strict";"use client";eo=c(P(),1);ct();rr();Cs();gs();Ci();Ge();Ce();ao();nn();Jn();jt();Yx();wo();rn();$u();Ba();Ha();ut();ft();jl();ey();dE();Xu();Ur();Ps();lx();$l=c(S(),1);xE=20,Ni=[]});function Yl(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=te.triggerPress}=t,p=e.context.dataRef,u=ql.useRef(void 0),f=xo(),m=nt(),h=ql.useMemo(()=>{function b(g,y,x,C){let w=ue(d,y,x);g&&C==="touch"&&l>0?m.start(l,()=>{e.setOpen(!0,w)}):e.setOpen(g,w)}function v(g,y,x){let C=p.current.openEvent,w=e.select("domReferenceElement")!==y;return g&&w||!g||!r?!0:C&&(typeof s=="function"?s():s)?!x(C.type):!1}return{onPointerDown(g){u.current=zo(g.pointerType,!0)&&Ma(g.nativeEvent)?"virtual":g.pointerType},onMouseDown(g){let y=u.current,x=g.nativeEvent,C=e.select("open");if(g.button!==0||n==="click"||zo(y,!0)&&i)return;let w=v(C,g.currentTarget,E=>E==="click"||E==="mousedown"),_=Ke(x),R=Fr(_);if(R||y==="virtual"){b(w,x,R?_:g.currentTarget,y);return}let k=g.currentTarget;f.request(()=>{b(w,x,k,y)})},onClick(g){if(n==="mousedown-only")return;let y=u.current;if(n==="mousedown"&&y){u.current=void 0;return}if(zo(y,!0)&&i)return;let x=e.select("open"),C=v(x,g.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");b(C,g.nativeEvent,g.currentTarget,y)},onKeyDown(){u.current=void 0}}},[p,n,i,d,e,s,r,f,m,l]);return ql.useMemo(()=>o?{reference:h}:Ve,[o,h])}var ql,SE=a(()=>{"use strict";"use client";ql=c(P(),1);Jn();ao();bt();wo();rn();ut();ft()});function fW(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,f=i.x,m=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),f-=o||0,m-=n||0,(!r||d)&&(f=s&&t.x!=null?t.x:f,m=l&&t.y!=null?t.y:m),r=!0,{width:p,height:u,x:f,y:m,top:m,right:f+p,bottom:m+u,left:f}}}}function RE(e){return e!=null&&e.clientX!=null}function sy(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=Mo.useRef(!1),p=Mo.useRef(null),[u,f]=Mo.useState(),[m,h]=Mo.useState([]),b=q(C=>{e.set("positionReference",C)}),v=q((C,w,_)=>{d.current||l.current.openEvent&&!RE(l.current.openEvent)||e.set("positionReference",fW(_??s,{x:C,y:w,axis:n,dataRef:l,pointerType:u}))}),g=q(C=>{r?p.current||(v(C.clientX,C.clientY,C.currentTarget),h([])):v(C.clientX,C.clientY,C.currentTarget)}),y=zo(u)?i:r;Mo.useEffect(()=>{if(!o){b(s);return}if(!y)return;function C(){p.current?.(),p.current=null}let w=Fe(i);function _(R){let k=Ke(R);de(i,k)?C():v(R.clientX,R.clientY)}return!l.current.openEvent||RE(l.current.openEvent)?p.current=Se(w,"mousemove",_):b(s),C},[y,o,i,l,s,e,v,b,m]),Mo.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Mo.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),Mo.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let x=Mo.useMemo(()=>{function C(w){f(w.pointerType)}return{onPointerDown:C,onPointerEnter:C,onMouseMove:g,onMouseEnter:g}},[g]);return Mo.useMemo(()=>o?{reference:x,trigger:x}:{},[o,x])}var Mo,CE=a(()=>{"use strict";"use client";Mo=c(P(),1);rr();Ge();ct();wo();rn()});function mW(){return!1}function gW(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function As(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=mW,bubbles:l,externalTree:d}=t,p=e.useState("open"),u=e.useState("floatingElement"),{dataRef:f,events:m}=e.context,h=an(d),b=q(typeof r=="function"?r:()=>!1),v=typeof r=="function"?b:r,g=v!==!1,y=q(()=>i),{escapeKey:x,outsidePress:C}=gW(l),w=po.useRef(!1),_=po.useRef(!1),R=po.useRef(!1),k=po.useRef(!1),E=po.useRef(!1),N=po.useRef(""),M=po.useRef(null),O=nt(),U=nt(),A=nt(),L=q(()=>{U.clear(),f.current.insideReactTree=!1}),I=q(F=>{let W=f.current.floatingContext?.nodeId;return(h?sn(h.nodesRef.current,W):[]).some(K=>K.context?.open&&!K.context.dataRef.current[F])}),D=q(F=>Mu(F,e.select("floatingElement"))||Mu(F,e.select("domReferenceElement"))),X=q(F=>{s()&&e.setOpen(!1,ue(te.triggerPress,F.nativeEvent))}),B=q(F=>{if(!p||!o||!n||F.key!=="Escape")return;let W=Nk(F)?F.nativeEvent:F;if(E.current||W.isComposing||!x&&I("__escapeKeyBubbles"))return;let Z=ue(te.escapeKey,W);e.setOpen(!1,Z),Z.isCanceled||F.preventDefault(),!x&&!Z.isPropagationAllowed&&F.stopPropagation()}),V=q(()=>{f.current.insideReactTree=!0,U.start(0,L)}),H=q(F=>{if(!p||!o||F.button!==0)return;let W=Ke(F.nativeEvent);de(e.select("floatingElement"),W)&&(w.current||(w.current=!0,_.current=!1))}),Y=q(F=>{!p||!o||(F.defaultPrevented||F.nativeEvent.defaultPrevented)&&w.current&&(_.current=!0)});po.useEffect(()=>{function F(W){W.open||(k.current=!1)}return m.on("openchange",F),()=>{m.off("openchange",F)}},[m]),po.useEffect(()=>L,[L]),po.useEffect(()=>{if(!p||!o)return p||(k.current=!1,E.current=!1,N.current="",M.current=null),L;f.current.__escapeKeyBubbles=x,f.current.__outsidePressBubbles=C;let F=new yo,W=_e(u);function Z(){A.clear(),E.current=!0}function K(){E.current=!0,A.start(Qe.engine.webkit?5:0,()=>{E.current=!1})}function me(){R.current=!0,F.start(0,()=>{R.current=!1})}function oe(){w.current=!1,_.current=!1}function be(){let z=N.current,J=z==="pen"||!z?"mouse":z,Te=y(),re=typeof Te=="function"?Te():Te;return typeof re=="string"?re:re[J]}function ve(z){let J=be();return J==="intentional"&&z.type!=="click"||J==="sloppy"&&z.type==="click"}function ce(z){let J=f.current.floatingContext?.nodeId,Te=h&&sn(h.nodesRef.current,J).some(re=>Mu(z,re.context?.elements.floating));return D(z)||Te}function xe(z){if(ve(z)){z.type!=="click"&&!D(z)&&(F.clear(),R.current=!1),L();return}if(f.current.insideReactTree){L();return}let J=Ke(z),Te=`[${cr("inert")}]`,re=Ee(J)?J.getRootNode():null,pe=Array.from((Bo(re)?re:_e(e.select("floatingElement"))).querySelectorAll(Te)),Pt=e.context.triggerElements;if(J&&(Pt.hasElement(J)||Pt.hasMatchingElement(tt=>de(tt,J))))return;let ht=Ee(J)?J:null;for(;ht&&!nr(ht);){let tt=tr(ht);if(nr(tt)||!Ee(tt))break;ht=tt}if(!(pe.length&&Ee(J)&&!Vk(J)&&!de(J,e.select("floatingElement"))&&pe.every(tt=>!de(ht,tt)))){if(Oe(J)&&!("touches"in z)){let tt=nr(J),Vt=Bt(J),Fo=/auto|scroll/,xi=tt||Fo.test(Vt.overflowX),Dr=tt||Fo.test(Vt.overflowY),Ho=xi&&J.clientWidth>0&&J.scrollWidth>J.clientWidth,kn=Dr&&J.clientHeight>0&&J.scrollHeight>J.clientHeight,Qo=Vt.direction==="rtl",En=kn&&(Qo?z.offsetX<=J.offsetWidth-J.clientWidth:z.offsetX>J.clientWidth),Mt=Ho&&z.offsetY>J.clientHeight;if(En||Mt)return}if(!ce(z)){if(be()==="intentional"){if(z.detail!==0&&!ir(z)&&!k.current)return;if(R.current){F.clear(),R.current=!1;return}}typeof v=="function"&&!v(z)||I("__outsidePressBubbles")||(e.setOpen(!1,ue(te.outsidePress,z)),L())}}}function ee(z){be()!=="sloppy"||z.pointerType==="touch"||!e.select("open")||!o||D(z)||xe(z)}function ge(z){if(be()!=="sloppy"||!e.select("open")||!o||D(z))return;let J=z.touches[0];J&&(M.current={startTime:Date.now(),startX:J.clientX,startY:J.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},O.start(1e3,()=>{M.current&&(M.current.dismissOnTouchEnd=!1,M.current.dismissOnMouseDown=!1)}))}function ae(z,J){let Te=Ke(z);if(!Te)return;let re=Se(Te,z.type,()=>{J(z),re()})}function Re(z){N.current="touch",ae(z,ge)}function Xe(z){O.clear(),z.type==="pointerdown"&&(z.button===0&&(k.current=!0),N.current=z.pointerType),!(z.type==="mousedown"&&M.current&&!M.current.dismissOnMouseDown)&&ae(z,J=>{J.type==="pointerdown"?ee(J):xe(J)})}function le(z){if(z.type==="pointercancel"&&(k.current=!1),!w.current)return;let J=_.current;if(oe(),be()==="intentional"){if(z.type==="pointercancel"){J&&me();return}if(!ce(z)){if(J){me();return}typeof v=="function"&&!v(z)||(F.clear(),R.current=!0,L())}}}function Ae(z){if(be()!=="sloppy"||!M.current||D(z))return;let J=z.touches[0];if(!J)return;let Te=Math.abs(J.clientX-M.current.startX),re=Math.abs(J.clientY-M.current.startY),pe=Math.sqrt(Te*Te+re*re);pe>5&&(M.current.dismissOnTouchEnd=!0),pe>10&&(xe(z),O.clear(),M.current=null)}function ne(z){ae(z,Ae)}function Ie(z){be()!=="sloppy"||!M.current||D(z)||(M.current.dismissOnTouchEnd&&xe(z),O.clear(),M.current=null)}function it(z){ae(z,Ie)}let pt=lo(n&&lo(Se(W,"keydown",B),Se(W,"compositionstart",Z),Se(W,"compositionend",K)),g&&lo(Se(W,"click",Xe,!0),Se(W,"pointerdown",Xe,!0),Se(W,"pointerup",le,!0),Se(W,"pointercancel",le,!0),Se(W,"mousedown",Xe,!0),Se(W,"mouseup",le,!0),Se(W,"touchstart",Re,{capture:!0,passive:!0}),Se(W,"touchmove",ne,{capture:!0,passive:!0}),Se(W,"touchend",it,{capture:!0,passive:!0})));return()=>{pt(),F.clear(),oe(),R.current=!1}},[f,u,n,g,v,p,o,x,C,B,L,y,I,D,h,e,O,A]);let $=po.useMemo(()=>({onKeyDown:B,onPointerDown:X,onClick:X}),[B,X]),Q=po.useMemo(()=>({onKeyDown:B,onPointerDown:Y,onMouseDown:Y,onClickCapture:V,onMouseDownCapture(F){V(),H(F)},onPointerDownCapture(F){V(),H(F)},onMouseUpCapture:V,onTouchEndCapture:V,onTouchMoveCapture:V}),[B,V,H,Y]);return po.useMemo(()=>o?{reference:$,floating:Q,trigger:$}:{},[o,$,Q])}var po,kE=a(()=>{"use strict";"use client";po=c(P(),1);rr();Cs();jt();Ge();ao();ct();nn();Ur();ut();ft();jl();wo();rn();Ba()});var EE=a(()=>{"use strict"});var za,Zu=a(()=>{"use strict";Ft();ut();ft();za=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(je(99,this.componentName,t,this.componentName));o.setOpen(!0,ue(te.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ue(te.imperativeAction))}}});function TE(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",r),j(()=>{let f={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ee(d)&&(f.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(f.positionReference=d),n.update(f)},[l,r,d,p,n]),n.context.onOpenChange=u,n.context.nested=i,n}var PE=a(()=>{"use strict";"use client";Ce();ct()});function Ju(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=q(r),{mounted:d,setMounted:p,transitionStatus:u}=Qn(t,!1,!1,s),f=t?!1:n;j(()=>{t&&l(!1)},[t,l]);let m=ay.useRef(d),h=ay.useRef(!1),b=bu(),v=()=>{m.current=!1,p(!1),i()};j(()=>{m.current=d,h.current&&(h.current=!1,!t&&d&&v())});let g=q(()=>{if(m.current){if(t){h.current=!0,b();return}v()}});return To({enabled:d&&!t&&!f,open:t,ref:o,onComplete(){t||g()}}),{mounted:d,transitionStatus:u,preventUnmountingOnClose:f,forceUnmount:g}}var ay,cy=a(()=>{"use strict";"use client";ay=c(P(),1);Ge();Ce();wx();Pa();_i()});function AE(e){return t=>t==="touch"?e.current:!0}function Qu(e,t=!1){let o=Si(),n=Ii()!=null,r=Ye(()=>e(o,n)).current;return TE({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function ef({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function IE(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function hW(e,t){let o=ly.useRef(null);return q(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),IE(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),IE(t))})}function dy(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function py(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function ME(e,t,o,n={}){let r=o.reason,i=r===te.triggerHover,s=t&&r===te.triggerFocus,l=!t&&(r===te.triggerPress||r===te.escapeKey),d=py(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let u=dy(e.state,t,o.trigger,d()),f={...n.extraState,...u};s?f.instantType="focus":l?f.instantType="dismiss":i&&(f.instantType=void 0),e.update(f)};i?NE.flushSync(p):p()}function tf(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=hW(e,o),s=q(d=>{let p=o.select("open"),u=o.select("activeTriggerId");if(u===e){let f={activeTriggerElement:d,...p?n:null};o.update(f);return}if(u==null&&p&&!o.state.openedWithoutTrigger){let f={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(f)}}),l=q(d=>{i(d),d&&s(d)});return j(()=>(l(t.current),()=>l(null)),[l,t,o,e]),j(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function of(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=ly.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");j(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let u=e.select("activeTriggerId"),f=null;if(u){let m=e.context.triggerElements.getById(u);if(m)n.current=u,m!==e.state.activeTriggerElement&&(p.activeTriggerElement=m);else{for(let[h,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h;break}p.activeTriggerId===void 0&&(n.current===u?f=u:n.current=null)}}else n.current=null;if(!f&&!u&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[h,b]=m.value;p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),f&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===f&&!e.context.triggerElements.getById(f)){let m=ue(te.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function nf(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=Ju({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return Ye(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function rf(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve})},[e])}function OE(e,t){j(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),j(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var ly,NE,Ua,uy=a(()=>{"use strict";"use client";ly=c(P(),1),NE=c(Zn(),1);bt();kl();Ge();Ce();so();Iu();Ur();PE();cy();ut();ft();Ua={tabIndex:-1,[Il]:""}});var lr,DE=a(()=>{"use strict";lr=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var LE=a(()=>{"use strict"});function Kl(){return{s:yW,v:void 0,o:null,p:null}}function wW(e){return e instanceof FE?e.deref():e}function vW(e,t={}){let o=Kl(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,u=!1;function f(){l>=r&&(s=o,o=Kl(),l=0)}function m(){let h=o,{length:b}=arguments;for(let y=0,x=b;y<x;y++){let C=arguments[y];if(typeof C=="function"||typeof C=="object"&&C!==null){let w=h.o;w===null&&(h.o=w=new WeakMap);let _=w.get(C);_===void 0?(h=Kl(),w.set(C,h)):h=_}else{let w=h.p;w===null&&(h.p=w=new Map);let _=w.get(C);_===void 0?(h=Kl(),w.set(C,h),l++):h=_}}if(h.s===sf)return h.v;if(s!==null){let y=s;for(let x=0,C=b;x<C;x++){let w=arguments[x],_;if(typeof w=="function"||typeof w=="object"&&w!==null){let R=y.o;_=R!==null?R.get(w):void 0}else{let R=y.p;_=R!==null?R.get(w):void 0}if(_===void 0){y=null;break}y=_}if(y!==null&&y.s===sf){let x=h;return x.s=sf,x.v=y.v,f(),y.v}}let v=h,g=e.apply(null,arguments);if(p++,n){let y=wW(d);y!=null&&n(y,g)&&(g=y,p!==0&&p--),d=typeof g=="object"&&g!==null||typeof g=="function"?new FE(g):g}return v.s=sf,v.v=g,i&&f(),g}return m.clearCache=()=>{o=Kl(),s=null,l=0,m.resetResultsCount()},m.resultsCount=()=>p,m.resetResultsCount=()=>{p=0},m}function _W(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function SW(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function RW(e){let t=Array.isArray(e[0])?e[0]:e;return SW(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function HE(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),_W(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let u={...o,...d},{memoize:f,memoizeOptions:m=[],argsMemoize:h=vW,argsMemoizeOptions:b=[]}=u,v=VE(m),g=VE(b),y=RW(r),x=f(function(){return i++,p.apply(null,arguments)},...v),C=!0,w=h(function(){s++;let{length:R}=y,k=new Array(R);for(let E=0;E<R;E++)k[E]=y[E].apply(null,arguments);return l=x.apply(null,k),l},...g);return Object.assign(w,{resultFunc:p,memoizedResultFunc:x,dependencies:y,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:f,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}function CW(e){let t;return{get(o){return t&&e(t.key,o)?t.value:fy},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function kW(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return fy}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:u}=p;for(let f=0;f<u;f++){let m=p[f];if(d(m.value,l))return m}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function TW(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function my(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=EW,maxSize:r=1,resultEqualityCheck:i}=o,s=TW(n),l=0,d=r<=1?CW(s):kW(r,s);function p(){let u=d.get(arguments);if(u===fy){if(u=e.apply(null,arguments),l++,i){let f=d.findMatchingEntry(u,i);f&&(u=f.value,l!==0&&l--)}d.put(arguments,u)}return u}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var bW,xW,FE,yW,sf,fy,VE,EW,gy=a(()=>{"use strict";bW=class{constructor(e){this.value=e}deref(){return this.value}},xW=()=>typeof WeakRef>"u"?bW:WeakRef,FE=xW(),yW=0,sf=1;fy=Symbol("NOT_FOUND");VE=e=>Array.isArray(e)?e:[e];EW=(e,t)=>e===t});var BE=a(()=>{"use strict";gy()});var jE,PW,IW,Zse,zE=a(()=>{"use strict";Ft();gy();BE();jE={maxSize:1,equalityCheck:Object.is},PW=HE({memoize:my,memoizeOptions:jE}),IW=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...jE,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[f=>f,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(je(2));return(f,m,h,b)=>{let v=f.__cacheKey__;v||(v={id:i},f.__cacheKey__=v,i+=1);let g=r.get(v);if(!g){let y=l,x=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{y=[...l.slice(0,-1),()=>x[0],s];break}case 2:{y=[...l.slice(0,-1),()=>x[0],()=>x[1],s];break}default:{y=[...l.slice(0,-1),()=>x[0],()=>x[1],()=>x[2],s];break}}o&&(y=[...y,o]),g=PW(...y),g.selectorArgs=x,r.set(v,g)}switch(p){case 3:g.selectorArgs[2]=b;case 2:g.selectorArgs[1]=h;case 1:g.selectorArgs[0]=m;case 0:default:}switch(p){case 0:return g(f);case 1:return g(f,m);case 2:return g(f,m,h);default:return g(f,m,h,b)}}}},Zse=IW()});var WE=Ze(UE=>{"use strict";var Wa=P();function NW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var AW=typeof Object.is=="function"?Object.is:NW,MW=Wa.useState,OW=Wa.useEffect,DW=Wa.useLayoutEffect,LW=Wa.useDebugValue;function VW(e,t){var o=t(),n=MW({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return DW(function(){r.value=o,r.getSnapshot=t,hy(r)&&i({inst:r})},[e,o,t]),OW(function(){return hy(r)&&i({inst:r}),e(function(){hy(r)&&i({inst:r})})},[e]),LW(o),o}function hy(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!AW(e,o)}catch{return!0}}function FW(e,t){return t()}var HW=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?FW:VW;UE.useSyncExternalStore=Wa.useSyncExternalStore!==void 0?Wa.useSyncExternalStore:HW});var Xl=Ze((eae,$E)=>{"use strict";$E.exports=WE()});var qE=Ze(GE=>{"use strict";var af=P(),BW=Xl();function jW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var zW=typeof Object.is=="function"?Object.is:jW,UW=BW.useSyncExternalStore,WW=af.useRef,$W=af.useEffect,GW=af.useMemo,qW=af.useDebugValue;GE.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=WW(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=GW(function(){function d(h){if(!p){if(p=!0,u=h,h=n(h),r!==void 0&&s.hasValue){var b=s.value;if(r(b,h))return f=b}return f=h}if(b=f,zW(u,h))return b;var v=n(h);return r!==void 0&&r(b,v)?(u=h,b):(u=h,f=v)}var p=!1,u,f,m=o===void 0?null:o;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,o,n,r]);var l=UW(e,i[0],i[1]);return $W(function(){s.hasValue=!0,s.value=l},[l]),qW(l),l}});var KE=Ze((oae,YE)=>{"use strict";YE.exports=qE()});function ZE(){return xy}function JE(e){by.push(e)}function Zl(e){let t=(o,n)=>{let r=Ye(YW).current,i;try{xy=r;for(let s of by)s.before(r);i=e(o,n);for(let s of by)s.after(r);r.didInitialize=!0}finally{xy=void 0}return i};return t.displayName=e.displayName||e.name,t}function cf(e){return XE.forwardRef(Zl(e))}function YW(){return{didInitialize:!1}}var XE,by,xy,$a=a(()=>{"use strict";XE=c(P(),1);so();by=[]});function lf(e,t,o,n,r){return XW(e,t,o,n,r)}function ZW(e,t,o,n,r){let i=QE.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,yy.useSyncExternalStore)(e.subscribe,i,i)}function JW(e,t,o,n,r){let i=ZE();if(!i)return ZW(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function QW(e,t,o,n,r){return(0,e5.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var QE,yy,e5,KW,XW,df=a(()=>{"use strict";QE=c(P(),1),yy=c(Xl(),1),e5=c(KE(),1);iu();$a();KW=ka(19),XW=KW?JW:QW;JE({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,yy.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var pf,wy=a(()=>{"use strict";df();pf=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return lf(this,t,o,n,r)}}});var Ms,cn,t5=a(()=>{"use strict";"use client";Ms=c(P(),1);wy();df();Ge();Ce();bt();cn=class extends pf{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){Ms.useDebugValue(t);let n=this;j(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;j(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);j(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){Ms.useDebugValue(t);let n=this,r=o!==void 0;j(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return Ms.useDebugValue(t),lf(this,this.selectors[t],o,n,r)}useContextCallback(t,o){Ms.useDebugValue(t);let n=q(o??Le);this.context[t]=n}useStateSetter(t){let o=Ms.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var uf,e$,t$,o5,n5=a(()=>{"use strict";"use client";uf=c(P(),1),e$=c(Zn(),1),t$=c(Xl(),1),o5=c(S(),1)});var Ga=a(()=>{"use strict";LE();zE();df();wy();t5();n5()});var Wr=a(()=>{"use strict";wo();Ba();rn();Ha();$u()});var o$,qa,vy=a(()=>{"use strict";Ga();bE();Wr();o$={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},qa=class extends cn{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:hE(),nested:n,triggerElements:i},o$),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&Ak(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function mf(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new qa({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve}}function i5(e,t){return t!==void 0&&ff(e)&&Jl(e)===t}function n$(e,t){return i5(e,t)?!0:t!==void 0&&ff(e)&&Jl(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Jl,ff,r5,gf,s5=a(()=>{"use strict";bt();vy();Jl=e=>e.triggerIdProp??e.activeTriggerId,ff=e=>e.openProp??e.open,r5=e=>(e.popupElement?.id??e.floatingId)||void 0;gf={open:ff,mounted:e=>e.mounted,transitionStatus:e=>ff(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Jl,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:r5,isTriggerActive:(e,t)=>t!==void 0&&Jl(e)===t,isOpenedByTrigger:(e,t)=>i5(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Jl(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>n$(e,t)?r5(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function hf(e){let t=_y.useCallback(n=>e===void 0?Le:e.subscribeStore(n),[e]),o=_y.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,a5.useSyncExternalStore)(t,o,()=>e?.serverStore)}var _y,a5,c5=a(()=>{"use strict";"use client";_y=c(P(),1),a5=c(Xl(),1);bt()});var ln=a(()=>{"use strict";EE();Zu();uy();DE();s5();c5()});function Sy(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=Si(),i=Ii()!=null,s=Ye(()=>new qa({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new lr,floatingId:r,syncOnly:!1,nested:i})).current;return j(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ee(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var l5=a(()=>{"use strict";"use client";ct();kl();Ce();so();ln();Ur();vy()});function Cy(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=dr.useRef(!1),l=dr.useRef(null),d=dr.useRef(!0),p=nt();dr.useEffect(()=>{let f=e.select("domReferenceElement");if(!o)return;let m=Fe(f);function h(){let g=e.select("domReferenceElement");!e.select("open")&&Oe(g)&&g===zt(_e(g))&&(s.current=!0,l.current=g)}function b(){d.current=!0}function v(){d.current=!1}return lo(Se(m,"blur",h),Ry&&Se(m,"keydown",b,!0),Ry&&Se(m,"pointerdown",v,!0))},[e,o]),dr.useEffect(()=>{if(!o)return;function f(m){if(m.reason===te.triggerPress||m.reason===te.escapeKey){let h=e.select("domReferenceElement");Ee(h)&&(l.current=h,s.current=!0)}}return r.on("openchange",f),()=>{r.off("openchange",f)}},[r,o,e]);let u=dr.useMemo(()=>{function f(){s.current=!1,l.current=null}return{onMouseLeave(){f()},onFocus(m){let h=m.currentTarget;if(s.current){if(l.current===h)return;f()}let b=Ke(m.nativeEvent);if(Ee(b)){if(Ry&&!m.relatedTarget){if(!d.current&&!Fr(b))return}else if(!Fk(b))return}let v=ki(m.relatedTarget,e.context.triggerElements),{nativeEvent:g,currentTarget:y}=m;if(e.select("open")&&v||!n){e.setOpen(!0,ue(te.triggerFocus,g,y));return}p.start(n,()=>{s.current||e.setOpen(!0,ue(te.triggerFocus,g,y))})},onBlur(m){f();let h=m.relatedTarget,b=m.nativeEvent,v=Ee(h)&&h.hasAttribute(cr("focus-guard"))&&h.getAttribute("data-type")==="outside";p.start(0,()=>{let g=e.select("domReferenceElement"),y=zt(_e(g));!h&&y===g||de(i.current.floatingContext?.refs.floating.current,y)||de(g,y)||v||ki(h??y,e.context.triggerElements)||e.setOpen(!1,ue(te.triggerFocus,b))})}}},[i,n,e,p]);return dr.useMemo(()=>o?{reference:u,trigger:u}:{},[o,u])}var dr,Ry,d5=a(()=>{"use strict";"use client";dr=c(P(),1);rr();nn();Cs();jt();ao();ct();jl();wo();ut();ft();Ry=Qe.os.mac&&Qe.engine.webkit});function Ya(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&bf.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),bf.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function xf(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=bf.get(o);i&&i!==e&&Ya(i),Ya(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,bf.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Ka(e){let t=e.context.dataRef.current,o=Ye(()=>t.hoverInteractionState??ky.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Ea(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var ky,bf,yf=a(()=>{"use strict";"use client";au();so();ao();Wr();ky=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new yo;restTimeout=new yo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},bf=new WeakMap});function Ty(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=an(),u=Ii(),f=Ka(e),m=nt(),h=q(()=>Ou(d.current.openEvent?.type,f.interactedInside)),b=q(()=>Hk(d.current.openEvent?.type)),v=q(()=>{Ya(f)});j(()=>{i||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,v())},[i,f,v]),Ey.useEffect(()=>v,[v]),j(()=>{if(o&&i&&f.handleCloseOptions?.blockPointerEvents&&b()&&Ee(l)&&s){let g=l,y=s,x=_e(s),C=p?.nodesRef.current.find(k=>k.id===u)?.context?.elements.floating;C&&(C.style.pointerEvents="");let w=f.pointerEventsScopeElement!==y?f.pointerEventsScopeElement:null,_=C!==y?C:null,R=f.handleCloseOptions?.getScope?.()??w??_??Nn(g,"[data-rootownerid]")??x.body;return xf(f,{scopeElement:R,referenceElement:g,floatingElement:y}),()=>{v()}}},[o,i,l,s,f,b,p,u,v]),Ey.useEffect(()=>{if(!o)return;function g(){return!!(p&&u&&sn(p.nodesRef.current,u).length>0)}function y(k){let E=Mn(n,"close",f.pointerType),N=()=>{e.setOpen(!1,ue(te.triggerHover,k)),p?.events.emit("floating.closed",k)};E?f.openChangeTimeout.start(E,N):(f.openChangeTimeout.clear(),N())}function x(k){let E=Ke(k);if(!Wx(E)){f.interactedInside=!1;return}f.interactedInside=Nn(E,"[aria-haspopup]")!=null}function C(){f.openChangeTimeout.clear(),m.clear(),p?.events.off("floating.closed",_),v()}function w(k){if(g()&&p){p.events.on("floating.closed",_);return}if(ki(k.relatedTarget,e.context.triggerElements))return;let E=d.current.floatingContext?.nodeId??r,N=k.relatedTarget;if(!(p&&E&&Ee(N)&&sn(p.nodesRef.current,E,!1).some(O=>de(O.context?.elements.floating,N)))){if(f.handler){f.handler(k);return}v(),b()&&!h()&&y(k)}}function _(k){!p||!u||g()||m.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,ue(te.triggerHover,k)),p.events.emit("floating.closed",k)})}let R=s;return lo(R&&Se(R,"mouseenter",C),R&&Se(R,"mouseleave",w),R&&Se(R,"pointerdown",x,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,h,v,f,p,u,m])}var Ey,p5=a(()=>{"use strict";"use client";Ey=c(P(),1);rr();Cs();Ce();jt();Ge();ao();ct();ut();ft();Ur();wo();Ba();yf();Dl()});function Py(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=r$,externalTree:p,isActiveTrigger:u=!0,getHandleCloseContext:f,isClosing:m,shouldOpen:h,guardStaleOpen:b=!1}=t,{dataRef:v,events:g}=e.context,y=an(p),x=Ka(e),C=Ai.useRef(!1),w=Je(r),_=Je(n),R=Je(s),k=Je(o),E=Je(h),N=Je(m),M=q(()=>Ou(v.current.openEvent?.type,x.interactedInside)),O=q(()=>E.current?.()!==!1),U=q((I,D,X)=>{let B=e.context.triggerElements;if(B.hasElement(D))return!I||!de(I,D);if(!Ee(X))return!1;let V=X;return B.hasMatchingElement(H=>de(H,V))&&(!I||!de(I,V))}),A=q(()=>{if(!x.handler)return;_e(e.select("domReferenceElement")).removeEventListener("mousemove",x.handler),x.handler=void 0}),L=q(()=>{Ya(x)});return u&&(x.handleCloseOptions=r?.__options),Ai.useEffect(()=>A,[A]),Ai.useEffect(()=>{if(!o)return;function I(D){D.open?C.current=!1:(C.current=D.reason===te.triggerHover,A(),x.openChangeTimeout.clear(),x.restTimeout.clear(),x.blockMouseMove=!0,x.restTimeoutPending=!1)}return g.on("openchange",I),()=>{g.off("openchange",I)}},[o,g,x,A]),Ai.useEffect(()=>{if(!o)return;function I(Y,$=!0){let Q=Mn(_.current,"close",x.pointerType);Q?x.openChangeTimeout.start(Q,()=>{e.setOpen(!1,ue(te.triggerHover,Y)),y?.events.emit("floating.closed",Y)}):$&&(x.openChangeTimeout.clear(),e.setOpen(!1,ue(te.triggerHover,Y)),y?.events.emit("floating.closed",Y))}let D=d.current??(u?e.select("domReferenceElement"):null);if(!Ee(D))return;function X(Y){if(x.openChangeTimeout.clear(),x.blockMouseMove=!1,i&&!zo(x.pointerType))return;let $=$x(R.current),Q=Mn(_.current,"open",x.pointerType),F=Ke(Y),W=Y.currentTarget??null,Z=e.select("domReferenceElement"),K=W;if(Ee(F)&&!e.context.triggerElements.hasElement(F)){for(let ae of e.context.triggerElements.elements())if(de(ae,F)){K=ae;break}}Ee(W)&&Ee(Z)&&!e.context.triggerElements.hasElement(W)&&de(W,Z)&&(K=Z);let me=K==null?!1:U(Z,K,F),oe=e.select("open"),be=N.current?.()??e.select("transitionStatus")==="ending",ve=!oe&&be&&C.current,ce=!me&&Ee(K)&&Ee(Z)&&de(Z,K)&&ve,xe=$>0&&!Q,ee=me&&(oe||ve)||ce,ge=!oe||me;if(ee){O()&&e.setOpen(!0,ue(te.triggerHover,Y,K));return}xe||(Q?x.openChangeTimeout.start(Q,()=>{ge&&O()&&e.setOpen(!0,ue(te.triggerHover,Y,K))}):ge&&O()&&e.setOpen(!0,ue(te.triggerHover,Y,K)))}function B(Y){if(M()){L();return}A();let $=e.select("domReferenceElement"),Q=_e($);x.restTimeout.clear(),x.restTimeoutPending=!1;let F=v.current.floatingContext??f?.();if(ki(Y.relatedTarget,e.context.triggerElements))return;if(w.current&&F){e.select("open")||x.openChangeTimeout.clear();let Z=d.current;x.handler=w.current({...F,tree:y,x:Y.clientX,y:Y.clientY,onClose(){L(),A(),k.current&&!M()&&Z===e.select("domReferenceElement")&&I(Y,!0)}}),Q.addEventListener("mousemove",x.handler),x.handler(Y);return}(x.pointerType==="touch"?!de(e.select("floatingElement"),Y.relatedTarget):!0)&&I(Y)}function V(Y){de(D,Y.relatedTarget)||(x.openChangeTimeout.clear(),x.restTimeout.clear(),x.restTimeoutPending=!1)}let H=b?Se(D,"mouseout",V):void 0;return l?lo(Se(D,"mousemove",X,{once:!0}),Se(D,"mouseenter",X),Se(D,"mouseleave",B),H):lo(Se(D,"mouseenter",X),Se(D,"mouseleave",B),H)},[A,L,v,_,e,o,w,x,u,U,M,i,l,R,d,y,k,f,N,O,b]),Ai.useMemo(()=>{if(!o)return;function I(D){x.pointerType=D.pointerType}return{onPointerDown:I,onPointerEnter:I,onMouseMove(D){let{nativeEvent:X}=D,B=D.currentTarget,V=e.select("domReferenceElement"),H=e.select("open"),Y=U(V,B,D.target);if(i&&!zo(x.pointerType))return;if(H&&Y&&x.handleCloseOptions?.blockPointerEvents){let F=e.select("floatingElement");if(F){let W=x.handleCloseOptions?.getScope?.()??B.ownerDocument.body;xf(x,{scopeElement:W,referenceElement:B,floatingElement:F})}}let $=$x(R.current);if(H&&!Y||$===0||!Y&&x.restTimeoutPending&&D.movementX**2+D.movementY**2<2)return;x.restTimeout.clear();function Q(){if(x.restTimeoutPending=!1,M())return;let F=e.select("open");!x.blockMouseMove&&(!F||Y)&&O()&&e.setOpen(!0,ue(te.triggerHover,X,B))}x.pointerType==="touch"?u5.flushSync(()=>{Q()}):Y&&H?Q():(x.restTimeoutPending=!0,x.restTimeout.start($,Q))}}},[o,x,M,U,i,e,R,O])}var Ai,u5,r$,f5=a(()=>{"use strict";"use client";Ai=c(P(),1),u5=c(Zn(),1);rr();Cs();jt();Ge();Ci();ct();ut();ft();Ur();wo();rn();yf();Dl();r$={current:null}});function m5(e){return Qe.engine.webkit&&e.movementX===0&&e.movementY===0}function vf(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function wf(e,t){return vf(t,e===Fx||e===Pu,e===Nl||e===Al)}function Iy(e,t,o){return vf(t,e===Pu,o?e===Nl:e===Al)||e==="Enter"||e===" "||e===""}function i$(e,t,o){return vf(t,o?e===Nl:e===Al,e===Pu)}function s$(e,t,o,n){let r=o?e===Al:e===Nl,i=e===Fx;return t==="both"||t==="horizontal"&&n?e==="Escape":vf(t,r,i)}function Ny(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:u=!1,virtual:f=!1,focusItemOnOpen:m="auto",focusItemOnHover:h=!0,openOnArrowKeyDown:b=!0,disabledIndices:v=void 0,orientation:g="vertical",triggerOrientation:y=g,parentOrientation:x,id:C,resetOnPointerLeave:w=!0,externalTree:_,nestedReturnFocusRef:R,grid:k}=t,E=k!=null,N=e.useState("open"),M=e.useState("floatingElement"),O=e.useState("domReferenceElement"),U=e.context.dataRef,A=Rs(M),L=Ol(O),I=Je(A),D=Ii(),X=an(_),B=to.useRef(m),V=to.useRef(s??-1),H=to.useRef(null),Y=to.useRef(!0),$=q(z=>{r(V.current===-1?null:V.current,z)}),Q=to.useRef(!!M),F=to.useRef(N),W=to.useRef(!1),Z=to.useRef(!1),K=to.useRef(null),me=Je(v),oe=Je(N),be=Je(s),ve=Je(w),ce=xo(),xe=xo(),ee=q(()=>{ce.cancel();function z(pe){f||(K.current=ja(pe,{sync:W.current,preventScroll:!0}))}let J=o.current[V.current],Te=Z.current;J&&z(J),(W.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[V.current]||J;if(!pe)return;J||z(pe),Ae&&(Te||!Y.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});j(()=>{U.current.orientation=g},[U,g]),j(()=>{N||(H.current=null),(!N||m!=="auto")&&(B.current=m)},[N,m]),j(()=>{i&&(N&&M?(V.current=s??-1,B.current&&s!=null&&(Z.current=!0,$())):Q.current&&(V.current=-1,$()))},[i,N,M,s,$]),j(()=>{if(i){if(!N){W.current=!1;return}if(M)if(n==null){if(W.current=!1,be.current!=null)return;if(Q.current&&(V.current=-1,ee()),(!F.current||!Q.current)&&B.current&&(H.current!=null||B.current===!0&&H.current==null)){let z=0,J=()=>{o.current[0]==null?(z<2&&(z?re=>xe.request(re):queueMicrotask)(J),z+=1):(V.current=H.current==null||Iy(H.current,y,u)||p?ks(o):Fa(o),H.current=null,$())};J()}}else jr(o.current,n)||(V.current=n,ee(),Z.current=!1)}},[i,N,M,n,be,p,o,y,u,$,ee,xe]),j(()=>{if(!i||M||!X||f||!Q.current)return;let z=X.nodesRef.current,J=z.find(pe=>pe.id===D)?.context?.elements.floating,Te=zt(_e(O??J??null)),re=z.some(pe=>pe.context&&de(pe.context.elements.floating,Te));J&&!re&&Y.current&&J.focus({preventScroll:!0})},[i,M,O,X,D,f]),j(()=>{F.current=N,Q.current=!!M});let ge=n!=null,ae=q(z=>{if(!oe.current)return;let J=o.current.indexOf(z.currentTarget);J!==-1&&(V.current!==J||n!==J)&&(V.current=J,$(z))}),Re=q(()=>x??X?.nodesRef.current.find(z=>z.id===D)?.context?.dataRef?.current.orientation),Xe=q(()=>ks(o,me.current)),le=q(z=>{if(Y.current=!1,W.current=!0,z.which===229||!oe.current&&z.currentTarget===I.current)return;if(p&&s$(z.key,g,u,E)){wf(z.key,Re())||No(z),e.setOpen(!1,ue(te.listNavigation,z.nativeEvent));let pe=R?.current??O;Oe(pe)&&pe.focus();return}n!=null&&n!==V.current&&!jr(o.current,n)&&(V.current=n);let J=V.current,Te=ks(o,v),re=Fa(o,v);if(L||(z.key==="Home"&&(No(z),V.current=Te,$(z)),z.key==="End"&&(No(z),V.current=re,$(z))),k!=null){let pe=k(z,V.current,o,g,d,u,v,Te,re);if(pe!=null&&pe!==V.current&&(V.current=pe,$(z)),g==="both")return}if(wf(z.key,g)){No(z);let pe=zt(z.currentTarget.ownerDocument);if(N&&!f&&de(z.currentTarget,pe)&&!o.current.some(tt=>tt!=null&&de(tt,pe))){V.current=Iy(z.key,g,u)?Te:re,$(z),n===V.current&&ee();return}let{index:Pt,wrapped:ht}=Xk(o.current,J,{decrement:!Iy(z.key,g,u),loopFocus:d,allowEscape:l,disabledIndices:v,minIndex:Te,maxIndex:re});ht&&(W.current=!1),V.current=Pt,$(z)}}),Ae=to.useMemo(()=>({onFocus(J){W.current=!0,ae(J)},onClick({currentTarget:J}){f||J.focus({preventScroll:!0})},onMouseMove(J){m5(J)||(W.current=!0,Z.current=!1,h&&ae(J))},onPointerLeave(J){if(!oe.current||!Y.current||J.pointerType==="touch")return;W.current=!0;let Te=J.relatedTarget;if(!(!h||o.current.includes(Te))&&ve.current&&(K.current?.(),K.current=null,V.current=-1,$(J),!f)){let re=I.current,pe=zt(_e(re));re&&de(re,pe)&&re.focus({preventScroll:!0})}}}),[ae,oe,I,h,o,$,ve,f]),ne=to.useMemo(()=>f&&N&&ge&&{"aria-activedescendant":`${C}-${n}`},[f,N,ge,C,n]),Ie=to.useMemo(()=>({...L?{}:ne,onKeyDown(z){if(z.key==="Tab"&&z.shiftKey&&N&&!f){let J=Ke(z.nativeEvent);if(J&&!de(I.current,J))return;No(z);let Te=ue(te.focusOut,z.nativeEvent);e.setOpen(!1,Te);let re=R?.current??O;!Te.isCanceled&&Oe(re)&&re.focus();return}le(z)},onPointerMove(z){m5(z)||(Y.current=!0)}}),[ne,le,I,L,e,N,f,O,R]),it=to.useMemo(()=>{function z(re){e.setOpen(!0,ue(te.listNavigation,re.nativeEvent,re.currentTarget))}function J(re){m==="auto"&&ir(re.nativeEvent)&&(B.current=!f)}function Te(re){B.current=m,m==="auto"&&Ma(re.nativeEvent)&&(B.current=!0)}return{onKeyDown(re){let pe=e.select("open");Y.current=!1;let Pt=re.key.startsWith("Arrow"),ht=i$(re.key,Re(),u),tt=wf(re.key,pe?g:y),Vt=(p?ht:tt)||re.key==="Enter"||re.key.trim()==="";if(f&&pe&&(!p||Fr(re.currentTarget)))return le(re);if(!(!pe&&!b&&Pt)){if(Vt){let Fo=wf(re.key,Re());H.current=p&&Fo?null:re.key}if(p){ht&&(No(re),pe?(V.current=Xe(),$(re),f&&I.current?.focus()):z(re));return}tt&&(be.current!=null&&(V.current=be.current),No(re),!pe&&b?z(re):le(re),pe&&$(re))}},onFocus(re){re.target===re.currentTarget&&e.select("open")&&!f&&(V.current=-1,$(re))},onPointerDown:Te,onPointerEnter:Te,onMouseDown:J,onClick:J}},[le,m,Xe,p,$,e,b,g,y,Re,u,be,f,I]),pt=to.useMemo(()=>({...ne,...it}),[ne,it]);return to.useMemo(()=>i?{reference:pt,floating:Ie,item:Ae,trigger:it}:{},[i,pt,Ie,it,Ae])}var to,g5=a(()=>{"use strict";"use client";to=c(P(),1);Jn();Ce();jt();Ge();Ci();nn();ct();ut();ft();Ur();Ha();Iu();wo();ey();rn()});function Ay(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:u=null}=t,f=q(l),m=e.useState("open"),h=nt(),b=Os.useRef(""),v=Os.useRef(u??r??-1),g=Os.useRef(null),y=q(w=>{function _(L){return n?.current[L]}function R(L){let I=_(L);return I&&!Es(I)||I?.matches(":disabled")?!1:s==null||!zr(tn,L,s)}function k(L,I,D=0){if(L.length===0)return-1;let X=(D%L.length+L.length)%L.length,B=I.toLowerCase();for(let V=0;V<L.length;V+=1){let H=(X+V)%L.length;if(!(!L[H]?.toLowerCase().startsWith(B)||!R(H)))return H}return-1}let E=o.current;if(b.current.length>0&&w.key===" "&&(No(w),f?.(!0)),b.current.length>0&&b.current[0]!==" "&&k(E,b.current)===-1&&w.key!==" "&&f?.(!1),E==null||w.key.length!==1||w.ctrlKey||w.metaKey||w.altKey)return;m&&w.key!==" "&&(No(w),f?.(!0));let N=b.current==="";N&&(v.current=u??r??-1),E.every((L,I)=>L&&R(I)?L[0]?.toLowerCase()!==L[1]?.toLowerCase():!0)&&b.current===w.key&&(b.current="",v.current=g.current),b.current+=w.key,h.start(p,()=>{b.current="",v.current=g.current,f?.(!1)});let U=((N?u??r??-1:v.current)??0)+1,A=k(E,b.current,U);A!==-1?(i?.(A,w),g.current=A):w.key!==" "&&(b.current="",f?.(!1))}),x=q(w=>{let _=w.relatedTarget,R=e.select("domReferenceElement"),k=e.select("floatingElement");de(R,_)||de(k,_)||(h.clear(),b.current="",v.current=g.current,f?.(!1))});j(()=>{!m&&u!==null||(h.clear(),g.current=null,b.current!==""&&(b.current="",f?.(!1)))},[m,u,h,f]);let C=Os.useMemo(()=>({onKeyDown:y,onBlur:x}),[y,x]);return Os.useMemo(()=>d?{reference:C,floating:C}:{},[d,C])}var Os,h5=a(()=>{"use strict";"use client";Os=c(P(),1);Ce();Ge();ao();bt();Ha();wo();rn()});function _f(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function Sf(e,t,o,n,r,i,s,l,d,p){let u=!1;return _f(e,t,o,n,r,i)&&(u=!u),_f(e,t,r,i,s,l)&&(u=!u),_f(e,t,s,l,d,p)&&(u=!u),_f(e,t,d,p,o,n)&&(u=!u),u}function c$(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function Rf(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function My(e={}){let{blockPointerEvents:t=!1}=e,o=new yo,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:u})=>{let f=s?.split("-")[0],m=!1,h=null,b=null,v=typeof performance<"u"?performance.now():0;function g(x,C){let w=performance.now(),_=w-v;if(h===null||b===null||_===0)return h=x,b=C,v=w,!1;let R=x-h,k=C-b,E=R*R+k*k,N=_*_*a$;return h=x,b=C,v=w,E<N}function y(){o.clear(),d()}return function(C){o.clear();let w=l.domReference,_=l.floating;if(!w||!_||f==null||r==null||i==null)return;let{clientX:R,clientY:k}=C,E=Ke(C),N=C.type==="mouseleave",M=de(_,E),O=de(w,E);if(M&&(m=!0,!N))return;if(O&&(m=!1,!N)){m=!0;return}if(N&&Ee(C.relatedTarget)&&de(_,C.relatedTarget))return;function U(){return!!(u&&sn(u.nodesRef.current,p).length>0)}function A(){U()||y()}if(U())return;let L=w.getBoundingClientRect(),I=_.getBoundingClientRect(),D=r>I.right-I.width/2,X=i>I.bottom-I.height/2,B=I.width>L.width,V=I.height>L.height,H=(B?L:I).left,Y=(B?L:I).right,$=(V?L:I).top,Q=(V?L:I).bottom;if(f==="top"&&i>=L.bottom-1||f==="bottom"&&i<=L.top+1||f==="left"&&r>=L.right-1||f==="right"&&r<=L.left+1){A();return}let F=!1;switch(f){case"top":F=Rf(R,k,H,L.top+1,Y,I.bottom-1);break;case"bottom":F=Rf(R,k,H,I.top+1,Y,L.bottom-1);break;case"left":F=Rf(R,k,I.right-1,Q,L.left+1,$);break;case"right":F=Rf(R,k,L.right-1,Q,I.left+1,$);break;default:}if(F)return;if(m&&!c$(R,k,L)){A();return}if(!N&&g(R,k)){A();return}let W=!1;switch(f){case"top":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i+st+1,be=D||B?I.bottom-st:I.top,ve=D?B?I.bottom-st:I.top:I.bottom-st;W=Sf(R,k,K,oe,me,oe,I.left,be,I.right,ve);break}case"bottom":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i-st,be=D||B?I.top+st:I.bottom,ve=D?B?I.top+st:I.bottom:I.top+st;W=Sf(R,k,K,oe,me,oe,I.left,be,I.right,ve);break}case"left":{let Z=V?st/2:st*4,K=V||X?i+Z:i-Z,me=V?i-Z:X?i+Z:i-Z,oe=r+st+1,be=X||V?I.right-st:I.left,ve=X?V?I.right-st:I.left:I.right-st;W=Sf(R,k,be,I.top,ve,I.bottom,oe,K,oe,me);break}case"right":{let Z=V?st/2:st*4,K=V||X?i+Z:i-Z,me=V?i-Z:X?i+Z:i-Z,oe=r-st,be=X||V?I.left+st:I.right,ve=X?V?I.left+st:I.right:I.left+st;W=Sf(R,k,oe,K,oe,me,be,I.top,ve,I.bottom);break}default:}W?m||o.start(40,A):A()}};return n.__options={...e,blockPointerEvents:t},n}var b5,a$,st,x5=a(()=>{"use strict";ct();ao();wo();Ba();b5=.1,a$=b5*b5,st=.5});function y5(e,t,o){let{reference:n,floating:r}=e,i=Ao(t),s=Hl(t),l=Fl(s),d=Qt(t),p=i==="y",u=n.x+n.width/2-r.width/2,f=n.y+n.height/2-r.height/2,m=n[l]/2-r[l]/2,h;switch(d){case"top":h={x:u,y:n.y-r.height};break;case"bottom":h={x:u,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:f};break;case"left":h={x:n.x-r.width,y:f};break;default:h={x:n.x,y:n.y}}let b=Uo(t);return b&&(h[s]+=m*(b==="end"?1:-1)*(o&&p?-1:1)),h}async function w5(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:u="viewport",elementContext:f="floating",altBoundary:m=!1,padding:h=0}=ar(t,e),b=ju(h),g=l[m?f==="floating"?"reference":"floating":f],y=Hr(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(g)))==null||o?g:g.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:u,strategy:d})),x=f==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,C=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),w=await(i.isElement==null?void 0:i.isElement(C))&&await(i.getScale==null?void 0:i.getScale(C))||{x:1,y:1},_=Hr(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:x,offsetParent:C,strategy:d}):x);return{top:(y.top-_.top+b.top)/w.y,bottom:(_.bottom-y.bottom+b.bottom)/w.y,left:(y.left-_.left+b.left)/w.x,right:(_.right-y.right+b.right)/w.x}}async function d$(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=Qt(o),l=Uo(o),d=Ao(o)==="y",p=S5.has(s)?-1:1,u=i&&d?-1:1,f=ar(t,e),{mainAxis:m,crossAxis:h,alignmentAxis:b}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return l&&typeof b=="number"&&(h=l==="end"?b*-1:b),d?{x:h*u,y:m*p}:{x:m*p,y:h*u}}var l$,v5,_5,S5,R5,C5,k5,E5,T5=a(()=>{"use strict";Br();Br();l$=50,v5=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:w5},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:u,y:f}=y5(p,n,d),m=n,h=0,b={};for(let v=0;v<i.length;v++){let g=i[v];if(!g)continue;let{name:y,fn:x}=g,{x:C,y:w,data:_,reset:R}=await x({x:u,y:f,initialPlacement:n,placement:m,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});u=C??u,f=w??f,b[y]={...b[y],..._},R&&h<l$&&(h++,typeof R=="object"&&(R.placement&&(m=R.placement),R.rects&&(p=R.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):R.rects),{x:u,y:f}=y5(p,m,d)),v=-1)}return{x:u,y:f,placement:m,strategy:r,middlewareData:b}},_5=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:u=!0,crossAxis:f=!0,fallbackPlacements:m,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:v=!0,...g}=ar(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let y=Qt(r),x=Ao(l),C=Qt(l)===l,w=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=m||(C||!v?[Ll(l)]:Yk(l)),R=b!=="none";!m&&R&&_.push(...Kk(l,v,b,w));let k=[l,..._],E=await d.detectOverflow(t,g),N=[],M=((n=i.flip)==null?void 0:n.overflows)||[];if(u&&N.push(E[y]),f){let L=qk(r,s,w);N.push(E[L[0]],E[L[1]])}if(M=[...M,{placement:r,overflows:N}],!N.every(L=>L<=0)){var O,U;let L=(((O=i.flip)==null?void 0:O.index)||0)+1,I=k[L];if(I&&(!(f==="alignment"?x!==Ao(I):!1)||M.every(B=>Ao(B.placement)===x?B.overflows[0]>0:!0)))return{data:{index:L,overflows:M},reset:{placement:I}};let D=(U=M.filter(X=>X.overflows[0]<=0).sort((X,B)=>X.overflows[1]-B.overflows[1])[0])==null?void 0:U.placement;if(!D)switch(h){case"bestFit":{var A;let X=(A=M.filter(B=>{if(R){let V=Ao(B.placement);return V===x||V==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(V=>V>0).reduce((V,H)=>V+H,0)]).sort((B,V)=>B[1]-V[1])[0])==null?void 0:A[0];X&&(D=X);break}case"initialPlacement":D=l;break}if(r!==D)return{reset:{placement:D}}}return{}}}},S5=new Set(["left","top"]);R5=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await d$(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},C5=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:x=>{let{x:C,y:w}=x;return{x:C,y:w}}},...p}=ar(e,t),u={x:o,y:n},f=await i.detectOverflow(t,p),m=Ao(r),h=Bu(m),b=u[h],v=u[m],g=(x,C)=>Hu(C+f[x==="y"?"top":"left"],C,C-f[x==="y"?"bottom":"right"]);s&&(b=g(h,b)),l&&(v=g(m,v));let y=d.fn({...t,[h]:b,[m]:v});return{...y,data:{x:y.x-o,y:y.y-n,enabled:{[h]:s,[m]:l}}}}}},k5=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:u=!0,crossAxis:f=!0}=ar(e,t),m={x:r,y:i},h=Ao(s),b=Bu(h),v=m[b],g=m[h],y=ar(p,t),x=typeof y=="number"?{mainAxis:y,crossAxis:0}:{mainAxis:(o=y.mainAxis)!=null?o:0,crossAxis:(n=y.crossAxis)!=null?n:0};if(u){let _=b==="y"?"height":"width",R=l.reference[b]-l.floating[_]+x.mainAxis,k=l.reference[b]+l.reference[_]-x.mainAxis;v<R?v=R:v>k&&(v=k)}if(f){var C,w;let _=b==="y"?"width":"height",R=S5.has(Qt(s)),k=l.reference[h]-l.floating[_]+(R&&((C=d.offset)==null?void 0:C[h])||0)+(R?0:x.crossAxis),E=l.reference[h]+l.reference[_]+(R?0:((w=d.offset)==null?void 0:w[h])||0)-(R?x.crossAxis:0);g<k?g=k:g>E&&(g=E)}return{[b]:v,[h]:g}}}},E5=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=ar(e,t),d=await r.detectOverflow(t,l),p=Qt(o),u=Uo(o),f=Ao(o)==="y",{width:m,height:h}=n.floating,b,v;p==="top"||p==="bottom"?(b=p,v=u===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=p,b=u==="end"?"top":"bottom");let g=h-d.top-d.bottom,y=m-d.left-d.right,x=Ei(h-d[b],g),C=Ei(m-d[v],y),w=t.middlewareData.shift,_=!w,R=x,k=C;w!=null&&w.enabled.x&&(k=y),w!=null&&w.enabled.y&&(R=g),_&&!u&&(f?k=m-2*On(d.left,d.right):R=h-2*On(d.top,d.bottom)),await s({...t,availableWidth:k,availableHeight:R});let E=await r.getDimensions(i.floating);return m!==E.width||h!==E.height?{reset:{rects:!0}}:{}}}}});function N5(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=Ti(o)!==i||Ti(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function Dy(e){return Ee(e)?e:e.contextElement}function Xa(e){let t=Dy(e);if(!Oe(t))return sr(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=N5(t),s=(i?Ti(o.width):o.width)/n,l=(i?Ti(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function A5(e){let t=Fe(e);return!_u()||!t.visualViewport?p$:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function u$(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Fe(e)}function Ds(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=Dy(e),s=sr(1);t&&(n?Ee(n)&&(s=Xa(n)):s=Xa(e));let l=u$(i,o,n)?A5(i):sr(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,u=r.width/s.x,f=r.height/s.y;if(i&&n){let m=Fe(i),h=Ee(n)?Fe(n):n,b=m,v=Su(b);for(;v&&h!==b;){let g=Xa(v),y=v.getBoundingClientRect(),x=Bt(v),C=y.left+(v.clientLeft+parseFloat(x.paddingLeft))*g.x,w=y.top+(v.clientTop+parseFloat(x.paddingTop))*g.y;d*=g.x,p*=g.y,u*=g.x,f*=g.y,d+=C,p+=w,b=Fe(v),v=Su(b)}}return Hr({width:u,height:f,x:d,y:p})}function Cf(e,t){let o=Tl(e).scrollLeft;return t?t.left+o:Ds(or(e)).left+o}function M5(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-Cf(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function f$(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=or(n),l=t?El(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=sr(1),u=sr(0),f=Oe(n);if((f||!i)&&((Nt(n)!=="body"||vs(s))&&(d=Tl(n)),f)){let h=Ds(n);p=Xa(n),u.x=h.x+n.clientLeft,u.y=h.y+n.clientTop}let m=s&&!f&&!i?M5(s,d):sr(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+u.x+m.x,y:o.y*p.y-d.scrollTop*p.y+u.y+m.y}}function m$(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function g$(e){let t=Tl(e),o=e.ownerDocument.body,n=On(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=On(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+Cf(e),s=-t.scrollTop;return Bt(o).direction==="rtl"&&(i+=On(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function b$(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Fe(e),i=or(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,u=0;if(s){let m=!_u()||t==="fixed";n?m||(p=-s.offsetLeft,u=-s.offsetTop):(l=s.width,d=s.height,m&&(p=s.offsetLeft,u=s.offsetTop))}if(Cf(i)<=0){let m=i.ownerDocument,h=m.body,b=getComputedStyle(h),v=m.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,g=Math.abs(i.clientWidth-h.clientWidth-v),y=getComputedStyle(i).scrollbarGutter==="stable both-edges"?g/2:g;y<=h$&&(l-=y)}return{width:l,height:d,x:p,y:u}}function x$(e,t){let o=Ds(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=Xa(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function P5(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=b$(e,o,t);else if(t==="document")n=g$(or(e));else if(Ee(t))n=x$(t,o);else{let r=A5(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Hr(n)}function y$(e,t){let o=t.get(e);if(o)return o;let n=Ri(e,[],!1).filter(l=>Ee(l)&&Nt(l)!=="body"),r=null,i=Bt(e).position==="fixed",s=i?tr(e):e;for(;Ee(s)&&!nr(s);){let l=Bt(s),d=vu(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(f=>f!==s):r=l,s=tr(s)}return t.set(e,n),n}function w$(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?El(t)?[]:y$(t,this._c):[].concat(o),n],l=P5(t,s[0],r),d=l.top,p=l.right,u=l.bottom,f=l.left;for(let m=1;m<s.length;m++){let h=P5(t,s[m],r);d=On(h.top,d),p=Ei(h.right,p),u=Ei(h.bottom,u),f=On(h.left,f)}return{width:p-f,height:u-d,x:f,y:d}}function v$(e){let{width:t,height:o}=N5(e);return{width:t,height:o}}function _$(e,t,o){let n=Oe(t),r=or(t),i=o==="fixed",s=Ds(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=sr(0);if((n||!i)&&((Nt(t)!=="body"||vs(r))&&(l=Tl(t)),n)){let m=Ds(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!n&&r&&(d.x=Cf(r));let p=r&&!n&&!i?M5(r,l):sr(0),u=s.left+l.scrollLeft-d.x-p.x,f=s.top+l.scrollTop-d.y-p.y;return{x:u,y:f,width:s.width,height:s.height}}function Oy(e){return Bt(e).position==="static"}function I5(e,t){if(!Oe(e)||Bt(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return or(e)===o&&(o=o.ownerDocument.body),o}function O5(e,t){let o=Fe(e);if(El(e))return o;if(!Oe(e)){let r=tr(e);for(;r&&!nr(r);){if(Ee(r)&&!Oy(r))return r;r=tr(r)}return o}let n=I5(e,t);for(;n&&rk(n)&&Oy(n);)n=I5(n,t);return n&&nr(n)&&Oy(n)&&!vu(n)?o:n||ik(e)||o}function R$(e){return Bt(e).direction==="rtl"}function D5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function C$(e,t,o){let n=null,r,i=or(e);function s(){var u;clearTimeout(r),(u=n)==null||u.disconnect(),n=null}function l(u,f){u===void 0&&(u=!1),f===void 0&&(f=1),s();let m=e.getBoundingClientRect(),{left:h,top:b,width:v,height:g}=m;if(u||t(),!v||!g)return;let y=Vl(b),x=Vl(i.clientWidth-(h+v)),C=Vl(i.clientHeight-(b+g)),w=Vl(h),R={rootMargin:-y+"px "+-x+"px "+-C+"px "+-w+"px",threshold:On(0,Ei(1,f))||1},k=!0;function E(N){let M=N[0].intersectionRatio;if(!D5(m,e.getBoundingClientRect()))return l();if(M!==f){if(!k)return l();M?l(!1,M):r=setTimeout(()=>{l(!1,1e-7)},1e3)}k=!1}try{n=new IntersectionObserver(E,{...R,root:i.ownerDocument})}catch{n=new IntersectionObserver(E,R)}n.observe(e)}let d=Fe(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function ed(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=Dy(e),u=r||i?[...p?Ri(p):[],...t?Ri(t):[]]:[];u.forEach(y=>{r&&y.addEventListener("scroll",o),i&&y.addEventListener("resize",o)});let f=p&&l?C$(p,o,i):null,m=-1,h=null;s&&(h=new ResizeObserver(y=>{let[x]=y;x&&x.target===p&&h&&t&&(h.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var C;(C=h)==null||C.observe(t)})),o()}),p&&!d&&h.observe(p),t&&h.observe(t));let b,v=d?Ds(e):null;d&&g();function g(){let y=Ds(e);v&&!D5(v,y)&&o(),v=y,b=requestAnimationFrame(g)}return o(),()=>{var y;u.forEach(x=>{r&&x.removeEventListener("scroll",o),i&&x.removeEventListener("resize",o)}),f?.(),(y=h)==null||y.disconnect(),h=null,d&&cancelAnimationFrame(b)}}var p$,h$,S$,Ql,L5,V5,F5,H5,B5,kf,Ly=a(()=>{"use strict";T5();Br();ct();p$=sr(0);h$=25;S$=async function(e){let t=this.getOffsetParent||O5,o=this.getDimensions,n=await o(e.floating);return{reference:_$(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};Ql={convertOffsetParentRelativeRectToViewportRelativeRect:f$,getDocumentElement:or,getClippingRect:w$,getOffsetParent:O5,getElementRects:S$,getClientRects:m$,getDimensions:v$,getScale:Xa,isElement:Ee,isRTL:R$};L5=R5,V5=C5,F5=_5,H5=E5,B5=k5,kf=(e,t,o)=>{let n=new Map,r=o??{},i={...Ql,...r.platform,_c:n};return v5(e,t,{...r,platform:i})}});function Tf(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!Tf(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!Tf(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function W5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function j5(e,t){let o=W5(e);return Math.round(t*o)/o}function Vy(e){let t=Ot.useRef(e);return Ef(()=>{t.current=e}),t}function $5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[u,f]=Ot.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[m,h]=Ot.useState(n);Tf(m,n)||h(n);let[b,v]=Ot.useState(null),[g,y]=Ot.useState(null),x=Ot.useCallback(B=>{B!==R.current&&(R.current=B,v(B))},[]),C=Ot.useCallback(B=>{B!==k.current&&(k.current=B,y(B))},[]),w=i||b,_=s||g,R=Ot.useRef(null),k=Ot.useRef(null),E=Ot.useRef(u),N=d!=null,M=Vy(d),O=Vy(r),U=Vy(p),A=Ot.useCallback(()=>{if(!R.current||!k.current)return;let B={placement:t,strategy:o,middleware:m};O.current&&(B.platform=O.current),kf(R.current,k.current,B).then(V=>{let H={...V,isPositioned:U.current!==!1};L.current&&!Tf(E.current,H)&&(E.current=H,U5.flushSync(()=>{f(H)}))})},[m,t,o,O,U]);Ef(()=>{p===!1&&E.current.isPositioned&&(E.current.isPositioned=!1,f(B=>({...B,isPositioned:!1})))},[p]);let L=Ot.useRef(!1);Ef(()=>(L.current=!0,()=>{L.current=!1}),[]),Ef(()=>{if(w&&(R.current=w),_&&(k.current=_),w&&_){if(M.current)return M.current(w,_,A);A()}},[w,_,A,M,N]);let I=Ot.useMemo(()=>({reference:R,floating:k,setReference:x,setFloating:C}),[x,C]),D=Ot.useMemo(()=>({reference:w,floating:_}),[w,_]),X=Ot.useMemo(()=>{let B={position:o,left:0,top:0};if(!D.floating)return B;let V=j5(D.floating,u.x),H=j5(D.floating,u.y);return l?{...B,transform:"translate("+V+"px, "+H+"px)",...W5(D.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:V,top:H}},[o,l,D.floating,u.x,u.y]);return Ot.useMemo(()=>({...u,update:A,refs:I,elements:D,floatingStyles:X}),[u,A,I,D,X])}var Ot,z5,U5,E$,T$,Ef,Fy,Hy,By,jy,zy,Uy=a(()=>{"use strict";Ly();Ly();Ot=c(P(),1),z5=c(P(),1),U5=c(Zn(),1),E$=typeof document<"u",T$=function(){},Ef=E$?z5.useLayoutEffect:T$;Fy=(e,t)=>{let o=L5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Hy=(e,t)=>{let o=V5(e);return{name:o.name,fn:o.fn,options:[e,t]}},By=(e,t)=>({fn:B5(e).fn,options:[e,t]}),jy=(e,t)=>{let o=F5(e);return{name:o.name,fn:o.fn,options:[e,t]}},zy=(e,t)=>{let o=H5(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var Wo=a(()=>{"use strict";zk();_E();Xu();SE();CE();kE();l5();d5();p5();f5();g5();h5();x5();Uy()});function G5({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,u]=Wy.useState(0),[f,m]=Wy.useState(0),h=p===0,b=As(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let g=Ke(v);if(h&&!i){if(s){let y=e.context.internalBackdropRef.current,x=e.context.backdropRef.current;return y||x?y===g||x===g||de(g,l)&&!g?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:h});return Tu(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(v,g)=>{!e.select("open")&&!e.select("mounted")||(u(v),m(g))}),j(()=>{!n&&!r&&(u(0),m(0))},[n,r]),j(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,f+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,f,t]),rf(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:f}),null}var Wy,q5=a(()=>{"use strict";"use client";Wy=c(P(),1);Ce();Lx();Wo();Wr();ln()});function Gt(e){let t=Pf.useContext($y);if(!e&&t===void 0)throw new Error(je(27));return t}var Pf,$y,pr=a(()=>{"use strict";"use client";Ft();Pf=c(P(),1),$y=Pf.createContext(void 0)});var Za,Gy=a(()=>{"use strict";Ga();Za=class extends cn{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function K5(){let e=new lr;return new Za(Object.freeze(X5(void 0,e)),Object.freeze(Z5(e)),Y5)}function X5(e,t,o,n=!1){return{...mf(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function Z5(e){return{popupRef:If.createRef(),backdropRef:If.createRef(),internalBackdropRef:If.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var If,Y5,Nf,qy=a(()=>{"use strict";If=c(P(),1);Ga();Gy();ln();Y5={...gf,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Nf=class extends cn{constructor(t,o,n){let r=new lr,i=X5(t,r,o,n);super(i,Z5(r),Y5)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(dy(this.state,t,o.trigger)))}}});function Q5(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:u,triggerId:f,defaultTriggerId:m=null}=t,h=e==="drawer",b=e==="alert-dialog",v=b?!0:d,g=b||l,y=b?"alertdialog":"dialog",x=Gt(!0),C=x!=null,w={modal:v,disablePointerDismissal:g,nested:C,role:y},_=Qu((O,U)=>new Nf({open:r,openProp:n,activeTriggerId:m,triggerIdProp:f,...w},O,U),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",f),_.useSyncedValues(w),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let R=_.useState("open"),k=_.useState("mounted"),E=_.useState("payload");OE(_,R),of(_);let{forceUnmount:N}=nf(R,_);J5.useImperativeHandle(p,()=>({unmount:N,close:()=>_.setOpen(!1,ue(te.imperativeAction))}),[N,_]);let M=R||k||u!=null;return(0,td.jsxs)($y.Provider,{value:_,children:[u&&(0,td.jsx)(ef,{handle:u,store:_}),M&&(0,td.jsx)(G5,{store:_,parentContext:x?.context,isDrawer:h}),typeof o=="function"?o({payload:E}):o]})}var J5,td,e2=a(()=>{"use strict";"use client";J5=c(P(),1);q5();pr();qy();ut();ft();ln();td=c(S(),1)});var t2,o2,n2=a(()=>{"use strict";"use client";t2=c(P(),1);pr();Me();fe();o2=t2.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Gt(),p=d.useState("open"),u=d.useState("nested"),f=d.useState("mounted"),m=d.useState("transitionStatus");return se("div",t,{state:{open:p,transitionStatus:m},ref:[d.context.backdropRef,o],stateAttributesMapping:Da,props:[{role:"presentation",hidden:!f,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!u})})});var r2,i2,s2=a(()=>{"use strict";"use client";r2=c(P(),1);pr();Me();Pl();ut();ft();i2=r2.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Gt(),u=p.useState("open"),{getButtonProps:f,buttonRef:m}=jo({disabled:s,native:l}),h={disabled:s};function b(v){u&&p.setOpen(!1,ue(te.closePress,v.nativeEvent))}return se("button",t,{state:h,ref:[o,m],props:[{onClick:b},d,f]})})});var a2,c2,l2=a(()=>{"use strict";"use client";a2=c(P(),1);pr();Me();Io();c2=a2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),se("p",t,{ref:o,props:[{id:p},l]})})});function Mf(){let e=Af.useContext(Yy);if(e===void 0)throw new Error(je(26));return e}var Af,Yy,Of=a(()=>{"use strict";"use client";Ft();Af=c(P(),1),Yy=Af.createContext(void 0)});function P$(e){return Oe(e)&&e.tagName==="INPUT"}function Xy(e){return!!(P$(e)&&e.selectionStart!=null||Oe(e)&&e.tagName==="TEXTAREA")}function Zy(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=d2(e,t,"left"),p=Df(e),u=Df(t);o==="ltr"&&(d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-u.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-u.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-u.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-u.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=d2(e,t,"top"),p=Df(e),u=Df(t);d-u.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-u.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function d2(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function Df(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Lf,Vf,Ff,Hf,Bf,jf,Ja,Ky,p2,od=a(()=>{"use strict";ct();Wr();Lf="ArrowUp",Vf="ArrowDown",Ff="ArrowLeft",Hf="ArrowRight",Bf="Home",jf="End",Ja=new Set([Lf,Vf,Ff,Hf,Bf,jf]),Ky="Shift",p2=[Ky,"Control","Alt","Meta"]});var u2,zf=a(()=>{"use strict";u2="--nested-dialogs"});var Gde,qde,Yde,Kde,f2,Uf=a(()=>{"use strict";fe();Gde=T.open,qde=T.closed,Yde=T.startingStyle,Kde=T.endingStyle,f2="data-nested-dialog-open"});var Wf,ew=a(()=>{"use strict";It();fe();Uf();Wf={...An,...Po,nestedDialogOpen(e){return e?{[f2]:""}:null}}});var m2,g2,h2,b2=a(()=>{"use strict";"use client";m2=c(P(),1);Wo();pr();Me();Of();_i();od();ln();zf();ew();g2=c(S(),1),h2=m2.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Gt(),u=p.useState("descriptionElementId"),f=p.useState("disablePointerDismissal"),m=p.useState("floatingRootContext"),h=p.useState("popupProps"),b=p.useState("modal"),v=p.useState("mounted"),g=p.useState("nested"),y=p.useState("nestedOpenDialogCount"),x=p.useState("open"),C=p.useState("openMethod"),w=p.useState("titleElementId"),_=p.useState("transitionStatus"),R=p.useState("role"),k=m.useState("floatingId");Mf(),To({open:x,ref:p.context.popupRef,onComplete(){x&&p.context.onOpenChangeComplete?.(!0)}});let E=l===void 0?AE(p.context.popupRef):l,N=y>0,M=p.useStateSetter("popupElement"),U=se("div",t,{state:{open:x,nested:g,transitionStatus:_,nestedDialogOpen:N},props:[h,{id:k,"aria-labelledby":w,"aria-describedby":u,role:R,...Ua,hidden:!v,onKeyDown(A){Ja.has(A.key)&&A.stopPropagation()},style:{[u2]:y}},d],ref:[o,p.context.popupRef,M],stateAttributesMapping:Wf});return(0,g2.jsx)(Gl,{context:m,openInteractionType:C,disabled:!v,closeOnFocusOut:!f,initialFocus:E,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:U})})});function Qa(e){return ka(19)?e:e?"true":void 0}var $f=a(()=>{"use strict";iu()});var x2,y2,Gf,tw=a(()=>{"use strict";x2=c(P(),1),y2=c(S(),1),Gf=x2.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,y2.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var w2,nd,v2,_2=a(()=>{"use strict";"use client";w2=c(P(),1);$f();Wo();pr();Of();tw();nd=c(S(),1),v2=w2.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Gt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,nd.jsx)(Yy.Provider,{value:n,children:(0,nd.jsxs)(Wl,{ref:o,...r,children:[s&&l===!0&&(0,nd.jsx)(Gf,{ref:i.context.internalBackdropRef,inert:Qa(!d)}),t.children]})}):null})});var S2,R2,C2=a(()=>{"use strict";"use client";S2=c(P(),1);pr();Me();Io();R2=S2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("titleElementId",p),se("h2",t,{ref:o,props:[{id:p},l]})})});function k2(e){let t=rd.useRef(""),o=rd.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:rd.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var rd,E2=a(()=>{"use strict";"use client";rd=c(P(),1)});function ur(e,t){let o=T2.useRef(e),n=q(t);j(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var T2,ec=a(()=>{"use strict";"use client";T2=c(P(),1);Ce();Ge()});function ow(e,t){let o=q((i,s)=>{(typeof e=="function"?e():e)||t(s||(Qe.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=k2(o);return id.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function P2(e){let[t,o]=id.useState(null),n=ow(e,o);return ur(e,r=>{r&&!e&&o(null)}),id.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var id,nw=a(()=>{"use strict";"use client";id=c(P(),1);Ge();E2();nn();ec()});var I2,N2,A2=a(()=>{"use strict";"use client";Ft();I2=c(P(),1);$a();pr();Cu();Me();fe();Ps();ln();Io();Wo();nw();N2=cf(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:u,...f}=t,m=Gt(!0),b=hf(u)??m;if(!b)throw new Error(je(79));let v=at(d),g=b.useState("floatingRootContext"),y=b.useState("isOpenedByTrigger",v),x=b.useState("triggerPopupId",v),C=I2.useRef(null),{registerTrigger:w,isMountedByThisTrigger:_}=tf(v,C,b,{payload:p}),{getButtonProps:R,buttonRef:k}=jo({disabled:s,native:l}),E=Yl(g),N=ow(()=>b.select("open"),U=>{b.set("openMethod",U)}),M={disabled:s,open:y},O=b.useState("triggerProps",_);return se("button",t,{state:M,ref:[k,o,w,C],props:[E.reference,O,N,{[Yu]:"",id:v,"aria-haspopup":"dialog","aria-expanded":y,"aria-controls":x},f,R],stateAttributesMapping:Oa})})});var M2,O2,D2=a(()=>{"use strict";"use client";M2=c(P(),1);Me();pr();Of();ew();O2=M2.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=Mf(),p=Gt(),u=p.useState("open"),f=p.useState("nested"),m=p.useState("transitionStatus"),h=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),v=p.useStateSetter("viewportElement"),g=h>0;return se("div",t,{enabled:d||b,state:{open:u,nested:f,transitionStatus:m,nestedDialogOpen:g},ref:[o,v],stateAttributesMapping:Wf,props:[{role:"presentation",hidden:!b,style:{pointerEvents:u?void 0:"none"},children:s},l]})})});function L2(){return new sd}var sd,V2=a(()=>{"use strict";qy();ut();ft();Zu();sd=class extends za{constructor(){super(K5(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ue(te.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var F2=a(()=>{"use strict"});var Qpe,eue,tue,oue,rw=a(()=>{"use strict";fe();Qpe=T.open,eue=T.closed,tue=T.startingStyle,oue=T.endingStyle});var qf=a(()=>{"use strict"});var rue,B2=a(()=>{"use strict";fe();rue=Ne.popupOpen});var sue,aue,cue,lue,sw=a(()=>{"use strict";fe();sue=T.open,aue=T.closed,cue=T.startingStyle,lue=T.endingStyle});var z2=a(()=>{"use strict";F2();rw();qf();zf();Uf();B2();sw()});function W2(e){let t=U2.useRef(!0);t.current&&(t.current=!1,e())}var U2,$2=a(()=>{"use strict";"use client";U2=c(P(),1)});function G2(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var q2=a(()=>{"use strict"});function $r(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function Y2(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!G2(e,t,(n,r)=>$r(n,r,o)):e!==t}function aw(e,t,o){return e?e.some(n=>n===void 0?!1:$r(t,n,o)):!1}function ad(e,t,o){return e?e.findIndex(n=>n===void 0?!1:$r(n,t,o)):-1}function A$(e,t){if(t!==cw)return n=>aw(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function lw(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(A$(t,o)):ad(e,t,o);return r===-1?null:r}function K2(e,t,o,n,r,i){return aw(n,t,r)?i!=null&&e>i&&aw(n,o[i],r)?i:e:e===i?lw(o,n,r,!0):i}function X2(e,t,o){return e.filter(n=>!$r(t,n,o))}var cw,cd=a(()=>{"use strict";q2();cw=(e,t)=>Object.is(e,t)});function Yf(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var Z2=a(()=>{"use strict"});function M$(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function eT(e){return M$(e?.[0])}function O$(e){return eT(e)?e.flatMap(t=>t.items):e}function tT(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(eT(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function dw(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Yf(e)}function Mi(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Yf(e.value):Yf(e)}function pw(e,t,o){function n(){return dw(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=O$(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function oT(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,Q2.jsx)(J2.Fragment,{children:pw(r,t,o)},i)),n),[])}var J2,Q2,Kf=a(()=>{"use strict";"use client";J2=c(P(),1);Z2();Q2=c(S(),1)});var nT,rT,uw=a(()=>{"use strict";nT="data-valid",rT="data-invalid"});var Ls,D$,sT,Dt,$o=a(()=>{"use strict";uw();Ls={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},D$={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},sT={disabled:!1,...D$},Dt={valid(e){return e===null?null:e?{[nT]:""}:{[rT]:""}}}});function lt(e=!0){let t=Xf.useContext(fw);if(t.setValidityData===Le&&!e)throw new Error(je(28));return t}var Xf,L$,fw,_o=a(()=>{"use strict";"use client";Ft();Xf=c(P(),1);bt();Ia();$o();L$={invalid:void 0,name:void 0,validityData:{state:Ls,errors:[],error:"",value:"",initialValue:null},setValidityData:Le,disabled:void 0,setTouched:Le,setDirty:Le,setFilled:Le,setFocused:Le,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:sT,registerFieldControl:Le,validation:{getValidationProps:(e,t=Ve)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Le,getInputControl:()=>null,commit:async()=>{},change:Le}},fw=Xf.createContext(L$)});function Oi(e,t,o,n,r=!0,i){let{registerFieldControl:s}=lt(),l=Ye(()=>Symbol());j(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),j(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var ld=a(()=>{"use strict";"use client";Ce();so();_o()});function uo(){return Zf.useContext(V$)}var Zf,V$,Gr=a(()=>{"use strict";"use client";Zf=c(P(),1);Ia();V$=Zf.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Le,validationMode:"onSubmit",submitCountRef:{current:0}})});function _t(){return Jf.useContext(mw)}var Jf,mw,dn=a(()=>{"use strict";"use client";Jf=c(P(),1);Ia();mw=Jf.createContext({controlId:void 0,registerControlId:Le,resetControlId:Le,labelId:void 0,setLabelId:Le,messageIds:[],setMessageIds:Le,getDescriptionProps:e=>e})});function Di(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=_t(),s=at(),l=Ye(()=>Symbol()),d=gw.useRef(!1),p=gw.useRef(!1),u=q(()=>{!d.current||r===Le||(d.current=!1,r(l.current,void 0))});return j(()=>{if(!o||r===Le){u();return}let f;if(t!==void 0)p.current=!0,f=t;else if(p.current)f=s;else{i();return}if(f===void 0){u();return}d.current=!0,r(l.current,f)},[t,o,r,i,s,l,u]),j(()=>u,[u]),(o?n:void 0)??t??s}var gw,dd=a(()=>{"use strict";"use client";gw=c(P(),1);Ce();Ge();so();Ia();Io();dn()});function fr(){return Qf.useContext(hw)?.direction??"ltr"}var Qf,hw,tc=a(()=>{"use strict";"use client";Qf=c(P(),1),hw=Qf.createContext(void 0)});var jue,zue,bw=a(()=>{"use strict";fe();jue=Ne.popupOpen,zue=Ne.pressed});function oc(e,t,o){let{setFocused:n,focusOwnerRef:r}=lt(),i=q(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var em=a(()=>{"use strict";"use client";Ce();Ge();_o()});function cT(e,t){let o=F$(t);return e.clientX>=o.left-tm&&e.clientX<=o.right+tm&&e.clientY>=o.top-tm&&e.clientY<=o.bottom+tm}function F$(e){let t=e.getBoundingClientRect(),o=Fe(e);if(Qe.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,u=Math.max(t.width,s,d),f=Math.max(t.height,l,p),m=u-t.width,h=f-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-h/2,bottom:t.bottom+h/2}}var tm,lT=a(()=>{"use strict";jt();nn();tm=5});function dT(e){return e==null?void 0:`${e}-label`}function pT(e,t){return e??t}var xw=a(()=>{"use strict";"use client"});function uT(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,u]=pn.useState(null),f=pn.useRef(null),m=an(o),h=pn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=$5({...e,elements:{...h,...p&&{reference:p}}}),v=pn.useCallback(C=>{let w=Ee(C)?{getBoundingClientRect:()=>C.getBoundingClientRect(),getClientRects:()=>C.getClientRects(),contextElement:C}:C;u(w),b.refs.setReference(w)},[b.refs]),g=pn.useMemo(()=>({...b.refs,setPositionReference:v,domReference:f}),[b.refs,v]),y=pn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),x=pn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:g,elements:y,nodeId:t,rootStore:n}),[b,g,y,t,n,l,d]);return j(()=>{s&&(f.current=s)},[s]),j(()=>{n.context.dataRef.current.floatingContext=x;let C=m?.nodesRef.current.find(w=>w.id===t);C&&(C.context=x)}),pn.useMemo(()=>({...b,context:x,refs:g,elements:y,rootStore:n}),[b,g,y,x,n])}var pn,fT=a(()=>{"use strict";"use client";pn=c(P(),1);Ce();Uy();ct();Ur()});var H$,mT,gT=a(()=>{"use strict";Br();H$=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:u=0}=ar(e,t)||{};if(p==null)return{};let f=ju(u),m={x:o,y:n},h=Hl(r),b=Fl(h),v=await s.getDimensions(p),g=h==="y",y=g?"top":"left",x=g?"bottom":"right",C=g?"clientHeight":"clientWidth",w=i.reference[b]+i.reference[h]-m[h]-i.floating[b],_=m[h]-i.reference[h],R=l.floating[C]||i.floating[b],k=w/2-_/2,E=R/2-v[b]/2-1,N=Math.min(f[y],E),M=Math.min(f[x],E),O=N,U=R-v[b]-M,A=R/2-v[b]/2+k,L=Hu(O,A,U),I=!d.arrow&&Uo(r)!=null&&A!==L&&i.reference[b]/2-(A<O?N:M)-v[b]/2<0,D=I?A<O?A-O:A-U:0;return{[h]:m[h]+D,data:{[h]:L,centerOffset:A-L-D,...I&&{alignmentOffset:D}},reset:I}}}),mT=(e,t)=>{let{name:o,fn:n}=H$(e);return{name:o,fn:n,options:[e,t]}}});var hT,bT=a(()=>{"use strict";hT={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var nc,yw=a(()=>{"use strict";nc={sideX:"left",sideY:"top"}});var om,nm,xT,yT,wT,vT,_T,ww=a(()=>{"use strict";om="--available-width",nm="--available-height",xT="--anchor-width",yT="--anchor-height",wT="--transform-origin",vT="--positioner-width",_T="--positioner-height"});function TT(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function kT(e,t,o){let{rects:n,placement:r}=e;return{side:TT(t,Qt(r),o),align:Uo(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function rm(e){return B$(e,uT)}function B$(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:u=!1,arrowPadding:f=5,disableAnchorTracking:m=!1,inline:h,keepMounted:b=!1,floatingRootContext:v,mounted:g,collisionAvoidance:y,shift:x,nodeId:C,adaptiveOrigin:w,lazyFlip:_=!1,externalTree:R}=e,k=y.side||"flip",E=y.align||"flip",N=y.fallbackAxisSide||"end",M=x?.crossAxis??!1,O=x?.rootBoundary,U=typeof o=="function"?o:void 0,A=q(U),L=U?A:o,I=Je(o),D=Je(g),B=fr()==="rtl",[V,H]=Go.useState(null);!g&&V!==null&&H(null);let Y=_==="placement",$=V?Qt(V):null,Q=V&&Y?Uo(V)||"center":null,F=$||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],W=Q||s,Z=W==="center"?F:`${F}-${W}`,K=p;typeof K=="number"?K={top:K,right:K,bottom:K,left:K}:K&&(K={top:K.top||0,right:K.right||0,bottom:K.bottom||0,left:K.left||0});let me=1,oe=r==="bottom"?me:0,be=r==="top"?me:0,ve=r==="right"?me:0,ce=r==="left"?me:0,xe={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:K},ee=Go.useRef(null),ge=Je(i),ae=Je(l),Re=typeof i!="function"?i:0,Xe=typeof l!="function"?l:0,le=[];h&&le.push(h),le.push(Fy(We=>{let ro=kT(We,r,B),bo=typeof ge.current=="function"?ge.current(ro):ge.current,Zt=typeof ae.current=="function"?ae.current(ro):ae.current;return{mainAxis:bo,crossAxis:Zt,alignmentAxis:Zt}},[Re,Xe,B,r]));let Ae=E==="none"&&k!=="shift",ne=!Ae&&(u||M||k==="shift"),Ie=k==="none"?null:jy({...xe,padding:{top:K.top+me+oe,right:K.right+me+ce,bottom:K.bottom+me+be,left:K.left+me+ve},mainAxis:!M&&k==="flip",crossAxis:E==="flip"?"alignment":!1,fallbackAxisSideDirection:N}),it=Ae?null:Hy({...xe,rootBoundary:O,mainAxis:E!=="none",crossAxis:ne,limiter:u||M?void 0:By(We=>{if(!ee.current)return{};let{width:ro,height:bo}=ee.current.getBoundingClientRect(),Zt=Ao(Qt(We.placement)),Xn=Zt==="y"?ro:bo,ko=Zt==="y"?K.left+K.right:K.top+K.bottom;return{offset:Xn/2+ko/2}})},[xe,u,M,O,K,E]);k==="shift"||E==="shift"||W==="center"?le.push(it,Ie):le.push(Ie,it),le.push(zy({...xe,apply({elements:{floating:We},availableWidth:ro,availableHeight:bo,rects:Zt}){if(!D.current)return;let Xn=We.style;Xn.setProperty(RT,`${ro}px`),Xn.setProperty(CT,`${bo}px`);let ko=Fe(We).devicePixelRatio||1,{x:Sa,y:He,width:xt,height:io}=Zt.reference,Tn=(Math.round((Sa+xt)*ko)-Math.round(Sa*ko))/ko,Pn=(Math.round((He+io)*ko)-Math.round(He*ko))/ko;Xn.setProperty(xT,`${Tn}px`),Xn.setProperty(yT,`${Pn}px`)}}),mT(We=>({element:ee.current||_e(We.elements.floating).createElement("div"),padding:ee.current?f:0}),[f]),{name:"transformOrigin",fn(We){let{elements:{floating:ro},middlewareData:bo,placement:Zt,platform:Xn,rects:ko,y:Sa}=We,He=Qt(Zt),xt=Uo(Zt),io=Ao(He)==="y",Tn=ee.current,Pn=typeof i=="function"?i(kT(We,r,B)):i,yi;if(!Tn&&xt&&Math.abs(io?bo.shift?.x||0:bo.shift?.y||0)<=1)yi=xt==="start"===(io&&Xn.isRTL?.(ro)===!0)?"100%":"0%";else{let xl=io?bo.arrow?.x||0:bo.arrow?.y||0,Zb=io?Tn?.clientWidth||0:Tn?.clientHeight||0;yi=`${xl+Zb/2}px`}let Ra=He==="top"||He==="left"?`calc(100% + ${Pn}px)`:`${-Pn}px`;return ne&&io&&Math.abs(bo.shift?.y||0)>Pn&&(Ra=`${ko.reference.y+ko.reference.height/2-Sa}px`),ro.style.setProperty(wT,io?`${yi} ${Ra}`:`${Ra} ${yi}`),{}}},hT,w),j(()=>{!g&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[g,v]);let pt=Go.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:z,elements:J,x:Te,y:re,middlewareData:pe,update:Pt,placement:ht,context:tt,isPositioned:Vt,floatingStyles:Fo}=t({rootContext:v,open:b?g:void 0,placement:Z,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...We)=>ed(...We,pt),nodeId:C,externalTree:R}),{sideX:xi,sideY:Dr}=pe.adaptiveOrigin||nc,Ho=Vt?n:"fixed",kn=Go.useMemo(()=>{let We;return Vt?w?We={position:Ho,[xi]:Te,[Dr]:re}:We={...Fo,position:Ho}:We={position:Ho,top:0,left:0},We[RT]="100vw",We[CT]="100vh",Vt||(We.opacity=0),We},[w,Ho,xi,Te,Dr,re,Fo,Vt]),Qo=Go.useRef(null);j(()=>{if(!g)return;let We=I.current,ro=typeof We=="function"?We():We,Zt=(ET(ro)?ro.current:ro)||null||null;Zt!==Qo.current&&(z.setPositionReference(Zt),Qo.current=Zt)},[g,z,L,I]),Go.useEffect(()=>{if(!g)return;let We=I.current;typeof We!="function"&&ET(We)&&We.current!==Qo.current&&(z.setPositionReference(We.current),Qo.current=We.current)},[g,z,L,I]),Go.useEffect(()=>{if(b&&g&&J.reference&&J.floating)return ed(J.reference,J.floating,Pt,pt)},[b,g,J,Pt,pt]);let En=Qt(ht),Mt=TT(r,En,B),en=Uo(ht)||"center",Yn=!!pe.hide?.referenceHidden;j(()=>{_&&g&&Vt&&(En!==F||Y&&en!==W)&&H(ht)},[_,Y,g,Vt,ht,En,en,F,W]);let Kn=Go.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),ms=pe.arrow?.centerOffset!==0;return Go.useMemo(()=>({positionerStyles:kn,arrowStyles:Kn,arrowRef:ee,arrowUncentered:ms,side:Mt,align:en,physicalSide:En,anchorHidden:Yn,refs:z,context:tt,isPositioned:Vt,update:Pt}),[kn,Kn,ee,ms,Mt,en,En,Yn,z,tt,Vt,Pt])}function ET(e){return e!=null&&"current"in e}var Go,RT,CT,vw=a(()=>{"use strict";"use client";Go=c(P(),1);Br();jt();Ce();Ci();Ge();Wo();fT();tc();gT();bT();yw();ww();RT=om,CT=nm});function rc(e){return e==="starting"?pE:Ve}var im=a(()=>{"use strict";bt();Ps()});function sm(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),se("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},rc(n),r],stateAttributesMapping:An})}var _w=a(()=>{"use strict";"use client";fe();Me();im()});function IT(e,t,o,n){let[r,i]=PT.useState(!1);j(()=>{if(!e||!t||o==null){i(!1);return}let s=_e(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-j$)},[e,t,o]),Tu(e&&(!t||r),n)}var PT,j$,NT=a(()=>{"use strict";"use client";PT=c(P(),1);jt();Lx();Ce();j$=20});var AT,MT,OT=a(()=>{"use strict";"use client";AT=c(P(),1);Me();MT=AT.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return se("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var DT=a(()=>{"use strict"});var Afe,Mfe,LT=a(()=>{"use strict";fe();Afe=Ne.popupOpen,Mfe=Ne.pressed});var VT=a(()=>{"use strict"});var Dfe,Lfe,Vfe,Sw=a(()=>{"use strict";fe();Dfe=Ne.popupOpen,Lfe=T.startingStyle,Vfe=T.endingStyle});var FT=a(()=>{"use strict";Sw()});var Bfe,jfe,zfe,Ufe,Rw=a(()=>{"use strict";fe();Bfe=T.open,jfe=T.closed,zfe=T.startingStyle,Ufe=T.endingStyle});var Cw=a(()=>{"use strict"});var $fe,Gfe,qfe,Yfe,Kfe,kw=a(()=>{"use strict";fe();$fe=T.open,Gfe=T.closed,qfe=T.anchorHidden,Yfe=T.side,Kfe=T.align});var Zfe,Jfe,Qfe,eme,tme,ome,nme,Ew=a(()=>{"use strict";fe();Zfe=T.open,Jfe=T.closed,Qfe=T.startingStyle,eme=T.endingStyle,tme=T.side,ome=T.align,nme=T.anchorHidden});var ime,sme,ame,cme,Tw=a(()=>{"use strict";fe();ime=T.open,sme=T.closed,ame=T.side,cme=T.align});var WT=a(()=>{"use strict"});var $T=a(()=>{"use strict"});var Li=a(()=>{"use strict"});var GT=a(()=>{"use strict";DT();LT();bw();VT();FT();Rw();Cw();kw();Ew();Tw();$T();Li()});var qT,Pw,YT=a(()=>{"use strict";"use client";qT=c(P(),1);Cu();Me();Pw=qT.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:u,buttonRef:f}=jo({disabled:i,focusableWhenDisabled:s,native:l});return se("button",t,{state:{disabled:i},ref:[o,f],props:[p,u]})})});var KT=a(()=>{"use strict"});var Iw=a(()=>{"use strict";YT();KT()});var XT=a(()=>{"use strict"});function cm(){return am.useContext(Nw)}var am,Nw,lm=a(()=>{"use strict";"use client";am=c(P(),1),Nw=am.createContext({disabled:!1})});function JT(e,t,o,n=!0,r,i){let[s,l]=ZT.useState(),d=at(r?`${r}-label`:void 0),p=!!i?.trim(),f=e??(p?void 0:t)??s;return j(()=>{let m=e||t||p||!n?void 0:Z$(o.current,d);s!==m&&l(m)}),f}function Z$(e,t){let o=J$(e);if(o)return!o.id&&t&&(o.id=t),o.id||void 0}function J$(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let o=e.id;if(o){let r=e.nextElementSibling;if(r&&r.htmlFor===o)return r}let n=e.labels;return n&&n[0]}var ZT,QT=a(()=>{"use strict";"use client";ZT=c(P(),1);Ce();Io()});var eP=a(()=>{"use strict"});var wme,vme,tP=a(()=>{"use strict";It();wme=Pe.startingStyle,vme=Pe.endingStyle});var oP=a(()=>{"use strict";eP();XT();tP()});function Fs(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var dm=a(()=>{"use strict"});function Ow(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function nP(e,t){let o=null;for(let n of e.keys())if(Ow(n,t)){if(!n.validity.valid)return n;o??=n}return o}function rP(e){return{...Ls,valid:!e,customError:e}}function Mw(e){return e&&e.validationMessage?[e.validationMessage]:[]}function iP(e){let{elementRef:t,formRef:o}=uo(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:u,validationMode:f,registeredFieldIdRef:m}=e,{controlId:h,getDescriptionProps:b}=_t(),v=nt(),g=qr.useRef(null),y=Ye(()=>new Map).current,x=qr.useRef(0),C=qr.useRef(null),w=qr.useCallback((N,M)=>(y.set(N,M),()=>{y.delete(N)}),[y]),_=q(()=>{let N=nP(y,t.current);return N&&y.get(N)?.controlRef.current||null}),R=q(async(N,M=!1)=>{x.current+=1;let O=x.current;function U(F,W=l){let Z=m.current??h;if(Z==null)return;let K=o.current.fields.get(Z);if(!K)return;let me=Fs(F,W);o.current.fields.set(Z,{...K,validityData:me})}function A(F,W){let Z=F.valid===!1?W:[];return{value:N,state:F,error:Z[0]??"",errors:Z,initialValue:i.initialValue}}function L(F,W){let Z=F.validity.customError?F.validationMessage:"",K=W.replace(/\r\n?/g,`
`);F.setCustomValidity(K),C.current=[F,K,Z]}function I(){let F=C.current;C.current=null,F&&(!F[0].willValidate||F[0].validationMessage===F[1])&&F[0].setCustomValidity(F[2])}function D(F,W,Z){let K=A(F,W);U(K,Z),n(K)}function X(F){let W=Aw.reduce((K,me)=>(K[me]=F.validity[me],K),{}),Z=!1;for(let K of Aw)if(K!=="valid"){if(K==="valueMissing"&&W[K])Z=!0;else if(W[K])return W}return Z&&!d.current&&(W.valid=!0,W.valueMissing=!1),W}function B(){return y.size>0?nP(y,t.current):g.current}let V=B();function H(){return V=B(),V?.willValidate?X(V):rP(!1)}if(M){if(p.valid!==!1||!V)return;if(!V.validity.valueMissing){I();let F=B(),W=F?.validity.customError?Mw(F):[];D(rP(W.length>0),W,!1);return}for(let F of Aw)if(F!=="valid"&&F!=="valueMissing"&&F!=="customError"&&V.validity[F])return}v.clear(),I();let Y=H(),$=Mw(V),Q=u();if($.length===0||Q){let F=Array.from(o.current.fields.values()).reduce((K,me)=>(me.name&&(K[me.name]=me.getValue()),K),{}),W=r(N,F),Z;if(typeof W=="object"&&W!==null&&"then"in W){if(Y.valid===!1?D(Y,$):(f==="onSubmit"||!i.state.customError)&&(Y.valid=null,D(Y,$)),Z=await W,O!==x.current)return;Y=H()}else Z=W;$=Z?[].concat(Z).filter(Boolean):[],$.length>0?(Y.valid=!1,Y.customError=!0,V?.willValidate&&L(V,$.join(`
`))):$=Mw(V)}D(Y,$)}),k=q((N,M=!1)=>{if(v.clear(),x.current+=1,M)return;let O=u();O&&N!==""&&s?v.start(s,()=>{R(N)}):R(N,!O)}),E=qr.useCallback((N,M={})=>ot(b(M),p.valid===!1&&!p.disabled&&!N?{"aria-invalid":!0}:Ve),[b,p.disabled,p.valid]);return qr.useMemo(()=>({getValidationProps:E,inputRef:g,registeredInputs:y,registerInput:w,getInputControl:_,commit:R,change:k}),[E,y,w,_,R,k])}var qr,Aw,Dw=a(()=>{"use strict";"use client";qr=c(P(),1);bt();ao();Ge();so();dn();wi();$o();Gr();dm();Aw=Object.keys(Ls)});var sP=a(()=>{"use strict"});var aP=a(()=>{"use strict";sP()});var cP=a(()=>{"use strict"});var lP=a(()=>{"use strict"});var Lme,Vme,dP=a(()=>{"use strict";It();Lme=Pe.startingStyle,Vme=Pe.endingStyle});var pP=a(()=>{"use strict";lP();dP();ok();cP();tk()});function uP(e,t){let o=at(e);return j(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var fP=a(()=>{"use strict";"use client";Ce();Io()});function pm(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=_t(),d=q(h=>{l(h),r?.(h)}),p=uP(t,d),u=s??o;function f(h){if(i){i(h,u);return}if(!u)return;let b=iG(h.currentTarget,u);Oe(b)&&sG(b)}function m(h){let b=Ke(h.nativeEvent);Nn(b,"button,input,select,textarea")||(!h.defaultPrevented&&h.detail>1&&h.preventDefault(),!n&&f(h))}return n?{id:p,htmlFor:u,onMouseDown:m}:{id:p,onClick:m,onPointerDown(h){h.preventDefault()}}}function iG(e,t){let o=e.getRootNode();for(;Bo(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return _e(e).getElementById(t)}function sG(e){e.focus({focusVisible:!0})}var Lw=a(()=>{"use strict";"use client";ct();jt();Ge();Wr();fP();dn()});var ic,mP,gP=a(()=>{"use strict";"use client";ic=c(P(),1);Pa();_i();Me();It();mP=ic.memo(ic.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=ic.useRef(null),{transitionStatus:u,setMounted:f}=Qn(l),h=se("span",t,{ref:[o,p],state:{selected:l,transitionStatus:u},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:Po});return To({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||f(!1)}}),h}))});var hP=a(()=>{"use strict"});var bP=a(()=>{"use strict"});var tge,oge,xP=a(()=>{"use strict";fe();tge=Ne.popupOpen,oge=Ne.pressed});var rge,ige,yP=a(()=>{"use strict";It();rge=Pe.startingStyle,ige=Pe.endingStyle});var wP=a(()=>{"use strict";hP();bw();bP();xP();Rw();Cw();kw();Ew();Tw();WT();yP();Sw();Li()});var Vw=a(()=>{"use strict"});function _P(e){let t=um.useContext(pG);if(t===void 0&&!e)throw new Error(je(69));return t}var um,pG,SP=a(()=>{"use strict";"use client";Ft();um=c(P(),1),pG=um.createContext(void 0)});function fm(e){let[t,o]=RP.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var RP,Fw=a(()=>{"use strict";"use client";RP=c(P(),1)});function Hw(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(Ti(o)!==i||Ti(n)!==s)&&(o=i,n=s),{width:o,height:n}}var CP=a(()=>{"use strict";Br();ct()});var pd,ud,Bw=a(()=>{"use strict";pd="--popup-width",ud="--popup-height"});function TP(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=Ta(t,!0),u=xo(),f=hm.useRef(null),m=q(i),h=q(s),b=hm.useMemo(()=>uG(l,d),[l,d]);j(()=>{if(!r){f.current=null;return}if(!t||!o)return;let v=EP(t,b);jw(t,"auto");let g=gm(t,"position","static"),y=gm(t,"transform","none"),x=gm(t,"scale","1"),C=EP(o,{[om]:"max-content",[nm]:"max-content"});function w(){g(),y(),C(),x()}if(m?.(),f.current===null){mm(o,"max-content");let E=Hw(t);return f.current=E,mm(o,E),w(),h?.(null,E),v}mm(o,"max-content");let _=f.current,R=Hw(t);f.current=R,jw(t,_),w(),h?.(_,R),mm(o,R);let k=new AbortController;return u.request(()=>{jw(t,R),p(()=>{t.style.setProperty(pd,"auto"),t.style.setProperty(ud,"auto")},k.signal)}),()=>{k.abort(),u.cancel(),v()}},[n,t,o,p,u,r,m,h,b])}function uG(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Ve:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function gm(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function EP(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(gm(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Le}function jw(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(pd,o),e.style.setProperty(ud,n)}function mm(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(vT,o),e.style.setProperty(_T,n)}var hm,PP=a(()=>{"use strict";"use client";hm=c(P(),1);Jn();Ce();Ge();bt();uu();CP();Bw();ww()});var IP,NP,bm,AP=a(()=>{"use strict";"use client";IP=c(P(),1);tc();NP=c(S(),1),bm=function(t){let{direction:o="ltr"}=t,n=IP.useMemo(()=>({direction:o}),[o]);return(0,NP.jsx)(hw.Provider,{value:n,children:t.children})}});var MP=a(()=>{"use strict";AP();tc()});var xm=a(()=>{"use strict";MP()});var OP,DP=a(()=>{"use strict";jt();Br();yw();OP={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=Fe(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:nc};let f=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(f===d){let x=_e(r);m={width:x.documentElement.clientWidth,height:x.documentElement.clientHeight}}else await i.isElement?.(f)&&(m=await i.getDimensions(f));let h=Qt(l),b=t,v=o;h==="left"&&(b=m.width-(t+n.width)),h==="top"&&(v=m.height-(o+n.height));let g=h==="left"?"right":nc.sideX,y=h==="top"?"bottom":nc.sideY;return{x:b,y:v,data:{sideX:g,sideY:y}}}}});var LP,VP=a(()=>{"use strict";LP="data-activation-direction"});function jP(e){let{store:t,side:o,children:n}=e,r=fr(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),u=t.useState("popupElement"),f=t.useState("positionerElement"),m=fm(l?i:null),h=hG(s,d),b=oo.useRef(null),[v,g]=oo.useState(null),[y,x]=oo.useState(null),C=oo.useRef(null),w=oo.useRef(null),_=Ta(C,!0),R=xo(),k=oo.useRef(null),[E,N]=oo.useState(null),[M,O]=oo.useState(!1);j(()=>(t.set("adaptiveOrigin",OP),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let U=q(()=>{C.current?.style.setProperty("animation","none"),C.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),A=q(V=>{C.current?.style.removeProperty("animation"),C.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),V&&N(V)}),L=q(()=>{k.current?.abort();let V=new AbortController;k.current=V,_(()=>{g(null),N(null),b.current=null},V.signal)}),I=oo.useRef(null);j(()=>{(!l||!p)&&(I.current=null)},[l,p]),j(()=>{if(l&&i&&m&&i!==m&&I.current!==i&&b.current){g(b.current),O(!0);let V=gG(m,i);x(V),I.current=i}},[l,i,m]),j(()=>{v!=null&&(k.current?.abort(),O(!0),R.request(()=>{HP.flushSync(()=>{O(!1)}),L()}))},[h,v,L,R]),j(()=>{let V=C.current;if(!V)return;let H=_e(V).createElement("div");for(let Y of Array.from(V.childNodes))H.appendChild(Y.cloneNode(!0));b.current=H});let D=v!=null,X;D?X=(0,sc.jsxs)(oo.Fragment,{children:[(0,sc.jsx)("div",{"data-previous":!0,inert:Qa(!0),ref:w,style:{...E?{[pd]:`${E.width}px`,[ud]:`${E.height}px`}:null,position:"absolute"},"data-ending-style":M?void 0:""},"previous"),(0,sc.jsx)("div",{"data-current":!0,ref:C,"data-starting-style":M?"":void 0,children:n},h)]}):X=(0,sc.jsx)("div",{"data-current":!0,ref:C,children:n},h),j(()=>{let V=w.current;!V||!v||V.replaceChildren(...Array.from(v.childNodes))},[v]),TP({popupElement:u,positionerElement:f,mounted:p,content:d,onMeasureLayout:U,onMeasureLayoutComplete:A,side:o,direction:r});let B={activationDirection:mG(y),transitioning:D};return{children:X,state:B}}function mG(e){if(e)return`${FP(e.horizontal,5,"right","left")} ${FP(e.vertical,5,"down","up")}`}function FP(e,t,o,n){return e>t?o:e<-t?n:""}function gG(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function hG(e,t){let[o,n]=oo.useState(0),r=oo.useRef(e),i=oo.useRef(t),s=oo.useRef(!1);return j(()=>{let l=r.current,d=i.current,p=e!==l,u=t!==d;p?(n(f=>f+1),s.current=!u):s.current&&u&&(n(f=>f+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var oo,HP,sc,BP,zP=a(()=>{"use strict";"use client";oo=c(P(),1),HP=c(Zn(),1);$f();Jn();Fw();Ce();Ge();jt();uu();PP();xm();DP();Bw();VP();sc=c(S(),1),BP={activationDirection:e=>e?{[LP]:e}:null}});function ym(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var zw=a(()=>{"use strict"});var UP=a(()=>{"use strict"});var Wge,$ge,Gge,qge,Uw=a(()=>{"use strict";fe();Wge=T.open,$ge=T.closed,Gge=T.side,qge=T.align});var Kge,Xge,Zge,Jge,Ww=a(()=>{"use strict";fe();Kge=T.open,Xge=T.closed,Zge=T.startingStyle,Jge=T.endingStyle});var ehe,the,$w=a(()=>{"use strict";It();ehe=Pe.startingStyle,the=Pe.endingStyle});var Gw=a(()=>{"use strict"});var qw=a(()=>{"use strict"});var nhe,rhe,ihe,she,ahe,che,Yw=a(()=>{"use strict";fe();nhe=T.open,rhe=T.closed,ihe=T.startingStyle,she=T.endingStyle,ahe=T.side,che=T.align});var Kw=a(()=>{"use strict"});var dhe,phe,uhe,fhe,mhe,Xw=a(()=>{"use strict";fe();dhe=T.open,phe=T.closed,uhe=T.anchorHidden,fhe=T.side,mhe=T.align});var Zw=a(()=>{"use strict"});var hhe,bhe,Jw=a(()=>{"use strict";It();hhe=Pe.startingStyle,bhe=Pe.endingStyle});var yhe,whe,eI=a(()=>{"use strict";fe();yhe=Ne.popupOpen,whe=Ne.pressed});var tI=a(()=>{"use strict"});var oI=a(()=>{"use strict"});var _he,Qw=a(()=>{"use strict";fe();_he=Ne.popupOpen});var rI=a(()=>{"use strict"});var iI=a(()=>{"use strict"});var sI=a(()=>{"use strict";UP();Uw();Ww();Vw();$w();Gw();qw();Yw();Kw();Xw();Zw();Jw();eI();tI();oI();Li();Qw();rI();iI()});var aI=a(()=>{"use strict"});var Che,khe,cI=a(()=>{"use strict";fe();Che=Ne.popupOpen,khe=Ne.pressed});var lI=a(()=>{"use strict";aI();cI();Ww();Kw();Xw();Yw();Uw();Gw();Vw();$w();qw();Zw();Jw();Qw();Li()});function dI(){return wm.useContext(CG)??kG}var wm,CG,kG,pI=a(()=>{"use strict";"use client";wm=c(P(),1),CG=wm.createContext(void 0),kG={disableStyleElements:!1}});var uI=a(()=>{"use strict"});var fI,mI=a(()=>{"use strict";"use client";$a();e2();fI=Zl(function(t){return Q5("dialog",t)})});var fo={};yt(fo,{Backdrop:()=>o2,Close:()=>i2,Description:()=>c2,Handle:()=>sd,Popup:()=>h2,Portal:()=>v2,Root:()=>fI,Title:()=>R2,Trigger:()=>N2,Viewport:()=>O2,createHandle:()=>L2});var gI=a(()=>{"use strict";n2();s2();l2();b2();_2();mI();D2();C2();A2();V2()});var Whe,ev=a(()=>{"use strict";fe();Whe=Ne.popupOpen});var Vi=a(()=>{"use strict";gI();rw();qf();zf();Uf();sw();ev()});var bI=a(()=>{"use strict"});var xI=a(()=>{"use strict"});var qhe,Yhe,Khe,Xhe,yI=a(()=>{"use strict";fe();qhe=T.open,Yhe=T.closed,Khe=T.startingStyle,Xhe=T.endingStyle});function Hs(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var tv=a(()=>{"use strict"});var Qhe,ebe,wI=a(()=>{"use strict";fe();Qhe=T.open,ebe=T.closed});var vI=a(()=>{"use strict"});var _I=a(()=>{"use strict"});var obe,nbe,rbe,ibe,SI=a(()=>{"use strict";fe();obe=T.open,nbe=T.closed,rbe=T.startingStyle,ibe=T.endingStyle});var abe,cbe,lbe,dbe,RI=a(()=>{"use strict";fe();abe=T.open,cbe=T.closed,lbe=T.startingStyle,dbe=T.endingStyle});var CI=a(()=>{"use strict";_I();xI();SI();bI();yI();wI();vI();RI();ev();qf()});function _m(e=!1){let t=vm.useContext(DG);if(!t&&!e)throw new Error(je(86));return t}var vm,DG,ov=a(()=>{"use strict";"use client";Ft();vm=c(P(),1),DG=vm.createContext(void 0)});var Fi,kI,Sm,EI=a(()=>{"use strict";"use client";Fi=c(P(),1);Ge();so();Io();dn();kI=c(S(),1),Sm=function(t){let o=at(),[n,r]=Fi.useState(o),[i,s]=Fi.useState(),[l,d]=Fi.useState([]),p=n===void 0?o:n,u=Ye(()=>new Map),{messageIds:f}=_t(),m=q((g,y)=>{let x=u.current;y===void 0?x.delete(g):x.set(g,y),r(C=>{if(x.size===0)return C;let w;for(let _ of x.values()){if(_===C)return C;w===void 0&&(w=_)}return w})}),h=q(()=>{u.current.size===0&&r(o)}),b=Fi.useCallback(g=>{let y=g["aria-describedby"]?g["aria-describedby"].split(" "):[];return y.push(...f,...l),{...g,"aria-describedby":Array.from(new Set(y)).join(" ")||void 0}},[f,l]),v=Fi.useMemo(()=>({controlId:p,registerControlId:m,resetControlId:h,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,m,h,i,s,l,d,b]);return(0,kI.jsx)(mw.Provider,{value:v,children:t.children})}});var nv=a(()=>{"use strict";EI()});function TI(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:u}=uo(),f=Rm.useRef(null),m=Rm.useRef(null),h=Rm.useRef(!1),b=q(()=>{let _=m.current;if(_)return _.getValue?_.getValue():_.value});function v(_){return _.value===void 0?b():_.value}let g=q(()=>{let _=m.current;if(r.current=!0,!_){o(p.value);return}o(v(_))});function y(){let _=m.current;!_||!_.id||u.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Fs(p,n),validate:g})}function x(_=m.current?.id){_&&u.current.fields.delete(_)}function C(_){if(h.current)return;h.current=!0;let R=v(_);d(k=>k.initialValue===R?k:{...k,initialValue:R})}j(()=>{let _=m.current;!_||!_.id||(s(i?void 0:_.name),u.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Fs(p,n),validate:g}))},[u,b,n,i,s,g,p]),j(()=>{let _=u.current.fields;return()=>{let R=m.current?.id;R&&_.delete(R)}},[u]);let w=q((_,R)=>{if(!R){f.current===_&&(f.current=null,t(void 0,!0),x(),m.current=null,s(void 0),l.current=void 0);return}let k=m.current?.id,E=f.current;E&&E!==_&&t(void 0,!0),f.current=_,m.current=R,i||s(R.name),l.current=R.id,k&&k!==R.id&&x(k),C(R),y()});return[g,w]}var Rm,PI=a(()=>{"use strict";"use client";Rm=c(P(),1);Ce();Ge();dm();Gr()});var Ut,Cm,LG,II,NI=a(()=>{"use strict";"use client";Ut=c(P(),1);Ce();Ge();_o();$o();ov();Gr();nv();Me();Dw();PI();Cm=c(S(),1),LG=Ut.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=uo(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:u=r,name:f,disabled:m=!1,invalid:h,dirty:b,touched:v,actionsRef:g,style:y,...x}=t,C=_m(!0)?.disabled,w=q(d||(()=>null)),_=C||m,[R,k]=Ut.useState(!1),[E,N]=Ut.useState(!1),[M,O]=Ut.useState(!1),[U,A]=Ut.useState(!1),L=Ut.useRef(void 0),I=b??E,D=v??R,X=Ut.useRef(I),B=Ut.useRef(void 0),[V,H]=Ut.useState(),Y=f??V;j(()=>{b!==void 0&&(X.current=b)},[b]);let $=q(Re=>{b===void 0&&(Re&&(X.current=!0),N(Re))}),Q=q(Re=>{v===void 0&&k(Re)}),F=q(()=>u==="onChange"||u==="onSubmit"&&i.current>0),W=Y&&Object.hasOwn(n,Y)?n[Y]:null,Z=!!(Array.isArray(W)?W.length:W),K=h===!0||Z,[me,oe]=Ut.useState({state:Ls,error:"",errors:[],value:null,initialValue:null}),be=!K&&(_?null:me.state.valid),ve=Ut.useMemo(()=>({disabled:_,touched:D,dirty:I,valid:be,filled:M,focused:U}),[_,D,I,be,M,U]),ce=iP({setValidityData:oe,validate:w,validityData:me,validationDebounceTime:p,invalid:K,markedDirtyRef:X,state:ve,shouldValidateOnChange:F,validationMode:u,registeredFieldIdRef:B}),[xe,ee]=TI({change:ce.change,commit:ce.commit,invalid:K,markedDirtyRef:X,name:f,setRegisteredFieldName:H,registeredFieldIdRef:B,setValidityData:oe,validityData:me});Ut.useImperativeHandle(g,()=>({validate:xe}),[xe]);let ge=Ut.useMemo(()=>({invalid:K,name:Y,validityData:me,setValidityData:oe,disabled:_,setTouched:Q,setDirty:$,setFilled:O,setFocused:A,focusOwnerRef:L,validationMode:u,shouldValidateOnChange:F,state:ve,registerFieldControl:ee,validation:ce}),[K,Y,me,_,Q,$,O,A,u,F,ve,ee,ce]),ae=se("div",t,{ref:o,state:ve,props:x,stateAttributesMapping:Dt});return(0,Cm.jsx)(fw.Provider,{value:ge,children:ae})}),II=Ut.forwardRef(function(t,o){return(0,Cm.jsx)(Sm,{children:(0,Cm.jsx)(LG,{...t,ref:o})})})});var fd,AI,MI=a(()=>{"use strict";"use client";fd=c(P(),1);_o();$o();Me();dn();Lw();lm();AI=fd.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=lt(!1),u=cm(),{labelId:f}=_t(),m={...p.state,disabled:p.disabled||u.disabled},h=fd.useRef(null),b=pm({id:f??s,native:l});return se("label",t,{ref:[o,h],state:m,props:[b,d],stateAttributesMapping:Dt})})});var Bs,rv,VG,OI,DI=a(()=>{"use strict";"use client";Bs=c(P(),1);Ce();_o();dn();$o();Gr();Me();Io();_i();It();Pa();rv=c(S(),1),VG={...Dt,...Po},OI=Bs.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=at(r),{validityData:u,state:f,name:m}=lt(!1),{setMessageIds:h}=_t(),{errors:b}=uo(),v=m&&Object.hasOwn(b,m)?b[m]:null,g=!!(Array.isArray(v)?v.length:v),y=typeof s=="string",x=!1;s===!0?x=!0:f.disabled?x=!1:y?x=!!u.state[s]:x=g||u.state.valid===!1;let{mounted:C,transitionStatus:w,setMounted:_}=Qn(x);j(()=>{if(!(!x||!p))return h(D=>D.concat(p)),()=>{h(D=>D.filter(X=>X!==p))}},[x,p,h]);let R=Bs.useRef(null),[k,E]=Bs.useState(null),[N,M]=Bs.useState(null),O=u.error;!y&&g?O=v:u.errors.length>1&&(O=u.errors);let U=O;Array.isArray(O)&&(U=O.length>1?(0,rv.jsx)("ul",{children:O.map(D=>(0,rv.jsx)("li",{children:D},D))}):O[0]);let A=Array.isArray(O)?JSON.stringify(O):O;x&&A!==N&&(M(A),E(U)),To({open:x,ref:R,onComplete(){x||_(!1)}});let L={...f,transitionStatus:w},I=se("div",t,{ref:[o,R],state:L,props:[{id:p,children:x?U:k},d],stateAttributesMapping:VG,enabled:C});return C?I:null})});var LI,VI,FI=a(()=>{"use strict";"use client";LI=c(P(),1);Ce();_o();dn();$o();Io();Me();lm();VI=LI.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=at(r),p=lt(!1),u=cm(),{setMessageIds:f}=_t(),m={...p.state,disabled:p.disabled||u.disabled};return j(()=>{if(d)return f(b=>b.concat(d)),()=>{f(b=>b.filter(v=>v!==d))}},[d,f]),se("p",t,{ref:o,state:m,props:[{id:d},l],stateAttributesMapping:Dt})})});var km,HI,BI=a(()=>{"use strict";"use client";km=c(P(),1);Ce();Ge();ao();_o();em();ld();Gr();dn();dd();$o();Me();ec();ut();ft();HI=km.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:u,autoFocus:f=!1,style:m,...h}=t,{state:b,name:v,disabled:g,setTouched:y,setDirty:x,validityData:C,setFilled:w,validationMode:_,validation:R}=lt(),{clearErrors:k,elementRef:E,submitCountRef:N}=uo(),M=g||d,O=v??s,U={...b,disabled:M},{labelId:A}=_t(),L=Di({id:i}),I=l!==void 0,D=l==null?void 0:String(l),X=q(()=>R.inputRef.current?.value);Oi(R.inputRef,L,D,X,!M,s),j(()=>{let $=D??R.inputRef.current?.value;$!==void 0&&w($!=="")},[D,u,R.inputRef,w]),ur(D,()=>{D!==void 0&&(k(O),x(D!==(C.initialValue??"")),R.change(D))});let B=km.useRef(null),V=oc(M,B),H=nt();return se("input",t,{ref:[o,B],state:U,props:[{id:L,disabled:M,name:O,ref:R.inputRef,"aria-labelledby":A,autoFocus:f,...I?{value:l}:{defaultValue:u},onChange($){let Q=$.currentTarget.value,F=ue(te.none,$.nativeEvent);p?.(Q,F),!I&&(x(Q!==(C.initialValue??"")),w(Q!==""),!$.nativeEvent.defaultPrevented&&!F.isCanceled&&(k(O),R.change(Q)))},onFocus(){V(!0)},onBlur($){if(y(!0),V(!1),_==="onBlur"){let Q=$.currentTarget.value;R.commit(Q),I&&queueMicrotask(()=>{let F=R.inputRef.current?.value;F!==void 0&&F!==Q&&F!==(C.initialValue??"")&&R.commit(F)})}},onKeyDown($){if($.currentTarget.tagName==="INPUT"&&$.key==="Enter"){y(!0);let Q=$.currentTarget.value,F=$.currentTarget.form;if(F&&F===E.current&&!$.defaultPrevented){let W=$.currentTarget,Z=N.current;H.start(0,()=>{N.current===Z&&R.commit(W.value)})}else R.commit(Q)}}},h,$=>R.getValidationProps(M,$)],stateAttributesMapping:Dt})})});var md,jI,zI,UI=a(()=>{"use strict";"use client";md=c(P(),1);_o();dm();Pa();jI=c(S(),1),zI=function(t){let{children:o}=t,{validityData:n,invalid:r}=lt(!1),i=md.useMemo(()=>Fs(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=Qn(s),d=md.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,jI.jsx)(md.Fragment,{children:o(d)})}});var Em,iv,WI,$I=a(()=>{"use strict";"use client";Em=c(P(),1);_o();$o();Me();lm();nv();iv=c(S(),1),WI=Em.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=lt(!1),u=p||s,f={...d,disabled:u},m=Em.useMemo(()=>({disabled:u}),[u]),h=se("div",t,{ref:o,state:f,props:l,stateAttributesMapping:Dt});return(0,iv.jsx)(Sm,{children:(0,iv.jsx)(Nw.Provider,{value:m,children:h})})})});var St={};yt(St,{Control:()=>HI,Description:()=>VI,Error:()=>OI,Item:()=>WI,Label:()=>AI,Root:()=>II,Validity:()=>zI});var GI=a(()=>{"use strict";NI();MI();DI();FI();BI();UI();$I()});var qI=a(()=>{"use strict"});var YI=a(()=>{"use strict"});var zxe,Uxe,KI=a(()=>{"use strict";It();zxe=Pe.startingStyle,Uxe=Pe.endingStyle});var XI=a(()=>{"use strict"});var ZI=a(()=>{"use strict"});var un=a(()=>{"use strict";GI();qI();YI();KI();XI();uw();ZI()});var JI=a(()=>{"use strict"});var QI=a(()=>{"use strict"});var e4=a(()=>{"use strict";JI();QI()});var t4=a(()=>{"use strict"});var o4,n4,gd,r4=a(()=>{"use strict";"use client";o4=c(P(),1);un();n4=c(S(),1),gd=o4.forwardRef(function(t,o){return(0,n4.jsx)(St.Control,{ref:o,...t})})});var i4=a(()=>{"use strict"});var Tm=a(()=>{"use strict";r4();i4()});var sv,s4=a(()=>{"use strict";sv="data-composite-item-active"});function a4(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:u,disabledIndices:f,modifierKeys:m=tn}=e,[h,b]=js.useState(0),v=n!=null,g=js.useRef(null),y=Eo(g,d),x=js.useRef([]),C=js.useRef(!1),w=js.useRef(null),_=s??h,R=q((O,U=!1)=>{if(w.current=x.current[O]??null,(l??b)(O),U){let A=x.current[O];Zy(g.current,A,i,o)}}),k=q(O=>{if(O.size===0)return;if(C.current){let I=x.current,D=I.indexOf(w.current);if(D===-1){let X=I[_];!X||zr(I,_,f)?R(GG(I,f)):w.current=X}else D!==_&&R(D);return}C.current=!0;let U=Array.from(O.keys()),A=U.find(I=>I?.hasAttribute(sv))??null,L=A?O.get(A)?.index??-1:-1;if(L!==-1)R(L);else if(zr(U,_,f)){let I=Pi(U,{disabledIndices:f});jr(U,I)||R(I)}Zy(g.current,A,i,o)});j(()=>{if(f==null||s!=null||!C.current)return;let O=x.current;if(zr(O,_,f)){let U=Pi(O,{disabledIndices:f});jr(O,U)||R(U)}},[f,s,_,x,R]);let E=q((O,U,A)=>r?r(O,U,A,x):A),N=q(O=>{let U=O.key===Bf||O.key===jf;if(!Ja.has(O.key)||!p&&U||qG(O,m)||!g.current)return;let L=i==="rtl",I=L?Ff:Hf,D=L?Hf:Ff,X=o==="vertical"?Vf:I,B=o==="vertical"?Lf:D,V=Ke(O.nativeEvent);if(V!=null&&Xy(V)&&!ym(V)){let W=V.selectionStart,Z=V.selectionEnd,K=V.value;if(W==null||O.shiftKey||W!==Z||O.key!==B&&W<K.length||O.key!==X&&W>0)return}let H=_,Y=ks(x,f),$=Fa(x,f);n!=null&&(H=n({disabledIndices:f,elementsRef:x,event:O,highlightedIndex:_,loopFocus:t,maxIndex:$,minIndex:Y,onLoop:E,orientation:o,rtl:L}));let Q=o!=="vertical"&&O.key===I||o!=="horizontal"&&O.key===Vf,F=o!=="vertical"&&O.key===D||o!=="horizontal"&&O.key===Lf;p&&(O.key===Bf?H=Y:O.key===jf&&(H=$)),H===_&&(Q||F)&&(t&&H===$&&Q?(H=Y,r&&(H=r(O,_,H,x))):t&&H===Y&&F?(H=$,r&&(H=r(O,_,H,x))):H=Pi(x.current,{startingIndex:H,decrement:F,disabledIndices:f})),H!==_&&!jr(x.current,H)&&(u&&O.stopPropagation(),(v||U||Q||F)&&O.preventDefault(),R(H,!0),queueMicrotask(()=>{x.current[H]?.focus()}))});return{props:{ref:y,onFocus(O){let U=g.current,A=Ke(O.nativeEvent);!U||A==null||!Xy(A)||A.setSelectionRange(0,A.value.length)},onKeyDown:N},highlightedIndex:_,onHighlightedIndexChange:R,elementsRef:x,onMapChange:k,relayKeyboardEvent:N}}function GG(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||zr(e,n,t))){if(r.hasAttribute(sv))return n;o===-1&&(o=n)}}return Math.max(o,0)}function qG(e,t){for(let o of p2)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var js,c4=a(()=>{"use strict";"use client";js=c(P(),1);zw();Ge();gs();Ce();bt();od();s4();Wr()});function d4(e){let{render:t,className:o,style:n,refs:r=tn,props:i=tn,state:s=Ve,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:u,grid:f,loopFocus:m,onLoop:h,enableHomeAndEndKeys:b,onMapChange:v,stopEventPropagation:g=!0,rootRef:y,disabledIndices:x,modifierKeys:C,highlightItemOnHover:w=!1,tag:_="div",...R}=e,k=fr(),{props:E,highlightedIndex:N,onHighlightedIndexChange:M,elementsRef:O,onMapChange:U,relayKeyboardEvent:A}=a4({grid:f,loopFocus:m,onLoop:h,orientation:u,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:y,stopEventPropagation:g,enableHomeAndEndKeys:b,direction:k,disabledIndices:x,modifierKeys:C}),L=se(_,e,{state:s,ref:r,props:[E,...i,R],stateAttributesMapping:l}),I=l4.useMemo(()=>({highlightedIndex:N,onHighlightedIndexChange:M,highlightItemOnHover:w,relayKeyboardEvent:A}),[N,M,w,A]);return(0,av.jsx)(_x.Provider,{value:I,children:(0,av.jsx)(gu,{elementsRef:O,onMapChange:D=>{v?.(D),U(D)},children:L})})}var l4,av,p4=a(()=>{"use strict";"use client";l4=c(P(),1);bt();yx();c4();Sx();Me();tc();av=c(S(),1)});var u4=a(()=>{"use strict"});var f4=a(()=>{"use strict";u4()});var m4=a(()=>{"use strict"});var g4=a(()=>{"use strict";m4()});var h4=a(()=>{"use strict"});var b4=a(()=>{"use strict"});var bye,xye,yye,wye,x4=a(()=>{"use strict";fe();bye=T.open,xye=T.closed,yye=T.startingStyle,wye=T.endingStyle});var y4=a(()=>{"use strict"});var _ye,Sye,w4=a(()=>{"use strict";fe();_ye=Ne.popupOpen,Sye=Ne.pressed});var Cye,kye,Eye,Tye,Pye,v4=a(()=>{"use strict";fe();Cye=T.open,kye=T.closed,Eye=T.anchorHidden,Tye=T.side,Pye=T.align});var Nye,Aye,Mye,Oye,_4=a(()=>{"use strict";fe();Nye=T.open,Aye=T.closed,Mye=T.startingStyle,Oye=T.endingStyle});var Lye,Vye,Fye,Hye,Bye,jye,zye,S4=a(()=>{"use strict";fe();Lye=T.open,Vye=T.closed,Fye=T.startingStyle,Hye=T.endingStyle,Bye=T.anchorHidden,jye=T.side,zye=T.align});var Wye,$ye,Gye,qye,R4=a(()=>{"use strict";fe();Wye=T.open,$ye=T.closed,Gye=T.side,qye=T.align});var C4=a(()=>{"use strict"});var Kye,k4=a(()=>{"use strict";fe();Kye=Ne.popupOpen});var E4=a(()=>{"use strict";y4();x4();w4();h4();v4();_4();b4();S4();R4();C4();k4()});var T4=a(()=>{"use strict"});var P4=a(()=>{"use strict"});var I4=a(()=>{"use strict"});var N4=a(()=>{"use strict"});var A4=a(()=>{"use strict"});var M4=a(()=>{"use strict"});var O4=a(()=>{"use strict"});var D4=a(()=>{"use strict"});var L4=a(()=>{"use strict";T4();P4();I4();N4();A4();M4();O4();D4()});var V4=a(()=>{"use strict"});var F4=a(()=>{"use strict"});var H4=a(()=>{"use strict"});var B4=a(()=>{"use strict";V4();F4();H4();Li()});var j4=a(()=>{"use strict"});var ewe,twe,z4=a(()=>{"use strict";fe();ewe=Ne.popupOpen,twe=Ne.pressed});var U4=a(()=>{"use strict"});var nwe,rwe,iwe,swe,awe,W4=a(()=>{"use strict";fe();nwe=T.open,rwe=T.closed,iwe=T.anchorHidden,swe=T.side,awe=T.align});var $4=a(()=>{"use strict"});var lwe,dwe,pwe,uwe,fwe,mwe,G4=a(()=>{"use strict";fe();lwe=T.open,dwe=T.closed,pwe=T.startingStyle,uwe=T.endingStyle,fwe=T.side,mwe=T.align});var hwe,bwe,xwe,ywe,q4=a(()=>{"use strict";fe();hwe=T.open,bwe=T.closed,xwe=T.side,ywe=T.align});var vwe,_we,Swe,Rwe,Y4=a(()=>{"use strict";fe();vwe=T.open,_we=T.closed,Swe=T.startingStyle,Rwe=T.endingStyle});var K4=a(()=>{"use strict"});var X4=a(()=>{"use strict"});var Z4=a(()=>{"use strict";j4();z4();U4();W4();$4();G4();q4();Y4();K4();X4()});var Pm,J4,Q4,eN,tN=a(()=>{"use strict";"use client";Pm=c(P(),1),J4=c(Zn(),1);Xu();Q4=c(S(),1),eN=Pm.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:u}=Ku({container:r,ref:o,componentProps:t,elementProps:d});return!u&&!p?null:(0,Q4.jsxs)(Pm.Fragment,{children:[u,p&&J4.createPortal(n,p)]})})});var oN=a(()=>{"use strict"});var Pwe,nN=a(()=>{"use strict";fe();Pwe=Ne.popupOpen});var rN=a(()=>{"use strict"});var Nwe,Awe,Mwe,Owe,Dwe,iN=a(()=>{"use strict";fe();Nwe=T.open,Awe=T.closed,Mwe=T.anchorHidden,Owe=T.side,Dwe=T.align});var Vwe,Fwe,Hwe,Bwe,jwe,zwe,sN=a(()=>{"use strict";fe();Vwe=T.open,Fwe=T.closed,Hwe=T.startingStyle,Bwe=T.endingStyle,jwe=T.side,zwe=T.align});var Wwe,$we,Gwe,qwe,aN=a(()=>{"use strict";fe();Wwe=T.open,$we=T.closed,Gwe=T.side,qwe=T.align});var Kwe,Xwe,Zwe,Jwe,cN=a(()=>{"use strict";fe();Kwe=T.open,Xwe=T.closed,Zwe=T.startingStyle,Jwe=T.endingStyle});var lN=a(()=>{"use strict"});var dN=a(()=>{"use strict"});var pN=a(()=>{"use strict";oN();nN();rN();iN();sN();aN();cN();lN();dN()});var uN=a(()=>{"use strict"});var fN=a(()=>{"use strict"});var mN=a(()=>{"use strict"});var gN=a(()=>{"use strict"});var hN=a(()=>{"use strict"});var bN=a(()=>{"use strict"});var xN=a(()=>{"use strict";fN();uN();mN();gN();hN();bN()});var yN=a(()=>{"use strict"});var cv,wN,vN=a(()=>{"use strict";"use client";cv=c(P(),1),wN=cv.createContext(void 0)});var _N=a(()=>{"use strict"});var nve,rve,SN=a(()=>{"use strict";It();nve=Pe.startingStyle,rve=Pe.endingStyle});var RN=a(()=>{"use strict";_N();yN();SN()});var Dn,lv,Gq,dv,CN=a(()=>{"use strict";"use client";Dn=c(P(),1);fu();Ce();gs();Ge();Io();Wr();od();p4();_o();ld();$o();Dw();ov();Gr();dn();ec();vN();lv=c(S(),1),Gq=[Ky],dv=Dn.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:u,form:f,name:m,inputRef:h,id:b,style:v,...g}=t,{setTouched:y,setFocused:x,validationMode:C,name:w,disabled:_,state:R,validation:k,setDirty:E,setFilled:N,validityData:M}=lt(),{labelId:O}=_t(),{clearErrors:U,elementRef:A}=uo(),L=_m(!0),I=_||i,D=w??m,X=at(b),[B,V]=xs({controlled:p,default:u,name:"RadioGroup",state:"value"}),[H,Y]=Dn.useState(!1),$=q((ae,Re)=>{d?.(ae,Re),!Re.isCanceled&&V(ae)}),Q=k.getInputControl,F=Dn.useMemo(()=>({get current(){return Q()}}),[Q]),W=Dn.useRef(null),Z=Dn.useRef(null),K=Eo(W,h),me=Dn.useRef(K),oe=q(ae=>{W.current===ae&&me.current===K||(me.current=K,K?.(ae))});j(()=>{oe(W.current)},[K,oe]);let be=q(ae=>{if(ae){if(!ae.disabled){Z.current||(Z.current=ae);let Re=W.current;(ae.checked||Re==null||Re.disabled)&&oe(ae)}return()=>{Z.current===ae&&(Z.current=null),W.current===ae&&oe(null)}}}),ve=q(()=>{let ae=A.current;if(!ae)return B??null;for(let Re of k.registeredInputs.keys())if(Re.checked&&Ow(Re,ae))return B??null;return null});Oi(F,X,B??null,ve,!I,m),ur(B,()=>{U(D),E(B!==M.initialValue),N(B!=null),k.change(B);let ae=Z.current;B==null&&ae&&!ae.disabled&&oe(ae)});let ce=O??L?.legendId,xe={...R,disabled:I??!1,required:l??!1,readOnly:s??!1},ee=Dn.useMemo(()=>({checkedValue:B,disabled:I,form:f,validation:k,name:D,readOnly:s,registerInputRef:be,required:l,setCheckedValue:$,setTouched:Y,touched:H}),[B,I,f,k,D,s,be,l,$,Y,H]),ge={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":I||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(Y(!1),y(!0),x(!1),C==="onBlur"&&k.commit(B))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&Y(!0)}};return(0,lv.jsx)(wN.Provider,{value:ee,children:(0,lv.jsx)(d4,{render:n,className:r,style:v,state:xe,props:[ge,g,ae=>k.getValidationProps(I??!1,ae)],refs:[o],stateAttributesMapping:Dt,enableHomeAndEndKeys:!1,modifierKeys:Gq})})})});var kN=a(()=>{"use strict"});var pv=a(()=>{"use strict";CN();kN()});var EN,Im,hd,uv=a(()=>{"use strict";EN=c(S(),1),Im="base-ui-disable-scrollbar",hd={className:Im,getElement(e){return(0,EN.jsx)("style",{nonce:e,href:Im,precedence:"base-ui:low",children:`.${Im}{scrollbar-width:none}.${Im}::-webkit-scrollbar{display:none}`})}}});var TN=a(()=>{"use strict"});var PN=a(()=>{"use strict"});var IN=a(()=>{"use strict"});function ac(e,t){return Math.max(0,e-t)}function cc(e,t){if(t<=0)return 0;let o=Hs(e,0,t),n=o,r=t-o,i=n<=qo,s=r<=qo;return i&&s?n<=r?0:t:i?0:s?t:o}var qo,Nm=a(()=>{"use strict";tv();qo=1});var NN=a(()=>{"use strict"});var AN=a(()=>{"use strict"});var MN=a(()=>{"use strict"});var ON=a(()=>{"use strict"});var DN=a(()=>{"use strict"});var LN=a(()=>{"use strict"});var VN=a(()=>{"use strict";MN();PN();TN();NN();ON();AN();IN();DN();LN()});function dt(){let e=lc.useContext(fv);if(e===void 0)throw new Error(je(60));return e}function Am(){let e=lc.useContext(mv);if(e===void 0)throw new Error(je(61));return e}var lc,fv,mv,So=a(()=>{"use strict";"use client";Ft();lc=c(P(),1),fv=lc.createContext(void 0),mv=lc.createContext(void 0)});var FN,HN=a(()=>{"use strict";cd();Kf();FN={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Mi(t,n)!==""},hasNullItemLabel:(e,t)=>t?tT(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>$r(t,r,o)):$r(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function BN(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:u,disabled:f=!1,readOnly:m=!1,required:h=!1,modal:b=!0,actionsRef:v,inputRef:g,onOpenChangeComplete:y,items:x,multiple:C=!1,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:R=cw,highlightItemOnHover:k=!0,children:E}=e,{clearErrors:N}=uo(),{setDirty:M,setTouched:O,setFocused:U,validityData:A,setFilled:L,name:I,disabled:D,validation:X,validationMode:B}=lt(),V=Di({id:t}),H=D||f,Y=I??d,[$,Q]=xs({controlled:o,default:C?n??tn:n,name:"Select",state:"value"}),[F,W]=xs({controlled:i,default:s,name:"Select",state:"open"}),Z=gt.useRef([]),K=gt.useRef([]),me=gt.useRef(null),oe=gt.useRef(null),be=gt.useRef(0),ve=gt.useRef(null),ce=gt.useRef([]),xe=gt.useRef(!1),ee=gt.useRef(null),ge=gt.useRef(null),ae=gt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Re=gt.useRef(!1),Xe=gt.useRef($),{openMethod:le,triggerProps:Ae}=P2(F),ne=Ye(()=>new cn({id:V,labelId:void 0,modal:b,multiple:C,disabled:H,readOnly:m,required:h,highlightItemOnHover:k,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:R,value:$,open:F,mounted:F,transitionStatus:void 0,items:x,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Ve,triggerProps:Ve,itemRoot:{props:Ve,multiple:C,disabled:H,readOnly:m,isItemEqualToValue:R},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Le,setOpen:Le,handleScrollArrowVisibility:Le,onOpenChangeComplete:Le,listRef:Z,popupRef:me,scrollHandlerRef:oe,scrollArrowsMountedCountRef:be,valueRef:ve,valuesRef:ce,labelsRef:K,typingRef:xe,selectionRef:ae,firstItemTextRef:ee,selectedItemTextRef:ge,alignItemWithTriggerActiveRef:Re,initialValueRef:Xe},FN)).current,[Ie,it]=gt.useState(!1),{mounted:pt,transitionStatus:z,forceUnmount:J}=Ju({open:F,ref:me,preventUnmountOnClose:Ie,setPreventUnmountOnClose:it,onUnmount(){ne.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),y?.(!1)}}),Te=ne.useState("activeIndex"),re=ne.useState("selectedIndex"),pe=ne.useState("triggerElement"),Pt=ne.useState("positionerElement"),ht=fm(le),tt=le??ht,Vt=gt.useMemo(()=>C?"":Mi($,_),[C,$,_]),Fo=gt.useMemo(()=>C&&Array.isArray($)?$.map(He=>Mi(He,_)):Mi($,_),[C,$,_]),xi=Je(pe),Dr=q(()=>Fo);Oi(xi,V,$,Dr,!H,d);let Ho=C?Array.isArray($)&&$.length>0:$!=null&&Vt!=="";j(()=>{L(Ho)},[Ho,L]),j(function(){let xt=lw(ce.current,$,R,C);xt===null&&(ge.current=null),!F&&ne.set("selectedIndex",xt)},[C,F,$,R,ne]),ur($,()=>{N(Y),M(Y2($,A.initialValue,R)),X.change($)});let kn=q((He,xt)=>{let io=xt,Tn=py(io);l?.(He,io),!xt.isCanceled&&(He||it(Tn()),W(He),!He&&(xt.reason===te.focusOut||xt.reason===te.outsidePress)&&(O(!0),U(!1),B==="onBlur"&&X.commit($)))});gt.useImperativeHandle(v,()=>({unmount:J,close:()=>{ne.state.open&&kn(!1,ue(te.imperativeAction))}}),[J,kn,ne]);let Qo=q((He,xt)=>{r?.(He,xt),!xt.isCanceled&&Q(He)}),En=q(He=>{let xt=ac(He.scrollHeight,He.clientHeight),io=cc(He.scrollTop,xt),Tn=io>0,Pn=io<xt;ne.set("scrollUpArrowVisible",Tn),ne.set("scrollDownArrowVisible",Pn)}),Mt=Sy({open:F,onOpenChange:kn,elements:{reference:pe,floating:Pt}}),en=Yl(Mt,{enabled:!H,event:"mousedown"}),Yn=As(Mt),Kn=Ny(Mt,{enabled:!H,listRef:Z,activeIndex:Te,selectedIndex:re,disabledIndices:tn,onNavigate(He){He===null&&!F||ne.set("activeIndex",He)},focusItemOnHover:k}),ms=Ay(Mt,{enabled:!H&&(F||!m&&!C),listRef:K,activeIndex:Te,selectedIndex:re,disabledIndices:He=>ym(Z.current[He]),onMatch(He){F?ne.set("activeIndex",He):Qo(ce.current[He],ue(te.none))},onTyping(He){xe.current=He}}),We=gt.useMemo(()=>ot(ms.reference,Kn.reference,Yn.reference,en.reference,Ae),[en.reference,ms.reference,Kn.reference,Yn.reference,Ae]),ro=gt.useMemo(()=>ot(Ua,ms.floating,Kn.floating,Yn.floating),[ms.floating,Kn.floating,Yn.floating]),bo=Kn.item??Ve,Zt=gt.useMemo(()=>({props:bo,multiple:C,disabled:H,readOnly:m,isItemEqualToValue:R}),[bo,C,H,m,R]);ne.useContextCallback("setValue",Qo),ne.useContextCallback("setOpen",kn),ne.useContextCallback("handleScrollArrowVisibility",En),ne.useContextCallback("onOpenChangeComplete",y),W2(()=>{ne.update({popupProps:ro,triggerProps:We,itemRoot:Zt})}),ne.useSyncedValues({id:V,modal:b,multiple:C,disabled:H,readOnly:m,required:h,highlightItemOnHover:k,value:$,open:F,mounted:pt,transitionStatus:z,popupProps:ro,triggerProps:We,itemRoot:Zt,items:x,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:R,openMethod:tt});let Xn=Eo(g,X.inputRef),ko=C?void 0:Y,Sa=gt.useMemo(()=>!C||!Array.isArray($)||!Y?null:$.map(He=>{let xt=Mi(He,_);return(0,dc.jsx)("input",{type:"hidden",form:p,name:Y,value:xt,disabled:H},xt)}),[C,$,p,Y,_,H]);return(0,dc.jsxs)(fv.Provider,{value:ne,children:[(0,dc.jsx)(mv.Provider,{value:Mt,children:E}),(0,dc.jsx)("input",{...X.getValidationProps(H,{onFocus(){ne.state.triggerElement?.focus({focusVisible:!0})},onChange(He){if(He.nativeEvent.defaultPrevented||H||m)return;let xt=He.currentTarget.value,io=ue(te.none,He.nativeEvent);function Tn(){if(C)return;let Pn=xt.toLowerCase(),yi=ce.current.findIndex(xl=>Mi(xl,_).toLowerCase()===Pn||dw(xl,w).toLowerCase()===Pn);yi===-1&&(yi=ce.current.findIndex((xl,Zb)=>{let QR=K.current[Zb];return QR!=null&&QR.toLowerCase()===Pn}));let Ra=ce.current[yi];Ra!=null&&Qo(Ra,io)}ne.set("forceMount",!0),queueMicrotask(Tn)}}),id:V&&ko==null?`${V}-hidden-input`:void 0,form:p,name:ko,autoComplete:u,value:Vt,disabled:H,required:h&&!(C&&Ho),readOnly:m,ref:Xn,style:Y?Du:La,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Sa]})}var gt,dc,jN=a(()=>{"use strict";"use client";gt=c(P(),1);Lu();gs();so();$2();Fw();zw();fu();Ce();Ge();Ci();Ga();bt();Wo();So();_o();ld();dd();cy();HN();ut();ft();uy();Gr();Kf();cd();ec();nw();Nm();ln();wi();Ia();dc=c(S(),1)});var zN,UN,WN=a(()=>{"use strict";"use client";zN=c(P(),1);Me();_o();$o();Lw();xw();So();UN=zN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=lt(),p=dt(),u=p.useState("triggerElement"),f=p.useState("id"),m=dT(f),h=pm({id:m,fallbackControlId:u?.id??f,setLabelId(b){let v=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",v)}});return se("div",t,{ref:o,state:d.state,props:[h,s],stateAttributesMapping:Dt})})});var v0e,_0e,$N,gv=a(()=>{"use strict";fe();v0e=Ne.popupOpen,_0e=Ne.pressed,$N="data-popup-side"});var pc,nY,rY,qN,YN=a(()=>{"use strict";"use client";pc=c(P(),1);jt();ao();Ci();So();_o();em();dn();fe();$o();Me();lT();Wr();wi();Pl();ut();ft();dd();xw();gv();nY=400,rY={...Lk,...Dt,popupSide:e=>e?{[$N]:e}:null,value:()=>null},qN=pc.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:u,validationMode:f,validation:m,state:h,disabled:b}=lt(),{labelId:v}=_t(),g=dt(),y=g.useState("readOnly"),x=g.useState("required"),C=g.useState("disabled"),w=b||C||s,_=g.useState("open"),R=g.useState("mounted"),k=g.useState("value"),E=g.useState("triggerProps"),N=g.useState("positionerElement"),M=g.useState("listElement"),O=g.useState("popupSide"),U=g.useState("id"),A=g.useState("labelId"),L=g.useState("hasSelectedValue"),I=R&&N?O:null,D=i??U,X=pT(v,A);Di({id:i});let B=Je(N),V=pc.useRef(null),H=oc(w,V),{getButtonProps:Y,buttonRef:$}=jo({disabled:w,native:l}),Q=g.useStateSetter("triggerElement"),F=nt(),W=nt(),Z=nt();pc.useEffect(()=>{if(_)return Z.start(nY,()=>{g.context.selectionRef.current.allowUnselectedMouseUp=!0,g.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{Z.clear()};g.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},W.clear()},[_,g,W,Z]);let K=ot(E,{id:D,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?M?.id??Rs(N)?.id:void 0,"aria-labelledby":X,"aria-readonly":y||void 0,"aria-required":x||void 0,tabIndex:w?-1:0,onFocus(be){H(!0),_&&g.context.alignItemWithTriggerActiveRef.current&&g.context.setOpen(!1,ue(te.none,be.nativeEvent)),F.start(0,()=>{g.set("forceMount",!0)})},onBlur(be){de(N,be.relatedTarget)||(u(!0),H(!1),f==="onBlur"&&m.commit(k))},onMouseDown(be){if(_)return;let ve=_e(be.currentTarget);function ce(xe){if(!V.current)return;let ee=xe.target;de(V.current,ee)||de(B.current,ee)||cT(xe,V.current)||g.context.setOpen(!1,ue(te.cancelOpen,xe))}W.start(0,()=>{ve.addEventListener("mouseup",ce,{once:!0})})}},p,Y),me=m.getValidationProps(w,K);me.role="combobox";let oe={...h,open:_,disabled:w,value:k,readOnly:y,popupSide:I,placeholder:!L};return se("button",t,{ref:[o,V,$,Q],state:oe,stateAttributesMapping:rY,props:me})})});var KN,iY,XN,ZN=a(()=>{"use strict";"use client";KN=c(P(),1);Me();So();Kf();iY={value:()=>null},XN=KN.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=dt(),u=p.useState("value"),f=p.useState("items"),m=p.useState("itemToStringLabel"),h=p.useState("hasSelectedValue"),b=!h&&s!=null&&i==null,v=p.useState("hasNullItemLabel",b),g={value:u,placeholder:!h},y=null;return typeof i=="function"?y=i(u):i!=null?y=i:b&&!v?y=s:Array.isArray(u)?y=oT(u,f,m):y=pw(u,f,m),se("span",t,{state:g,ref:[o,p.context.valueRef],props:[{children:y},d],stateAttributesMapping:iY})})});var JN,QN,eA=a(()=>{"use strict";"use client";JN=c(P(),1);Me();So();fe();QN=JN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:dt().useState("open")};return se("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:Oa})})});var tA,oA,nA,rA=a(()=>{"use strict";"use client";tA=c(P(),1);Wo();So();oA=c(S(),1),nA=tA.forwardRef(function(t,o){let n=dt(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,oA.jsx)(Wl,{ref:o,...t}):null})});var iA,sY,sA,aA=a(()=>{"use strict";"use client";iA=c(P(),1);So();fe();It();Me();sY={...An,...Po},sA=iA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("open"),p=l.useState("mounted"),u=l.useState("transitionStatus");return se("div",t,{state:{open:d,transitionStatus:u},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:sY})})});function Hi(){let e=Mm.useContext(hv);if(!e)throw new Error(je(59));return e}var Mm,hv,uc=a(()=>{"use strict";"use client";Ft();Mm=c(P(),1),hv=Mm.createContext(void 0)});function fc(e,t){e&&Object.assign(e.style,t)}var Om,Dm=a(()=>{"use strict";Om={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var fn,bd,aY,cA,lA=a(()=>{"use strict";"use client";fn=c(P(),1);$f();Ce();Ge();So();yx();vw();uc();tw();Ps();Dm();ut();ft();cd();_w();NT();bd=c(S(),1),aY={position:"fixed"},cA=fn.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:u,collisionBoundary:f="clipping-ancestors",collisionPadding:m,arrowPadding:h,sticky:b,disableAnchorTracking:v,alignItemWithTrigger:g=!0,collisionAvoidance:y=uE,style:x,...C}=t,w=dt(),_=Am(),R=w.useState("open"),k=w.useState("mounted"),E=w.useState("modal"),N=w.useState("value"),M=w.useState("openMethod"),O=w.useState("positionerElement"),U=w.useState("triggerElement"),A=w.useState("isItemEqualToValue"),L=w.useState("transitionStatus"),I=fn.useRef(null),D=fn.useRef(null),[X,B]=fn.useState(g),V=k&&X&&M!=="touch";!k&&X!==g&&B(g),fn.useImperativeHandle(w.context.alignItemWithTriggerActiveRef,()=>V),IT((V||E)&&R,M==="touch",O,U);let H=rm({anchor:n,floatingRootContext:_,positionMethod:s,mounted:k,side:l,sideOffset:p,align:d,alignOffset:u,arrowPadding:h,collisionBoundary:f,collisionPadding:m,sticky:b,disableAnchorTracking:v??V,collisionAvoidance:y,keepMounted:!0}),Y=V?"none":H.side,$=V?aY:H.positionerStyles,Q={open:R,side:Y,align:H.align,anchorHidden:H.anchorHidden};j(()=>{w.set("popupSide",H.side)},[w,H.side]);let F=w.useStateSetter("positionerElement"),W=sm(t,Q,{styles:$,transitionStatus:L,props:C,refs:[o,F],hidden:!k,inert:!R}),Z=fn.useRef(0),K=q(oe=>{if(w.context.valuesRef.current.length===0)return;let be=Z.current;Z.current=oe.size;let ve=ue(te.none);if(be!==0&&!w.state.multiple&&N!==null&&ad(w.context.valuesRef.current,N,A)===-1){let xe=w.context.initialValueRef.current,ge=xe!=null&&ad(w.context.valuesRef.current,xe,A)!==-1?xe:null;w.context.setValue(ge,ve),ge===null&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null)}if(be!==0&&w.state.multiple&&Array.isArray(N)){let ce=N.filter(xe=>ad(w.context.valuesRef.current,xe,A)!==-1);ce.length!==N.length&&(w.context.setValue(ce,ve),ce.length===0&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null))}if(R&&V){w.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};fc(O,ce),fc(w.context.popupRef.current,ce)}}),me=fn.useMemo(()=>({...H,side:Y,alignItemWithTriggerActive:V,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:I,scrollDownArrowRef:D}),[H,Y,V,B]);return(0,bd.jsx)(gu,{elementsRef:w.context.listRef,labelsRef:w.context.labelsRef,onMapChange:K,children:(0,bd.jsxs)(hv.Provider,{value:me,children:[k&&E&&(0,bd.jsx)(Gf,{inert:Qa(!R),cutout:U}),W]})})})});var bv,xv=a(()=>{"use strict";bv="--transform-origin"});function pA(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Lm(e){return ac(e.scrollHeight,e.clientHeight)}function uA(e){return Ql.getScale(e)}function xd(e,t,o){return e/o[t]}function Vm(e,t){return Hr({x:xd(e.x,"x",t),y:xd(e.y,"y",t),width:xd(e.width,"x",t),height:xd(e.height,"y",t)})}function lY(e){let{style:t}=e,o={};for(let[n,r]of fA)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of fA){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var mn,Fm,cY,mA,fA,gA=a(()=>{"use strict";"use client";mn=c(P(),1);Br();rr();nn();Ge();jt();Ce();Jn();tv();Wo();So();fe();uc();uv();It();_i();Me();Dm();ut();ft();SP();od();im();Nm();pI();tc();xv();Fm=c(S(),1),cY={...An,...Po},mA=mn.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=dt(),p=d.useState("multiple"),u=d.useState("readOnly"),f=d.useState("highlightItemOnHover"),m=Am(),{side:h,align:b,alignItemWithTriggerActive:v,isPositioned:g,setControlledAlignItemWithTrigger:y}=Hi(),x=_P(!0)!=null,C=fr(),{nonce:w,disableStyleElements:_}=dI(),R=d.useState("id"),k=d.useState("open"),E=d.useState("openMethod"),N=d.useState("mounted"),M=d.useState("popupProps"),O=d.useState("transitionStatus"),U=d.useState("triggerElement"),A=d.useState("positionerElement"),L=d.useState("listElement"),I=mn.useRef(!1),D=mn.useRef(!1),X=mn.useRef({}),B=xo(),V=q(Q=>{if(!A||!d.context.popupRef.current||!D.current)return;let F=A.style.top==="0px",W=A.style.bottom==="0px";if(I.current||!v||!F&&!W){d.context.handleScrollArrowVisibility(Q);return}let Z=uA(A),K=xd(A.getBoundingClientRect().height,"y",Z),me=_e(A),oe=Fe(A),be=oe.getComputedStyle(A),ve=parseFloat(be.marginTop),ce=parseFloat(be.marginBottom),xe=pA(oe.getComputedStyle(d.context.popupRef.current)),ee=Math.min(me.documentElement.clientHeight-ve-ce,xe),ge=Q.scrollTop,ae=Lm(Q),Re=null,Xe=Ie=>{A.style.height=`${Ie}px`},le=F?ae-ge:ge,Ae=Math.min(K+le,ee);if(le<=qo){let Ie=Hs(le,0,ee-K);Ie>0&&Xe(K+Ie),Q.scrollTop=F?ae:0,ee-(K+Ie)<=qo&&(I.current=!0),d.context.handleScrollArrowVisibility(Q);return}if(ee-Ae>qo)Re=F?1/0:0;else if(W&&ge<ae){let Ie=K+le-ee;Re=ge-(le-Ie)}let ne=Math.ceil(Ae);if(ne!==0&&Xe(ne),Re!=null){let Ie=Hs(Re,0,Lm(Q));Math.abs(Q.scrollTop-Ie)>qo&&(Q.scrollTop=Ie)}ne>=ee-qo&&(I.current=!0),d.context.handleScrollArrowVisibility(Q)});mn.useImperativeHandle(d.context.scrollHandlerRef,()=>V,[V]),To({open:k,ref:d.context.popupRef,onComplete(){k&&d.context.onOpenChangeComplete(!0)}});let H={open:k,transitionStatus:O,side:h,align:b};j(()=>{!A||!d.context.popupRef.current||Object.keys(X.current).length||(X.current={top:A.style.top||"0",left:A.style.left||"0",right:A.style.right,height:A.style.height,bottom:A.style.bottom,minHeight:A.style.minHeight,maxHeight:A.style.maxHeight,marginTop:A.style.marginTop,marginBottom:A.style.marginBottom})},[d,A]),j(()=>{k||v||(D.current=!1,I.current=!1,fc(A,X.current))},[k,v,A]),j(()=>{let Q=d.context.popupRef.current;if(!k||!U||!A||!Q||v&&!g||d.state.transitionStatus==="ending")return;if(D.current=!0,Q.style.removeProperty(bv),!v){B.request(()=>d.context.handleScrollArrowVisibility(L||Q));return}let F=lY(Q);try{let W=d.context.selectedItemTextRef.current;W?.isConnected||(W=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let Z=d.context.valueRef.current,K=Fe(A),me=K.getComputedStyle(A),oe=K.getComputedStyle(Q),be=_e(U),ve=uA(U),ce=Vm(U.getBoundingClientRect(),ve),xe=Vm(A.getBoundingClientRect(),ve),ee=ce.height,ge=L||Q,ae=ge.scrollHeight,Re=parseFloat(oe.borderBottomWidth),Xe=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Ae=parseFloat(me.minHeight)||100,ne=pA(oe),Ie=5,it=5,pt=20,z=be.documentElement.clientHeight-Xe-le,J=be.documentElement.clientWidth,Te=z-ce.bottom+ee,re,pe=C==="rtl"?ce.right-xe.width:ce.left,Pt=0;if(W&&Z){let Mt=Vm(Z.getBoundingClientRect(),ve);re=Vm(W.getBoundingClientRect(),ve),pe=xe.left+(C==="rtl"?Mt.right-re.right:Mt.left-re.left);let en=Mt.top-ce.top+Mt.height/2;Pt=re.top-xe.top+re.height/2-en}let ht=Te+Pt+le+Re,tt=Math.min(z,ht),Vt=z-Xe-le,Fo=ht-tt,xi=J-it;A.style.left=`${Hs(pe,Ie,xi-xe.width)}px`,A.style.height=`${tt}px`,A.style.maxHeight="none",A.style.marginTop=`${Xe}px`,A.style.marginBottom=`${le}px`,Q.style.height="100%";let Dr=Lm(ge),Ho=Fo>=Dr-qo;Ho&&(tt=Math.min(z,xe.height)-(Fo-Dr));let kn=ce.top<pt||ce.bottom>z-pt||Math.ceil(tt)+qo<Math.min(ae,Ae),Qo=(K.visualViewport?.scale??1)!==1&&Qe.engine.webkit;if(kn||Qo){fc(A,X.current),y(!1);return}let En=Math.max(Ae,tt);if(Ho){let Mt=Math.max(0,z-ht);A.style.top=xe.height>=Vt?"0":`${Mt}px`,A.style.height=`${tt}px`,ge.scrollTop=Lm(ge)}else A.style.bottom="0",ge.scrollTop=Fo;if(re){let Mt=xe.top,en=xe.height,Yn=re.top+re.height/2,Kn=Hs(en>0?(Yn-Mt)/en*100:50,0,100);Q.style.setProperty(bv,`50% ${Kn}%`)}(En===z||tt>=ne)&&(I.current=!0),d.context.handleScrollArrowVisibility(ge),f&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{F()}},[d,k,A,U,v,y,B,L,f,C,g]),mn.useEffect(()=>{if(!v||!A||!k)return;let Q=Fe(A);function F(W){d.context.setOpen(!1,ue(te.windowResize,W))}return Se(Q,"resize",F)},[d,v,A,k]);let Y={...L?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":u||void 0,id:`${R}-list`},onKeyDown(Q){x&&Ja.has(Q.key)&&Q.stopPropagation()},onScroll(Q){L||V(Q.currentTarget)},...v&&{style:L?{height:"100%"}:Om},className:!L&&v?hd.className:void 0},$=se("div",t,{ref:[o,d.context.popupRef],state:H,stateAttributesMapping:cY,props:[M,Y,rc(O),l]});return(0,Fm.jsxs)(mn.Fragment,{children:[!_&&hd.getElement(w),(0,Fm.jsx)(Gl,{context:m,modal:!1,disabled:!N,openInteractionType:E,returnFocus:s,restoreFocus:!0,children:$})]})});fA=[["transform","none"],["scale","1"],["translate","0 0"]]});var hA,bA,xA=a(()=>{"use strict";"use client";hA=c(P(),1);So();uc();Me();uv();Dm();bA=hA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:u}=Hi(),f=l.useState("hasScrollArrows"),m=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(g){l.context.scrollHandlerRef.current?.(g.currentTarget)},...u&&{style:Om},className:f&&m!=="touch"?hd.className:void 0},v=l.useStateSetter("listElement");return se("div",t,{ref:[o,v],props:[b,s]})})});function Bm(){let e=Hm.useContext(yv);if(!e)throw new Error(je(57));return e}var Hm,yv,jm=a(()=>{"use strict";"use client";Ft();Hm=c(P(),1),yv=Hm.createContext(void 0)});var Ln,yA,wA,vA=a(()=>{"use strict";"use client";Ln=c(P(),1);Ce();So();ek();Me();jm();Pl();ut();ft();cd();rn();yA=c(S(),1),wA=Ln.memo(Ln.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...u}=t,f=Ln.useRef(null),m=QC({guess:!0,label:l,textRef:f}),h=dt(),{props:b,multiple:v,disabled:g,readOnly:y,isItemEqualToValue:x}=h.useState("itemRoot"),C=g||d,w=h.useState("isActive",m.index),_=h.useState("open"),R=h.useState("isSelected",s),k=h.useState("isSelectedByFocus",m.index),E=m.index,N=Ln.useRef(null);j(()=>{let H=h.context.valuesRef.current;return H[E]=s,()=>{delete H[E]}},[E,s,h]),j(()=>{let H=h.state.value,Y=h.state.selectedIndex,$=Y,Q;v&&Array.isArray(H)?($=K2(E,s,h.context.valuesRef.current,H,x,Y),Q=$===E,E===Y&&!Q&&(h.context.selectedItemTextRef.current=null)):(Q=H!==void 0&&$r(s,H,x),Q&&($=E)),h.set("selectedIndex",$),Q&&f.current&&(h.context.selectedItemTextRef.current=f.current)},[E,v,x,h,s]);let M=Ln.useRef("mouse"),O=Ln.useRef(!1),{getButtonProps:U,buttonRef:A}=jo({disabled:C,focusableWhenDisabled:!0,native:p,composite:!0}),L={disabled:C,selected:R,highlighted:w};function I(H){if(g||y)return;let Y=h.state.value;if(v){let $=Array.isArray(Y)?Y:[],Q=R?X2($,s,x):[...$,s];h.context.setValue(Q,ue(te.itemPress,H))}else h.context.setValue(s,ue(te.itemPress,H)),h.context.setOpen(!1,ue(te.itemPress,H))}function D(){h.context.selectionRef.current.dragY=0}let X={role:"option","aria-selected":R,tabIndex:_&&w?0:-1,onKeyDown(H){h.set("activeIndex",E),H.key===" "&&h.context.typingRef.current&&H.preventDefault()},onClick(H){let Y=M.current!=="touch",$=H.nativeEvent.pointerType,Q=Y&&ir(H.nativeEvent)&&($!==void 0||w),F=Y&&!Q&&!O.current;O.current=!1,!(C||F)&&I(H.nativeEvent)},onPointerEnter(H){M.current=H.pointerType},onPointerMove(H){if(H.pointerType==="mouse"&&H.buttons===1){let Y=h.context.selectionRef.current;Y.dragY+=H.movementY,Y.dragY**2>=64&&(Y.allowUnselectedMouseUp=!0)}},onPointerDown(H){M.current=H.pointerType,O.current=!0,D()},onMouseUp(){if(D(),C||M.current==="touch"||O.current)return;let H=!h.context.selectionRef.current.allowSelectedMouseUp&&R,Y=!h.context.selectionRef.current.allowUnselectedMouseUp&&!R;H||Y||(O.current=!0,N.current?.click(),O.current=!1)}},B=se("div",t,{ref:[A,o,m.ref,N],state:L,props:[b,X,u,U]}),V=Ln.useMemo(()=>({selected:R,index:E,textRef:f,selectedByFocus:k}),[R,E,f,k]);return(0,yA.jsx)(yv.Provider,{value:V,children:B})}))});var _A,SA,RA,CA=a(()=>{"use strict";"use client";_A=c(P(),1);jm();gP();SA=c(S(),1),RA=_A.forwardRef(function(t,o){let{selected:n}=Bm();return t.keepMounted||n?(0,SA.jsx)(mP,{...t,selected:n,ref:o}):null})});var mc,kA,EA=a(()=>{"use strict";"use client";mc=c(P(),1);So();jm();Me();kA=mc.memo(mc.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=Bm(),s=dt(),{render:l,className:d,style:p,...u}=t,f=mc.useCallback(h=>{h&&(n===0&&(s.context.firstItemTextRef.current=h),i&&(s.context.selectedItemTextRef.current=h))},[s,n,i]);return se("div",t,{ref:[f,o,r],props:u})}))});var TA,PA,IA=a(()=>{"use strict";"use client";TA=c(P(),1);uc();So();fe();Me();PA=TA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),{side:d,align:p,arrowRef:u,arrowStyles:f,arrowUncentered:m,alignItemWithTriggerActive:h}=Hi(),v={open:l.useState("open"),side:d,align:p,uncentered:m},g=se("div",t,{state:v,ref:[u,o],props:[{style:f,"aria-hidden":!0},s],stateAttributesMapping:Da});return h?null:g})});function dY(e,t,o,n,r,i){if(t){let u=0,f=o+r-qo;for(let b=0;b<e.length;b+=1){let v=e[b];if(v&&v.offsetTop>=f){u=b;break}}let m=Math.max(0,u-1),h=e[m];return m<u&&h?cc(h.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+qo;for(let u=0;u<e.length;u+=1){let f=e[u];if(f&&f.offsetTop+f.offsetHeight>l){s=Math.max(0,u-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?cc(p.offsetTop+p.offsetHeight-n+r,i):i}var NA,zm,wv=a(()=>{"use strict";"use client";NA=c(P(),1);ao();Ce();So();uc();Pa();_i();Me();It();Nm();zm=NA.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",u=dt(),{side:f,scrollDownArrowRef:m,scrollUpArrowRef:h}=Hi(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",v=u.useState(b),g=u.useState("openMethod"),y=v&&g!=="touch",x=nt(),C=p?h:m,{mounted:w,transitionStatus:_,setMounted:R}=Qn(y);j(()=>(u.context.scrollArrowsMountedCountRef.current+=1,u.set("hasScrollArrows",!0),()=>{u.context.scrollArrowsMountedCountRef.current=Math.max(0,u.context.scrollArrowsMountedCountRef.current-1),u.context.scrollArrowsMountedCountRef.current===0&&u.set("hasScrollArrows",!1)}),[u]),To({open:y,ref:C,onComplete(){y||R(!1)}});let N=se("div",t,{ref:[o,C],state:{direction:s,visible:y,side:f,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(O){if(O.movementX===0&&O.movementY===0||x.isStarted())return;u.set("activeIndex",null);function U(){let A=u.state.listElement??u.context.popupRef.current;if(!A)return;u.set("activeIndex",null),u.context.handleScrollArrowVisibility(A);let L=ac(A.scrollHeight,A.clientHeight),I=cc(A.scrollTop,L),D=I===(p?0:L),X=u.context.listRef.current;if(I!==A.scrollTop&&(A.scrollTop=I),D){x.clear();return}if(X.length>0){let B=C.current?.offsetHeight||0;A.scrollTop=dY(X,p,I,A.clientHeight,B,L)}x.start(40,U)}x.start(40,U)},onMouseLeave(){x.clear()}},d],stateAttributesMapping:Po});return w||l?N:null})});var AA,MA,OA,DA=a(()=>{"use strict";"use client";AA=c(P(),1);wv();MA=c(S(),1),OA=AA.forwardRef(function(t,o){return(0,MA.jsx)(zm,{...t,ref:o,direction:"down"})})});var LA,VA,FA,HA=a(()=>{"use strict";"use client";LA=c(P(),1);wv();VA=c(S(),1),FA=LA.forwardRef(function(t,o){return(0,VA.jsx)(zm,{...t,ref:o,direction:"up"})})});function BA(){let e=Um.useContext(vv);if(e===void 0)throw new Error(je(56));return e}var Um,vv,_v=a(()=>{"use strict";"use client";Ft();Um=c(P(),1),vv=Um.createContext(void 0)});var gc,jA,zA,UA=a(()=>{"use strict";"use client";gc=c(P(),1);_v();Me();jA=c(S(),1),zA=gc.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=gc.useState(),p=gc.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),u=se("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,jA.jsx)(vv.Provider,{value:p,children:u})})});var WA,$A,GA=a(()=>{"use strict";"use client";WA=c(P(),1);Ce();Io();_v();Me();$A=WA.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=BA(),p=at(s);return j(()=>(d(p),()=>{d(f=>f===p?void 0:f)}),[p,d]),se("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var qA,YA=a(()=>{"use strict";"use client";OT();qA=MT});var ze={};yt(ze,{Arrow:()=>PA,Backdrop:()=>sA,Group:()=>zA,GroupLabel:()=>$A,Icon:()=>QN,Item:()=>wA,ItemIndicator:()=>RA,ItemText:()=>kA,Label:()=>UN,List:()=>bA,Popup:()=>mA,Portal:()=>nA,Positioner:()=>cA,Root:()=>BN,ScrollDownArrow:()=>OA,ScrollUpArrow:()=>FA,Separator:()=>qA,Trigger:()=>qN,Value:()=>XN});var KA=a(()=>{"use strict";jN();WN();YN();ZN();eA();rA();aA();lA();gA();xA();vA();CA();EA();IA();DA();HA();UA();GA();YA()});var XA=a(()=>{"use strict"});var xSe,ZA=a(()=>{"use strict";fe();xSe=Ne.popupOpen});var wSe,vSe,_Se,SSe,JA=a(()=>{"use strict";fe();wSe=T.open,vSe=T.closed,_Se=T.startingStyle,SSe=T.endingStyle});var CSe,kSe,ESe,TSe,PSe,QA=a(()=>{"use strict";fe();CSe=T.open,kSe=T.closed,ESe=T.anchorHidden,TSe=T.side,PSe=T.align});var NSe,ASe,MSe,OSe,DSe,LSe,eM=a(()=>{"use strict";fe();NSe=T.open,ASe=T.closed,MSe=T.startingStyle,OSe=T.endingStyle,DSe=T.side,LSe=T.align});var tM=a(()=>{"use strict"});var FSe,HSe,oM=a(()=>{"use strict";It();FSe=Pe.startingStyle,HSe=Pe.endingStyle});var jSe,zSe,USe,WSe,nM=a(()=>{"use strict";fe();jSe=T.open,zSe=T.closed,USe=T.side,WSe=T.align});var GSe,qSe,YSe,rM=a(()=>{"use strict";fe();GSe=T.startingStyle,qSe=T.endingStyle,YSe=T.side});var XSe,ZSe,JSe,iM=a(()=>{"use strict";fe();XSe=T.startingStyle,ZSe=T.endingStyle,JSe=T.side});var mo=a(()=>{"use strict";KA();gv();XA();ZA();JA();xv();QA();eM();tM();oM();nM();rM();iM();Li()});var sM=a(()=>{"use strict";Li()});var aM=a(()=>{"use strict"});var cM=a(()=>{"use strict"});var lM=a(()=>{"use strict"});var dM=a(()=>{"use strict"});var pM=a(()=>{"use strict"});var uM=a(()=>{"use strict"});var fM=a(()=>{"use strict"});var mM=a(()=>{"use strict";cM();lM();dM();pM();uM();aM();fM()});function gM(){let e=Wm.useContext(Sv);if(e===void 0)throw new Error(je(63));return e}var Wm,Sv,Rv=a(()=>{"use strict";"use client";Ft();Wm=c(P(),1),Sv=Wm.createContext(void 0)});var hM,bM,Cv=a(()=>{"use strict";hM="data-checked",bM="data-unchecked"});var $m,kv=a(()=>{"use strict";$o();Cv();$m={...Dt,checked(e){return e?{[hM]:""}:{[bM]:""}}}});var zs,yd,yM,wM=a(()=>{"use strict";"use client";zs=c(P(),1);fu();gs();Ce();Lu();bt();Me();Io();Pl();Rv();kv();Rx();_o();em();ld();Gr();dn();QT();dd();ut();ft();ec();yd=c(S(),1),yM=zs.forwardRef(function(t,o){let{checked:n,className:r,defaultChecked:i,"aria-labelledby":s,form:l,id:d,inputRef:p,name:u,nativeButton:f=!1,onCheckedChange:m,readOnly:h=!1,required:b=!1,disabled:v=!1,render:g,uncheckedValue:y,value:x,style:C,...w}=t,{clearErrors:_}=uo(),{state:R,setTouched:k,setDirty:E,validityData:N,setFilled:M,validationMode:O,disabled:U,name:A,validation:L}=lt(),{labelId:I}=_t(),D=U||v,X=A??u,B=zs.useRef(null),V=Eo(B,p,L.inputRef),H=zs.useRef(null),Y=oc(D,H),$=at(),Q=Di({id:d}),F=f?void 0:Q,[W,Z]=xs({controlled:n,default:!!i,name:"Switch",state:"checked"});Oi(H,$,W,void 0,!D,u),j(()=>{M(W)},[W,M]),ur(W,()=>{_(X),E(W!==N.initialValue),L.change(W)});let{getButtonProps:K,buttonRef:me}=jo({disabled:D,native:f}),oe=JT(s,I,B,!f,F,w["aria-label"]),be={id:f?Q:$,role:"switch","aria-checked":W,"aria-readonly":h||void 0,"aria-required":b||void 0,"aria-labelledby":oe,onFocus(){Y(!0)},onBlur(){let ee=B.current;!ee||D||(k(!0),Y(!1),O==="onBlur"&&L.commit(ee.checked))},onClick(ee){if(h||D)return;ee.preventDefault();let ge=B.current;ge&&Na(ge,ee)}},ve={...L.getValidationProps(D),checked:W,disabled:D,form:l,id:F,name:X,required:b,style:X?Du:La,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:V,onChange(ee){if(ee.nativeEvent.defaultPrevented)return;if(h){ee.preventDefault();return}let ge=ee.currentTarget.checked,ae=ue(te.none,ee.nativeEvent);m?.(ge,ae),!ae.isCanceled&&Z(ge)},onClick(ee){ee.stopPropagation()},onFocus(){H.current?.focus()},...x!==void 0?{value:x}:Ve},ce=zs.useMemo(()=>({...R,checked:W,disabled:D,readOnly:h,required:b}),[R,W,D,h,b]),xe=se("span",t,{state:ce,ref:[o,H,me],props:[be,w,K,ee=>L.getValidationProps(D,ee)],stateAttributesMapping:$m});return(0,yd.jsxs)(Sv.Provider,{value:ce,children:[xe,!W&&X&&y!==void 0&&(0,yd.jsx)("input",{type:"hidden",form:l,name:X,value:y,disabled:D}),(0,yd.jsx)("input",{...ve,suppressHydrationWarning:!0})]})})});var vM,_M,SM=a(()=>{"use strict";"use client";vM=c(P(),1);Rv();Me();kv();_M=vM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=gM();return se("span",t,{state:l,ref:o,stateAttributesMapping:$m,props:s})})});var wd={};yt(wd,{Root:()=>yM,Thumb:()=>_M});var RM=a(()=>{"use strict";wM();SM()});var CM=a(()=>{"use strict"});var Ev=a(()=>{"use strict";RM();Cv();CM()});var kM=a(()=>{"use strict"});var EM=a(()=>{"use strict"});var LRe,VRe,TM=a(()=>{"use strict";It();LRe=Pe.startingStyle,VRe=Pe.endingStyle});var PM=a(()=>{"use strict"});var IM=a(()=>{"use strict"});var NM=a(()=>{"use strict"});var AM=a(()=>{"use strict"});var MM=a(()=>{"use strict";PM();kM();IM();EM();NM();TM();AM()});var OM=a(()=>{"use strict"});var DM=a(()=>{"use strict"});var BRe,jRe,LM=a(()=>{"use strict";It();BRe=Pe.startingStyle,jRe=Pe.endingStyle});var VM=a(()=>{"use strict"});var FM=a(()=>{"use strict"});var HM=a(()=>{"use strict"});var BM=a(()=>{"use strict"});var jM=a(()=>{"use strict"});var zM=a(()=>{"use strict"});var UM=a(()=>{"use strict"});var WM=a(()=>{"use strict"});var URe,WRe,$Re,$M=a(()=>{"use strict";fe();URe=T.anchorHidden,WRe=T.side,$Re=T.align});var qRe,YRe,GM=a(()=>{"use strict";fe();qRe=T.side,YRe=T.align});var qM=a(()=>{"use strict";VM();OM();FM();DM();LM();HM();BM();jM();zM();UM();WM();$M();GM()});var YM=a(()=>{"use strict"});var KM=a(()=>{"use strict";YM()});var XM=a(()=>{"use strict"});var ZM=a(()=>{"use strict";XM()});var JM=a(()=>{"use strict"});var QM=a(()=>{"use strict"});var e6=a(()=>{"use strict"});var t6=a(()=>{"use strict"});var o6=a(()=>{"use strict"});var n6=a(()=>{"use strict"});var r6=a(()=>{"use strict"});var i6=a(()=>{"use strict";JM();QM();e6();t6();o6();n6();r6()});function gn(e){let t=Gm.useContext(Tv);if(t===void 0&&!e)throw new Error(je(72));return t}var Gm,Tv,Bi=a(()=>{"use strict";"use client";Ft();Gm=c(P(),1),Tv=Gm.createContext(void 0)});function c6(){let e=new lr,t=new Za(Object.freeze(l6(void 0,e)),Object.freeze(d6(e)),a6);return Object.assign(t,{setOpen:Le,cancelPendingOpen:Le})}function l6(e,t,o,n=!1){return{...mf(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function d6(e){return{popupRef:s6.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var s6,a6,qm,Pv=a(()=>{"use strict";s6=c(P(),1);Ga();bt();ut();ft();Gy();ln();a6={...gf,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},qm=class extends cn{constructor(t,o,n){let r=new lr;super(l6(t,r,o,n),d6(r),a6)}setOpen=(t,o)=>{ME(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ue(te.triggerPress,t))}}});function rK({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=As(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=sy(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=hc.useMemo(()=>ot(i.reference,r.reference),[i.reference,r.reference]);return rf(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Ve}),null}var hc,vd,p6,u6=a(()=>{"use strict";"use client";hc=c(P(),1);$a();bt();Ce();Bi();Wo();ut();ln();wi();Pv();ft();vd=c(S(),1),p6=Zl(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:u,triggerId:f,defaultTriggerId:m=null,children:h}=t,b=Qu((O,U)=>new qm({open:n,openProp:r,activeTriggerId:m,triggerIdProp:f},O,U));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",f),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let v=b.useState("open"),g=!o&&v,y=b.useState("activeTriggerId"),x=b.useState("mounted"),C=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),of(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:_}=nf(g,b),R=b.useState("isInstantPhase"),k=b.useState("instantType"),E=b.useState("lastOpenChangeReason"),N=hc.useRef(null);j(()=>{v&&o&&b.setOpen(!1,ue(te.disabled))},[v,o,b]),j(()=>{_==="ending"&&E===te.none||_!=="ending"&&R?(k!=="delay"&&(N.current=k),b.set("instantType","delay")):N.current!==null&&(b.set("instantType",N.current),N.current=null)},[_,R,E,k,b]),j(()=>{g&&y==null&&b.set("payload",void 0)},[b,y,g]),hc.useImperativeHandle(l,()=>({unmount:w,close:()=>b.setOpen(!1,ue(te.imperativeAction))}),[w,b]);let M=g||x||!o&&s!=="none";return(0,vd.jsxs)(Tv.Provider,{value:b,children:[u&&(0,vd.jsx)(ef,{handle:u,store:b}),M&&(0,vd.jsx)(rK,{store:b,disabled:o,trackCursorAxis:s}),typeof h=="function"?h({payload:C}):h]})})});function f6(){return Ym.useContext(Iv)}var Ym,Iv,Nv=a(()=>{"use strict";"use client";Ym=c(P(),1),Iv=Ym.createContext(void 0)});function g6(e){let t=Ke(e);return Ee(t)?t:null}var Km,m6,h6,b6=a(()=>{"use strict";"use client";Ft();Km=c(P(),1);ct();$a();ao();Ci();Bi();fe();Me();ln();Io();Nv();Wo();wo();rn();ut();ft();yf();Dl();Au();m6="data-base-ui-tooltip-trigger";h6=cf(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:u=!0,closeDelay:f,id:m,...h}=t,b=gn(!0),g=hf(s)??b;if(!g)throw new Error(je(82));let y=at(m),x=g.useState("isTriggerActive",y),C=g.useState("isOpenedByTrigger",y),w=g.useState("floatingRootContext"),_=Km.useRef(null),R=f??0,{registerTrigger:k,isMountedByThisTrigger:E}=tf(y,_,g,{payload:l,closeOnClick:u,closeDelay:R}),N=f6(),{activeIdRef:M,delayRef:O,isInstantPhase:U,hasProvider:A}=qx(w,{open:C}),L=Ka(w);g.useSyncedValue("isInstantPhase",U);let I=g.useState("disabled"),D=d??I,X=Je(D),B=g.useState("trackCursorAxis"),V=g.useState("disableHoverablePopup"),H=Km.useRef(!1),Y=nt(),$=Km.useRef(void 0);function Q(){return A&&M.current!=null?0:p??N??600}function F(ce){let xe=_.current;if(!xe||!ce)return!1;let ee=Nn(ce,`[${m6}]`);return ee!==null&&ee!==xe&&de(xe,ee)}function W(ce){let xe=F(ce);return H.current=xe,xe&&(L.openChangeTimeout.clear(),L.restTimeout.clear(),L.restTimeoutPending=!1,Y.clear()),xe}let Z=Py(w,{enabled:!D,mouseOnly:!0,move:!1,handleClose:!V&&B!=="both"?My():null,restMs:Q,delay(){return f==null&&A?{close:Mn(O.current,"close")}:{close:R}},triggerElementRef:_,isActiveTrigger:x,isClosing:()=>g.select("transitionStatus")==="ending",shouldOpen(){return!H.current}}),K=Cy(w,{enabled:!D}).reference,me=ce=>{let xe=H.current,ee=g6(ce),ge=W(ee),ae=_.current,Re=ae&&ee&&de(ae,ee);if(ge&&g.select("open")&&g.select("lastOpenChangeReason")===te.triggerHover){g.setOpen(!1,ue(te.triggerHover,ce));return}if(xe&&!ge&&Re&&!X.current&&!g.select("open")&&ae&&zo($.current)){let Xe=()=>{!H.current&&!X.current&&!g.select("open")&&g.setOpen(!0,ue(te.triggerHover,ce,ae))},le=Q();le===0?(Y.clear(),Xe()):Y.start(le,Xe)}},oe=g.useState("appliedTriggerProps",E||B!=="none");return se("button",t,{state:{open:C},ref:[o,k,_],props:[Z,K,oe,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){F(g6(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){H.current=!1,Y.clear(),$.current=void 0},onPointerEnter(ce){$.current=ce.pointerType},onPointerDown(ce){$.current=ce.pointerType,g.set("closeOnClick",u),u&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},onClick(ce){u&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},id:y,[Ml]:D?"":void 0,[m6]:D?void 0:""},h],stateAttributesMapping:Oa})})});function x6(){let e=Xm.useContext(Av);if(e===void 0)throw new Error(je(70));return e}var Xm,Av,Mv=a(()=>{"use strict";"use client";Ft();Xm=c(P(),1),Av=Xm.createContext(void 0)});var y6,Ov,w6,v6=a(()=>{"use strict";"use client";y6=c(P(),1);Bi();Mv();tN();Ov=c(S(),1),w6=y6.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return gn().useState("mounted")||n?(0,Ov.jsx)(Av.Provider,{value:n,children:(0,Ov.jsx)(eN,{ref:o,...r})}):null})});function bc(){let e=Zm.useContext(Dv);if(e===void 0)throw new Error(je(71));return e}var Zm,Dv,_d=a(()=>{"use strict";"use client";Ft();Zm=c(P(),1),Dv=Zm.createContext(void 0)});var Jm,_6,S6,R6=a(()=>{"use strict";"use client";Jm=c(P(),1);Bi();_d();vw();Mv();Ps();_w();_6=c(S(),1),S6=Jm.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:u=0,collisionBoundary:f="clipping-ancestors",collisionPadding:m=5,arrowPadding:h=5,sticky:b=!1,disableAnchorTracking:v=!1,collisionAvoidance:g=fE,style:y,...x}=t,C=gn(),w=x6(),_=C.useState("open"),R=C.useState("mounted"),k=C.useState("trackCursorAxis"),E=C.useState("disableHoverablePopup"),N=C.useState("floatingRootContext"),M=C.useState("instantType"),O=C.useState("transitionStatus"),U=C.useState("adaptiveOrigin"),A=rm({anchor:i,positionMethod:s,floatingRootContext:N,mounted:R,side:l,sideOffset:p,align:d,alignOffset:u,collisionBoundary:f,collisionPadding:m,sticky:b,arrowPadding:h,disableAnchorTracking:v,keepMounted:w,collisionAvoidance:g,adaptiveOrigin:U}),L=Jm.useMemo(()=>({open:_,side:A.side,align:A.align,anchorHidden:A.anchorHidden,instant:k!=="none"?"tracking-cursor":M}),[_,A.side,A.align,A.anchorHidden,k,M]),I=sm(t,L,{styles:A.positionerStyles,transitionStatus:O,props:x,refs:[o,C.useStateSetter("positionerElement")],hidden:!R,inert:!_||k==="both"||E});return(0,_6.jsx)(Dv.Provider,{value:A,children:I})})});var C6,k6,E6=a(()=>{"use strict";"use client";C6=c(P(),1);Bi();_d();fe();_i();Me();im();Wo();ln();k6=C6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=gn(),{side:d,align:p}=bc(),u=l.useState("open"),f=l.useState("instantType"),m=l.useState("transitionStatus"),h=l.useState("popupProps"),b=l.useState("floatingRootContext"),v=l.useState("disabled"),g=l.useState("closeDelay");To({open:u,ref:l.context.popupRef,onComplete(){u&&l.context.onOpenChangeComplete?.(!0)}}),Ty(b,{enabled:!v,closeDelay:g});let y=l.useStateSetter("popupElement");return se("div",t,{state:{open:u,side:d,align:p,instant:f,transitionStatus:m},ref:[o,l.context.popupRef,y],props:[Ua,h,rc(m),s],stateAttributesMapping:Da})})});var T6,P6,I6=a(()=>{"use strict";"use client";T6=c(P(),1);_d();fe();Me();Bi();P6=T6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=gn(),{arrowRef:d,side:p,align:u,arrowUncentered:f,arrowStyles:m}=bc(),h=l.useState("open"),b=l.useState("instantType");return se("div",t,{state:{open:h,side:p,align:u,uncentered:f,instant:b},ref:[o,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:An})})});var N6,Lv,A6,M6=a(()=>{"use strict";"use client";N6=c(P(),1);Wo();Nv();Lv=c(S(),1),A6=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=N6.useMemo(()=>({open:o,close:n}),[o,n]);return(0,Lv.jsx)(Iv.Provider,{value:o,children:(0,Lv.jsx)(Gx,{delay:i,timeoutMs:r,children:t.children})})}});var O6,D6,L6=a(()=>{"use strict";"use client";O6=c(P(),1);Bi();_d();Me();zP();D6=O6.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=gn(),p=bc(),u=d.useState("instantType"),{children:f,state:m}=jP({store:d,side:p.side,children:s}),h={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:u};return se("div",t,{state:h,ref:o,props:[l,{children:f}],stateAttributesMapping:BP})})});function V6(){return new Sd}var Sd,F6=a(()=>{"use strict";Pv();Zu();Sd=class extends za{constructor(){super(c6(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Rt={};yt(Rt,{Arrow:()=>P6,Handle:()=>Sd,Popup:()=>k6,Portal:()=>w6,Positioner:()=>S6,Provider:()=>A6,Root:()=>p6,Trigger:()=>h6,Viewport:()=>D6,createHandle:()=>V6});var H6=a(()=>{"use strict";u6();b6();v6();R6();E6();I6();M6();L6();F6()});var B6=a(()=>{"use strict"});var Lke,Vke,Fke,Hke,Bke,j6=a(()=>{"use strict";fe();Lke=T.open,Vke=T.closed,Fke=T.anchorHidden,Hke=T.side,Bke=T.align});var zke,Uke,Wke,$ke,Gke,qke,z6=a(()=>{"use strict";fe();zke=T.open,Uke=T.closed,Wke=T.startingStyle,$ke=T.endingStyle,Gke=T.side,qke=T.align});var Kke,Xke,Zke,Jke,U6=a(()=>{"use strict";fe();Kke=T.open,Xke=T.closed,Zke=T.side,Jke=T.align});var W6=a(()=>{"use strict"});var $6=a(()=>{"use strict"});var Vn=a(()=>{"use strict";H6();Au();B6();j6();z6();U6();W6();$6()});function go(e){return se(e.defaultTagName??"div",e,e)}var G6=a(()=>{"use strict";Me()});var q6=a(()=>{"use strict";G6()});var mr=a(()=>{"use strict";bk();z2();GT();UC();Iw();oP();aP();pP();wP();lI();uI();Vi();xm();CI();un();e4();t4();Tm();sI();f4();wi();g4();E4();L4();B4();Z4();pN();xN();RN();pv();VN();mo();sM();mM();Ev();MM();qM();KM();ZM();i6();Vn();q6();});var Yr=Ze((qEe,Y6)=>{"use strict";Y6.exports=window.wp.compose});function Fv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&uK(document)),e.__wpStyleRuntime}function pK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Vv}]`))if(o.getAttribute(Vv)===t)return!0;return!1}function K6(e,t,o){if(!e.head)return;let n=Fv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(pK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Vv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function uK(e){let t=Fv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)K6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function fK(e,t){let o=Fv();o.styles.set(e,t);for(let n of o.documents.keys())K6(n,e,t)}var Vv,Hv,X6=a(()=>{"use strict";Vv="data-wp-hash";typeof process>"u",fK("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");Hv={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var Z6,Bv,jv,J6=a(()=>{"use strict";we();Z6=c(ye(),1);X6();Bv=c(S(),1),jv=(0,Z6.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,Bv.jsx)("svg",{className:G(Hv.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,Bv.jsx)("path",{className:Hv.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var zv=a(()=>{"use strict";J6()});function Wv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&gK(document)),e.__wpStyleRuntime}function mK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Uv}]`))if(o.getAttribute(Uv)===t)return!0;return!1}function Q6(e,t,o){if(!e.head)return;let n=Wv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(mK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Uv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function gK(e){let t=Wv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)Q6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function hK(e,t){let o=Wv();o.styles.set(e,t);for(let n of o.documents.keys())Q6(n,e,t)}var Uv,Oo,Qm=a(()=>{"use strict";Uv="data-wp-hash";typeof process>"u",hK("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Oo={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function Gv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&xK(document)),e.__wpStyleRuntime}function bK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${$v}]`))if(o.getAttribute($v)===t)return!0;return!1}function e9(e,t,o){if(!e.head)return;let n=Gv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(bK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute($v,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function xK(e){let t=Gv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)e9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function yK(e,t){let o=Gv();o.styles.set(e,t);for(let n of o.documents.keys())e9(n,e,t)}var $v,ji,Rd=a(()=>{"use strict";$v="data-wp-hash";typeof process>"u",yK("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");ji={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as wK}from"@wordpress/a11y";var eg,t9,tg,o9,n9=a(()=>{"use strict";Iw();we();eg=c(ye(),1),t9=c($e(),1);zv();Qm();Lr();Rd();er();tg=c(S(),1),o9=(0,eg.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,t9.__)("Loading"),children:p,...u},f){let m=G(Ht.button,co["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Oo.button,Oo[`is-${t}`],Oo[`is-${o}`],Oo[`is-${n}`],l&&Oo["is-loading"],r);return(0,eg.useEffect)(()=>{l&&d&&wK(d)},[l,d]),(0,tg.jsxs)(Pw,{ref:f,className:m,focusableWhenDisabled:i,disabled:s??l,...u,children:[p,l&&o!=="unstyled"&&(0,tg.jsx)(jv,{className:Oo.spinner})]})})});var ie=Ze((p5e,r9)=>{"use strict";r9.exports=window.wp.primitives});var i9,s9,a9,qe,c9=a(()=>{"use strict";i9=c(ye(),1),s9=c(ie(),1),a9=c(S(),1),qe=(0,i9.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,a9.jsx)(s9.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var zi=a(()=>{"use strict";c9()});var l9,d9,Cd,qv=a(()=>{"use strict";we();l9=c(ye(),1);zi();Qm();d9=c(S(),1),Cd=(0,l9.forwardRef)(function({className:t,icon:o,...n},r){return(0,d9.jsx)(qe,{ref:r,icon:o,className:G(Oo.icon,t),size:24,...n})})});var ho,Yv=a(()=>{"use strict";n9();qv();Cd.displayName="Button.Icon";ho=Object.assign(o9,{Icon:Cd})});var og,Kv,kd,p9=a(()=>{"use strict";og=c(ie(),1),Kv=c(S(),1),kd=(0,Kv.jsx)(og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Kv.jsx)(og.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var ng,Xv,xc,u9=a(()=>{"use strict";ng=c(ie(),1),Xv=c(S(),1),xc=(0,Xv.jsx)(ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Xv.jsx)(ng.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var rg,Zv,Ed,f9=a(()=>{"use strict";rg=c(ie(),1),Zv=c(S(),1),Ed=(0,Zv.jsx)(rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Zv.jsx)(rg.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var ig,Jv,Qv,m9=a(()=>{"use strict";ig=c(ie(),1),Jv=c(S(),1),Qv=(0,Jv.jsx)(ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Jv.jsx)(ig.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var sg,e0,yc,g9=a(()=>{"use strict";sg=c(ie(),1),e0=c(S(),1),yc=(0,e0.jsx)(sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e0.jsx)(sg.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Td,Pd,Id,h9=a(()=>{"use strict";Td=c(ie(),1),Pd=c(S(),1),Id=(0,Pd.jsxs)(Td.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Pd.jsx)(Td.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Pd.jsx)(Td.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var ag,t0,o0,b9=a(()=>{"use strict";ag=c(ie(),1),t0=c(S(),1),o0=(0,t0.jsx)(ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t0.jsx)(ag.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var cg,n0,Ui,x9=a(()=>{"use strict";cg=c(ie(),1),n0=c(S(),1),Ui=(0,n0.jsx)(cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n0.jsx)(cg.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Nd,Ad,r0,y9=a(()=>{"use strict";Nd=c(ie(),1),Ad=c(S(),1),r0=(0,Ad.jsxs)(Nd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ad.jsx)(Nd.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Ad.jsx)(Nd.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var Us,Ws,lg,w9=a(()=>{"use strict";Us=c(ie(),1),Ws=c(S(),1),lg=(0,Ws.jsxs)(Us.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ws.jsx)(Us.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,Ws.jsx)(Us.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,Ws.jsx)(Us.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,Ws.jsx)(Us.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var dg,i0,s0,v9=a(()=>{"use strict";dg=c(ie(),1),i0=c(S(),1),s0=(0,i0.jsx)(dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i0.jsx)(dg.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var pg,a0,Wi,_9=a(()=>{"use strict";pg=c(ie(),1),a0=c(S(),1),Wi=(0,a0.jsx)(pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a0.jsx)(pg.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var ug,c0,Md,S9=a(()=>{"use strict";ug=c(ie(),1),c0=c(S(),1),Md=(0,c0.jsx)(ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c0.jsx)(ug.Path,{d:"M7 12L10 15L17 8"})})});var fg,l0,d0,R9=a(()=>{"use strict";fg=c(ie(),1),l0=c(S(),1),d0=(0,l0.jsx)(fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l0.jsx)(fg.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var mg,p0,$s,C9=a(()=>{"use strict";mg=c(ie(),1),p0=c(S(),1),$s=(0,p0.jsx)(mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p0.jsx)(mg.Path,{d:"M7 11L12 15L17 11"})})});var gg,u0,f0,k9=a(()=>{"use strict";gg=c(ie(),1),u0=c(S(),1),f0=(0,u0.jsx)(gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u0.jsx)(gg.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var hg,m0,Gs,E9=a(()=>{"use strict";hg=c(ie(),1),m0=c(S(),1),Gs=(0,m0.jsx)(hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m0.jsx)(hg.Path,{d:"M14 6.5L9 12L14 17.5"})})});var bg,g0,h0,T9=a(()=>{"use strict";bg=c(ie(),1),g0=c(S(),1),h0=(0,g0.jsx)(bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g0.jsx)(bg.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var xg,b0,Od,P9=a(()=>{"use strict";xg=c(ie(),1),b0=c(S(),1),Od=(0,b0.jsx)(xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b0.jsx)(xg.Path,{d:"M10 6.5L15 12L10 17.5"})})});var yg,x0,y0,I9=a(()=>{"use strict";yg=c(ie(),1),x0=c(S(),1),y0=(0,x0.jsx)(yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x0.jsx)(yg.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var wg,w0,v0,N9=a(()=>{"use strict";wg=c(ie(),1),w0=c(S(),1),v0=(0,w0.jsx)(wg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w0.jsx)(wg.Path,{d:"M5 19L19 5M19 19L5 5"})})});var vg,_0,S0,A9=a(()=>{"use strict";vg=c(ie(),1),_0=c(S(),1),S0=(0,_0.jsx)(vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_0.jsx)(vg.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var _g,R0,Sg,M9=a(()=>{"use strict";_g=c(ie(),1),R0=c(S(),1),Sg=(0,R0.jsx)(_g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R0.jsx)(_g.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var wc,vc,C0,O9=a(()=>{"use strict";wc=c(ie(),1),vc=c(S(),1),C0=(0,vc.jsxs)(wc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,vc.jsx)(wc.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,vc.jsx)(wc.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,vc.jsx)(wc.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var Rg,k0,Kr,D9=a(()=>{"use strict";Rg=c(ie(),1),k0=c(S(),1),Kr=(0,k0.jsx)(Rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,k0.jsx)(Rg.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Dd,Ld,Vd,L9=a(()=>{"use strict";Dd=c(ie(),1),Ld=c(S(),1),Vd=(0,Ld.jsxs)(Dd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ld.jsx)(Dd.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Ld.jsx)(Dd.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var Cg,E0,kg,V9=a(()=>{"use strict";Cg=c(ie(),1),E0=c(S(),1),kg=(0,E0.jsx)(Cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E0.jsx)(Cg.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Eg,T0,P0,F9=a(()=>{"use strict";Eg=c(ie(),1),T0=c(S(),1),P0=(0,T0.jsx)(Eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T0.jsx)(Eg.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Tg,I0,N0,H9=a(()=>{"use strict";Tg=c(ie(),1),I0=c(S(),1),N0=(0,I0.jsx)(Tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,I0.jsx)(Tg.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Fd,Hd,Pg,B9=a(()=>{"use strict";Fd=c(ie(),1),Hd=c(S(),1),Pg=(0,Hd.jsxs)(Fd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hd.jsx)(Fd.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Hd.jsx)(Fd.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Ig,A0,M0,j9=a(()=>{"use strict";Ig=c(ie(),1),A0=c(S(),1),M0=(0,A0.jsx)(Ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,A0.jsx)(Ig.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Ng,O0,Xr,z9=a(()=>{"use strict";Ng=c(ie(),1),O0=c(S(),1),Xr=(0,O0.jsx)(Ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,O0.jsx)(Ng.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Ag,D0,_c,U9=a(()=>{"use strict";Ag=c(ie(),1),D0=c(S(),1),_c=(0,D0.jsx)(Ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,D0.jsx)(Ag.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Bd,jd,L0,W9=a(()=>{"use strict";Bd=c(ie(),1),jd=c(S(),1),L0=(0,jd.jsxs)(Bd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,jd.jsx)(Bd.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,jd.jsx)(Bd.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var zd,Ud,Wd,$9=a(()=>{"use strict";zd=c(ie(),1),Ud=c(S(),1),Wd=(0,Ud.jsxs)(zd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ud.jsx)(zd.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Ud.jsx)(zd.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Mg,V0,Sc,G9=a(()=>{"use strict";Mg=c(ie(),1),V0=c(S(),1),Sc=(0,V0.jsx)(Mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,V0.jsx)(Mg.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Og,F0,qs,q9=a(()=>{"use strict";Og=c(ie(),1),F0=c(S(),1),qs=(0,F0.jsx)(Og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,F0.jsx)(Og.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Dg,H0,B0,Y9=a(()=>{"use strict";Dg=c(ie(),1),H0=c(S(),1),B0=(0,H0.jsx)(Dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,H0.jsx)(Dg.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Lg,j0,z0,K9=a(()=>{"use strict";Lg=c(ie(),1),j0=c(S(),1),z0=(0,j0.jsx)(Lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,j0.jsx)(Lg.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Vg,U0,W0,X9=a(()=>{"use strict";Vg=c(ie(),1),U0=c(S(),1),W0=(0,U0.jsx)(Vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,U0.jsx)(Vg.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Fg,$0,Hg,Z9=a(()=>{"use strict";Fg=c(ie(),1),$0=c(S(),1),Hg=(0,$0.jsx)(Fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$0.jsx)(Fg.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Bg,G0,q0,J9=a(()=>{"use strict";Bg=c(ie(),1),G0=c(S(),1),q0=(0,G0.jsx)(Bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,G0.jsx)(Bg.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var $d,Gd,jg,Q9=a(()=>{"use strict";$d=c(ie(),1),Gd=c(S(),1),jg=(0,Gd.jsxs)($d.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Gd.jsx)($d.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Gd.jsx)($d.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var zg,Y0,K0,eO=a(()=>{"use strict";zg=c(ie(),1),Y0=c(S(),1),K0=(0,Y0.jsx)(zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Y0.jsx)(zg.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Ug,X0,Wg,tO=a(()=>{"use strict";Ug=c(ie(),1),X0=c(S(),1),Wg=(0,X0.jsx)(Ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,X0.jsx)(Ug.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var qd,Yd,$g,oO=a(()=>{"use strict";qd=c(ie(),1),Yd=c(S(),1),$g=(0,Yd.jsxs)(qd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Yd.jsx)(qd.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Yd.jsx)(qd.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Gg,Z0,Rc,nO=a(()=>{"use strict";Gg=c(ie(),1),Z0=c(S(),1),Rc=(0,Z0.jsx)(Gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Z0.jsx)(Gg.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Kd,Xd,qg,rO=a(()=>{"use strict";Kd=c(ie(),1),Xd=c(S(),1),qg=(0,Xd.jsxs)(Kd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Xd.jsx)(Kd.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,Xd.jsx)(Kd.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var Zd,Jd,Cc,iO=a(()=>{"use strict";Zd=c(ie(),1),Jd=c(S(),1),Cc=(0,Jd.jsxs)(Zd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Jd.jsx)(Zd.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,Jd.jsx)(Zd.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Yg,J0,$i,sO=a(()=>{"use strict";Yg=c(ie(),1),J0=c(S(),1),$i=(0,J0.jsx)(Yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,J0.jsx)(Yg.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Kg,Q0,e1,aO=a(()=>{"use strict";Kg=c(ie(),1),Q0=c(S(),1),e1=(0,Q0.jsx)(Kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q0.jsx)(Kg.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Xg,t1,o1,cO=a(()=>{"use strict";Xg=c(ie(),1),t1=c(S(),1),o1=(0,t1.jsx)(Xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t1.jsx)(Xg.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Zg,n1,kc,lO=a(()=>{"use strict";Zg=c(ie(),1),n1=c(S(),1),kc=(0,n1.jsx)(Zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n1.jsx)(Zg.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var Qd,ep,r1,dO=a(()=>{"use strict";Qd=c(ie(),1),ep=c(S(),1),r1=(0,ep.jsxs)(Qd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ep.jsx)(Qd.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,ep.jsx)(Qd.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Jg,i1,s1,pO=a(()=>{"use strict";Jg=c(ie(),1),i1=c(S(),1),s1=(0,i1.jsx)(Jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i1.jsx)(Jg.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Qg,a1,eh,uO=a(()=>{"use strict";Qg=c(ie(),1),a1=c(S(),1),eh=(0,a1.jsx)(Qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a1.jsx)(Qg.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var th,c1,Ec,fO=a(()=>{"use strict";th=c(ie(),1),c1=c(S(),1),Ec=(0,c1.jsx)(th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c1.jsx)(th.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var oh,l1,nh,mO=a(()=>{"use strict";oh=c(ie(),1),l1=c(S(),1),nh=(0,l1.jsx)(oh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l1.jsx)(oh.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var rh,d1,Ys,gO=a(()=>{"use strict";rh=c(ie(),1),d1=c(S(),1),Ys=(0,d1.jsx)(rh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d1.jsx)(rh.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var ih,p1,Zr,hO=a(()=>{"use strict";ih=c(ie(),1),p1=c(S(),1),Zr=(0,p1.jsx)(ih.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p1.jsx)(ih.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var sh,u1,Tc,bO=a(()=>{"use strict";sh=c(ie(),1),u1=c(S(),1),Tc=(0,u1.jsx)(sh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u1.jsx)(sh.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var ah,f1,ch,xO=a(()=>{"use strict";ah=c(ie(),1),f1=c(S(),1),ch=(0,f1.jsx)(ah.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f1.jsx)(ah.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var lh,m1,g1,yO=a(()=>{"use strict";lh=c(ie(),1),m1=c(S(),1),g1=(0,m1.jsx)(lh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m1.jsx)(lh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var dh,h1,Ks,wO=a(()=>{"use strict";dh=c(ie(),1),h1=c(S(),1),Ks=(0,h1.jsx)(dh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h1.jsx)(dh.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var tp,op,Pc,vO=a(()=>{"use strict";tp=c(ie(),1),op=c(S(),1),Pc=(0,op.jsxs)(tp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,op.jsx)(tp.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,op.jsx)(tp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var np,rp,ph,_O=a(()=>{"use strict";np=c(ie(),1),rp=c(S(),1),ph=(0,rp.jsxs)(np.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rp.jsx)(np.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,rp.jsx)(np.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var uh,b1,ip,SO=a(()=>{"use strict";uh=c(ie(),1),b1=c(S(),1),ip=(0,b1.jsx)(uh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b1.jsx)(uh.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var sp,ap,x1,RO=a(()=>{"use strict";sp=c(ie(),1),ap=c(S(),1),x1=(0,ap.jsxs)(sp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ap.jsx)(sp.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,ap.jsx)(sp.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var cp,lp,fh,CO=a(()=>{"use strict";cp=c(ie(),1),lp=c(S(),1),fh=(0,lp.jsxs)(cp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,lp.jsx)(cp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,lp.jsx)(cp.Path,{d:"M15 15L11.75 12.25V8"})]})});var mh,y1,Gi,kO=a(()=>{"use strict";mh=c(ie(),1),y1=c(S(),1),Gi=(0,y1.jsx)(mh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y1.jsx)(mh.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var gh,w1,v1,EO=a(()=>{"use strict";gh=c(ie(),1),w1=c(S(),1),v1=(0,w1.jsx)(gh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w1.jsx)(gh.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var dp,pp,_1,TO=a(()=>{"use strict";dp=c(ie(),1),pp=c(S(),1),_1=(0,pp.jsxs)(dp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pp.jsx)(dp.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,pp.jsx)(dp.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var hh,S1,R1,PO=a(()=>{"use strict";hh=c(ie(),1),S1=c(S(),1),R1=(0,S1.jsx)(hh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S1.jsx)(hh.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Ic,Nc,Ac,IO=a(()=>{"use strict";Ic=c(ie(),1),Nc=c(S(),1),Ac=(0,Nc.jsxs)(Ic.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Nc.jsx)(Ic.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Nc.jsx)(Ic.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Nc.jsx)(Ic.Path,{d:"M5 19.25H12"})]})});var bh,C1,up,NO=a(()=>{"use strict";bh=c(ie(),1),C1=c(S(),1),up=(0,C1.jsx)(bh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,C1.jsx)(bh.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var AO=a(()=>{"use strict";p9();u9();f9();m9();g9();h9();b9();x9();y9();w9();v9();_9();S9();R9();C9();k9();E9();T9();P9();I9();N9();A9();M9();O9();D9();L9();V9();F9();H9();B9();j9();z9();U9();W9();$9();G9();q9();Y9();K9();X9();Z9();J9();Q9();eO();tO();oO();nO();rO();iO();sO();aO();cO();lO();dO();pO();uO();fO();mO();gO();hO();bO();xO();yO();wO();vO();_O();SO();RO();CO();kO();EO();TO();PO();IO();NO()});var et=a(()=>{"use strict";AO()});function E1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_K(document)),e.__wpStyleRuntime}function vK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${k1}]`))if(o.getAttribute(k1)===t)return!0;return!1}function MO(e,t,o){if(!e.head)return;let n=E1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(vK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(k1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function _K(e){let t=E1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)MO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function SK(e,t){let o=E1();o.styles.set(e,t);for(let n of o.documents.keys())MO(n,e,t)}var k1,OO,DO=a(()=>{"use strict";k1="data-wp-hash";typeof process>"u",SK("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");OO={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var LO,Xs,VO=a(()=>{"use strict";mr();LO=c(ye(),1);DO();Xs=(0,LO.forwardRef)(function({render:t,...o},n){return go({render:t,ref:n,props:ot({className:OO["visually-hidden"]},o,{"data-visually-hidden":""})})})});var fp=a(()=>{"use strict";VO()});function FO({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,mp.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var mp,yh,xh,HO,BO,jO=a(()=>{"use strict";mp=c(ye(),1),yh=c($e(),1);fp();xh=c(S(),1);HO=(0,mp.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,xh.jsx)(Xs,{id:t,"aria-hidden":"true",render:(0,xh.jsx)("span",{ref:n}),children:(0,yh.sprintf)((0,yh.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),BO=(0,mp.forwardRef)(function({className:t,shortcut:o},n){return(0,xh.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function zO(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=Yo.Children.toArray(e),s=(0,Yo.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,Yo.isValidElement)(d)&&d.type===o);if(RK&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function T1(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,Yo.useId)(),s=(0,Yo.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=zO(e,t),u=d?p??i:void 0,f=l.map((y,x)=>y??`${s}-${x}`),m=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...f])).join(" "),h=0,{Label:b,Description:v,descriptionValidationToken:g}=t;return{contentChildren:Yo.Children.map(e,y=>{if(!(0,Yo.isValidElement)(y))return y;if(y.type===b)return y.props.id===u?y:(0,Yo.cloneElement)(y,{id:u});if(y.type!==v)return y;let x=f[h++];return!g&&y.props.id===x?y:(0,Yo.cloneElement)(y,{id:x,...g&&{validationToken:g}})}),resolvedLabelId:u,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:u)}}}var Yo,RK,UO=a(()=>{"use strict";Yo=c(ye(),1),RK=!1});var WO=a(()=>{"use strict";UO()});function I1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kK(document)),e.__wpStyleRuntime}function CK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${P1}]`))if(o.getAttribute(P1)===t)return!0;return!1}function $O(e,t,o){if(!e.head)return;let n=I1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(CK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(P1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function kK(e){let t=I1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)$O(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function EK(e,t){let o=I1();o.styles.set(e,t);for(let n of o.documents.keys())$O(n,e,t)}var P1,N1,GO=a(()=>{"use strict";P1="data-wp-hash";typeof process>"u",EK("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');N1={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var qO,Jr,YO=a(()=>{"use strict";mr();we();qO=c(ye(),1);GO();er();Jr=(0,qO.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return go({render:o,defaultTagName:"span",ref:i,props:ot(r,{className:G(N1.text,Ht.heading,Ht.p,N1[t],n)})})})});var Mc=a(()=>{"use strict";YO()});function Oc(e,t,o){return(0,KO.cloneElement)(e??t,{children:o})}var KO,A1=a(()=>{"use strict";KO=c(ye(),1)});function O1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&PK(document)),e.__wpStyleRuntime}function TK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${M1}]`))if(o.getAttribute(M1)===t)return!0;return!1}function XO(e,t,o){if(!e.head)return;let n=O1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(TK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(M1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function PK(e){let t=O1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)XO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function IK(e,t){let o=O1();o.styles.set(e,t);for(let n of o.documents.keys())XO(n,e,t)}var M1,rt,gr=a(()=>{"use strict";M1="data-wp-hash";typeof process>"u",IK("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');rt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function ZO(e="anchor"){switch(e){case"available":return rt["is-width-available"];case"content":return rt["is-width-content"];case"lg":return rt["is-width-lg"];case"md":return rt["is-width-md"];case"sm":return rt["is-width-sm"];case"anchor":return rt["is-width-anchor"];default:return!1}}var JO=a(()=>{"use strict";gr()});function L1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&AK(document)),e.__wpStyleRuntime}function NK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${D1}]`))if(o.getAttribute(D1)===t)return!0;return!1}function QO(e,t,o){if(!e.head)return;let n=L1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(NK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(D1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function AK(e){let t=L1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)QO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function MK(e,t){let o=L1();o.styles.set(e,t);for(let n of o.documents.keys())QO(n,e,t)}var D1,V1,e8=a(()=>{"use strict";D1="data-wp-hash";typeof process>"u",MK("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");V1={slot:"_9e7887c25dedb459__slot"}});function OK(){return typeof document>"u"?null:document}function DK(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function F1(e){return e.setAttribute("aria-hidden","false"),e}function LK(e){let t=e.createElement("div");return t.setAttribute(t8,""),V1.slot&&t.classList.add(V1.slot),e.body.appendChild(t),t}function wh(){if(typeof window>"u"||!DK()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=OK();if(!e||!e.body)return;if(hr&&hr.ownerDocument===e&&hr.isConnected)return F1(hr);let t=e.querySelector(`[${t8}]`);return t instanceof HTMLDivElement?(hr=F1(t),hr):(hr?.isConnected&&hr.remove(),hr=F1(LK(e)),hr)}var t8,hr,H1=a(()=>{"use strict";e8();t8="data-wp-compat-overlay-slot";hr=null});var o8,n8=a(()=>{"use strict";o8={align:"start",sideOffset:8,collisionPadding:12}});function vh({children:e}){return(0,i8.jsx)(bm,{direction:(0,r8.isRTL)()?"rtl":"ltr",children:e})}var r8,i8,B1=a(()=>{"use strict";xm();r8=c($e(),1),i8=c(S(),1)});function s8({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,Dc.useRef)(null),i=e??r,[s,l]=(0,Dc.useState)(t??!1),d=n??s;return(0,Dc.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,u){o?.(p,u),u.isCanceled||l(p)}}}var Dc,a8=a(()=>{"use strict";Dc=c(ye(),1)});var c8,l8,d8,p8=a(()=>{"use strict";Vn();c8=c(ye(),1);H1();l8=c(S(),1),d8=(0,c8.forwardRef)(function({container:t,...o},n){return(0,l8.jsx)(Rt.Portal,{container:t===void 0?wh():t,...o,ref:n})})});function z1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&FK(document)),e.__wpStyleRuntime}function VK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${j1}]`))if(o.getAttribute(j1)===t)return!0;return!1}function u8(e,t,o){if(!e.head)return;let n=z1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(VK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(j1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function FK(e){let t=z1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)u8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function HK(e,t){let o=z1();o.styles.set(e,t);for(let n of o.documents.keys())u8(n,e,t)}var j1,_h,U1=a(()=>{"use strict";j1="data-wp-hash";typeof process>"u",HK("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');_h={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var f8,m8,g8,h8=a(()=>{"use strict";we();Vn();f8=c(ye(),1);Lr();U1();m8=c(S(),1),g8=(0,f8.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,m8.jsx)(Rt.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:G(co["box-sizing"],_h.positioner,o)})})});var b8,Sh,W1,x8=a(()=>{"use strict";we();Vn();b8=c(ye(),1);p8();h8();A1();U1();Sh=c(S(),1),W1=(0,b8.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,Sh.jsx)(Rt.Popup,{ref:s,className:G(_h.popup,r),...i,children:n}),d=Oc(o,(0,Sh.jsx)(g8,{}),l);return Oc(t,(0,Sh.jsx)(d8,{}),d)})});var y8,w8,$1,v8=a(()=>{"use strict";Vn();y8=c(ye(),1),w8=c(S(),1),$1=(0,y8.forwardRef)(function(t,o){return(0,w8.jsx)(Rt.Trigger,{ref:o,...t})})});function q1(e){return(0,G1.jsx)(vh,{children:(0,G1.jsx)(Rt.Root,{...e})})}var G1,_8=a(()=>{"use strict";Vn();B1();G1=c(S(),1)});var S8=a(()=>{"use strict";x8();v8();_8()});function K1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&zK(document)),e.__wpStyleRuntime}function jK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Y1}]`))if(o.getAttribute(Y1)===t)return!0;return!1}function R8(e,t,o){if(!e.head)return;let n=K1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(jK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Y1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function zK(e){let t=K1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)R8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function UK(e,t){let o=K1();o.styles.set(e,t);for(let n of o.documents.keys())R8(n,e,t)}var Y1,Zs,C8=a(()=>{"use strict";Y1="data-wp-hash";typeof process>"u",UK("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Zs={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var k8,E8,Js,gp,T8=a(()=>{"use strict";mr();we();k8=c(ye(),1),E8=c($e(),1);Lr();Rd();C8();er();Js=c(S(),1),gp=(0,k8.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let u=r||/^_blank$/i.test(i??"");return go({render:s,defaultTagName:"a",ref:p,props:ot(d,{className:G(Ht.a,co["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Zs.link,o!=="unstyled"&&u&&Zs["link-with-icon"],o!=="unstyled"&&Zs[`is-${n}`],o==="unstyled"&&Zs["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,Js.jsxs)(Js.Fragment,{children:[u&&o!=="unstyled"?(0,Js.jsx)("span",{className:Zs["link-contents"],children:t}):t,u&&(0,Js.jsx)("span",{className:Zs["link-icon"],role:"img","aria-label":(0,E8.__)("(opens in a new tab)")})]})})})})});var X1=a(()=>{"use strict";T8()});function J1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$K(document)),e.__wpStyleRuntime}function WK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Z1}]`))if(o.getAttribute(Z1)===t)return!0;return!1}function P8(e,t,o){if(!e.head)return;let n=J1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(WK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Z1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function $K(e){let t=J1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)P8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function GK(e,t){let o=J1();o.styles.set(e,t);for(let n of o.documents.keys())P8(n,e,t)}var Z1,I8,N8=a(()=>{"use strict";Z1="data-wp-hash";typeof process>"u",GK("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");I8={stack:"_8e8e79c1a2eec43b__stack"}});var A8,qK,hn,M8=a(()=>{"use strict";mr();A8=c(ye(),1);N8();qK={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},hn=(0,A8.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&qK[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return go({render:s,ref:d,props:ot(l,{style:p,className:I8.stack})})})});var Rh=a(()=>{"use strict";M8()});function e_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&KK(document)),e.__wpStyleRuntime}function YK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Q1}]`))if(o.getAttribute(Q1)===t)return!0;return!1}function O8(e,t,o){if(!e.head)return;let n=e_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(YK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Q1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function KK(e){let t=e_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)O8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function XK(e,t){let o=e_();o.styles.set(e,t);for(let n of o.documents.keys())O8(n,e,t)}var Q1,t_,D8=a(()=>{"use strict";Q1="data-wp-hash";typeof process>"u",XK("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");t_={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var L8,bn,Ue,V8=a(()=>{"use strict";we();L8=c(ye(),1);Yv();zi();S8();jO();D8();bn=c(S(),1),Ue=(0,L8.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":u,"aria-keyshortcuts":f,...m},h){let b=G(t_["icon-button"],o),{descriptionId:v,targetProps:g}=FO({"aria-describedby":u,"aria-keyshortcuts":f,shortcut:d});return(0,bn.jsxs)(q1,{children:[(0,bn.jsxs)($1,{ref:h,...g,disabled:r&&!i,render:(0,bn.jsx)(ho,{...m,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,bn.jsx)(qe,{icon:s,size:24,className:t_.icon}),d&&v&&(0,bn.jsx)(HO,{descriptionId:v,shortcut:d})]}),(0,bn.jsxs)(W1,{positioner:p,children:[t,d&&(0,bn.jsxs)(bn.Fragment,{children:[" ",(0,bn.jsx)(BO,{shortcut:d})]})]})]})})});var o_=a(()=>{"use strict";V8()});function r_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&JK(document)),e.__wpStyleRuntime}function ZK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${n_}]`))if(o.getAttribute(n_)===t)return!0;return!1}function F8(e,t,o){if(!e.head)return;let n=r_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(ZK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(n_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function JK(e){let t=r_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)F8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function QK(e,t){let o=r_();o.styles.set(e,t);for(let n of o.documents.keys())F8(n,e,t)}var n_,H8,B8=a(()=>{"use strict";n_="data-wp-hash";typeof process>"u",QK("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");H8={"button-link":"_536f317cc24e88ad__button-link"}});var j8,z8,U8,W8=a(()=>{"use strict";we();j8=c(ye(),1);X1();Qm();B8();z8=c(S(),1),U8=(0,j8.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,z8.jsx)(gp,{ref:l,variant:"unstyled",className:G(H8["button-link"],o!=="unstyled"&&Oo.button,Oo[`is-${t}`],Oo[`is-${o}`],Oo[`is-${n}`],r),...s,children:i})})});var $8,G8,i_,q8=a(()=>{"use strict";$8=c(ye(),1);qv();G8=c(S(),1),i_=(0,$8.forwardRef)(function(t,o){return(0,G8.jsx)(Cd,{ref:o,...t})})});var YIe,Y8=a(()=>{"use strict";W8();q8();i_.displayName="ButtonLink.Icon";YIe=Object.assign(U8,{Icon:i_})});function a_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&tX(document)),e.__wpStyleRuntime}function eX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${s_}]`))if(o.getAttribute(s_)===t)return!0;return!1}function K8(e,t,o){if(!e.head)return;let n=a_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(eX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(s_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function tX(e){let t=a_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)K8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function oX(e,t){let o=a_();o.styles.set(e,t);for(let n of o.documents.keys())K8(n,e,t)}var s_,Lc,X8=a(()=>{"use strict";s_="data-wp-hash";typeof process>"u",oX("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Lc={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var Z8,Qs,c_,J8=a(()=>{"use strict";we();Z8=c(ye(),1);et();X8();Mc();zi();er();Qs=c(S(),1),c_=(0,Z8.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,Qs.jsxs)(Jr,{ref:l,className:G(Lc.badge,Lc[`is-${t}-intent`],o),...s,render:r?(0,Qs.jsx)(r.popover.Trigger,{className:G(Lc["infotip-trigger"],Ht.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,Qs.jsx)("span",{className:Lc.label,children:n}),r&&(0,Qs.jsx)(qe,{icon:Wd,size:16,"aria-hidden":"true",className:Lc["infotip-icon"]})]});return r?(0,Qs.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var Q8=a(()=>{"use strict";J8()});var e7=a(()=>{"use strict"});function d_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&rX(document)),e.__wpStyleRuntime}function nX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${l_}]`))if(o.getAttribute(l_)===t)return!0;return!1}function t7(e,t,o){if(!e.head)return;let n=d_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(nX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(l_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function rX(e){let t=d_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)t7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function iX(e,t){let o=d_();o.styles.set(e,t);for(let n of o.documents.keys())t7(n,e,t)}var l_,p_,o7=a(()=>{"use strict";l_="data-wp-hash";typeof process>"u",iX("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");p_={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function f_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&aX(document)),e.__wpStyleRuntime}function sX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${u_}]`))if(o.getAttribute(u_)===t)return!0;return!1}function n7(e,t,o){if(!e.head)return;let n=f_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(sX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(u_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function aX(e){let t=f_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)n7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function cX(e,t){let o=f_();o.styles.set(e,t);for(let n of o.documents.keys())n7(n,e,t)}var u_,br,m_=a(()=>{"use strict";u_="data-wp-hash";typeof process>"u",cX("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');br={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var hp,bp,r7,i7=a(()=>{"use strict";we();hp=c(ye(),1);er();Lr();m_();bp=c(S(),1),r7=(0,hp.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,bp.jsxs)("div",{ref:p,className:G(Ht.div,co["box-sizing"],br["input-layout"],br[`is-size-${r}`],n&&br["is-disabled"],i&&br["is-borderless"],t),...d,children:[hp.Children.count(s)>0&&(0,bp.jsx)("div",{className:br["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,hp.Children.count(l)>0&&(0,bp.jsx)("div",{className:br["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var s7,a7,g_,c7=a(()=>{"use strict";we();s7=c(ye(),1);m_();a7=c(S(),1),g_=(0,s7.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,a7.jsx)("div",{ref:r,className:G(br["input-layout-slot"],br[`is-padding-${t}`],o),...n})});g_.displayName="InputLayout.Slot"});var Fn,Vc=a(()=>{"use strict";i7();c7();Fn=Object.assign(r7,{Slot:g_})});function l7(e){return e==null?"":String(e)}function d7(e){let{type:t,value:o,defaultValue:n,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,l=s&&o===void 0,d=(0,Fc.useRef)(null),[p,u]=(0,Fc.useState)(()=>l7(n));(0,Fc.useEffect)(()=>{let h=d.current;if(!l||!h)return;u(h.value);let b=g=>{g.target===h.form&&setTimeout(()=>u(h.value))},{ownerDocument:v}=h;return v.addEventListener("reset",b),()=>v.removeEventListener("reset",b)},[l]);let f=(h,b)=>{l&&u(h),i?.(h,b)},m=l?p:l7(o);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:f}}var Fc,p7=a(()=>{"use strict";Fc=c(ye(),1)});var u7,f7,h_,qi,m7=a(()=>{"use strict";Tm();we();u7=c(Yr(),1),f7=c(ye(),1);er();Rd();o7();Vc();p7();h_=c(S(),1),qi=(0,f7.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,"aria-valuetext":s,onValueChange:l,...d},p){let{ref:u,...f}=d7({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:l}),m=(0,u7.useMergeRefs)([p,u]);return(0,h_.jsx)(Fn,{className:G(p_.layout,ji["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:d.disabled,prefix:n,suffix:r,children:(0,h_.jsx)(gd,{ref:m,className:G(Ht.input,p_.input),...f,...d})})})});var Ch=a(()=>{"use strict";m7()});function x_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dX(document)),e.__wpStyleRuntime}function lX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${b_}]`))if(o.getAttribute(b_)===t)return!0;return!1}function g7(e,t,o){if(!e.head)return;let n=x_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(lX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(b_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function dX(e){let t=x_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)g7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function pX(e,t){let o=x_();o.styles.set(e,t);for(let n of o.documents.keys())g7(n,e,t)}var b_,h7,b7=a(()=>{"use strict";b_="data-wp-hash";typeof process>"u",pX("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");h7={"search-icon":"c77daded24059704__search-icon"}});function w_(){return(0,y_.jsx)(Fn.Slot,{padding:"minimal",children:(0,y_.jsx)(qe,{icon:Ys,className:h7["search-icon"]})})}var y_,x7=a(()=>{"use strict";et();zi();Vc();b7();y_=c(S(),1)});var y7=a(()=>{"use strict";x7()});function __(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fX(document)),e.__wpStyleRuntime}function uX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${v_}]`))if(o.getAttribute(v_)===t)return!0;return!1}function w7(e,t,o){if(!e.head)return;let n=__(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(uX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(v_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function fX(e){let t=__();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)w7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function mX(e,t){let o=__();o.styles.set(e,t);for(let n of o.documents.keys())w7(n,e,t)}var v_,ea,v7=a(()=>{"use strict";v_="data-wp-hash";typeof process>"u",mX("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");ea={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var _7,S_,gX,S7,R7=a(()=>{"use strict";we();un();_7=c(ye(),1);Lr();Rh();S_=c(S(),1),gX=e=>(0,S_.jsx)(hn,{...e,direction:"column",gap:"sm"}),S7=(0,_7.forwardRef)(function({className:t,render:o=gX,...n},r){return(0,S_.jsx)(St.Root,{ref:r,className:G(co["box-sizing"],t),render:o,...n})})});var C7,k7,E7,T7=a(()=>{"use strict";un();C7=c(ye(),1),k7=c(S(),1),E7=(0,C7.forwardRef)(function(t,o){return(0,k7.jsx)(St.Item,{ref:o,...t})})});function C_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bX(document)),e.__wpStyleRuntime}function hX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${R_}]`))if(o.getAttribute(R_)===t)return!0;return!1}function P7(e,t,o){if(!e.head)return;let n=C_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(hX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(R_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function bX(e){let t=C_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)P7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function xX(e,t){let o=C_();o.styles.set(e,t);for(let n of o.documents.keys())P7(n,e,t)}var R_,xr,xp=a(()=>{"use strict";R_="data-wp-hash";typeof process>"u",xX("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');xr={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var I7,k_,N7,A7=a(()=>{"use strict";we();un();I7=c(ye(),1);xp();fp();k_=c(S(),1),N7=(0,I7.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,k_.jsx)(St.Label,{ref:i,className:G(xr.label,n&&xr[`is-${n}`],t),...r});return o?(0,k_.jsx)(Xs,{render:s}):s})});var M7,O7,D7,L7=a(()=>{"use strict";we();un();M7=c(ye(),1);er();xp();O7=c(S(),1),D7=(0,M7.forwardRef)(function({className:t,...o},n){return(0,O7.jsx)(St.Description,{ref:n,className:G(Ht.p,xr.description,t),...o})})});var V7,F7,Yi,H7,B7=a(()=>{"use strict";we();un();V7=c(ye(),1),F7=c($e(),1);xp();fp();Yi=c(S(),1),H7=(0,V7.forwardRef)(function({className:t,...o},n){return(0,Yi.jsxs)(Yi.Fragment,{children:[(0,Yi.jsx)(Xs,{render:(0,Yi.jsx)(St.Description,{}),children:(0,F7.__)("More details follow the field.")}),(0,Yi.jsx)("div",{ref:n,className:G(xr.description,t),...o})]})})});var j7,z7,U7,W7=a(()=>{"use strict";un();j7=c(ye(),1),z7=c(S(),1),U7=(0,j7.forwardRef)(function(t,o){return(0,z7.jsx)(St.Control,{ref:o,...t})})});var $7,E_,G7=a(()=>{"use strict";mr();we();$7=c(ye(),1);xp();E_=(0,$7.forwardRef)(function({className:t,render:o,variant:n,...r},i){return go({defaultTagName:"span",render:o,ref:i,props:ot(r,{className:G(xr.label,n&&xr[`is-${n}`],t)})})});E_.displayName="Field.VisualLabel"});var Ct={};yt(Ct,{Control:()=>U7,Description:()=>D7,Details:()=>H7,Item:()=>E7,Label:()=>N7,Root:()=>S7,VisualLabel:()=>E_});var q7=a(()=>{"use strict";R7();T7();A7();L7();B7();W7();G7()});var Y7,K7,yp,T_=a(()=>{"use strict";mo();we();Y7=c(ye(),1);gr();K7=c(S(),1),yp=(0,Y7.forwardRef)(function({className:t,children:o,...n},r){return(0,K7.jsx)(ze.Group,{className:G(rt.group,t),ref:r,...n,children:o})})});var X7,P_,wp,I_=a(()=>{"use strict";mo();we();X7=c(ye(),1);Mc();gr();P_=c(S(),1),wp=(0,X7.forwardRef)(function({className:t,children:o,...n},r){return(0,P_.jsx)(Jr,{variant:"heading-sm",className:G(rt["group-label"],t),render:(0,P_.jsx)(ze.GroupLabel,{ref:r,...n}),children:o})})});var Z7,J7,Q7,ta,kh=a(()=>{"use strict";we();Z7=c(ye(),1);Mc();gr();J7=c(S(),1),Q7=Symbol(),ta=(0,Z7.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,J7.jsx)(Jr,{ref:o,variant:"body-sm",className:G(rt["item-description"],n),...i})})});var eD,N_,oa,Eh=a(()=>{"use strict";mo();we();eD=c(ye(),1);Mc();gr();N_=c(S(),1),oa=(0,eD.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,N_.jsx)(Jr,{ref:i,variant:"body-md",render:(0,N_.jsx)(ze.ItemText,{render:n}),className:G(rt["item-label"],o),...r,children:t})})});var tD,Hc,yX,oD,nD=a(()=>{"use strict";mo();we();tD=c(ye(),1);et();WO();er();gr();Lr();zi();kh();Eh();Hc=c(S(),1),yX={Label:oa,Description:ta,descriptionValidationToken:Q7,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},oD=(0,tD.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:u,itemAriaProps:f}=T1(r,yX,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,Hc.jsxs)(ze.Item,{className:G(Ht.div,co["box-sizing"],rt.item,n==="small"&&rt["is-size-small"],t),value:o,ref:p,...f,...d,children:[(0,Hc.jsx)("span",{className:rt["item-icon"],children:(0,Hc.jsx)(qe,{icon:Md,className:rt["item-indicator-icon"],size:20})}),(0,Hc.jsx)("div",{className:rt["item-text"],children:u})]})})});var rD,iD,Th,A_=a(()=>{"use strict";mo();rD=c(ye(),1);H1();iD=c(S(),1),Th=(0,rD.forwardRef)(function({container:t,...o},n){return(0,iD.jsx)(ze.Portal,{container:t===void 0?wh():t,...o,ref:n})})});function O_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vX(document)),e.__wpStyleRuntime}function wX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${M_}]`))if(o.getAttribute(M_)===t)return!0;return!1}function sD(e,t,o){if(!e.head)return;let n=O_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(wX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(M_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function vX(e){let t=O_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)sD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function _X(e,t){let o=O_();o.styles.set(e,t);for(let n of o.documents.keys())sD(n,e,t)}var M_,Ph,D_=a(()=>{"use strict";M_="data-wp-hash";typeof process>"u",_X("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Ph={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var aD,cD,Ih,L_=a(()=>{"use strict";we();mo();aD=c(ye(),1);Lr();gr();D_();n8();cD=c(S(),1),Ih=(0,aD.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,cD.jsx)(ze.Positioner,{...o8,...n,alignItemWithTrigger:o,ref:r,className:G(co["box-sizing"],Ph.positioner,o&&rt["is-align-item-with-trigger"],t)})})});var lD,vp,dD,pD=a(()=>{"use strict";mo();we();lD=c(ye(),1);A_();L_();A1();gr();JO();D_();vp=c(S(),1),dD=(0,lD.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,vp.jsx)(ze.Popup,{ref:l,className:G(rt.popup,ZO(r),t),...s,children:(0,vp.jsx)(ze.List,{className:G(rt["list-chrome"],rt["list-scroller"],Ph.list),children:i})}),p=Oc(n,(0,vp.jsx)(Ih,{}),d);return Oc(o,(0,vp.jsx)(Th,{}),p)})});function uD(e){let t=s8(e);return(0,V_.jsx)(vh,{children:(0,V_.jsx)(ze.Root,{...e,...t})})}var V_,fD=a(()=>{"use strict";mo();B1();a8();V_=c(S(),1)});var mD,gD,Nh,F_=a(()=>{"use strict";mo();we();mD=c(ye(),1);gr();gD=c(S(),1),Nh=(0,mD.forwardRef)(function({className:t,orientation:o,...n},r){return(0,gD.jsx)(ze.Separator,{ref:r,className:G(rt.separator,t),...n})})});var hD,bD,Bc,xD,yD=a(()=>{"use strict";mo();we();hD=c(ye(),1);et();bD=c($e(),1);Rd();v7();Vc();zi();Bc=c(S(),1),xD=(0,hD.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,bD.__)("Select"),...s},l){return(0,Bc.jsx)(Fn,{className:G(ji["outset-ring--focus-within-except-active"],ea["trigger-wrapper"],n==="minimal"&&ea["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Bc.jsxs)(ze.Trigger,{...s,className:G(ea.trigger,n==="minimal"&&ea["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,Bc.jsx)(ze.Value,{placeholder:i,className:ea["trigger-value"],children:r}),(0,Bc.jsx)(qe,{className:ea["trigger-caret"],icon:$s,size:18})]})})})});var Hn={};yt(Hn,{Group:()=>yp,GroupLabel:()=>wp,Item:()=>oD,ItemDescription:()=>ta,ItemLabel:()=>oa,Popup:()=>dD,Portal:()=>Th,Positioner:()=>Ih,Root:()=>uD,Separator:()=>Nh,Trigger:()=>xD});var wD=a(()=>{"use strict";T_();I_();nD();kh();Eh();pD();A_();L_();fD();F_();yD()});function B_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&RX(document)),e.__wpStyleRuntime}function SX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${H_}]`))if(o.getAttribute(H_)===t)return!0;return!1}function vD(e,t,o){if(!e.head)return;let n=B_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(SX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(H_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function RX(e){let t=B_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)vD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function CX(e,t){let o=B_();o.styles.set(e,t);for(let n of o.documents.keys())vD(n,e,t)}var H_,j_,_D=a(()=>{"use strict";H_="data-wp-hash";typeof process>"u",CX("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");j_={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function kX(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Mh,jc,Ah,_p,Oh,SD=a(()=>{"use strict";we();Mh=c(Yr(),1),jc=c(ye(),1),Ah=c($e(),1);et();o_();Ch();Vc();y7();_D();_p=c(S(),1);Oh=(0,jc.forwardRef)(function({className:t,"aria-label":o,placeholder:n=(0,Ah.__)("Search"),autoComplete:r="off",...i},s){let l=(0,jc.useRef)(null),d=(0,Mh.useMergeRefs)([l,s]),[p,u]=(0,jc.useState)(!1);(0,Mh.useIsomorphicLayoutEffect)(()=>{u(!!l.current?.labels?.length)});let f=()=>{let m=l.current;m&&(m.focus(),kX(m))};return(0,_p.jsx)(qi,{ref:d,type:"search",className:G(j_["search-input"],t),"aria-label":o??(p?void 0:(0,Ah.__)("Search")),placeholder:n,autoComplete:r,prefix:(0,_p.jsx)(w_,{}),suffix:(0,_p.jsx)(Fn.Slot,{padding:"minimal",className:j_["clear-slot"],children:(0,_p.jsx)(Ue,{icon:y0,label:(0,Ah.__)("Clear search"),onClick:f,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var RD=a(()=>{"use strict";SD()});function U_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&TX(document)),e.__wpStyleRuntime}function EX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${z_}]`))if(o.getAttribute(z_)===t)return!0;return!1}function CD(e,t,o){if(!e.head)return;let n=U_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(EX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(z_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function TX(e){let t=U_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)CD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function PX(e,t){let o=U_();o.styles.set(e,t);for(let n of o.documents.keys())CD(n,e,t)}var z_,Ki,kD=a(()=>{"use strict";z_="data-wp-hash";typeof process>"u",PX("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');Ki={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var ED,na,Qr,IX,NX,Dh,TD=a(()=>{"use strict";Ev();we();ED=c(ye(),1),na=c(ie(),1);Lr();kD();Qr=c(S(),1),IX=(0,Qr.jsx)(na.SVG,{className:G(Ki.label,Ki["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qr.jsx)(na.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),NX=(0,Qr.jsx)(na.SVG,{className:G(Ki.label,Ki["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qr.jsx)(na.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Dh=(0,ED.forwardRef)(function({className:t,...o},n){return(0,Qr.jsxs)(wd.Root,{ref:n,className:G(co["box-sizing"],Ki.root,t),...o,children:[(0,Qr.jsxs)("span",{className:Ki.labels,children:[IX,NX]}),(0,Qr.jsx)(wd.Thumb,{className:Ki.thumb})]})})});var PD=a(()=>{"use strict";TD()});function $_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&MX(document)),e.__wpStyleRuntime}function AX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${W_}]`))if(o.getAttribute(W_)===t)return!0;return!1}function ID(e,t,o){if(!e.head)return;let n=$_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(AX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(W_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function MX(e){let t=$_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)ID(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function OX(e,t){let o=$_();o.styles.set(e,t);for(let n of o.documents.keys())ID(n,e,t)}var W_,G_,ND=a(()=>{"use strict";W_="data-wp-hash";typeof process>"u",OX("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");G_={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var Y_,q_,DX,Lh,AD=a(()=>{"use strict";mr();we();Y_=c(ye(),1);ND();Ch();er();q_=c(S(),1),DX=(0,Y_.forwardRef)(function({render:t,...o},n){return go({render:t,defaultTagName:"textarea",ref:n,props:o})}),Lh=(0,Y_.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},u){return(0,q_.jsx)(qi,{ref:u,className:G(G_.wrapper,t),style:l,render:(0,q_.jsx)(DX,{className:G(Ht.textarea,G_.textarea),rows:s,...p,render:i}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var MD=a(()=>{"use strict";AD()});var Xi=a(()=>{"use strict";q7();Ch();Vc();wD();RD();PD();MD()});var OD=a(()=>{"use strict"});function X_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&VX(document)),e.__wpStyleRuntime}function LX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${K_}]`))if(o.getAttribute(K_)===t)return!0;return!1}function DD(e,t,o){if(!e.head)return;let n=X_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(LX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(K_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function VX(e){let t=X_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)DD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function FX(e,t){let o=X_();o.styles.set(e,t);for(let n of o.documents.keys())DD(n,e,t)}var K_,LD,VD=a(()=>{"use strict";K_="data-wp-hash";typeof process>"u",FX("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");LD={root:"df5861c8fb684609__root"}});var FD,ra,Sp,HD=a(()=>{"use strict";we();FD=c(ye(),1);Xi();VD();ra=c(S(),1),Sp=(0,FD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ra.jsxs)(Ct.Root,{className:G(LD.root,t),children:[(0,ra.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,ra.jsx)(qi,{ref:l,...s}),n&&(0,ra.jsx)(Ct.Description,{children:n}),r&&(0,ra.jsx)(Ct.Details,{children:r})]})})});var BD=a(()=>{"use strict";HD()});var jD=a(()=>{"use strict"});var zD,UD,Rp,Z_=a(()=>{"use strict";zD=c(ye(),1);Xi();UD=c(S(),1),Rp=(0,zD.forwardRef)(function(t,o){return(0,UD.jsx)(Hn.Item,{ref:o,...t})})});var WD,$D,Cp,J_=a(()=>{"use strict";WD=c(ye(),1);Xi();$D=c(S(),1),Cp=(0,WD.forwardRef)(function(t,o){return(0,$D.jsx)(Hn.Trigger,{ref:o,...t})})});var GD,xn,HX,qD,YD=a(()=>{"use strict";mr();GD=c(ye(),1);Xi();Z_();J_();xn=c(S(),1),HX=(0,xn.jsx)(Cp,{}),qD=(0,GD.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:u="default",trigger:f,...m},h){let b=go({render:f??HX,ref:h,props:{placeholder:d,size:u}});return(0,xn.jsxs)(Ct.Root,{className:t,children:[(0,xn.jsx)(Ct.Label,{hideFromVision:l,children:r}),(0,xn.jsxs)(Hn.Root,{items:n,...m,children:[b,(0,xn.jsx)(Hn.Popup,{width:p,children:o!==void 0?o:n?.map(v=>(0,xn.jsxs)(Rp,{value:v,label:v.label,disabled:v.disabled,children:[(0,xn.jsx)(Hn.ItemLabel,{children:v.label}),v.description?(0,xn.jsx)(Hn.ItemDescription,{children:v.description}):null]},v.value??"null"))})]}),i&&(0,xn.jsx)(Ct.Description,{children:i}),s&&(0,xn.jsx)(Ct.Details,{children:s})]})})});var KD,XD=a(()=>{"use strict";YD();T_();I_();kh();Eh();F_();Z_();J_();Cp.displayName="SelectControl.Trigger";yp.displayName="SelectControl.Group";wp.displayName="SelectControl.GroupLabel";Rp.displayName="SelectControl.Item";oa.displayName="SelectControl.ItemLabel";ta.displayName="SelectControl.ItemDescription";KD=Object.assign(qD,{Trigger:Cp,Group:yp,GroupLabel:wp,Item:Rp,ItemLabel:oa,ItemDescription:ta,Separator:Nh})});function eS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jX(document)),e.__wpStyleRuntime}function BX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Q_}]`))if(o.getAttribute(Q_)===t)return!0;return!1}function ZD(e,t,o){if(!e.head)return;let n=eS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(BX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Q_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function jX(e){let t=eS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)ZD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function zX(e,t){let o=eS();o.styles.set(e,t);for(let n of o.documents.keys())ZD(n,e,t)}var Q_,kp,JD=a(()=>{"use strict";Q_="data-wp-hash";typeof process>"u",zX("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");kp={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Vh,yn,UX,WX,tS,QD=a(()=>{"use strict";we();Vh=c(ye(),1);Xi();Rh();JD();yn=c(S(),1),UX=(0,yn.jsx)(hn,{gap:"sm",align:"start"}),WX=({isStack:e,...t})=>e?(0,yn.jsx)(hn,{direction:"column",gap:"xs",...t}):(0,yn.jsx)(Vh.Fragment,{...t}),tS=(0,Vh.forwardRef)(function({label:t,description:o,details:n,hideLabelFromVision:r,className:i,name:s,...l},d){let p=!!o||!!n;return(0,yn.jsxs)(Ct.Root,{name:s,className:G(kp.root,i),render:UX,children:[(0,yn.jsx)("div",{className:kp["switch-wrapper"],children:(0,yn.jsx)(Dh,{ref:d,className:kp.switch,...l})}),(0,yn.jsxs)(WX,{isStack:p,children:[(0,yn.jsx)(Ct.Label,{variant:"plain",hideFromVision:r,className:kp.label,children:t}),o&&(0,yn.jsx)(Ct.Description,{children:o}),n&&(0,yn.jsx)(Ct.Details,{children:n})]})]})})});var eL=a(()=>{"use strict";QD()});var tL,ia,oS,oL=a(()=>{"use strict";tL=c(ye(),1);Xi();ia=c(S(),1),oS=(0,tL.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ia.jsxs)(Ct.Root,{className:t,children:[(0,ia.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,ia.jsx)(Lh,{ref:l,...s}),n&&(0,ia.jsx)(Ct.Description,{children:n}),r&&(0,ia.jsx)(Ct.Details,{children:r})]})})});var nL=a(()=>{"use strict";oL()});var rL=a(()=>{"use strict"});var iL=a(()=>{"use strict"});var sL=a(()=>{"use strict";rL();iL()});var aL=a(()=>{"use strict";Xi();OD();BD();jD();XD();eL();nL();sL()});var cL=a(()=>{"use strict"});var wt=a(()=>{"use strict";Q8();Yv();Y8();e7();aL();zi();o_();X1();cL();zv();Rh();Mc();fp()});var At=Ze((F6e,lL)=>{"use strict";lL.exports=window.wp.components});var Fh=Ze((H6e,dL)=>{"use strict";dL.exports=window.wp.commands});var Ep=Ze((B6e,pL)=>{"use strict";pL.exports=window.wp.notices});var nS=Ze((j6e,uL)=>{"use strict";uL.exports=window.wp.plugins});var fL,zc,Hh=a(()=>{"use strict";fL=c(P(),1),zc=(0,fL.createContext)({})});function gL({title:e,...t}){let o=(0,mL.useMemo)(()=>({title:e}),[e]);return(0,rS.jsx)(fo.Root,{...t,children:(0,rS.jsx)(zc.Provider,{value:o,children:t.children})})}var mL,rS,hL=a(()=>{"use strict";Vi();mL=c(P(),1);Hh();rS=c(S(),1)});var bL,yL,xL,wL=a(()=>{"use strict";bL=c(P(),1);Vi();yL=c(S(),1),xL=(0,bL.forwardRef)(function(t,o){return(0,yL.jsx)(fo.Trigger,{ref:o,...t})})});var yr,Tp=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}yr={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Bh,Pp,vL,_L=a(()=>{"use strict";Bh=c(P(),1);we();Vi();Tp();Hh();Pp=c(S(),1),vL=(0,Bh.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,Bh.useContext)(zc);return(0,Pp.jsxs)(fo.Portal,{children:[(0,Pp.jsx)(fo.Backdrop,{className:yr.backdrop}),(0,Pp.jsx)(fo.Popup,{ref:i,className:G(yr.popup,t,o&&yr[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var SL,CL,RL,kL=a(()=>{"use strict";SL=c(P(),1);we();Tp();CL=c(S(),1),RL=(0,SL.forwardRef)(function({className:t,...o},n){return(0,CL.jsx)("div",{ref:n,className:G(yr.header,t),...o})})});var jh,TL,EL,PL=a(()=>{"use strict";jh=c(P(),1);Vi();Tp();Hh();TL=c(S(),1),EL=(0,jh.forwardRef)(function(t,o){let{title:n}=(0,jh.useContext)(zc);return(0,TL.jsx)(fo.Title,{ref:o,className:yr.heading,...t,children:n})})});var IL,NL,iS,AL,ML=a(()=>{"use strict";IL=c(P(),1);Vi();et();NL=c($e(),1);wt();iS=c(S(),1),AL=(0,IL.forwardRef)(function(t,o){return(0,iS.jsx)(fo.Close,{ref:o,render:(0,iS.jsx)(Ue,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:v0,label:(0,NL.__)("Close","wpds")})})})});var OL,sS,DL,LL=a(()=>{"use strict";OL=c(P(),1);Vi();wt();sS=c(S(),1),DL=(0,OL.forwardRef)(function({render:t,...o},n){return(0,sS.jsx)(fo.Close,{ref:n,render:(0,sS.jsx)(ho,{render:t}),...o})})});var VL,HL,FL,BL=a(()=>{"use strict";VL=c(P(),1);we();Tp();HL=c(S(),1),FL=(0,VL.forwardRef)(function({className:t,children:o,...n},r){return(0,HL.jsx)("div",{ref:r,className:G(yr.footer,t),...n,children:o})})});var ei={};yt(ei,{Action:()=>DL,CloseIcon:()=>AL,Footer:()=>FL,Header:()=>RL,Heading:()=>EL,Popup:()=>vL,Root:()=>gL,Trigger:()=>xL});var jL=a(()=>{"use strict";hL();wL();_L();kL();PL();ML();LL();BL()});var zL=a(()=>{"use strict"});var wr,Uc=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}wr={"box-sizing":"kgxacW-box-sizing"}});var zh,aS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}zh={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var UL=a(()=>{"use strict"});var ti,cS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ti={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var WL,$L=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}WL={input:"d-Zr1W-input"}});var oi,lS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}oi={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function qL(){return(0,Uh.useContext)(GL)}function dS({type:e,children:t}){return t==null?null:(0,YL.jsx)(GL.Provider,{value:e,children:t})}var Uh,YL,GL,pS=a(()=>{"use strict";Uh=c(P(),1),YL=c(S(),1),GL=(0,Uh.createContext)(null)});var KL,Ip,XL,ZL=a(()=>{"use strict";we();KL=c(P(),1);Uc();lS();pS();Ip=c(S(),1),XL=(0,KL.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Ip.jsxs)("div",{ref:p,className:G(wr["box-sizing"],oi["input-layout"],oi[`is-size-${r}`],n&&oi["is-disabled"],i&&oi["is-borderless"],t),...d,children:[(0,Ip.jsx)(dS,{type:"prefix",children:s}),o,(0,Ip.jsx)(dS,{type:"suffix",children:l})]})})});var JL,QL,uS,e3=a(()=>{"use strict";we();JL=c(P(),1);lS();pS();QL=c(S(),1),uS=(0,JL.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=qL(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,QL.jsx)("div",{ref:i,className:G(oi["input-layout-slot"],oi[`is-${l}`],o!=="default"&&oi[`is-padding-${o}`],n),...r})});uS.displayName="InputLayout.Slot"});var Wh,$h=a(()=>{"use strict";ZL();e3();Wh=Object.assign(XL,{Slot:uS})});var t3,fS,mS,o3=a(()=>{"use strict";Tm();we();t3=c(P(),1);aS();$L();$h();fS=c(S(),1),mS=(0,t3.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,fS.jsx)(Wh,{className:G(zh["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,fS.jsx)(gd,{ref:l,className:WL.input,...s})})})});var gS=a(()=>{"use strict";o3()});var n3,r3=a(()=>{"use strict";n3=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var Zi,i3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Zi={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var s3=a(()=>{"use strict"});var Gh,a3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Gh={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var c3,qX,Ro,l3=a(()=>{"use strict";c3=c(P(),1);mr();we();a3();qX=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,Ro=(0,c3.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=G(Gh.stack,Gh[`is-direction-${t}`],Gh[`is-${i}`]),u={"--wp-ui-stack-gap":qX(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return go({render:s,ref:d,props:ot({style:u,className:p},l)})})});var hS=a(()=>{"use strict";l3()});var d3,bS,YX,p3,u3=a(()=>{"use strict";we();un();d3=c(P(),1);Uc();hS();bS=c(S(),1),YX=e=>(0,bS.jsx)(Ro,{...e,direction:"column",gap:2}),p3=(0,d3.forwardRef)(function({className:t,render:o=YX,...n},r){return(0,bS.jsx)(St.Root,{ref:r,className:G(wr["box-sizing"],t),render:o,...n})})});var Np,xS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Np={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var f3,g3,m3,h3=a(()=>{"use strict";we();un();f3=c(P(),1);xS();g3=c(S(),1),m3=(0,f3.forwardRef)(function({className:t,variant:o,...n},r){return(0,g3.jsx)(St.Label,{ref:r,className:G(Np.label,o&&Np[`is-${o}`],t),...n})})});var b3,y3,x3,w3=a(()=>{"use strict";we();un();b3=c(P(),1);xS();y3=c(S(),1),x3=(0,b3.forwardRef)(function({className:t,...o},n){return(0,y3.jsx)(St.Description,{ref:n,className:G(Np.description,t),...o})})});var v3=a(()=>{"use strict"});var _3=a(()=>{"use strict"});var S3=a(()=>{"use strict"});var R3,C3,SOe,k3=a(()=>{"use strict";pv();R3=c(P(),1),C3=c(S(),1),SOe=(0,R3.forwardRef)(function(t,o){return(0,C3.jsx)(dv,{ref:o,...t})})});var E3,Ap,T3,P3=a(()=>{"use strict";mo();we();E3=c(P(),1);et();wt();cS();Uc();Ap=c(S(),1),T3=(0,E3.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,Ap.jsxs)(ze.Item,{className:G(wr["box-sizing"],ti.item,ti["is-default"],ti[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,Ap.jsx)(qe,{icon:Md,className:G(ti["item-indicator-icon"]),size:n==="small"?20:24}),(0,Ap.jsx)(ze.ItemText,{children:r})]})})});var I3,N3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}I3={positioner:"wLaC4W-positioner"}});var A3,M3,sa,O3,D3=a(()=>{"use strict";mo();we();A3=c(P(),1),M3=c(Ca(),1);cS();Uc();N3();r3();sa=c(S(),1),O3=(0,A3.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,sa.jsx)(ze.Portal,{children:(0,sa.jsx)(ze.Positioner,{...n3,alignItemWithTrigger:!1,style:n,className:G(wr["box-sizing"],I3.positioner,t),children:(0,sa.jsx)(M3.ThemeProvider,{children:(0,sa.jsx)(ze.Popup,{ref:i,className:ti.popup,...r,children:(0,sa.jsx)(ze.List,{className:ti.list,children:(0,sa.jsx)("div",{className:ti["list-scrollable-container"],children:o})})})})})})})});function L3(e){return(0,V3.jsx)(ze.Root,{...e})}var V3,F3=a(()=>{"use strict";mo();V3=c(S(),1)});var H3,Wc,B3,j3=a(()=>{"use strict";mo();we();H3=c(P(),1);et();wt();aS();i3();$h();Wc=c(S(),1),B3=(0,H3.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,Wc.jsx)(Wh,{className:G(zh["outset-ring--focus-within-except-active"],Zi["trigger-wrapper"],n==="minimal"&&Zi["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Wc.jsxs)(ze.Trigger,{...i,className:G(Zi.trigger,n==="minimal"&&Zi["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,Wc.jsx)(ze.Value,{className:l=>G(Zi["trigger-value"],l.value===""&&Zi["is-placeholder"]),children:r}),(0,Wc.jsx)(qe,{className:Zi["trigger-caret"],icon:$s,size:18})]})})})});var Ji={};yt(Ji,{Item:()=>T3,Popup:()=>O3,Root:()=>L3,Trigger:()=>B3});var z3=a(()=>{"use strict";P3();D3();F3();j3()});var yS,U3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}yS={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var qh,wS,ZX,i8e,W3=a(()=>{"use strict";we();qh=c(P(),1);mr();U3();gS();wS=c(S(),1),ZX=(e,t)=>function(n){return typeof e=="function"?e(ot(n,t)):(0,qh.cloneElement)(e,ot(n,t))},i8e=(0,qh.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},u){return(0,wS.jsx)(mS,{className:G(yS.wrapper,t),style:l,render:ZX(i||(f=>(0,wS.jsx)("textarea",{...f})),{className:yS.textarea,ref:u,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var Yh=a(()=>{"use strict";UL();s3();v3();_3();gS();$h();S3();k3();z3();W3()});var $3=a(()=>{"use strict"});function G3({className:e,label:t,description:o,children:n}){return(0,Mp.jsxs)(p3,{className:e,children:[(0,Mp.jsx)(m3,{children:t}),n,o&&(0,Mp.jsx)(x3,{children:o})]})}var Mp,q3=a(()=>{"use strict";u3();h3();w3();Mp=c(S(),1)});var Y3=a(()=>{"use strict"});var K3=a(()=>{"use strict"});var Kh,vS,X3,_S=a(()=>{"use strict";Kh=c(P(),1),vS=(0,Kh.createContext)(void 0),X3=()=>(0,Kh.useContext)(vS)});var Z3,J3,Op,SS=a(()=>{"use strict";Z3=c(P(),1);Yh();_S();J3=c(S(),1),Op=(0,Z3.forwardRef)(function({size:t,...o},n){let r=X3(),i=t??r;return(0,J3.jsx)(Ji.Item,{size:i,ref:n,...o})})});var Q3,Qi,eV,tV=a(()=>{"use strict";Q3=c(P(),1);Yh();q3();_S();SS();Qi=c(S(),1),eV=(0,Q3.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,Qi.jsx)(G3,{className:t,label:r,description:i,children:(0,Qi.jsxs)(Ji.Root,{items:n,inputRef:p,...d,children:[(0,Qi.jsx)(Ji.Trigger,{size:s,children:l}),(0,Qi.jsx)(Ji.Popup,{children:(0,Qi.jsx)(vS.Provider,{value:s,children:o||n?.map(u=>(0,Qi.jsx)(Op,{value:u.value,label:u.label,disabled:u.disabled,children:u.label},u.value))})})]})})})});var A8e,oV=a(()=>{"use strict";tV();SS();Op.displayName="SelectControl.Item";A8e=Object.assign(eV,{Item:Op})});var nV=a(()=>{"use strict"});var rV=a(()=>{"use strict";Yh();$3();Y3();K3();oV();nV()});var iV=a(()=>{"use strict"});var RS,sV=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}RS={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var aV,cV,Dp,lV,dV=a(()=>{"use strict";aV=c(P(),1);we();Vn();cV=c(Ca(),1);Uc();sV();Dp=c(S(),1),lV=(0,aV.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,Dp.jsx)(Rt.Portal,{children:(0,Dp.jsx)(Rt.Positioner,{align:t,side:o,sideOffset:n,style:s,className:G(wr["box-sizing"],i,RS.positioner),children:(0,Dp.jsx)(cV.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Dp.jsx)(Rt.Popup,{ref:d,className:RS.popup,...l,children:r})})})})})});var pV,fV,uV,mV=a(()=>{"use strict";pV=c(P(),1);Vn();fV=c(S(),1),uV=(0,pV.forwardRef)(function({children:t,...o},n){return(0,fV.jsx)(Rt.Trigger,{ref:n,...o,children:t})})});function gV(e){return(0,hV.jsx)(Rt.Root,{...e})}var hV,bV=a(()=>{"use strict";Vn();hV=c(S(),1)});function xV({children:e,...t}){return(0,yV.jsx)(Rt.Provider,{...t,children:e})}var yV,wV=a(()=>{"use strict";Vn();yV=c(S(),1)});var aa={};yt(aa,{Popup:()=>lV,Provider:()=>xV,Root:()=>gV,Trigger:()=>uV});var vV=a(()=>{"use strict";dV();mV();bV();wV()});var es=a(()=>{"use strict";jL();zL();rV();hS();iV();vV()});function QX(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function eZ(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function tZ(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function oZ(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function nZ(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function rZ(e=_V,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{..._V,...t.context}}return e}function iZ(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function sZ(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function aZ(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var SV,_V,RV,CV=a(()=>{"use strict";SV=c(Be(),1);_V={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};RV=(0,SV.combineReducers)({routes:QX,menuItems:eZ,metaMenuItems:tZ,dashboardWidgetTypes:oZ,dashboardDefaultLayout:nZ,dashboardContext:rZ,nudges:iZ,dashboardNotices:sZ,modals:aZ})});var CS={};yt(CS,{registerDashboardNotice:()=>xZ,registerMenuItem:()=>dZ,registerModal:()=>_Z,registerRoute:()=>cZ,registerSiteHubHelpMenuItem:()=>pZ,setDashboardContext:()=>hZ,setDashboardDefaultLayout:()=>vZ,setDashboardWidgetTypes:()=>gZ,setNudges:()=>bZ,unregisterDashboardNotice:()=>yZ,unregisterMenuItem:()=>fZ,unregisterModal:()=>SZ,unregisterRoute:()=>lZ,unregisterSiteHubHelpMenuItem:()=>uZ,updateDashboardNotice:()=>wZ,updateMenuItem:()=>mZ});function cZ(e){return{type:"REGISTER_ROUTE",route:e}}function lZ(e){return{type:"UNREGISTER_ROUTE",path:e}}function dZ(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function pZ(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function uZ(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function fZ(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function mZ(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function gZ(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function hZ(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function bZ(e){return{type:"SET_NUDGES",nudges:e}}function xZ(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function yZ(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function wZ(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function vZ(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function _Z(e){return{type:"REGISTER_MODAL",modal:e}}function SZ(e){return{type:"UNREGISTER_MODAL",id:e}}var kV=a(()=>{"use strict"});function EV(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var TV=a(()=>{"use strict"});var kS={};yt(kS,{getCurrentNudge:()=>IZ,getDashboardContext:()=>EZ,getDashboardDefaultLayout:()=>TZ,getDashboardNotices:()=>DZ,getDashboardWidgetTypes:()=>kZ,getMenuItems:()=>CZ,getMetaMenuItems:()=>MZ,getModals:()=>LZ,getNudgeByType:()=>NZ,getNudges:()=>PZ,getRoutes:()=>RZ,getSettingsRoute:()=>OZ});function RZ(e){return e.routes}function CZ(e){return e.menuItems}function kZ(e){return e.dashboardWidgetTypes}function EZ(e){return e.dashboardContext}function TZ(e){return e.dashboardDefaultLayout}function PZ(e){return e.nudges}function IZ(e){return e.nudges[0]??null}function NZ(e,t){return e.nudges?.find(n=>n.type===t)??null}function OZ(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function DZ(e){return e.dashboardNotices}function LZ(e){return e.modals}var PV,AZ,MZ,IV=a(()=>{"use strict";PV=c(Be(),1);TV();AZ=[],MZ=(0,PV.createSelector)((e,t)=>EV(e.metaMenuItems).find(({id:r})=>r===t)?.children??AZ,e=>[e.metaMenuItems])});var Xh,VZ,FZ,ke,Ko=a(()=>{"use strict";Xh=c(Be(),1);CV();kV();IV();VZ="spacepress-admin",FZ={reducer:RV,actions:CS,selectors:kS},ke=(0,Xh.createReduxStore)(VZ,FZ);(0,Xh.register)(ke)});var eF=Ze((sDe,QV)=>{"use strict";QV.exports=window.wp.htmlEntities});var oF=Ze((aDe,tF)=>{"use strict";tF.exports=window.wp.keycodes});function MS(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(nF);for(let n of Object.values(nF)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function OS(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function rF(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function ri(e,t,o=4.5){let n=rF(OS(e,t)),r=rF(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function iF(e){let t=MS();if(!t){e();return}let o=!1;for(let f of["primary","destructive"]){let m=t[f+"-fg"],h=t[f];((h[3]??1)<1||!ri(m,h)||!ri(m,t[f+"-hover"]))&&(e(f,f+"-foreground"),f==="destructive"&&(o=!0))}let n=o?MS():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=f=>["field","muted","muted-hover"].filter(m=>r.some(h=>{let b=OS(f[m],h);return!ri(f.fg,b)||!ri(f["muted-fg"],b)})),s=i(n),l=f=>r.every(m=>ri(f["muted-fg"],m)),d=r.every(f=>(f[3]??1)===1&&ri(n.fg,f)&&ri(n.ring,f,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let f=MS();d=!!f&&l(f)&&!i(f).length}let p=f=>r.every(m=>{let h=n[f+"-text"];return ri(h,m)&&ri(h,OS(n[f+"-soft"],m))}),u=!p("destructive");u&&e("destructive-text","destructive-soft"),(!d||!p("warning")||u&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var nF,sF=a(()=>{"use strict";nF={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as QZ,setHostThemeColorSettings as eJ}from"@spacepress-admin/admin-toolkit";function Bn(){return ns}function Yc(e){return`${e.pathname}${e.search}${e.hash}`}function cF(e){return e==="light"||e==="dark"?e:void 0}function oJ(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function lF(e,t){LS=e,eJ(e?QZ[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;DS.delete(i)&&o.style.removeProperty(i)};for(let r of aF){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;oJ(s)?(o.style.setProperty(i,s),DS.add(i)):n(r)}DS.size&&iF((...r)=>{for(let i of r.length?r:aF)n(i)})}function VS(){let e=new URLSearchParams;return ns&&(e.set("embed","1"),LS&&e.set("theme",LS)),e}function pF(e){if(!ns)return e;let t=new URL(e,window.location.origin);for(let[o,n]of VS())t.searchParams.set(o,n);return Yc(t)}function FS(e){let t=new URL(e,window.location.origin);for(let o of tJ)t.searchParams.delete(o);return Yc(t)}function HS(e){window.parent!==window&&window.parent.postMessage(e,"*")}function uF(e){ns&&(HS({type:dF?"spacepress:route":"spacepress:ready",route:e}),dF=!0)}function fF(e){ns&&HS({type:"spacepress:title",title:e})}function mF(e){ns&&HS({type:"spacepress:dirty",dirty:e})}function gF(e){ns=e.embed===!0,ns&&(document.documentElement.classList.add("is-embedded"),lF(cF(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=cF(n);i&&lF(i,r)}))}var tJ,aF,ns,LS,DS,dF,ii=a(()=>{"use strict";sF();tJ=["embed","theme"],aF=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],ns=!1,DS=new Set;dF=!1});function bF(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function nJ(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function xF(e){let t=bF();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=nJ(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}hF=t}function Fp(){return hF??bF()}var hF,Hp=a(()=>{"use strict"});function jS(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function vF(e){try{return decodeURIComponent(e)}catch{return e}}function sJ(e,t){let o=jS(vF(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function aJ(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=Fp();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function _F(e){return aJ().some(t=>sJ(e,t))}function zS(e){return e&&typeof e=="object"?e:{}}function Bp(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>rJ||!t.startsWith("/")||t.startsWith("//")||yF.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(iJ.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return wF.test(o)||wF.test(n)||yF.test(n)||_F(jS(n))?null:t}function cJ(e){let t=new URLSearchParams(e),o=Bp(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return Bp(r.searchParams.get("return"))}catch{return null}return null}function lJ(){return Bp(zS(window.history.state)[BS])}function rb(e,t=Kc){return t?{...zS(e),[BS]:t}:e}function dJ(e=Kc){if(e)try{let t=window.history.state;if(zS(t)[BS]===e)return;window.history.replaceState(rb(t,e),"")}catch{}}function SF(e={}){if(Bn()){Kc=null;return}let t=Bp(e.return_path)??cJ(window.location.search);if(t){Kc=t,dJ(t);return}Kc=lJ()}function la(){return Kc}function US(e,t){let o=e??"/",n=Bp(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=jS(vF(i.pathname));return _F(s)?o:i.href}catch{return o}}function WS(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Yc(t)):e}var BS,rJ,yF,iJ,wF,Kc,jp=a(()=>{"use strict";ii();Hp();BS="spAdminReturnPath",rJ=1024,yF=/[\\\x00-\x20\x7f]/,iJ=/%(?![0-9a-fA-F]{2})/,wF=/(?:^|\/)\.\.(?:\/|$)/,Kc=null});function OJ(e){return JS.add(e),()=>JS.delete(e)}function pb(){return(0,UF.useSyncExternalStore)(OJ,()=>as)}function Up(e){as&&window.parent.postMessage({type:"spacepress:navigate",action:e},as.origin)}function QS(e){as&&window.parent.postMessage({type:"spacepress:editor",active:e},as.origin)}function WF(e){if(!Bn()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){as={origin:o.origin,compact:n.compact};for(let r of JS)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&as?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),as=void 0}}var UF,as,JS,eR=a(()=>{"use strict";UF=c(P(),1);ii();JS=new Set});var Wp=Ze((wLe,XF)=>{"use strict";XF.exports=window.wp.hooks});var ci=Ze((ELe,QF)=>{"use strict";QF.exports=window.wp.editor});var tH=Ze((TLe,eH)=>{"use strict";eH.exports=window.wp.mediaUtils});var oH=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as QJ,viewToQuery as eQ}from"@spacepress-admin/admin-toolkit";function tQ(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function iQ({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,gb.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,Xo.useState)(e),u=(0,hb.useRegistry)(),{record:f,hasResolved:m}=(0,ga.useEntityRecord)("root","postType",t),h=(0,hb.useSelect)(M=>M(ga.store).canUser("create",{kind:"postType",name:t}),[t]),[b,v]=(0,Xo.useState)();(0,Xo.useEffect)(()=>{if(m&&!b){let M=f?.default_view??nH;v({...M,type:"pickerGrid",layout:{}})}},[f?.default_view,m,b]);let g=(0,Xo.useMemo)(()=>b?eQ(b,t):{},[t,b]),y=(0,Xo.useMemo)(()=>({...g,...o}),[g,o]),{isLoading:x,fields:C}=s({postType:t}),{records:w,totalItems:_,totalPages:R,hasResolved:k}=nQ("postType",t,y,{enabled:m&&!!b}),E=(0,Xo.useMemo)(()=>[{id:"select",label:(0,gb.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let M={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},U=await u.resolveSelect(ga.store).getEntityRecords("postType",t,M),A=r?U:U?.[0];A&&n(A)},supportsBulk:!!r}],[r,n,u,d,t,o]),N=(0,Xo.useCallback)(M=>{m&&v(M)},[v,m]);return(0,cs.jsxs)(cs.Fragment,{children:[h&&f&&"import_handler"in f&&(0,cs.jsx)(rH.DropZone,{onFilesDrop:M=>{let O=M,U=o?.media_type;if(U){let A=Array.isArray(U)?U:U.split(",");O=M.filter(L=>A.some(I=>L.type===I||L.type.startsWith(I.replace("*",""))))}O.length>0&&typeof f.import_handler=="string"&&import(f.import_handler).then(A=>{tQ(A)&&A.default(u,O)}).catch(A=>{console.error("Error loading import handler:",A)})},label:(0,gb.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,cs.jsx)(l,{data:w??[],fields:C,view:b??nH,actions:E,defaultLayouts:{pickerGrid:{}},onChangeView:N,isLoading:!m||!k||x,paginationInfo:{totalItems:_??0,totalPages:R??0},selection:d,onChangeSelection:p,getItemId:rQ,itemListLabel:i})]})}var Xo,ga,gb,rH,hb,cs,oQ,nQ,rQ,nH,sQ,iH,sH=a(()=>{"use strict";Xo=c(P(),1),ga=c(Jt(),1),gb=c($e(),1),rH=c(At(),1),hb=c(Be(),1);oH();cs=c(S(),1);oQ=QJ(ga.privateApis),nQ=oQ.useEntityRecordsWithPermissions,rQ=e=>e.id.toString(),nH={type:"pickerGrid",page:1,search:""};sQ=(0,Xo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,cs.jsx)(iQ,{...n,usePostFields:e,DataViewsPicker:t})}}}),iH=sQ});var aH=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function dR({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,bb.useState)(!1),l=(0,uH.useRegistry)(),d=(0,bb.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,Sr.jsxs)(Sr.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,Sr.jsx)(el.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,$p.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,Sr.jsx)(el.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let u=p.target.files;if(u){let f=Array.from(u);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(l,f)).catch(m=>{let h=m instanceof Error&&m.message?m.message:(0,$p.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(fH.store).createErrorNotice(h,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,Sr.jsx)(el.Button,{icon:R1,onClick:p,children:(0,$p.__)("Upload","spacepress-admin")})}),children:(0,Sr.jsx)(lH.Suspense,{fallback:null,children:(0,Sr.jsx)(iH,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map(cH):cH(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,$p.__)("Media list","spacepress-admin")})})})]})}var lH,dH,el,bb,pH,$p,uH,fH,Sr,aQ,cH,xb=a(()=>{"use strict";lH=c(P(),1),dH=c(Wp(),1),el=c(At(),1),bb=c(ye(),1),pH=c(tH(),1),$p=c($e(),1);et();uH=c(Be(),1),fH=c(Ep(),1);sH();aH();Sr=c(S(),1),aQ=e=>({...(0,pH.transformAttachment)(e),type:e.media_type}),cH=e=>aQ(e);(0,dH.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>dR,10)});import{useEntityValidity as cQ}from"@spacepress-admin/admin-toolkit";import{useParams as mH}from"@wordpress/route";function lQ(){let e=mH({from:"/collections/$collection/$slug",shouldThrow:!1}),t=mH({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,tl.useSelect)(i=>{let s=i(Gp.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,ha.jsx)(Rr.Suspense,{fallback:null,children:(0,ha.jsx)(pQ,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function dQ({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:u,collectionSpec:f,defaults:m,fromNative:h,toNative:b,useLoad:v,object:g,map:y}=r,[x]=(0,Rr.useState)(()=>new i),{setIsEntityValid:C}=cQ(),{lockPostSaving:w,unlockPostSaving:_,lockPostAutosaving:R,unlockPostAutosaving:k}=(0,tl.useDispatch)(Gp.store),E=v(()=>f(e),[e]),{base:N,edited:M,pending:O}=(0,tl.useSelect)(B=>{let V=B(pR.store);return{base:V.getEntityRecord("postType",t,o),edited:V.getEditedEntityRecord("postType",t,o),pending:V.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:U}=(0,tl.useDispatch)(pR.store),{record:A,values:L,omit:I}=(0,Rr.useMemo)(()=>{let B=N&&M&&{...M,meta:{...y(g(N).meta??{}),...y(g(M).meta??{})}},V=E.kind==="ready"&&B?h(E.value,B):void 0;if(!n&&E.kind==="ready"&&V){let{role:Y}=u(),$=m(E.value.columns,F=>p(F.create,Y)),Q=h(E.value,O??{});for(let[F,W]of Object.entries($))V[F]==null&&!(F in Q)&&(V[F]=W)}let H=E.kind==="ready"?[E.value.primaryKey,E.value.title??"",E.value.content??"",E.value.slug??"","status","publishedAt"]:[];return{record:B,values:V,omit:H}},[E,N,M,O,n,p,u,m,h,y,g]),D=l(E.kind==="ready"&&L?{fields:E.value.columns,values:L,objects:x,omit:I,editing:n}:void 0),X=D.valid;return(0,Rr.useEffect)(()=>{let B=`spacepress-fields:${e}/${o}`;return C(X),X||(w(B),R(B)),()=>{_(B),k(B),C(!0)}},[X,e,o,C,w,_,R,k]),A?(0,ha.jsx)(Gp.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:E.kind!=="ready"?(0,ha.jsx)(d,{state:E}):(0,ha.jsx)(s,{fields:E.value.columns,editing:n,values:L??{},objects:x,jsonDrafts:D,omit:I,onChange:(B,V)=>{let H=b(E.value,{[B]:V});U("postType",t,o,{...H,...H.meta?{meta:{...y(g(O??{}).meta??{}),...g(H.meta??{})}}:{}})}})}):null}var Rr,gH,Gp,tl,pR,ha,pQ,hH=a(()=>{"use strict";Rr=c(P(),1),gH=c(nS(),1),Gp=c(ci(),1),tl=c(Be(),1),pR=c(Jt(),1),ha=c(S(),1);pQ=(0,Rr.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,ha.jsx)(dQ,{...o,collection:n,schemaMod:e})}}});(0,gH.registerPlugin)("spacepress-admin-content-fields",{render:lQ})});import{unlock as uQ}from"@spacepress-admin/admin-toolkit";var bH,xH=a(()=>{"use strict";bH=c(Wp(),1);(0,bH.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=uQ(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});var li=a(()=>{"use strict"});var mQ,qLe,ls=a(()=>{"use strict";li();mQ=new Map([["published","publish"],["scheduled","future"]]),qLe=new Map([...mQ].map(([e,t])=>[t,e]))});var vH,gQ,ds=a(()=>{"use strict";vH=c(S(),1),gQ=c(P(),1)});var _H,ol,JLe,ba=a(()=>{"use strict";_H=c(S(),1),ol=c(P(),1);ls();ds();JLe=(0,ol.createContext)(null)});function Wt(e,t="default",o){return{...hQ[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",o].filter(Boolean).join(" ")}}var hQ,Un=a(()=>{"use strict";hQ={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var SH,RH,o3e,mR=a(()=>{"use strict";SH=c(S(),1),RH=c(P(),1);Un();o3e=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var hR,di,u3e,bR=a(()=>{"use strict";hR=c(S(),1),di=c(P(),1);Un();ls();li();ba();mR();ds();u3e=(0,di.createContext)(null)});function xR(e,t){return t?t.kind==="text"?pi(e).trim()?[pi(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(o=>xR(o,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([o,n])=>xR(e[o],n)):[]:[]}function kH(e,t,o,n){let r=e.map(s=>({title:s.some(l=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[l]?.label??"")),text:s.flatMap(l=>xR(o[l],t[l])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r[0];return{title:i?.text??`Section ${n+1}`,summary:r.find(s=>s!==i)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function vQ({path:e,field:t,value:o,...n}){let{onChange:r,createItem:i,activePath:s}=n,l=Array.isArray(o)?o:[],d=t.item??{kind:"text"},p=f=>{let m=l.slice();f(m),r(e,m)},u=(f,m)=>p(h=>h.splice(m,0,...h.splice(f,1)));return(0,he.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,he.jsx)("legend",{children:t.label}),l.map((f,m)=>{let h=`${e}.${m}`,b=`${t.label??"Item"} ${m+1}`,v=s===h||s?.startsWith(h+".");return(0,he.jsxs)("div",{className:"sp-ui-content-item","data-active":v||void 0,children:[(0,he.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,he.jsx)("span",{children:m+1}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:yc,label:`Move ${b} up`,disabled:m===0,onClick:()=>u(m,m-1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:xc,label:`Move ${b} down`,disabled:m===l.length-1,onClick:()=>u(m,m+1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:Vd,label:`Duplicate ${b}`,onClick:()=>p(g=>g.splice(m+1,0,structuredClone(f)))}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:v1,label:`Remove ${b}`,disabled:l.length<=(t.minItems??0),onClick:()=>p(g=>g.splice(m,1))})]}),(0,he.jsx)(yR,{...n,path:h,field:{...d,label:d.label||b},value:f,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,he.jsxs)(ho,{...Wt("secondary","compact"),onClick:()=>p(f=>f.push(i(d))),children:[(0,he.jsx)(ho.Icon,{icon:s1})," Add"]})]})}function yR({path:e,field:t,value:o,required:n,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:l,activePath:d}=i,p=t.label||e,u={label:p,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,he.jsx)(vQ,{...i,path:e,field:t,value:o});case"object":return(0,he.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":p,children:Object.entries(t.fields??{}).map(([f,m])=>(0,he.jsx)(yR,{...i,path:`${e}.${f}`,field:{...m,label:m.label||f},value:o?.[f],required:t.required?.includes(f)},f))});case"boolean":return(0,he.jsx)(tS,{label:p,checked:!!o,onCheckedChange:f=>s(e,f)});case"choice":{let f=(t.options??[]).map(b=>({label:b,value:b})),m=n?f:[{label:"Not set",value:null},...f],h=pi(o)||(n?t.options?.[0]:null)||null;return(0,he.jsx)(KD,{...u,items:m,value:m.find(b=>b.value===h)??null,onValueChange:b=>s(e,b?.value??void 0)})}case"media":return(0,he.jsxs)("div",{className:"sp-ui-content-media",children:[l({value:pi(o),label:p,onSelect:f=>s(e,f)}),(0,he.jsx)(Sp,{...u,label:`${p} address`,value:pi(o),onValueChange:f=>s(e,f)})]});case"number":return(0,he.jsx)(Sp,{...u,type:"number",value:pi(o),onValueChange:f=>s(e,f===""?void 0:Number(f))});case"url":return(0,he.jsx)(Sp,{...u,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:pi(o),onValueChange:f=>s(e,f)});default:return(0,he.jsx)(oS,{...u,rows:1,value:pi(o),onValueChange:f=>s(e,f),onKeyDown:f=>{f.key==="Enter"&&!f.nativeEvent.isComposing&&f.preventDefault()}})}}function _Q({keys:e,label:t,values:o,onChange:n,activePath:r}){let i=(0,Co.useId)();return(0,he.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,he.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,he.jsx)(Fn,{role:"group","aria-labelledby":i,children:(0,he.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,l)=>(0,he.jsx)("textarea",{rows:1,value:pi(o[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${l+1} of ${e.length}`,onChange:d=>n(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function SQ({keys:e,fields:t,values:o,required:n,...r}){let i=e.filter(l=>t[l]?.kind==="text"&&!/ alt$/i.test(t[l]?.label??"")),s=i.length>1;return(0,he.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,he.jsx)(_Q,{...r,keys:i,values:o,label:t[i[0]]?.label??"Text"}),e.filter(l=>t[l]&&!(s&&i.includes(l))).map(l=>(0,he.jsx)(yR,{...r,path:l,field:t[l],value:o[l],required:n?.includes(l)},l))]})}function RQ(e,t){let o=[];for(let n of e){let r=!1;for(let i of n){let s=t[i]?.shared,l=o.at(-1);l&&l.shared?.name===s?.name&&l.shared?.where===s?.where?r?l.lines.at(-1).push(i):l.lines.push([i]):o.push({shared:s,lines:[[i]]}),r=!0}}return o}function CQ({shared:e,children:t}){let o=(0,Co.useId)();return(0,he.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,he.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,he.jsx)(qe,{icon:ph,size:20}),(0,he.jsx)("h3",{id:o,children:e.name}),e.pages.length>1?(0,he.jsxs)("details",{children:[(0,he.jsx)("summary",{children:e.where}),(0,he.jsx)("ul",{children:e.pages.map(n=>(0,he.jsx)("li",{children:n},n))})]}):(0,he.jsx)("p",{children:e.where})]}),t]})}function EH({fields:e,sections:t,required:o,values:n,held:r,active:i,onChange:s,onReveal:l,createItem:d,renderMedia:p}){let u=(0,Co.useMemo)(()=>{let E=(t??[]).map(O=>O.map(U=>U.filter(A=>e[A])).filter(U=>U.length)).filter(O=>O.length),N=new Set(E.flat(2)),M=Object.keys(e).filter(O=>!N.has(O)).map(O=>[O]);return M.length?[...E,M]:E},[e,t]),[f,m]=(0,Co.useState)(null),[h,b]=(0,Co.useState)(""),v=(0,Co.useRef)(null),g=(0,Co.useRef)(null),y=u.length<2,x=y?0:f;(0,Co.useEffect)(()=>{i?.path===null&&m(null);let E=i?.path;if(!E)return;let N=u.findIndex(M=>M.flat().includes(wQ(E)));N>=0&&m(N)},[i,u]),(0,Co.useEffect)(()=>{i&&v.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,x]),(0,Co.useEffect)(()=>{g.current&&(v.current?.querySelector(g.current)?.focus(),g.current=null)},[x]);let C=r?.map(E=>(0,he.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",E," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},E));if(!u.length)return C?.length?(0,he.jsx)("div",{className:"sp-ui-content",children:C}):null;let w={onChange:s,createItem:d,renderMedia:p,activePath:i?.path??void 0},_=(0,he.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function R(E){m(E),l?.(u[E].flat())}if(x===null||!u[x]){let E=h.trim().toLowerCase(),N=u.map((M,O)=>({index:O,shared:M.flat().every(U=>e[U]?.shared),...kH(M,e,n,O)})).filter(M=>M.search.includes(E));return(0,he.jsxs)("div",{ref:v,className:"sp-ui-content",children:[C,_,u.length>8&&(0,he.jsx)(Oh,{"aria-label":"Search page content",placeholder:"Search",value:h,onValueChange:b}),(0,he.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:N.map(M=>(0,he.jsx)("li",{children:(0,he.jsxs)("button",{type:"button","data-section":M.index,onClick:()=>{g.current="h2",R(M.index)},children:[(0,he.jsx)("span",{children:M.title}),M.shared&&(0,he.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,he.jsx)(qe,{icon:ph,size:20})}),M.summary&&(0,he.jsx)("small",{children:M.summary})]})},M.index))}),!N.length&&(0,he.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let k=u[x];return(0,he.jsxs)("div",{ref:v,className:"sp-ui-content",children:[C,_,!y&&(0,he.jsxs)("div",{className:"sp-ui-content-head",children:[(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:Gs,label:"All sections",onClick:()=>{g.current=`[data-section="${x}"]`,m(null)}}),(0,he.jsx)("h2",{tabIndex:-1,children:kH(k,e,n,x).title}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:yc,label:"Previous section",disabled:x===0,onClick:()=>R(x-1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:xc,label:"Next section",disabled:x===u.length-1,onClick:()=>R(x+1)})]}),(0,he.jsx)("div",{className:"sp-ui-content-fields",children:RQ(k,e).map(E=>{let N=E.lines.map(M=>(0,he.jsx)(SQ,{...w,keys:M,fields:e,values:n,required:o},M[0]));return E.shared?(0,he.jsx)(CQ,{shared:E.shared,children:N},E.lines[0][0]):N})},x)]})}var he,Co,wQ,pi,TH=a(()=>{"use strict";he=c(S(),1);wt();et();Co=c(P(),1);Un();wQ=e=>e.split(".")[0],pi=e=>typeof e=="string"||typeof e=="number"?String(e):""});var wR,Kp,vb=a(()=>{"use strict";wR=c(S(),1),Kp=c(P(),1);Un();ls();li();mR();bR();ba();ds()});var vR=a(()=>{"use strict";li()});var _R,Xp,U3e,NH=a(()=>{"use strict";_R=c(S(),1),Xp=c(P(),1);Un();vR();ls();li();ba();ds();U3e=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var SR,DQ,RR=a(()=>{"use strict";SR=c(S(),1),DQ=c(P(),1);ls();li();vb();Un();vR();ba();ds()});var CR,_b,AH=a(()=>{"use strict";CR=c(S(),1),_b=c(P(),1);Un();ls();li();vb();RR();ba();ds()});var MH,OH=a(()=>{"use strict";MH=c(S(),1);Un();ds()});var DH,LH=a(()=>{"use strict";DH=c(S(),1);Un()});var VH=a(()=>{"use strict";li();ls();ba();Un();bR();TH();vb();NH();AH();RR();OH();LH()});var xa=Ze((AVe,FH)=>{"use strict";FH.exports=window.wp.blockEditor});var Rb,kR,Sb,HH,BH,Cr,LQ,jH=a(()=>{"use strict";VH();Rb=c(xa(),1),kR=c(Wp(),1),Sb=c($e(),1),HH=c(Be(),1),BH=c(ci(),1);wt();Cr=c(S(),1),LQ=({value:e,onSelect:t})=>(0,Cr.jsxs)(Cr.Fragment,{children:[e&&(0,Cr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,Cr.jsx)(Rb.MediaUploadCheck,{children:(0,Cr.jsx)(Rb.MediaUpload,{allowedTypes:["image"],onSelect:o=>t(o.url),render:({open:o})=>(0,Cr.jsx)(ho,{...Wt("secondary","compact"),onClick:o,children:e?(0,Sb.__)("Replace image","spacepress-admin"):(0,Sb.__)("Choose image","spacepress-admin")})})})]});(0,kR.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,HH.select)(BH.store).getCurrentPostType()==="sp_tsx_page"?(0,Sb.__)("Content","spacepress-admin"):e);(0,kR.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,Cr.jsx)(EH,{...t,renderMedia:LQ}))});function zH(e,t){for(let o of["fill","stroke"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n==="none"?"none":"currentColor")}for(let o of["stroke-width","stroke-linecap","stroke-linejoin"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n)}}function VQ(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill","currentColor"),zH(t,n);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),zH(r,i),n.append(i)}return n}function Cb(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function GH(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return VQ(e,o);if(!$H.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=Cb(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=GH(e,s);l&&r.append(l)}return r}function qH(e){return Array.from(e.attributes).filter(({name:t})=>FQ.test(t))}function UH(e,t,o=!0){let n=new Set,r=new Map;for(let d of t)for(let{name:p,value:u}of qH(d))p==="class"?d.classList.forEach(f=>n.add(f)):p.startsWith("data-")&&!e.hasAttribute(p)&&r.set(p,u);let i=Array.from(n).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,p)=>e.setAttribute(p,d)),o&&(e.dataset.spNested="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((d,p)=>e.removeAttribute(p)),delete e.dataset.spNested}}function ER(e,t){let o=[];for(let n=e.parentElement;n&&n!==t;n=n.parentElement)o.unshift(n);return o}function WH(e,t,o){let n=null,r;function i(){if(n&&e.contains(n))return;let l=e.querySelector(t);l&&(r?.(),n=l,r=o(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function TR(e,t,o){let n=e.ownerDocument,r=e.contains(n.activeElement)?n.activeElement:null,i=n.getSelection(),{anchorNode:s,anchorOffset:l=0,focusNode:d,focusOffset:p=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,o):t.insertBefore(e,o),r&&n.hasFocus()&&n.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,l,d,p)}function HQ(e,t){let{removeChild:o,insertBefore:n}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):o.call(this,r)},e.insertBefore=function(r,i){return n.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function BQ(e,t,o){let n=e.createElement("template");n.innerHTML=t;let r=n.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),l=new Set;for(let p=r[0].parentElement;p;p=p.parentElement)l.add(p);function d(p,u){for(let f of Array.from(p.childNodes))if(f===r[0])u.append(s);else if(l.has(f)){let m=f,h=e.createElement($H.has(m.localName)?m.localName:"div");for(let{name:b,value:v}of qH(m))h.setAttribute(b,v);u.append(h),d(m,h)}else if(!o){let m=GH(e,f);m&&u.append(m)}}return d(n.content,i),{root:i,page:s}}function jQ(e,t,o,n){let r=e.ownerDocument,i=BQ(r,t,o);if(!i)return;let{root:s,page:l}=i,d=[l],p=s.querySelectorAll("h1[data-sp-title]"),u=p.length===1?p[0]:null,f=r.createElement("div");f.hidden=!0,u?u.replaceWith(f):l.before(f),d.push(f);let m=ER(f,s),h=ER(l,s),b=[];if(n)for(let w of s.querySelectorAll("[data-sp-image-field]")){let _=w.dataset.spImageField;if(!_||!Object.hasOwn(n.fields,_))continue;let R=r.createElement("span");R.style.display="contents",w.replaceWith(R),b.push({target:R,field:_,kind:n.fields[_],original:{src:w.getAttribute("src"),alt:w.getAttribute("alt")??"",className:w.className}}),d.push(R)}let v=new Set([s]);for(let w of d){v.add(w);for(let _ of ER(w,s))v.add(_)}for(let w of v)if(!d.includes(w))for(let _ of Array.from(w.children))v.has(_)||_.setAttribute("inert",""),_!==l&&_.setAttribute(_.contains(l)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let g=new Map,y=HQ(e,g);function x(w,_,R){return WH(e,w,k=>{let E=r.createComment("");k.before(E),g.set(k,E),_===l?TR(k,l,null):TR(k,_.parentNode,_);let N=UH(k,R.slice(-1));return()=>{N(),g.delete(k),e.contains(k)&&TR(k,e,E),E.remove()}})}let C=[x(".is-root-container",l,h),x(".editor-visual-editor__post-title-wrapper",f,m)];return u&&C.push(WH(e,".editor-visual-editor__post-title-wrapper > h1",w=>UH(w,[u],!1))),n&&n.mount(b),()=>{C.forEach(w=>w()),y(),s.remove()}}function UQ(e){let{documentElement:t,body:o,defaultView:n}=e,r=i=>{let s=n?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(o)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function $Q(e){let t=[];for(let{sheet:o}of e.querySelectorAll(WQ))!o||o.disabled||(o.disabled=!0,t.push(o));return()=>{for(let o of t)o.disabled=!1}}function kb(e,t,o,n=!1,r){let i=PR(e,o);return i?.render(t,n,r),i?.dispose}function PR(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(y,x=!1,C){i=()=>{n?.();let w=y?jQ(e,y,x,C):void 0,_=UQ(o);n=()=>{_(),w?.()}},d()}let l=!1;function d(){r||l||(i?.(),i=void 0)}function p(){r--,d()}function u(y){l=y.type==="compositionstart",l||setTimeout(d)}o.addEventListener("compositionstart",u),o.addEventListener("compositionend",u);let f=o.createElement("style");f.textContent=zQ+`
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
	`,t.length>0&&(f.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),o.head.append(f);let m,h=t.map(y=>{let x=o.createElement("link");return x.rel="stylesheet",x.href=y,x.onload=()=>{m??=$Q(o),p()},x.onerror=p,o.head.append(x),x}),b=t.length>0&&!e.classList.contains("spacepress-app");b&&e.classList.add("spacepress-app");function v(){o.removeEventListener("compositionstart",u),o.removeEventListener("compositionend",u),i=void 0,n?.(),f.remove(),m?.(),b&&e.classList.remove("spacepress-app");for(let y of h)y.onload=y.onerror=null,y.remove()}function g(y,x){return y===e&&x.length===t.length&&x.every((C,w)=>C===t[w])}return{matches:g,render:s,dispose:v}}function Eb(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var $H,FQ,zQ,WQ,Tb=a(()=>{"use strict";$H=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));FQ=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;zQ=`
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
`;WQ=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function NR(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Zp(e){return NR(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function GQ(e){return NR(e)?Zp({...Zp(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function KH({postType:e,postId:t,slot:o,interact:n}){let r=(0,Ab.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:u,writable:f,loaded:m}=(0,Ab.useSelect)(g=>{let y=g(Pb.store),x=y.getEntityRecord("postType",e,t),C=y.getEntityRecordEdits("postType",e,t)?.meta,w=x&&"meta"in x&&NR(x.meta)?x.meta:void 0,_=C&&Object.hasOwn(C,i)?C[i]:w?.[i],R=s==="media"&&typeof _=="number"&&_>0?y.getEntityRecord("postType","attachment",_):null;return{loaded:!!w,value:_,attachment:R,writable:!!w&&Object.hasOwn(w,i)&&y.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),h=m?s==="media"?GQ(u):Zp(p):Zp(d),b=Cb(h.src),v=b&&(0,Nb.jsx)("img",{className:d.className,src:b,alt:h.alt??"",width:h.width,height:h.height});return!f||n?(0,IR.createPortal)(v,l):(0,Nb.jsx)(dR,{allowedTypes:["image"],render:({open:g})=>(0,IR.createPortal)((0,Nb.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:g,"aria-label":b?(0,Ib.__)("Replace image","spacepress-admin"):(0,Ib.__)("Add image","spacepress-admin"),children:v||(0,Ib.__)("Add image","spacepress-admin")}),l),onSelect:g=>{let y=Array.isArray(g)?g[0]:g;if(!y||y.media_type!=="image"||!Cb(y.url))return;let x=r.select(YH.store),C=r.select(Pb.store);if(!l.isConnected||x.getCurrentPostType()!==e||String(x.getCurrentPostId())!==t||C.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let w=C.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:R}=Zp(y.media_details),k=s==="media"?y.id:{src:y.url,alt:y.alt??"",...typeof _=="number"&&{width:_},...typeof R=="number"&&{height:R}};r.dispatch(Pb.store).editEntityRecord("postType",e,t,{meta:{...w,[i]:k}})}})}var IR,Ab,Pb,YH,Ib,Nb,XH=a(()=>{"use strict";IR=c(ye(),1),Ab=c(Be(),1),Pb=c(Jt(),1),YH=c(ci(),1),Ib=c($e(),1);xb();Tb();Nb=c(S(),1)});import{speak as QH}from"@wordpress/a11y";function AR(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function ZH(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!AR(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function qQ({target:e,source:t,position:o,finish:n}){let r=(0,_n.useSelect)(kr.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,_n.useDispatch)(kr.store),{setIsInserterOpened:p}=(0,_n.useDispatch)(Mb.store),u=(0,_n.useSelect)(v=>ZH(v(kr.store),e,t,o),[e,t,o]);if(!u)return null;function f(){let v=ZH(r,e,t,o);v&&(n(),t?(l([t],r.getBlockRootClientId(t),v.root,v.index),d(t),QH((0,Yt.__)("Block moved.","spacepress-admin"))):p({rootClientId:v.root,insertionIndex:v.index}))}let m=()=>void s(u.root,u.marker),h=()=>void i(),b={before:t?(0,Yt.__)("Move before","spacepress-admin"):(0,Yt.__)("Insert before","spacepress-admin"),inside:t?(0,Yt.__)("Move inside","spacepress-admin"):(0,Yt.__)("Insert inside","spacepress-admin"),after:t?(0,Yt.__)("Move after","spacepress-admin"):(0,Yt.__)("Insert after","spacepress-admin")};return(0,no.jsx)(Wn.MenuItem,{icon:{before:yc,inside:L0,after:xc}[o],onFocus:m,onBlur:h,onMouseEnter:m,onMouseLeave:h,onClick:f,children:b[o]})}function JH({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,_n.useDispatch)(kr.store),i=(0,_n.useSelect)(d=>d(kr.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,nl.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,no.jsxs)(Wn.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Yt.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,no.jsx)(kr.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function eB(){let[e,t]=(0,nl.useState)(null),[o,n]=(0,nl.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,_n.useDispatch)(kr.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,_n.useDispatch)(Mb.store),d=(0,_n.useSelect)(y=>y(Mb.store).isInserterOpened(),[]),{target:p,parent:u,children:f,canMove:m,validSource:h}=(0,_n.useSelect)(y=>{let x=y(kr.store),C=x.getSelectedBlockClientId(),w=R=>x.getBlockEditingMode(R)!=="disabled",_=C&&w(C)?C:null;return{target:_,parent:_&&x.getBlockParents(_,!0).find(w),children:_&&o&&!x.areInnerBlocksControlled(_)?x.getBlockOrder(_):null,canMove:o&&_&&AR(x,_),validSource:!e||AR(x,e)}},[e,o]);(0,nl.useEffect)(()=>{h?e&&p&&p!==e&&n(!0):t(null)},[e,p,h]);function b(){i(),n(!1)}function v(){t(null),b()}function g(y){b(),r(y)}return(0,no.jsx)(Wn.DropdownMenu,{label:e?(0,Yt.__)("Place block","spacepress-admin"):(0,Yt.__)("Block placement","spacepress-admin"),text:e?(0,Yt.__)("Place","spacepress-admin"):void 0,icon:Wg,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:y=>{if(!y)return b();d&&l(!1),n(!0)},children:()=>(0,no.jsxs)(no.Fragment,{children:[p&&p!==e&&(0,no.jsxs)(Wn.MenuGroup,{children:[["before","inside","after"].map(y=>(0,no.jsx)(qQ,{target:p,source:e,position:y,finish:v},y)),!e&&m&&(0,no.jsx)(Wn.MenuItem,{icon:Wg,info:(0,Yt.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),QH((0,Yt.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Yt.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,no.jsx)(Wn.MenuItem,{onClick:()=>{v(),r(e)},children:(0,Yt.__)("Cancel move","spacepress-admin")}),(0,no.jsxs)(Wn.MenuGroup,{label:(0,Yt.__)("Select","spacepress-admin"),children:[u&&(0,no.jsx)(JH,{id:u,choose:g}),f?.map((y,x)=>(0,no.jsx)(JH,{id:y,index:x,choose:g},y)),(0,no.jsx)(Wn.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Yt.__)("Open List View","spacepress-admin")})]})]})})}var nl,kr,Wn,_n,Mb,Yt,no,tB=a(()=>{"use strict";nl=c(P(),1),kr=c(xa(),1),Wn=c(At(),1),_n=c(Be(),1),Mb=c(ci(),1),Yt=c($e(),1);et();no=c(S(),1)});var Ob=Ze((zVe,oB)=>{"use strict";oB.exports=window.wp.blocks});function YQ(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function nB({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,rl.useState)(null),[s,l]=(0,rl.useState)(null),d=(0,il.useSelect)(Db.store),{selectBlock:p,duplicateBlocks:u,mergeBlocks:f}=(0,il.useDispatch)(Db.store),{setIsListViewOpened:m}=(0,il.useDispatch)(MR.store),{order:h,current:b,multiple:v,canDuplicate:g,listOpen:y}=(0,il.useSelect)(w=>{let _=w(Db.store),R=_.getBlockOrder(),k=_.getSelectedBlockClientId(),N=[k&&_.getBlockHierarchyRootClientId(k),s,R[o??0],R[0]].find(O=>O!=null&&R.includes(O)),M=N&&_.getBlockName(N);return{order:R,current:N,multiple:_.hasMultiSelection(),canDuplicate:M&&_.getBlockEditingMode(N)==="default"&&(0,Lb.hasBlockSupport)(M,"multiple",!0)&&_.canInsertBlockType(M,""),listOpen:w(MR.store).isListViewOpened()}},[s,o]),x=(r??t)&&!v;if((0,rl.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,rl.useLayoutEffect)(()=>{if(!x||!b)return;let w=e.ownerDocument,_=w.createElement("style"),R='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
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
			`),w.head.append(_),e.dataset.spFocus=t?"deck":"section";let k=E=>{if(E.defaultPrevented||E.isComposing||E.key!=="Backspace"&&E.key!=="Delete")return;let N=E.key==="Backspace",M=N?-1:1;if(!d.getAdjacentBlockClientId(b,M))return;let O=YQ(w,N);if(!O||O!==b&&d.getBlockRootClientId(O)!==b)return;let U=O!==b&&d.getAdjacentBlockClientId(O,M);if(U&&N)return;E.preventDefault();let A=d.getBlockName(O);U&&A&&d.canRemoveBlock(O)&&d.canRemoveBlock(U)&&(0,Lb.getBlockType)(A)?.merge&&f(O,U)};return e.addEventListener("keydown",k,!0),w.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",k,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+R)?.scrollIntoView({block:"center"})}},[e,b,x,t,d,f]),!b||h.length<2&&!x&&!t)return null;let C=h.indexOf(b);return(0,Sn.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Sn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:M0,label:t?(0,Er.__)("Focus slide","spacepress-admin"):(0,Er.__)("Focus section","spacepress-admin"),"aria-pressed":x,disabled:v,onClick:()=>i(!x)}),x&&(0,Sn.jsxs)(Sn.Fragment,{children:[(0,Sn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Gs,label:t?(0,Er.__)("Previous slide","spacepress-admin"):(0,Er.__)("Previous section","spacepress-admin"),disabled:C===0,onClick:()=>void p(h[C-1],null)}),(0,Sn.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,Er.__)("Toggle List View","spacepress-admin"),"aria-pressed":y,onClick:()=>void m(!y),children:(0,Sn.jsxs)("span",{"aria-live":"polite",children:[C+1," / ",h.length]})}),(0,Sn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Od,label:t?(0,Er.__)("Next slide","spacepress-admin"):(0,Er.__)("Next section","spacepress-admin"),disabled:C===h.length-1,onClick:()=>void p(h[C+1],null)}),n&&g&&(0,Sn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:r1,label:t?(0,Er.__)("Duplicate slide","spacepress-admin"):(0,Er.__)("Duplicate section","spacepress-admin"),onClick:()=>void u([b])})]})]})}var rl,Db,Lb,il,MR,Er,Sn,rB=a(()=>{"use strict";rl=c(P(),1),Db=c(xa(),1),Lb=c(Ob(),1),il=c(Be(),1),MR=c(ci(),1),Er=c($e(),1);et();wt();Sn=c(S(),1)});var Vb=Ze((GVe,iB)=>{"use strict";iB.exports=window.wp.preferences});function Bb(e){return(0,Hb.useSelect)(t=>!!t(OR.store).get(al,e),[e])}function cB(e,t,o,n){let[r,i]=(0,fi.useState)("design"),[s,l]=(0,fi.useState)(!1);(0,fi.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=t==="sp_tsx_page",p=d?"content":s?"interact":r;function u(m){m!=="interact"&&i(m),l(m==="interact")}(0,fi.useLayoutEffect)(()=>{if(!e||n)return;e.dataset.spEditorMode=p;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,n,p,d]),(0,fi.useLayoutEffect)(()=>{if(!e||n)return;let m=e.ownerDocument.createElement("style");return m.textContent=KQ,e.ownerDocument.head.append(m),()=>m.remove()},[e,n]);let f=Bb("markFields");return(0,fi.useLayoutEffect)(()=>{e&&!n&&e.toggleAttribute("data-sp-mark-fields",f&&p==="content")},[e,n,f,p]),{mode:p,fixed:d,choose:u,exit:()=>l(!1)}}function lB({mode:e,choose:t}){let o={content:{icon:_1,title:(0,ui.__)("Content","spacepress-admin"),info:(0,ui.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Ui,title:(0,ui.__)("Design","spacepress-admin"),info:(0,ui.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:o1,title:(0,ui.__)("Interact","spacepress-admin"),info:(0,ui.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,sl.jsx)(ps.DropdownMenu,{label:(0,ui.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:$s,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,sl.jsx)(ps.MenuGroup,{children:["content","design","interact"].map(r=>(0,sl.jsx)(ps.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function dB({body:e,exit:t}){return(0,fi.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,sl.jsx)("div",{className:"spacepress-interact-exit",children:(0,sl.jsx)(ps.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ui.__)("Back to editing","spacepress-admin")})})}var fi,ps,ui,Hb,OR,sl,al,ya,sB,aB,Fb,KQ,DR=a(()=>{"use strict";fi=c(P(),1),ps=c(At(),1),ui=c($e(),1);et();Hb=c(Be(),1),OR=c(Vb(),1),sl=c(S(),1),al="spacepress-admin";(0,Hb.dispatch)(OR.store).setDefaults(al,{markFields:!0,pageStyles:!0});ya=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",sB="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",aB="[data-sp-shared][data-sp-shared]",Fb=":not(:focus-visible, :hover, [data-sp-revealed])",KQ=`
	${ya} [data-sp-edit] { cursor: text }
	${ya} :is([data-sp-edit], [data-sp-edit-media], ${sB}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. */
	body[data-sp-mark-fields] ${ya} :is([data-sp-edit], [data-sp-edit-media])${Fb},
	body[data-sp-mark-fields] ${ya} ${sB}${Fb} {
		outline: 1px dashed color-mix(in srgb, currentColor 45%, transparent);
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${ya} :is(span, a, b, strong, em, i, code)[data-sp-edit]${Fb} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${ya} ${aB}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${ya} ${aB}${Fb} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function LR(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function mB(e,t){return t.isValid&&LR(e,t.clientId)&&(0,Do.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>mB(e,o))}function pB(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>LR(e,i)))return{};let n=new Set(t.filter(i=>(0,Do.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,Do.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&mB(e,s)&&e.getBlockParents(i).every(l=>LR(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function uB(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,Do.createBlock)(e,n)}function gB(e){let[t,o]=(0,wa.useState)(!1),[n]=(0,wa.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,$t.jsxs)($t.Fragment,{children:[(0,$t.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:_c,label:(0,mi.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,$t.jsx)(XQ,{names:n,...e,close:()=>o(!1)})]}):null}function XQ({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,wa.useState)(""),[s,l]=(0,wa.useState)(),d=(0,Jp.useSelect)(cl.store),{insertBlocks:p}=(0,Jp.useDispatch)(cl.store),u=(0,Jp.useSelect)(g=>pB(g(cl.store),e),[e]),f=Object.entries(u).flatMap(([g,y])=>{let x=(0,Do.getBlockType)(g);if(!x)return[];let C=y&&(Do.getBlockLabel??Do.__experimentalGetBlockLabel)(x,y.attributes,"list-view"),w=x.title;return[w,C].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:g,title:w,label:C,block:y}]:[]}),m=f.find(g=>g.name===s)??f[0],h=(0,wa.useMemo)(()=>m&&uB(m.name,m.block),[m?.name,m?.block]),b=(0,fB.useRefEffect)(g=>Eb(g,".block-editor-block-preview__content iframe",y=>kb(y,t,o,!0)),[t,o]);function v(){let g=pB(d,e);if(!m||!Object.hasOwn(g,m.name))return;let{index:y,rootClientId:x}=d.getBlockInsertionPoint(),C=uB(m.name,g[m.name]);n(),p([(0,Do.cloneSanitizedBlock)(C)],y,x,!0,null)}return(0,$t.jsx)(ll.Modal,{title:(0,mi.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,$t.jsxs)("div",{className:"spacepress-components",children:[(0,$t.jsxs)("div",{className:"spacepress-components__browse",children:[(0,$t.jsx)(ll.SearchControl,{label:(0,mi.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,$t.jsx)("div",{className:"spacepress-components__list",children:f.map(({name:g,title:y,label:x})=>(0,$t.jsxs)("button",{type:"button","aria-pressed":m.name===g,onClick:()=>l(g),children:[y,x&&x!==y&&(0,$t.jsx)("span",{children:x})]},g))})]}),h?(0,$t.jsxs)("div",{className:"spacepress-components__detail",children:[(0,$t.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,$t.jsx)(cl.BlockPreview,{blocks:h},m.name)}),(0,$t.jsx)(ll.Button,{variant:"primary",onClick:v,children:(0,mi.sprintf)((0,mi.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,$t.jsx)("p",{role:"status",children:r?(0,mi.__)("No matching components.","spacepress-admin"):(0,mi.__)("No components can be inserted here.","spacepress-admin")})]})})}var wa,cl,Do,fB,ll,Jp,mi,$t,hB=a(()=>{"use strict";wa=c(P(),1),cl=c(xa(),1),Do=c(Ob(),1),fB=c(Yr(),1);Tb();ll=c(At(),1),Jp=c(Be(),1),mi=c($e(),1);et();wt();$t=c(S(),1)});import{unlock as ZQ}from"@spacepress-admin/admin-toolkit";function xB({postId:e,current:t}){return(0,$n.jsx)(Pr.DropdownMenu,{icon:S0,label:(0,Tr.__)("Spacefast version history","spacepress-admin"),children:({onClose:o})=>(0,$n.jsx)(Pr.MenuGroup,{label:(0,Tr.sprintf)((0,Tr.__)("Current build %s","spacepress-admin"),t),children:(0,$n.jsx)(JQ,{postId:e,onClose:o})})})}function JQ({postId:e,onClose:t}){let[o,n]=(0,Qp.useState)(null),[r,i]=(0,Qp.useState)(!1),s=(0,jb.useSelect)(d=>{let p=d(VR.store).getEditorSettings();return"disableVisualRevisions"in p&&!!p.disableVisualRevisions},[]),{setCurrentRevisionId:l}=ZQ((0,jb.useDispatch)(VR.store));return(0,Qp.useEffect)(()=>{let d=new AbortController;return(0,bB.default)({path:"/spacepress-admin/v1/page-canvas/"+e+"?history=1",signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?n(p):i(!0))}).catch(()=>{d.signal.aborted||i(!0)}),()=>d.abort()},[e]),r?(0,$n.jsx)(Pr.MenuItem,{disabled:!0,children:(0,Tr.__)("Could not load revisions.","spacepress-admin")}):o?o.length?(0,$n.jsx)($n.Fragment,{children:o.map(d=>(0,$n.jsx)(Pr.MenuItem,{disabled:s,info:d.versionId?(0,Tr.sprintf)((0,Tr.__)("Build %s","spacepress-admin"),d.versionId):(0,Tr.__)("Build unknown","spacepress-admin"),onClick:()=>{t(),l(d.id)},children:new Date(d.date).toLocaleString()},d.id))}):(0,$n.jsx)(Pr.MenuItem,{disabled:!0,children:(0,Tr.__)("No saved revisions yet.","spacepress-admin")}):(0,$n.jsx)(Pr.Spinner,{})}var Qp,bB,Pr,jb,VR,Tr,$n,yB=a(()=>{"use strict";Qp=c(P(),1),bB=c(yl(),1),Pr=c(At(),1),jb=c(Be(),1),VR=c(ci(),1),Tr=c($e(),1);et();$n=c(S(),1)});import{errorMessage as QQ}from"@spacepress-admin/admin-toolkit";function vB({postId:e,postType:t}){let[o,n]=(0,va.useState)(!1);return t!=="page"?null:(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Vd,label:(0,Rn.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Kt.jsx)(eee,{postId:e,close:()=>n(!1)},e)]})}function eee({postId:e,close:t}){let[o,n]=(0,va.useState)(""),[r,i]=(0,va.useState)(""),[s,l]=(0,va.useState)(!1),[d,p]=(0,va.useState)(""),[u,f]=(0,va.useState)("");async function m(){if(!(s||!o.trim())){l(!0),p("");try{let h=await(0,wB.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});f(h.edit)}catch(h){p(QQ(h,(0,Rn.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Kt.jsx)(Ir.Modal,{title:u?(0,Rn.__)("Draft created","spacepress-admin"):(0,Rn.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:u?(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("p",{children:(0,Rn.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Kt.jsx)(Ir.Button,{variant:"primary",href:u,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Rn.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Kt.jsxs)("form",{onSubmit:h=>{h.preventDefault(),m()},children:[(0,Kt.jsx)("p",{children:(0,Rn.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Kt.jsx)(Ir.Notice,{status:"error",isDismissible:!1,children:d}),(0,Kt.jsx)(Ir.TextControl,{label:(0,Rn.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Kt.jsx)(Ir.TextControl,{label:(0,Rn.__)("Slug","spacepress-admin"),disabled:s,help:(0,Rn.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Kt.jsx)(Ir.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,Rn.__)("Create draft","spacepress-admin")})]})})}var va,wB,Ir,Rn,Kt,_B=a(()=>{"use strict";va=c(P(),1),wB=c(yl(),1),Ir=c(At(),1);et();Rn=c($e(),1);wt();Kt=c(S(),1)});import{unlock as kB}from"@spacepress-admin/admin-toolkit";function PB(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function RB(e,t){return PB(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function IB(e,t,o){let n=(0,Nr.useSelect)(I=>I(ke).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,Xt.useState)(null),[l,d]=(0,Xt.useState)(null),p=Bb("pageStyles"),[u,f]=(0,Xt.useState)(null),m=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:h,slug:b}=(0,Nr.useSelect)(I=>{let D=m&&I(EB.store).getEntityRecord("postType",e,t);return{status:D&&"status"in D?D.status:void 0,slug:D&&"slug"in D?D.slug:void 0}},[m,e,t]),v=m&&u?.postId===t&&u.postType===e?u:null,g=(0,Xt.useMemo)(()=>v?.styles.length?v.styles:r?.styles??nee,[v,r]);(0,Xt.useEffect)(()=>{if(!m)return;let I=new AbortController;return(0,CB.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:I.signal}).then(D=>{I.signal.aborted||f(D)}).catch(()=>{I.signal.aborted||f({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>I.abort()},[t,e,m,h,b]);let y=(0,Xt.useRef)(null),x=(0,Nr.useSelect)(I=>{if(r?.block==null||y.current===r)return null;let D=I(Gn.store);return D.getCurrentPostType()!==e||String(D.getCurrentPostId())!==t?null:I(zb.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:C}=(0,Nr.useDispatch)(zb.store),w=(0,Nr.useSelect)(I=>{let D=I(zb.store);return!o&&e==="sp_tsx_page"&&!D.hasSelectedBlock()?D.getBlockOrder()[0]??null:null},[o,e]),{enableComplementaryArea:_}=(0,Nr.useDispatch)(tee),R=(0,Xt.useRef)(null);(0,Xt.useEffect)(()=>{!w||R.current===t||(R.current=t,C(w,null),window.matchMedia("(min-width: 782px)").matches&&_("core","edit-post/block"))},[w,t,C,_]);let[k,E]=(0,Xt.useState)([]),N=(0,Xt.useRef)(void 0);(0,Xt.useLayoutEffect)(()=>{if(E([]),!i||!p||!v&&!r){N.current?.dispose(),N.current=void 0;return}N.current?.matches(i,g)||(N.current?.dispose(),N.current=PR(i,g)),N.current?.render(v?.layout,!1,v?.imageFields?{fields:v.imageFields,mount:E}:void 0)},[i,r,v,p,g]);let M=(0,Xt.useRef)(null),O=(0,Xt.useRef)(null),U=(0,pl.useRefEffect)(I=>()=>{N.current?.dispose(),N.current=void 0;let X=Array.from(I.querySelectorAll(".is-root-container > [data-block]")).findIndex(B=>B.matches(".is-selected, .has-child-selected"));O.current=X<0?null:X},[]),A=(0,pl.useRefEffect)(I=>{if(!(!v&&!r))return Eb(I,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',D=>{let X=p?kb(D,v?.layout,g):void 0,B=O.current??r?.block??null;M.current=B;let V=B===null?void 0:RB(D,B);return()=>{V?.(),X?.()}})},[p,r,v,g]),L=(0,pl.useRefEffect)(I=>{let D=M.current;if(D!=null)return M.current=null,RB(I,D);if(r?.block==null||y.current===r)return;let X=()=>{y.current=r};return PB(I,()=>v&&x?I.querySelector('[data-block="'+x+'"]'):null,B=>{B.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),X(),x&&C(x,null)},X)},[r,v,x,C]);return{page:r,site:v,pageStyles:g,images:k,body:i,setBody:s,deck:l===r,styleRef:U,focusRef:L,revisionsRef:A}}function NB({page:e,site:t,pageStyles:o,body:n,deck:r,canvas:i,children:s}){function l(){if(Bn()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(la()??"/")}}let d=(0,pl.useViewportMatch)("medium"),p=(0,Nr.useSelect)(h=>kB(h(Gn.store)).isRevisionsMode(),[]),u=Bb("pageStyles"),{toggle:f}=(0,Nr.useDispatch)(TB.store),m=!!t?.layout||o.length>0;return(0,Et.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,dl.__)("Page editing","spacepress-admin"),children:[e?(0,Et.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ed,label:(0,dl.__)("Back to page","spacepress-admin"),onClick:l}):s,n&&!i.fixed&&(0,Et.jsx)(lB,{...i}),!d&&!p&&(0,Et.jsxs)(Et.Fragment,{children:[(0,Et.jsx)(Gn.EditorHistoryUndo,{size:"compact"}),(0,Et.jsx)(Gn.EditorHistoryRedo,{size:"compact"})]}),(0,Et.jsxs)(oee,{children:[i.mode==="content"&&(0,Et.jsx)(SB,{scope:al,name:"markFields",label:(0,dl.__)("Mark editable text","spacepress-admin")}),m&&(0,Et.jsx)(SB,{scope:al,name:"pageStyles",label:(0,dl.__)("Use page styles","spacepress-admin")})]}),p&&m&&(0,Et.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Pc,label:(0,dl.__)("Use page styles","spacepress-admin"),"aria-pressed":u,onClick:()=>void f(al,"pageStyles")}),e&&n&&!i.fixed&&(0,Et.jsx)(nB,{body:n,deck:r,initial:e.block,design:i.mode==="design"},e.postId),i.mode==="design"&&(0,Et.jsxs)(Et.Fragment,{children:[n&&(0,Et.jsx)(gB,{layout:t?.layout,styles:o}),(0,Et.jsx)(eB,{})]}),t?.canCopyPage&&(0,Et.jsx)(vB,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Et.jsx)(xB,{postId:t.postId,current:t.versionId},t.postId),(e?.history||i.fixed)&&(0,Et.jsx)(Gn.PostLastRevision,{})]})}var Xt,CB,Gn,zb,Nr,EB,pl,dl,TB,Et,tee,SB,oee,nee,AB=a(()=>{"use strict";Xt=c(P(),1),CB=c(yl(),1);Tb();tB();rB();DR();hB();yB();_B();wt();et();Gn=c(ci(),1),zb=c(xa(),1),Nr=c(Be(),1),EB=c(Jt(),1),pl=c(Yr(),1),dl=c($e(),1),TB=c(Vb(),1);Ko();ii();jp();Et=c(S(),1),{interfaceStore:tee,MoreMenuPreferenceItem:SB,ViewMoreMenuGroup:oee}=kB(Gn.privateApis);nee=[]});var MB=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='2e74083022']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2e74083022"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as ree,privateApis as iee}from"@wordpress/route";import{unlock as see,useRouter as aee}from"@spacepress-admin/admin-toolkit";function OB(e,t,o){let n=ree(),r=aee(),i=cee(),s=(0,us.useRef)(t?null:e??null);(0,us.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,us.useCallback)(u=>{n({to:o(u.postType,u.postId)})},[n,o]),d=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,us.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var us,cee,DB=a(()=>{"use strict";us=c(P(),1),{useCanGoBack:cee}=see(iee)});function lee(){let e=(0,VB.useSelect)(t=>t(FB.store).get("core","showIconLabels"),[]);(0,LB.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var LB,VB,FB,HB,BB=a(()=>{"use strict";LB=c(P(),1),VB=c(Be(),1),FB=c(Vb(),1);HB=lee});import{useNavigate as dee}from"@wordpress/route";function UB(e,t,o){let n=dee(),r=(0,Ub.useRef)(null),i=(0,jB.useSelect)(s=>{let l=s(zB.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,Ub.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var Ub,jB,zB,WB=a(()=>{"use strict";Ub=c(P(),1),jB=c(Be(),1),zB=c(Jt(),1)});function qB(e,t){let o=(0,Wb.useSelect)(r=>{let i=r(GB.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!pee.includes(i.code))return null;let s=r(FR.store).getNotices().find(l=>l.id==="editor-save"&&l.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:n}=(0,Wb.useDispatch)(FR.store);(0,$B.useEffect)(()=>{o&&n(o,{id:"editor-save"})},[o,n])}var $B,Wb,GB,FR,pee,YB=a(()=>{"use strict";$B=c(P(),1),Wb=c(Be(),1),GB=c(Jt(),1),FR=c(Ep(),1),pee=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as uee,useLinkProps as fee}from"@wordpress/route";import{unlock as mee,SiteIconBackButton as gee}from"@spacepress-admin/admin-toolkit";function KB(){let{permalink:e,label:t}=(0,eu.useSelect)(n=>{let r=n(gi.store),i=r.getCurrentPostType(),s=i?n(XB.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,vt.jsx)(gi.PluginMoreMenuItem,{icon:N0,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,ul.__)("View post","spacepress-admin")}):null}function wee({to:e}){let t=pb(),o=(0,fs.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Cn.useEffect)(()=>{if(t)return QS(!0),()=>QS(!1)},[t]),t?.compact?(0,vt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,ul.__)("Dashboard","spacepress-admin"),children:[(0,vt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ed,label:(0,ul.__)("Go back","spacepress-admin"),onClick:()=>Up("admin")}),(0,vt.jsx)(gi.PluginMoreMenuItem,{icon:Ys,onClick:()=>Up("palette"),children:(0,ul.__)("Search","spacepress-admin")}),o&&(0,vt.jsx)(KB,{})]}):(0,vt.jsxs)(vt.Fragment,{children:[!t&&(0,vt.jsx)(gee,{to:e}),o&&(0,vt.jsx)(KB,{})]})}function vee(e,t,o){return e==="sp_tsx_page"?"/":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function _ee({settings:e,postType:t,postId:o,isPreview:n=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,o);HB(),UB(t,o,i),qB(t,o);let l=uee(),d=(0,Cn.useRef)(),p=(0,fs.useRefEffect)(A=>{A.inert=!0;function L(){r!==null&&l({to:s})}return A.parentElement?.addEventListener("click",L),()=>{A.parentElement?.removeEventListener("click",L),A.inert=!1}},[l,s,r]),{page:u,site:f,pageStyles:m,images:h,body:b,setBody:v,deck:g,styleRef:y,focusRef:x,revisionsRef:C}=IB(t,o,n),w=cB(b,t,o,n),_=(0,fs.useMergeRefs)([y,x,n?p:null,d,v]),R=(0,Cn.useRef)(null),k=fee({to:s}),E=(0,fs.usePrevious)(n)??n;(0,Cn.useEffect)(()=>{n!==E&&(n?R.current?.focus():d.current?.focus())},[n,E]);let N=OB({postType:t,postId:o},n,i),M=(0,eu.useSelect)(A=>A(gi.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:O}=(0,eu.useDispatch)(gi.store);(0,Cn.useLayoutEffect)(()=>{M&&O("post-only")},[M,O]);let U=(0,Cn.useMemo)(()=>({...e,...N,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:w.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:w.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:w.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:n||w.mode==="interact"}),[e,n,N,w.mode]);return!t||!o?null:(0,vt.jsxs)("div",{ref:C,className:"spacepress-admin-site-editor","data-fixed-page":w.fixed||void 0,"data-editor-mode":w.mode,children:[(0,vt.jsxs)(hee,{postType:t,postId:o,settings:U,styles:e.styles,forceDisableBlockTools:n,contentRef:_,iframeProps:{tabIndex:n?-1:0},children:[!n&&(0,vt.jsx)(xee,{children:(0,vt.jsx)(NB,{canvas:w,page:u,site:f,pageStyles:m,body:b,deck:g,children:(0,vt.jsx)(wee,{to:vee(t,o,s)})})}),f&&h.map((A,L)=>(0,vt.jsx)(KH,{postId:o,postType:t,slot:A,interact:w.mode==="interact"},o+":"+L)),(0,vt.jsx)(yee,{})]}),w.mode==="interact"&&(0,vt.jsx)(dB,{body:b,exit:w.exit}),(0,vt.jsx)(bee,{isActive:!n}),n&&r!==null&&(0,vt.jsx)("a",{...k,className:G("spacepress-admin-site-editor__hyperlink",k.className),"aria-label":(0,ul.__)("Edit","spacepress-admin"),ref:R})]})}var Cn,XB,eu,gi,ul,fs,vt,hee,bee,xee,yee,See,ZB,JB=a(()=>{"use strict";we();wt();et();eR();Cn=c(P(),1),XB=c(Jt(),1),eu=c(Be(),1),gi=c(ci(),1),ul=c($e(),1),fs=c(Yr(),1);xb();hH();xH();jH();XH();AB();DR();MB();DB();BB();WB();YB();vt=c(S(),1),{Editor:hee,FullscreenMode:bee,BackButton:xee,PreferencesModal:yee}=mee(gi.privateApis);See=(0,Cn.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,vt.jsx)(_ee,{...r,entityEditorPath:o})}return{default:t(e(n))}}),ZB=See});function tu({children:e}){return(0,QB.jsx)(Ro,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var QB,HR=a(()=>{"use strict";es();QB=c(S(),1)});import{unlock as Ree}from"@spacepress-admin/admin-toolkit";function kee({settings:e,template:t,postType:o,postId:n}){let r=(0,$b.useRef)(null);return(0,hi.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,hi.jsx)(Ar.BlockContextProvider,{value:{postId:n,postType:o},children:(0,hi.jsx)(Cee,{value:t,settings:e,children:(0,hi.jsx)(Ar.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,hi.jsxs)(ej.Disabled,{children:[(0,hi.jsx)(Ar.__unstableEditorStyles,{styles:e.styles}),(0,hi.jsx)(Ar.BlockList,{renderAppender:!1})]})})})})})}var $b,ej,Ar,hi,Cee,Eee,tj,oj=a(()=>{"use strict";$b=c(P(),1),ej=c(At(),1),Ar=c(xa(),1);xb();hi=c(S(),1),{ExperimentalBlockEditorProvider:Cee}=Ree(Ar.privateApis);Eee=(0,$b.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(kee))}}),tj=Eee});function BR({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,rj.jsx)("iframe",{src:t.toString(),title:(0,nj.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var nj,rj,ij=a(()=>{"use strict";nj=c($e(),1),rj=c(S(),1)});var aj=Ze((JFe,sj)=>{"use strict";sj.exports=window.wp.blockSerializationDefaultParser});function Tee(e){let t=(0,bi.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,bi.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,bi.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,bi.createBlock)("core/html",{content:e})]}function cj(e,t,o){if(!ru(e))return;let n=(0,Gb.select)(jR.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,bi.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?Tee(s.originalContent):[s]);(0,Gb.dispatch)(jR.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var bi,jR,Gb,lj=a(()=>{"use strict";bi=c(Ob(),1),jR=c(Jt(),1),Gb=c(Be(),1);tx()});import{unlock as Pee}from"@spacepress-admin/admin-toolkit";function*pj(e){for(let t of e)yield t,t.innerBlocks&&(yield*pj(t.innerBlocks))}function zR(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function dj(e){return e?uj((0,UR.parse)(e)):void 0}async function uj(e){let t=[];for(let o of pj(e))if(o.blockName==="core/navigation"){t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>dj(zR(r)))):t.push(Pee((0,Lo.resolveSelect)(Vo.store)).getNavigationFallbackId().then(r=>(0,Lo.resolveSelect)(Vo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>dj(zR(i)))))}else o.blockName==="core/page-list"&&t.push((0,Lo.resolveSelect)(Vo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function Iee(e){if(e)return Promise.allSettled([(0,Lo.resolveSelect)(Vo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Lo.resolveSelect)(Vo.store).getEntityRecord("root","globalStyles",e)])}async function ou(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:o}=e;try{let{editorPost:n,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(n(t,o))}catch(n){throw new fl("Could not load editor assets",{cause:n})}await Promise.allSettled([(0,Lo.resolveSelect)(Vo.store).getEntityRecord("postType",t,o).then(n=>{let r=zR(n),i=r?(0,UR.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&cj(t,o,r),uj(i)}),(0,Lo.resolveSelect)(Vo.store).canUser("update",{kind:"root",name:"site"}),(0,Lo.resolveSelect)(Vo.store).__experimentalGetCurrentGlobalStylesId().then(Iee),(0,Lo.resolveSelect)(Vo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Lo,Vo,UR,fl,WR=a(()=>{"use strict";Lo=c(Be(),1),Vo=c(Jt(),1),UR=c(aj(),1);lj();fl=class extends Error{}});var gj={};yt(gj,{default:()=>mj});import{privateApis as Nee}from"@wordpress/route";import{unlock as Aee}from"@spacepress-admin/admin-toolkit";function Oee(e){return"url"in e?(0,_a.jsx)(BR,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,_a.jsx)(tj,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,_a.jsx)(ZB,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function mj({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=Mee({from:e})??{},[n,r]=(0,nu.useState)(),[i,s]=(0,nu.useState)({isLoaded:!1,template:[]});if((0,nu.useEffect)(()=>{let p=!1;return t&&Dee(t,o).then(u=>{p||s({isLoaded:!0,template:u.template})}).catch(u=>{if(u instanceof fl){p||r(u);return}p||s({isLoaded:!0,template:void 0})}),()=>{p=!0}},[t,o]),n)throw n;if(!t)return null;let{component:l=Oee,...d}=t;return i.isLoaded?(0,_a.jsx)(l,{...d,template:i.template??[]}):(0,_a.jsx)(tu,{children:(0,_a.jsx)(fj.ProgressBar,{})})}var nu,fj,_a,Mee,Dee,hj=a(()=>{"use strict";nu=c(ye(),1),fj=c(At(),1);JB();HR();oj();ij();WR();_a=c(S(),1),{useLoaderData:Mee}=Aee(Nee);Dee=async(e,t)=>{try{await(t??ou(e))}catch(n){if(!t||!(n instanceof fl))throw n;await ou(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var Dj=c(oC(),1),Lj=c(yl(),1);var aC=c(Jt(),1),cC=c(Be(),1),lC=c(ex(),1);tx();var dC=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,cC.select)(aC.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&ru(p));return t(l?{...e,path:(0,lC.addQueryArgs)(o,{_embed:"author"})}:e)};var Xb=c(P(),1),Jo=c(Be(),1),KHe=c(Ca(),1);import{privateApis as dte}from"@wordpress/route";import{unlock as pte}from"@spacepress-admin/admin-toolkit";var JR=c(P(),1),kj=c(Ca(),1);we();var Ej=c($e(),1),KR=c(Be(),1),XR=c(Jt(),1);import{privateApis as Kee}from"@wordpress/route";import{Page as Xee,useColorPreference as Zee,unlock as Jee}from"@spacepress-admin/admin-toolkit";we();var Tt=c(P(),1);wt();var qb=c(Ca(),1);et();var Mr=c(At(),1),xj=c(Jt(),1),ml=c($e(),1),Yb=c(Yr(),1),yj=c(Fh(),1),qn=c(Be(),1),Kb=c(Ep(),1),wj=c(nS(),1);import{NavigableRegion as Lee,useColorPreference as Vee,Page as Fee,unlock as Hee,EntityValidityProvider as Bee,formatDocumentTitle as bj,useRouterState as GR,useSiteName as jee}from"@spacepress-admin/admin-toolkit";import{speak as zee}from"@wordpress/a11y";import{privateApis as Uee}from"@wordpress/route";var pa=c(P(),1);es();var ss=c($e(),1),XS=c(Be(),1);et();Ko();we();wt();var jV=c(At(),1);et();var NV=c(P(),1),AV=c(At(),1),MV=c(S(),1);import{privateApis as HZ}from"@wordpress/route";import{unlock as BZ}from"@spacepress-admin/admin-toolkit";var{createLink:jZ}=BZ(HZ);function zZ(e,t){return(0,MV.jsx)(AV.__experimentalItem,{as:"a",ref:t,...e})}var UZ=(0,NV.forwardRef)(zZ),WZ=jZ(UZ),Zh=WZ;var FV=c(P(),1);wt();es();var Qh=c(At(),1),HV=c($e(),1);et();wt();var OV=c(S(),1);function ES({badge:e}){return e==null||e===""?null:(0,OV.jsx)(c_,{children:String(e)})}var BV=c(ie(),1);et();var Jh={home:Sc,dashboard:Sc,page:Rc,pages:Rc,post:Ac,verse:Ac,book:Ec,docs:Ec,postContent:Ec,postList:nh,list:nh,listView:Hg,table:ip,database:ip,grid:_c,image:qs,media:qs,brush:Ui,calendar:r0,design:Ui,settings:Zr,cog:Zr,gear:Zr,clock:fh,location:jg,star:ch,person:eh,mail:kg,people:$i,pin:e1,users:$i,plugins:kc,postAuthor:eh,comment:Kr,comments:Kr,commentContent:Kr,envelope:kg,store:Ks,commerce:Ks,cart:Ks,products:Ks,globe:Xr,globals:Xr,shield:Tc,starEmpty:ch,identity:Tc,lock:q0,mapMarker:jg,key:z0,tool:Gi,tools:Gi,chartBar:Wi,analytics:Wi,layout:W0,box:o0,archive:kd,bell:Id,tag:x1,time:fh,category:lg,code:Sg,file:Pg,wordpress:up,styles:Pc,navigation:$g,payment:Cc,paragraph:qg,"admin-home":Sc,"admin-page":Rc,"admin-post":Ac,"admin-media":qs,"admin-comments":Kr,"admin-appearance":Ui,"admin-plugins":kc,"admin-users":$i,"admin-tools":Gi,"admin-settings":Zr,"admin-generic":Zr,"admin-site":Xr,"admin-site-alt3":Xr,"admin-network":Xr,"admin-customizer":Pc,"admin-links":$g,"book-alt":Ec,"chart-bar":Wi,"chart-area":Wi,"chart-line":Wi,"chart-pie":Wi,"editor-code":Sg,"editor-table":ip,"grid-view":_c,"list-view":Hg,"media-document":Pg,"media-archive":kd,"shield-alt":Tc,"wordpress-alt":up,groups:$i,networking:Xr,"products-alt":Ks,money:Cc,"money-alt":Cc,art:Ui,category_icon:lg};function DV(e){let t=e.trim();if(t){if(Object.hasOwn(Jh,t))return Jh[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(Jh,o))return Jh[o]}}}var $Z={dashboard:Sc,settings:Zr,"settings-general":Zr,"settings-users":$i,"settings-reading":qg,"settings-discussion":Kr,"settings-plugins":kc,"settings-tools":Gi,"settings-deployments":kd,"settings-experiments":Gi,page:Rc,post:Ac,plugins:kc,attachment:qs,media:qs,comment:Kr,comments:Kr,globals:Xr,tools:Gi,users:$i,"users-identity":Tc,classic:up,finance:Cc};function LV(e){for(let[t,o]of Object.entries($Z))e(t,{icon:o})}var vr=c(S(),1);function VV(e){return(0,FV.isValidElement)(e)&&(e.type===BV.SVG||e.type==="svg")}function TS(e){if(VV(e))return(0,vr.jsx)(qe,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,vr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=DV(e);if(VV(t))return(0,vr.jsx)(qe,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,vr.jsx)(Qh.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function eb(){return(0,vr.jsx)(qe,{icon:(0,HV.isRTL)()?f0:h0})}function ts({icon:e,badge:t,trailing:o,children:n}){return(0,vr.jsxs)(Ro,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[TS(e),(0,vr.jsx)(Qh.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,vr.jsx)(ES,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var $c=c(S(),1);function Lp({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,$c.jsx)(ts,{icon:t,badge:n,children:o});return s?(0,$c.jsxs)(jV.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:G("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,$c.jsx)(qe,{icon:Qv,size:20})]}):(0,$c.jsx)(Zh,{to:r,className:G("spacepress-admin-sidebar-navigation-item",e),children:l})}we();var zV=c(At(),1);var tb=c(S(),1);function PS({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,tb.jsx)(zV.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,tb.jsx)(ts,{icon:o,badge:r,trailing:(0,tb.jsx)(eb,{}),children:n})})}we();var UV=c(P(),1);wt();var Gc=c(At(),1);et();var WV=c(Yr(),1),$V=c(Be(),1);Ko();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var ni=c(S(),1),GZ=.2;function IS({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,$V.useSelect)(u=>u(ke).getMenuItems(),[]),d=(0,UV.useMemo)(()=>l.filter(u=>u.parent===t),[l,t]),p=(0,WV.useReducedMotion)();return(0,ni.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,ni.jsx)(Gc.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:u=>{u.preventDefault(),u.stopPropagation(),s()},onMouseDown:u=>u.preventDefault(),children:(0,ni.jsx)(ts,{icon:o,badge:r,trailing:(0,ni.jsx)(qe,{icon:d0,className:G("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,ni.jsx)(Gc.__unstableAnimatePresence,{initial:!1,children:i&&(0,ni.jsx)(Gc.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:GZ,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((u,f)=>(0,ni.jsx)(Lp,{to:u.to,badge:u.badge,icon:u.icon,children:u.label},f))})})]})}var ob=c(S(),1);function NS({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,ob.jsx)(Zh,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,ob.jsx)(ts,{icon:o,badge:r,trailing:(0,ob.jsx)(eb,{}),children:n})})}wt();es();var qc=c(At(),1),nb=c($e(),1);et();var qV=c(Yr(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var os=c(S(),1);import{useNavigate as qZ}from"@wordpress/route";var YZ=.3,GV=e=>({x:e==="forward"?100:-100,opacity:0}),KZ={initial:GV,animate:{x:0,opacity:1},exit:GV};function AS({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,navigationKey:i,onNavigate:s}){let l=(0,nb.isRTL)()?Od:Gs,d=(0,qV.useReducedMotion)(),p=qZ(),u=async f=>{f.preventDefault(),await p({to:r?.to??""}),s({id:r?.id,direction:"backward"})};return(0,os.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,os.jsx)(qc.__unstableAnimatePresence,{initial:!1,children:(0,os.jsxs)(qc.__unstableMotion.div,{custom:n,variants:KZ,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:d?0:YZ,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,os.jsxs)(Ro,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,os.jsx)(Ue,{icon:l,onClick:u,label:(0,nb.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,os.jsx)(qc.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},i)})})}wt();es();var YV=c(At(),1);et();var Vp=c($e(),1),KV=c(ye(),1),XV=c(Be(),1),ZV=c(Jt(),1);Ko();import{Link as XZ}from"@wordpress/route";import{unlock as ZZ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var qt=c(S(),1),{Menu:ca}=ZZ(YV.privateApis);function JZ(){let{currentUser:e,logoutUrl:t}=(0,XV.useSelect)(i=>{let{getCurrentUser:s}=i(ZV.store),{getDashboardContext:l}=i(ke);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,KV.useState)();return(0,qt.jsx)(aa.Provider,{delay:0,children:(0,qt.jsxs)(aa.Root,{children:[(0,qt.jsxs)(ca,{onOpenChange:()=>{},children:[(0,qt.jsx)(ca.TriggerButton,{render:(0,qt.jsx)(aa.Trigger,{"aria-label":(0,Vp.__)("Account","spacepress-admin"),render:(0,qt.jsx)(ho,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,qt.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,qt.jsx)(qe,{size:22,icon:C0})})}),(0,qt.jsxs)(ca.Popover,{children:[(0,qt.jsx)(ca.Item,{render:(0,qt.jsx)(XZ,{to:"/profile"}),children:(0,qt.jsx)(ca.ItemLabel,{children:(0,Vp.__)("Profile","spacepress-admin")})}),(0,qt.jsx)(ca.Item,{render:(0,qt.jsx)("a",{href:t}),children:(0,qt.jsx)(ca.ItemLabel,{children:(0,Vp.__)("Log out","spacepress-admin")})})]})]}),(0,qt.jsx)(aa.Popup,{children:(0,Vp.__)("Account","spacepress-admin")})]})})}var JV=JZ;we();wt();var ib=c(Be(),1),rs=c($e(),1),RF=c(Jt(),1),CF=c(eF(),1);et();var Xc=c(oF(),1),kF=c(Fh(),1),$S=c(ex(),1);jp();import{SiteIconLink as pJ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var _r=c(S(),1),uJ={displayShortcut:Xc.displayShortcut.primary("k"),ariaKeyShortcut:Xc.rawShortcut.primary("k"),label:Xc.shortcutAriaLabel.primary("k")};function fJ(){let{homeUrl:e,siteTitle:t}=(0,ib.useSelect)(l=>{let{getEntityRecord:d}=l(RF.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,$S.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,ib.useDispatch)(kF.store),n=(0,rs.__)("Open command palette","spacepress-admin"),r=la(),i,s;return r?r==="/"?(i={href:US(e,r),"aria-label":(0,rs.__)("Back to site","spacepress-admin")},s=(0,rs.__)("\u2190 Back to site","spacepress-admin")):(i={href:US(e,r),"aria-label":(0,rs.sprintf)((0,rs.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,$S.filterURLForDisplay)(e):"/"),(0,_r.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,_r.jsx)(pJ,{to:"/","aria-label":(0,rs.__)("Go to the Dashboard","spacepress-admin")}),(0,_r.jsx)(gp,{...i,className:G("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,_r.jsxs)("span",{children:[(0,_r.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,CF.decodeEntities)(t)}),(0,_r.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,_r.jsx)(hn,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,_r.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ys,onClick:()=>o(),size:"compact",label:n,shortcut:uJ})})]})}var EF=fJ;var zp=c(P(),1),IF=c(Be(),1);Ko();import{useMatches as gJ}from"@spacepress-admin/admin-toolkit";var TF=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},mJ=(e,t,o)=>{if(!o||o===e)return!1;let n=TF(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},sb=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=TF(e),r=null,i=0;for(let s of t)s.to&&mJ(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Zc=(e,t)=>e?t.find(o=>o.id===e):void 0,GS=(e,t)=>{let o=Zc(Zc(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:GS(o.id,t)},PF=(e,t)=>{let o=Zc(Zc(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},qS=(e,t)=>{let o=Zc(e,t);if(o)return o.parent_type==="submenu"?o.id:qS(Zc(o.parent,t)?.id,t)};var hJ=(e,t)=>{if(e)return e.parent_type==="drilldown"?GS(e.id,t):qS(e.id,t)},YS=(e,t)=>{let o=sb(e,t);return[hJ(o,t),PF(o?.id,t)]};function NF(){let e=gJ(),t=(0,IF.useSelect)(l=>l(ke).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,zp.useState)(()=>YS(o,t)[0]),[i,s]=(0,zp.useState)(()=>YS(o,t)[1]);return(0,zp.useEffect)(()=>{let[l,d]=YS(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}wt();var MF=c(At(),1);et();var is=c($e(),1);import{Link as bJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var jn=c(S(),1),xJ={info:B0,warning:s0,star:g1,bell:Id},AF={primary:"solid",secondary:"outline",link:"minimal"},yJ={info:(0,is.__)("Information","spacepress-admin"),warning:(0,is.__)("Warning","spacepress-admin"),urgent:(0,is.__)("Urgent","spacepress-admin"),error:(0,is.__)("Error","spacepress-admin")},wJ={info:"info",warning:"warning",urgent:"error",error:"error"};function OF({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?xJ[e.icon]:void 0,o=e.action?.style&&AF[e.action.style]?AF[e.action.style]:"outline";return(0,jn.jsx)(MF.Notice,{status:wJ[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,jn.jsxs)(hn,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,jn.jsx)(qe,{icon:t,size:24,"aria-label":(0,is.sprintf)((0,is.__)("%s notification","spacepress-admin"),yJ[e.severity]||e.severity)}),(0,jn.jsxs)(hn,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,jn.jsxs)(hn,{direction:"column",children:[(0,jn.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,jn.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,jn.jsx)(ho,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,jn.jsx)(bJ,{to:e.action.url}),children:e.action.text})]})]})})}var DF=c(P(),1);es();var ab=c($e(),1),cb=c(At(),1),da=c(S(),1);import{Page as vJ}from"@spacepress-admin/admin-toolkit";var si=class extends DF.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,da.jsx)(vJ,{title:(0,ab.__)("Something went wrong","spacepress-admin"),children:(0,da.jsxs)(Ro,{direction:"column",gap:4,align:"flex-start",children:[(0,da.jsx)("div",{style:{width:"100%"},children:(0,da.jsx)(cb.Notice,{status:"error",isDismissible:!1,children:(0,ab.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,da.jsx)(cb.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,ab.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var lb=c(P(),1);wt();var LF=c(Be(),1),db=c($e(),1),VF=c(At(),1);Ko();var Lt=c(S(),1);import{Link as _J,useNavigate as SJ}from"@wordpress/route";import{unlock as RJ}from"@spacepress-admin/admin-toolkit";var{Menu:wn}=RJ(VF.privateApis);function FF(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function HF(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!FF(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function CJ(e){if(!(e.callback||!e.to))return FF(e)?(0,Lt.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,Lt.jsx)(_J,{to:e.to})}function kJ(e,t){return(0,Lt.jsx)(wn.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:HF(e,t),children:e.label?(0,Lt.jsx)(wn.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function EJ(e,t){return(0,Lt.jsxs)(lb.default.Fragment,{children:[(0,Lt.jsx)(wn.Separator,{}),(0,Lt.jsxs)(wn.Group,{children:[e.label&&(0,Lt.jsx)(wn.GroupLabel,{children:e.label}),KS(e.children,t)]})]},`group-${e.id}`)}function TJ(e,t){return(0,Lt.jsxs)(wn,{children:[(0,Lt.jsx)(wn.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,Lt.jsx)(wn.ItemLabel,{children:e.label})}),(0,Lt.jsx)(wn.Popover,{children:KS(e.children,t)})]},`submenu-${e.id}`)}function KS(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?EJ({...o,children:n},t):TJ({...o,children:n},t):kJ(o,t)})}function PJ({icon:e,item:t}){let[o,n]=(0,lb.useState)(!1),r=HF(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,db.sprintf)((0,db.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:CJ(t)})}function IJ({parent:e,icon:t,label:o}){let n=(0,LF.useSelect)(s=>s(ke).getMetaMenuItems(e),[e]),r=n.length,i=SJ();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,Lt.jsx)(PJ,{icon:t,item:n[0]}):(0,Lt.jsxs)(wn,{children:[(0,Lt.jsx)(wn.TriggerButton,{render:(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,Lt.jsx)(wn.Popover,{className:"spacepress-admin-site-hub_help-menu",children:KS(n,i)})]})}var BF=IJ;var kt=c(S(),1),jF=["home","content","commerce","data","site","extensions"],zF={content:(0,ss.__)("Content","spacepress-admin"),commerce:(0,ss.__)("Commerce","spacepress-admin"),data:(0,ss.__)("Data","spacepress-admin"),site:(0,ss.__)("Manage","spacepress-admin"),extensions:(0,ss.__)("Extensions","spacepress-admin"),system:(0,ss.__)("System","spacepress-admin")};function NJ(e,t){return t||(e in zF?zF[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function AJ(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:NJ(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!jF.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...jF,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function MJ(){let e=(0,XS.useSelect)(g=>g(ke).getCurrentNudge(),[]),[t,o]=(0,pa.useState)(),[n,r,i,s]=NF(),l=(0,XS.useSelect)(g=>g(ke).getMenuItems(),[]),d=(0,pa.useMemo)(()=>l.find(g=>g.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",u=({id:g,direction:y})=>{o(y),r(g)},f=g=>{s(i===g?void 0:g)},m=(0,pa.useMemo)(()=>l.filter(g=>g.parent===n),[l,n]),h=(0,pa.useMemo)(()=>d?.parent!==void 0?l.find(({id:g})=>g===d.parent):l[0],[d,l]),b=g=>g.parent_type==="dropdown"?(0,kt.jsx)(IS,{id:g.id,className:"spacepress-admin-sidebar-navigation-item",icon:g.icon,badge:g.badge,isExpanded:i===g.id,onToggle:()=>f(g.id),children:g.label},g.id):g.parent_type==="drilldown"?(0,kt.jsx)(PS,{id:g.id,icon:g.icon,badge:g.badge,onNavigate:u,children:g.label},g.id):g.parent_type==="submenu"?(0,kt.jsx)(NS,{id:g.id,to:g.to,icon:g.icon,badge:g.badge,onNavigate:u,className:"spacepress-admin-sidebar-navigation-item",children:g.label},g.id):(0,kt.jsx)(Lp,{to:g.to,icon:g.icon,badge:g.badge,children:g.label},g.id),v=(0,pa.useMemo)(()=>d?null:AJ(m),[d,m]);return(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,kt.jsx)(EF,{}),(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,kt.jsx)(AS,{isRoot:!d,title:d?d.label:"",backMenuItem:h,animationDirection:t,navigationKey:p,onNavigate:u,content:v?(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:v.map(g=>(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":g.key,children:[g.label&&(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:g.label}),(0,kt.jsx)("div",{role:"list",children:g.items.map(b)})]},g.key))}):(0,kt.jsx)("div",{role:"list",children:m.map(b)})})}),e&&(0,kt.jsx)(si,{children:(0,kt.jsx)(OF,{nudge:e})}),(0,kt.jsx)(Ro,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,kt.jsxs)(Ro,{direction:"row",align:"center",justify:"space-between",children:[(0,kt.jsx)(JV,{}),(0,kt.jsx)(Ro,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,kt.jsx)(BF,{parent:"wp-logo",icon:Wd,label:(0,ss.__)("Help","spacepress-admin")})})]})})]})}var ZS=MJ;var ua=c(Fh(),1),fa=c(ye(),1),Jc=c($e(),1);eR();var ub=c(Be(),1);import{useNavigate as DJ}from"@wordpress/route";Ko();function LJ(){let e=DJ(),t=(0,ub.useSelect)(n=>n(ke).getMenuItems(),[]);return{commands:(0,fa.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,Jc._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,Jc.sprintf)((0,Jc.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:TS(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,u=p?p.to:l.to;/^https?:\/\//i.test(u)||u.startsWith("//")?window.location.assign(u):e({to:u}),d()}}))},[t,e])}}function $F(){return(0,ua.useCommandLoader)({name:"spacepress-admin/navigate",hook:LJ}),null}function GF(){let e=(0,ub.useRegistry)(),t=pb(),o=(0,fa.useRef)(!1);(0,fa.useLayoutEffect)(()=>WF(()=>{o.current=!0,e.dispatch(ua.store).open()}),[e]),(0,fa.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(ua.store).isOpen()?o.current||(e.dispatch(ua.store).close(),Up("palette")):o.current=!1},ua.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='f8d9ba5018']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f8d9ba5018"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
  grid-template-columns: 20px minmax(0, 1fr);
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
  grid-column: 2;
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

.sp-ui-content .sp-ui-content-shared-head svg, .sp-ui-content .sp-ui-content-outline svg {
  fill: light-dark(var(--wp-block-synced-color, #7a00df), #c79bff);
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
`)),document.head.appendChild(e)}var fb=c(Be(),1),qF="core",tR=!1;async function oR(){if(!tR){tR=!0;try{await(0,fb.resolveSelect)(qF).getPostTypes({per_page:-1})}catch{tR=!1}}}function VJ(){try{let t=(0,fb.select)(qF)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var FJ=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function HJ(e,t){let o=t.filter(n=>n.slug!=="product");return FJ.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function BJ(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function jJ(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=BJ(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function nR(e,t){try{let o=VJ(),n=e.flatMap(i=>HJ(i.path,o));return{menuItems:jJ(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Ko();var rR=c(ye(),1);ii();var YF=c(Be(),1),KF=c(Jt(),1);import{useEntityValidity as zJ}from"@spacepress-admin/admin-toolkit";function mb(){let{isEntityValid:e,documentChanges:t}=zJ(),o=(0,YF.useSelect)(i=>i(KF.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function iR(){let{isDirty:e}=mb();return(0,rR.useEffect)(()=>{mF(e)},[e]),(0,rR.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Qc=c(P(),1);import{unlock as UJ}from"@spacepress-admin/admin-toolkit";import{privateApis as WJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var sR=c(S(),1),{useRouterState:$J}=UJ(WJ),GJ=150;function aR(){let{isLoading:e,isTransitioning:t}=$J({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,Qc.useState)(0),[r,i]=(0,Qc.useState)(!1);return(0,Qc.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},GJ);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Qc.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,sR.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,sR.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}ii();wt();es();var cR=c(Jt(),1),ma=c(Be(),1),ZF=c(Wp(),1),zn=c($e(),1);et();var JF=c(Ep(),1),ai=c(P(),1);import{errorMessage as qJ,getNoticeFromSettledResults as YJ,saveDirtyEntitiesSettled as KJ,useBlocker as XJ,useRouter as ZJ}from"@spacepress-admin/admin-toolkit";var vn=c(S(),1),JJ={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function lR(){let e=ZJ(),t=(0,ma.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=mb(),{clearEntityRecordEdits:s}=(0,ma.useDispatch)(cR.store),{createErrorNotice:l}=(0,ma.useDispatch)(JF.store),d=(0,ma.useSelect)(k=>i.some(E=>k(cR.store).isSavingEntityRecord(E.kind,E.name,E.key)),[i]),[p,u]=(0,ai.useState)(!1),f=(0,ai.useRef)(!1),m=(0,ai.useRef)(!1),h=(0,ai.useRef)(i),b=(0,ai.useRef)(n);b.current=n;let v=p||d||!!r?.saving,g=XJ({shouldBlockFn:({current:k,next:E})=>b.current&&k.pathname!==E.pathname,withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,ai.useEffect)(()=>e.subscribe("onResolved",()=>{if(m.current){for(let k of h.current)k.key!==void 0&&s(k.kind,k.name,k.key);m.current=!1,h.current=[]}}),[s,e]);let y=o?(0,zn.__)("Save changes before leaving?","spacepress-admin"):(0,zn.__)("Fix errors before leaving?","spacepress-admin"),x=o?(0,zn.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,zn.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),C=(0,zn.__)("Discard changes","spacepress-admin"),w=o?(0,zn.__)("Save changes","spacepress-admin"):(0,zn.__)("Continue editing","spacepress-admin"),_=k=>void l(k,{...JJ,icon:(0,vn.jsx)(qe,{icon:P0})}),R=()=>{m.current=!1,h.current=[],g.reset?.()};return g.status==="blocked"?(0,vn.jsx)(ei.Root,{open:!0,title:y,onOpenChange:k=>{k||R()},children:(0,vn.jsxs)(ei.Popup,{children:[(0,vn.jsxs)(ei.Header,{children:[(0,vn.jsx)(ei.Heading,{}),(0,vn.jsx)(ei.CloseIcon,{})]}),(0,vn.jsx)("p",{children:x}),(0,vn.jsxs)(ei.Footer,{children:[(0,vn.jsx)(ho,{variant:"minimal",tone:"neutral",disabled:v,onClick:()=>{m.current=!0,h.current=[...i],(0,ZF.doAction)("spAdmin.unsavedChangesDiscarded"),g.proceed()},children:C}),(0,vn.jsx)(ho,{loading:o&&v,disabled:v,loadingAnnouncement:(0,zn.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){R();return}if(!f.current){f.current=!0,u(!0),m.current=!1,h.current=[];try{let k=await KJ({registry:t,dirtyEntityRecords:i});if(r?.dirty&&k.push(...await Promise.allSettled([r.save()])),k.every(N=>N.status==="fulfilled")){g.proceed();return}let E=YJ({results:k,messages:{error:(0,zn.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});E.kind==="error"&&_(E.message)}catch(k){_(qJ(k,(0,zn.__)("Unable to save changes.","spacepress-admin")))}finally{f.current=!1,u(!1)}}},children:w})]})]})}):null}var De=c(S(),1),Wee=(0,Tt.lazy)(()=>import("@spacepress-admin/ai-agent")),$ee=(0,Tt.lazy)(()=>Promise.resolve().then(()=>(hj(),gj))),{Outlet:$R,useLoaderData:vj}=Hee(Uee),Gee=.2,gl=(0,Tt.createContext)("");function qee(e){let t=(0,Tt.useRef)(!1),o=GR({select:m=>m.location.pathname}),n=vj({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=jee(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,qn.useSelect)(m=>({labels:!l&&i?m(xj.store).getPostType(i)?.labels:void 0,menuItems:m(ke).getMenuItems()}),[l,i]),{fullTitle:u,leafTitle:f}=(0,Tt.useMemo)(()=>{let m=l;!m&&i&&(m=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let h=sb(o,p);if(m){let v=h?.label&&h.to!=="/"&&h.label!==m?h.label:void 0;return{fullTitle:bj(m,v,s),leafTitle:m}}if(!h?.label)return{fullTitle:void 0,leafTitle:void 0};let b=h.parent?p.find(v=>v.id===h.parent)?.label:void 0;return{fullTitle:bj(h.label,b,s),leafTitle:h.label}},[o,l,i,d,p,s]);(0,Tt.useLayoutEffect)(()=>{u&&(document.title=u)},[u]),(0,Tt.useEffect)(()=>{f&&fF(f)},[f]),(0,Tt.useEffect)(()=>{if(!t.current){t.current=!0;return}f&&zee(f,"assertive")},[f])}function Yee(){let e=(0,qn.useSelect)(g=>g(ke).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Vee(),o=(0,Yb.useViewportMatch)("medium","<"),[n,r]=(0,Tt.useState)(!1),i=(0,Mr.__unstableUseNavigateRegions)(),s=(0,Yb.useReducedMotion)(),l=GR({select:g=>String(g.matches.at(-1)?.routeId??"")}),d=GR({select:g=>g.location.pathname});qee(l),$F(),GF();let{createErrorNotice:p}=(0,qn.useDispatch)(Kb.store);function u(g){p((0,ml.sprintf)((0,ml.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),g))}let{canvas:f}=vj({from:l})??{};(0,Tt.useEffect)(()=>{r(!1)},[d,o]);let m=Bn(),h=f?.isPreview&&o&&!m;(0,Tt.useEffect)(()=>{uF(d)},[d]),(0,Tt.useEffect)(()=>{if(!e)return;let g=!0,y;return oR(),import("@spacepress-admin/ai-agent").then(({store:x})=>{g&&(y=x,(0,qn.dispatch)(x).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>nR((0,qn.select)(ke).getRoutes(),(0,qn.select)(ke).getMenuItems())}))}).catch(()=>{}),()=>{g=!1,y&&(0,qn.dispatch)(y).removeContextEntry("sitemap")}},[e]);let b=(0,De.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:K0,onClick:()=>r(!0),label:(0,ml.__)("Open sidebar","spacepress-admin"),size:"compact"}),v={type:"tween",duration:s?0:Gee,ease:"easeOut"};return(0,De.jsx)(Mr.SlotFillProvider,{children:(0,De.jsxs)(Bee,{children:[(0,De.jsxs)(qb.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,De.jsx)(aR,{}),(0,De.jsxs)(qb.ThemeProvider,{color:t.sidebar,children:[o&&!m&&(0,De.jsx)(Fee.SidebarToggleFill,{children:b}),(0,De.jsx)(iR,{}),(0,De.jsx)(lR,{}),(0,De.jsx)(yj.CommandMenu,{}),(0,De.jsx)(Kb.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,De.jsx)("div",{...i,ref:i.ref,className:G("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":f&&!f.isPreview,"is-canvas-compact":f?.size==="compact"}),children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,De.jsx)(Mr.__unstableAnimatePresence,{children:o&&n&&(0,De.jsx)(Mr.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:v,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:g=>{g.key==="Escape"&&r(!1)}})}),(0,De.jsx)(Mr.__unstableAnimatePresence,{children:o&&n&&!m&&(0,De.jsx)(Mr.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:v,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,De.jsx)(ZS,{})})}),!o&&!m&&(0,De.jsx)(Lee,{ariaLabel:(0,ml.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,De.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,De.jsx)(ZS,{})})}),(0,De.jsx)(gl.Provider,{value:"base",children:(0,De.jsx)($R,{})}),(0,De.jsx)(gl.Provider,{value:"stage",children:(0,De.jsx)($R,{})}),(0,De.jsx)(gl.Provider,{value:"inspector",children:(0,De.jsx)($R,{})}),f&&(0,De.jsx)(qb.ThemeProvider,{color:t.app,children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[h&&(0,De.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,De.jsx)("div",{className:G("spacepress-admin-layout__canvas",{"is-full-canvas":!f.isPreview,"has-mobile-drawer":h}),children:(0,De.jsx)(si,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)($ee,{currentRouteId:l})})})})]})})]})})]})]}),(0,De.jsx)(wj.PluginArea,{onError:u}),e&&(0,De.jsx)(si,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)(Wee,{})})})]})})}var qR=Yee;HR();WR();function _j(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Hp();ii();jp();var Zo=c(S(),1),{createRootRoute:Qee,createRoute:Sj,createRouter:ete,createLazyRoute:tte,createBrowserHistory:Tj,useLoaderData:ote,parseHref:Pj}=Jee(Kee),hl=e=>import(e);function ZR({children:e,wrapperClassname:t}){let{themeColorSettings:o}=Zee();return(0,Zo.jsx)(kj.ThemeProvider,{color:o.app,children:(0,Zo.jsx)("div",{className:G("spacepress-admin-layout__surface",t),children:(0,Zo.jsx)(si,{children:e})})})}function nte(){let e=(0,JR.useContext)(gl);if(!e)return(0,Zo.jsx)(qR,{});if(e==="stage")return(0,Zo.jsx)(ZR,{wrapperClassname:"is-stage",children:(0,Zo.jsx)(Xee,{children:(0,Zo.jsx)(tu,{children:(0,Zo.jsx)("h1",{children:(0,Ej.__)("Route not found","spacepress-admin")})})})})}var YR=Qee({component:qR,loader:async()=>{await Promise.all([(0,KR.resolveSelect)(XR.store).getEntityRecord("root","__unstableBase"),(0,KR.resolveSelect)(XR.store).getCurrentUser()])}});function Rj(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=ou(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function rte(e,t){return function(){let{inspector:n}=ote({from:e})??{};switch((0,JR.useContext)(gl)){case"inspector":return t.inspector&&n?(0,Zo.jsx)(ZR,{wrapperClassname:"is-inspector",children:(0,Zo.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,Zo.jsx)(ZR,{wrapperClassname:"is-stage",children:(0,Zo.jsx)(t.stage,{})}):null}return null}}var Cj=({search:e})=>({search:e});function ite(e,t,o){return o?e.lazy(()=>hl(o).then(n=>tte(t)({component:rte(t,n)}))):e}var ste=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?Sj({getParentRoute:()=>YR,loaderDeps:Cj,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await hl(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await hl(n);if(s)return Rj({...o,...s})(i)}}):Sj({getParentRoute:()=>YR,loaderDeps:Cj,path:o.path,loader:Rj(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return ite(r,o.path,o.content_module)});return YR.addChildren(t)};function Ij(e){let t=la();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),Yc(o)}function ate(e){return Tj({parseLocation:()=>{let t=new URL(window.location.href),o=WS(FS(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return Pj(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of VS())n.set(r,i);return Ij(`${window.location.pathname}?${n}`)}})}function cte(){let e=Bn();return Tj({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=WS(e?FS(t):t);return Pj(o,window.history.state)},createHref:e?pF:Ij})}function lte(e){if(!la())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,rb(i),s),e.replace=(r,i,s)=>n(r,rb(i),s),e}var Nj=(e=[])=>{let t=ste(e),{mountPath:o}=Fp(),n=_j(window.location.pathname,o)==="browser"?cte():ate(o),r=lte(n);return ete({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:nte,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Hp();ii();jp();Ko();var Aj=c(Be(),1);Ko();var Oj=c(S(),1);function Mj(){let t=(0,Aj.useSelect)(r=>r(ke).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,Oj.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var bl=c(S(),1),{RouterProvider:ute}=pte(dte);Lj.default.use(dC);function fte(){let e=(0,Jo.useSelect)(o=>o(ke).getRoutes(),[]),t=(0,Xb.useMemo)(()=>Nj(e),[e]);return(0,bl.jsx)(ute,{router:t})}async function mte(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};xF(l),gF(l),SF(l),e=await Promise.all(e.map(async p=>{if(p.route_module&&p.before_load){let{route:u}=await hl(p.route_module);return{...p,...u}}return p})),e.forEach((0,Jo.dispatch)(ke).registerRoute),t.forEach(p=>{(0,Jo.dispatch)(ke).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,Jo.dispatch)(ke).registerSiteHubHelpMenuItem(p.id,p)}),LV((0,Jo.dispatch)(ke).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let u=await hl(p);typeof u.init=="function"&&await u.init()}catch(u){console.error(`Failed to load init module ${p}:`,u)}})),r?.dashboard_widget_types&&(0,Jo.dispatch)(ke).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Jo.dispatch)(ke).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Jo.dispatch)(ke).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,Dj.createRoot)(s);return d.render((0,bl.jsxs)(Xb.StrictMode,{children:[(0,bl.jsx)(fte,{}),(0,bl.jsx)(Mj,{})]})),()=>{d.unmount();for(let p of e)(0,Jo.dispatch)(ke).unregisterRoute(p.path);for(let p of t)(0,Jo.dispatch)(ke).unregisterMenuItem(p.id);for(let p of o)(0,Jo.dispatch)(ke).unregisterSiteHubHelpMenuItem(p.id)}}var gte=mte;var Or=c(Be(),1);Ko();function hte(e,t){(0,Or.dispatch)(ke).updateMenuItem(e,t)}function bte(e){(0,Or.dispatch)(ke).unregisterSiteHubHelpMenuItem(e)}function xte(e){(0,Or.dispatch)(ke).setNudges(e)}function yte(e){(0,Or.dispatch)(ke).registerDashboardNotice(e)}function wte(e){(0,Or.dispatch)(ke).unregisterDashboardNotice(e)}function vte(e,t){(0,Or.dispatch)(ke).updateDashboardNotice(e,t)}function _te(e){(0,Or.dispatch)(ke).registerModal(e)}function Ste(e){(0,Or.dispatch)(ke).unregisterModal(e)}function Rte(e){(0,Or.dispatch)(ke).setDashboardContext(e)}Ko();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Hp();ii();export{nR as buildSitemapData,gte as init,Bn as isEmbedded,oR as preloadSitemapData,yte as registerDashboardNotice,_te as registerModal,Rte as setDashboardContext,xte as setNudges,Fp as siteConfig,ke as store,wte as unregisterDashboardNotice,Ste as unregisterModal,bte as unregisterSiteHubHelpMenuItem,vte as updateDashboardNotice,hte as updateMenuItem};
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
