import '__i18n__';
var Kj=Object.create;var tx=Object.defineProperty;var Xj=Object.getOwnPropertyDescriptor;var Zj=Object.getOwnPropertyNames;var Jj=Object.getPrototypeOf,Qj=Object.prototype.hasOwnProperty;var a=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ze=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),yt=(e,t)=>{for(var o in t)tx(e,o,{get:t[o],enumerable:!0})},ez=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Zj(t))!Qj.call(e,r)&&r!==o&&tx(e,r,{get:()=>t[r],enumerable:!(n=Xj(t,r))||n.enumerable});return e};var c=(e,t,o)=>(o=e!=null?Kj(Jj(e)):{},ez(t||!e||!e.__esModule?tx(o,"default",{value:e,enumerable:!0}):o,e));var er=Ze((Bte,aC)=>{"use strict";aC.exports=window.ReactDOM});var lC=Ze(ox=>{"use strict";var cC=er();ox.createRoot=cC.createRoot,ox.hydrateRoot=cC.hydrateRoot;var jte});var wl=Ze((Ute,dC)=>{"use strict";dC.exports=window.wp.apiFetch});var Jt=Ze((Wte,pC)=>{"use strict";pC.exports=window.wp.coreData});var Be=Ze(($te,uC)=>{"use strict";uC.exports=window.wp.data});var nx=Ze((Gte,fC)=>{"use strict";fC.exports=window.wp.url});function su(e){return e!=="attachment"&&!e.startsWith("wp_")}var rx=a(()=>{"use strict"});var I=Ze((Xte,xC)=>{"use strict";xC.exports=window.React});var Ca=Ze((Zte,yC)=>{"use strict";yC.exports=window.wp.theme});function wC(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=wC(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function tz(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=wC(e))&&(n&&(n+=" "),n+=t);return n}var G,we=a(()=>{"use strict";G=tz});var $e=Ze((Qte,vC)=>{"use strict";vC.exports=window.wp.i18n});function Ye(e,t){let o=SC.useRef(_C);return o.current===_C&&(o.current=e(t)),o}var SC,_C,so=a(()=>{"use strict";"use client";SC=c(I(),1),_C={}});function To(e,t,o,n){let r=Ye(CC).current;return oz(r,e,t,o,n)&&kC(r,[e,t,o,n]),r.callback}function RC(e){let t=Ye(CC).current;return nz(t,e)&&kC(t,e),t.callback}function CC(){return{callback:null,cleanup:null,refs:[]}}function oz(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function nz(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function kC(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var gs=a(()=>{"use strict";so()});function ka(e){return rz>=e}var EC,rz,au=a(()=>{"use strict";EC=c(I(),1),rz=parseInt(EC.version,10)});function ix(e){if(!TC.isValidElement(e))return null;let t=e,o=t.props;return(ka(19)?o?.ref:t.ref)??null}var TC,PC=a(()=>{"use strict";TC=c(I(),1);au()});function vl(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var sx=a(()=>{"use strict"});function Le(){}var nn,Ve,bt=a(()=>{"use strict";nn=Object.freeze([]),Ve=Object.freeze({})});function IC(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var NC=a(()=>{"use strict"});function AC(e,t){return typeof e=="function"?e(t):e}var MC=a(()=>{"use strict"});function OC(e,t){return typeof e=="function"?e(t):e}var DC=a(()=>{"use strict"});function ot(e,t,o,n,r){if(!o&&!n&&!r&&!e)return cu(t);let i=cu(e);return t&&(i=_l(i,t)),o&&(i=_l(i,o)),n&&(i=_l(i,n)),r&&(i=_l(i,r)),i}function VC(e){if(e.length===0)return LC;if(e.length===1)return cu(e[0]);let t=cu(e[0]);for(let o=1;o<e.length;o+=1)t=_l(t,e[o]);return t}function cu(e){return HC(e)?{...e(LC)}:iz(e)}function _l(e,t){return HC(t)?t(e):sz(e,t)}function iz(e){let t={...e};for(let o in t){let n=t[o];FC(o,n)&&(t[o]=BC(n))}return t}function sz(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=vl(e.style,n);break}case"className":{e[o]=ax(e.className,n);break}default:FC(o,n)?e[o]=az(e[o],n):e[o]=n}}return e}function FC(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function HC(e){return typeof e=="function"}function az(e,t){return t?e?(...o)=>{let n=o[0];if(jC(n)){let i=n;Sl(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:BC(t):e}function BC(e){return e&&((...t)=>{let o=t[0];return jC(o)&&Sl(o),e(...t)})}function Sl(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function ax(e,t){return t?e?t+" "+e:t:e}function jC(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var LC,zC=a(()=>{"use strict";sx();LC={}});var wi=a(()=>{"use strict";zC()});function se(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=pz(n));let r=cz(t,o,n);if(o.enabled===!1)return null;let i=o.state??Ve;return uz(e,n,r,i)}function cz(e,t,o){let{className:n,style:r}=e,{state:i=Ve,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,f=p?AC(n,i):void 0,u=p?OC(r,i):void 0,m=p?IC(i,d):Ve,h=p&&l?lz(l):void 0,b=p?vl(m,h)??{}:Ve;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=RC([b.ref,ix(o),...s]):b.ref=To(b.ref,ix(o),s):To(null,null)),p?(f!==void 0&&(b.className=ax(b.className,f)),u!==void 0&&(b.style=vl(b.style,u)),b):Ve}function lz(e){return Array.isArray(e)?VC(e):ot(void 0,e)}function pz(e){if(e?.$$typeof!==dz)return e;let t=vi.Children.toArray(e)[0];return vi.isValidElement(t)?t:e}function uz(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=ot(o,t.props);return r.ref=o.ref,vi.cloneElement(t,r)}return fz(e,o)}function fz(e,t){return e==="button"?(0,cx.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,cx.createElement)("img",{alt:"",...t,key:t.key}):vi.createElement(e,t)}var vi,cx,dz,Me=a(()=>{"use strict";vi=c(I(),1);gs();PC();sx();bt();NC();MC();DC();wi();cx=c(I(),1);dz=Symbol.for("react.lazy")});function mz(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var gz,je,Ft=a(()=>{"use strict";gz=mz("https://base-ui.com/production-error","Base UI"),je=gz});var S=Ze((Coe,UC)=>{"use strict";UC.exports=window.ReactJSXRuntime});var hz,Rl,lx=a(()=>{"use strict";hz=c(I(),1),Rl={...hz}});function q(e){let t=Ye(xz).current;return t.next=e,bz(t.effect),t.trampoline}function xz(){let e={next:void 0,callback:yz,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function yz(){}var dx,bz,Ge=a(()=>{"use strict";"use client";lx();so();dx=Rl.useInsertionEffect,bz=dx&&dx!==Rl.useLayoutEffect?dx:e=>e()});var WC,wz,z,ke=a(()=>{"use strict";"use client";WC=c(I(),1),wz=()=>{},z=typeof document<"u"?WC.useLayoutEffect:wz});function Ea(e){$C.useEffect(e,nn)}var $C,lu=a(()=>{"use strict";"use client";$C=c(I(),1);bt()});function yo(){let e=Ye(rn.create).current;return Ea(e.disposeEffect),e}var du,Doe,px,pu,rn,tr=a(()=>{"use strict";"use client";so();lu();du=null,Doe=globalThis.requestAnimationFrame,px=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},pu=new px,rn=class e{static create(){return new e}static request(t){return pu.request(t)}static cancel(t){return pu.cancel(t)}currentId=du;request(t){this.cancel(),this.currentId=pu.request(()=>{this.currentId=du,t()})}cancel=()=>{this.currentId!==du&&(pu.cancel(this.currentId),this.currentId=du)};disposeEffect=()=>this.cancel}});function Mn(e){return e==null?e:"current"in e?e.current:e}var ux=a(()=>{"use strict"});function fx(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var GC=a(()=>{"use strict"});var Pe={};yt(Pe,{endingStyle:()=>Cl,startingStyle:()=>hs});var hs,Cl,uu=a(()=>{"use strict";hs="data-starting-style",Cl="data-ending-style"});function vz(e){if(!fu){let t=[];fu=t,queueMicrotask(()=>{fu=null,mx.flushSync(()=>{for(let o of t)o()})})}fu.push(e)}function Ta(e,t=!1,o=!1){let n=yo();return q((r,i=null)=>{n.cancel();let s=Mn(e);if(s==null)return;let l=s,d=()=>{if(!o){mx.flushSync(r);return}vz(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(fx(l).map(f=>f.finished.then(Le))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(fx(l).some(u=>u.pending||u.playState!=="finished")){p();return}d()})}if(t){let f=hs;if(!l.hasAttribute(f)){n.request(p);return}let u=new MutationObserver(()=>{l.hasAttribute(f)||(u.disconnect(),p())});u.observe(l,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}n.request(p)})}var mx,fu,mu=a(()=>{"use strict";"use client";mx=c(er(),1);tr();Ge();bt();ux();GC();uu();fu=null});function Po(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=q(i),l=Ta(n,o,r);qC.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var qC,_i=a(()=>{"use strict";"use client";qC=c(I(),1);Ge();mu()});var _z,Sz,Io,It=a(()=>{"use strict";uu();_z={[hs]:""},Sz={[Cl]:""},Io={transitionStatus(e){return e==="starting"?_z:e==="ending"?Sz:null}}});function or(e,t=!1,o=!1,n=!1){let[r,i]=gx.useState(e&&t?"idle":void 0),[s,l]=gx.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),z(()=>{if(!e&&s&&r!=="ending"&&o){let d=rn.request(()=>{i("ending")});return()=>{rn.cancel(d)}}},[e,s,r,o]),z(()=>{if(!e||t||r===void 0)return;let d=rn.request(()=>{i(void 0)});return()=>{rn.cancel(d)}},[t,e,r]),z(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=rn.request(()=>{i("idle")});return()=>{rn.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var gx,Pa=a(()=>{"use strict";"use client";gx=c(I(),1);ke();tr()});var Ia=a(()=>{"use strict";bt()});function nt(){let e=Ye(wo.create).current;return Ea(e.disposeEffect),e}var kl,wo,ao=a(()=>{"use strict";"use client";so();lu();kl=0,wo=class e{static create(){return new e}currentId=kl;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=kl,o()},t)}isStarted(){return this.currentId!==kl}clear=()=>{this.currentId!==kl&&(clearTimeout(this.currentId),this.currentId=kl)};disposeEffect=()=>this.clear}});var YC=a(()=>{"use strict"});var rne,ine,KC=a(()=>{"use strict";It();rne=Pe.startingStyle,ine=Pe.endingStyle});var XC=a(()=>{"use strict";YC();KC()});var ye=Ze((ane,ZC)=>{"use strict";ZC.exports=window.wp.element});function bx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ez(document)),e.__wpStyleRuntime}function kz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${hx}]`))if(o.getAttribute(hx)===t)return!0;return!1}function JC(e,t,o){if(!e.head)return;let n=bx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(kz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(hx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Ez(e){let t=bx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)JC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Tz(e,t){let o=bx();o.styles.set(e,t);for(let n of o.documents.keys())JC(n,e,t)}var hx,co,Lr=a(()=>{"use strict";hx="data-wp-hash";typeof process>"u",Tz("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");co={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function yx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Iz(document)),e.__wpStyleRuntime}function Pz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${xx}]`))if(o.getAttribute(xx)===t)return!0;return!1}function QC(e,t,o){if(!e.head)return;let n=yx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Pz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(xx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Iz(e){let t=yx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)QC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Nz(e,t){let o=yx();o.styles.set(e,t);for(let n of o.documents.keys())QC(n,e,t)}var xx,Ht,nr=a(()=>{"use strict";xx="data-wp-hash";typeof process>"u",Nz("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');Ht={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function xs({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=bs.useRef(e!==void 0),[i,s]=bs.useState(()=>t),l=r&&e!==void 0?e:i,d=bs.useCallback(p=>{r||s(p)},[]);return[l,d]}var bs,gu=a(()=>{"use strict";"use client";bs=c(I(),1)});function ek(){return hu.useContext(wx)}var hu,wx,vx=a(()=>{"use strict";"use client";hu=c(I(),1),wx=hu.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function bu(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=q(r),[,s]=Vr.useState(0),l=Ye(Mz).current,d=Ye(Az).current,p=Vr.useRef(0),f=Vr.useRef(!0),u=Vr.useRef(null),m=Vr.useRef(null),h=q(()=>{f.current||(f.current=!0,s(_=>_+1))}),b=q((_,C)=>{d.set(_,C),h()}),w=q(_=>{d.delete(_),h()}),g=q(_=>{let C=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(k=>{C.set(k.element,{...k.registration.metadata??{},index:k.index}),o.current[k.index]=k.element,n&&(n.current[k.index]=k.registration.label!==void 0?k.registration.label:k.registration.textRef?.current?.textContent??k.element.textContent)}),p.current=o.current.length,C});function x(_){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||_.length<2)return;let C=new MutationObserver(T=>{if(!Lz(T))return;let P=null;for(let O of _)if(O.isConnected){if(P&&ok(P,O)>0){C.disconnect(),h();return}P=O}});m.current=C;let k=new Set;for(let T=1;T<_.length;T+=1){let P=Dz(_[T-1],_[T]);P&&k.add(P)}k.forEach(T=>C.observe(T,{childList:!0}))}let y=q(()=>{let[_,C]=Oz(d),k=g(_),T=u.current,P=!T||T.length!==_.length||_.some((O,A)=>{let j=T[A];return O.index!==j.index||O.element!==j.element||O.registration.index!==j.registration.index||O.registration.metadata!==j.registration.metadata});x(C),u.current=_,f.current=!1,P&&(l.forEach(O=>O(k)),i(k))});z(()=>(!f.current&&u.current&&g(u.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,g]),z(()=>{f.current&&y()}),z(()=>()=>{m.current?.disconnect(),f.current=!0},[]);let R=q(_=>(l.add(_),()=>{l.delete(_)})),v=Vr.useMemo(()=>({register:b,unregister:w,subscribeMapChange:R,nextIndexRef:p}),[b,w,R,p]);return(0,tk.jsx)(wx.Provider,{value:v,children:t})}function Az(){return new Map}function Mz(){return new Set}function Oz(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>ok(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function Dz(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function Lz(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function ok(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Vr,tk,_x=a(()=>{"use strict";"use client";Vr=c(I(),1);so();Ge();ke();vx();tk=c(S(),1)});function yu(){let[,e]=xu.useState({});return xu.useCallback(()=>{e({})},[])}var xu,Sx=a(()=>{"use strict";"use client";xu=c(I(),1)});function Vz(e,t="mui"){let o=wu.useRef(void 0),n=yu(),r=e??o.current;return wu.useEffect(()=>{o.current==null&&(nk+=1,o.current=`${t}-${nk}`,e==null&&n())},[e,t,n]),r}function Si(e,t){if(rk!==void 0){let o=rk();return e??(t?`${t}-${o}`:o)}return Vz(e,t)}var wu,nk,rk,El=a(()=>{"use strict";"use client";wu=c(I(),1);lx();Sx();nk=0;rk=Rl.useId});function at(e){return Si(e,"base-ui")}var No=a(()=>{"use strict";"use client";El()});function ue(e,t,o,n){let r=!1,i=!1,s=n??Ve;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ut=a(()=>{"use strict";bt()});var te={};yt(te,{cancelOpen:()=>uU,chipRemovePress:()=>qz,clearPress:()=>Gz,closePress:()=>Wz,closeWatcher:()=>rU,decrementPress:()=>Xz,disabled:()=>mU,drag:()=>cU,escapeKey:()=>nU,focusOut:()=>oU,imperativeAction:()=>bU,incrementPress:()=>Kz,initial:()=>hU,inputBlur:()=>Qz,inputChange:()=>Zz,inputClear:()=>Jz,inputPaste:()=>eU,inputPress:()=>tU,itemPress:()=>Uz,keyboard:()=>sU,linkPress:()=>$z,listNavigation:()=>iU,missing:()=>gU,none:()=>Fz,outsidePress:()=>zz,pointer:()=>aU,popupClose:()=>pU,scrub:()=>dU,siblingOpen:()=>fU,swipe:()=>xU,trackPress:()=>Yz,triggerFocus:()=>jz,triggerHover:()=>Bz,triggerPress:()=>Hz,wheel:()=>lU,windowResize:()=>yU});var Fz,Hz,Bz,jz,zz,Uz,Wz,$z,Gz,qz,Yz,Kz,Xz,Zz,Jz,Qz,eU,tU,oU,nU,rU,iU,sU,aU,cU,lU,dU,pU,uU,fU,mU,gU,hU,bU,xU,yU,ik=a(()=>{"use strict";Fz="none",Hz="trigger-press",Bz="trigger-hover",jz="trigger-focus",zz="outside-press",Uz="item-press",Wz="close-press",$z="link-press",Gz="clear-press",qz="chip-remove-press",Yz="track-press",Kz="increment-press",Xz="decrement-press",Zz="input-change",Jz="input-clear",Qz="input-blur",eU="input-paste",tU="input-press",oU="focus-out",nU="escape-key",rU="close-watcher",iU="list-navigation",sU="keyboard",aU="pointer",cU="drag",lU="wheel",dU="scrub",pU="popup-close",uU="cancel-open",fU="sibling-open",mU="disabled",gU="missing",hU="initial",bU="imperative-action",xU="swipe",yU="window-resize"});var ft=a(()=>{"use strict";ik()});function sk(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=ek(),f=ys.useRef(-1),[u,m]=ys.useState(i==null&&t?()=>{if(f.current===-1){let g=p.current;p.current+=1,f.current=g}return f.current}:-1),h=i??u,b=ys.useRef(null),w=ys.useCallback(g=>{let x=b.current;x&&l(x),b.current=g,g&&s(g,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return z(()=>{if(i==null)return d(g=>{let x=b.current?g.get(b.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:w,index:h}}var ys,ak=a(()=>{"use strict";"use client";ys=c(I(),1);ke();vx()});var Ine,Nne,ck=a(()=>{"use strict";It();Ine=Pe.startingStyle,Nne=Pe.endingStyle});var lk=a(()=>{"use strict"});var dk=a(()=>{"use strict"});function vu(){return typeof window<"u"}function Nt(e){return _u(e)?(e.nodeName||"").toLowerCase():"#document"}function Fe(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function ir(e){var t;return(t=(_u(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function _u(e){return vu()?e instanceof Node||e instanceof Fe(e).Node:!1}function Ee(e){return vu()?e instanceof Element||e instanceof Fe(e).Element:!1}function Oe(e){return vu()?e instanceof HTMLElement||e instanceof Fe(e).HTMLElement:!1}function Uo(e){return!vu()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Fe(e).ShadowRoot}function vs(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Bt(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function pk(e){return/^(table|td|th)$/.test(Nt(e))}function Tl(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function Su(e){let t=Ee(e)?Bt(e):e;return ws(t.transform)||ws(t.translate)||ws(t.scale)||ws(t.rotate)||ws(t.perspective)||!Ru()&&(ws(t.backdropFilter)||ws(t.filter))||SU.test(t.willChange||"")||RU.test(t.contain||"")}function uk(e){let t=rr(e);for(;Oe(t)&&!sr(t);){if(Su(t))return t;if(Tl(t))return null;t=rr(t)}return null}function Ru(){return Rx==null&&(Rx=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Rx}function sr(e){return/^(html|body|#document)$/.test(Nt(e))}function Bt(e){return Fe(e).getComputedStyle(e)}function Pl(e){return Ee(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function rr(e){if(Nt(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Uo(e)&&e.host||ir(e);return Uo(t)?t.host:t}function fk(e){let t=rr(e);return sr(t)?(e.ownerDocument||e).body:Oe(t)&&vs(t)?t:fk(t)}function Ri(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=fk(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Fe(r);if(i){let l=Cu(s);return t.concat(s,s.visualViewport||[],vs(r)?r:[],l&&o?Ri(l):[])}else return t.concat(r,Ri(r,[],o))}function Cu(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var SU,RU,ws,Rx,ct=a(()=>{"use strict";SU=/transform|translate|scale|rotate|perspective|filter/,RU=/paint|layout|strict|content/,ws=e=>!!e&&e!=="none"});function mk(e=!1){let t=ku.useContext(Cx);if(t===void 0&&!e)throw new Error(je(16));return t}var ku,Cx,kx=a(()=>{"use strict";"use client";Ft();ku=c(I(),1),Cx=ku.createContext(void 0)});function hk(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:gk.useMemo(()=>{let p={onKeyDown(f){o&&t&&f.key!=="Tab"&&f.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var gk,bk=a(()=>{"use strict";"use client";gk=c(I(),1)});function _e(e){return e?.ownerDocument||document}var jt=a(()=>{"use strict";ct()});function Na(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(Fe(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var Ex=a(()=>{"use strict";jt()});function Wo(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=Aa.useRef(null),l=mk(!0),d=i??l!==void 0,{props:p}=hk({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),f=Aa.useCallback(()=>{let h=s.current;Tx(h)&&d&&t&&p.disabled===void 0&&h.disabled&&(h.disabled=!1)},[t,p.disabled,d]);z(f,[f]);let u=Aa.useCallback((h={})=>{let{onClick:b,onMouseDown:w,onKeyUp:g,onKeyDown:x,onPointerDown:y,...R}=h;return ot({onClick(v){if(t){v.preventDefault();return}b?.(v)},onMouseDown(v){t||w?.(v)},onKeyDown(v){if(t||(Sl(v),x?.(v),v.baseUIHandlerPrevented))return;let _=v.target===v.currentTarget,C=v.currentTarget,k=Tx(C),T=!r&&CU(C),P=_&&(r?k:!T),O=v.key==="Enter",A=v.key===" ",j=C.getAttribute("role"),M=j?.startsWith("menuitem")||j==="option"||j==="gridcell";if(_&&d&&A){if(v.defaultPrevented&&M)return;v.preventDefault(),(!r||k)&&(v.preventBaseUIHandler(),Na(C,v));return}if(!P||r||!A&&!O){_&&T&&A&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),O&&(v.preventBaseUIHandler(),Na(C,v)))},onKeyUp(v){if(!t){if(Sl(v),g?.(v),v.target===v.currentTarget&&r&&d&&Tx(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),Na(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}y?.(v)}},r?{type:"button"}:{role:"button"},p,R)},[t,p,d,r]),m=q(h=>{s.current=h,f()});return{getButtonProps:u,buttonRef:m}}function Tx(e){return Oe(e)&&e.tagName==="BUTTON"}function CU(e){return Oe(e)&&e.tagName==="A"&&!!e.href}var Aa,Eu=a(()=>{"use strict";"use client";Aa=c(I(),1);ct();Ge();ke();wi();kx();bk();Ex()});var Il=a(()=>{"use strict";Eu()});function Se(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var ar=a(()=>{"use strict"});function Je(e){let t=Ye(kU,e).current;return t.next=e,z(t.effect),t}function kU(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Ci=a(()=>{"use strict";"use client";ke();so()});var xk=a(()=>{"use strict"});var yk=a(()=>{"use strict"});var wk=a(()=>{"use strict"});var vk=a(()=>{"use strict"});var _k=a(()=>{"use strict"});var tre,ore,Sk=a(()=>{"use strict";It();tre=Pe.startingStyle,ore=Pe.endingStyle});var Rk=a(()=>{"use strict";yk();wk();dk();vk();_k();xk();Sk()});function MU(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var OU,DU,Ck,_s,Ss,Tu=a(()=>{"use strict";({userAgent:OU,platform:DU,maxTouchPoints:Ck}=MU()),_s=OU.toLowerCase(),Ss=DU.toLowerCase()});var Nx={};yt(Nx,{android:()=>Ek,apple:()=>Ix,ios:()=>Px,linux:()=>VU,mac:()=>Tk,windows:()=>LU});var Px,kk,Ek,Tk,LU,VU,Ix,Ax=a(()=>{"use strict";Tu();Px=/^i(os$|p)/.test(Ss)||Ss==="macintel"&&Ck>1,kk="android",Ek=Ss===kk||_s.includes(kk),Tk=!Px&&Ss.startsWith("mac"),LU=Ss.startsWith("win"),VU=!Ek&&/^(linux|chrome os)/.test(Ss),Ix=Tk||Px});var Ox={};yt(Ox,{blink:()=>HU,gecko:()=>FU,webkit:()=>Mx});var Mx,FU,HU,Pk=a(()=>{"use strict";Tu();Mx=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),FU=!Mx&&_s.includes("firefox"),HU=!Mx&&_s.includes("chrom")});var Dx={};yt(Dx,{voiceOver:()=>BU});var BU,Ik=a(()=>{"use strict";Ax();BU=Ix});var Lx={};yt(Lx,{jsdom:()=>jU});var jU,Nk=a(()=>{"use strict";Tu();jU=/jsdom|happydom/.test(_s)});var Vx={};yt(Vx,{iOS:()=>zU});var zU,Ak=a(()=>{"use strict";zU="@supports (-webkit-touch-callout: none)"});var Qe={};yt(Qe,{engine:()=>Ox,env:()=>Lx,mediaQuery:()=>Vx,os:()=>Nx,screenReader:()=>Dx});var Mk=a(()=>{"use strict";Ax();Pk();Ik();Nk();Ak()});var sn=a(()=>{"use strict";Mk()});function Pu(e,t){return vs(e)?e:t}function Vk(e,t,o){return/hidden|clip/.test(e.getComputedStyle(Pu(t,o)).overflowY)}function UU(e){if(typeof document>"u")return!1;let t=_e(e);return Fe(t).innerWidth-t.documentElement.clientWidth>0}function WU(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=_e(e),n=o.documentElement,r=o.body,i=Pu(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function $U(e){let t=_e(e),o=t.documentElement,n=t.body,r=Pu(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function GU(e){let t=_e(e),o=t.documentElement,n=t.body,r=Fe(o),i=0,s=0,l=!1,d=rn.create();if(Qe.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let h=r.getComputedStyle(o),b=r.getComputedStyle(n),x=(h.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,Ok={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},Lk=o.style.scrollBehavior,Dk={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let y=o.scrollHeight>o.clientHeight,R=o.scrollWidth>o.clientWidth,v=h.overflowY==="scroll"||b.overflowY==="scroll",_=h.overflowX==="scroll"||b.overflowX==="scroll",C=Math.max(0,r.innerWidth-n.clientWidth),k=Math.max(0,r.innerHeight-n.clientHeight),T=parseFloat(b.marginTop)+parseFloat(b.marginBottom),P=parseFloat(b.marginLeft)+parseFloat(b.marginRight),O=Pu(o,n);if(l=WU(e),l){o.style.scrollbarGutter=x,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||v)&&(o.style.overflowY="scroll"),(R||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:T||k?`calc(100dvh - ${T+k}px)`:"100dvh",width:P||C?`calc(100vw - ${P+C}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function f(){Object.assign(o.style,Ok),Object.assign(n.style,Dk),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=Lk)}function u(){f(),d.request(p)}p();let m=Se(r,"resize",u);return()=>{d.cancel(),f(),typeof r.removeEventListener=="function"&&m()}}function Iu(e=!0,t=null){z(()=>{if(e)return qU.acquire(t)},[e,t])}var Ok,Dk,Lk,Fx,qU,Hx=a(()=>{"use strict";"use client";ct();ar();sn();jt();ke();ao();tr();Ok={},Dk={},Lk="";Fx=class{lockCount=0;restore=null;timeoutLock=wo.create();timeoutUnlock=wo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=_e(t),n=o.documentElement,r=o.body,i=Fe(n);if(Vk(i,n,r)){let l=new i.MutationObserver(()=>{Vk(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=Qe.os.ios||!UU(t);this.restore=s?$U(t):GU(t)}},qU=new Fx});function Ao(e){e.preventDefault(),e.stopPropagation()}function Fk(e){return"nativeEvent"in e}function cr(e){return e.pointerType===""&&e.isTrusted?!0:Qe.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Ma(e){return Qe.env.jsdom?!1:!Qe.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(Qe.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function $o(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function Hk(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var an=a(()=>{"use strict";sn()});function zt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Uo(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function On(e,t){let o=e;for(;o;){if(Ee(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Uo(o)?o.host:null)}return null}function Ke(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var Bk=a(()=>{"use strict";ct()});var Nl,Bx,Al,Ml,jx,Nu,Au=a(()=>{"use strict";Nl="data-base-ui-focusable",Bx="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Al="ArrowLeft",Ml="ArrowRight",jx="ArrowUp",Nu="ArrowDown"});var E={};yt(E,{align:()=>ZU,anchorHidden:()=>Wx,closed:()=>Ux,endingStyle:()=>KU,open:()=>zx,side:()=>XU,startingStyle:()=>YU});var zx,Ux,YU,KU,Wx,XU,ZU,jk=a(()=>{"use strict";uu();zx="data-open",Ux="data-closed",YU=hs,KU=Cl,Wx="data-anchor-hidden",XU="data-side",ZU="data-align"});var Ne={};yt(Ne,{popupOpen:()=>Mu,pressed:()=>$x});var Mu,$x,zk=a(()=>{"use strict";Mu="data-popup-open",$x="data-pressed"});var JU,QU,eW,tW,oW,Oa,Uk,Dn,Da,fe=a(()=>{"use strict";It();jk();zk();JU={[Mu]:""},QU={[Mu]:"",[$x]:""},eW={[zx]:""},tW={[Ux]:""},oW={[Wx]:""},Oa={open(e){return e?JU:null}},Uk={open(e){return e?QU:null}},Dn={open(e){return e?eW:tW},anchorHidden(e){return e?oW:null}},Da={...Dn,...Io}});var kre,Ol,Ou=a(()=>{"use strict";fe();kre=Ne.popupOpen,Ol="data-trigger-disabled"});function ki(e,t){if(!Ee(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Ol);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(Ol);return!1}function Du(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function Wk(e){return e.matches("html,body")}function Fr(e){return Oe(e)&&e.matches(Bx)}function qx(e){return On(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Bx}`)!=null}function Dl(e){return e?e.getAttribute("role")==="combobox"&&Fr(e):!1}function $k(e){if(!e||Qe.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Rs(e){return e?e.hasAttribute(Nl)?e:e.querySelector(`[${Nl}]`)||e:null}var vo=a(()=>{"use strict";ct();sn();Bk();Au();Ou()});function nW(e,t){return t!=null&&!$o(t)?0:typeof e=="function"?e():e}function Ln(e,t,o){let n=nW(e,o);return typeof n=="number"?n:n?.[t]}function Yx(e){return typeof e=="function"?e():e}function Lu(e,t){return t||e==="click"||e==="mousedown"}function Gk(e){return e?.includes("mouse")&&e!=="mousedown"}var Ll=a(()=>{"use strict";an();vo()});function rW(e,t){e.current=t.current}function Kx(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=_o.useRef(o),i=_o.useRef(o),s=_o.useRef(null),l=_o.useRef(null),d=nt();return z(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:Ln(r.current,"open"),close:Ln(o,"close")}},[o,s,r,i]),(0,qk.jsx)(Yk.Provider,{value:_o.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function Xx(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=_o.useContext(Yk),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:f,timeout:u}=r,[m,h]=_o.useState(!1),b=_o.useRef(o);return z(()=>{b.current=o},[o]),z(()=>{function w(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,u.clear()}if(i.current&&!o&&i.current===n){if(h(!1),l){let g=n;return u.start(l,()=>{e.select("open")||i.current&&i.current!==g||w()}),()=>{(b.current||i.current!==g)&&u.clear()}}w()}},[o,n,i,s,l,d,p,u,e]),z(()=>{if(!o)return;let w=p.current,g=i.current;u.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:h},i.current=n,s.current={open:0,close:Ln(d.current,"close")},g!==null&&g!==n?(h(!0),w?.setIsInstantPhase(!0),w?.onOpenChange(!1,ue(te.none))):(h(!1),w?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,u]),z(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,rW(s,d),u.clear()}},[p,i,s,n,d,u]),_o.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:m}),[i,f,s,m])}var _o,qk,Yk,Kk=a(()=>{"use strict";"use client";_o=c(I(),1);ao();ke();Ll();ut();ft();qk=c(S(),1),Yk=_o.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new wo,currentIdRef:{current:null},currentContextRef:{current:null}})});function lo(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Cs=a(()=>{"use strict"});var Xk,La,Vu,Fu=a(()=>{"use strict";Xk={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},La={...Xk,position:"fixed",margin:0,top:0,left:0},Vu={...Xk,position:"absolute"}});var Hu,Zk,Va,Zx=a(()=>{"use strict";"use client";Hu=c(I(),1);ke();sn();Fu();Zk=c(S(),1),Va=Hu.forwardRef(function(t,o){let[n,r]=Hu.useState();return z(()=>{Qe.screenReader.voiceOver&&Qe.engine.webkit&&r("button")},[]),(0,Zk.jsx)("span",{...t,ref:o,style:La,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function ju(e,t,o){return Vn(e,Ei(t,o))}function dr(e,t){return typeof e=="function"?e(t):e}function Qt(e){return e.split("-")[0]}function Go(e){return e.split("-")[1]}function zu(e){return e==="x"?"y":"x"}function Hl(e){return e==="y"?"height":"width"}function Mo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Bl(e){return zu(Mo(e))}function eE(e,t,o){o===void 0&&(o=!1);let n=Go(e),r=Bl(e),i=Hl(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Vl(s)),[s,Vl(s)]}function tE(e){let t=Vl(e);return[Bu(e),t,Bu(t)]}function Bu(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function cW(e,t,o){switch(e){case"top":case"bottom":return o?t?Qk:Jk:t?Jk:Qk;case"left":case"right":return t?sW:aW;default:return[]}}function oE(e,t,o,n){let r=Go(e),i=cW(Qt(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Bu)))),i}function Vl(e){let t=Qt(e);return iW[t]+e.slice(t.length)}function lW(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function Uu(e){return typeof e!="number"?lW(e):{top:e,right:e,bottom:e,left:e}}function Hr(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var Ei,Vn,Ti,Fl,lr,iW,Jk,Qk,sW,aW,Br=a(()=>{"use strict";Ei=Math.min,Vn=Math.max,Ti=Math.round,Fl=Math.floor,lr=e=>({x:e,y:e}),iW={left:"right",right:"left",bottom:"top",top:"bottom"};Jk=["left","right"],Qk=["right","left"],sW=["top","bottom"],aW=["bottom","top"]});function jr(e,t){return t<0||t>=e.length}function ks(e,t){return Pi(e.current,{disabledIndices:t})}function Fa(e,t){return Pi(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function nE(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>Pi(e,{startingIndex:t,decrement:n,disabledIndices:s}),f,u=!1;if(!r)f=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let m=n?-1:e.length;i&&t!==m?f=-1:(f=n?d:l,u=!0)}else f=p();return{index:jr(e,f)?-1:f,wrapped:u}}function Pi(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&zr(e,i,n));return i}function zr(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!Es(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function dW(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Es(e,t=e?Bt(e):null){return!e||!e.isConnected||!t||dW(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Ha=a(()=>{"use strict";ct()});function uW(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Uo(o)?o.host:null}function Qx(e){for(let t of Array.from(e.children))if(Nt(t)==="summary")return t;return null}function fW(e,t){let o=Qx(t);return!!o&&(e===o||de(o,e))}function rE(e){let t=e?Nt(e):"";return e!=null&&e.matches(pW)&&(t!=="summary"||e.parentElement!=null&&Nt(e.parentElement)==="details"&&Qx(e.parentElement)===e)&&(t!=="details"||Qx(e)==null)&&(t!=="input"||e.type!=="hidden")}function iE(e){if(!rE(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=uW(t)){let o=t!==e,n=Nt(t)==="slot";if(t.hasAttribute("inert")||o&&Nt(t)==="details"&&!t.open&&!fW(e,t)||t.hasAttribute("hidden")||!n&&!mW(t,o))return!1}return!0}function mW(e,t){let o=Bt(e);return t?o.display!=="none":Es(e,o)}function sE(e){let t=e.tabIndex;if(t<0){let o=Nt(e);if(o==="details"||o==="audio"||o==="video"||Oe(e)&&e.isContentEditable)return 0}return t}function Jx(e){if(Nt(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function gW(e,t){let o=Jx(e);if(!o)return!0;let n=t.find(r=>{let i=Jx(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=Jx(r);return i?.name===o.name&&i.form===o.form})===o}function aE(e){if(Oe(e)&&Nt(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Oe(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function cE(e,t){aE(e).forEach(o=>{rE(o)&&t.push(o),cE(o,t)})}function lE(e,t,o){aE(e).forEach(n=>{Oe(n)&&n.matches(t)&&o.push(n),lE(n,t,o)})}function Wu(e){return iE(e)&&sE(e)>=0}function ey(e){let t=[];return cE(e,t),t.filter(iE)}function jl(e){let t=ey(e);return t.filter(o=>sE(o)>=0&&gW(o,t))}function dE(e,t){let o=jl(e),n=o.length;if(n===0)return;let r=zt(_e(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function $u(e){return dE(_e(e).body,1)||e}function Gu(e){return dE(_e(e).body,-1)||e}function Ts(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function pE(e){jl(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function ty(e){let t=[];lE(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var pW,qu=a(()=>{"use strict";ct();jt();vo();Ha();pW='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function cn(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...cn(e,r.id,o)])}function oy(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var Ba=a(()=>{"use strict"});function pr(e){return`data-base-ui-${e}`}var zl=a(()=>{"use strict"});function ja(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(Yu);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Le;let s=requestAnimationFrame(i);return Yu=s,()=>{Yu===s&&(cancelAnimationFrame(s),Yu=0)}}var Yu,ny=a(()=>{"use strict";bt();Yu=0});function hE(e){return e?Uo(e)?e.host:hE(e.parentNode):null}function hW(e,t,o,{mark:n=!0}){let r=fE(t,e),i=n?gE(t,mE(r),new Set(r)):[],s=[],l=[];if(o){let d=fE(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);gE(t,mE(p),new Set(p)).forEach(u=>{let m=u.getAttribute("aria-hidden"),h=m!==null&&m!=="false",b=(Ul.get(u)||0)+1;Ul.set(u,b),s.push(u),b===1&&h&&Ku.add(u),h||u.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(Wl.get(d)||0)+1;Wl.set(d,p),l.push(d),p===1&&d.setAttribute(uE,"")}),ry+=1,()=>{s.forEach(d=>{let p=(Ul.get(d)||0)-1;Ul.set(d,p),p||(Ku.has(d)||d.removeAttribute("aria-hidden"),Ku.delete(d))}),n&&l.forEach(d=>{let p=(Wl.get(d)||0)-1;Wl.set(d,p),p||d.removeAttribute(uE)}),ry-=1,ry||(Ul=new WeakMap,Ku=new WeakSet,Wl=new WeakMap)}}function iy(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=_e(e[0]).body;return hW(e,r,o,{mark:n})}var uE,Ul,Ku,Wl,ry,fE,mE,gE,bE=a(()=>{"use strict";ct();jt();uE="data-base-ui-inert",Ul=new WeakMap,Ku=new WeakSet,Wl=new WeakMap,ry=0;fE=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=hE(o);return e.contains(n)?n:null}).filter(o=>o!=null),mE=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},gE=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{Nt(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var xE,Xu,bW,xW,cie,lie,yE,wE,vE,Ps=a(()=>{"use strict";xE={style:{transition:"none"}},Xu="data-base-ui-click-trigger",bW="data-base-ui-swipe-ignore",xW="data-swipe-ignore",cie=`[${bW}]`,lie=`[${xW}]`,yE={fallbackAxisSide:"none"},wE={fallbackAxisSide:"end"},vE={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Zu(e={}){let{ref:t,container:o,componentProps:n=Ve,elementProps:r}=e,i=Si(),l=ay()?.portalNode,[d,p]=mt.useState(null),[f,u]=mt.useState(null),m=q(g=>{g!==null&&u(g)}),h=mt.useRef(null);z(()=>{if(o===null){h.current&&(h.current=null,u(null),p(null));return}let g=(o&&(_u(o)?o:o.current))??l??document.body;if(g==null){h.current&&(h.current=null,u(null),p(null));return}h.current!==g&&(h.current=g,u(null),p(g))},[o,l]);let b=se("div",n,{ref:[t,m],props:[{id:i,[yW]:""},r]}),w=d&&b?sy.createPortal(b,d):null;return{node:f,nodeId:mt.isValidElement(b)?b.props.id:void 0,subtree:w}}var mt,sy,Is,_E,ay,yW,$l,Ju=a(()=>{"use strict";"use client";mt=c(I(),1),sy=c(er(),1);ct();ar();Cs();El();ke();Ge();bt();Zx();qu();ut();ft();zl();Me();Ps();Is=c(S(),1),_E=mt.createContext(null),ay=()=>mt.useContext(_E),yW=pr("portal");$l=mt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:f,nodeId:u,subtree:m}=Zu({container:l,ref:o,componentProps:t,elementProps:p}),h=mt.useRef(null),b=mt.useRef(null),w=mt.useRef(null),g=mt.useRef(null),[x,y]=mt.useState(null),R=mt.useRef(!1),v=x?.modal,_=x?.open,C=!!x&&!x.modal&&x.open&&!!f;mt.useEffect(()=>{if(!f||v)return;function T(P){f&&P.relatedTarget&&Ts(P)&&(P.type==="focusin"?R.current&&(ty(f),R.current=!1):(pE(f),R.current=!0))}return lo(Se(f,"focusin",T,!0),Se(f,"focusout",T,!0))},[f,v]),z(()=>{!f||_!==!0||!R.current||(ty(f),R.current=!1)},[_,f]);let k=mt.useMemo(()=>({beforeOutsideRef:h,afterOutsideRef:b,beforeInsideRef:w,afterInsideRef:g,portalNode:f,setFocusManagerState:y}),[f]);return(0,Is.jsxs)(mt.Fragment,{children:[m,(0,Is.jsxs)(_E.Provider,{value:k,children:[C&&f&&(0,Is.jsx)(Va,{"data-type":"outside",ref:h,onFocus:T=>{if(Ts(T,f))w.current?.focus();else{let P=x?x.domReference:null;Gu(P)?.focus()}}}),C&&f&&(0,Is.jsx)("span",{role:d,"aria-owns":u,style:vE}),f&&sy.createPortal(s,f),C&&f&&(0,Is.jsx)(Va,{"data-type":"outside",ref:b,onFocus:T=>{if(Ts(T,f))g.current?.focus();else{let P=x?x.domReference:null;$u(P)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ue(te.focusOut,T.nativeEvent))}}})]})]})})});function SE(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var RE=a(()=>{"use strict"});var Ns,wW,vW,_W,Ii,ln,Ur=a(()=>{"use strict";"use client";Ns=c(I(),1),wW=c(S(),1),vW=Ns.createContext(null),_W=Ns.createContext(null),Ii=()=>Ns.useContext(vW)?.id||null,ln=e=>{let t=Ns.useContext(_W);return e??t}});function SW(e,t){let o=Fe(Ke(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(cr(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function cy(){Ni=Ni.filter(e=>e.deref()?.isConnected)}function kE(e){cy(),e&&Nt(e)!=="body"&&(Ni.push(new WeakRef(e)),Ni.length>CE&&(Ni=Ni.slice(-CE)))}function EE(){return cy(),Ni[Ni.length-1]?.deref()}function RW(e){return e?Wu(e)?e:jl(e)[0]||e:null}function TE(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=ey(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Wu(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function ql(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:m,beforeContentFocusGuardRef:h,externalTree:b,getInsideElements:w}=e,g=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:R,dataRef:v}=t.context,_=q(()=>v.current.floatingContext?.nodeId),C=r===!1,k=Dl(x)&&C,T=Je(r),P=Je(i),O=Je(s),A=Je(f),j=Je(g),M=ln(b),V=ay(),N=eo.useRef(!1),D=eo.useRef(!1),X=eo.useRef(!1),B=eo.useRef(null),L=eo.useRef(""),H=eo.useRef(""),Y=eo.useRef(null),$=eo.useRef(null),Q=To(Y,h,V?.beforeInsideRef),F=To($,V?.afterInsideRef),W=nt(),Z=nt(),K=yo(),me=V!=null,oe=Rs(y),be=q((ee=oe)=>ee?jl(ee):[]),ve=q(()=>w?.().filter(ee=>ee!=null)??[]);eo.useEffect(()=>{if(n||!d)return;function ee(ae){ae.key==="Tab"&&de(oe,zt(_e(oe)))&&be().length===0&&!k&&Ao(ae)}let ge=_e(oe);return Se(ge,"keydown",ee)},[n,oe,d,k,be]),eo.useEffect(()=>{if(n||!g)return;let ee=_e(oe);function ge(){X.current=!1}function ae(Xe){let le=Ke(Xe),Ae=ve(),re=de(y,le)||de(x,le)||de(V?.portalNode,le)||Ae.some(Ie=>Ie===le||de(Ie,le));X.current=!re,H.current=Xe.pointerType||"keyboard",On(le,`[${Xu}]`)&&(D.current=!0,Z.start(0,()=>{D.current=!1}))}function Re(){H.current="keyboard"}return lo(Se(ee,"pointerdown",ae,!0),Se(ee,"pointerup",ge,!0),Se(ee,"pointercancel",ge,!0),Se(ee,"keydown",Re,!0),ge)},[n,y,x,oe,g,V,Z,ve]),eo.useEffect(()=>{if(n||!p)return;let ee=_e(oe);function ge(){D.current=!0,Z.start(0,()=>{D.current=!1})}function ae(Ae){let re=Ke(Ae);Wu(re)&&(B.current=re)}function Re(Ae){let re=Ae.relatedTarget,Ie=Ae.currentTarget,it=Ke(Ae);d&&re==null&&it!=null&&de(y,it)&&kE(it),queueMicrotask(()=>{let pt=_(),U=t.context.triggerElements,J=ve(),Te=re?.hasAttribute(pr("focus-guard"))&&[Y.current,$.current,V?.beforeInsideRef.current,V?.afterInsideRef.current,V?.beforeOutsideRef.current,V?.afterOutsideRef.current,Mn(m),Mn(u)].includes(re),ie=!(de(x,re)||de(y,re)||de(re,y)||de(V?.portalNode,re)||J.some(pe=>pe===re||de(pe,re))||U.hasMatchingElement(pe=>de(pe,re))||Te||M&&(cn(M.nodesRef.current,pt).find(pe=>de(pe.context?.elements.floating,re)||de(pe.context?.elements.domReference,re))||oy(M.nodesRef.current,pt).find(pe=>[pe.context?.elements.floating,Rs(pe.context?.elements.floating)].includes(re)||pe.context?.elements.domReference===re)));if(Ie===x&&oe&&TE(oe),l&&Ie!==x&&!Es(it)&&zt(ee)===ee.body){if(Oe(oe)&&(oe.focus(),l==="popup")){K.request(()=>{oe.focus()});return}let pe=be(),Pt=B.current,ht=(Pt&&pe.includes(Pt)?Pt:null)||pe[pe.length-1]||oe;Oe(ht)&&ht.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(k||!d)&&re&&ie&&!D.current&&(k||re!==EE())&&(N.current=!0,t.setOpen(!1,ue(te.focusOut,Ae)))})}function Xe(){X.current||(v.current.insideReactTree=!0,W.start(0,()=>{v.current.insideReactTree=!1}))}let le=Oe(x)?x:null;if(!(!y&&!le))return lo(le&&Se(le,"focusout",Re),le&&Se(le,"pointerdown",ge),y&&Se(y,"focusin",ae),y&&Se(y,"focusout",Re),y&&V&&Se(y,"focusout",Xe,!0))},[n,x,y,oe,d,M,V,t,p,l,be,k,_,v,W,Z,K,u,m,ve]),eo.useEffect(()=>{if(n||!y||!g)return;let ee=Array.from(V?.portalNode?.querySelectorAll(`[${pr("portal")}]`)||[]),ae=(M?oy(M.nodesRef.current,_()):[]).find(Ie=>Dl(Ie.context?.elements.domReference||null))?.context?.elements.domReference,Xe=[...[y,...ee,Y.current,$.current,V?.beforeOutsideRef.current,V?.afterOutsideRef.current,...ve()],ae,Mn(m),Mn(u),k?x:null].filter(Ie=>Ie!=null),le=iy(Xe,{ariaHidden:d||k,mark:!1}),Ae=[y,...ee].filter(Ie=>Ie!=null),re=iy(Ae);return()=>{re(),le()}},[g,n,x,y,d,V,k,M,_,u,m,ve]),z(()=>{if(!g||n||!Oe(oe))return;L.current="",H.current="";let ee=_e(oe),ge=zt(ee);queueMicrotask(()=>{let ae=T.current,Re=typeof ae=="function"?ae(A.current||""):ae;if(Re===void 0||Re===!1||de(oe,ge))return;let le=null,Ae=()=>(le==null&&(le=be(oe)),le[0]||oe),re;Re===!0||Re===null?re=Ae():re=Mn(Re),re=re||Ae();let Ie=de(oe,zt(ee)),it=v.current.openEvent,pt=it?.type==="mousedown"&&cr(it);ja(re,{sync:pt,preventScroll:re===oe,shouldFocus(){if(!j.current)return!1;if(Ie)return!0;let U=zt(ee);return!(U!==re&&de(oe,U))}})})},[n,g,oe,be,T,A,j,v]);let ce=eo.useRef(null);z(()=>{if(n||!oe){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ee=_e(oe),ge=zt(ee),ae=A.current==null;kE(ge);function Re(le){if(le.open||(L.current=SW(le.nativeEvent,H.current)),(le.reason===te.focusOut&&le.triggerElement?.hasAttribute(pr("focus-guard"))||le.reason===te.triggerHover&&le.nativeEvent.type==="mouseleave")&&(N.current=!0),le.reason===te.outsidePress)if(le.nested)N.current=!1;else if(cr(le.nativeEvent)||Ma(le.nativeEvent))N.current=!1;else{let Ae=!1;_e(oe).createElement("div").focus({get preventScroll(){return Ae=!0,!1}}),Ae?N.current=!1:N.current=!0}}R.on("openchange",Re);function Xe(le){let Ae=P.current,re=typeof Ae=="function"?Ae(le):Ae;if(re===void 0||re===!1)return null;re===null&&(re=!0);let Ie=x?.isConnected?x:null,it=ge?.isConnected&&Nt(ge)!=="body"?ge:null,pt=ae?it||Ie:Ie||it;return pt||(pt=EE()||null),typeof re=="boolean"?pt:Mn(re)||pt||null}return()=>{R.off("openchange",Re);let le=zt(ee),Ae=ve(),re=de(y,le)||Ae.some(J=>J===le||de(J,le))||M&&cn(M.nodesRef.current,_(),!1).some(J=>de(J.context?.elements.floating,le)),Ie=P.current,it=L.current,pt=Xe(it),U={cancelled:!1};ce.current=U,queueMicrotask(()=>{ce.current===U&&(ce.current=null);let J=RW(pt),Te=O.current??typeof Ie!="boolean";if(!U.cancelled&&Ie&&!N.current&&Oe(J)&&(!(!Te&&J!==le&&le!==ee.body)||re)){let ie={preventScroll:!0};it==="keyboard"&&(ie.focusVisible=!0),J.focus(ie)}N.current=!1})}},[n,y,oe,P,O,A,R,M,x,_,ve]),z(()=>{if(!Qe.engine.webkit||g||!y)return;let ee=zt(_e(y));!Oe(ee)||!Fr(ee)||de(y,ee)&&ee.blur()},[g,y]),z(()=>{if(!(n||!V))return V.setFocusManagerState({modal:d,closeOnFocusOut:p,open:g,onOpenChange:t.setOpen,domReference:x}),()=>{V.setFocusManagerState(null)}},[n,V,d,g,t,p,x]),z(()=>{if(!(n||!oe))return TE(oe),()=>{queueMicrotask(cy)}},[n,oe]);let xe=!n&&(d?!k:!0)&&(me||d);return(0,Gl.jsxs)(eo.Fragment,{children:[xe&&(0,Gl.jsx)(Va,{"data-type":"inside",ref:Q,onFocus:ee=>{if(d){let ge=be();ja(ge[ge.length-1])}else V?.portalNode&&(N.current=!1,Ts(ee,V.portalNode)?$u(x)?.focus():Mn(m??V.beforeOutsideRef)?.focus())}}),o,xe&&(0,Gl.jsx)(Va,{"data-type":"inside",ref:F,onFocus:ee=>{d?ja(be()[0]):V?.portalNode&&(p&&(N.current=!0),Ts(ee,V.portalNode)?Gu(x)?.focus():Mn(u??V.afterOutsideRef)?.focus())}})]})}var eo,Gl,CE,Ni,PE=a(()=>{"use strict";"use client";eo=c(I(),1);ct();ar();Cs();gs();Ci();Ge();ke();ao();sn();tr();jt();Zx();vo();an();qu();Ba();Ha();ut();ft();zl();ny();bE();Ju();Ur();Ps();ux();Gl=c(S(),1);CE=20,Ni=[]});function Kl(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=te.triggerPress}=t,p=e.context.dataRef,f=Yl.useRef(void 0),u=yo(),m=nt(),h=Yl.useMemo(()=>{function b(g,x,y,R){let v=ue(d,x,y);g&&R==="touch"&&l>0?m.start(l,()=>{e.setOpen(!0,v)}):e.setOpen(g,v)}function w(g,x,y){let R=p.current.openEvent,v=e.select("domReferenceElement")!==x;return g&&v||!g||!r?!0:R&&(typeof s=="function"?s():s)?!y(R.type):!1}return{onPointerDown(g){f.current=$o(g.pointerType,!0)&&Ma(g.nativeEvent)?"virtual":g.pointerType},onMouseDown(g){let x=f.current,y=g.nativeEvent,R=e.select("open");if(g.button!==0||n==="click"||$o(x,!0)&&i)return;let v=w(R,g.currentTarget,T=>T==="click"||T==="mousedown"),_=Ke(y),C=Fr(_);if(C||x==="virtual"){b(v,y,C?_:g.currentTarget,x);return}let k=g.currentTarget;u.request(()=>{b(v,y,k,x)})},onClick(g){if(n==="mousedown-only")return;let x=f.current;if(n==="mousedown"&&x){f.current=void 0;return}if($o(x,!0)&&i)return;let y=e.select("open"),R=w(y,g.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");b(R,g.nativeEvent,g.currentTarget,x)},onKeyDown(){f.current=void 0}}},[p,n,i,d,e,s,r,u,m,l]);return Yl.useMemo(()=>o?{reference:h}:Ve,[o,h])}var Yl,IE=a(()=>{"use strict";"use client";Yl=c(I(),1);tr();ao();bt();vo();an();ut();ft()});function CW(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,m=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),u-=o||0,m-=n||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,m=l&&t.y!=null?t.y:m),r=!0,{width:p,height:f,x:u,y:m,top:m,right:u+p,bottom:m+f,left:u}}}}function NE(e){return e!=null&&e.clientX!=null}function ly(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=Oo.useRef(!1),p=Oo.useRef(null),[f,u]=Oo.useState(),[m,h]=Oo.useState([]),b=q(R=>{e.set("positionReference",R)}),w=q((R,v,_)=>{d.current||l.current.openEvent&&!NE(l.current.openEvent)||e.set("positionReference",CW(_??s,{x:R,y:v,axis:n,dataRef:l,pointerType:f}))}),g=q(R=>{r?p.current||(w(R.clientX,R.clientY,R.currentTarget),h([])):w(R.clientX,R.clientY,R.currentTarget)}),x=$o(f)?i:r;Oo.useEffect(()=>{if(!o){b(s);return}if(!x)return;function R(){p.current?.(),p.current=null}let v=Fe(i);function _(C){let k=Ke(C);de(i,k)?R():w(C.clientX,C.clientY)}return!l.current.openEvent||NE(l.current.openEvent)?p.current=Se(v,"mousemove",_):b(s),R},[x,o,i,l,s,e,w,b,m]),Oo.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Oo.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),Oo.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let y=Oo.useMemo(()=>{function R(v){u(v.pointerType)}return{onPointerDown:R,onPointerEnter:R,onMouseMove:g,onMouseEnter:g}},[g]);return Oo.useMemo(()=>o?{reference:y,trigger:y}:{},[o,y])}var Oo,AE=a(()=>{"use strict";"use client";Oo=c(I(),1);ar();Ge();ct();vo();an()});function kW(){return!1}function EW(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function As(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=kW,bubbles:l,externalTree:d}=t,p=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:m}=e.context,h=ln(d),b=q(typeof r=="function"?r:()=>!1),w=typeof r=="function"?b:r,g=w!==!1,x=q(()=>i),{escapeKey:y,outsidePress:R}=EW(l),v=po.useRef(!1),_=po.useRef(!1),C=po.useRef(!1),k=po.useRef(!1),T=po.useRef(!1),P=po.useRef(""),O=po.useRef(null),A=nt(),j=nt(),M=nt(),V=q(()=>{j.clear(),u.current.insideReactTree=!1}),N=q(F=>{let W=u.current.floatingContext?.nodeId;return(h?cn(h.nodesRef.current,W):[]).some(K=>K.context?.open&&!K.context.dataRef.current[F])}),D=q(F=>Du(F,e.select("floatingElement"))||Du(F,e.select("domReferenceElement"))),X=q(F=>{s()&&e.setOpen(!1,ue(te.triggerPress,F.nativeEvent))}),B=q(F=>{if(!p||!o||!n||F.key!=="Escape")return;let W=Fk(F)?F.nativeEvent:F;if(T.current||W.isComposing||!y&&N("__escapeKeyBubbles"))return;let Z=ue(te.escapeKey,W);e.setOpen(!1,Z),Z.isCanceled||F.preventDefault(),!y&&!Z.isPropagationAllowed&&F.stopPropagation()}),L=q(()=>{u.current.insideReactTree=!0,j.start(0,V)}),H=q(F=>{if(!p||!o||F.button!==0)return;let W=Ke(F.nativeEvent);de(e.select("floatingElement"),W)&&(v.current||(v.current=!0,_.current=!1))}),Y=q(F=>{!p||!o||(F.defaultPrevented||F.nativeEvent.defaultPrevented)&&v.current&&(_.current=!0)});po.useEffect(()=>{function F(W){W.open||(k.current=!1)}return m.on("openchange",F),()=>{m.off("openchange",F)}},[m]),po.useEffect(()=>V,[V]),po.useEffect(()=>{if(!p||!o)return p||(k.current=!1,T.current=!1,P.current="",O.current=null),V;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=R;let F=new wo,W=_e(f);function Z(){M.clear(),T.current=!0}function K(){T.current=!0,M.start(Qe.engine.webkit?5:0,()=>{T.current=!1})}function me(){C.current=!0,F.start(0,()=>{C.current=!1})}function oe(){v.current=!1,_.current=!1}function be(){let U=P.current,J=U==="pen"||!U?"mouse":U,Te=x(),ie=typeof Te=="function"?Te():Te;return typeof ie=="string"?ie:ie[J]}function ve(U){let J=be();return J==="intentional"&&U.type!=="click"||J==="sloppy"&&U.type==="click"}function ce(U){let J=u.current.floatingContext?.nodeId,Te=h&&cn(h.nodesRef.current,J).some(ie=>Du(U,ie.context?.elements.floating));return D(U)||Te}function xe(U){if(ve(U)){U.type!=="click"&&!D(U)&&(F.clear(),C.current=!1),V();return}if(u.current.insideReactTree){V();return}let J=Ke(U),Te=`[${pr("inert")}]`,ie=Ee(J)?J.getRootNode():null,pe=Array.from((Uo(ie)?ie:_e(e.select("floatingElement"))).querySelectorAll(Te)),Pt=e.context.triggerElements;if(J&&(Pt.hasElement(J)||Pt.hasMatchingElement(tt=>de(tt,J))))return;let ht=Ee(J)?J:null;for(;ht&&!sr(ht);){let tt=rr(ht);if(sr(tt)||!Ee(tt))break;ht=tt}if(!(pe.length&&Ee(J)&&!Wk(J)&&!de(J,e.select("floatingElement"))&&pe.every(tt=>!de(ht,tt)))){if(Oe(J)&&!("touches"in U)){let tt=sr(J),Vt=Bt(J),jo=/auto|scroll/,xi=tt||jo.test(Vt.overflowX),Dr=tt||jo.test(Vt.overflowY),zo=xi&&J.clientWidth>0&&J.scrollWidth>J.clientWidth,Pn=Dr&&J.clientHeight>0&&J.scrollHeight>J.clientHeight,tn=Vt.direction==="rtl",In=Pn&&(tn?U.offsetX<=J.offsetWidth-J.clientWidth:U.offsetX>J.clientWidth),Mt=zo&&U.offsetY>J.clientHeight;if(In||Mt)return}if(!ce(U)){if(be()==="intentional"){if(U.detail!==0&&!cr(U)&&!k.current)return;if(C.current){F.clear(),C.current=!1;return}}typeof w=="function"&&!w(U)||N("__outsidePressBubbles")||(e.setOpen(!1,ue(te.outsidePress,U)),V())}}}function ee(U){be()!=="sloppy"||U.pointerType==="touch"||!e.select("open")||!o||D(U)||xe(U)}function ge(U){if(be()!=="sloppy"||!e.select("open")||!o||D(U))return;let J=U.touches[0];J&&(O.current={startTime:Date.now(),startX:J.clientX,startY:J.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},A.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function ae(U,J){let Te=Ke(U);if(!Te)return;let ie=Se(Te,U.type,()=>{J(U),ie()})}function Re(U){P.current="touch",ae(U,ge)}function Xe(U){A.clear(),U.type==="pointerdown"&&(U.button===0&&(k.current=!0),P.current=U.pointerType),!(U.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&ae(U,J=>{J.type==="pointerdown"?ee(J):xe(J)})}function le(U){if(U.type==="pointercancel"&&(k.current=!1),!v.current)return;let J=_.current;if(oe(),be()==="intentional"){if(U.type==="pointercancel"){J&&me();return}if(!ce(U)){if(J){me();return}typeof w=="function"&&!w(U)||(F.clear(),C.current=!0,V())}}}function Ae(U){if(be()!=="sloppy"||!O.current||D(U))return;let J=U.touches[0];if(!J)return;let Te=Math.abs(J.clientX-O.current.startX),ie=Math.abs(J.clientY-O.current.startY),pe=Math.sqrt(Te*Te+ie*ie);pe>5&&(O.current.dismissOnTouchEnd=!0),pe>10&&(xe(U),A.clear(),O.current=null)}function re(U){ae(U,Ae)}function Ie(U){be()!=="sloppy"||!O.current||D(U)||(O.current.dismissOnTouchEnd&&xe(U),A.clear(),O.current=null)}function it(U){ae(U,Ie)}let pt=lo(n&&lo(Se(W,"keydown",B),Se(W,"compositionstart",Z),Se(W,"compositionend",K)),g&&lo(Se(W,"click",Xe,!0),Se(W,"pointerdown",Xe,!0),Se(W,"pointerup",le,!0),Se(W,"pointercancel",le,!0),Se(W,"mousedown",Xe,!0),Se(W,"mouseup",le,!0),Se(W,"touchstart",Re,{capture:!0,passive:!0}),Se(W,"touchmove",re,{capture:!0,passive:!0}),Se(W,"touchend",it,{capture:!0,passive:!0})));return()=>{pt(),F.clear(),oe(),C.current=!1}},[u,f,n,g,w,p,o,y,R,B,V,x,N,D,h,e,A,M]);let $=po.useMemo(()=>({onKeyDown:B,onPointerDown:X,onClick:X}),[B,X]),Q=po.useMemo(()=>({onKeyDown:B,onPointerDown:Y,onMouseDown:Y,onClickCapture:L,onMouseDownCapture(F){L(),H(F)},onPointerDownCapture(F){L(),H(F)},onMouseUpCapture:L,onTouchEndCapture:L,onTouchMoveCapture:L}),[B,L,H,Y]);return po.useMemo(()=>o?{reference:$,floating:Q,trigger:$}:{},[o,$,Q])}var po,ME=a(()=>{"use strict";"use client";po=c(I(),1);ar();Cs();jt();Ge();ao();ct();sn();Ur();ut();ft();zl();vo();an();Ba()});var OE=a(()=>{"use strict"});var za,Qu=a(()=>{"use strict";Ft();ut();ft();za=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(je(99,this.componentName,t,this.componentName));o.setOpen(!0,ue(te.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ue(te.imperativeAction))}}});function DE(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),z(()=>{let u={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ee(d)&&(u.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(u.positionReference=d),n.update(u)},[l,r,d,p,n]),n.context.onOpenChange=f,n.context.nested=i,n}var LE=a(()=>{"use strict";"use client";ke();ct()});function ef(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=q(r),{mounted:d,setMounted:p,transitionStatus:f}=or(t,!1,!1,s),u=t?!1:n;z(()=>{t&&l(!1)},[t,l]);let m=dy.useRef(d),h=dy.useRef(!1),b=yu(),w=()=>{m.current=!1,p(!1),i()};z(()=>{m.current=d,h.current&&(h.current=!1,!t&&d&&w())});let g=q(()=>{if(m.current){if(t){h.current=!0,b();return}w()}});return Po({enabled:d&&!t&&!u,open:t,ref:o,onComplete(){t||g()}}),{mounted:d,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:g}}var dy,py=a(()=>{"use strict";"use client";dy=c(I(),1);Ge();ke();Sx();Pa();_i()});function HE(e){return t=>t==="touch"?e.current:!0}function tf(e,t=!1){let o=Si(),n=Ii()!=null,r=Ye(()=>e(o,n)).current;return DE({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function of({handle:e,store:t}){return z(()=>e.attachStore(t),[e,t]),null}function VE(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function TW(e,t){let o=uy.useRef(null);return q(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),VE(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),VE(t))})}function fy(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function my(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function BE(e,t,o,n={}){let r=o.reason,i=r===te.triggerHover,s=t&&r===te.triggerFocus,l=!t&&(r===te.triggerPress||r===te.escapeKey),d=my(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let f=fy(e.state,t,o.trigger,d()),u={...n.extraState,...f};s?u.instantType="focus":l?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?FE.flushSync(p):p()}function nf(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=TW(e,o),s=q(d=>{let p=o.select("open"),f=o.select("activeTriggerId");if(f===e){let u={activeTriggerElement:d,...p?n:null};o.update(u);return}if(f==null&&p&&!o.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(u)}}),l=q(d=>{i(d),d&&s(d)});return z(()=>(l(t.current),()=>l(null)),[l,t,o,e]),z(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function rf(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=uy.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");z(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let f=e.select("activeTriggerId"),u=null;if(f){let m=e.context.triggerElements.getById(f);if(m)n.current=f,m!==e.state.activeTriggerElement&&(p.activeTriggerElement=m);else{for(let[h,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h;break}p.activeTriggerId===void 0&&(n.current===f?u=f:n.current=null)}}else n.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[h,b]=m.value;p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),u&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let m=ue(te.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function sf(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=ef({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return Ye(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function af(e,t){e.useSyncedValues(t),z(()=>()=>{e.update({activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve})},[e])}function jE(e,t){z(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),z(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var uy,FE,Ua,gy=a(()=>{"use strict";"use client";uy=c(I(),1),FE=c(er(),1);bt();El();Ge();ke();so();Au();Ur();LE();py();ut();ft();Ua={tabIndex:-1,[Nl]:""}});var ur,zE=a(()=>{"use strict";ur=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var UE=a(()=>{"use strict"});function Xl(){return{s:NW,v:void 0,o:null,p:null}}function AW(e){return e instanceof $E?e.deref():e}function MW(e,t={}){let o=Xl(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,f=!1;function u(){l>=r&&(s=o,o=Xl(),l=0)}function m(){let h=o,{length:b}=arguments;for(let x=0,y=b;x<y;x++){let R=arguments[x];if(typeof R=="function"||typeof R=="object"&&R!==null){let v=h.o;v===null&&(h.o=v=new WeakMap);let _=v.get(R);_===void 0?(h=Xl(),v.set(R,h)):h=_}else{let v=h.p;v===null&&(h.p=v=new Map);let _=v.get(R);_===void 0?(h=Xl(),v.set(R,h),l++):h=_}}if(h.s===cf)return h.v;if(s!==null){let x=s;for(let y=0,R=b;y<R;y++){let v=arguments[y],_;if(typeof v=="function"||typeof v=="object"&&v!==null){let C=x.o;_=C!==null?C.get(v):void 0}else{let C=x.p;_=C!==null?C.get(v):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===cf){let y=h;return y.s=cf,y.v=x.v,u(),x.v}}let w=h,g=e.apply(null,arguments);if(p++,n){let x=AW(d);x!=null&&n(x,g)&&(g=x,p!==0&&p--),d=typeof g=="object"&&g!==null||typeof g=="function"?new $E(g):g}return w.s=cf,w.v=g,i&&u(),g}return m.clearCache=()=>{o=Xl(),s=null,l=0,m.resetResultsCount()},m.resultsCount=()=>p,m.resetResultsCount=()=>{p=0},m}function OW(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function DW(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function LW(e){let t=Array.isArray(e[0])?e[0]:e;return DW(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function GE(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),OW(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let f={...o,...d},{memoize:u,memoizeOptions:m=[],argsMemoize:h=MW,argsMemoizeOptions:b=[]}=f,w=WE(m),g=WE(b),x=LW(r),y=u(function(){return i++,p.apply(null,arguments)},...w),R=!0,v=h(function(){s++;let{length:C}=x,k=new Array(C);for(let T=0;T<C;T++)k[T]=x[T].apply(null,arguments);return l=y.apply(null,k),l},...g);return Object.assign(v,{resultFunc:p,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}function VW(e){let t;return{get(o){return t&&e(t.key,o)?t.value:hy},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function FW(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return hy}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:f}=p;for(let u=0;u<f;u++){let m=p[u];if(d(m.value,l))return m}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function BW(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function by(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=HW,maxSize:r=1,resultEqualityCheck:i}=o,s=BW(n),l=0,d=r<=1?VW(s):FW(r,s);function p(){let f=d.get(arguments);if(f===hy){if(f=e.apply(null,arguments),l++,i){let u=d.findMatchingEntry(f,i);u&&(f=u.value,l!==0&&l--)}d.put(arguments,f)}return f}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var PW,IW,$E,NW,cf,hy,WE,HW,xy=a(()=>{"use strict";PW=class{constructor(e){this.value=e}deref(){return this.value}},IW=()=>typeof WeakRef>"u"?PW:WeakRef,$E=IW(),NW=0,cf=1;hy=Symbol("NOT_FOUND");WE=e=>Array.isArray(e)?e:[e];HW=(e,t)=>e===t});var qE=a(()=>{"use strict";xy()});var YE,jW,zW,pae,KE=a(()=>{"use strict";Ft();xy();qE();YE={maxSize:1,equalityCheck:Object.is},jW=GE({memoize:by,memoizeOptions:YE}),zW=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...YE,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[u=>u,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(je(2));return(u,m,h,b)=>{let w=u.__cacheKey__;w||(w={id:i},u.__cacheKey__=w,i+=1);let g=r.get(w);if(!g){let x=l,y=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{x=[...l.slice(0,-1),()=>y[0],s];break}case 2:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}o&&(x=[...x,o]),g=jW(...x),g.selectorArgs=y,r.set(w,g)}switch(p){case 3:g.selectorArgs[2]=b;case 2:g.selectorArgs[1]=h;case 1:g.selectorArgs[0]=m;case 0:default:}switch(p){case 0:return g(u);case 1:return g(u,m);case 2:return g(u,m,h);default:return g(u,m,h,b)}}}},pae=zW()});var ZE=Ze(XE=>{"use strict";var Wa=I();function UW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var WW=typeof Object.is=="function"?Object.is:UW,$W=Wa.useState,GW=Wa.useEffect,qW=Wa.useLayoutEffect,YW=Wa.useDebugValue;function KW(e,t){var o=t(),n=$W({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return qW(function(){r.value=o,r.getSnapshot=t,yy(r)&&i({inst:r})},[e,o,t]),GW(function(){return yy(r)&&i({inst:r}),e(function(){yy(r)&&i({inst:r})})},[e]),YW(o),o}function yy(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!WW(e,o)}catch{return!0}}function XW(e,t){return t()}var ZW=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?XW:KW;XE.useSyncExternalStore=Wa.useSyncExternalStore!==void 0?Wa.useSyncExternalStore:ZW});var Zl=Ze((mae,JE)=>{"use strict";JE.exports=ZE()});var e5=Ze(QE=>{"use strict";var lf=I(),JW=Zl();function QW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var e$=typeof Object.is=="function"?Object.is:QW,t$=JW.useSyncExternalStore,o$=lf.useRef,n$=lf.useEffect,r$=lf.useMemo,i$=lf.useDebugValue;QE.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=o$(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=r$(function(){function d(h){if(!p){if(p=!0,f=h,h=n(h),r!==void 0&&s.hasValue){var b=s.value;if(r(b,h))return u=b}return u=h}if(b=u,e$(f,h))return b;var w=n(h);return r!==void 0&&r(b,w)?(f=h,b):(f=h,u=w)}var p=!1,f,u,m=o===void 0?null:o;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,o,n,r]);var l=t$(e,i[0],i[1]);return n$(function(){s.hasValue=!0,s.value=l},[l]),i$(l),l}});var o5=Ze((hae,t5)=>{"use strict";t5.exports=e5()});function r5(){return vy}function i5(e){wy.push(e)}function Jl(e){let t=(o,n)=>{let r=Ye(s$).current,i;try{vy=r;for(let s of wy)s.before(r);i=e(o,n);for(let s of wy)s.after(r);r.didInitialize=!0}finally{vy=void 0}return i};return t.displayName=e.displayName||e.name,t}function df(e){return n5.forwardRef(Jl(e))}function s$(){return{didInitialize:!1}}var n5,wy,vy,$a=a(()=>{"use strict";n5=c(I(),1);so();wy=[]});function pf(e,t,o,n,r){return c$(e,t,o,n,r)}function l$(e,t,o,n,r){let i=s5.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,_y.useSyncExternalStore)(e.subscribe,i,i)}function d$(e,t,o,n,r){let i=r5();if(!i)return l$(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function p$(e,t,o,n,r){return(0,a5.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var s5,_y,a5,a$,c$,uf=a(()=>{"use strict";s5=c(I(),1),_y=c(Zl(),1),a5=c(o5(),1);au();$a();a$=ka(19),c$=a$?d$:p$;i5({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,_y.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var ff,Sy=a(()=>{"use strict";uf();ff=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return pf(this,t,o,n,r)}}});var Ms,dn,c5=a(()=>{"use strict";"use client";Ms=c(I(),1);Sy();uf();Ge();ke();bt();dn=class extends ff{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){Ms.useDebugValue(t);let n=this;z(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;z(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);z(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){Ms.useDebugValue(t);let n=this,r=o!==void 0;z(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return Ms.useDebugValue(t),pf(this,this.selectors[t],o,n,r)}useContextCallback(t,o){Ms.useDebugValue(t);let n=q(o??Le);this.context[t]=n}useStateSetter(t){let o=Ms.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var mf,u$,f$,l5,d5=a(()=>{"use strict";"use client";mf=c(I(),1),u$=c(er(),1),f$=c(Zl(),1),l5=c(S(),1)});var Ga=a(()=>{"use strict";UE();KE();uf();Sy();c5();d5()});var Wr=a(()=>{"use strict";vo();Ba();an();Ha();qu()});var m$,qa,Ry=a(()=>{"use strict";Ga();RE();Wr();m$={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},qa=class extends dn{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:SE(),nested:n,triggerElements:i},m$),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&Hk(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function hf(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new qa({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve}}function u5(e,t){return t!==void 0&&gf(e)&&Ql(e)===t}function g$(e,t){return u5(e,t)?!0:t!==void 0&&gf(e)&&Ql(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Ql,gf,p5,bf,f5=a(()=>{"use strict";bt();Ry();Ql=e=>e.triggerIdProp??e.activeTriggerId,gf=e=>e.openProp??e.open,p5=e=>(e.popupElement?.id??e.floatingId)||void 0;bf={open:gf,mounted:e=>e.mounted,transitionStatus:e=>gf(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Ql,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:p5,isTriggerActive:(e,t)=>t!==void 0&&Ql(e)===t,isOpenedByTrigger:(e,t)=>u5(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Ql(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>g$(e,t)?p5(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function xf(e){let t=Cy.useCallback(n=>e===void 0?Le:e.subscribeStore(n),[e]),o=Cy.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,m5.useSyncExternalStore)(t,o,()=>e?.serverStore)}var Cy,m5,g5=a(()=>{"use strict";"use client";Cy=c(I(),1),m5=c(Zl(),1);bt()});var pn=a(()=>{"use strict";OE();Qu();gy();zE();f5();g5()});function ky(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=Si(),i=Ii()!=null,s=Ye(()=>new qa({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new ur,floatingId:r,syncOnly:!1,nested:i})).current;return z(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ee(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var h5=a(()=>{"use strict";"use client";ct();El();ke();so();pn();Ur();Ry()});function Ty(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=fr.useRef(!1),l=fr.useRef(null),d=fr.useRef(!0),p=nt();fr.useEffect(()=>{let u=e.select("domReferenceElement");if(!o)return;let m=Fe(u);function h(){let g=e.select("domReferenceElement");!e.select("open")&&Oe(g)&&g===zt(_e(g))&&(s.current=!0,l.current=g)}function b(){d.current=!0}function w(){d.current=!1}return lo(Se(m,"blur",h),Ey&&Se(m,"keydown",b,!0),Ey&&Se(m,"pointerdown",w,!0))},[e,o]),fr.useEffect(()=>{if(!o)return;function u(m){if(m.reason===te.triggerPress||m.reason===te.escapeKey){let h=e.select("domReferenceElement");Ee(h)&&(l.current=h,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,o,e]);let f=fr.useMemo(()=>{function u(){s.current=!1,l.current=null}return{onMouseLeave(){u()},onFocus(m){let h=m.currentTarget;if(s.current){if(l.current===h)return;u()}let b=Ke(m.nativeEvent);if(Ee(b)){if(Ey&&!m.relatedTarget){if(!d.current&&!Fr(b))return}else if(!$k(b))return}let w=ki(m.relatedTarget,e.context.triggerElements),{nativeEvent:g,currentTarget:x}=m;if(e.select("open")&&w||!n){e.setOpen(!0,ue(te.triggerFocus,g,x));return}p.start(n,()=>{s.current||e.setOpen(!0,ue(te.triggerFocus,g,x))})},onBlur(m){u();let h=m.relatedTarget,b=m.nativeEvent,w=Ee(h)&&h.hasAttribute(pr("focus-guard"))&&h.getAttribute("data-type")==="outside";p.start(0,()=>{let g=e.select("domReferenceElement"),x=zt(_e(g));!h&&x===g||de(i.current.floatingContext?.refs.floating.current,x)||de(g,x)||w||ki(h??x,e.context.triggerElements)||e.setOpen(!1,ue(te.triggerFocus,b))})}}},[i,n,e,p]);return fr.useMemo(()=>o?{reference:f,trigger:f}:{},[o,f])}var fr,Ey,b5=a(()=>{"use strict";"use client";fr=c(I(),1);ar();sn();Cs();jt();ao();ct();zl();vo();ut();ft();Ey=Qe.os.mac&&Qe.engine.webkit});function Ya(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&yf.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),yf.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function wf(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=yf.get(o);i&&i!==e&&Ya(i),Ya(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,yf.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Ka(e){let t=e.context.dataRef.current,o=Ye(()=>t.hoverInteractionState??Py.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Ea(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var Py,yf,vf=a(()=>{"use strict";"use client";lu();so();ao();Wr();Py=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new wo;restTimeout=new wo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},yf=new WeakMap});function Ny(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=ln(),f=Ii(),u=Ka(e),m=nt(),h=q(()=>Lu(d.current.openEvent?.type,u.interactedInside)),b=q(()=>Gk(d.current.openEvent?.type)),w=q(()=>{Ya(u)});z(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,w())},[i,u,w]),Iy.useEffect(()=>w,[w]),z(()=>{if(o&&i&&u.handleCloseOptions?.blockPointerEvents&&b()&&Ee(l)&&s){let g=l,x=s,y=_e(s),R=p?.nodesRef.current.find(k=>k.id===f)?.context?.elements.floating;R&&(R.style.pointerEvents="");let v=u.pointerEventsScopeElement!==x?u.pointerEventsScopeElement:null,_=R!==x?R:null,C=u.handleCloseOptions?.getScope?.()??v??_??On(g,"[data-rootownerid]")??y.body;return wf(u,{scopeElement:C,referenceElement:g,floatingElement:x}),()=>{w()}}},[o,i,l,s,u,b,p,f,w]),Iy.useEffect(()=>{if(!o)return;function g(){return!!(p&&f&&cn(p.nodesRef.current,f).length>0)}function x(k){let T=Ln(n,"close",u.pointerType),P=()=>{e.setOpen(!1,ue(te.triggerHover,k)),p?.events.emit("floating.closed",k)};T?u.openChangeTimeout.start(T,P):(u.openChangeTimeout.clear(),P())}function y(k){let T=Ke(k);if(!qx(T)){u.interactedInside=!1;return}u.interactedInside=On(T,"[aria-haspopup]")!=null}function R(){u.openChangeTimeout.clear(),m.clear(),p?.events.off("floating.closed",_),w()}function v(k){if(g()&&p){p.events.on("floating.closed",_);return}if(ki(k.relatedTarget,e.context.triggerElements))return;let T=d.current.floatingContext?.nodeId??r,P=k.relatedTarget;if(!(p&&T&&Ee(P)&&cn(p.nodesRef.current,T,!1).some(A=>de(A.context?.elements.floating,P)))){if(u.handler){u.handler(k);return}w(),b()&&!h()&&x(k)}}function _(k){!p||!f||g()||m.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,ue(te.triggerHover,k)),p.events.emit("floating.closed",k)})}let C=s;return lo(C&&Se(C,"mouseenter",R),C&&Se(C,"mouseleave",v),C&&Se(C,"pointerdown",y,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,h,w,u,p,f,m])}var Iy,x5=a(()=>{"use strict";"use client";Iy=c(I(),1);ar();Cs();ke();jt();Ge();ao();ct();ut();ft();Ur();vo();Ba();vf();Ll()});function Ay(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=h$,externalTree:p,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:m,shouldOpen:h,guardStaleOpen:b=!1}=t,{dataRef:w,events:g}=e.context,x=ln(p),y=Ka(e),R=Ai.useRef(!1),v=Je(r),_=Je(n),C=Je(s),k=Je(o),T=Je(h),P=Je(m),O=q(()=>Lu(w.current.openEvent?.type,y.interactedInside)),A=q(()=>T.current?.()!==!1),j=q((N,D,X)=>{let B=e.context.triggerElements;if(B.hasElement(D))return!N||!de(N,D);if(!Ee(X))return!1;let L=X;return B.hasMatchingElement(H=>de(H,L))&&(!N||!de(N,L))}),M=q(()=>{if(!y.handler)return;_e(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),V=q(()=>{Ya(y)});return f&&(y.handleCloseOptions=r?.__options),Ai.useEffect(()=>M,[M]),Ai.useEffect(()=>{if(!o)return;function N(D){D.open?R.current=!1:(R.current=D.reason===te.triggerHover,M(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return g.on("openchange",N),()=>{g.off("openchange",N)}},[o,g,y,M]),Ai.useEffect(()=>{if(!o)return;function N(Y,$=!0){let Q=Ln(_.current,"close",y.pointerType);Q?y.openChangeTimeout.start(Q,()=>{e.setOpen(!1,ue(te.triggerHover,Y)),x?.events.emit("floating.closed",Y)}):$&&(y.openChangeTimeout.clear(),e.setOpen(!1,ue(te.triggerHover,Y)),x?.events.emit("floating.closed",Y))}let D=d.current??(f?e.select("domReferenceElement"):null);if(!Ee(D))return;function X(Y){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!$o(y.pointerType))return;let $=Yx(C.current),Q=Ln(_.current,"open",y.pointerType),F=Ke(Y),W=Y.currentTarget??null,Z=e.select("domReferenceElement"),K=W;if(Ee(F)&&!e.context.triggerElements.hasElement(F)){for(let ae of e.context.triggerElements.elements())if(de(ae,F)){K=ae;break}}Ee(W)&&Ee(Z)&&!e.context.triggerElements.hasElement(W)&&de(W,Z)&&(K=Z);let me=K==null?!1:j(Z,K,F),oe=e.select("open"),be=P.current?.()??e.select("transitionStatus")==="ending",ve=!oe&&be&&R.current,ce=!me&&Ee(K)&&Ee(Z)&&de(Z,K)&&ve,xe=$>0&&!Q,ee=me&&(oe||ve)||ce,ge=!oe||me;if(ee){A()&&e.setOpen(!0,ue(te.triggerHover,Y,K));return}xe||(Q?y.openChangeTimeout.start(Q,()=>{ge&&A()&&e.setOpen(!0,ue(te.triggerHover,Y,K))}):ge&&A()&&e.setOpen(!0,ue(te.triggerHover,Y,K)))}function B(Y){if(O()){V();return}M();let $=e.select("domReferenceElement"),Q=_e($);y.restTimeout.clear(),y.restTimeoutPending=!1;let F=w.current.floatingContext??u?.();if(ki(Y.relatedTarget,e.context.triggerElements))return;if(v.current&&F){e.select("open")||y.openChangeTimeout.clear();let Z=d.current;y.handler=v.current({...F,tree:x,x:Y.clientX,y:Y.clientY,onClose(){V(),M(),k.current&&!O()&&Z===e.select("domReferenceElement")&&N(Y,!0)}}),Q.addEventListener("mousemove",y.handler),y.handler(Y);return}(y.pointerType==="touch"?!de(e.select("floatingElement"),Y.relatedTarget):!0)&&N(Y)}function L(Y){de(D,Y.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let H=b?Se(D,"mouseout",L):void 0;return l?lo(Se(D,"mousemove",X,{once:!0}),Se(D,"mouseenter",X),Se(D,"mouseleave",B),H):lo(Se(D,"mouseenter",X),Se(D,"mouseleave",B),H)},[M,V,w,_,e,o,v,y,f,j,O,i,l,C,d,x,k,u,P,A,b]),Ai.useMemo(()=>{if(!o)return;function N(D){y.pointerType=D.pointerType}return{onPointerDown:N,onPointerEnter:N,onMouseMove(D){let{nativeEvent:X}=D,B=D.currentTarget,L=e.select("domReferenceElement"),H=e.select("open"),Y=j(L,B,D.target);if(i&&!$o(y.pointerType))return;if(H&&Y&&y.handleCloseOptions?.blockPointerEvents){let F=e.select("floatingElement");if(F){let W=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;wf(y,{scopeElement:W,referenceElement:B,floatingElement:F})}}let $=Yx(C.current);if(H&&!Y||$===0||!Y&&y.restTimeoutPending&&D.movementX**2+D.movementY**2<2)return;y.restTimeout.clear();function Q(){if(y.restTimeoutPending=!1,O())return;let F=e.select("open");!y.blockMouseMove&&(!F||Y)&&A()&&e.setOpen(!0,ue(te.triggerHover,X,B))}y.pointerType==="touch"?y5.flushSync(()=>{Q()}):Y&&H?Q():(y.restTimeoutPending=!0,y.restTimeout.start($,Q))}}},[o,y,O,j,i,e,C,A])}var Ai,y5,h$,w5=a(()=>{"use strict";"use client";Ai=c(I(),1),y5=c(er(),1);ar();Cs();jt();Ge();Ci();ct();ut();ft();Ur();vo();an();vf();Ll();h$={current:null}});function v5(e){return Qe.engine.webkit&&e.movementX===0&&e.movementY===0}function Sf(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function _f(e,t){return Sf(t,e===jx||e===Nu,e===Al||e===Ml)}function My(e,t,o){return Sf(t,e===Nu,o?e===Al:e===Ml)||e==="Enter"||e===" "||e===""}function b$(e,t,o){return Sf(t,o?e===Al:e===Ml,e===Nu)}function x$(e,t,o,n){let r=o?e===Ml:e===Al,i=e===jx;return t==="both"||t==="horizontal"&&n?e==="Escape":Sf(t,r,i)}function Oy(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:m="auto",focusItemOnHover:h=!0,openOnArrowKeyDown:b=!0,disabledIndices:w=void 0,orientation:g="vertical",triggerOrientation:x=g,parentOrientation:y,id:R,resetOnPointerLeave:v=!0,externalTree:_,nestedReturnFocusRef:C,grid:k}=t,T=k!=null,P=e.useState("open"),O=e.useState("floatingElement"),A=e.useState("domReferenceElement"),j=e.context.dataRef,M=Rs(O),V=Dl(A),N=Je(M),D=Ii(),X=ln(_),B=to.useRef(m),L=to.useRef(s??-1),H=to.useRef(null),Y=to.useRef(!0),$=q(U=>{r(L.current===-1?null:L.current,U)}),Q=to.useRef(!!O),F=to.useRef(P),W=to.useRef(!1),Z=to.useRef(!1),K=to.useRef(null),me=Je(w),oe=Je(P),be=Je(s),ve=Je(v),ce=yo(),xe=yo(),ee=q(()=>{ce.cancel();function U(pe){u||(K.current=ja(pe,{sync:W.current,preventScroll:!0}))}let J=o.current[L.current],Te=Z.current;J&&U(J),(W.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[L.current]||J;if(!pe)return;J||U(pe),Ae&&(Te||!Y.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});z(()=>{j.current.orientation=g},[j,g]),z(()=>{P||(H.current=null),(!P||m!=="auto")&&(B.current=m)},[P,m]),z(()=>{i&&(P&&O?(L.current=s??-1,B.current&&s!=null&&(Z.current=!0,$())):Q.current&&(L.current=-1,$()))},[i,P,O,s,$]),z(()=>{if(i){if(!P){W.current=!1;return}if(O)if(n==null){if(W.current=!1,be.current!=null)return;if(Q.current&&(L.current=-1,ee()),(!F.current||!Q.current)&&B.current&&(H.current!=null||B.current===!0&&H.current==null)){let U=0,J=()=>{o.current[0]==null?(U<2&&(U?ie=>xe.request(ie):queueMicrotask)(J),U+=1):(L.current=H.current==null||My(H.current,x,f)||p?ks(o):Fa(o),H.current=null,$())};J()}}else jr(o.current,n)||(L.current=n,ee(),Z.current=!1)}},[i,P,O,n,be,p,o,x,f,$,ee,xe]),z(()=>{if(!i||O||!X||u||!Q.current)return;let U=X.nodesRef.current,J=U.find(pe=>pe.id===D)?.context?.elements.floating,Te=zt(_e(A??J??null)),ie=U.some(pe=>pe.context&&de(pe.context.elements.floating,Te));J&&!ie&&Y.current&&J.focus({preventScroll:!0})},[i,O,A,X,D,u]),z(()=>{F.current=P,Q.current=!!O});let ge=n!=null,ae=q(U=>{if(!oe.current)return;let J=o.current.indexOf(U.currentTarget);J!==-1&&(L.current!==J||n!==J)&&(L.current=J,$(U))}),Re=q(()=>y??X?.nodesRef.current.find(U=>U.id===D)?.context?.dataRef?.current.orientation),Xe=q(()=>ks(o,me.current)),le=q(U=>{if(Y.current=!1,W.current=!0,U.which===229||!oe.current&&U.currentTarget===N.current)return;if(p&&x$(U.key,g,f,T)){_f(U.key,Re())||Ao(U),e.setOpen(!1,ue(te.listNavigation,U.nativeEvent));let pe=C?.current??A;Oe(pe)&&pe.focus();return}n!=null&&n!==L.current&&!jr(o.current,n)&&(L.current=n);let J=L.current,Te=ks(o,w),ie=Fa(o,w);if(V||(U.key==="Home"&&(Ao(U),L.current=Te,$(U)),U.key==="End"&&(Ao(U),L.current=ie,$(U))),k!=null){let pe=k(U,L.current,o,g,d,f,w,Te,ie);if(pe!=null&&pe!==L.current&&(L.current=pe,$(U)),g==="both")return}if(_f(U.key,g)){Ao(U);let pe=zt(U.currentTarget.ownerDocument);if(P&&!u&&de(U.currentTarget,pe)&&!o.current.some(tt=>tt!=null&&de(tt,pe))){L.current=My(U.key,g,f)?Te:ie,$(U),n===L.current&&ee();return}let{index:Pt,wrapped:ht}=nE(o.current,J,{decrement:!My(U.key,g,f),loopFocus:d,allowEscape:l,disabledIndices:w,minIndex:Te,maxIndex:ie});ht&&(W.current=!1),L.current=Pt,$(U)}}),Ae=to.useMemo(()=>({onFocus(J){W.current=!0,ae(J)},onClick({currentTarget:J}){u||J.focus({preventScroll:!0})},onMouseMove(J){v5(J)||(W.current=!0,Z.current=!1,h&&ae(J))},onPointerLeave(J){if(!oe.current||!Y.current||J.pointerType==="touch")return;W.current=!0;let Te=J.relatedTarget;if(!(!h||o.current.includes(Te))&&ve.current&&(K.current?.(),K.current=null,L.current=-1,$(J),!u)){let ie=N.current,pe=zt(_e(ie));ie&&de(ie,pe)&&ie.focus({preventScroll:!0})}}}),[ae,oe,N,h,o,$,ve,u]),re=to.useMemo(()=>u&&P&&ge&&{"aria-activedescendant":`${R}-${n}`},[u,P,ge,R,n]),Ie=to.useMemo(()=>({...V?{}:re,onKeyDown(U){if(U.key==="Tab"&&U.shiftKey&&P&&!u){let J=Ke(U.nativeEvent);if(J&&!de(N.current,J))return;Ao(U);let Te=ue(te.focusOut,U.nativeEvent);e.setOpen(!1,Te);let ie=C?.current??A;!Te.isCanceled&&Oe(ie)&&ie.focus();return}le(U)},onPointerMove(U){v5(U)||(Y.current=!0)}}),[re,le,N,V,e,P,u,A,C]),it=to.useMemo(()=>{function U(ie){e.setOpen(!0,ue(te.listNavigation,ie.nativeEvent,ie.currentTarget))}function J(ie){m==="auto"&&cr(ie.nativeEvent)&&(B.current=!u)}function Te(ie){B.current=m,m==="auto"&&Ma(ie.nativeEvent)&&(B.current=!0)}return{onKeyDown(ie){let pe=e.select("open");Y.current=!1;let Pt=ie.key.startsWith("Arrow"),ht=b$(ie.key,Re(),f),tt=_f(ie.key,pe?g:x),Vt=(p?ht:tt)||ie.key==="Enter"||ie.key.trim()==="";if(u&&pe&&(!p||Fr(ie.currentTarget)))return le(ie);if(!(!pe&&!b&&Pt)){if(Vt){let jo=_f(ie.key,Re());H.current=p&&jo?null:ie.key}if(p){ht&&(Ao(ie),pe?(L.current=Xe(),$(ie),u&&N.current?.focus()):U(ie));return}tt&&(be.current!=null&&(L.current=be.current),Ao(ie),!pe&&b?U(ie):le(ie),pe&&$(ie))}},onFocus(ie){ie.target===ie.currentTarget&&e.select("open")&&!u&&(L.current=-1,$(ie))},onPointerDown:Te,onPointerEnter:Te,onMouseDown:J,onClick:J}},[le,m,Xe,p,$,e,b,g,x,Re,f,be,u,N]),pt=to.useMemo(()=>({...re,...it}),[re,it]);return to.useMemo(()=>i?{reference:pt,floating:Ie,item:Ae,trigger:it}:{},[i,pt,Ie,it,Ae])}var to,_5=a(()=>{"use strict";"use client";to=c(I(),1);tr();ke();jt();Ge();Ci();sn();ct();ut();ft();Ur();Ha();Au();vo();ny();an()});function Dy(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:f=null}=t,u=q(l),m=e.useState("open"),h=nt(),b=Os.useRef(""),w=Os.useRef(f??r??-1),g=Os.useRef(null),x=q(v=>{function _(V){return n?.current[V]}function C(V){let N=_(V);return N&&!Es(N)||N?.matches(":disabled")?!1:s==null||!zr(nn,V,s)}function k(V,N,D=0){if(V.length===0)return-1;let X=(D%V.length+V.length)%V.length,B=N.toLowerCase();for(let L=0;L<V.length;L+=1){let H=(X+L)%V.length;if(!(!V[H]?.toLowerCase().startsWith(B)||!C(H)))return H}return-1}let T=o.current;if(b.current.length>0&&v.key===" "&&(Ao(v),u?.(!0)),b.current.length>0&&b.current[0]!==" "&&k(T,b.current)===-1&&v.key!==" "&&u?.(!1),T==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;m&&v.key!==" "&&(Ao(v),u?.(!0));let P=b.current==="";P&&(w.current=f??r??-1),T.every((V,N)=>V&&C(N)?V[0]?.toLowerCase()!==V[1]?.toLowerCase():!0)&&b.current===v.key&&(b.current="",w.current=g.current),b.current+=v.key,h.start(p,()=>{b.current="",w.current=g.current,u?.(!1)});let j=((P?f??r??-1:w.current)??0)+1,M=k(T,b.current,j);M!==-1?(i?.(M,v),g.current=M):v.key!==" "&&(b.current="",u?.(!1))}),y=q(v=>{let _=v.relatedTarget,C=e.select("domReferenceElement"),k=e.select("floatingElement");de(C,_)||de(k,_)||(h.clear(),b.current="",w.current=g.current,u?.(!1))});z(()=>{!m&&f!==null||(h.clear(),g.current=null,b.current!==""&&(b.current="",u?.(!1)))},[m,f,h,u]);let R=Os.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return Os.useMemo(()=>d?{reference:R,floating:R}:{},[d,R])}var Os,S5=a(()=>{"use strict";"use client";Os=c(I(),1);ke();Ge();ao();bt();Ha();vo();an()});function Rf(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function Cf(e,t,o,n,r,i,s,l,d,p){let f=!1;return Rf(e,t,o,n,r,i)&&(f=!f),Rf(e,t,r,i,s,l)&&(f=!f),Rf(e,t,s,l,d,p)&&(f=!f),Rf(e,t,d,p,o,n)&&(f=!f),f}function w$(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function kf(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function Ly(e={}){let{blockPointerEvents:t=!1}=e,o=new wo,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:f})=>{let u=s?.split("-")[0],m=!1,h=null,b=null,w=typeof performance<"u"?performance.now():0;function g(y,R){let v=performance.now(),_=v-w;if(h===null||b===null||_===0)return h=y,b=R,w=v,!1;let C=y-h,k=R-b,T=C*C+k*k,P=_*_*y$;return h=y,b=R,w=v,T<P}function x(){o.clear(),d()}return function(R){o.clear();let v=l.domReference,_=l.floating;if(!v||!_||u==null||r==null||i==null)return;let{clientX:C,clientY:k}=R,T=Ke(R),P=R.type==="mouseleave",O=de(_,T),A=de(v,T);if(O&&(m=!0,!P))return;if(A&&(m=!1,!P)){m=!0;return}if(P&&Ee(R.relatedTarget)&&de(_,R.relatedTarget))return;function j(){return!!(f&&cn(f.nodesRef.current,p).length>0)}function M(){j()||x()}if(j())return;let V=v.getBoundingClientRect(),N=_.getBoundingClientRect(),D=r>N.right-N.width/2,X=i>N.bottom-N.height/2,B=N.width>V.width,L=N.height>V.height,H=(B?V:N).left,Y=(B?V:N).right,$=(L?V:N).top,Q=(L?V:N).bottom;if(u==="top"&&i>=V.bottom-1||u==="bottom"&&i<=V.top+1||u==="left"&&r>=V.right-1||u==="right"&&r<=V.left+1){M();return}let F=!1;switch(u){case"top":F=kf(C,k,H,V.top+1,Y,N.bottom-1);break;case"bottom":F=kf(C,k,H,N.top+1,Y,V.bottom-1);break;case"left":F=kf(C,k,N.right-1,Q,V.left+1,$);break;case"right":F=kf(C,k,V.right-1,Q,N.left+1,$);break;default:}if(F)return;if(m&&!w$(C,k,V)){M();return}if(!P&&g(C,k)){M();return}let W=!1;switch(u){case"top":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i+st+1,be=D||B?N.bottom-st:N.top,ve=D?B?N.bottom-st:N.top:N.bottom-st;W=Cf(C,k,K,oe,me,oe,N.left,be,N.right,ve);break}case"bottom":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i-st,be=D||B?N.top+st:N.bottom,ve=D?B?N.top+st:N.bottom:N.top+st;W=Cf(C,k,K,oe,me,oe,N.left,be,N.right,ve);break}case"left":{let Z=L?st/2:st*4,K=L||X?i+Z:i-Z,me=L?i-Z:X?i+Z:i-Z,oe=r+st+1,be=X||L?N.right-st:N.left,ve=X?L?N.right-st:N.left:N.right-st;W=Cf(C,k,be,N.top,ve,N.bottom,oe,K,oe,me);break}case"right":{let Z=L?st/2:st*4,K=L||X?i+Z:i-Z,me=L?i-Z:X?i+Z:i-Z,oe=r-st,be=X||L?N.left+st:N.right,ve=X?L?N.left+st:N.right:N.left+st;W=Cf(C,k,oe,K,oe,me,be,N.top,ve,N.bottom);break}default:}W?m||o.start(40,M):M()}};return n.__options={...e,blockPointerEvents:t},n}var R5,y$,st,C5=a(()=>{"use strict";ct();ao();vo();Ba();R5=.1,y$=R5*R5,st=.5});function k5(e,t,o){let{reference:n,floating:r}=e,i=Mo(t),s=Bl(t),l=Hl(s),d=Qt(t),p=i==="y",f=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,m=n[l]/2-r[l]/2,h;switch(d){case"top":h={x:f,y:n.y-r.height};break;case"bottom":h={x:f,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:u};break;case"left":h={x:n.x-r.width,y:u};break;default:h={x:n.x,y:n.y}}let b=Go(t);return b&&(h[s]+=m*(b==="end"?1:-1)*(o&&p?-1:1)),h}async function E5(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:m=!1,padding:h=0}=dr(t,e),b=Uu(h),g=l[m?u==="floating"?"reference":"floating":u],x=Hr(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(g)))==null||o?g:g.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:f,strategy:d})),y=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,R=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),v=await(i.isElement==null?void 0:i.isElement(R))&&await(i.getScale==null?void 0:i.getScale(R))||{x:1,y:1},_=Hr(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:R,strategy:d}):y);return{top:(x.top-_.top+b.top)/v.y,bottom:(_.bottom-x.bottom+b.bottom)/v.y,left:(x.left-_.left+b.left)/v.x,right:(_.right-x.right+b.right)/v.x}}async function _$(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=Qt(o),l=Go(o),d=Mo(o)==="y",p=I5.has(s)?-1:1,f=i&&d?-1:1,u=dr(t,e),{mainAxis:m,crossAxis:h,alignmentAxis:b}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return l&&typeof b=="number"&&(h=l==="end"?b*-1:b),d?{x:h*f,y:m*p}:{x:m*p,y:h*f}}var v$,T5,P5,I5,N5,A5,M5,O5,D5=a(()=>{"use strict";Br();Br();v$=50,T5=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:E5},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=k5(p,n,d),m=n,h=0,b={};for(let w=0;w<i.length;w++){let g=i[w];if(!g)continue;let{name:x,fn:y}=g,{x:R,y:v,data:_,reset:C}=await y({x:f,y:u,initialPlacement:n,placement:m,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});f=R??f,u=v??u,b[x]={...b[x],..._},C&&h<v$&&(h++,typeof C=="object"&&(C.placement&&(m=C.placement),C.rects&&(p=C.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):C.rects),{x:f,y:u}=k5(p,m,d)),w=-1)}return{x:f,y:u,placement:m,strategy:r,middlewareData:b}},P5=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:m,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:w=!0,...g}=dr(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let x=Qt(r),y=Mo(l),R=Qt(l)===l,v=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=m||(R||!w?[Vl(l)]:tE(l)),C=b!=="none";!m&&C&&_.push(...oE(l,w,b,v));let k=[l,..._],T=await d.detectOverflow(t,g),P=[],O=((n=i.flip)==null?void 0:n.overflows)||[];if(f&&P.push(T[x]),u){let V=eE(r,s,v);P.push(T[V[0]],T[V[1]])}if(O=[...O,{placement:r,overflows:P}],!P.every(V=>V<=0)){var A,j;let V=(((A=i.flip)==null?void 0:A.index)||0)+1,N=k[V];if(N&&(!(u==="alignment"?y!==Mo(N):!1)||O.every(B=>Mo(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:V,overflows:O},reset:{placement:N}};let D=(j=O.filter(X=>X.overflows[0]<=0).sort((X,B)=>X.overflows[1]-B.overflows[1])[0])==null?void 0:j.placement;if(!D)switch(h){case"bestFit":{var M;let X=(M=O.filter(B=>{if(C){let L=Mo(B.placement);return L===y||L==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(L=>L>0).reduce((L,H)=>L+H,0)]).sort((B,L)=>B[1]-L[1])[0])==null?void 0:M[0];X&&(D=X);break}case"initialPlacement":D=l;break}if(r!==D)return{reset:{placement:D}}}return{}}}},I5=new Set(["left","top"]);N5=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await _$(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},A5=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:y=>{let{x:R,y:v}=y;return{x:R,y:v}}},...p}=dr(e,t),f={x:o,y:n},u=await i.detectOverflow(t,p),m=Mo(r),h=zu(m),b=f[h],w=f[m],g=(y,R)=>ju(R+u[y==="y"?"top":"left"],R,R-u[y==="y"?"bottom":"right"]);s&&(b=g(h,b)),l&&(w=g(m,w));let x=d.fn({...t,[h]:b,[m]:w});return{...x,data:{x:x.x-o,y:x.y-n,enabled:{[h]:s,[m]:l}}}}}},M5=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:f=!0,crossAxis:u=!0}=dr(e,t),m={x:r,y:i},h=Mo(s),b=zu(h),w=m[b],g=m[h],x=dr(p,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(o=x.mainAxis)!=null?o:0,crossAxis:(n=x.crossAxis)!=null?n:0};if(f){let _=b==="y"?"height":"width",C=l.reference[b]-l.floating[_]+y.mainAxis,k=l.reference[b]+l.reference[_]-y.mainAxis;w<C?w=C:w>k&&(w=k)}if(u){var R,v;let _=b==="y"?"width":"height",C=I5.has(Qt(s)),k=l.reference[h]-l.floating[_]+(C&&((R=d.offset)==null?void 0:R[h])||0)+(C?0:y.crossAxis),T=l.reference[h]+l.reference[_]+(C?0:((v=d.offset)==null?void 0:v[h])||0)-(C?y.crossAxis:0);g<k?g=k:g>T&&(g=T)}return{[b]:w,[h]:g}}}},O5=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=dr(e,t),d=await r.detectOverflow(t,l),p=Qt(o),f=Go(o),u=Mo(o)==="y",{width:m,height:h}=n.floating,b,w;p==="top"||p==="bottom"?(b=p,w=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(w=p,b=f==="end"?"top":"bottom");let g=h-d.top-d.bottom,x=m-d.left-d.right,y=Ei(h-d[b],g),R=Ei(m-d[w],x),v=t.middlewareData.shift,_=!v,C=y,k=R;v!=null&&v.enabled.x&&(k=x),v!=null&&v.enabled.y&&(C=g),_&&!f&&(u?k=m-2*Vn(d.left,d.right):C=h-2*Vn(d.top,d.bottom)),await s({...t,availableWidth:k,availableHeight:C});let T=await r.getDimensions(i.floating);return m!==T.width||h!==T.height?{reset:{rects:!0}}:{}}}}});function F5(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=Ti(o)!==i||Ti(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function Fy(e){return Ee(e)?e:e.contextElement}function Xa(e){let t=Fy(e);if(!Oe(t))return lr(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=F5(t),s=(i?Ti(o.width):o.width)/n,l=(i?Ti(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function H5(e){let t=Fe(e);return!Ru()||!t.visualViewport?S$:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function R$(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Fe(e)}function Ds(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=Fy(e),s=lr(1);t&&(n?Ee(n)&&(s=Xa(n)):s=Xa(e));let l=R$(i,o,n)?H5(i):lr(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&n){let m=Fe(i),h=Ee(n)?Fe(n):n,b=m,w=Cu(b);for(;w&&h!==b;){let g=Xa(w),x=w.getBoundingClientRect(),y=Bt(w),R=x.left+(w.clientLeft+parseFloat(y.paddingLeft))*g.x,v=x.top+(w.clientTop+parseFloat(y.paddingTop))*g.y;d*=g.x,p*=g.y,f*=g.x,u*=g.y,d+=R,p+=v,b=Fe(w),w=Cu(b)}}return Hr({width:f,height:u,x:d,y:p})}function Ef(e,t){let o=Pl(e).scrollLeft;return t?t.left+o:Ds(ir(e)).left+o}function B5(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-Ef(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function C$(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=ir(n),l=t?Tl(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=lr(1),f=lr(0),u=Oe(n);if((u||!i)&&((Nt(n)!=="body"||vs(s))&&(d=Pl(n)),u)){let h=Ds(n);p=Xa(n),f.x=h.x+n.clientLeft,f.y=h.y+n.clientTop}let m=s&&!u&&!i?B5(s,d):lr(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+f.x+m.x,y:o.y*p.y-d.scrollTop*p.y+f.y+m.y}}function k$(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function E$(e){let t=Pl(e),o=e.ownerDocument.body,n=Vn(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=Vn(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+Ef(e),s=-t.scrollTop;return Bt(o).direction==="rtl"&&(i+=Vn(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function P$(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Fe(e),i=ir(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,f=0;if(s){let m=!Ru()||t==="fixed";n?m||(p=-s.offsetLeft,f=-s.offsetTop):(l=s.width,d=s.height,m&&(p=s.offsetLeft,f=s.offsetTop))}if(Ef(i)<=0){let m=i.ownerDocument,h=m.body,b=getComputedStyle(h),w=m.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,g=Math.abs(i.clientWidth-h.clientWidth-w),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?g/2:g;x<=T$&&(l-=x)}return{width:l,height:d,x:p,y:f}}function I$(e,t){let o=Ds(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=Xa(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function L5(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=P$(e,o,t);else if(t==="document")n=E$(ir(e));else if(Ee(t))n=I$(t,o);else{let r=H5(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Hr(n)}function N$(e,t){let o=t.get(e);if(o)return o;let n=Ri(e,[],!1).filter(l=>Ee(l)&&Nt(l)!=="body"),r=null,i=Bt(e).position==="fixed",s=i?rr(e):e;for(;Ee(s)&&!sr(s);){let l=Bt(s),d=Su(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(u=>u!==s):r=l,s=rr(s)}return t.set(e,n),n}function A$(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Tl(t)?[]:N$(t,this._c):[].concat(o),n],l=L5(t,s[0],r),d=l.top,p=l.right,f=l.bottom,u=l.left;for(let m=1;m<s.length;m++){let h=L5(t,s[m],r);d=Vn(h.top,d),p=Ei(h.right,p),f=Ei(h.bottom,f),u=Vn(h.left,u)}return{width:p-u,height:f-d,x:u,y:d}}function M$(e){let{width:t,height:o}=F5(e);return{width:t,height:o}}function O$(e,t,o){let n=Oe(t),r=ir(t),i=o==="fixed",s=Ds(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=lr(0);if((n||!i)&&((Nt(t)!=="body"||vs(r))&&(l=Pl(t)),n)){let m=Ds(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!n&&r&&(d.x=Ef(r));let p=r&&!n&&!i?B5(r,l):lr(0),f=s.left+l.scrollLeft-d.x-p.x,u=s.top+l.scrollTop-d.y-p.y;return{x:f,y:u,width:s.width,height:s.height}}function Vy(e){return Bt(e).position==="static"}function V5(e,t){if(!Oe(e)||Bt(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return ir(e)===o&&(o=o.ownerDocument.body),o}function j5(e,t){let o=Fe(e);if(Tl(e))return o;if(!Oe(e)){let r=rr(e);for(;r&&!sr(r);){if(Ee(r)&&!Vy(r))return r;r=rr(r)}return o}let n=V5(e,t);for(;n&&pk(n)&&Vy(n);)n=V5(n,t);return n&&sr(n)&&Vy(n)&&!Su(n)?o:n||uk(e)||o}function L$(e){return Bt(e).direction==="rtl"}function z5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function V$(e,t,o){let n=null,r,i=ir(e);function s(){var f;clearTimeout(r),(f=n)==null||f.disconnect(),n=null}function l(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let m=e.getBoundingClientRect(),{left:h,top:b,width:w,height:g}=m;if(f||t(),!w||!g)return;let x=Fl(b),y=Fl(i.clientWidth-(h+w)),R=Fl(i.clientHeight-(b+g)),v=Fl(h),C={rootMargin:-x+"px "+-y+"px "+-R+"px "+-v+"px",threshold:Vn(0,Ei(1,u))||1},k=!0;function T(P){let O=P[0].intersectionRatio;if(!z5(m,e.getBoundingClientRect()))return l();if(O!==u){if(!k)return l();O?l(!1,O):r=setTimeout(()=>{l(!1,1e-7)},1e3)}k=!1}try{n=new IntersectionObserver(T,{...C,root:i.ownerDocument})}catch{n=new IntersectionObserver(T,C)}n.observe(e)}let d=Fe(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function td(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=Fy(e),f=r||i?[...p?Ri(p):[],...t?Ri(t):[]]:[];f.forEach(x=>{r&&x.addEventListener("scroll",o),i&&x.addEventListener("resize",o)});let u=p&&l?V$(p,o,i):null,m=-1,h=null;s&&(h=new ResizeObserver(x=>{let[y]=x;y&&y.target===p&&h&&t&&(h.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var R;(R=h)==null||R.observe(t)})),o()}),p&&!d&&h.observe(p),t&&h.observe(t));let b,w=d?Ds(e):null;d&&g();function g(){let x=Ds(e);w&&!z5(w,x)&&o(),w=x,b=requestAnimationFrame(g)}return o(),()=>{var x;f.forEach(y=>{r&&y.removeEventListener("scroll",o),i&&y.removeEventListener("resize",o)}),u?.(),(x=h)==null||x.disconnect(),h=null,d&&cancelAnimationFrame(b)}}var S$,T$,D$,ed,U5,W5,$5,G5,q5,Tf,Hy=a(()=>{"use strict";D5();Br();ct();S$=lr(0);T$=25;D$=async function(e){let t=this.getOffsetParent||j5,o=this.getDimensions,n=await o(e.floating);return{reference:O$(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};ed={convertOffsetParentRelativeRectToViewportRelativeRect:C$,getDocumentElement:ir,getClippingRect:A$,getOffsetParent:j5,getElementRects:D$,getClientRects:k$,getDimensions:M$,getScale:Xa,isElement:Ee,isRTL:L$};U5=N5,W5=A5,$5=P5,G5=O5,q5=M5,Tf=(e,t,o)=>{let n=new Map,r=o??{},i={...ed,...r.platform,_c:n};return T5(e,t,{...r,platform:i})}});function If(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!If(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!If(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function Z5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function Y5(e,t){let o=Z5(e);return Math.round(t*o)/o}function By(e){let t=Ot.useRef(e);return Pf(()=>{t.current=e}),t}function J5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[f,u]=Ot.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[m,h]=Ot.useState(n);If(m,n)||h(n);let[b,w]=Ot.useState(null),[g,x]=Ot.useState(null),y=Ot.useCallback(B=>{B!==C.current&&(C.current=B,w(B))},[]),R=Ot.useCallback(B=>{B!==k.current&&(k.current=B,x(B))},[]),v=i||b,_=s||g,C=Ot.useRef(null),k=Ot.useRef(null),T=Ot.useRef(f),P=d!=null,O=By(d),A=By(r),j=By(p),M=Ot.useCallback(()=>{if(!C.current||!k.current)return;let B={placement:t,strategy:o,middleware:m};A.current&&(B.platform=A.current),Tf(C.current,k.current,B).then(L=>{let H={...L,isPositioned:j.current!==!1};V.current&&!If(T.current,H)&&(T.current=H,X5.flushSync(()=>{u(H)}))})},[m,t,o,A,j]);Pf(()=>{p===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[p]);let V=Ot.useRef(!1);Pf(()=>(V.current=!0,()=>{V.current=!1}),[]),Pf(()=>{if(v&&(C.current=v),_&&(k.current=_),v&&_){if(O.current)return O.current(v,_,M);M()}},[v,_,M,O,P]);let N=Ot.useMemo(()=>({reference:C,floating:k,setReference:y,setFloating:R}),[y,R]),D=Ot.useMemo(()=>({reference:v,floating:_}),[v,_]),X=Ot.useMemo(()=>{let B={position:o,left:0,top:0};if(!D.floating)return B;let L=Y5(D.floating,f.x),H=Y5(D.floating,f.y);return l?{...B,transform:"translate("+L+"px, "+H+"px)",...Z5(D.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:L,top:H}},[o,l,D.floating,f.x,f.y]);return Ot.useMemo(()=>({...f,update:M,refs:N,elements:D,floatingStyles:X}),[f,M,N,D,X])}var Ot,K5,X5,H$,B$,Pf,jy,zy,Uy,Wy,$y,Gy=a(()=>{"use strict";Hy();Hy();Ot=c(I(),1),K5=c(I(),1),X5=c(er(),1),H$=typeof document<"u",B$=function(){},Pf=H$?K5.useLayoutEffect:B$;jy=(e,t)=>{let o=U5(e);return{name:o.name,fn:o.fn,options:[e,t]}},zy=(e,t)=>{let o=W5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Uy=(e,t)=>({fn:q5(e).fn,options:[e,t]}),Wy=(e,t)=>{let o=$5(e);return{name:o.name,fn:o.fn,options:[e,t]}},$y=(e,t)=>{let o=G5(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var qo=a(()=>{"use strict";Kk();PE();Ju();IE();AE();ME();h5();b5();x5();w5();_5();S5();C5();Gy()});function Q5({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,f]=qy.useState(0),[u,m]=qy.useState(0),h=p===0,b=As(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(w){if(!e.context.outsidePressEnabledRef.current||"button"in w&&w.button!==0)return!1;if("touches"in w){if(w.type==="touchend"){if(w.changedTouches.length!==1||w.touches.length!==0)return!1}else if(w.touches.length!==1)return!1}let g=Ke(w);if(h&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===g||y===g||de(g,l)&&!g?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:h});return Iu(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(w,g)=>{!e.select("open")&&!e.select("mounted")||(f(w),m(g))}),z(()=>{!n&&!r&&(f(0),m(0))},[n,r]),z(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,u+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,u,t]),af(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:u}),null}var qy,e2=a(()=>{"use strict";"use client";qy=c(I(),1);ke();Hx();qo();Wr();pn()});function Gt(e){let t=Nf.useContext(Yy);if(!e&&t===void 0)throw new Error(je(27));return t}var Nf,Yy,mr=a(()=>{"use strict";"use client";Ft();Nf=c(I(),1),Yy=Nf.createContext(void 0)});var Za,Ky=a(()=>{"use strict";Ga();Za=class extends dn{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function o2(){let e=new ur;return new Za(Object.freeze(n2(void 0,e)),Object.freeze(r2(e)),t2)}function n2(e,t,o,n=!1){return{...hf(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function r2(e){return{popupRef:Af.createRef(),backdropRef:Af.createRef(),internalBackdropRef:Af.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Af,t2,Mf,Xy=a(()=>{"use strict";Af=c(I(),1);Ga();Ky();pn();t2={...bf,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Mf=class extends dn{constructor(t,o,n){let r=new ur,i=n2(t,r,o,n);super(i,r2(r),t2)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(fy(this.state,t,o.trigger)))}}});function s2(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:f,triggerId:u,defaultTriggerId:m=null}=t,h=e==="drawer",b=e==="alert-dialog",w=b?!0:d,g=b||l,x=b?"alertdialog":"dialog",y=Gt(!0),R=y!=null,v={modal:w,disablePointerDismissal:g,nested:R,role:x},_=tf((A,j)=>new Mf({open:r,openProp:n,activeTriggerId:m,triggerIdProp:u,...v},A,j),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",u),_.useSyncedValues(v),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let C=_.useState("open"),k=_.useState("mounted"),T=_.useState("payload");jE(_,C),rf(_);let{forceUnmount:P}=sf(C,_);i2.useImperativeHandle(p,()=>({unmount:P,close:()=>_.setOpen(!1,ue(te.imperativeAction))}),[P,_]);let O=C||k||f!=null;return(0,od.jsxs)(Yy.Provider,{value:_,children:[f&&(0,od.jsx)(of,{handle:f,store:_}),O&&(0,od.jsx)(Q5,{store:_,parentContext:y?.context,isDrawer:h}),typeof o=="function"?o({payload:T}):o]})}var i2,od,a2=a(()=>{"use strict";"use client";i2=c(I(),1);e2();mr();Xy();ut();ft();pn();od=c(S(),1)});var c2,l2,d2=a(()=>{"use strict";"use client";c2=c(I(),1);mr();Me();fe();l2=c2.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Gt(),p=d.useState("open"),f=d.useState("nested"),u=d.useState("mounted"),m=d.useState("transitionStatus");return se("div",t,{state:{open:p,transitionStatus:m},ref:[d.context.backdropRef,o],stateAttributesMapping:Da,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!f})})});var p2,u2,f2=a(()=>{"use strict";"use client";p2=c(I(),1);mr();Me();Il();ut();ft();u2=p2.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Gt(),f=p.useState("open"),{getButtonProps:u,buttonRef:m}=Wo({disabled:s,native:l}),h={disabled:s};function b(w){f&&p.setOpen(!1,ue(te.closePress,w.nativeEvent))}return se("button",t,{state:h,ref:[o,m],props:[{onClick:b},d,u]})})});var m2,g2,h2=a(()=>{"use strict";"use client";m2=c(I(),1);mr();Me();No();g2=m2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),se("p",t,{ref:o,props:[{id:p},l]})})});function Df(){let e=Of.useContext(Zy);if(e===void 0)throw new Error(je(26));return e}var Of,Zy,Lf=a(()=>{"use strict";"use client";Ft();Of=c(I(),1),Zy=Of.createContext(void 0)});function j$(e){return Oe(e)&&e.tagName==="INPUT"}function Qy(e){return!!(j$(e)&&e.selectionStart!=null||Oe(e)&&e.tagName==="TEXTAREA")}function ew(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=b2(e,t,"left"),p=Vf(e),f=Vf(t);o==="ltr"&&(d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-f.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-f.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=b2(e,t,"top"),p=Vf(e),f=Vf(t);d-f.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-f.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function b2(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function Vf(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Ff,Hf,Bf,jf,zf,Uf,Ja,Jy,x2,nd=a(()=>{"use strict";ct();Wr();Ff="ArrowUp",Hf="ArrowDown",Bf="ArrowLeft",jf="ArrowRight",zf="Home",Uf="End",Ja=new Set([Ff,Hf,Bf,jf,zf,Uf]),Jy="Shift",x2=[Jy,"Control","Alt","Meta"]});var y2,Wf=a(()=>{"use strict";y2="--nested-dialogs"});var spe,ape,cpe,lpe,w2,$f=a(()=>{"use strict";fe();spe=E.open,ape=E.closed,cpe=E.startingStyle,lpe=E.endingStyle,w2="data-nested-dialog-open"});var Gf,nw=a(()=>{"use strict";It();fe();$f();Gf={...Dn,...Io,nestedDialogOpen(e){return e?{[w2]:""}:null}}});var v2,_2,S2,R2=a(()=>{"use strict";"use client";v2=c(I(),1);qo();mr();Me();Lf();_i();nd();pn();Wf();nw();_2=c(S(),1),S2=v2.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Gt(),f=p.useState("descriptionElementId"),u=p.useState("disablePointerDismissal"),m=p.useState("floatingRootContext"),h=p.useState("popupProps"),b=p.useState("modal"),w=p.useState("mounted"),g=p.useState("nested"),x=p.useState("nestedOpenDialogCount"),y=p.useState("open"),R=p.useState("openMethod"),v=p.useState("titleElementId"),_=p.useState("transitionStatus"),C=p.useState("role"),k=m.useState("floatingId");Df(),Po({open:y,ref:p.context.popupRef,onComplete(){y&&p.context.onOpenChangeComplete?.(!0)}});let T=l===void 0?HE(p.context.popupRef):l,P=x>0,O=p.useStateSetter("popupElement"),j=se("div",t,{state:{open:y,nested:g,transitionStatus:_,nestedDialogOpen:P},props:[h,{id:k,"aria-labelledby":v,"aria-describedby":f,role:C,...Ua,hidden:!w,onKeyDown(M){Ja.has(M.key)&&M.stopPropagation()},style:{[y2]:x}},d],ref:[o,p.context.popupRef,O],stateAttributesMapping:Gf});return(0,_2.jsx)(ql,{context:m,openInteractionType:R,disabled:!w,closeOnFocusOut:!u,initialFocus:T,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:j})})});function Qa(e){return ka(19)?e:e?"true":void 0}var qf=a(()=>{"use strict";au()});var C2,k2,Yf,rw=a(()=>{"use strict";C2=c(I(),1),k2=c(S(),1),Yf=C2.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,k2.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var E2,rd,T2,P2=a(()=>{"use strict";"use client";E2=c(I(),1);qf();qo();mr();Lf();rw();rd=c(S(),1),T2=E2.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Gt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,rd.jsx)(Zy.Provider,{value:n,children:(0,rd.jsxs)($l,{ref:o,...r,children:[s&&l===!0&&(0,rd.jsx)(Yf,{ref:i.context.internalBackdropRef,inert:Qa(!d)}),t.children]})}):null})});var I2,N2,A2=a(()=>{"use strict";"use client";I2=c(I(),1);mr();Me();No();N2=I2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("titleElementId",p),se("h2",t,{ref:o,props:[{id:p},l]})})});function M2(e){let t=id.useRef(""),o=id.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:id.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var id,O2=a(()=>{"use strict";"use client";id=c(I(),1)});function gr(e,t){let o=D2.useRef(e),n=q(t);z(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var D2,ec=a(()=>{"use strict";"use client";D2=c(I(),1);ke();Ge()});function iw(e,t){let o=q((i,s)=>{(typeof e=="function"?e():e)||t(s||(Qe.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=M2(o);return sd.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function L2(e){let[t,o]=sd.useState(null),n=iw(e,o);return gr(e,r=>{r&&!e&&o(null)}),sd.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var sd,sw=a(()=>{"use strict";"use client";sd=c(I(),1);Ge();O2();sn();ec()});var V2,F2,H2=a(()=>{"use strict";"use client";Ft();V2=c(I(),1);$a();mr();Eu();Me();fe();Ps();pn();No();qo();sw();F2=df(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:f,...u}=t,m=Gt(!0),b=xf(f)??m;if(!b)throw new Error(je(79));let w=at(d),g=b.useState("floatingRootContext"),x=b.useState("isOpenedByTrigger",w),y=b.useState("triggerPopupId",w),R=V2.useRef(null),{registerTrigger:v,isMountedByThisTrigger:_}=nf(w,R,b,{payload:p}),{getButtonProps:C,buttonRef:k}=Wo({disabled:s,native:l}),T=Kl(g),P=iw(()=>b.select("open"),j=>{b.set("openMethod",j)}),O={disabled:s,open:x},A=b.useState("triggerProps",_);return se("button",t,{state:O,ref:[k,o,v,R],props:[T.reference,A,P,{[Xu]:"",id:w,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},u,C],stateAttributesMapping:Oa})})});var B2,j2,z2=a(()=>{"use strict";"use client";B2=c(I(),1);Me();mr();Lf();nw();j2=B2.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=Df(),p=Gt(),f=p.useState("open"),u=p.useState("nested"),m=p.useState("transitionStatus"),h=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),w=p.useStateSetter("viewportElement"),g=h>0;return se("div",t,{enabled:d||b,state:{open:f,nested:u,transitionStatus:m,nestedDialogOpen:g},ref:[o,w],stateAttributesMapping:Gf,props:[{role:"presentation",hidden:!b,style:{pointerEvents:f?void 0:"none"},children:s},l]})})});function U2(){return new ad}var ad,W2=a(()=>{"use strict";Xy();ut();ft();Qu();ad=class extends za{constructor(){super(o2(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ue(te.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var $2=a(()=>{"use strict"});var fue,mue,gue,hue,aw=a(()=>{"use strict";fe();fue=E.open,mue=E.closed,gue=E.startingStyle,hue=E.endingStyle});var Kf=a(()=>{"use strict"});var xue,q2=a(()=>{"use strict";fe();xue=Ne.popupOpen});var wue,vue,_ue,Sue,lw=a(()=>{"use strict";fe();wue=E.open,vue=E.closed,_ue=E.startingStyle,Sue=E.endingStyle});var K2=a(()=>{"use strict";$2();aw();Kf();Wf();$f();q2();lw()});function Z2(e){let t=X2.useRef(!0);t.current&&(t.current=!1,e())}var X2,J2=a(()=>{"use strict";"use client";X2=c(I(),1)});function Q2(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var eT=a(()=>{"use strict"});function $r(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function tT(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!Q2(e,t,(n,r)=>$r(n,r,o)):e!==t}function dw(e,t,o){return e?e.some(n=>n===void 0?!1:$r(t,n,o)):!1}function cd(e,t,o){return e?e.findIndex(n=>n===void 0?!1:$r(n,t,o)):-1}function W$(e,t){if(t!==pw)return n=>dw(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function uw(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(W$(t,o)):cd(e,t,o);return r===-1?null:r}function oT(e,t,o,n,r,i){return dw(n,t,r)?i!=null&&e>i&&dw(n,o[i],r)?i:e:e===i?uw(o,n,r,!0):i}function nT(e,t,o){return e.filter(n=>!$r(t,n,o))}var pw,ld=a(()=>{"use strict";eT();pw=(e,t)=>Object.is(e,t)});function Xf(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var rT=a(()=>{"use strict"});function $$(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function aT(e){return $$(e?.[0])}function G$(e){return aT(e)?e.flatMap(t=>t.items):e}function cT(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(aT(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function fw(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Xf(e)}function Mi(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Xf(e.value):Xf(e)}function mw(e,t,o){function n(){return fw(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=G$(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function lT(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,sT.jsx)(iT.Fragment,{children:mw(r,t,o)},i)),n),[])}var iT,sT,Zf=a(()=>{"use strict";"use client";iT=c(I(),1);rT();sT=c(S(),1)});var dT,pT,gw=a(()=>{"use strict";dT="data-valid",pT="data-invalid"});var Ls,q$,fT,Dt,Yo=a(()=>{"use strict";gw();Ls={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},q$={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},fT={disabled:!1,...q$},Dt={valid(e){return e===null?null:e?{[dT]:""}:{[pT]:""}}}});function lt(e=!0){let t=Jf.useContext(hw);if(t.setValidityData===Le&&!e)throw new Error(je(28));return t}var Jf,Y$,hw,So=a(()=>{"use strict";"use client";Ft();Jf=c(I(),1);bt();Ia();Yo();Y$={invalid:void 0,name:void 0,validityData:{state:Ls,errors:[],error:"",value:"",initialValue:null},setValidityData:Le,disabled:void 0,setTouched:Le,setDirty:Le,setFilled:Le,setFocused:Le,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:fT,registerFieldControl:Le,validation:{getValidationProps:(e,t=Ve)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Le,getInputControl:()=>null,commit:async()=>{},change:Le}},hw=Jf.createContext(Y$)});function Oi(e,t,o,n,r=!0,i){let{registerFieldControl:s}=lt(),l=Ye(()=>Symbol());z(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),z(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var dd=a(()=>{"use strict";"use client";ke();so();So()});function uo(){return Qf.useContext(K$)}var Qf,K$,Gr=a(()=>{"use strict";"use client";Qf=c(I(),1);Ia();K$=Qf.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Le,validationMode:"onSubmit",submitCountRef:{current:0}})});function vt(){return em.useContext(bw)}var em,bw,un=a(()=>{"use strict";"use client";em=c(I(),1);Ia();bw=em.createContext({controlId:void 0,registerControlId:Le,resetControlId:Le,labelId:void 0,setLabelId:Le,messageIds:[],setMessageIds:Le,getDescriptionProps:e=>e})});function Di(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=vt(),s=at(),l=Ye(()=>Symbol()),d=xw.useRef(!1),p=xw.useRef(!1),f=q(()=>{!d.current||r===Le||(d.current=!1,r(l.current,void 0))});return z(()=>{if(!o||r===Le){f();return}let u;if(t!==void 0)p.current=!0,u=t;else if(p.current)u=s;else{i();return}if(u===void 0){f();return}d.current=!0,r(l.current,u)},[t,o,r,i,s,l,f]),z(()=>f,[f]),(o?n:void 0)??t??s}var xw,pd=a(()=>{"use strict";"use client";xw=c(I(),1);ke();Ge();so();Ia();No();un()});function hr(){return tm.useContext(yw)?.direction??"ltr"}var tm,yw,tc=a(()=>{"use strict";"use client";tm=c(I(),1),yw=tm.createContext(void 0)});var tfe,ofe,ww=a(()=>{"use strict";fe();tfe=Ne.popupOpen,ofe=Ne.pressed});function oc(e,t,o){let{setFocused:n,focusOwnerRef:r}=lt(),i=q(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return z(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var om=a(()=>{"use strict";"use client";ke();Ge();So()});function gT(e,t){let o=X$(t);return e.clientX>=o.left-nm&&e.clientX<=o.right+nm&&e.clientY>=o.top-nm&&e.clientY<=o.bottom+nm}function X$(e){let t=e.getBoundingClientRect(),o=Fe(e);if(Qe.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,f=Math.max(t.width,s,d),u=Math.max(t.height,l,p),m=f-t.width,h=u-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-h/2,bottom:t.bottom+h/2}}var nm,hT=a(()=>{"use strict";jt();sn();nm=5});function bT(e){return e==null?void 0:`${e}-label`}function xT(e,t){return e??t}var vw=a(()=>{"use strict";"use client"});function yT(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,f]=fn.useState(null),u=fn.useRef(null),m=ln(o),h=fn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=J5({...e,elements:{...h,...p&&{reference:p}}}),w=fn.useCallback(R=>{let v=Ee(R)?{getBoundingClientRect:()=>R.getBoundingClientRect(),getClientRects:()=>R.getClientRects(),contextElement:R}:R;f(v),b.refs.setReference(v)},[b.refs]),g=fn.useMemo(()=>({...b.refs,setPositionReference:w,domReference:u}),[b.refs,w]),x=fn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),y=fn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:g,elements:x,nodeId:t,rootStore:n}),[b,g,x,t,n,l,d]);return z(()=>{s&&(u.current=s)},[s]),z(()=>{n.context.dataRef.current.floatingContext=y;let R=m?.nodesRef.current.find(v=>v.id===t);R&&(R.context=y)}),fn.useMemo(()=>({...b,context:y,refs:g,elements:x,rootStore:n}),[b,g,x,y,n])}var fn,wT=a(()=>{"use strict";"use client";fn=c(I(),1);ke();Gy();ct();Ur()});var Z$,vT,_T=a(()=>{"use strict";Br();Z$=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:f=0}=dr(e,t)||{};if(p==null)return{};let u=Uu(f),m={x:o,y:n},h=Bl(r),b=Hl(h),w=await s.getDimensions(p),g=h==="y",x=g?"top":"left",y=g?"bottom":"right",R=g?"clientHeight":"clientWidth",v=i.reference[b]+i.reference[h]-m[h]-i.floating[b],_=m[h]-i.reference[h],C=l.floating[R]||i.floating[b],k=v/2-_/2,T=C/2-w[b]/2-1,P=Math.min(u[x],T),O=Math.min(u[y],T),A=P,j=C-w[b]-O,M=C/2-w[b]/2+k,V=ju(A,M,j),N=!d.arrow&&Go(r)!=null&&M!==V&&i.reference[b]/2-(M<A?P:O)-w[b]/2<0,D=N?M<A?M-A:M-j:0;return{[h]:m[h]+D,data:{[h]:V,centerOffset:M-V-D,...N&&{alignmentOffset:D}},reset:N}}}),vT=(e,t)=>{let{name:o,fn:n}=Z$(e);return{name:o,fn:n,options:[e,t]}}});var ST,RT=a(()=>{"use strict";ST={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var nc,_w=a(()=>{"use strict";nc={sideX:"left",sideY:"top"}});var rm,im,CT,kT,ET,TT,PT,Sw=a(()=>{"use strict";rm="--available-width",im="--available-height",CT="--anchor-width",kT="--anchor-height",ET="--transform-origin",TT="--positioner-width",PT="--positioner-height"});function DT(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function MT(e,t,o){let{rects:n,placement:r}=e;return{side:DT(t,Qt(r),o),align:Go(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function sm(e){return J$(e,yT)}function J$(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:m=!1,inline:h,keepMounted:b=!1,floatingRootContext:w,mounted:g,collisionAvoidance:x,shift:y,nodeId:R,adaptiveOrigin:v,lazyFlip:_=!1,externalTree:C}=e,k=x.side||"flip",T=x.align||"flip",P=x.fallbackAxisSide||"end",O=y?.crossAxis??!1,A=y?.rootBoundary,j=typeof o=="function"?o:void 0,M=q(j),V=j?M:o,N=Je(o),D=Je(g),B=hr()==="rtl",[L,H]=Ko.useState(null);!g&&L!==null&&H(null);let Y=_==="placement",$=L?Qt(L):null,Q=L&&Y?Go(L)||"center":null,F=$||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],W=Q||s,Z=W==="center"?F:`${F}-${W}`,K=p;typeof K=="number"?K={top:K,right:K,bottom:K,left:K}:K&&(K={top:K.top||0,right:K.right||0,bottom:K.bottom||0,left:K.left||0});let me=1,oe=r==="bottom"?me:0,be=r==="top"?me:0,ve=r==="right"?me:0,ce=r==="left"?me:0,xe={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:K},ee=Ko.useRef(null),ge=Je(i),ae=Je(l),Re=typeof i!="function"?i:0,Xe=typeof l!="function"?l:0,le=[];h&&le.push(h),le.push(jy(We=>{let ro=MT(We,r,B),xo=typeof ge.current=="function"?ge.current(ro):ge.current,Zt=typeof ae.current=="function"?ae.current(ro):ae.current;return{mainAxis:xo,crossAxis:Zt,alignmentAxis:Zt}},[Re,Xe,B,r]));let Ae=T==="none"&&k!=="shift",re=!Ae&&(f||O||k==="shift"),Ie=k==="none"?null:Wy({...xe,padding:{top:K.top+me+oe,right:K.right+me+ce,bottom:K.bottom+me+be,left:K.left+me+ve},mainAxis:!O&&k==="flip",crossAxis:T==="flip"?"alignment":!1,fallbackAxisSideDirection:P}),it=Ae?null:zy({...xe,rootBoundary:A,mainAxis:T!=="none",crossAxis:re,limiter:f||O?void 0:Uy(We=>{if(!ee.current)return{};let{width:ro,height:xo}=ee.current.getBoundingClientRect(),Zt=Mo(Qt(We.placement)),Qn=Zt==="y"?ro:xo,Eo=Zt==="y"?K.left+K.right:K.top+K.bottom;return{offset:Qn/2+Eo/2}})},[xe,f,O,A,K,T]);k==="shift"||T==="shift"||W==="center"?le.push(it,Ie):le.push(Ie,it),le.push($y({...xe,apply({elements:{floating:We},availableWidth:ro,availableHeight:xo,rects:Zt}){if(!D.current)return;let Qn=We.style;Qn.setProperty(NT,`${ro}px`),Qn.setProperty(AT,`${xo}px`);let Eo=Fe(We).devicePixelRatio||1,{x:Sa,y:He,width:xt,height:io}=Zt.reference,Nn=(Math.round((Sa+xt)*Eo)-Math.round(Sa*Eo))/Eo,An=(Math.round((He+io)*Eo)-Math.round(He*Eo))/Eo;Qn.setProperty(CT,`${Nn}px`),Qn.setProperty(kT,`${An}px`)}}),vT(We=>({element:ee.current||_e(We.elements.floating).createElement("div"),padding:ee.current?u:0}),[u]),{name:"transformOrigin",fn(We){let{elements:{floating:ro},middlewareData:xo,placement:Zt,platform:Qn,rects:Eo,y:Sa}=We,He=Qt(Zt),xt=Go(Zt),io=Mo(He)==="y",Nn=ee.current,An=typeof i=="function"?i(MT(We,r,B)):i,yi;if(!Nn&&xt&&Math.abs(io?xo.shift?.x||0:xo.shift?.y||0)<=1)yi=xt==="start"===(io&&Qn.isRTL?.(ro)===!0)?"100%":"0%";else{let yl=io?xo.arrow?.x||0:xo.arrow?.y||0,ex=io?Nn?.clientWidth||0:Nn?.clientHeight||0;yi=`${yl+ex/2}px`}let Ra=He==="top"||He==="left"?`calc(100% + ${An}px)`:`${-An}px`;return re&&io&&Math.abs(xo.shift?.y||0)>An&&(Ra=`${Eo.reference.y+Eo.reference.height/2-Sa}px`),ro.style.setProperty(ET,io?`${yi} ${Ra}`:`${Ra} ${yi}`),{}}},ST,v),z(()=>{!g&&w&&w.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[g,w]);let pt=Ko.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:U,elements:J,x:Te,y:ie,middlewareData:pe,update:Pt,placement:ht,context:tt,isPositioned:Vt,floatingStyles:jo}=t({rootContext:w,open:b?g:void 0,placement:Z,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...We)=>td(...We,pt),nodeId:R,externalTree:C}),{sideX:xi,sideY:Dr}=pe.adaptiveOrigin||nc,zo=Vt?n:"fixed",Pn=Ko.useMemo(()=>{let We;return Vt?v?We={position:zo,[xi]:Te,[Dr]:ie}:We={...jo,position:zo}:We={position:zo,top:0,left:0},We[NT]="100vw",We[AT]="100vh",Vt||(We.opacity=0),We},[v,zo,xi,Te,Dr,ie,jo,Vt]),tn=Ko.useRef(null);z(()=>{if(!g)return;let We=N.current,ro=typeof We=="function"?We():We,Zt=(OT(ro)?ro.current:ro)||null||null;Zt!==tn.current&&(U.setPositionReference(Zt),tn.current=Zt)},[g,U,V,N]),Ko.useEffect(()=>{if(!g)return;let We=N.current;typeof We!="function"&&OT(We)&&We.current!==tn.current&&(U.setPositionReference(We.current),tn.current=We.current)},[g,U,V,N]),Ko.useEffect(()=>{if(b&&g&&J.reference&&J.floating)return td(J.reference,J.floating,Pt,pt)},[b,g,J,Pt,pt]);let In=Qt(ht),Mt=DT(r,In,B),on=Go(ht)||"center",Zn=!!pe.hide?.referenceHidden;z(()=>{_&&g&&Vt&&(In!==F||Y&&on!==W)&&H(ht)},[_,Y,g,Vt,ht,In,on,F,W]);let Jn=Ko.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),ms=pe.arrow?.centerOffset!==0;return Ko.useMemo(()=>({positionerStyles:Pn,arrowStyles:Jn,arrowRef:ee,arrowUncentered:ms,side:Mt,align:on,physicalSide:In,anchorHidden:Zn,refs:U,context:tt,isPositioned:Vt,update:Pt}),[Pn,Jn,ee,ms,Mt,on,In,Zn,U,tt,Vt,Pt])}function OT(e){return e!=null&&"current"in e}var Ko,NT,AT,Rw=a(()=>{"use strict";"use client";Ko=c(I(),1);Br();jt();ke();Ci();Ge();qo();wT();tc();_T();RT();_w();Sw();NT=rm,AT=im});function rc(e){return e==="starting"?xE:Ve}var am=a(()=>{"use strict";bt();Ps()});function cm(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),se("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},rc(n),r],stateAttributesMapping:Dn})}var Cw=a(()=>{"use strict";"use client";fe();Me();am()});function VT(e,t,o,n){let[r,i]=LT.useState(!1);z(()=>{if(!e||!t||o==null){i(!1);return}let s=_e(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-Q$)},[e,t,o]),Iu(e&&(!t||r),n)}var LT,Q$,FT=a(()=>{"use strict";"use client";LT=c(I(),1);jt();Hx();ke();Q$=20});var HT,BT,jT=a(()=>{"use strict";"use client";HT=c(I(),1);Me();BT=HT.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return se("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var zT=a(()=>{"use strict"});var Gfe,qfe,UT=a(()=>{"use strict";fe();Gfe=Ne.popupOpen,qfe=Ne.pressed});var WT=a(()=>{"use strict"});var Kfe,Xfe,Zfe,kw=a(()=>{"use strict";fe();Kfe=Ne.popupOpen,Xfe=E.startingStyle,Zfe=E.endingStyle});var $T=a(()=>{"use strict";kw()});var eme,tme,ome,nme,Ew=a(()=>{"use strict";fe();eme=E.open,tme=E.closed,ome=E.startingStyle,nme=E.endingStyle});var Tw=a(()=>{"use strict"});var ime,sme,ame,cme,lme,Pw=a(()=>{"use strict";fe();ime=E.open,sme=E.closed,ame=E.anchorHidden,cme=E.side,lme=E.align});var pme,ume,fme,mme,gme,hme,bme,Iw=a(()=>{"use strict";fe();pme=E.open,ume=E.closed,fme=E.startingStyle,mme=E.endingStyle,gme=E.side,hme=E.align,bme=E.anchorHidden});var yme,wme,vme,_me,Nw=a(()=>{"use strict";fe();yme=E.open,wme=E.closed,vme=E.side,_me=E.align});var ZT=a(()=>{"use strict"});var JT=a(()=>{"use strict"});var Li=a(()=>{"use strict"});var QT=a(()=>{"use strict";zT();UT();ww();WT();$T();Ew();Tw();Pw();Iw();Nw();JT();Li()});var eP,Aw,tP=a(()=>{"use strict";"use client";eP=c(I(),1);Eu();Me();Aw=eP.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:f,buttonRef:u}=Wo({disabled:i,focusableWhenDisabled:s,native:l});return se("button",t,{state:{disabled:i},ref:[o,u],props:[p,f]})})});var oP=a(()=>{"use strict"});var Mw=a(()=>{"use strict";tP();oP()});var nP=a(()=>{"use strict"});function dm(){return lm.useContext(Ow)}var lm,Ow,pm=a(()=>{"use strict";"use client";lm=c(I(),1),Ow=lm.createContext({disabled:!1})});function iP(e,t,o,n=!0,r,i){let[s,l]=rP.useState(),d=at(r?`${r}-label`:void 0),p=!!i?.trim(),u=e??(p?void 0:t)??s;return z(()=>{let m=e||t||p||!n?void 0:lG(o.current,d);s!==m&&l(m)}),u}function lG(e,t){let o=dG(e);if(o)return!o.id&&t&&(o.id=t),o.id||void 0}function dG(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let o=e.id;if(o){let r=e.nextElementSibling;if(r&&r.htmlFor===o)return r}let n=e.labels;return n&&n[0]}var rP,sP=a(()=>{"use strict";"use client";rP=c(I(),1);ke();No()});var aP=a(()=>{"use strict"});var Ome,Dme,cP=a(()=>{"use strict";It();Ome=Pe.startingStyle,Dme=Pe.endingStyle});var lP=a(()=>{"use strict";aP();nP();cP()});function Fs(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var um=a(()=>{"use strict"});function Vw(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function dP(e,t){let o=null;for(let n of e.keys())if(Vw(n,t)){if(!n.validity.valid)return n;o??=n}return o}function pP(e){return{...Ls,valid:!e,customError:e}}function Lw(e){return e&&e.validationMessage?[e.validationMessage]:[]}function uP(e){let{elementRef:t,formRef:o}=uo(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:m}=e,{controlId:h,getDescriptionProps:b}=vt(),w=nt(),g=qr.useRef(null),x=Ye(()=>new Map).current,y=qr.useRef(0),R=qr.useRef(null),v=qr.useCallback((P,O)=>(x.set(P,O),()=>{x.delete(P)}),[x]),_=q(()=>{let P=dP(x,t.current);return P&&x.get(P)?.controlRef.current||null}),C=q(async(P,O=!1)=>{y.current+=1;let A=y.current;function j(F,W=l){let Z=m.current??h;if(Z==null)return;let K=o.current.fields.get(Z);if(!K)return;let me=Fs(F,W);o.current.fields.set(Z,{...K,validityData:me})}function M(F,W){let Z=F.valid===!1?W:[];return{value:P,state:F,error:Z[0]??"",errors:Z,initialValue:i.initialValue}}function V(F,W){let Z=F.validity.customError?F.validationMessage:"",K=W.replace(/\r\n?/g,`
`);F.setCustomValidity(K),R.current=[F,K,Z]}function N(){let F=R.current;R.current=null,F&&(!F[0].willValidate||F[0].validationMessage===F[1])&&F[0].setCustomValidity(F[2])}function D(F,W,Z){let K=M(F,W);j(K,Z),n(K)}function X(F){let W=Dw.reduce((K,me)=>(K[me]=F.validity[me],K),{}),Z=!1;for(let K of Dw)if(K!=="valid"){if(K==="valueMissing"&&W[K])Z=!0;else if(W[K])return W}return Z&&!d.current&&(W.valid=!0,W.valueMissing=!1),W}function B(){return x.size>0?dP(x,t.current):g.current}let L=B();function H(){return L=B(),L?.willValidate?X(L):pP(!1)}if(O){if(p.valid!==!1||!L)return;if(!L.validity.valueMissing){N();let F=B(),W=F?.validity.customError?Lw(F):[];D(pP(W.length>0),W,!1);return}for(let F of Dw)if(F!=="valid"&&F!=="valueMissing"&&F!=="customError"&&L.validity[F])return}w.clear(),N();let Y=H(),$=Lw(L),Q=f();if($.length===0||Q){let F=Array.from(o.current.fields.values()).reduce((K,me)=>(me.name&&(K[me.name]=me.getValue()),K),{}),W=r(P,F),Z;if(typeof W=="object"&&W!==null&&"then"in W){if(Y.valid===!1?D(Y,$):(u==="onSubmit"||!i.state.customError)&&(Y.valid=null,D(Y,$)),Z=await W,A!==y.current)return;Y=H()}else Z=W;$=Z?[].concat(Z).filter(Boolean):[],$.length>0?(Y.valid=!1,Y.customError=!0,L?.willValidate&&V(L,$.join(`
`))):$=Lw(L)}D(Y,$)}),k=q((P,O=!1)=>{if(w.clear(),y.current+=1,O)return;let A=f();A&&P!==""&&s?w.start(s,()=>{C(P)}):C(P,!A)}),T=qr.useCallback((P,O={})=>ot(b(O),p.valid===!1&&!p.disabled&&!P?{"aria-invalid":!0}:Ve),[b,p.disabled,p.valid]);return qr.useMemo(()=>({getValidationProps:T,inputRef:g,registeredInputs:x,registerInput:v,getInputControl:_,commit:C,change:k}),[T,x,v,_,C,k])}var qr,Dw,Fw=a(()=>{"use strict";"use client";qr=c(I(),1);bt();ao();Ge();so();un();wi();Yo();Gr();um();Dw=Object.keys(Ls)});var fP=a(()=>{"use strict"});var mP=a(()=>{"use strict";fP()});var gP=a(()=>{"use strict"});var hP=a(()=>{"use strict"});var Xme,Zme,bP=a(()=>{"use strict";It();Xme=Pe.startingStyle,Zme=Pe.endingStyle});var xP=a(()=>{"use strict";hP();bP();lk();gP();ck()});function yP(e,t){let o=at(e);return z(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var wP=a(()=>{"use strict";"use client";ke();No()});function fm(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=vt(),d=q(h=>{l(h),r?.(h)}),p=yP(t,d),f=s??o;function u(h){if(i){i(h,f);return}if(!f)return;let b=bG(h.currentTarget,f);Oe(b)&&xG(b)}function m(h){let b=Ke(h.nativeEvent);On(b,"button,input,select,textarea")||(!h.defaultPrevented&&h.detail>1&&h.preventDefault(),!n&&u(h))}return n?{id:p,htmlFor:f,onMouseDown:m}:{id:p,onClick:m,onPointerDown(h){h.preventDefault()}}}function bG(e,t){let o=e.getRootNode();for(;Uo(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return _e(e).getElementById(t)}function xG(e){e.focus({focusVisible:!0})}var Hw=a(()=>{"use strict";"use client";ct();jt();Ge();Wr();wP();un()});var ic,vP,_P=a(()=>{"use strict";"use client";ic=c(I(),1);Pa();_i();Me();It();vP=ic.memo(ic.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=ic.useRef(null),{transitionStatus:f,setMounted:u}=or(l),h=se("span",t,{ref:[o,p],state:{selected:l,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:Io});return Po({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||u(!1)}}),h}))});var SP=a(()=>{"use strict"});var RP=a(()=>{"use strict"});var gge,hge,CP=a(()=>{"use strict";fe();gge=Ne.popupOpen,hge=Ne.pressed});var xge,yge,kP=a(()=>{"use strict";It();xge=Pe.startingStyle,yge=Pe.endingStyle});var EP=a(()=>{"use strict";SP();ww();RP();CP();Ew();Tw();Pw();Iw();Nw();ZT();kP();kw();Li()});var Bw=a(()=>{"use strict"});function PP(e){let t=mm.useContext(SG);if(t===void 0&&!e)throw new Error(je(69));return t}var mm,SG,IP=a(()=>{"use strict";"use client";Ft();mm=c(I(),1),SG=mm.createContext(void 0)});function gm(e){let[t,o]=NP.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var NP,jw=a(()=>{"use strict";"use client";NP=c(I(),1)});function zw(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(Ti(o)!==i||Ti(n)!==s)&&(o=i,n=s),{width:o,height:n}}var AP=a(()=>{"use strict";Br();ct()});var ud,fd,Uw=a(()=>{"use strict";ud="--popup-width",fd="--popup-height"});function DP(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=Ta(t,!0),f=yo(),u=xm.useRef(null),m=q(i),h=q(s),b=xm.useMemo(()=>RG(l,d),[l,d]);z(()=>{if(!r){u.current=null;return}if(!t||!o)return;let w=OP(t,b);Ww(t,"auto");let g=bm(t,"position","static"),x=bm(t,"transform","none"),y=bm(t,"scale","1"),R=OP(o,{[rm]:"max-content",[im]:"max-content"});function v(){g(),x(),R(),y()}if(m?.(),u.current===null){hm(o,"max-content");let T=zw(t);return u.current=T,hm(o,T),v(),h?.(null,T),w}hm(o,"max-content");let _=u.current,C=zw(t);u.current=C,Ww(t,_),v(),h?.(_,C),hm(o,C);let k=new AbortController;return f.request(()=>{Ww(t,C),p(()=>{t.style.setProperty(ud,"auto"),t.style.setProperty(fd,"auto")},k.signal)}),()=>{k.abort(),f.cancel(),w()}},[n,t,o,p,f,r,m,h,b])}function RG(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Ve:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function bm(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function OP(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(bm(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Le}function Ww(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(ud,o),e.style.setProperty(fd,n)}function hm(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(TT,o),e.style.setProperty(PT,n)}var xm,LP=a(()=>{"use strict";"use client";xm=c(I(),1);tr();ke();Ge();bt();mu();AP();Uw();Sw()});var VP,FP,ym,HP=a(()=>{"use strict";"use client";VP=c(I(),1);tc();FP=c(S(),1),ym=function(t){let{direction:o="ltr"}=t,n=VP.useMemo(()=>({direction:o}),[o]);return(0,FP.jsx)(yw.Provider,{value:n,children:t.children})}});var BP=a(()=>{"use strict";HP();tc()});var wm=a(()=>{"use strict";BP()});var jP,zP=a(()=>{"use strict";jt();Br();_w();jP={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=Fe(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:nc};let u=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let y=_e(r);m={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(m=await i.getDimensions(u));let h=Qt(l),b=t,w=o;h==="left"&&(b=m.width-(t+n.width)),h==="top"&&(w=m.height-(o+n.height));let g=h==="left"?"right":nc.sideX,x=h==="top"?"bottom":nc.sideY;return{x:b,y:w,data:{sideX:g,sideY:x}}}}});var UP,WP=a(()=>{"use strict";UP="data-activation-direction"});function YP(e){let{store:t,side:o,children:n}=e,r=hr(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),m=gm(l?i:null),h=TG(s,d),b=oo.useRef(null),[w,g]=oo.useState(null),[x,y]=oo.useState(null),R=oo.useRef(null),v=oo.useRef(null),_=Ta(R,!0),C=yo(),k=oo.useRef(null),[T,P]=oo.useState(null),[O,A]=oo.useState(!1);z(()=>(t.set("adaptiveOrigin",jP),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let j=q(()=>{R.current?.style.setProperty("animation","none"),R.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),M=q(L=>{R.current?.style.removeProperty("animation"),R.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),L&&P(L)}),V=q(()=>{k.current?.abort();let L=new AbortController;k.current=L,_(()=>{g(null),P(null),b.current=null},L.signal)}),N=oo.useRef(null);z(()=>{(!l||!p)&&(N.current=null)},[l,p]),z(()=>{if(l&&i&&m&&i!==m&&N.current!==i&&b.current){g(b.current),A(!0);let L=EG(m,i);y(L),N.current=i}},[l,i,m]),z(()=>{w!=null&&(k.current?.abort(),A(!0),C.request(()=>{GP.flushSync(()=>{A(!1)}),V()}))},[h,w,V,C]),z(()=>{let L=R.current;if(!L)return;let H=_e(L).createElement("div");for(let Y of Array.from(L.childNodes))H.appendChild(Y.cloneNode(!0));b.current=H});let D=w!=null,X;D?X=(0,sc.jsxs)(oo.Fragment,{children:[(0,sc.jsx)("div",{"data-previous":!0,inert:Qa(!0),ref:v,style:{...T?{[ud]:`${T.width}px`,[fd]:`${T.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,sc.jsx)("div",{"data-current":!0,ref:R,"data-starting-style":O?"":void 0,children:n},h)]}):X=(0,sc.jsx)("div",{"data-current":!0,ref:R,children:n},h),z(()=>{let L=v.current;!L||!w||L.replaceChildren(...Array.from(w.childNodes))},[w]),DP({popupElement:f,positionerElement:u,mounted:p,content:d,onMeasureLayout:j,onMeasureLayoutComplete:M,side:o,direction:r});let B={activationDirection:kG(x),transitioning:D};return{children:X,state:B}}function kG(e){if(e)return`${$P(e.horizontal,5,"right","left")} ${$P(e.vertical,5,"down","up")}`}function $P(e,t,o,n){return e>t?o:e<-t?n:""}function EG(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function TG(e,t){let[o,n]=oo.useState(0),r=oo.useRef(e),i=oo.useRef(t),s=oo.useRef(!1);return z(()=>{let l=r.current,d=i.current,p=e!==l,f=t!==d;p?(n(u=>u+1),s.current=!f):s.current&&f&&(n(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var oo,GP,sc,qP,KP=a(()=>{"use strict";"use client";oo=c(I(),1),GP=c(er(),1);qf();tr();jw();ke();Ge();jt();mu();LP();wm();zP();Uw();WP();sc=c(S(),1),qP={activationDirection:e=>e?{[UP]:e}:null}});function vm(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var $w=a(()=>{"use strict"});var XP=a(()=>{"use strict"});var rhe,ihe,she,ahe,Gw=a(()=>{"use strict";fe();rhe=E.open,ihe=E.closed,she=E.side,ahe=E.align});var lhe,dhe,phe,uhe,qw=a(()=>{"use strict";fe();lhe=E.open,dhe=E.closed,phe=E.startingStyle,uhe=E.endingStyle});var mhe,ghe,Yw=a(()=>{"use strict";It();mhe=Pe.startingStyle,ghe=Pe.endingStyle});var Kw=a(()=>{"use strict"});var Xw=a(()=>{"use strict"});var bhe,xhe,yhe,whe,vhe,_he,Zw=a(()=>{"use strict";fe();bhe=E.open,xhe=E.closed,yhe=E.startingStyle,whe=E.endingStyle,vhe=E.side,_he=E.align});var Jw=a(()=>{"use strict"});var Rhe,Che,khe,Ehe,The,Qw=a(()=>{"use strict";fe();Rhe=E.open,Che=E.closed,khe=E.anchorHidden,Ehe=E.side,The=E.align});var ev=a(()=>{"use strict"});var Ihe,Nhe,tv=a(()=>{"use strict";It();Ihe=Pe.startingStyle,Nhe=Pe.endingStyle});var Mhe,Ohe,aI=a(()=>{"use strict";fe();Mhe=Ne.popupOpen,Ohe=Ne.pressed});var cI=a(()=>{"use strict"});var lI=a(()=>{"use strict"});var Lhe,ov=a(()=>{"use strict";fe();Lhe=Ne.popupOpen});var pI=a(()=>{"use strict"});var uI=a(()=>{"use strict"});var fI=a(()=>{"use strict";XP();Gw();qw();Bw();Yw();Kw();Xw();Zw();Jw();Qw();ev();tv();aI();cI();lI();Li();ov();pI();uI()});var mI=a(()=>{"use strict"});var Hhe,Bhe,gI=a(()=>{"use strict";fe();Hhe=Ne.popupOpen,Bhe=Ne.pressed});var hI=a(()=>{"use strict";mI();gI();qw();Jw();Qw();Zw();Gw();Kw();Bw();Yw();Xw();ev();tv();ov();Li()});function bI(){return _m.useContext(VG)??FG}var _m,VG,FG,xI=a(()=>{"use strict";"use client";_m=c(I(),1),VG=_m.createContext(void 0),FG={disableStyleElements:!1}});var yI=a(()=>{"use strict"});var wI,vI=a(()=>{"use strict";"use client";$a();a2();wI=Jl(function(t){return s2("dialog",t)})});var fo={};yt(fo,{Backdrop:()=>l2,Close:()=>u2,Description:()=>g2,Handle:()=>ad,Popup:()=>S2,Portal:()=>T2,Root:()=>wI,Title:()=>N2,Trigger:()=>F2,Viewport:()=>j2,createHandle:()=>U2});var _I=a(()=>{"use strict";d2();f2();h2();R2();P2();vI();z2();A2();H2();W2()});var rbe,nv=a(()=>{"use strict";fe();rbe=Ne.popupOpen});var Vi=a(()=>{"use strict";_I();aw();Kf();Wf();$f();lw();nv()});var RI=a(()=>{"use strict"});var CI=a(()=>{"use strict"});var abe,cbe,lbe,dbe,kI=a(()=>{"use strict";fe();abe=E.open,cbe=E.closed,lbe=E.startingStyle,dbe=E.endingStyle});function Hs(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var rv=a(()=>{"use strict"});var fbe,mbe,EI=a(()=>{"use strict";fe();fbe=E.open,mbe=E.closed});var TI=a(()=>{"use strict"});var PI=a(()=>{"use strict"});var hbe,bbe,xbe,ybe,II=a(()=>{"use strict";fe();hbe=E.open,bbe=E.closed,xbe=E.startingStyle,ybe=E.endingStyle});var vbe,_be,Sbe,Rbe,NI=a(()=>{"use strict";fe();vbe=E.open,_be=E.closed,Sbe=E.startingStyle,Rbe=E.endingStyle});var AI=a(()=>{"use strict";PI();CI();II();RI();kI();EI();TI();NI();nv();Kf()});function Rm(e=!1){let t=Sm.useContext(qG);if(!t&&!e)throw new Error(je(86));return t}var Sm,qG,iv=a(()=>{"use strict";"use client";Ft();Sm=c(I(),1),qG=Sm.createContext(void 0)});var Fi,MI,Cm,OI=a(()=>{"use strict";"use client";Fi=c(I(),1);Ge();so();No();un();MI=c(S(),1),Cm=function(t){let o=at(),[n,r]=Fi.useState(o),[i,s]=Fi.useState(),[l,d]=Fi.useState([]),p=n===void 0?o:n,f=Ye(()=>new Map),{messageIds:u}=vt(),m=q((g,x)=>{let y=f.current;x===void 0?y.delete(g):y.set(g,x),r(R=>{if(y.size===0)return R;let v;for(let _ of y.values()){if(_===R)return R;v===void 0&&(v=_)}return v})}),h=q(()=>{f.current.size===0&&r(o)}),b=Fi.useCallback(g=>{let x=g["aria-describedby"]?g["aria-describedby"].split(" "):[];return x.push(...u,...l),{...g,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[u,l]),w=Fi.useMemo(()=>({controlId:p,registerControlId:m,resetControlId:h,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,m,h,i,s,l,d,b]);return(0,MI.jsx)(bw.Provider,{value:w,children:t.children})}});var sv=a(()=>{"use strict";OI()});function DI(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:f}=uo(),u=km.useRef(null),m=km.useRef(null),h=km.useRef(!1),b=q(()=>{let _=m.current;if(_)return _.getValue?_.getValue():_.value});function w(_){return _.value===void 0?b():_.value}let g=q(()=>{let _=m.current;if(r.current=!0,!_){o(p.value);return}o(w(_))});function x(){let _=m.current;!_||!_.id||f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Fs(p,n),validate:g})}function y(_=m.current?.id){_&&f.current.fields.delete(_)}function R(_){if(h.current)return;h.current=!0;let C=w(_);d(k=>k.initialValue===C?k:{...k,initialValue:C})}z(()=>{let _=m.current;!_||!_.id||(s(i?void 0:_.name),f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Fs(p,n),validate:g}))},[f,b,n,i,s,g,p]),z(()=>{let _=f.current.fields;return()=>{let C=m.current?.id;C&&_.delete(C)}},[f]);let v=q((_,C)=>{if(!C){u.current===_&&(u.current=null,t(void 0,!0),y(),m.current=null,s(void 0),l.current=void 0);return}let k=m.current?.id,T=u.current;T&&T!==_&&t(void 0,!0),u.current=_,m.current=C,i||s(C.name),l.current=C.id,k&&k!==C.id&&y(k),R(C),x()});return[g,v]}var km,LI=a(()=>{"use strict";"use client";km=c(I(),1);ke();Ge();um();Gr()});var Ut,Em,YG,VI,FI=a(()=>{"use strict";"use client";Ut=c(I(),1);ke();Ge();So();Yo();iv();Gr();sv();Me();Fw();LI();Em=c(S(),1),YG=Ut.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=uo(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:f=r,name:u,disabled:m=!1,invalid:h,dirty:b,touched:w,actionsRef:g,style:x,...y}=t,R=Rm(!0)?.disabled,v=q(d||(()=>null)),_=R||m,[C,k]=Ut.useState(!1),[T,P]=Ut.useState(!1),[O,A]=Ut.useState(!1),[j,M]=Ut.useState(!1),V=Ut.useRef(void 0),N=b??T,D=w??C,X=Ut.useRef(N),B=Ut.useRef(void 0),[L,H]=Ut.useState(),Y=u??L;z(()=>{b!==void 0&&(X.current=b)},[b]);let $=q(Re=>{b===void 0&&(Re&&(X.current=!0),P(Re))}),Q=q(Re=>{w===void 0&&k(Re)}),F=q(()=>f==="onChange"||f==="onSubmit"&&i.current>0),W=Y&&Object.hasOwn(n,Y)?n[Y]:null,Z=!!(Array.isArray(W)?W.length:W),K=h===!0||Z,[me,oe]=Ut.useState({state:Ls,error:"",errors:[],value:null,initialValue:null}),be=!K&&(_?null:me.state.valid),ve=Ut.useMemo(()=>({disabled:_,touched:D,dirty:N,valid:be,filled:O,focused:j}),[_,D,N,be,O,j]),ce=uP({setValidityData:oe,validate:v,validityData:me,validationDebounceTime:p,invalid:K,markedDirtyRef:X,state:ve,shouldValidateOnChange:F,validationMode:f,registeredFieldIdRef:B}),[xe,ee]=DI({change:ce.change,commit:ce.commit,invalid:K,markedDirtyRef:X,name:u,setRegisteredFieldName:H,registeredFieldIdRef:B,setValidityData:oe,validityData:me});Ut.useImperativeHandle(g,()=>({validate:xe}),[xe]);let ge=Ut.useMemo(()=>({invalid:K,name:Y,validityData:me,setValidityData:oe,disabled:_,setTouched:Q,setDirty:$,setFilled:A,setFocused:M,focusOwnerRef:V,validationMode:f,shouldValidateOnChange:F,state:ve,registerFieldControl:ee,validation:ce}),[K,Y,me,_,Q,$,A,M,f,F,ve,ee,ce]),ae=se("div",t,{ref:o,state:ve,props:y,stateAttributesMapping:Dt});return(0,Em.jsx)(hw.Provider,{value:ge,children:ae})}),VI=Ut.forwardRef(function(t,o){return(0,Em.jsx)(Cm,{children:(0,Em.jsx)(YG,{...t,ref:o})})})});var md,HI,BI=a(()=>{"use strict";"use client";md=c(I(),1);So();Yo();Me();un();Hw();pm();HI=md.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=lt(!1),f=dm(),{labelId:u}=vt(),m={...p.state,disabled:p.disabled||f.disabled},h=md.useRef(null),b=fm({id:u??s,native:l});return se("label",t,{ref:[o,h],state:m,props:[b,d],stateAttributesMapping:Dt})})});var Bs,av,KG,jI,zI=a(()=>{"use strict";"use client";Bs=c(I(),1);ke();So();un();Yo();Gr();Me();No();_i();It();Pa();av=c(S(),1),KG={...Dt,...Io},jI=Bs.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=at(r),{validityData:f,state:u,name:m}=lt(!1),{setMessageIds:h}=vt(),{errors:b}=uo(),w=m&&Object.hasOwn(b,m)?b[m]:null,g=!!(Array.isArray(w)?w.length:w),x=typeof s=="string",y=!1;s===!0?y=!0:u.disabled?y=!1:x?y=!!f.state[s]:y=g||f.state.valid===!1;let{mounted:R,transitionStatus:v,setMounted:_}=or(y);z(()=>{if(!(!y||!p))return h(D=>D.concat(p)),()=>{h(D=>D.filter(X=>X!==p))}},[y,p,h]);let C=Bs.useRef(null),[k,T]=Bs.useState(null),[P,O]=Bs.useState(null),A=f.error;!x&&g?A=w:f.errors.length>1&&(A=f.errors);let j=A;Array.isArray(A)&&(j=A.length>1?(0,av.jsx)("ul",{children:A.map(D=>(0,av.jsx)("li",{children:D},D))}):A[0]);let M=Array.isArray(A)?JSON.stringify(A):A;y&&M!==P&&(O(M),T(j)),Po({open:y,ref:C,onComplete(){y||_(!1)}});let V={...u,transitionStatus:v},N=se("div",t,{ref:[o,C],state:V,props:[{id:p,children:y?j:k},d],stateAttributesMapping:KG,enabled:R});return R?N:null})});var UI,WI,$I=a(()=>{"use strict";"use client";UI=c(I(),1);ke();So();un();Yo();No();Me();pm();WI=UI.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=at(r),p=lt(!1),f=dm(),{setMessageIds:u}=vt(),m={...p.state,disabled:p.disabled||f.disabled};return z(()=>{if(d)return u(b=>b.concat(d)),()=>{u(b=>b.filter(w=>w!==d))}},[d,u]),se("p",t,{ref:o,state:m,props:[{id:d},l],stateAttributesMapping:Dt})})});var Tm,GI,qI=a(()=>{"use strict";"use client";Tm=c(I(),1);ke();Ge();ao();So();om();dd();Gr();un();pd();Yo();Me();ec();ut();ft();GI=Tm.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:f,autoFocus:u=!1,style:m,...h}=t,{state:b,name:w,disabled:g,setTouched:x,setDirty:y,validityData:R,setFilled:v,validationMode:_,validation:C}=lt(),{clearErrors:k,elementRef:T,submitCountRef:P}=uo(),O=g||d,A=w??s,j={...b,disabled:O},{labelId:M}=vt(),V=Di({id:i}),N=l!==void 0,D=l==null?void 0:String(l),X=q(()=>C.inputRef.current?.value);Oi(C.inputRef,V,D,X,!O,s),z(()=>{let $=D??C.inputRef.current?.value;$!==void 0&&v($!=="")},[D,f,C.inputRef,v]),gr(D,()=>{D!==void 0&&(k(A),y(D!==(R.initialValue??"")),C.change(D))});let B=Tm.useRef(null),L=oc(O,B),H=nt();return se("input",t,{ref:[o,B],state:j,props:[{id:V,disabled:O,name:A,ref:C.inputRef,"aria-labelledby":M,autoFocus:u,...N?{value:l}:{defaultValue:f},onChange($){let Q=$.currentTarget.value,F=ue(te.none,$.nativeEvent);p?.(Q,F),!N&&(y(Q!==(R.initialValue??"")),v(Q!==""),!$.nativeEvent.defaultPrevented&&!F.isCanceled&&(k(A),C.change(Q)))},onFocus(){L(!0)},onBlur($){if(x(!0),L(!1),_==="onBlur"){let Q=$.currentTarget.value;C.commit(Q),N&&queueMicrotask(()=>{let F=C.inputRef.current?.value;F!==void 0&&F!==Q&&F!==(R.initialValue??"")&&C.commit(F)})}},onKeyDown($){if($.currentTarget.tagName==="INPUT"&&$.key==="Enter"){x(!0);let Q=$.currentTarget.value,F=$.currentTarget.form;if(F&&F===T.current&&!$.defaultPrevented){let W=$.currentTarget,Z=P.current;H.start(0,()=>{P.current===Z&&C.commit(W.value)})}else C.commit(Q)}}},h,$=>C.getValidationProps(O,$)],stateAttributesMapping:Dt})})});var gd,YI,KI,XI=a(()=>{"use strict";"use client";gd=c(I(),1);So();um();Pa();YI=c(S(),1),KI=function(t){let{children:o}=t,{validityData:n,invalid:r}=lt(!1),i=gd.useMemo(()=>Fs(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=or(s),d=gd.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,YI.jsx)(gd.Fragment,{children:o(d)})}});var Pm,cv,ZI,JI=a(()=>{"use strict";"use client";Pm=c(I(),1);So();Yo();Me();pm();sv();cv=c(S(),1),ZI=Pm.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=lt(!1),f=p||s,u={...d,disabled:f},m=Pm.useMemo(()=>({disabled:f}),[f]),h=se("div",t,{ref:o,state:u,props:l,stateAttributesMapping:Dt});return(0,cv.jsx)(Cm,{children:(0,cv.jsx)(Ow.Provider,{value:m,children:h})})})});var _t={};yt(_t,{Control:()=>GI,Description:()=>WI,Error:()=>jI,Item:()=>ZI,Label:()=>HI,Root:()=>VI,Validity:()=>KI});var QI=a(()=>{"use strict";FI();BI();zI();$I();qI();XI();JI()});var e4=a(()=>{"use strict"});var t4=a(()=>{"use strict"});var oye,nye,o4=a(()=>{"use strict";It();oye=Pe.startingStyle,nye=Pe.endingStyle});var n4=a(()=>{"use strict"});var r4=a(()=>{"use strict"});var mn=a(()=>{"use strict";QI();e4();t4();o4();n4();gw();r4()});var i4=a(()=>{"use strict"});var s4=a(()=>{"use strict"});var a4=a(()=>{"use strict";i4();s4()});var c4=a(()=>{"use strict"});var l4,d4,hd,p4=a(()=>{"use strict";"use client";l4=c(I(),1);mn();d4=c(S(),1),hd=l4.forwardRef(function(t,o){return(0,d4.jsx)(_t.Control,{ref:o,...t})})});var u4=a(()=>{"use strict"});var Im=a(()=>{"use strict";p4();u4()});var lv,f4=a(()=>{"use strict";lv="data-composite-item-active"});function m4(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:m=nn}=e,[h,b]=js.useState(0),w=n!=null,g=js.useRef(null),x=To(g,d),y=js.useRef([]),R=js.useRef(!1),v=js.useRef(null),_=s??h,C=q((A,j=!1)=>{if(v.current=y.current[A]??null,(l??b)(A),j){let M=y.current[A];ew(g.current,M,i,o)}}),k=q(A=>{if(A.size===0)return;if(R.current){let N=y.current,D=N.indexOf(v.current);if(D===-1){let X=N[_];!X||zr(N,_,u)?C(rq(N,u)):v.current=X}else D!==_&&C(D);return}R.current=!0;let j=Array.from(A.keys()),M=j.find(N=>N?.hasAttribute(lv))??null,V=M?A.get(M)?.index??-1:-1;if(V!==-1)C(V);else if(zr(j,_,u)){let N=Pi(j,{disabledIndices:u});jr(j,N)||C(N)}ew(g.current,M,i,o)});z(()=>{if(u==null||s!=null||!R.current)return;let A=y.current;if(zr(A,_,u)){let j=Pi(A,{disabledIndices:u});jr(A,j)||C(j)}},[u,s,_,y,C]);let T=q((A,j,M)=>r?r(A,j,M,y):M),P=q(A=>{let j=A.key===zf||A.key===Uf;if(!Ja.has(A.key)||!p&&j||iq(A,m)||!g.current)return;let V=i==="rtl",N=V?Bf:jf,D=V?jf:Bf,X=o==="vertical"?Hf:N,B=o==="vertical"?Ff:D,L=Ke(A.nativeEvent);if(L!=null&&Qy(L)&&!vm(L)){let W=L.selectionStart,Z=L.selectionEnd,K=L.value;if(W==null||A.shiftKey||W!==Z||A.key!==B&&W<K.length||A.key!==X&&W>0)return}let H=_,Y=ks(y,u),$=Fa(y,u);n!=null&&(H=n({disabledIndices:u,elementsRef:y,event:A,highlightedIndex:_,loopFocus:t,maxIndex:$,minIndex:Y,onLoop:T,orientation:o,rtl:V}));let Q=o!=="vertical"&&A.key===N||o!=="horizontal"&&A.key===Hf,F=o!=="vertical"&&A.key===D||o!=="horizontal"&&A.key===Ff;p&&(A.key===zf?H=Y:A.key===Uf&&(H=$)),H===_&&(Q||F)&&(t&&H===$&&Q?(H=Y,r&&(H=r(A,_,H,y))):t&&H===Y&&F?(H=$,r&&(H=r(A,_,H,y))):H=Pi(y.current,{startingIndex:H,decrement:F,disabledIndices:u})),H!==_&&!jr(y.current,H)&&(f&&A.stopPropagation(),(w||j||Q||F)&&A.preventDefault(),C(H,!0),queueMicrotask(()=>{y.current[H]?.focus()}))});return{props:{ref:x,onFocus(A){let j=g.current,M=Ke(A.nativeEvent);!j||M==null||!Qy(M)||M.setSelectionRange(0,M.value.length)},onKeyDown:P},highlightedIndex:_,onHighlightedIndexChange:C,elementsRef:y,onMapChange:k,relayKeyboardEvent:P}}function rq(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||zr(e,n,t))){if(r.hasAttribute(lv))return n;o===-1&&(o=n)}}return Math.max(o,0)}function iq(e,t){for(let o of x2)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var js,g4=a(()=>{"use strict";"use client";js=c(I(),1);$w();Ge();gs();ke();bt();nd();f4();Wr()});function b4(e){let{render:t,className:o,style:n,refs:r=nn,props:i=nn,state:s=Ve,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:f,grid:u,loopFocus:m,onLoop:h,enableHomeAndEndKeys:b,onMapChange:w,stopEventPropagation:g=!0,rootRef:x,disabledIndices:y,modifierKeys:R,highlightItemOnHover:v=!1,tag:_="div",...C}=e,k=hr(),{props:T,highlightedIndex:P,onHighlightedIndexChange:O,elementsRef:A,onMapChange:j,relayKeyboardEvent:M}=m4({grid:u,loopFocus:m,onLoop:h,orientation:f,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:x,stopEventPropagation:g,enableHomeAndEndKeys:b,direction:k,disabledIndices:y,modifierKeys:R}),V=se(_,e,{state:s,ref:r,props:[T,...i,C],stateAttributesMapping:l}),N=h4.useMemo(()=>({highlightedIndex:P,onHighlightedIndexChange:O,highlightItemOnHover:v,relayKeyboardEvent:M}),[P,O,v,M]);return(0,dv.jsx)(Cx.Provider,{value:N,children:(0,dv.jsx)(bu,{elementsRef:A,onMapChange:D=>{w?.(D),j(D)},children:V})})}var h4,dv,x4=a(()=>{"use strict";"use client";h4=c(I(),1);bt();_x();g4();kx();Me();tc();dv=c(S(),1)});var y4=a(()=>{"use strict"});var w4=a(()=>{"use strict";y4()});var v4=a(()=>{"use strict"});var _4=a(()=>{"use strict";v4()});var S4=a(()=>{"use strict"});var R4=a(()=>{"use strict"});var Nye,Aye,Mye,Oye,C4=a(()=>{"use strict";fe();Nye=E.open,Aye=E.closed,Mye=E.startingStyle,Oye=E.endingStyle});var k4=a(()=>{"use strict"});var Lye,Vye,E4=a(()=>{"use strict";fe();Lye=Ne.popupOpen,Vye=Ne.pressed});var Hye,Bye,jye,zye,Uye,T4=a(()=>{"use strict";fe();Hye=E.open,Bye=E.closed,jye=E.anchorHidden,zye=E.side,Uye=E.align});var $ye,Gye,qye,Yye,P4=a(()=>{"use strict";fe();$ye=E.open,Gye=E.closed,qye=E.startingStyle,Yye=E.endingStyle});var Xye,Zye,Jye,Qye,ewe,twe,owe,I4=a(()=>{"use strict";fe();Xye=E.open,Zye=E.closed,Jye=E.startingStyle,Qye=E.endingStyle,ewe=E.anchorHidden,twe=E.side,owe=E.align});var rwe,iwe,swe,awe,N4=a(()=>{"use strict";fe();rwe=E.open,iwe=E.closed,swe=E.side,awe=E.align});var A4=a(()=>{"use strict"});var lwe,M4=a(()=>{"use strict";fe();lwe=Ne.popupOpen});var O4=a(()=>{"use strict";k4();C4();E4();S4();T4();P4();R4();I4();N4();A4();M4()});var D4=a(()=>{"use strict"});var L4=a(()=>{"use strict"});var V4=a(()=>{"use strict"});var F4=a(()=>{"use strict"});var H4=a(()=>{"use strict"});var B4=a(()=>{"use strict"});var j4=a(()=>{"use strict"});var z4=a(()=>{"use strict"});var U4=a(()=>{"use strict";D4();L4();V4();F4();H4();B4();j4();z4()});var W4=a(()=>{"use strict"});var $4=a(()=>{"use strict"});var G4=a(()=>{"use strict"});var q4=a(()=>{"use strict";W4();$4();G4();Li()});var Y4=a(()=>{"use strict"});var mwe,gwe,K4=a(()=>{"use strict";fe();mwe=Ne.popupOpen,gwe=Ne.pressed});var X4=a(()=>{"use strict"});var bwe,xwe,ywe,wwe,vwe,Z4=a(()=>{"use strict";fe();bwe=E.open,xwe=E.closed,ywe=E.anchorHidden,wwe=E.side,vwe=E.align});var J4=a(()=>{"use strict"});var Swe,Rwe,Cwe,kwe,Ewe,Twe,Q4=a(()=>{"use strict";fe();Swe=E.open,Rwe=E.closed,Cwe=E.startingStyle,kwe=E.endingStyle,Ewe=E.side,Twe=E.align});var Iwe,Nwe,Awe,Mwe,eN=a(()=>{"use strict";fe();Iwe=E.open,Nwe=E.closed,Awe=E.side,Mwe=E.align});var Dwe,Lwe,Vwe,Fwe,tN=a(()=>{"use strict";fe();Dwe=E.open,Lwe=E.closed,Vwe=E.startingStyle,Fwe=E.endingStyle});var oN=a(()=>{"use strict"});var nN=a(()=>{"use strict"});var rN=a(()=>{"use strict";Y4();K4();X4();Z4();J4();Q4();eN();tN();oN();nN()});var Nm,iN,sN,aN,cN=a(()=>{"use strict";"use client";Nm=c(I(),1),iN=c(er(),1);Ju();sN=c(S(),1),aN=Nm.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:f}=Zu({container:r,ref:o,componentProps:t,elementProps:d});return!f&&!p?null:(0,sN.jsxs)(Nm.Fragment,{children:[f,p&&iN.createPortal(n,p)]})})});var lN=a(()=>{"use strict"});var Uwe,dN=a(()=>{"use strict";fe();Uwe=Ne.popupOpen});var pN=a(()=>{"use strict"});var $we,Gwe,qwe,Ywe,Kwe,uN=a(()=>{"use strict";fe();$we=E.open,Gwe=E.closed,qwe=E.anchorHidden,Ywe=E.side,Kwe=E.align});var Zwe,Jwe,Qwe,eve,tve,ove,fN=a(()=>{"use strict";fe();Zwe=E.open,Jwe=E.closed,Qwe=E.startingStyle,eve=E.endingStyle,tve=E.side,ove=E.align});var rve,ive,sve,ave,mN=a(()=>{"use strict";fe();rve=E.open,ive=E.closed,sve=E.side,ave=E.align});var lve,dve,pve,uve,gN=a(()=>{"use strict";fe();lve=E.open,dve=E.closed,pve=E.startingStyle,uve=E.endingStyle});var hN=a(()=>{"use strict"});var bN=a(()=>{"use strict"});var xN=a(()=>{"use strict";lN();dN();pN();uN();fN();mN();gN();hN();bN()});var yN=a(()=>{"use strict"});var wN=a(()=>{"use strict"});var vN=a(()=>{"use strict"});var _N=a(()=>{"use strict"});var SN=a(()=>{"use strict"});var RN=a(()=>{"use strict"});var CN=a(()=>{"use strict";wN();yN();vN();_N();SN();RN()});var kN=a(()=>{"use strict"});var pv,EN,TN=a(()=>{"use strict";"use client";pv=c(I(),1),EN=pv.createContext(void 0)});var PN=a(()=>{"use strict"});var bve,xve,IN=a(()=>{"use strict";It();bve=Pe.startingStyle,xve=Pe.endingStyle});var NN=a(()=>{"use strict";PN();kN();IN()});var Fn,uv,rY,fv,AN=a(()=>{"use strict";"use client";Fn=c(I(),1);gu();ke();gs();Ge();No();Wr();nd();x4();So();dd();Yo();Fw();iv();Gr();un();ec();TN();uv=c(S(),1),rY=[Jy],fv=Fn.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:f,form:u,name:m,inputRef:h,id:b,style:w,...g}=t,{setTouched:x,setFocused:y,validationMode:R,name:v,disabled:_,state:C,validation:k,setDirty:T,setFilled:P,validityData:O}=lt(),{labelId:A}=vt(),{clearErrors:j,elementRef:M}=uo(),V=Rm(!0),N=_||i,D=v??m,X=at(b),[B,L]=xs({controlled:p,default:f,name:"RadioGroup",state:"value"}),[H,Y]=Fn.useState(!1),$=q((ae,Re)=>{d?.(ae,Re),!Re.isCanceled&&L(ae)}),Q=k.getInputControl,F=Fn.useMemo(()=>({get current(){return Q()}}),[Q]),W=Fn.useRef(null),Z=Fn.useRef(null),K=To(W,h),me=Fn.useRef(K),oe=q(ae=>{W.current===ae&&me.current===K||(me.current=K,K?.(ae))});z(()=>{oe(W.current)},[K,oe]);let be=q(ae=>{if(ae){if(!ae.disabled){Z.current||(Z.current=ae);let Re=W.current;(ae.checked||Re==null||Re.disabled)&&oe(ae)}return()=>{Z.current===ae&&(Z.current=null),W.current===ae&&oe(null)}}}),ve=q(()=>{let ae=M.current;if(!ae)return B??null;for(let Re of k.registeredInputs.keys())if(Re.checked&&Vw(Re,ae))return B??null;return null});Oi(F,X,B??null,ve,!N,m),gr(B,()=>{j(D),T(B!==O.initialValue),P(B!=null),k.change(B);let ae=Z.current;B==null&&ae&&!ae.disabled&&oe(ae)});let ce=A??V?.legendId,xe={...C,disabled:N??!1,required:l??!1,readOnly:s??!1},ee=Fn.useMemo(()=>({checkedValue:B,disabled:N,form:u,validation:k,name:D,readOnly:s,registerInputRef:be,required:l,setCheckedValue:$,setTouched:Y,touched:H}),[B,N,u,k,D,s,be,l,$,Y,H]),ge={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":N||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(Y(!1),x(!0),y(!1),R==="onBlur"&&k.commit(B))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&Y(!0)}};return(0,uv.jsx)(EN.Provider,{value:ee,children:(0,uv.jsx)(b4,{render:n,className:r,style:w,state:xe,props:[ge,g,ae=>k.getValidationProps(N??!1,ae)],refs:[o],stateAttributesMapping:Dt,enableHomeAndEndKeys:!1,modifierKeys:rY})})})});var MN=a(()=>{"use strict"});var mv=a(()=>{"use strict";AN();MN()});var ON,Am,bd,gv=a(()=>{"use strict";ON=c(S(),1),Am="base-ui-disable-scrollbar",bd={className:Am,getElement(e){return(0,ON.jsx)("style",{nonce:e,href:Am,precedence:"base-ui:low",children:`.${Am}{scrollbar-width:none}.${Am}::-webkit-scrollbar{display:none}`})}}});var DN=a(()=>{"use strict"});var LN=a(()=>{"use strict"});var VN=a(()=>{"use strict"});function ac(e,t){return Math.max(0,e-t)}function cc(e,t){if(t<=0)return 0;let o=Hs(e,0,t),n=o,r=t-o,i=n<=Xo,s=r<=Xo;return i&&s?n<=r?0:t:i?0:s?t:o}var Xo,Mm=a(()=>{"use strict";rv();Xo=1});var FN=a(()=>{"use strict"});var HN=a(()=>{"use strict"});var BN=a(()=>{"use strict"});var jN=a(()=>{"use strict"});var zN=a(()=>{"use strict"});var UN=a(()=>{"use strict"});var WN=a(()=>{"use strict";BN();LN();DN();FN();jN();HN();VN();zN();UN()});function dt(){let e=lc.useContext(hv);if(e===void 0)throw new Error(je(60));return e}function Om(){let e=lc.useContext(bv);if(e===void 0)throw new Error(je(61));return e}var lc,hv,bv,Ro=a(()=>{"use strict";"use client";Ft();lc=c(I(),1),hv=lc.createContext(void 0),bv=lc.createContext(void 0)});var $N,GN=a(()=>{"use strict";ld();Zf();$N={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Mi(t,n)!==""},hasNullItemLabel:(e,t)=>t?cT(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>$r(t,r,o)):$r(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function qN(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:f,disabled:u=!1,readOnly:m=!1,required:h=!1,modal:b=!0,actionsRef:w,inputRef:g,onOpenChangeComplete:x,items:y,multiple:R=!1,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C=pw,highlightItemOnHover:k=!0,children:T}=e,{clearErrors:P}=uo(),{setDirty:O,setTouched:A,setFocused:j,validityData:M,setFilled:V,name:N,disabled:D,validation:X,validationMode:B}=lt(),L=Di({id:t}),H=D||u,Y=N??d,[$,Q]=xs({controlled:o,default:R?n??nn:n,name:"Select",state:"value"}),[F,W]=xs({controlled:i,default:s,name:"Select",state:"open"}),Z=gt.useRef([]),K=gt.useRef([]),me=gt.useRef(null),oe=gt.useRef(null),be=gt.useRef(0),ve=gt.useRef(null),ce=gt.useRef([]),xe=gt.useRef(!1),ee=gt.useRef(null),ge=gt.useRef(null),ae=gt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Re=gt.useRef(!1),Xe=gt.useRef($),{openMethod:le,triggerProps:Ae}=L2(F),re=Ye(()=>new dn({id:L,labelId:void 0,modal:b,multiple:R,disabled:H,readOnly:m,required:h,highlightItemOnHover:k,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C,value:$,open:F,mounted:F,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Ve,triggerProps:Ve,itemRoot:{props:Ve,multiple:R,disabled:H,readOnly:m,isItemEqualToValue:C},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Le,setOpen:Le,handleScrollArrowVisibility:Le,onOpenChangeComplete:Le,listRef:Z,popupRef:me,scrollHandlerRef:oe,scrollArrowsMountedCountRef:be,valueRef:ve,valuesRef:ce,labelsRef:K,typingRef:xe,selectionRef:ae,firstItemTextRef:ee,selectedItemTextRef:ge,alignItemWithTriggerActiveRef:Re,initialValueRef:Xe},$N)).current,[Ie,it]=gt.useState(!1),{mounted:pt,transitionStatus:U,forceUnmount:J}=ef({open:F,ref:me,preventUnmountOnClose:Ie,setPreventUnmountOnClose:it,onUnmount(){re.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),Te=re.useState("activeIndex"),ie=re.useState("selectedIndex"),pe=re.useState("triggerElement"),Pt=re.useState("positionerElement"),ht=gm(le),tt=le??ht,Vt=gt.useMemo(()=>R?"":Mi($,_),[R,$,_]),jo=gt.useMemo(()=>R&&Array.isArray($)?$.map(He=>Mi(He,_)):Mi($,_),[R,$,_]),xi=Je(pe),Dr=q(()=>jo);Oi(xi,L,$,Dr,!H,d);let zo=R?Array.isArray($)&&$.length>0:$!=null&&Vt!=="";z(()=>{V(zo)},[zo,V]),z(function(){let xt=uw(ce.current,$,C,R);xt===null&&(ge.current=null),!F&&re.set("selectedIndex",xt)},[R,F,$,C,re]),gr($,()=>{P(Y),O(tT($,M.initialValue,C)),X.change($)});let Pn=q((He,xt)=>{let io=xt,Nn=my(io);l?.(He,io),!xt.isCanceled&&(He||it(Nn()),W(He),!He&&(xt.reason===te.focusOut||xt.reason===te.outsidePress)&&(A(!0),j(!1),B==="onBlur"&&X.commit($)))});gt.useImperativeHandle(w,()=>({unmount:J,close:()=>{re.state.open&&Pn(!1,ue(te.imperativeAction))}}),[J,Pn,re]);let tn=q((He,xt)=>{r?.(He,xt),!xt.isCanceled&&Q(He)}),In=q(He=>{let xt=ac(He.scrollHeight,He.clientHeight),io=cc(He.scrollTop,xt),Nn=io>0,An=io<xt;re.set("scrollUpArrowVisible",Nn),re.set("scrollDownArrowVisible",An)}),Mt=ky({open:F,onOpenChange:Pn,elements:{reference:pe,floating:Pt}}),on=Kl(Mt,{enabled:!H,event:"mousedown"}),Zn=As(Mt),Jn=Oy(Mt,{enabled:!H,listRef:Z,activeIndex:Te,selectedIndex:ie,disabledIndices:nn,onNavigate(He){He===null&&!F||re.set("activeIndex",He)},focusItemOnHover:k}),ms=Dy(Mt,{enabled:!H&&(F||!m&&!R),listRef:K,activeIndex:Te,selectedIndex:ie,disabledIndices:He=>vm(Z.current[He]),onMatch(He){F?re.set("activeIndex",He):tn(ce.current[He],ue(te.none))},onTyping(He){xe.current=He}}),We=gt.useMemo(()=>ot(ms.reference,Jn.reference,Zn.reference,on.reference,Ae),[on.reference,ms.reference,Jn.reference,Zn.reference,Ae]),ro=gt.useMemo(()=>ot(Ua,ms.floating,Jn.floating,Zn.floating),[ms.floating,Jn.floating,Zn.floating]),xo=Jn.item??Ve,Zt=gt.useMemo(()=>({props:xo,multiple:R,disabled:H,readOnly:m,isItemEqualToValue:C}),[xo,R,H,m,C]);re.useContextCallback("setValue",tn),re.useContextCallback("setOpen",Pn),re.useContextCallback("handleScrollArrowVisibility",In),re.useContextCallback("onOpenChangeComplete",x),Z2(()=>{re.update({popupProps:ro,triggerProps:We,itemRoot:Zt})}),re.useSyncedValues({id:L,modal:b,multiple:R,disabled:H,readOnly:m,required:h,highlightItemOnHover:k,value:$,open:F,mounted:pt,transitionStatus:U,popupProps:ro,triggerProps:We,itemRoot:Zt,items:y,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C,openMethod:tt});let Qn=To(g,X.inputRef),Eo=R?void 0:Y,Sa=gt.useMemo(()=>!R||!Array.isArray($)||!Y?null:$.map(He=>{let xt=Mi(He,_);return(0,dc.jsx)("input",{type:"hidden",form:p,name:Y,value:xt,disabled:H},xt)}),[R,$,p,Y,_,H]);return(0,dc.jsxs)(hv.Provider,{value:re,children:[(0,dc.jsx)(bv.Provider,{value:Mt,children:T}),(0,dc.jsx)("input",{...X.getValidationProps(H,{onFocus(){re.state.triggerElement?.focus({focusVisible:!0})},onChange(He){if(He.nativeEvent.defaultPrevented||H||m)return;let xt=He.currentTarget.value,io=ue(te.none,He.nativeEvent);function Nn(){if(R)return;let An=xt.toLowerCase(),yi=ce.current.findIndex(yl=>Mi(yl,_).toLowerCase()===An||fw(yl,v).toLowerCase()===An);yi===-1&&(yi=ce.current.findIndex((yl,ex)=>{let sC=K.current[ex];return sC!=null&&sC.toLowerCase()===An}));let Ra=ce.current[yi];Ra!=null&&tn(Ra,io)}re.set("forceMount",!0),queueMicrotask(Nn)}}),id:L&&Eo==null?`${L}-hidden-input`:void 0,form:p,name:Eo,autoComplete:f,value:Vt,disabled:H,required:h&&!(R&&zo),readOnly:m,ref:Qn,style:Y?Vu:La,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Sa]})}var gt,dc,YN=a(()=>{"use strict";"use client";gt=c(I(),1);Fu();gs();so();J2();jw();$w();gu();ke();Ge();Ci();Ga();bt();qo();Ro();So();dd();pd();py();GN();ut();ft();gy();Gr();Zf();ld();ec();sw();Mm();pn();wi();Ia();dc=c(S(),1)});var KN,XN,ZN=a(()=>{"use strict";"use client";KN=c(I(),1);Me();So();Yo();Hw();vw();Ro();XN=KN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=lt(),p=dt(),f=p.useState("triggerElement"),u=p.useState("id"),m=bT(u),h=fm({id:m,fallbackControlId:f?.id??u,setLabelId(b){let w=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",w)}});return se("div",t,{ref:o,state:d.state,props:[h,s],stateAttributesMapping:Dt})})});var D1e,L1e,JN,xv=a(()=>{"use strict";fe();D1e=Ne.popupOpen,L1e=Ne.pressed,JN="data-popup-side"});var pc,gY,hY,eA,tA=a(()=>{"use strict";"use client";pc=c(I(),1);jt();ao();Ci();Ro();So();om();un();fe();Yo();Me();hT();Wr();wi();Il();ut();ft();pd();vw();xv();gY=400,hY={...Uk,...Dt,popupSide:e=>e?{[JN]:e}:null,value:()=>null},eA=pc.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:f,validationMode:u,validation:m,state:h,disabled:b}=lt(),{labelId:w}=vt(),g=dt(),x=g.useState("readOnly"),y=g.useState("required"),R=g.useState("disabled"),v=b||R||s,_=g.useState("open"),C=g.useState("mounted"),k=g.useState("value"),T=g.useState("triggerProps"),P=g.useState("positionerElement"),O=g.useState("listElement"),A=g.useState("popupSide"),j=g.useState("id"),M=g.useState("labelId"),V=g.useState("hasSelectedValue"),N=C&&P?A:null,D=i??j,X=xT(w,M);Di({id:i});let B=Je(P),L=pc.useRef(null),H=oc(v,L),{getButtonProps:Y,buttonRef:$}=Wo({disabled:v,native:l}),Q=g.useStateSetter("triggerElement"),F=nt(),W=nt(),Z=nt();pc.useEffect(()=>{if(_)return Z.start(gY,()=>{g.context.selectionRef.current.allowUnselectedMouseUp=!0,g.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{Z.clear()};g.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},W.clear()},[_,g,W,Z]);let K=ot(T,{id:D,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?O?.id??Rs(P)?.id:void 0,"aria-labelledby":X,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:v?-1:0,onFocus(be){H(!0),_&&g.context.alignItemWithTriggerActiveRef.current&&g.context.setOpen(!1,ue(te.none,be.nativeEvent)),F.start(0,()=>{g.set("forceMount",!0)})},onBlur(be){de(P,be.relatedTarget)||(f(!0),H(!1),u==="onBlur"&&m.commit(k))},onMouseDown(be){if(_)return;let ve=_e(be.currentTarget);function ce(xe){if(!L.current)return;let ee=xe.target;de(L.current,ee)||de(B.current,ee)||gT(xe,L.current)||g.context.setOpen(!1,ue(te.cancelOpen,xe))}W.start(0,()=>{ve.addEventListener("mouseup",ce,{once:!0})})}},p,Y),me=m.getValidationProps(v,K);me.role="combobox";let oe={...h,open:_,disabled:v,value:k,readOnly:x,popupSide:N,placeholder:!V};return se("button",t,{ref:[o,L,$,Q],state:oe,stateAttributesMapping:hY,props:me})})});var oA,bY,nA,rA=a(()=>{"use strict";"use client";oA=c(I(),1);Me();Ro();Zf();bY={value:()=>null},nA=oA.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=dt(),f=p.useState("value"),u=p.useState("items"),m=p.useState("itemToStringLabel"),h=p.useState("hasSelectedValue"),b=!h&&s!=null&&i==null,w=p.useState("hasNullItemLabel",b),g={value:f,placeholder:!h},x=null;return typeof i=="function"?x=i(f):i!=null?x=i:b&&!w?x=s:Array.isArray(f)?x=lT(f,u,m):x=mw(f,u,m),se("span",t,{state:g,ref:[o,p.context.valueRef],props:[{children:x},d],stateAttributesMapping:bY})})});var iA,sA,aA=a(()=>{"use strict";"use client";iA=c(I(),1);Me();Ro();fe();sA=iA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:dt().useState("open")};return se("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:Oa})})});var cA,lA,dA,pA=a(()=>{"use strict";"use client";cA=c(I(),1);qo();Ro();lA=c(S(),1),dA=cA.forwardRef(function(t,o){let n=dt(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,lA.jsx)($l,{ref:o,...t}):null})});var uA,xY,fA,mA=a(()=>{"use strict";"use client";uA=c(I(),1);Ro();fe();It();Me();xY={...Dn,...Io},fA=uA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("open"),p=l.useState("mounted"),f=l.useState("transitionStatus");return se("div",t,{state:{open:d,transitionStatus:f},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:xY})})});function Hi(){let e=Dm.useContext(yv);if(!e)throw new Error(je(59));return e}var Dm,yv,uc=a(()=>{"use strict";"use client";Ft();Dm=c(I(),1),yv=Dm.createContext(void 0)});function fc(e,t){e&&Object.assign(e.style,t)}var Lm,Vm=a(()=>{"use strict";Lm={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var gn,xd,yY,gA,hA=a(()=>{"use strict";"use client";gn=c(I(),1);qf();ke();Ge();Ro();_x();Rw();uc();rw();Ps();Vm();ut();ft();ld();Cw();FT();xd=c(S(),1),yY={position:"fixed"},gA=gn.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:m,arrowPadding:h,sticky:b,disableAnchorTracking:w,alignItemWithTrigger:g=!0,collisionAvoidance:x=yE,style:y,...R}=t,v=dt(),_=Om(),C=v.useState("open"),k=v.useState("mounted"),T=v.useState("modal"),P=v.useState("value"),O=v.useState("openMethod"),A=v.useState("positionerElement"),j=v.useState("triggerElement"),M=v.useState("isItemEqualToValue"),V=v.useState("transitionStatus"),N=gn.useRef(null),D=gn.useRef(null),[X,B]=gn.useState(g),L=k&&X&&O!=="touch";!k&&X!==g&&B(g),gn.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>L),VT((L||T)&&C,O==="touch",A,j);let H=sm({anchor:n,floatingRootContext:_,positionMethod:s,mounted:k,side:l,sideOffset:p,align:d,alignOffset:f,arrowPadding:h,collisionBoundary:u,collisionPadding:m,sticky:b,disableAnchorTracking:w??L,collisionAvoidance:x,keepMounted:!0}),Y=L?"none":H.side,$=L?yY:H.positionerStyles,Q={open:C,side:Y,align:H.align,anchorHidden:H.anchorHidden};z(()=>{v.set("popupSide",H.side)},[v,H.side]);let F=v.useStateSetter("positionerElement"),W=cm(t,Q,{styles:$,transitionStatus:V,props:R,refs:[o,F],hidden:!k,inert:!C}),Z=gn.useRef(0),K=q(oe=>{if(v.context.valuesRef.current.length===0)return;let be=Z.current;Z.current=oe.size;let ve=ue(te.none);if(be!==0&&!v.state.multiple&&P!==null&&cd(v.context.valuesRef.current,P,M)===-1){let xe=v.context.initialValueRef.current,ge=xe!=null&&cd(v.context.valuesRef.current,xe,M)!==-1?xe:null;v.context.setValue(ge,ve),ge===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(be!==0&&v.state.multiple&&Array.isArray(P)){let ce=P.filter(xe=>cd(v.context.valuesRef.current,xe,M)!==-1);ce.length!==P.length&&(v.context.setValue(ce,ve),ce.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(C&&L){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};fc(A,ce),fc(v.context.popupRef.current,ce)}}),me=gn.useMemo(()=>({...H,side:Y,alignItemWithTriggerActive:L,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:N,scrollDownArrowRef:D}),[H,Y,L,B]);return(0,xd.jsx)(bu,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:K,children:(0,xd.jsxs)(yv.Provider,{value:me,children:[k&&T&&(0,xd.jsx)(Yf,{inert:Qa(!C),cutout:j}),W]})})})});var wv,vv=a(()=>{"use strict";wv="--transform-origin"});function xA(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Fm(e){return ac(e.scrollHeight,e.clientHeight)}function yA(e){return ed.getScale(e)}function yd(e,t,o){return e/o[t]}function Hm(e,t){return Hr({x:yd(e.x,"x",t),y:yd(e.y,"y",t),width:yd(e.width,"x",t),height:yd(e.height,"y",t)})}function vY(e){let{style:t}=e,o={};for(let[n,r]of wA)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of wA){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var hn,Bm,wY,vA,wA,_A=a(()=>{"use strict";"use client";hn=c(I(),1);Br();ar();sn();Ge();jt();ke();tr();rv();qo();Ro();fe();uc();gv();It();_i();Me();Vm();ut();ft();IP();nd();am();Mm();xI();tc();vv();Bm=c(S(),1),wY={...Dn,...Io},vA=hn.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=dt(),p=d.useState("multiple"),f=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),m=Om(),{side:h,align:b,alignItemWithTriggerActive:w,isPositioned:g,setControlledAlignItemWithTrigger:x}=Hi(),y=PP(!0)!=null,R=hr(),{nonce:v,disableStyleElements:_}=bI(),C=d.useState("id"),k=d.useState("open"),T=d.useState("openMethod"),P=d.useState("mounted"),O=d.useState("popupProps"),A=d.useState("transitionStatus"),j=d.useState("triggerElement"),M=d.useState("positionerElement"),V=d.useState("listElement"),N=hn.useRef(!1),D=hn.useRef(!1),X=hn.useRef({}),B=yo(),L=q(Q=>{if(!M||!d.context.popupRef.current||!D.current)return;let F=M.style.top==="0px",W=M.style.bottom==="0px";if(N.current||!w||!F&&!W){d.context.handleScrollArrowVisibility(Q);return}let Z=yA(M),K=yd(M.getBoundingClientRect().height,"y",Z),me=_e(M),oe=Fe(M),be=oe.getComputedStyle(M),ve=parseFloat(be.marginTop),ce=parseFloat(be.marginBottom),xe=xA(oe.getComputedStyle(d.context.popupRef.current)),ee=Math.min(me.documentElement.clientHeight-ve-ce,xe),ge=Q.scrollTop,ae=Fm(Q),Re=null,Xe=Ie=>{M.style.height=`${Ie}px`},le=F?ae-ge:ge,Ae=Math.min(K+le,ee);if(le<=Xo){let Ie=Hs(le,0,ee-K);Ie>0&&Xe(K+Ie),Q.scrollTop=F?ae:0,ee-(K+Ie)<=Xo&&(N.current=!0),d.context.handleScrollArrowVisibility(Q);return}if(ee-Ae>Xo)Re=F?1/0:0;else if(W&&ge<ae){let Ie=K+le-ee;Re=ge-(le-Ie)}let re=Math.ceil(Ae);if(re!==0&&Xe(re),Re!=null){let Ie=Hs(Re,0,Fm(Q));Math.abs(Q.scrollTop-Ie)>Xo&&(Q.scrollTop=Ie)}re>=ee-Xo&&(N.current=!0),d.context.handleScrollArrowVisibility(Q)});hn.useImperativeHandle(d.context.scrollHandlerRef,()=>L,[L]),Po({open:k,ref:d.context.popupRef,onComplete(){k&&d.context.onOpenChangeComplete(!0)}});let H={open:k,transitionStatus:A,side:h,align:b};z(()=>{!M||!d.context.popupRef.current||Object.keys(X.current).length||(X.current={top:M.style.top||"0",left:M.style.left||"0",right:M.style.right,height:M.style.height,bottom:M.style.bottom,minHeight:M.style.minHeight,maxHeight:M.style.maxHeight,marginTop:M.style.marginTop,marginBottom:M.style.marginBottom})},[d,M]),z(()=>{k||w||(D.current=!1,N.current=!1,fc(M,X.current))},[k,w,M]),z(()=>{let Q=d.context.popupRef.current;if(!k||!j||!M||!Q||w&&!g||d.state.transitionStatus==="ending")return;if(D.current=!0,Q.style.removeProperty(wv),!w){B.request(()=>d.context.handleScrollArrowVisibility(V||Q));return}let F=vY(Q);try{let W=d.context.selectedItemTextRef.current;W?.isConnected||(W=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let Z=d.context.valueRef.current,K=Fe(M),me=K.getComputedStyle(M),oe=K.getComputedStyle(Q),be=_e(j),ve=yA(j),ce=Hm(j.getBoundingClientRect(),ve),xe=Hm(M.getBoundingClientRect(),ve),ee=ce.height,ge=V||Q,ae=ge.scrollHeight,Re=parseFloat(oe.borderBottomWidth),Xe=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Ae=parseFloat(me.minHeight)||100,re=xA(oe),Ie=5,it=5,pt=20,U=be.documentElement.clientHeight-Xe-le,J=be.documentElement.clientWidth,Te=U-ce.bottom+ee,ie,pe=R==="rtl"?ce.right-xe.width:ce.left,Pt=0;if(W&&Z){let Mt=Hm(Z.getBoundingClientRect(),ve);ie=Hm(W.getBoundingClientRect(),ve),pe=xe.left+(R==="rtl"?Mt.right-ie.right:Mt.left-ie.left);let on=Mt.top-ce.top+Mt.height/2;Pt=ie.top-xe.top+ie.height/2-on}let ht=Te+Pt+le+Re,tt=Math.min(U,ht),Vt=U-Xe-le,jo=ht-tt,xi=J-it;M.style.left=`${Hs(pe,Ie,xi-xe.width)}px`,M.style.height=`${tt}px`,M.style.maxHeight="none",M.style.marginTop=`${Xe}px`,M.style.marginBottom=`${le}px`,Q.style.height="100%";let Dr=Fm(ge),zo=jo>=Dr-Xo;zo&&(tt=Math.min(U,xe.height)-(jo-Dr));let Pn=ce.top<pt||ce.bottom>U-pt||Math.ceil(tt)+Xo<Math.min(ae,Ae),tn=(K.visualViewport?.scale??1)!==1&&Qe.engine.webkit;if(Pn||tn){fc(M,X.current),x(!1);return}let In=Math.max(Ae,tt);if(zo){let Mt=Math.max(0,U-ht);M.style.top=xe.height>=Vt?"0":`${Mt}px`,M.style.height=`${tt}px`,ge.scrollTop=Fm(ge)}else M.style.bottom="0",ge.scrollTop=jo;if(ie){let Mt=xe.top,on=xe.height,Zn=ie.top+ie.height/2,Jn=Hs(on>0?(Zn-Mt)/on*100:50,0,100);Q.style.setProperty(wv,`50% ${Jn}%`)}(In===U||tt>=re)&&(N.current=!0),d.context.handleScrollArrowVisibility(ge),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{F()}},[d,k,M,j,w,x,B,V,u,R,g]),hn.useEffect(()=>{if(!w||!M||!k)return;let Q=Fe(M);function F(W){d.context.setOpen(!1,ue(te.windowResize,W))}return Se(Q,"resize",F)},[d,w,M,k]);let Y={...V?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":f||void 0,id:`${C}-list`},onKeyDown(Q){y&&Ja.has(Q.key)&&Q.stopPropagation()},onScroll(Q){V||L(Q.currentTarget)},...w&&{style:V?{height:"100%"}:Lm},className:!V&&w?bd.className:void 0},$=se("div",t,{ref:[o,d.context.popupRef],state:H,stateAttributesMapping:wY,props:[O,Y,rc(A),l]});return(0,Bm.jsxs)(hn.Fragment,{children:[!_&&bd.getElement(v),(0,Bm.jsx)(ql,{context:m,modal:!1,disabled:!P,openInteractionType:T,returnFocus:s,restoreFocus:!0,children:$})]})});wA=[["transform","none"],["scale","1"],["translate","0 0"]]});var SA,RA,CA=a(()=>{"use strict";"use client";SA=c(I(),1);Ro();uc();Me();gv();Vm();RA=SA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:f}=Hi(),u=l.useState("hasScrollArrows"),m=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(g){l.context.scrollHandlerRef.current?.(g.currentTarget)},...f&&{style:Lm},className:u&&m!=="touch"?bd.className:void 0},w=l.useStateSetter("listElement");return se("div",t,{ref:[o,w],props:[b,s]})})});function zm(){let e=jm.useContext(_v);if(!e)throw new Error(je(57));return e}var jm,_v,Um=a(()=>{"use strict";"use client";Ft();jm=c(I(),1),_v=jm.createContext(void 0)});var Hn,kA,EA,TA=a(()=>{"use strict";"use client";Hn=c(I(),1);ke();Ro();ak();Me();Um();Il();ut();ft();ld();an();kA=c(S(),1),EA=Hn.memo(Hn.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...f}=t,u=Hn.useRef(null),m=sk({guess:!0,label:l,textRef:u}),h=dt(),{props:b,multiple:w,disabled:g,readOnly:x,isItemEqualToValue:y}=h.useState("itemRoot"),R=g||d,v=h.useState("isActive",m.index),_=h.useState("open"),C=h.useState("isSelected",s),k=h.useState("isSelectedByFocus",m.index),T=m.index,P=Hn.useRef(null);z(()=>{let H=h.context.valuesRef.current;return H[T]=s,()=>{delete H[T]}},[T,s,h]),z(()=>{let H=h.state.value,Y=h.state.selectedIndex,$=Y,Q;w&&Array.isArray(H)?($=oT(T,s,h.context.valuesRef.current,H,y,Y),Q=$===T,T===Y&&!Q&&(h.context.selectedItemTextRef.current=null)):(Q=H!==void 0&&$r(s,H,y),Q&&($=T)),h.set("selectedIndex",$),Q&&u.current&&(h.context.selectedItemTextRef.current=u.current)},[T,w,y,h,s]);let O=Hn.useRef("mouse"),A=Hn.useRef(!1),{getButtonProps:j,buttonRef:M}=Wo({disabled:R,focusableWhenDisabled:!0,native:p,composite:!0}),V={disabled:R,selected:C,highlighted:v};function N(H){if(g||x)return;let Y=h.state.value;if(w){let $=Array.isArray(Y)?Y:[],Q=C?nT($,s,y):[...$,s];h.context.setValue(Q,ue(te.itemPress,H))}else h.context.setValue(s,ue(te.itemPress,H)),h.context.setOpen(!1,ue(te.itemPress,H))}function D(){h.context.selectionRef.current.dragY=0}let X={role:"option","aria-selected":C,tabIndex:_&&v?0:-1,onKeyDown(H){h.set("activeIndex",T),H.key===" "&&h.context.typingRef.current&&H.preventDefault()},onClick(H){let Y=O.current!=="touch",$=H.nativeEvent.pointerType,Q=Y&&cr(H.nativeEvent)&&($!==void 0||v),F=Y&&!Q&&!A.current;A.current=!1,!(R||F)&&N(H.nativeEvent)},onPointerEnter(H){O.current=H.pointerType},onPointerMove(H){if(H.pointerType==="mouse"&&H.buttons===1){let Y=h.context.selectionRef.current;Y.dragY+=H.movementY,Y.dragY**2>=64&&(Y.allowUnselectedMouseUp=!0)}},onPointerDown(H){O.current=H.pointerType,A.current=!0,D()},onMouseUp(){if(D(),R||O.current==="touch"||A.current)return;let H=!h.context.selectionRef.current.allowSelectedMouseUp&&C,Y=!h.context.selectionRef.current.allowUnselectedMouseUp&&!C;H||Y||(A.current=!0,P.current?.click(),A.current=!1)}},B=se("div",t,{ref:[M,o,m.ref,P],state:V,props:[b,X,f,j]}),L=Hn.useMemo(()=>({selected:C,index:T,textRef:u,selectedByFocus:k}),[C,T,u,k]);return(0,kA.jsx)(_v.Provider,{value:L,children:B})}))});var PA,IA,NA,AA=a(()=>{"use strict";"use client";PA=c(I(),1);Um();_P();IA=c(S(),1),NA=PA.forwardRef(function(t,o){let{selected:n}=zm();return t.keepMounted||n?(0,IA.jsx)(vP,{...t,selected:n,ref:o}):null})});var mc,MA,OA=a(()=>{"use strict";"use client";mc=c(I(),1);Ro();Um();Me();MA=mc.memo(mc.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=zm(),s=dt(),{render:l,className:d,style:p,...f}=t,u=mc.useCallback(h=>{h&&(n===0&&(s.context.firstItemTextRef.current=h),i&&(s.context.selectedItemTextRef.current=h))},[s,n,i]);return se("div",t,{ref:[u,o,r],props:f})}))});var DA,LA,VA=a(()=>{"use strict";"use client";DA=c(I(),1);uc();Ro();fe();Me();LA=DA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),{side:d,align:p,arrowRef:f,arrowStyles:u,arrowUncentered:m,alignItemWithTriggerActive:h}=Hi(),w={open:l.useState("open"),side:d,align:p,uncentered:m},g=se("div",t,{state:w,ref:[f,o],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:Da});return h?null:g})});function _Y(e,t,o,n,r,i){if(t){let f=0,u=o+r-Xo;for(let b=0;b<e.length;b+=1){let w=e[b];if(w&&w.offsetTop>=u){f=b;break}}let m=Math.max(0,f-1),h=e[m];return m<f&&h?cc(h.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+Xo;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>l){s=Math.max(0,f-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?cc(p.offsetTop+p.offsetHeight-n+r,i):i}var FA,Wm,Sv=a(()=>{"use strict";"use client";FA=c(I(),1);ao();ke();Ro();uc();Pa();_i();Me();It();Mm();Wm=FA.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",f=dt(),{side:u,scrollDownArrowRef:m,scrollUpArrowRef:h}=Hi(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",w=f.useState(b),g=f.useState("openMethod"),x=w&&g!=="touch",y=nt(),R=p?h:m,{mounted:v,transitionStatus:_,setMounted:C}=or(x);z(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),Po({open:x,ref:R,onComplete(){x||C(!1)}});let P=se("div",t,{ref:[o,R],state:{direction:s,visible:x,side:u,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(A){if(A.movementX===0&&A.movementY===0||y.isStarted())return;f.set("activeIndex",null);function j(){let M=f.state.listElement??f.context.popupRef.current;if(!M)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(M);let V=ac(M.scrollHeight,M.clientHeight),N=cc(M.scrollTop,V),D=N===(p?0:V),X=f.context.listRef.current;if(N!==M.scrollTop&&(M.scrollTop=N),D){y.clear();return}if(X.length>0){let B=R.current?.offsetHeight||0;M.scrollTop=_Y(X,p,N,M.clientHeight,B,V)}y.start(40,j)}y.start(40,j)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:Io});return v||l?P:null})});var HA,BA,jA,zA=a(()=>{"use strict";"use client";HA=c(I(),1);Sv();BA=c(S(),1),jA=HA.forwardRef(function(t,o){return(0,BA.jsx)(Wm,{...t,ref:o,direction:"down"})})});var UA,WA,$A,GA=a(()=>{"use strict";"use client";UA=c(I(),1);Sv();WA=c(S(),1),$A=UA.forwardRef(function(t,o){return(0,WA.jsx)(Wm,{...t,ref:o,direction:"up"})})});function qA(){let e=$m.useContext(Rv);if(e===void 0)throw new Error(je(56));return e}var $m,Rv,Cv=a(()=>{"use strict";"use client";Ft();$m=c(I(),1),Rv=$m.createContext(void 0)});var gc,YA,KA,XA=a(()=>{"use strict";"use client";gc=c(I(),1);Cv();Me();YA=c(S(),1),KA=gc.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=gc.useState(),p=gc.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),f=se("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,YA.jsx)(Rv.Provider,{value:p,children:f})})});var ZA,JA,QA=a(()=>{"use strict";"use client";ZA=c(I(),1);ke();No();Cv();Me();JA=ZA.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=qA(),p=at(s);return z(()=>(d(p),()=>{d(u=>u===p?void 0:u)}),[p,d]),se("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var eM,tM=a(()=>{"use strict";"use client";jT();eM=BT});var ze={};yt(ze,{Arrow:()=>LA,Backdrop:()=>fA,Group:()=>KA,GroupLabel:()=>JA,Icon:()=>sA,Item:()=>EA,ItemIndicator:()=>NA,ItemText:()=>MA,Label:()=>XN,List:()=>RA,Popup:()=>vA,Portal:()=>dA,Positioner:()=>gA,Root:()=>qN,ScrollDownArrow:()=>jA,ScrollUpArrow:()=>$A,Separator:()=>eM,Trigger:()=>eA,Value:()=>nA});var oM=a(()=>{"use strict";YN();ZN();tA();rA();aA();pA();mA();hA();_A();CA();TA();AA();OA();VA();zA();GA();XA();QA();tM()});var nM=a(()=>{"use strict"});var ASe,rM=a(()=>{"use strict";fe();ASe=Ne.popupOpen});var OSe,DSe,LSe,VSe,iM=a(()=>{"use strict";fe();OSe=E.open,DSe=E.closed,LSe=E.startingStyle,VSe=E.endingStyle});var HSe,BSe,jSe,zSe,USe,sM=a(()=>{"use strict";fe();HSe=E.open,BSe=E.closed,jSe=E.anchorHidden,zSe=E.side,USe=E.align});var $Se,GSe,qSe,YSe,KSe,XSe,aM=a(()=>{"use strict";fe();$Se=E.open,GSe=E.closed,qSe=E.startingStyle,YSe=E.endingStyle,KSe=E.side,XSe=E.align});var cM=a(()=>{"use strict"});var JSe,QSe,lM=a(()=>{"use strict";It();JSe=Pe.startingStyle,QSe=Pe.endingStyle});var tRe,oRe,nRe,rRe,dM=a(()=>{"use strict";fe();tRe=E.open,oRe=E.closed,nRe=E.side,rRe=E.align});var sRe,aRe,cRe,pM=a(()=>{"use strict";fe();sRe=E.startingStyle,aRe=E.endingStyle,cRe=E.side});var dRe,pRe,uRe,uM=a(()=>{"use strict";fe();dRe=E.startingStyle,pRe=E.endingStyle,uRe=E.side});var mo=a(()=>{"use strict";oM();xv();nM();rM();iM();vv();sM();aM();cM();lM();dM();pM();uM();Li()});var fM=a(()=>{"use strict";Li()});var mM=a(()=>{"use strict"});var gM=a(()=>{"use strict"});var hM=a(()=>{"use strict"});var bM=a(()=>{"use strict"});var xM=a(()=>{"use strict"});var yM=a(()=>{"use strict"});var wM=a(()=>{"use strict"});var vM=a(()=>{"use strict";gM();hM();bM();xM();yM();mM();wM()});function _M(){let e=Gm.useContext(kv);if(e===void 0)throw new Error(je(63));return e}var Gm,kv,Ev=a(()=>{"use strict";"use client";Ft();Gm=c(I(),1),kv=Gm.createContext(void 0)});var SM,RM,Tv=a(()=>{"use strict";SM="data-checked",RM="data-unchecked"});var qm,Pv=a(()=>{"use strict";Yo();Tv();qm={...Dt,checked(e){return e?{[SM]:""}:{[RM]:""}}}});var zs,wd,kM,EM=a(()=>{"use strict";"use client";zs=c(I(),1);gu();gs();ke();Fu();bt();Me();No();Il();Ev();Pv();Ex();So();om();dd();Gr();un();sP();pd();ut();ft();ec();wd=c(S(),1),kM=zs.forwardRef(function(t,o){let{checked:n,className:r,defaultChecked:i,"aria-labelledby":s,form:l,id:d,inputRef:p,name:f,nativeButton:u=!1,onCheckedChange:m,readOnly:h=!1,required:b=!1,disabled:w=!1,render:g,uncheckedValue:x,value:y,style:R,...v}=t,{clearErrors:_}=uo(),{state:C,setTouched:k,setDirty:T,validityData:P,setFilled:O,validationMode:A,disabled:j,name:M,validation:V}=lt(),{labelId:N}=vt(),D=j||w,X=M??f,B=zs.useRef(null),L=To(B,p,V.inputRef),H=zs.useRef(null),Y=oc(D,H),$=at(),Q=Di({id:d}),F=u?void 0:Q,[W,Z]=xs({controlled:n,default:!!i,name:"Switch",state:"checked"});Oi(H,$,W,void 0,!D,f),z(()=>{O(W)},[W,O]),gr(W,()=>{_(X),T(W!==P.initialValue),V.change(W)});let{getButtonProps:K,buttonRef:me}=Wo({disabled:D,native:u}),oe=iP(s,N,B,!u,F,v["aria-label"]),be={id:u?Q:$,role:"switch","aria-checked":W,"aria-readonly":h||void 0,"aria-required":b||void 0,"aria-labelledby":oe,onFocus(){Y(!0)},onBlur(){let ee=B.current;!ee||D||(k(!0),Y(!1),A==="onBlur"&&V.commit(ee.checked))},onClick(ee){if(h||D)return;ee.preventDefault();let ge=B.current;ge&&Na(ge,ee)}},ve={...V.getValidationProps(D),checked:W,disabled:D,form:l,id:F,name:X,required:b,style:X?Vu:La,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:L,onChange(ee){if(ee.nativeEvent.defaultPrevented)return;if(h){ee.preventDefault();return}let ge=ee.currentTarget.checked,ae=ue(te.none,ee.nativeEvent);m?.(ge,ae),!ae.isCanceled&&Z(ge)},onClick(ee){ee.stopPropagation()},onFocus(){H.current?.focus()},...y!==void 0?{value:y}:Ve},ce=zs.useMemo(()=>({...C,checked:W,disabled:D,readOnly:h,required:b}),[C,W,D,h,b]),xe=se("span",t,{state:ce,ref:[o,H,me],props:[be,v,K,ee=>V.getValidationProps(D,ee)],stateAttributesMapping:qm});return(0,wd.jsxs)(kv.Provider,{value:ce,children:[xe,!W&&X&&x!==void 0&&(0,wd.jsx)("input",{type:"hidden",form:l,name:X,value:x,disabled:D}),(0,wd.jsx)("input",{...ve,suppressHydrationWarning:!0})]})})});var TM,PM,IM=a(()=>{"use strict";"use client";TM=c(I(),1);Ev();Me();Pv();PM=TM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=_M();return se("span",t,{state:l,ref:o,stateAttributesMapping:qm,props:s})})});var vd={};yt(vd,{Root:()=>kM,Thumb:()=>PM});var NM=a(()=>{"use strict";EM();IM()});var AM=a(()=>{"use strict"});var Iv=a(()=>{"use strict";NM();Tv();AM()});var MM=a(()=>{"use strict"});var OM=a(()=>{"use strict"});var XRe,ZRe,DM=a(()=>{"use strict";It();XRe=Pe.startingStyle,ZRe=Pe.endingStyle});var LM=a(()=>{"use strict"});var VM=a(()=>{"use strict"});var FM=a(()=>{"use strict"});var HM=a(()=>{"use strict"});var BM=a(()=>{"use strict";LM();MM();VM();OM();FM();DM();HM()});var jM=a(()=>{"use strict"});var zM=a(()=>{"use strict"});var eCe,tCe,UM=a(()=>{"use strict";It();eCe=Pe.startingStyle,tCe=Pe.endingStyle});var WM=a(()=>{"use strict"});var $M=a(()=>{"use strict"});var GM=a(()=>{"use strict"});var qM=a(()=>{"use strict"});var YM=a(()=>{"use strict"});var KM=a(()=>{"use strict"});var XM=a(()=>{"use strict"});var ZM=a(()=>{"use strict"});var nCe,rCe,iCe,JM=a(()=>{"use strict";fe();nCe=E.anchorHidden,rCe=E.side,iCe=E.align});var aCe,cCe,QM=a(()=>{"use strict";fe();aCe=E.side,cCe=E.align});var e6=a(()=>{"use strict";WM();jM();$M();zM();UM();GM();qM();YM();KM();XM();ZM();JM();QM()});var t6=a(()=>{"use strict"});var o6=a(()=>{"use strict";t6()});var n6=a(()=>{"use strict"});var r6=a(()=>{"use strict";n6()});var i6=a(()=>{"use strict"});var s6=a(()=>{"use strict"});var a6=a(()=>{"use strict"});var c6=a(()=>{"use strict"});var l6=a(()=>{"use strict"});var d6=a(()=>{"use strict"});var p6=a(()=>{"use strict"});var u6=a(()=>{"use strict";i6();s6();a6();c6();l6();d6();p6()});function bn(e){let t=Ym.useContext(Nv);if(t===void 0&&!e)throw new Error(je(72));return t}var Ym,Nv,Bi=a(()=>{"use strict";"use client";Ft();Ym=c(I(),1),Nv=Ym.createContext(void 0)});function g6(){let e=new ur,t=new Za(Object.freeze(h6(void 0,e)),Object.freeze(b6(e)),m6);return Object.assign(t,{setOpen:Le,cancelPendingOpen:Le})}function h6(e,t,o,n=!1){return{...hf(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function b6(e){return{popupRef:f6.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var f6,m6,Km,Av=a(()=>{"use strict";f6=c(I(),1);Ga();bt();ut();ft();Ky();pn();m6={...bf,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Km=class extends dn{constructor(t,o,n){let r=new ur;super(h6(t,r,o,n),b6(r),m6)}setOpen=(t,o)=>{BE(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ue(te.triggerPress,t))}}});function hK({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=As(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=ly(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=hc.useMemo(()=>ot(i.reference,r.reference),[i.reference,r.reference]);return af(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Ve}),null}var hc,_d,x6,y6=a(()=>{"use strict";"use client";hc=c(I(),1);$a();bt();ke();Bi();qo();ut();pn();wi();Av();ft();_d=c(S(),1),x6=Jl(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:f,triggerId:u,defaultTriggerId:m=null,children:h}=t,b=tf((A,j)=>new Km({open:n,openProp:r,activeTriggerId:m,triggerIdProp:u},A,j));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",u),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let w=b.useState("open"),g=!o&&w,x=b.useState("activeTriggerId"),y=b.useState("mounted"),R=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),rf(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:_}=sf(g,b),C=b.useState("isInstantPhase"),k=b.useState("instantType"),T=b.useState("lastOpenChangeReason"),P=hc.useRef(null);z(()=>{w&&o&&b.setOpen(!1,ue(te.disabled))},[w,o,b]),z(()=>{_==="ending"&&T===te.none||_!=="ending"&&C?(k!=="delay"&&(P.current=k),b.set("instantType","delay")):P.current!==null&&(b.set("instantType",P.current),P.current=null)},[_,C,T,k,b]),z(()=>{g&&x==null&&b.set("payload",void 0)},[b,x,g]),hc.useImperativeHandle(l,()=>({unmount:v,close:()=>b.setOpen(!1,ue(te.imperativeAction))}),[v,b]);let O=g||y||!o&&s!=="none";return(0,_d.jsxs)(Nv.Provider,{value:b,children:[f&&(0,_d.jsx)(of,{handle:f,store:b}),O&&(0,_d.jsx)(hK,{store:b,disabled:o,trackCursorAxis:s}),typeof h=="function"?h({payload:R}):h]})})});function w6(){return Xm.useContext(Mv)}var Xm,Mv,Ov=a(()=>{"use strict";"use client";Xm=c(I(),1),Mv=Xm.createContext(void 0)});function _6(e){let t=Ke(e);return Ee(t)?t:null}var Zm,v6,S6,R6=a(()=>{"use strict";"use client";Ft();Zm=c(I(),1);ct();$a();ao();Ci();Bi();fe();Me();pn();No();Ov();qo();vo();an();ut();ft();vf();Ll();Ou();v6="data-base-ui-tooltip-trigger";S6=df(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:f=!0,closeDelay:u,id:m,...h}=t,b=bn(!0),g=xf(s)??b;if(!g)throw new Error(je(82));let x=at(m),y=g.useState("isTriggerActive",x),R=g.useState("isOpenedByTrigger",x),v=g.useState("floatingRootContext"),_=Zm.useRef(null),C=u??0,{registerTrigger:k,isMountedByThisTrigger:T}=nf(x,_,g,{payload:l,closeOnClick:f,closeDelay:C}),P=w6(),{activeIdRef:O,delayRef:A,isInstantPhase:j,hasProvider:M}=Xx(v,{open:R}),V=Ka(v);g.useSyncedValue("isInstantPhase",j);let N=g.useState("disabled"),D=d??N,X=Je(D),B=g.useState("trackCursorAxis"),L=g.useState("disableHoverablePopup"),H=Zm.useRef(!1),Y=nt(),$=Zm.useRef(void 0);function Q(){return M&&O.current!=null?0:p??P??600}function F(ce){let xe=_.current;if(!xe||!ce)return!1;let ee=On(ce,`[${v6}]`);return ee!==null&&ee!==xe&&de(xe,ee)}function W(ce){let xe=F(ce);return H.current=xe,xe&&(V.openChangeTimeout.clear(),V.restTimeout.clear(),V.restTimeoutPending=!1,Y.clear()),xe}let Z=Ay(v,{enabled:!D,mouseOnly:!0,move:!1,handleClose:!L&&B!=="both"?Ly():null,restMs:Q,delay(){return u==null&&M?{close:Ln(A.current,"close")}:{close:C}},triggerElementRef:_,isActiveTrigger:y,isClosing:()=>g.select("transitionStatus")==="ending",shouldOpen(){return!H.current}}),K=Ty(v,{enabled:!D}).reference,me=ce=>{let xe=H.current,ee=_6(ce),ge=W(ee),ae=_.current,Re=ae&&ee&&de(ae,ee);if(ge&&g.select("open")&&g.select("lastOpenChangeReason")===te.triggerHover){g.setOpen(!1,ue(te.triggerHover,ce));return}if(xe&&!ge&&Re&&!X.current&&!g.select("open")&&ae&&$o($.current)){let Xe=()=>{!H.current&&!X.current&&!g.select("open")&&g.setOpen(!0,ue(te.triggerHover,ce,ae))},le=Q();le===0?(Y.clear(),Xe()):Y.start(le,Xe)}},oe=g.useState("appliedTriggerProps",T||B!=="none");return se("button",t,{state:{open:R},ref:[o,k,_],props:[Z,K,oe,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){F(_6(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){H.current=!1,Y.clear(),$.current=void 0},onPointerEnter(ce){$.current=ce.pointerType},onPointerDown(ce){$.current=ce.pointerType,g.set("closeOnClick",f),f&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},onClick(ce){f&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},id:x,[Ol]:D?"":void 0,[v6]:D?void 0:""},h],stateAttributesMapping:Oa})})});function C6(){let e=Jm.useContext(Dv);if(e===void 0)throw new Error(je(70));return e}var Jm,Dv,Lv=a(()=>{"use strict";"use client";Ft();Jm=c(I(),1),Dv=Jm.createContext(void 0)});var k6,Vv,E6,T6=a(()=>{"use strict";"use client";k6=c(I(),1);Bi();Lv();cN();Vv=c(S(),1),E6=k6.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return bn().useState("mounted")||n?(0,Vv.jsx)(Dv.Provider,{value:n,children:(0,Vv.jsx)(aN,{ref:o,...r})}):null})});function bc(){let e=Qm.useContext(Fv);if(e===void 0)throw new Error(je(71));return e}var Qm,Fv,Sd=a(()=>{"use strict";"use client";Ft();Qm=c(I(),1),Fv=Qm.createContext(void 0)});var eg,P6,I6,N6=a(()=>{"use strict";"use client";eg=c(I(),1);Bi();Sd();Rw();Lv();Ps();Cw();P6=c(S(),1),I6=eg.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:m=5,arrowPadding:h=5,sticky:b=!1,disableAnchorTracking:w=!1,collisionAvoidance:g=wE,style:x,...y}=t,R=bn(),v=C6(),_=R.useState("open"),C=R.useState("mounted"),k=R.useState("trackCursorAxis"),T=R.useState("disableHoverablePopup"),P=R.useState("floatingRootContext"),O=R.useState("instantType"),A=R.useState("transitionStatus"),j=R.useState("adaptiveOrigin"),M=sm({anchor:i,positionMethod:s,floatingRootContext:P,mounted:C,side:l,sideOffset:p,align:d,alignOffset:f,collisionBoundary:u,collisionPadding:m,sticky:b,arrowPadding:h,disableAnchorTracking:w,keepMounted:v,collisionAvoidance:g,adaptiveOrigin:j}),V=eg.useMemo(()=>({open:_,side:M.side,align:M.align,anchorHidden:M.anchorHidden,instant:k!=="none"?"tracking-cursor":O}),[_,M.side,M.align,M.anchorHidden,k,O]),N=cm(t,V,{styles:M.positionerStyles,transitionStatus:A,props:y,refs:[o,R.useStateSetter("positionerElement")],hidden:!C,inert:!_||k==="both"||T});return(0,P6.jsx)(Fv.Provider,{value:M,children:N})})});var A6,M6,O6=a(()=>{"use strict";"use client";A6=c(I(),1);Bi();Sd();fe();_i();Me();am();qo();pn();M6=A6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=bn(),{side:d,align:p}=bc(),f=l.useState("open"),u=l.useState("instantType"),m=l.useState("transitionStatus"),h=l.useState("popupProps"),b=l.useState("floatingRootContext"),w=l.useState("disabled"),g=l.useState("closeDelay");Po({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}}),Ny(b,{enabled:!w,closeDelay:g});let x=l.useStateSetter("popupElement");return se("div",t,{state:{open:f,side:d,align:p,instant:u,transitionStatus:m},ref:[o,l.context.popupRef,x],props:[Ua,h,rc(m),s],stateAttributesMapping:Da})})});var D6,L6,V6=a(()=>{"use strict";"use client";D6=c(I(),1);Sd();fe();Me();Bi();L6=D6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=bn(),{arrowRef:d,side:p,align:f,arrowUncentered:u,arrowStyles:m}=bc(),h=l.useState("open"),b=l.useState("instantType");return se("div",t,{state:{open:h,side:p,align:f,uncentered:u,instant:b},ref:[o,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:Dn})})});var F6,Hv,H6,B6=a(()=>{"use strict";"use client";F6=c(I(),1);qo();Ov();Hv=c(S(),1),H6=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=F6.useMemo(()=>({open:o,close:n}),[o,n]);return(0,Hv.jsx)(Mv.Provider,{value:o,children:(0,Hv.jsx)(Kx,{delay:i,timeoutMs:r,children:t.children})})}});var j6,z6,U6=a(()=>{"use strict";"use client";j6=c(I(),1);Bi();Sd();Me();KP();z6=j6.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=bn(),p=bc(),f=d.useState("instantType"),{children:u,state:m}=YP({store:d,side:p.side,children:s}),h={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:f};return se("div",t,{state:h,ref:o,props:[l,{children:u}],stateAttributesMapping:qP})})});function W6(){return new Rd}var Rd,$6=a(()=>{"use strict";Av();Qu();Rd=class extends za{constructor(){super(g6(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var St={};yt(St,{Arrow:()=>L6,Handle:()=>Rd,Popup:()=>M6,Portal:()=>E6,Positioner:()=>I6,Provider:()=>H6,Root:()=>x6,Trigger:()=>S6,Viewport:()=>z6,createHandle:()=>W6});var G6=a(()=>{"use strict";y6();R6();T6();N6();O6();V6();B6();U6();$6()});var q6=a(()=>{"use strict"});var Xke,Zke,Jke,Qke,eEe,Y6=a(()=>{"use strict";fe();Xke=E.open,Zke=E.closed,Jke=E.anchorHidden,Qke=E.side,eEe=E.align});var oEe,nEe,rEe,iEe,sEe,aEe,K6=a(()=>{"use strict";fe();oEe=E.open,nEe=E.closed,rEe=E.startingStyle,iEe=E.endingStyle,sEe=E.side,aEe=E.align});var lEe,dEe,pEe,uEe,X6=a(()=>{"use strict";fe();lEe=E.open,dEe=E.closed,pEe=E.side,uEe=E.align});var Z6=a(()=>{"use strict"});var J6=a(()=>{"use strict"});var Bn=a(()=>{"use strict";G6();Ou();q6();Y6();K6();X6();Z6();J6()});function go(e){return se(e.defaultTagName??"div",e,e)}var Q6=a(()=>{"use strict";Me()});var e9=a(()=>{"use strict";Q6()});var br=a(()=>{"use strict";Rk();K2();QT();XC();Mw();lP();mP();xP();EP();hI();yI();Vi();wm();AI();mn();a4();c4();Im();fI();w4();wi();_4();O4();U4();q4();rN();xN();CN();NN();mv();WN();mo();fM();vM();Iv();BM();e6();o6();r6();u6();Bn();e9();});var Yr=Ze((a5e,t9)=>{"use strict";t9.exports=window.wp.compose});function jv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&RK(document)),e.__wpStyleRuntime}function SK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Bv}]`))if(o.getAttribute(Bv)===t)return!0;return!1}function o9(e,t,o){if(!e.head)return;let n=jv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(SK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Bv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function RK(e){let t=jv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)o9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function CK(e,t){let o=jv();o.styles.set(e,t);for(let n of o.documents.keys())o9(n,e,t)}var Bv,zv,n9=a(()=>{"use strict";Bv="data-wp-hash";typeof process>"u",CK("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");zv={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var r9,Uv,Wv,i9=a(()=>{"use strict";we();r9=c(ye(),1);n9();Uv=c(S(),1),Wv=(0,r9.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,Uv.jsx)("svg",{className:G(zv.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,Uv.jsx)("path",{className:zv.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var $v=a(()=>{"use strict";i9()});function qv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&EK(document)),e.__wpStyleRuntime}function kK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Gv}]`))if(o.getAttribute(Gv)===t)return!0;return!1}function s9(e,t,o){if(!e.head)return;let n=qv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(kK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Gv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function EK(e){let t=qv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)s9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function TK(e,t){let o=qv();o.styles.set(e,t);for(let n of o.documents.keys())s9(n,e,t)}var Gv,Do,tg=a(()=>{"use strict";Gv="data-wp-hash";typeof process>"u",TK("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Do={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function Kv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&IK(document)),e.__wpStyleRuntime}function PK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Yv}]`))if(o.getAttribute(Yv)===t)return!0;return!1}function a9(e,t,o){if(!e.head)return;let n=Kv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(PK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Yv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function IK(e){let t=Kv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)a9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function NK(e,t){let o=Kv();o.styles.set(e,t);for(let n of o.documents.keys())a9(n,e,t)}var Yv,ji,Cd=a(()=>{"use strict";Yv="data-wp-hash";typeof process>"u",NK("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");ji={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as AK}from"@wordpress/a11y";var og,c9,ng,l9,d9=a(()=>{"use strict";Mw();we();og=c(ye(),1),c9=c($e(),1);$v();tg();Lr();Cd();nr();ng=c(S(),1),l9=(0,og.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,c9.__)("Loading"),children:p,...f},u){let m=G(Ht.button,co["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Do.button,Do[`is-${t}`],Do[`is-${o}`],Do[`is-${n}`],l&&Do["is-loading"],r);return(0,og.useEffect)(()=>{l&&d&&AK(d)},[l,d]),(0,ng.jsxs)(Aw,{ref:u,className:m,focusableWhenDisabled:i,disabled:s??l,...f,children:[p,l&&o!=="unstyled"&&(0,ng.jsx)(Wv,{className:Do.spinner})]})})});var ne=Ze((C5e,p9)=>{"use strict";p9.exports=window.wp.primitives});var u9,f9,m9,qe,g9=a(()=>{"use strict";u9=c(ye(),1),f9=c(ne(),1),m9=c(S(),1),qe=(0,u9.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,m9.jsx)(f9.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var zi=a(()=>{"use strict";g9()});var h9,b9,kd,Xv=a(()=>{"use strict";we();h9=c(ye(),1);zi();tg();b9=c(S(),1),kd=(0,h9.forwardRef)(function({className:t,icon:o,...n},r){return(0,b9.jsx)(qe,{ref:r,icon:o,className:G(Do.icon,t),size:24,...n})})});var ho,Zv=a(()=>{"use strict";d9();Xv();kd.displayName="Button.Icon";ho=Object.assign(l9,{Icon:kd})});var rg,Jv,Ed,x9=a(()=>{"use strict";rg=c(ne(),1),Jv=c(S(),1),Ed=(0,Jv.jsx)(rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Jv.jsx)(rg.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var ig,Qv,xc,y9=a(()=>{"use strict";ig=c(ne(),1),Qv=c(S(),1),xc=(0,Qv.jsx)(ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Qv.jsx)(ig.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var sg,e1,Td,w9=a(()=>{"use strict";sg=c(ne(),1),e1=c(S(),1),Td=(0,e1.jsx)(sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e1.jsx)(sg.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var ag,t1,o1,v9=a(()=>{"use strict";ag=c(ne(),1),t1=c(S(),1),o1=(0,t1.jsx)(ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t1.jsx)(ag.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var cg,n1,yc,_9=a(()=>{"use strict";cg=c(ne(),1),n1=c(S(),1),yc=(0,n1.jsx)(cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n1.jsx)(cg.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var lg,r1,i1,S9=a(()=>{"use strict";lg=c(ne(),1),r1=c(S(),1),i1=(0,r1.jsx)(lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r1.jsx)(lg.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Pd,Id,Nd,R9=a(()=>{"use strict";Pd=c(ne(),1),Id=c(S(),1),Nd=(0,Id.jsxs)(Pd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Id.jsx)(Pd.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Id.jsx)(Pd.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var dg,s1,a1,C9=a(()=>{"use strict";dg=c(ne(),1),s1=c(S(),1),a1=(0,s1.jsx)(dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s1.jsx)(dg.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var pg,c1,Ui,k9=a(()=>{"use strict";pg=c(ne(),1),c1=c(S(),1),Ui=(0,c1.jsx)(pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c1.jsx)(pg.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Ad,Md,l1,E9=a(()=>{"use strict";Ad=c(ne(),1),Md=c(S(),1),l1=(0,Md.jsxs)(Ad.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Md.jsx)(Ad.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Md.jsx)(Ad.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var Us,Ws,ug,T9=a(()=>{"use strict";Us=c(ne(),1),Ws=c(S(),1),ug=(0,Ws.jsxs)(Us.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ws.jsx)(Us.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,Ws.jsx)(Us.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,Ws.jsx)(Us.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,Ws.jsx)(Us.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var fg,d1,p1,P9=a(()=>{"use strict";fg=c(ne(),1),d1=c(S(),1),p1=(0,d1.jsx)(fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d1.jsx)(fg.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var mg,u1,Wi,I9=a(()=>{"use strict";mg=c(ne(),1),u1=c(S(),1),Wi=(0,u1.jsx)(mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u1.jsx)(mg.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var gg,f1,Od,N9=a(()=>{"use strict";gg=c(ne(),1),f1=c(S(),1),Od=(0,f1.jsx)(gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f1.jsx)(gg.Path,{d:"M7 12L10 15L17 8"})})});var hg,m1,g1,A9=a(()=>{"use strict";hg=c(ne(),1),m1=c(S(),1),g1=(0,m1.jsx)(hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m1.jsx)(hg.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var bg,h1,$s,M9=a(()=>{"use strict";bg=c(ne(),1),h1=c(S(),1),$s=(0,h1.jsx)(bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h1.jsx)(bg.Path,{d:"M7 11L12 15L17 11"})})});var xg,b1,x1,O9=a(()=>{"use strict";xg=c(ne(),1),b1=c(S(),1),x1=(0,b1.jsx)(xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b1.jsx)(xg.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var yg,y1,Gs,D9=a(()=>{"use strict";yg=c(ne(),1),y1=c(S(),1),Gs=(0,y1.jsx)(yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y1.jsx)(yg.Path,{d:"M14 6.5L9 12L14 17.5"})})});var wg,w1,v1,L9=a(()=>{"use strict";wg=c(ne(),1),w1=c(S(),1),v1=(0,w1.jsx)(wg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w1.jsx)(wg.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var vg,_1,Dd,V9=a(()=>{"use strict";vg=c(ne(),1),_1=c(S(),1),Dd=(0,_1.jsx)(vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_1.jsx)(vg.Path,{d:"M10 6.5L15 12L10 17.5"})})});var _g,S1,R1,F9=a(()=>{"use strict";_g=c(ne(),1),S1=c(S(),1),R1=(0,S1.jsx)(_g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S1.jsx)(_g.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var Sg,C1,k1,H9=a(()=>{"use strict";Sg=c(ne(),1),C1=c(S(),1),k1=(0,C1.jsx)(Sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C1.jsx)(Sg.Path,{d:"M5 19L19 5M19 19L5 5"})})});var Rg,E1,T1,B9=a(()=>{"use strict";Rg=c(ne(),1),E1=c(S(),1),T1=(0,E1.jsx)(Rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E1.jsx)(Rg.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var Cg,P1,kg,j9=a(()=>{"use strict";Cg=c(ne(),1),P1=c(S(),1),kg=(0,P1.jsx)(Cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,P1.jsx)(Cg.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var wc,vc,I1,z9=a(()=>{"use strict";wc=c(ne(),1),vc=c(S(),1),I1=(0,vc.jsxs)(wc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,vc.jsx)(wc.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,vc.jsx)(wc.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,vc.jsx)(wc.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var Eg,N1,Kr,U9=a(()=>{"use strict";Eg=c(ne(),1),N1=c(S(),1),Kr=(0,N1.jsx)(Eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,N1.jsx)(Eg.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Ld,Vd,Fd,W9=a(()=>{"use strict";Ld=c(ne(),1),Vd=c(S(),1),Fd=(0,Vd.jsxs)(Ld.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Vd.jsx)(Ld.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Vd.jsx)(Ld.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var Tg,A1,Pg,$9=a(()=>{"use strict";Tg=c(ne(),1),A1=c(S(),1),Pg=(0,A1.jsx)(Tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,A1.jsx)(Tg.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Ig,M1,O1,G9=a(()=>{"use strict";Ig=c(ne(),1),M1=c(S(),1),O1=(0,M1.jsx)(Ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,M1.jsx)(Ig.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Ng,D1,L1,q9=a(()=>{"use strict";Ng=c(ne(),1),D1=c(S(),1),L1=(0,D1.jsx)(Ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,D1.jsx)(Ng.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Hd,Bd,Ag,Y9=a(()=>{"use strict";Hd=c(ne(),1),Bd=c(S(),1),Ag=(0,Bd.jsxs)(Hd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Bd.jsx)(Hd.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Bd.jsx)(Hd.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Mg,V1,F1,K9=a(()=>{"use strict";Mg=c(ne(),1),V1=c(S(),1),F1=(0,V1.jsx)(Mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,V1.jsx)(Mg.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Og,H1,Xr,X9=a(()=>{"use strict";Og=c(ne(),1),H1=c(S(),1),Xr=(0,H1.jsx)(Og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,H1.jsx)(Og.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Dg,B1,_c,Z9=a(()=>{"use strict";Dg=c(ne(),1),B1=c(S(),1),_c=(0,B1.jsx)(Dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,B1.jsx)(Dg.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var jd,zd,j1,J9=a(()=>{"use strict";jd=c(ne(),1),zd=c(S(),1),j1=(0,zd.jsxs)(jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zd.jsx)(jd.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,zd.jsx)(jd.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Ud,Wd,$d,Q9=a(()=>{"use strict";Ud=c(ne(),1),Wd=c(S(),1),$d=(0,Wd.jsxs)(Ud.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Wd.jsx)(Ud.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Wd.jsx)(Ud.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Lg,z1,Sc,e8=a(()=>{"use strict";Lg=c(ne(),1),z1=c(S(),1),Sc=(0,z1.jsx)(Lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,z1.jsx)(Lg.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Vg,U1,qs,t8=a(()=>{"use strict";Vg=c(ne(),1),U1=c(S(),1),qs=(0,U1.jsx)(Vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,U1.jsx)(Vg.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Fg,W1,$1,o8=a(()=>{"use strict";Fg=c(ne(),1),W1=c(S(),1),$1=(0,W1.jsx)(Fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,W1.jsx)(Fg.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Hg,G1,q1,n8=a(()=>{"use strict";Hg=c(ne(),1),G1=c(S(),1),q1=(0,G1.jsx)(Hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,G1.jsx)(Hg.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Bg,Y1,K1,r8=a(()=>{"use strict";Bg=c(ne(),1),Y1=c(S(),1),K1=(0,Y1.jsx)(Bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Y1.jsx)(Bg.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var jg,X1,zg,i8=a(()=>{"use strict";jg=c(ne(),1),X1=c(S(),1),zg=(0,X1.jsx)(jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,X1.jsx)(jg.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Ug,Z1,J1,s8=a(()=>{"use strict";Ug=c(ne(),1),Z1=c(S(),1),J1=(0,Z1.jsx)(Ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Z1.jsx)(Ug.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Gd,qd,Wg,a8=a(()=>{"use strict";Gd=c(ne(),1),qd=c(S(),1),Wg=(0,qd.jsxs)(Gd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qd.jsx)(Gd.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,qd.jsx)(Gd.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var $g,Q1,e0,c8=a(()=>{"use strict";$g=c(ne(),1),Q1=c(S(),1),e0=(0,Q1.jsx)($g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q1.jsx)($g.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Gg,t0,qg,l8=a(()=>{"use strict";Gg=c(ne(),1),t0=c(S(),1),qg=(0,t0.jsx)(Gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t0.jsx)(Gg.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Yd,Kd,Yg,d8=a(()=>{"use strict";Yd=c(ne(),1),Kd=c(S(),1),Yg=(0,Kd.jsxs)(Yd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kd.jsx)(Yd.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Kd.jsx)(Yd.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Kg,o0,Rc,p8=a(()=>{"use strict";Kg=c(ne(),1),o0=c(S(),1),Rc=(0,o0.jsx)(Kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o0.jsx)(Kg.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Xd,Zd,Xg,u8=a(()=>{"use strict";Xd=c(ne(),1),Zd=c(S(),1),Xg=(0,Zd.jsxs)(Xd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zd.jsx)(Xd.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,Zd.jsx)(Xd.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var Jd,Qd,Cc,f8=a(()=>{"use strict";Jd=c(ne(),1),Qd=c(S(),1),Cc=(0,Qd.jsxs)(Jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qd.jsx)(Jd.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,Qd.jsx)(Jd.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Zg,n0,$i,m8=a(()=>{"use strict";Zg=c(ne(),1),n0=c(S(),1),$i=(0,n0.jsx)(Zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n0.jsx)(Zg.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Jg,r0,i0,g8=a(()=>{"use strict";Jg=c(ne(),1),r0=c(S(),1),i0=(0,r0.jsx)(Jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r0.jsx)(Jg.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Qg,s0,a0,h8=a(()=>{"use strict";Qg=c(ne(),1),s0=c(S(),1),a0=(0,s0.jsx)(Qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s0.jsx)(Qg.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var eh,c0,kc,b8=a(()=>{"use strict";eh=c(ne(),1),c0=c(S(),1),kc=(0,c0.jsx)(eh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c0.jsx)(eh.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var ep,tp,l0,x8=a(()=>{"use strict";ep=c(ne(),1),tp=c(S(),1),l0=(0,tp.jsxs)(ep.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tp.jsx)(ep.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,tp.jsx)(ep.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var th,d0,p0,y8=a(()=>{"use strict";th=c(ne(),1),d0=c(S(),1),p0=(0,d0.jsx)(th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d0.jsx)(th.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var oh,u0,nh,w8=a(()=>{"use strict";oh=c(ne(),1),u0=c(S(),1),nh=(0,u0.jsx)(oh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u0.jsx)(oh.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var rh,f0,Ec,v8=a(()=>{"use strict";rh=c(ne(),1),f0=c(S(),1),Ec=(0,f0.jsx)(rh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f0.jsx)(rh.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var ih,m0,sh,_8=a(()=>{"use strict";ih=c(ne(),1),m0=c(S(),1),sh=(0,m0.jsx)(ih.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m0.jsx)(ih.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var ah,g0,Ys,S8=a(()=>{"use strict";ah=c(ne(),1),g0=c(S(),1),Ys=(0,g0.jsx)(ah.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g0.jsx)(ah.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var ch,h0,Zr,R8=a(()=>{"use strict";ch=c(ne(),1),h0=c(S(),1),Zr=(0,h0.jsx)(ch.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h0.jsx)(ch.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var lh,b0,Tc,C8=a(()=>{"use strict";lh=c(ne(),1),b0=c(S(),1),Tc=(0,b0.jsx)(lh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b0.jsx)(lh.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var dh,x0,ph,k8=a(()=>{"use strict";dh=c(ne(),1),x0=c(S(),1),ph=(0,x0.jsx)(dh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x0.jsx)(dh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var uh,y0,w0,E8=a(()=>{"use strict";uh=c(ne(),1),y0=c(S(),1),w0=(0,y0.jsx)(uh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y0.jsx)(uh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var fh,v0,Ks,T8=a(()=>{"use strict";fh=c(ne(),1),v0=c(S(),1),Ks=(0,v0.jsx)(fh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v0.jsx)(fh.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var op,np,Pc,P8=a(()=>{"use strict";op=c(ne(),1),np=c(S(),1),Pc=(0,np.jsxs)(op.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,np.jsx)(op.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,np.jsx)(op.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var rp,ip,mh,I8=a(()=>{"use strict";rp=c(ne(),1),ip=c(S(),1),mh=(0,ip.jsxs)(rp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ip.jsx)(rp.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,ip.jsx)(rp.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var gh,_0,sp,N8=a(()=>{"use strict";gh=c(ne(),1),_0=c(S(),1),sp=(0,_0.jsx)(gh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_0.jsx)(gh.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var ap,cp,S0,A8=a(()=>{"use strict";ap=c(ne(),1),cp=c(S(),1),S0=(0,cp.jsxs)(ap.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cp.jsx)(ap.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,cp.jsx)(ap.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var lp,dp,hh,M8=a(()=>{"use strict";lp=c(ne(),1),dp=c(S(),1),hh=(0,dp.jsxs)(lp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,dp.jsx)(lp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,dp.jsx)(lp.Path,{d:"M15 15L11.75 12.25V8"})]})});var bh,R0,Gi,O8=a(()=>{"use strict";bh=c(ne(),1),R0=c(S(),1),Gi=(0,R0.jsx)(bh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R0.jsx)(bh.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var xh,C0,k0,D8=a(()=>{"use strict";xh=c(ne(),1),C0=c(S(),1),k0=(0,C0.jsx)(xh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C0.jsx)(xh.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var pp,up,E0,L8=a(()=>{"use strict";pp=c(ne(),1),up=c(S(),1),E0=(0,up.jsxs)(pp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,up.jsx)(pp.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,up.jsx)(pp.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var yh,T0,P0,V8=a(()=>{"use strict";yh=c(ne(),1),T0=c(S(),1),P0=(0,T0.jsx)(yh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T0.jsx)(yh.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Ic,Nc,Ac,F8=a(()=>{"use strict";Ic=c(ne(),1),Nc=c(S(),1),Ac=(0,Nc.jsxs)(Ic.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Nc.jsx)(Ic.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Nc.jsx)(Ic.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Nc.jsx)(Ic.Path,{d:"M5 19.25H12"})]})});var wh,I0,fp,H8=a(()=>{"use strict";wh=c(ne(),1),I0=c(S(),1),fp=(0,I0.jsx)(wh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,I0.jsx)(wh.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var B8=a(()=>{"use strict";x9();y9();w9();v9();_9();S9();R9();C9();k9();E9();T9();P9();I9();N9();A9();M9();O9();D9();L9();V9();F9();H9();B9();j9();z9();U9();W9();$9();G9();q9();Y9();K9();X9();Z9();J9();Q9();e8();t8();o8();n8();r8();i8();s8();a8();c8();l8();d8();p8();u8();f8();m8();g8();h8();b8();x8();y8();w8();v8();_8();S8();R8();C8();k8();E8();T8();P8();I8();N8();A8();M8();O8();D8();L8();V8();F8();H8()});var et=a(()=>{"use strict";B8()});function A0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&OK(document)),e.__wpStyleRuntime}function MK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${N0}]`))if(o.getAttribute(N0)===t)return!0;return!1}function j8(e,t,o){if(!e.head)return;let n=A0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(MK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function OK(e){let t=A0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)j8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function DK(e,t){let o=A0();o.styles.set(e,t);for(let n of o.documents.keys())j8(n,e,t)}var N0,z8,U8=a(()=>{"use strict";N0="data-wp-hash";typeof process>"u",DK("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");z8={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var W8,Xs,$8=a(()=>{"use strict";br();W8=c(ye(),1);U8();Xs=(0,W8.forwardRef)(function({render:t,...o},n){return go({render:t,ref:n,props:ot({className:z8["visually-hidden"]},o,{"data-visually-hidden":""})})})});var mp=a(()=>{"use strict";$8()});function G8({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,gp.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var gp,_h,vh,q8,Y8,K8=a(()=>{"use strict";gp=c(ye(),1),_h=c($e(),1);mp();vh=c(S(),1);q8=(0,gp.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,vh.jsx)(Xs,{id:t,"aria-hidden":"true",render:(0,vh.jsx)("span",{ref:n}),children:(0,_h.sprintf)((0,_h.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),Y8=(0,gp.forwardRef)(function({className:t,shortcut:o},n){return(0,vh.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function X8(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=Zo.Children.toArray(e),s=(0,Zo.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,Zo.isValidElement)(d)&&d.type===o);if(LK&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function M0(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,Zo.useId)(),s=(0,Zo.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=X8(e,t),f=d?p??i:void 0,u=l.map((x,y)=>x??`${s}-${y}`),m=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),h=0,{Label:b,Description:w,descriptionValidationToken:g}=t;return{contentChildren:Zo.Children.map(e,x=>{if(!(0,Zo.isValidElement)(x))return x;if(x.type===b)return x.props.id===f?x:(0,Zo.cloneElement)(x,{id:f});if(x.type!==w)return x;let y=u[h++];return!g&&x.props.id===y?x:(0,Zo.cloneElement)(x,{id:y,...g&&{validationToken:g}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:f)}}}var Zo,LK,Z8=a(()=>{"use strict";Zo=c(ye(),1),LK=!1});var J8=a(()=>{"use strict";Z8()});function D0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&FK(document)),e.__wpStyleRuntime}function VK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${O0}]`))if(o.getAttribute(O0)===t)return!0;return!1}function Q8(e,t,o){if(!e.head)return;let n=D0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(VK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(O0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function FK(e){let t=D0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)Q8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function HK(e,t){let o=D0();o.styles.set(e,t);for(let n of o.documents.keys())Q8(n,e,t)}var O0,L0,eO=a(()=>{"use strict";O0="data-wp-hash";typeof process>"u",HK("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');L0={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var tO,Jr,oO=a(()=>{"use strict";br();we();tO=c(ye(),1);eO();nr();Jr=(0,tO.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return go({render:o,defaultTagName:"span",ref:i,props:ot(r,{className:G(L0.text,Ht.heading,Ht.p,L0[t],n)})})})});var Mc=a(()=>{"use strict";oO()});function Oc(e,t,o){return(0,nO.cloneElement)(e??t,{children:o})}var nO,V0=a(()=>{"use strict";nO=c(ye(),1)});function H0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jK(document)),e.__wpStyleRuntime}function BK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${F0}]`))if(o.getAttribute(F0)===t)return!0;return!1}function rO(e,t,o){if(!e.head)return;let n=H0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(BK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function jK(e){let t=H0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)rO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function zK(e,t){let o=H0();o.styles.set(e,t);for(let n of o.documents.keys())rO(n,e,t)}var F0,rt,xr=a(()=>{"use strict";F0="data-wp-hash";typeof process>"u",zK("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');rt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function iO(e="anchor"){switch(e){case"available":return rt["is-width-available"];case"content":return rt["is-width-content"];case"lg":return rt["is-width-lg"];case"md":return rt["is-width-md"];case"sm":return rt["is-width-sm"];case"anchor":return rt["is-width-anchor"];default:return!1}}var sO=a(()=>{"use strict";xr()});function j0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&WK(document)),e.__wpStyleRuntime}function UK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${B0}]`))if(o.getAttribute(B0)===t)return!0;return!1}function aO(e,t,o){if(!e.head)return;let n=j0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(UK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function WK(e){let t=j0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)aO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function $K(e,t){let o=j0();o.styles.set(e,t);for(let n of o.documents.keys())aO(n,e,t)}var B0,z0,cO=a(()=>{"use strict";B0="data-wp-hash";typeof process>"u",$K("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");z0={slot:"_9e7887c25dedb459__slot"}});function GK(){return typeof document>"u"?null:document}function qK(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function U0(e){return e.setAttribute("aria-hidden","false"),e}function YK(e){let t=e.createElement("div");return t.setAttribute(lO,""),z0.slot&&t.classList.add(z0.slot),e.body.appendChild(t),t}function Sh(){if(typeof window>"u"||!qK()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=GK();if(!e||!e.body)return;if(yr&&yr.ownerDocument===e&&yr.isConnected)return U0(yr);let t=e.querySelector(`[${lO}]`);return t instanceof HTMLDivElement?(yr=U0(t),yr):(yr?.isConnected&&yr.remove(),yr=U0(YK(e)),yr)}var lO,yr,W0=a(()=>{"use strict";cO();lO="data-wp-compat-overlay-slot";yr=null});var dO,pO=a(()=>{"use strict";dO={align:"start",sideOffset:8,collisionPadding:12}});function Rh({children:e}){return(0,fO.jsx)(ym,{direction:(0,uO.isRTL)()?"rtl":"ltr",children:e})}var uO,fO,$0=a(()=>{"use strict";wm();uO=c($e(),1),fO=c(S(),1)});function mO({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,Dc.useRef)(null),i=e??r,[s,l]=(0,Dc.useState)(t??!1),d=n??s;return(0,Dc.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,f){o?.(p,f),f.isCanceled||l(p)}}}var Dc,gO=a(()=>{"use strict";Dc=c(ye(),1)});var hO,bO,xO,yO=a(()=>{"use strict";Bn();hO=c(ye(),1);W0();bO=c(S(),1),xO=(0,hO.forwardRef)(function({container:t,...o},n){return(0,bO.jsx)(St.Portal,{container:t===void 0?Sh():t,...o,ref:n})})});function q0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&XK(document)),e.__wpStyleRuntime}function KK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${G0}]`))if(o.getAttribute(G0)===t)return!0;return!1}function wO(e,t,o){if(!e.head)return;let n=q0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(KK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function XK(e){let t=q0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)wO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function ZK(e,t){let o=q0();o.styles.set(e,t);for(let n of o.documents.keys())wO(n,e,t)}var G0,Ch,Y0=a(()=>{"use strict";G0="data-wp-hash";typeof process>"u",ZK("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');Ch={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var vO,_O,SO,RO=a(()=>{"use strict";we();Bn();vO=c(ye(),1);Lr();Y0();_O=c(S(),1),SO=(0,vO.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,_O.jsx)(St.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:G(co["box-sizing"],Ch.positioner,o)})})});var CO,kh,K0,kO=a(()=>{"use strict";we();Bn();CO=c(ye(),1);yO();RO();V0();Y0();kh=c(S(),1),K0=(0,CO.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,kh.jsx)(St.Popup,{ref:s,className:G(Ch.popup,r),...i,children:n}),d=Oc(o,(0,kh.jsx)(SO,{}),l);return Oc(t,(0,kh.jsx)(xO,{}),d)})});var EO,TO,X0,PO=a(()=>{"use strict";Bn();EO=c(ye(),1),TO=c(S(),1),X0=(0,EO.forwardRef)(function(t,o){return(0,TO.jsx)(St.Trigger,{ref:o,...t})})});function J0(e){return(0,Z0.jsx)(Rh,{children:(0,Z0.jsx)(St.Root,{...e})})}var Z0,IO=a(()=>{"use strict";Bn();$0();Z0=c(S(),1)});var NO=a(()=>{"use strict";kO();PO();IO()});function e_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eX(document)),e.__wpStyleRuntime}function QK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Q0}]`))if(o.getAttribute(Q0)===t)return!0;return!1}function AO(e,t,o){if(!e.head)return;let n=e_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(QK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Q0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function eX(e){let t=e_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)AO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function tX(e,t){let o=e_();o.styles.set(e,t);for(let n of o.documents.keys())AO(n,e,t)}var Q0,Zs,MO=a(()=>{"use strict";Q0="data-wp-hash";typeof process>"u",tX("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Zs={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var OO,DO,Js,hp,LO=a(()=>{"use strict";br();we();OO=c(ye(),1),DO=c($e(),1);Lr();Cd();MO();nr();Js=c(S(),1),hp=(0,OO.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let f=r||/^_blank$/i.test(i??"");return go({render:s,defaultTagName:"a",ref:p,props:ot(d,{className:G(Ht.a,co["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Zs.link,o!=="unstyled"&&f&&Zs["link-with-icon"],o!=="unstyled"&&Zs[`is-${n}`],o==="unstyled"&&Zs["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,Js.jsxs)(Js.Fragment,{children:[f&&o!=="unstyled"?(0,Js.jsx)("span",{className:Zs["link-contents"],children:t}):t,f&&(0,Js.jsx)("span",{className:Zs["link-icon"],role:"img","aria-label":(0,DO.__)("(opens in a new tab)")})]})})})})});var t_=a(()=>{"use strict";LO()});function n_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nX(document)),e.__wpStyleRuntime}function oX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${o_}]`))if(o.getAttribute(o_)===t)return!0;return!1}function VO(e,t,o){if(!e.head)return;let n=n_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(oX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(o_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function nX(e){let t=n_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)VO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function rX(e,t){let o=n_();o.styles.set(e,t);for(let n of o.documents.keys())VO(n,e,t)}var o_,FO,HO=a(()=>{"use strict";o_="data-wp-hash";typeof process>"u",rX("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");FO={stack:"_8e8e79c1a2eec43b__stack"}});var BO,iX,xn,jO=a(()=>{"use strict";br();BO=c(ye(),1);HO();iX={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},xn=(0,BO.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&iX[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return go({render:s,ref:d,props:ot(l,{style:p,className:FO.stack})})})});var Eh=a(()=>{"use strict";jO()});function i_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&aX(document)),e.__wpStyleRuntime}function sX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${r_}]`))if(o.getAttribute(r_)===t)return!0;return!1}function zO(e,t,o){if(!e.head)return;let n=i_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(sX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(r_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function aX(e){let t=i_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)zO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function cX(e,t){let o=i_();o.styles.set(e,t);for(let n of o.documents.keys())zO(n,e,t)}var r_,s_,UO=a(()=>{"use strict";r_="data-wp-hash";typeof process>"u",cX("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");s_={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var WO,yn,Ue,$O=a(()=>{"use strict";we();WO=c(ye(),1);Zv();zi();NO();K8();UO();yn=c(S(),1),Ue=(0,WO.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":f,"aria-keyshortcuts":u,...m},h){let b=G(s_["icon-button"],o),{descriptionId:w,targetProps:g}=G8({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:d});return(0,yn.jsxs)(J0,{children:[(0,yn.jsxs)(X0,{ref:h,...g,disabled:r&&!i,render:(0,yn.jsx)(ho,{...m,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,yn.jsx)(qe,{icon:s,size:24,className:s_.icon}),d&&w&&(0,yn.jsx)(q8,{descriptionId:w,shortcut:d})]}),(0,yn.jsxs)(K0,{positioner:p,children:[t,d&&(0,yn.jsxs)(yn.Fragment,{children:[" ",(0,yn.jsx)(Y8,{shortcut:d})]})]})]})})});var a_=a(()=>{"use strict";$O()});function l_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dX(document)),e.__wpStyleRuntime}function lX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${c_}]`))if(o.getAttribute(c_)===t)return!0;return!1}function GO(e,t,o){if(!e.head)return;let n=l_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(lX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(c_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function dX(e){let t=l_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)GO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function pX(e,t){let o=l_();o.styles.set(e,t);for(let n of o.documents.keys())GO(n,e,t)}var c_,qO,YO=a(()=>{"use strict";c_="data-wp-hash";typeof process>"u",pX("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");qO={"button-link":"_536f317cc24e88ad__button-link"}});var KO,XO,ZO,JO=a(()=>{"use strict";we();KO=c(ye(),1);t_();tg();YO();XO=c(S(),1),ZO=(0,KO.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,XO.jsx)(hp,{ref:l,variant:"unstyled",className:G(qO["button-link"],o!=="unstyled"&&Do.button,Do[`is-${t}`],Do[`is-${o}`],Do[`is-${n}`],r),...s,children:i})})});var QO,e7,d_,t7=a(()=>{"use strict";QO=c(ye(),1);Xv();e7=c(S(),1),d_=(0,QO.forwardRef)(function(t,o){return(0,e7.jsx)(kd,{ref:o,...t})})});var d4e,o7=a(()=>{"use strict";JO();t7();d_.displayName="ButtonLink.Icon";d4e=Object.assign(ZO,{Icon:d_})});function u_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fX(document)),e.__wpStyleRuntime}function uX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${p_}]`))if(o.getAttribute(p_)===t)return!0;return!1}function n7(e,t,o){if(!e.head)return;let n=u_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(uX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(p_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function fX(e){let t=u_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)n7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function mX(e,t){let o=u_();o.styles.set(e,t);for(let n of o.documents.keys())n7(n,e,t)}var p_,Lc,r7=a(()=>{"use strict";p_="data-wp-hash";typeof process>"u",mX("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Lc={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var i7,Qs,f_,s7=a(()=>{"use strict";we();i7=c(ye(),1);et();r7();Mc();zi();nr();Qs=c(S(),1),f_=(0,i7.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,Qs.jsxs)(Jr,{ref:l,className:G(Lc.badge,Lc[`is-${t}-intent`],o),...s,render:r?(0,Qs.jsx)(r.popover.Trigger,{className:G(Lc["infotip-trigger"],Ht.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,Qs.jsx)("span",{className:Lc.label,children:n}),r&&(0,Qs.jsx)(qe,{icon:$d,size:16,"aria-hidden":"true",className:Lc["infotip-icon"]})]});return r?(0,Qs.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var a7=a(()=>{"use strict";s7()});var c7=a(()=>{"use strict"});function g_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hX(document)),e.__wpStyleRuntime}function gX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${m_}]`))if(o.getAttribute(m_)===t)return!0;return!1}function l7(e,t,o){if(!e.head)return;let n=g_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(gX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(m_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function hX(e){let t=g_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)l7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function bX(e,t){let o=g_();o.styles.set(e,t);for(let n of o.documents.keys())l7(n,e,t)}var m_,h_,d7=a(()=>{"use strict";m_="data-wp-hash";typeof process>"u",bX("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");h_={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function x_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yX(document)),e.__wpStyleRuntime}function xX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${b_}]`))if(o.getAttribute(b_)===t)return!0;return!1}function p7(e,t,o){if(!e.head)return;let n=x_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(xX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(b_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function yX(e){let t=x_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)p7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function wX(e,t){let o=x_();o.styles.set(e,t);for(let n of o.documents.keys())p7(n,e,t)}var b_,wr,y_=a(()=>{"use strict";b_="data-wp-hash";typeof process>"u",wX("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');wr={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var bp,xp,u7,f7=a(()=>{"use strict";we();bp=c(ye(),1);nr();Lr();y_();xp=c(S(),1),u7=(0,bp.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,xp.jsxs)("div",{ref:p,className:G(Ht.div,co["box-sizing"],wr["input-layout"],wr[`is-size-${r}`],n&&wr["is-disabled"],i&&wr["is-borderless"],t),...d,children:[bp.Children.count(s)>0&&(0,xp.jsx)("div",{className:wr["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,bp.Children.count(l)>0&&(0,xp.jsx)("div",{className:wr["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var m7,g7,w_,h7=a(()=>{"use strict";we();m7=c(ye(),1);y_();g7=c(S(),1),w_=(0,m7.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,g7.jsx)("div",{ref:r,className:G(wr["input-layout-slot"],wr[`is-padding-${t}`],o),...n})});w_.displayName="InputLayout.Slot"});var jn,Vc=a(()=>{"use strict";f7();h7();jn=Object.assign(u7,{Slot:w_})});function b7(e){return e==null?"":String(e)}function x7(e){let{type:t,value:o,defaultValue:n,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,l=s&&o===void 0,d=(0,Fc.useRef)(null),[p,f]=(0,Fc.useState)(()=>b7(n));(0,Fc.useEffect)(()=>{let h=d.current;if(!l||!h)return;f(h.value);let b=g=>{g.target===h.form&&setTimeout(()=>f(h.value))},{ownerDocument:w}=h;return w.addEventListener("reset",b),()=>w.removeEventListener("reset",b)},[l]);let u=(h,b)=>{l&&f(h),i?.(h,b)},m=l?p:b7(o);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:u}}var Fc,y7=a(()=>{"use strict";Fc=c(ye(),1)});var w7,v7,v_,qi,_7=a(()=>{"use strict";Im();we();w7=c(Yr(),1),v7=c(ye(),1);nr();Cd();d7();Vc();y7();v_=c(S(),1),qi=(0,v7.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,"aria-valuetext":s,onValueChange:l,...d},p){let{ref:f,...u}=x7({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:l}),m=(0,w7.useMergeRefs)([p,f]);return(0,v_.jsx)(jn,{className:G(h_.layout,ji["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:d.disabled,prefix:n,suffix:r,children:(0,v_.jsx)(hd,{ref:m,className:G(Ht.input,h_.input),...u,...d})})})});var Th=a(()=>{"use strict";_7()});function S_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_X(document)),e.__wpStyleRuntime}function vX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${__}]`))if(o.getAttribute(__)===t)return!0;return!1}function S7(e,t,o){if(!e.head)return;let n=S_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(vX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(__,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function _X(e){let t=S_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)S7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function SX(e,t){let o=S_();o.styles.set(e,t);for(let n of o.documents.keys())S7(n,e,t)}var __,R7,C7=a(()=>{"use strict";__="data-wp-hash";typeof process>"u",SX("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");R7={"search-icon":"c77daded24059704__search-icon"}});function C_(){return(0,R_.jsx)(jn.Slot,{padding:"minimal",children:(0,R_.jsx)(qe,{icon:Ys,className:R7["search-icon"]})})}var R_,k7=a(()=>{"use strict";et();zi();Vc();C7();R_=c(S(),1)});var E7=a(()=>{"use strict";k7()});function E_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&CX(document)),e.__wpStyleRuntime}function RX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${k_}]`))if(o.getAttribute(k_)===t)return!0;return!1}function T7(e,t,o){if(!e.head)return;let n=E_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(RX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(k_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function CX(e){let t=E_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)T7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function kX(e,t){let o=E_();o.styles.set(e,t);for(let n of o.documents.keys())T7(n,e,t)}var k_,ea,P7=a(()=>{"use strict";k_="data-wp-hash";typeof process>"u",kX("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");ea={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var I7,T_,EX,N7,A7=a(()=>{"use strict";we();mn();I7=c(ye(),1);Lr();Eh();T_=c(S(),1),EX=e=>(0,T_.jsx)(xn,{...e,direction:"column",gap:"sm"}),N7=(0,I7.forwardRef)(function({className:t,render:o=EX,...n},r){return(0,T_.jsx)(_t.Root,{ref:r,className:G(co["box-sizing"],t),render:o,...n})})});var M7,O7,D7,L7=a(()=>{"use strict";mn();M7=c(ye(),1),O7=c(S(),1),D7=(0,M7.forwardRef)(function(t,o){return(0,O7.jsx)(_t.Item,{ref:o,...t})})});function I_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&PX(document)),e.__wpStyleRuntime}function TX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${P_}]`))if(o.getAttribute(P_)===t)return!0;return!1}function V7(e,t,o){if(!e.head)return;let n=I_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(TX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(P_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function PX(e){let t=I_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)V7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function IX(e,t){let o=I_();o.styles.set(e,t);for(let n of o.documents.keys())V7(n,e,t)}var P_,vr,yp=a(()=>{"use strict";P_="data-wp-hash";typeof process>"u",IX("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');vr={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var F7,N_,H7,B7=a(()=>{"use strict";we();mn();F7=c(ye(),1);yp();mp();N_=c(S(),1),H7=(0,F7.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,N_.jsx)(_t.Label,{ref:i,className:G(vr.label,n&&vr[`is-${n}`],t),...r});return o?(0,N_.jsx)(Xs,{render:s}):s})});var j7,z7,U7,W7=a(()=>{"use strict";we();mn();j7=c(ye(),1);nr();yp();z7=c(S(),1),U7=(0,j7.forwardRef)(function({className:t,...o},n){return(0,z7.jsx)(_t.Description,{ref:n,className:G(Ht.p,vr.description,t),...o})})});var $7,G7,Yi,q7,Y7=a(()=>{"use strict";we();mn();$7=c(ye(),1),G7=c($e(),1);yp();mp();Yi=c(S(),1),q7=(0,$7.forwardRef)(function({className:t,...o},n){return(0,Yi.jsxs)(Yi.Fragment,{children:[(0,Yi.jsx)(Xs,{render:(0,Yi.jsx)(_t.Description,{}),children:(0,G7.__)("More details follow the field.")}),(0,Yi.jsx)("div",{ref:n,className:G(vr.description,t),...o})]})})});var K7,X7,Z7,J7=a(()=>{"use strict";mn();K7=c(ye(),1),X7=c(S(),1),Z7=(0,K7.forwardRef)(function(t,o){return(0,X7.jsx)(_t.Control,{ref:o,...t})})});var Q7,A_,eD=a(()=>{"use strict";br();we();Q7=c(ye(),1);yp();A_=(0,Q7.forwardRef)(function({className:t,render:o,variant:n,...r},i){return go({defaultTagName:"span",render:o,ref:i,props:ot(r,{className:G(vr.label,n&&vr[`is-${n}`],t)})})});A_.displayName="Field.VisualLabel"});var Rt={};yt(Rt,{Control:()=>Z7,Description:()=>U7,Details:()=>q7,Item:()=>D7,Label:()=>H7,Root:()=>N7,VisualLabel:()=>A_});var tD=a(()=>{"use strict";A7();L7();B7();W7();Y7();J7();eD()});var oD,nD,wp,M_=a(()=>{"use strict";mo();we();oD=c(ye(),1);xr();nD=c(S(),1),wp=(0,oD.forwardRef)(function({className:t,children:o,...n},r){return(0,nD.jsx)(ze.Group,{className:G(rt.group,t),ref:r,...n,children:o})})});var rD,O_,vp,D_=a(()=>{"use strict";mo();we();rD=c(ye(),1);Mc();xr();O_=c(S(),1),vp=(0,rD.forwardRef)(function({className:t,children:o,...n},r){return(0,O_.jsx)(Jr,{variant:"heading-sm",className:G(rt["group-label"],t),render:(0,O_.jsx)(ze.GroupLabel,{ref:r,...n}),children:o})})});var iD,sD,aD,ta,Ph=a(()=>{"use strict";we();iD=c(ye(),1);Mc();xr();sD=c(S(),1),aD=Symbol(),ta=(0,iD.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,sD.jsx)(Jr,{ref:o,variant:"body-sm",className:G(rt["item-description"],n),...i})})});var cD,L_,oa,Ih=a(()=>{"use strict";mo();we();cD=c(ye(),1);Mc();xr();L_=c(S(),1),oa=(0,cD.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,L_.jsx)(Jr,{ref:i,variant:"body-md",render:(0,L_.jsx)(ze.ItemText,{render:n}),className:G(rt["item-label"],o),...r,children:t})})});var lD,Hc,NX,dD,pD=a(()=>{"use strict";mo();we();lD=c(ye(),1);et();J8();nr();xr();Lr();zi();Ph();Ih();Hc=c(S(),1),NX={Label:oa,Description:ta,descriptionValidationToken:aD,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},dD=(0,lD.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:f,itemAriaProps:u}=M0(r,NX,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,Hc.jsxs)(ze.Item,{className:G(Ht.div,co["box-sizing"],rt.item,n==="small"&&rt["is-size-small"],t),value:o,ref:p,...u,...d,children:[(0,Hc.jsx)("span",{className:rt["item-icon"],children:(0,Hc.jsx)(qe,{icon:Od,className:rt["item-indicator-icon"],size:20})}),(0,Hc.jsx)("div",{className:rt["item-text"],children:f})]})})});var uD,fD,Nh,V_=a(()=>{"use strict";mo();uD=c(ye(),1);W0();fD=c(S(),1),Nh=(0,uD.forwardRef)(function({container:t,...o},n){return(0,fD.jsx)(ze.Portal,{container:t===void 0?Sh():t,...o,ref:n})})});function H_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&MX(document)),e.__wpStyleRuntime}function AX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${F_}]`))if(o.getAttribute(F_)===t)return!0;return!1}function mD(e,t,o){if(!e.head)return;let n=H_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(AX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function MX(e){let t=H_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)mD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function OX(e,t){let o=H_();o.styles.set(e,t);for(let n of o.documents.keys())mD(n,e,t)}var F_,Ah,B_=a(()=>{"use strict";F_="data-wp-hash";typeof process>"u",OX("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Ah={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var gD,hD,Mh,j_=a(()=>{"use strict";we();mo();gD=c(ye(),1);Lr();xr();B_();pO();hD=c(S(),1),Mh=(0,gD.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,hD.jsx)(ze.Positioner,{...dO,...n,alignItemWithTrigger:o,ref:r,className:G(co["box-sizing"],Ah.positioner,o&&rt["is-align-item-with-trigger"],t)})})});var bD,_p,xD,yD=a(()=>{"use strict";mo();we();bD=c(ye(),1);V_();j_();V0();xr();sO();B_();_p=c(S(),1),xD=(0,bD.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,_p.jsx)(ze.Popup,{ref:l,className:G(rt.popup,iO(r),t),...s,children:(0,_p.jsx)(ze.List,{className:G(rt["list-chrome"],rt["list-scroller"],Ah.list),children:i})}),p=Oc(n,(0,_p.jsx)(Mh,{}),d);return Oc(o,(0,_p.jsx)(Nh,{}),p)})});function wD(e){let t=mO(e);return(0,z_.jsx)(Rh,{children:(0,z_.jsx)(ze.Root,{...e,...t})})}var z_,vD=a(()=>{"use strict";mo();$0();gO();z_=c(S(),1)});var _D,SD,Oh,U_=a(()=>{"use strict";mo();we();_D=c(ye(),1);xr();SD=c(S(),1),Oh=(0,_D.forwardRef)(function({className:t,orientation:o,...n},r){return(0,SD.jsx)(ze.Separator,{ref:r,className:G(rt.separator,t),...n})})});var RD,CD,Bc,kD,ED=a(()=>{"use strict";mo();we();RD=c(ye(),1);et();CD=c($e(),1);Cd();P7();Vc();zi();Bc=c(S(),1),kD=(0,RD.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,CD.__)("Select"),...s},l){return(0,Bc.jsx)(jn,{className:G(ji["outset-ring--focus-within-except-active"],ea["trigger-wrapper"],n==="minimal"&&ea["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Bc.jsxs)(ze.Trigger,{...s,className:G(ea.trigger,n==="minimal"&&ea["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,Bc.jsx)(ze.Value,{placeholder:i,className:ea["trigger-value"],children:r}),(0,Bc.jsx)(qe,{className:ea["trigger-caret"],icon:$s,size:18})]})})})});var zn={};yt(zn,{Group:()=>wp,GroupLabel:()=>vp,Item:()=>dD,ItemDescription:()=>ta,ItemLabel:()=>oa,Popup:()=>xD,Portal:()=>Nh,Positioner:()=>Mh,Root:()=>wD,Separator:()=>Oh,Trigger:()=>kD});var TD=a(()=>{"use strict";M_();D_();pD();Ph();Ih();yD();V_();j_();vD();U_();ED()});function $_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&LX(document)),e.__wpStyleRuntime}function DX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${W_}]`))if(o.getAttribute(W_)===t)return!0;return!1}function PD(e,t,o){if(!e.head)return;let n=$_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(DX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(W_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function LX(e){let t=$_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)PD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function VX(e,t){let o=$_();o.styles.set(e,t);for(let n of o.documents.keys())PD(n,e,t)}var W_,G_,ID=a(()=>{"use strict";W_="data-wp-hash";typeof process>"u",VX("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");G_={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function FX(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Lh,jc,Dh,Sp,Vh,ND=a(()=>{"use strict";we();Lh=c(Yr(),1),jc=c(ye(),1),Dh=c($e(),1);et();a_();Th();Vc();E7();ID();Sp=c(S(),1);Vh=(0,jc.forwardRef)(function({className:t,"aria-label":o,placeholder:n=(0,Dh.__)("Search"),autoComplete:r="off",...i},s){let l=(0,jc.useRef)(null),d=(0,Lh.useMergeRefs)([l,s]),[p,f]=(0,jc.useState)(!1);(0,Lh.useIsomorphicLayoutEffect)(()=>{f(!!l.current?.labels?.length)});let u=()=>{let m=l.current;m&&(m.focus(),FX(m))};return(0,Sp.jsx)(qi,{ref:d,type:"search",className:G(G_["search-input"],t),"aria-label":o??(p?void 0:(0,Dh.__)("Search")),placeholder:n,autoComplete:r,prefix:(0,Sp.jsx)(C_,{}),suffix:(0,Sp.jsx)(jn.Slot,{padding:"minimal",className:G_["clear-slot"],children:(0,Sp.jsx)(Ue,{icon:R1,label:(0,Dh.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var AD=a(()=>{"use strict";ND()});function Y_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&BX(document)),e.__wpStyleRuntime}function HX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${q_}]`))if(o.getAttribute(q_)===t)return!0;return!1}function MD(e,t,o){if(!e.head)return;let n=Y_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(HX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(q_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function BX(e){let t=Y_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)MD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function jX(e,t){let o=Y_();o.styles.set(e,t);for(let n of o.documents.keys())MD(n,e,t)}var q_,Ki,OD=a(()=>{"use strict";q_="data-wp-hash";typeof process>"u",jX("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');Ki={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var DD,na,Qr,zX,UX,Fh,LD=a(()=>{"use strict";Iv();we();DD=c(ye(),1),na=c(ne(),1);Lr();OD();Qr=c(S(),1),zX=(0,Qr.jsx)(na.SVG,{className:G(Ki.label,Ki["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qr.jsx)(na.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),UX=(0,Qr.jsx)(na.SVG,{className:G(Ki.label,Ki["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qr.jsx)(na.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Fh=(0,DD.forwardRef)(function({className:t,...o},n){return(0,Qr.jsxs)(vd.Root,{ref:n,className:G(co["box-sizing"],Ki.root,t),...o,children:[(0,Qr.jsxs)("span",{className:Ki.labels,children:[zX,UX]}),(0,Qr.jsx)(vd.Thumb,{className:Ki.thumb})]})})});var VD=a(()=>{"use strict";LD()});function X_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$X(document)),e.__wpStyleRuntime}function WX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${K_}]`))if(o.getAttribute(K_)===t)return!0;return!1}function FD(e,t,o){if(!e.head)return;let n=X_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(WX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(K_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function $X(e){let t=X_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)FD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function GX(e,t){let o=X_();o.styles.set(e,t);for(let n of o.documents.keys())FD(n,e,t)}var K_,Z_,HD=a(()=>{"use strict";K_="data-wp-hash";typeof process>"u",GX("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");Z_={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var Q_,J_,qX,Hh,BD=a(()=>{"use strict";br();we();Q_=c(ye(),1);HD();Th();nr();J_=c(S(),1),qX=(0,Q_.forwardRef)(function({render:t,...o},n){return go({render:t,defaultTagName:"textarea",ref:n,props:o})}),Hh=(0,Q_.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,J_.jsx)(qi,{ref:f,className:G(Z_.wrapper,t),style:l,render:(0,J_.jsx)(qX,{className:G(Ht.textarea,Z_.textarea),rows:s,...p,render:i}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var jD=a(()=>{"use strict";BD()});var Xi=a(()=>{"use strict";tD();Th();Vc();TD();AD();VD();jD()});var zD=a(()=>{"use strict"});function tS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&KX(document)),e.__wpStyleRuntime}function YX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${eS}]`))if(o.getAttribute(eS)===t)return!0;return!1}function UD(e,t,o){if(!e.head)return;let n=tS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(YX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(eS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function KX(e){let t=tS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)UD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function XX(e,t){let o=tS();o.styles.set(e,t);for(let n of o.documents.keys())UD(n,e,t)}var eS,WD,$D=a(()=>{"use strict";eS="data-wp-hash";typeof process>"u",XX("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");WD={root:"df5861c8fb684609__root"}});var GD,ra,Rp,qD=a(()=>{"use strict";we();GD=c(ye(),1);Xi();$D();ra=c(S(),1),Rp=(0,GD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ra.jsxs)(Rt.Root,{className:G(WD.root,t),children:[(0,ra.jsx)(Rt.Label,{hideFromVision:i,children:o}),(0,ra.jsx)(qi,{ref:l,...s}),n&&(0,ra.jsx)(Rt.Description,{children:n}),r&&(0,ra.jsx)(Rt.Details,{children:r})]})})});var YD=a(()=>{"use strict";qD()});var KD=a(()=>{"use strict"});var XD,ZD,Cp,oS=a(()=>{"use strict";XD=c(ye(),1);Xi();ZD=c(S(),1),Cp=(0,XD.forwardRef)(function(t,o){return(0,ZD.jsx)(zn.Item,{ref:o,...t})})});var JD,QD,kp,nS=a(()=>{"use strict";JD=c(ye(),1);Xi();QD=c(S(),1),kp=(0,JD.forwardRef)(function(t,o){return(0,QD.jsx)(zn.Trigger,{ref:o,...t})})});var eL,wn,ZX,tL,oL=a(()=>{"use strict";br();eL=c(ye(),1);Xi();oS();nS();wn=c(S(),1),ZX=(0,wn.jsx)(kp,{}),tL=(0,eL.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:f="default",trigger:u,...m},h){let b=go({render:u??ZX,ref:h,props:{placeholder:d,size:f}});return(0,wn.jsxs)(Rt.Root,{className:t,children:[(0,wn.jsx)(Rt.Label,{hideFromVision:l,children:r}),(0,wn.jsxs)(zn.Root,{items:n,...m,children:[b,(0,wn.jsx)(zn.Popup,{width:p,children:o!==void 0?o:n?.map(w=>(0,wn.jsxs)(Cp,{value:w,label:w.label,disabled:w.disabled,children:[(0,wn.jsx)(zn.ItemLabel,{children:w.label}),w.description?(0,wn.jsx)(zn.ItemDescription,{children:w.description}):null]},w.value??"null"))})]}),i&&(0,wn.jsx)(Rt.Description,{children:i}),s&&(0,wn.jsx)(Rt.Details,{children:s})]})})});var nL,rL=a(()=>{"use strict";oL();M_();D_();Ph();Ih();U_();oS();nS();kp.displayName="SelectControl.Trigger";wp.displayName="SelectControl.Group";vp.displayName="SelectControl.GroupLabel";Cp.displayName="SelectControl.Item";oa.displayName="SelectControl.ItemLabel";ta.displayName="SelectControl.ItemDescription";nL=Object.assign(tL,{Trigger:kp,Group:wp,GroupLabel:vp,Item:Cp,ItemLabel:oa,ItemDescription:ta,Separator:Oh})});function iS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&QX(document)),e.__wpStyleRuntime}function JX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${rS}]`))if(o.getAttribute(rS)===t)return!0;return!1}function iL(e,t,o){if(!e.head)return;let n=iS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(JX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(rS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function QX(e){let t=iS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)iL(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function eZ(e,t){let o=iS();o.styles.set(e,t);for(let n of o.documents.keys())iL(n,e,t)}var rS,Ep,sL=a(()=>{"use strict";rS="data-wp-hash";typeof process>"u",eZ("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Ep={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Bh,vn,tZ,oZ,sS,aL=a(()=>{"use strict";we();Bh=c(ye(),1);Xi();Eh();sL();vn=c(S(),1),tZ=(0,vn.jsx)(xn,{gap:"sm",align:"start"}),oZ=({isStack:e,...t})=>e?(0,vn.jsx)(xn,{direction:"column",gap:"xs",...t}):(0,vn.jsx)(Bh.Fragment,{...t}),sS=(0,Bh.forwardRef)(function({label:t,description:o,details:n,hideLabelFromVision:r,className:i,name:s,...l},d){let p=!!o||!!n;return(0,vn.jsxs)(Rt.Root,{name:s,className:G(Ep.root,i),render:tZ,children:[(0,vn.jsx)("div",{className:Ep["switch-wrapper"],children:(0,vn.jsx)(Fh,{ref:d,className:Ep.switch,...l})}),(0,vn.jsxs)(oZ,{isStack:p,children:[(0,vn.jsx)(Rt.Label,{variant:"plain",hideFromVision:r,className:Ep.label,children:t}),o&&(0,vn.jsx)(Rt.Description,{children:o}),n&&(0,vn.jsx)(Rt.Details,{children:n})]})]})})});var cL=a(()=>{"use strict";aL()});var lL,ia,aS,dL=a(()=>{"use strict";lL=c(ye(),1);Xi();ia=c(S(),1),aS=(0,lL.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ia.jsxs)(Rt.Root,{className:t,children:[(0,ia.jsx)(Rt.Label,{hideFromVision:i,children:o}),(0,ia.jsx)(Hh,{ref:l,...s}),n&&(0,ia.jsx)(Rt.Description,{children:n}),r&&(0,ia.jsx)(Rt.Details,{children:r})]})})});var pL=a(()=>{"use strict";dL()});var uL=a(()=>{"use strict"});var fL=a(()=>{"use strict"});var mL=a(()=>{"use strict";uL();fL()});var gL=a(()=>{"use strict";Xi();zD();YD();KD();rL();cL();pL();mL()});var hL=a(()=>{"use strict"});var wt=a(()=>{"use strict";a7();Zv();o7();c7();gL();zi();a_();t_();hL();$v();Eh();Mc();mp()});var At=Ze((e9e,bL)=>{"use strict";bL.exports=window.wp.components});var jh=Ze((t9e,xL)=>{"use strict";xL.exports=window.wp.commands});var zc=Ze((o9e,yL)=>{"use strict";yL.exports=window.wp.notices});var cS=Ze((n9e,wL)=>{"use strict";wL.exports=window.wp.plugins});var vL,Uc,zh=a(()=>{"use strict";vL=c(I(),1),Uc=(0,vL.createContext)({})});function SL({title:e,...t}){let o=(0,_L.useMemo)(()=>({title:e}),[e]);return(0,lS.jsx)(fo.Root,{...t,children:(0,lS.jsx)(Uc.Provider,{value:o,children:t.children})})}var _L,lS,RL=a(()=>{"use strict";Vi();_L=c(I(),1);zh();lS=c(S(),1)});var CL,EL,kL,TL=a(()=>{"use strict";CL=c(I(),1);Vi();EL=c(S(),1),kL=(0,CL.forwardRef)(function(t,o){return(0,EL.jsx)(fo.Trigger,{ref:o,...t})})});var _r,Tp=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}_r={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Uh,Pp,PL,IL=a(()=>{"use strict";Uh=c(I(),1);we();Vi();Tp();zh();Pp=c(S(),1),PL=(0,Uh.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,Uh.useContext)(Uc);return(0,Pp.jsxs)(fo.Portal,{children:[(0,Pp.jsx)(fo.Backdrop,{className:_r.backdrop}),(0,Pp.jsx)(fo.Popup,{ref:i,className:G(_r.popup,t,o&&_r[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var NL,ML,AL,OL=a(()=>{"use strict";NL=c(I(),1);we();Tp();ML=c(S(),1),AL=(0,NL.forwardRef)(function({className:t,...o},n){return(0,ML.jsx)("div",{ref:n,className:G(_r.header,t),...o})})});var Wh,LL,DL,VL=a(()=>{"use strict";Wh=c(I(),1);Vi();Tp();zh();LL=c(S(),1),DL=(0,Wh.forwardRef)(function(t,o){let{title:n}=(0,Wh.useContext)(Uc);return(0,LL.jsx)(fo.Title,{ref:o,className:_r.heading,...t,children:n})})});var FL,HL,dS,BL,jL=a(()=>{"use strict";FL=c(I(),1);Vi();et();HL=c($e(),1);wt();dS=c(S(),1),BL=(0,FL.forwardRef)(function(t,o){return(0,dS.jsx)(fo.Close,{ref:o,render:(0,dS.jsx)(Ue,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:k1,label:(0,HL.__)("Close","wpds")})})})});var zL,pS,UL,WL=a(()=>{"use strict";zL=c(I(),1);Vi();wt();pS=c(S(),1),UL=(0,zL.forwardRef)(function({render:t,...o},n){return(0,pS.jsx)(fo.Close,{ref:n,render:(0,pS.jsx)(ho,{render:t}),...o})})});var $L,qL,GL,YL=a(()=>{"use strict";$L=c(I(),1);we();Tp();qL=c(S(),1),GL=(0,$L.forwardRef)(function({className:t,children:o,...n},r){return(0,qL.jsx)("div",{ref:r,className:G(_r.footer,t),...n,children:o})})});var ei={};yt(ei,{Action:()=>UL,CloseIcon:()=>BL,Footer:()=>GL,Header:()=>AL,Heading:()=>DL,Popup:()=>PL,Root:()=>SL,Trigger:()=>kL});var KL=a(()=>{"use strict";RL();TL();IL();OL();VL();jL();WL();YL()});var XL=a(()=>{"use strict"});var Sr,Wc=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Sr={"box-sizing":"kgxacW-box-sizing"}});var $h,uS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}$h={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var ZL=a(()=>{"use strict"});var ti,fS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ti={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var JL,QL=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}JL={input:"d-Zr1W-input"}});var oi,mS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}oi={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function t3(){return(0,Gh.useContext)(e3)}function gS({type:e,children:t}){return t==null?null:(0,o3.jsx)(e3.Provider,{value:e,children:t})}var Gh,o3,e3,hS=a(()=>{"use strict";Gh=c(I(),1),o3=c(S(),1),e3=(0,Gh.createContext)(null)});var n3,Ip,r3,i3=a(()=>{"use strict";we();n3=c(I(),1);Wc();mS();hS();Ip=c(S(),1),r3=(0,n3.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Ip.jsxs)("div",{ref:p,className:G(Sr["box-sizing"],oi["input-layout"],oi[`is-size-${r}`],n&&oi["is-disabled"],i&&oi["is-borderless"],t),...d,children:[(0,Ip.jsx)(gS,{type:"prefix",children:s}),o,(0,Ip.jsx)(gS,{type:"suffix",children:l})]})})});var s3,a3,bS,c3=a(()=>{"use strict";we();s3=c(I(),1);mS();hS();a3=c(S(),1),bS=(0,s3.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=t3(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,a3.jsx)("div",{ref:i,className:G(oi["input-layout-slot"],oi[`is-${l}`],o!=="default"&&oi[`is-padding-${o}`],n),...r})});bS.displayName="InputLayout.Slot"});var qh,Yh=a(()=>{"use strict";i3();c3();qh=Object.assign(r3,{Slot:bS})});var l3,xS,yS,d3=a(()=>{"use strict";Im();we();l3=c(I(),1);uS();QL();Yh();xS=c(S(),1),yS=(0,l3.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,xS.jsx)(qh,{className:G($h["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,xS.jsx)(hd,{ref:l,className:JL.input,...s})})})});var wS=a(()=>{"use strict";d3()});var p3,u3=a(()=>{"use strict";p3=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var Zi,f3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Zi={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var m3=a(()=>{"use strict"});var Kh,g3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Kh={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var h3,iZ,Co,b3=a(()=>{"use strict";h3=c(I(),1);br();we();g3();iZ=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,Co=(0,h3.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=G(Kh.stack,Kh[`is-direction-${t}`],Kh[`is-${i}`]),f={"--wp-ui-stack-gap":iZ(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return go({render:s,ref:d,props:ot({style:f,className:p},l)})})});var vS=a(()=>{"use strict";b3()});var x3,_S,sZ,y3,w3=a(()=>{"use strict";we();mn();x3=c(I(),1);Wc();vS();_S=c(S(),1),sZ=e=>(0,_S.jsx)(Co,{...e,direction:"column",gap:2}),y3=(0,x3.forwardRef)(function({className:t,render:o=sZ,...n},r){return(0,_S.jsx)(_t.Root,{ref:r,className:G(Sr["box-sizing"],t),render:o,...n})})});var Np,SS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Np={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var v3,S3,_3,R3=a(()=>{"use strict";we();mn();v3=c(I(),1);SS();S3=c(S(),1),_3=(0,v3.forwardRef)(function({className:t,variant:o,...n},r){return(0,S3.jsx)(_t.Label,{ref:r,className:G(Np.label,o&&Np[`is-${o}`],t),...n})})});var C3,E3,k3,T3=a(()=>{"use strict";we();mn();C3=c(I(),1);SS();E3=c(S(),1),k3=(0,C3.forwardRef)(function({className:t,...o},n){return(0,E3.jsx)(_t.Description,{ref:n,className:G(Np.description,t),...o})})});var P3=a(()=>{"use strict"});var I3=a(()=>{"use strict"});var N3=a(()=>{"use strict"});var A3,M3,H8e,O3=a(()=>{"use strict";mv();A3=c(I(),1),M3=c(S(),1),H8e=(0,A3.forwardRef)(function(t,o){return(0,M3.jsx)(fv,{ref:o,...t})})});var D3,Ap,L3,V3=a(()=>{"use strict";mo();we();D3=c(I(),1);et();wt();fS();Wc();Ap=c(S(),1),L3=(0,D3.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,Ap.jsxs)(ze.Item,{className:G(Sr["box-sizing"],ti.item,ti["is-default"],ti[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,Ap.jsx)(qe,{icon:Od,className:G(ti["item-indicator-icon"]),size:n==="small"?20:24}),(0,Ap.jsx)(ze.ItemText,{children:r})]})})});var F3,H3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}F3={positioner:"wLaC4W-positioner"}});var B3,j3,sa,z3,U3=a(()=>{"use strict";mo();we();B3=c(I(),1),j3=c(Ca(),1);fS();Wc();H3();u3();sa=c(S(),1),z3=(0,B3.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,sa.jsx)(ze.Portal,{children:(0,sa.jsx)(ze.Positioner,{...p3,alignItemWithTrigger:!1,style:n,className:G(Sr["box-sizing"],F3.positioner,t),children:(0,sa.jsx)(j3.ThemeProvider,{children:(0,sa.jsx)(ze.Popup,{ref:i,className:ti.popup,...r,children:(0,sa.jsx)(ze.List,{className:ti.list,children:(0,sa.jsx)("div",{className:ti["list-scrollable-container"],children:o})})})})})})})});function W3(e){return(0,$3.jsx)(ze.Root,{...e})}var $3,G3=a(()=>{"use strict";mo();$3=c(S(),1)});var q3,$c,Y3,K3=a(()=>{"use strict";mo();we();q3=c(I(),1);et();wt();uS();f3();Yh();$c=c(S(),1),Y3=(0,q3.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,$c.jsx)(qh,{className:G($h["outset-ring--focus-within-except-active"],Zi["trigger-wrapper"],n==="minimal"&&Zi["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,$c.jsxs)(ze.Trigger,{...i,className:G(Zi.trigger,n==="minimal"&&Zi["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,$c.jsx)(ze.Value,{className:l=>G(Zi["trigger-value"],l.value===""&&Zi["is-placeholder"]),children:r}),(0,$c.jsx)(qe,{className:Zi["trigger-caret"],icon:$s,size:18})]})})})});var Ji={};yt(Ji,{Item:()=>L3,Popup:()=>z3,Root:()=>W3,Trigger:()=>Y3});var X3=a(()=>{"use strict";V3();U3();G3();K3()});var RS,Z3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}RS={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Xh,CS,lZ,vOe,J3=a(()=>{"use strict";we();Xh=c(I(),1);br();Z3();wS();CS=c(S(),1),lZ=(e,t)=>function(n){return typeof e=="function"?e(ot(n,t)):(0,Xh.cloneElement)(e,ot(n,t))},vOe=(0,Xh.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,CS.jsx)(yS,{className:G(RS.wrapper,t),style:l,render:lZ(i||(u=>(0,CS.jsx)("textarea",{...u})),{className:RS.textarea,ref:f,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var Zh=a(()=>{"use strict";ZL();m3();P3();I3();wS();Yh();N3();O3();X3();J3()});var Q3=a(()=>{"use strict"});function eV({className:e,label:t,description:o,children:n}){return(0,Mp.jsxs)(y3,{className:e,children:[(0,Mp.jsx)(_3,{children:t}),n,o&&(0,Mp.jsx)(k3,{children:o})]})}var Mp,tV=a(()=>{"use strict";w3();R3();T3();Mp=c(S(),1)});var oV=a(()=>{"use strict"});var nV=a(()=>{"use strict"});var Jh,kS,rV,ES=a(()=>{"use strict";Jh=c(I(),1),kS=(0,Jh.createContext)(void 0),rV=()=>(0,Jh.useContext)(kS)});var iV,sV,Op,TS=a(()=>{"use strict";iV=c(I(),1);Zh();ES();sV=c(S(),1),Op=(0,iV.forwardRef)(function({size:t,...o},n){let r=rV(),i=t??r;return(0,sV.jsx)(Ji.Item,{size:i,ref:n,...o})})});var aV,Qi,cV,lV=a(()=>{"use strict";aV=c(I(),1);Zh();tV();ES();TS();Qi=c(S(),1),cV=(0,aV.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,Qi.jsx)(eV,{className:t,label:r,description:i,children:(0,Qi.jsxs)(Ji.Root,{items:n,inputRef:p,...d,children:[(0,Qi.jsx)(Ji.Trigger,{size:s,children:l}),(0,Qi.jsx)(Ji.Popup,{children:(0,Qi.jsx)(kS.Provider,{value:s,children:o||n?.map(f=>(0,Qi.jsx)(Op,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var YOe,dV=a(()=>{"use strict";lV();TS();Op.displayName="SelectControl.Item";YOe=Object.assign(cV,{Item:Op})});var pV=a(()=>{"use strict"});var uV=a(()=>{"use strict";Zh();Q3();oV();nV();dV();pV()});var fV=a(()=>{"use strict"});var PS,mV=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}PS={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var gV,hV,Dp,bV,xV=a(()=>{"use strict";gV=c(I(),1);we();Bn();hV=c(Ca(),1);Wc();mV();Dp=c(S(),1),bV=(0,gV.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,Dp.jsx)(St.Portal,{children:(0,Dp.jsx)(St.Positioner,{align:t,side:o,sideOffset:n,style:s,className:G(Sr["box-sizing"],i,PS.positioner),children:(0,Dp.jsx)(hV.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Dp.jsx)(St.Popup,{ref:d,className:PS.popup,...l,children:r})})})})})});var yV,vV,wV,_V=a(()=>{"use strict";yV=c(I(),1);Bn();vV=c(S(),1),wV=(0,yV.forwardRef)(function({children:t,...o},n){return(0,vV.jsx)(St.Trigger,{ref:n,...o,children:t})})});function SV(e){return(0,RV.jsx)(St.Root,{...e})}var RV,CV=a(()=>{"use strict";Bn();RV=c(S(),1)});function kV({children:e,...t}){return(0,EV.jsx)(St.Provider,{...t,children:e})}var EV,TV=a(()=>{"use strict";Bn();EV=c(S(),1)});var aa={};yt(aa,{Popup:()=>bV,Provider:()=>kV,Root:()=>SV,Trigger:()=>wV});var PV=a(()=>{"use strict";xV();_V();CV();TV()});var es=a(()=>{"use strict";KL();XL();uV();vS();fV();PV()});function pZ(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function uZ(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function fZ(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function mZ(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function gZ(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function hZ(e=IV,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...IV,...t.context}}return e}function bZ(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function xZ(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function yZ(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var NV,IV,AV,MV=a(()=>{"use strict";NV=c(Be(),1);IV={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};AV=(0,NV.combineReducers)({routes:pZ,menuItems:uZ,metaMenuItems:fZ,dashboardWidgetTypes:mZ,dashboardDefaultLayout:gZ,dashboardContext:hZ,nudges:bZ,dashboardNotices:xZ,modals:yZ})});var IS={};yt(IS,{registerDashboardNotice:()=>IZ,registerMenuItem:()=>_Z,registerModal:()=>OZ,registerRoute:()=>wZ,registerSiteHubHelpMenuItem:()=>SZ,setDashboardContext:()=>TZ,setDashboardDefaultLayout:()=>MZ,setDashboardWidgetTypes:()=>EZ,setNudges:()=>PZ,unregisterDashboardNotice:()=>NZ,unregisterMenuItem:()=>CZ,unregisterModal:()=>DZ,unregisterRoute:()=>vZ,unregisterSiteHubHelpMenuItem:()=>RZ,updateDashboardNotice:()=>AZ,updateMenuItem:()=>kZ});function wZ(e){return{type:"REGISTER_ROUTE",route:e}}function vZ(e){return{type:"UNREGISTER_ROUTE",path:e}}function _Z(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function SZ(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function RZ(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function CZ(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function kZ(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function EZ(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function TZ(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function PZ(e){return{type:"SET_NUDGES",nudges:e}}function IZ(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function NZ(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function AZ(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function MZ(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function OZ(e){return{type:"REGISTER_MODAL",modal:e}}function DZ(e){return{type:"UNREGISTER_MODAL",id:e}}var OV=a(()=>{"use strict"});function DV(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var LV=a(()=>{"use strict"});var NS={};yt(NS,{getCurrentNudge:()=>zZ,getDashboardContext:()=>HZ,getDashboardDefaultLayout:()=>BZ,getDashboardNotices:()=>qZ,getDashboardWidgetTypes:()=>FZ,getMenuItems:()=>VZ,getMetaMenuItems:()=>$Z,getModals:()=>YZ,getNudgeByType:()=>UZ,getNudges:()=>jZ,getRoutes:()=>LZ,getSettingsRoute:()=>GZ});function LZ(e){return e.routes}function VZ(e){return e.menuItems}function FZ(e){return e.dashboardWidgetTypes}function HZ(e){return e.dashboardContext}function BZ(e){return e.dashboardDefaultLayout}function jZ(e){return e.nudges}function zZ(e){return e.nudges[0]??null}function UZ(e,t){return e.nudges?.find(n=>n.type===t)??null}function GZ(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function qZ(e){return e.dashboardNotices}function YZ(e){return e.modals}var VV,WZ,$Z,FV=a(()=>{"use strict";VV=c(Be(),1);LV();WZ=[],$Z=(0,VV.createSelector)((e,t)=>DV(e.metaMenuItems).find(({id:r})=>r===t)?.children??WZ,e=>[e.metaMenuItems])});var Qh,KZ,XZ,Ce,Jo=a(()=>{"use strict";Qh=c(Be(),1);MV();OV();FV();KZ="spacepress-admin",XZ={reducer:AV,actions:IS,selectors:NS},Ce=(0,Qh.createReduxStore)(KZ,XZ);(0,Qh.register)(Ce)});var cF=Ze((_De,aF)=>{"use strict";aF.exports=window.wp.htmlEntities});var dF=Ze((SDe,lF)=>{"use strict";lF.exports=window.wp.keycodes});function FS(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(pF);for(let n of Object.values(pF)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function HS(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function uF(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function ri(e,t,o=4.5){let n=uF(HS(e,t)),r=uF(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function fF(e){let t=FS();if(!t){e();return}let o=!1;for(let u of["primary","destructive"]){let m=t[u+"-fg"],h=t[u];((h[3]??1)<1||!ri(m,h)||!ri(m,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(o=!0))}let n=o?FS():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=u=>["field","muted","muted-hover"].filter(m=>r.some(h=>{let b=HS(u[m],h);return!ri(u.fg,b)||!ri(u["muted-fg"],b)})),s=i(n),l=u=>r.every(m=>ri(u["muted-fg"],m)),d=r.every(u=>(u[3]??1)===1&&ri(n.fg,u)&&ri(n.ring,u,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let u=FS();d=!!u&&l(u)&&!i(u).length}let p=u=>r.every(m=>{let h=n[u+"-text"];return ri(h,m)&&ri(h,HS(n[u+"-soft"],m))}),f=!p("destructive");f&&e("destructive-text","destructive-soft"),(!d||!p("warning")||f&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var pF,mF=a(()=>{"use strict";pF={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as pJ,setHostThemeColorSettings as uJ}from"@spacepress-admin/admin-toolkit";function Un(){return ns}function Kc(e){return`${e.pathname}${e.search}${e.hash}`}function hF(e){return e==="light"||e==="dark"?e:void 0}function mJ(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function bF(e,t){jS=e,uJ(e?pJ[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;BS.delete(i)&&o.style.removeProperty(i)};for(let r of gF){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;mJ(s)?(o.style.setProperty(i,s),BS.add(i)):n(r)}BS.size&&fF((...r)=>{for(let i of r.length?r:gF)n(i)})}function zS(){let e=new URLSearchParams;return ns&&(e.set("embed","1"),jS&&e.set("theme",jS)),e}function yF(e){if(!ns)return e;let t=new URL(e,window.location.origin);for(let[o,n]of zS())t.searchParams.set(o,n);return Kc(t)}function US(e){let t=new URL(e,window.location.origin);for(let o of fJ)t.searchParams.delete(o);return Kc(t)}function WS(e){window.parent!==window&&window.parent.postMessage(e,"*")}function wF(e){ns&&(WS({type:xF?"spacepress:route":"spacepress:ready",route:e}),xF=!0)}function vF(e){ns&&WS({type:"spacepress:title",title:e})}function $S(e){_F=e,ns&&WS({type:"spacepress:dirty",dirty:e})}function SF(e){ns=e.embed===!0,ns&&(document.documentElement.classList.add("is-embedded"),bF(hF(e.theme)),window.spPrepared?.then(()=>$S(_F)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=hF(n);i&&bF(i,r)}))}var fJ,gF,ns,jS,BS,xF,_F,ii=a(()=>{"use strict";mF();fJ=["embed","theme"],gF=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],ns=!1,BS=new Set;xF=!1;_F=!1});function CF(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function gJ(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function kF(e){let t=CF();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=gJ(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}RF=t}function Fp(){return RF??CF()}var RF,Hp=a(()=>{"use strict"});function qS(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function PF(e){try{return decodeURIComponent(e)}catch{return e}}function xJ(e,t){let o=qS(PF(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function yJ(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=Fp();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function IF(e){return yJ().some(t=>xJ(e,t))}function YS(e){return e&&typeof e=="object"?e:{}}function Bp(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>hJ||!t.startsWith("/")||t.startsWith("//")||EF.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(bJ.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return TF.test(o)||TF.test(n)||EF.test(n)||IF(qS(n))?null:t}function wJ(e){let t=new URLSearchParams(e),o=Bp(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return Bp(r.searchParams.get("return"))}catch{return null}return null}function vJ(){return Bp(YS(window.history.state)[GS])}function ab(e,t=Xc){return t?{...YS(e),[GS]:t}:e}function _J(e=Xc){if(e)try{let t=window.history.state;if(YS(t)[GS]===e)return;window.history.replaceState(ab(t,e),"")}catch{}}function NF(e={}){if(Un()){Xc=null;return}let t=Bp(e.return_path)??wJ(window.location.search);if(t){Xc=t,_J(t);return}Xc=vJ()}function la(){return Xc}function KS(e,t){let o=e??"/",n=Bp(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=qS(PF(i.pathname));return IF(s)?o:i.href}catch{return o}}function XS(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Kc(t)):e}var GS,hJ,EF,bJ,TF,Xc,jp=a(()=>{"use strict";ii();Hp();GS="spAdminReturnPath",hJ=1024,EF=/[\\\x00-\x20\x7f]/,bJ=/%(?![0-9a-fA-F]{2})/,TF=/(?:^|\/)\.\.(?:\/|$)/,Xc=null});function GJ(e){return rR.add(e),()=>rR.delete(e)}function mb(){return(0,ZF.useSyncExternalStore)(GJ,()=>as)}function Up(e){as&&window.parent.postMessage({type:"spacepress:navigate",action:e},as.origin)}function iR(e){as&&window.parent.postMessage({type:"spacepress:editor",active:e},as.origin)}function JF(e){if(!Un()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){as={origin:o.origin,compact:n.compact};for(let r of rR)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&as?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),as=void 0}}var ZF,as,rR,sR=a(()=>{"use strict";ZF=c(I(),1);ii();rR=new Set});var Wp=Ze((LLe,rH)=>{"use strict";rH.exports=window.wp.hooks});var ci=Ze((ULe,aH)=>{"use strict";aH.exports=window.wp.editor});var lH=Ze((WLe,cH)=>{"use strict";cH.exports=window.wp.mediaUtils});var dH=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as pQ,viewToQuery as uQ}from"@spacepress-admin/admin-toolkit";function fQ(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function bQ({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,xb.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,Qo.useState)(e),f=(0,yb.useRegistry)(),{record:u,hasResolved:m}=(0,ga.useEntityRecord)("root","postType",t),h=(0,yb.useSelect)(O=>O(ga.store).canUser("create",{kind:"postType",name:t}),[t]),[b,w]=(0,Qo.useState)();(0,Qo.useEffect)(()=>{if(m&&!b){let O=u?.default_view??pH;w({...O,type:"pickerGrid",layout:{}})}},[u?.default_view,m,b]);let g=(0,Qo.useMemo)(()=>b?uQ(b,t):{},[t,b]),x=(0,Qo.useMemo)(()=>({...g,...o}),[g,o]),{isLoading:y,fields:R}=s({postType:t}),{records:v,totalItems:_,totalPages:C,hasResolved:k}=gQ("postType",t,x,{enabled:m&&!!b}),T=(0,Qo.useMemo)(()=>[{id:"select",label:(0,xb.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let O={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},j=await f.resolveSelect(ga.store).getEntityRecords("postType",t,O),M=r?j:j?.[0];M&&n(M)},supportsBulk:!!r}],[r,n,f,d,t,o]),P=(0,Qo.useCallback)(O=>{m&&w(O)},[w,m]);return(0,cs.jsxs)(cs.Fragment,{children:[h&&u&&"import_handler"in u&&(0,cs.jsx)(uH.DropZone,{onFilesDrop:O=>{let A=O,j=o?.media_type;if(j){let M=Array.isArray(j)?j:j.split(",");A=O.filter(V=>M.some(N=>V.type===N||V.type.startsWith(N.replace("*",""))))}A.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(M=>{fQ(M)&&M.default(f,A)}).catch(M=>{console.error("Error loading import handler:",M)})},label:(0,xb.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,cs.jsx)(l,{data:v??[],fields:R,view:b??pH,actions:T,defaultLayouts:{pickerGrid:{}},onChangeView:P,isLoading:!m||!k||y,paginationInfo:{totalItems:_??0,totalPages:C??0},selection:d,onChangeSelection:p,getItemId:hQ,itemListLabel:i})]})}var Qo,ga,xb,uH,yb,cs,mQ,gQ,hQ,pH,xQ,fH,mH=a(()=>{"use strict";Qo=c(I(),1),ga=c(Jt(),1),xb=c($e(),1),uH=c(At(),1),yb=c(Be(),1);dH();cs=c(S(),1);mQ=pQ(ga.privateApis),gQ=mQ.useEntityRecordsWithPermissions,hQ=e=>e.id.toString(),pH={type:"pickerGrid",page:1,search:""};xQ=(0,Qo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,cs.jsx)(bQ,{...n,usePostFields:e,DataViewsPicker:t})}}}),fH=xQ});var gH=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function hR({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,wb.useState)(!1),l=(0,wH.useRegistry)(),d=(0,wb.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,kr.jsxs)(kr.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,kr.jsx)(tl.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,$p.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,kr.jsx)(tl.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let f=p.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(l,u)).catch(m=>{let h=m instanceof Error&&m.message?m.message:(0,$p.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(vH.store).createErrorNotice(h,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,kr.jsx)(tl.Button,{icon:P0,onClick:p,children:(0,$p.__)("Upload","spacepress-admin")})}),children:(0,kr.jsx)(bH.Suspense,{fallback:null,children:(0,kr.jsx)(fH,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map(hH):hH(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,$p.__)("Media list","spacepress-admin")})})})]})}var bH,xH,tl,wb,yH,$p,wH,vH,kr,yQ,hH,vb=a(()=>{"use strict";bH=c(I(),1),xH=c(Wp(),1),tl=c(At(),1),wb=c(ye(),1),yH=c(lH(),1),$p=c($e(),1);et();wH=c(Be(),1),vH=c(zc(),1);mH();gH();kr=c(S(),1),yQ=e=>({...(0,yH.transformAttachment)(e),type:e.media_type}),hH=e=>yQ(e);(0,xH.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>hR,10)});import{useEntityValidity as wQ}from"@spacepress-admin/admin-toolkit";import{useParams as _H}from"@wordpress/route";function vQ(){let e=_H({from:"/collections/$collection/$slug",shouldThrow:!1}),t=_H({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,ol.useSelect)(i=>{let s=i(Gp.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,ha.jsx)(Er.Suspense,{fallback:null,children:(0,ha.jsx)(SQ,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function _Q({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:f,collectionSpec:u,defaults:m,fromNative:h,toNative:b,useLoad:w,object:g,map:x}=r,[y]=(0,Er.useState)(()=>new i),{setIsEntityValid:R}=wQ(),{lockPostSaving:v,unlockPostSaving:_,lockPostAutosaving:C,unlockPostAutosaving:k}=(0,ol.useDispatch)(Gp.store),T=w(()=>u(e),[e]),{base:P,edited:O,pending:A}=(0,ol.useSelect)(B=>{let L=B(bR.store);return{base:L.getEntityRecord("postType",t,o),edited:L.getEditedEntityRecord("postType",t,o),pending:L.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:j}=(0,ol.useDispatch)(bR.store),{record:M,values:V,omit:N}=(0,Er.useMemo)(()=>{let B=P&&O&&{...O,meta:{...x(g(P).meta??{}),...x(g(O).meta??{})}},L=T.kind==="ready"&&B?h(T.value,B):void 0;if(!n&&T.kind==="ready"&&L){let{role:Y}=f(),$=m(T.value.columns,F=>p(F.create,Y)),Q=h(T.value,A??{});for(let[F,W]of Object.entries($))L[F]==null&&!(F in Q)&&(L[F]=W)}let H=T.kind==="ready"?[T.value.primaryKey,T.value.title??"",T.value.content??"",T.value.slug??"","status","publishedAt"]:[];return{record:B,values:L,omit:H}},[T,P,O,A,n,p,f,m,h,x,g]),D=l(T.kind==="ready"&&V?{fields:T.value.columns,values:V,objects:y,omit:N,editing:n}:void 0),X=D.valid;return(0,Er.useEffect)(()=>{let B=`spacepress-fields:${e}/${o}`;return R(X),X||(v(B),C(B)),()=>{_(B),k(B),R(!0)}},[X,e,o,R,v,_,C,k]),M?(0,ha.jsx)(Gp.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:T.kind!=="ready"?(0,ha.jsx)(d,{state:T}):(0,ha.jsx)(s,{fields:T.value.columns,editing:n,values:V??{},objects:y,jsonDrafts:D,omit:N,onChange:(B,L)=>{let H=b(T.value,{[B]:L});j("postType",t,o,{...H,...H.meta?{meta:{...x(g(A??{}).meta??{}),...g(H.meta??{})}}:{}})}})}):null}var Er,SH,Gp,ol,bR,ha,SQ,RH=a(()=>{"use strict";Er=c(I(),1),SH=c(cS(),1),Gp=c(ci(),1),ol=c(Be(),1),bR=c(Jt(),1),ha=c(S(),1);SQ=(0,Er.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,ha.jsx)(_Q,{...o,collection:n,schemaMod:e})}}});(0,SH.registerPlugin)("spacepress-admin-content-fields",{render:vQ})});import{unlock as RQ}from"@spacepress-admin/admin-toolkit";var CH,kH=a(()=>{"use strict";CH=c(Wp(),1);(0,CH.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=RQ(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});var li=a(()=>{"use strict"});var kQ,l3e,ls=a(()=>{"use strict";li();kQ=new Map([["published","publish"],["scheduled","future"]]),l3e=new Map([...kQ].map(([e,t])=>[t,e]))});var PH,EQ,ds=a(()=>{"use strict";PH=c(S(),1),EQ=c(I(),1)});var IH,nl,m3e,ba=a(()=>{"use strict";IH=c(S(),1),nl=c(I(),1);ls();ds();m3e=(0,nl.createContext)(null)});function Wt(e,t="default",o){return{...TQ[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",o].filter(Boolean).join(" ")}}var TQ,Gn=a(()=>{"use strict";TQ={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var NH,AH,x3e,wR=a(()=>{"use strict";NH=c(S(),1),AH=c(I(),1);Gn();x3e=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var _R,di,T3e,SR=a(()=>{"use strict";_R=c(S(),1),di=c(I(),1);Gn();ls();li();ba();wR();ds();T3e=(0,di.createContext)(null)});function RR(e,t){return t?t.kind==="text"?pi(e).trim()?[pi(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(o=>RR(o,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([o,n])=>RR(e[o],n)):[]:[]}function OH(e,t,o,n){let r=e.map(s=>({title:s.some(l=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[l]?.label??"")),text:s.flatMap(l=>RR(o[l],t[l])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r[0];return{title:i?.text??`Section ${n+1}`,summary:r.find(s=>s!==i)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function MQ({path:e,field:t,value:o,...n}){let{onChange:r,createItem:i,activePath:s}=n,l=Array.isArray(o)?o:[],d=t.item??{kind:"text"},p=u=>{let m=l.slice();u(m),r(e,m)},f=(u,m)=>p(h=>h.splice(m,0,...h.splice(u,1)));return(0,he.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,he.jsx)("legend",{children:t.label}),l.map((u,m)=>{let h=`${e}.${m}`,b=`${t.label??"Item"} ${m+1}`,w=s===h||s?.startsWith(h+".");return(0,he.jsxs)("div",{className:"sp-ui-content-item","data-active":w||void 0,children:[(0,he.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,he.jsx)("span",{children:m+1}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:yc,label:`Move ${b} up`,disabled:m===0,onClick:()=>f(m,m-1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:xc,label:`Move ${b} down`,disabled:m===l.length-1,onClick:()=>f(m,m+1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:Fd,label:`Duplicate ${b}`,onClick:()=>p(g=>g.splice(m+1,0,structuredClone(u)))}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:k0,label:`Remove ${b}`,disabled:l.length<=(t.minItems??0),onClick:()=>p(g=>g.splice(m,1))})]}),(0,he.jsx)(CR,{...n,path:h,field:{...d,label:d.label||b},value:u,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,he.jsxs)(ho,{...Wt("secondary","compact"),onClick:()=>p(u=>u.push(i(d))),children:[(0,he.jsx)(ho.Icon,{icon:p0})," Add"]})]})}function CR({path:e,field:t,value:o,required:n,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:l,activePath:d}=i,p=t.label||e,f={label:p,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,he.jsx)(MQ,{...i,path:e,field:t,value:o});case"object":return(0,he.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":p,children:Object.entries(t.fields??{}).map(([u,m])=>(0,he.jsx)(CR,{...i,path:`${e}.${u}`,field:{...m,label:m.label||u},value:o?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,he.jsx)(sS,{label:p,checked:!!o,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(b=>({label:b,value:b})),m=n?u:[{label:"Not set",value:null},...u],h=pi(o)||(n?t.options?.[0]:null)||null;return(0,he.jsx)(nL,{...f,items:m,value:m.find(b=>b.value===h)??null,onValueChange:b=>s(e,b?.value??void 0)})}case"media":return(0,he.jsxs)("div",{className:"sp-ui-content-media",children:[l({value:pi(o),label:p,onSelect:u=>s(e,u)}),(0,he.jsx)(Rp,{...f,label:`${p} address`,value:pi(o),onValueChange:u=>s(e,u)})]});case"number":return(0,he.jsx)(Rp,{...f,type:"number",value:pi(o),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,he.jsx)(Rp,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:pi(o),onValueChange:u=>s(e,u)});default:return(0,he.jsx)(aS,{...f,rows:1,value:pi(o),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function OQ({keys:e,label:t,values:o,onChange:n,activePath:r}){let i=(0,ko.useId)();return(0,he.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,he.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,he.jsx)(jn,{role:"group","aria-labelledby":i,children:(0,he.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,l)=>(0,he.jsx)("textarea",{rows:1,value:pi(o[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${l+1} of ${e.length}`,onChange:d=>n(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function DQ({keys:e,fields:t,values:o,required:n,...r}){let i=e.filter(l=>t[l]?.kind==="text"&&!/ alt$/i.test(t[l]?.label??"")),s=i.length>1;return(0,he.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,he.jsx)(OQ,{...r,keys:i,values:o,label:t[i[0]]?.label??"Text"}),e.filter(l=>t[l]&&!(s&&i.includes(l))).map(l=>(0,he.jsx)(CR,{...r,path:l,field:t[l],value:o[l],required:n?.includes(l)},l))]})}function LQ(e,t){let o=[];for(let n of e){let r=!1;for(let i of n){let s=t[i]?.shared,l=o.at(-1);l&&l.shared?.name===s?.name?r?l.lines.at(-1).push(i):l.lines.push([i]):o.push({shared:s,lines:[[i]]}),r=!0}}return o}function VQ({shared:e,actions:t,children:o}){let n=(0,ko.useId)(),{where:r,pages:i}=e.all??e;return(0,he.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":n,children:[(0,he.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,he.jsx)(qe,{icon:mh,size:20}),(0,he.jsx)("h3",{id:n,children:e.name}),t,i.length>1?(0,he.jsxs)("details",{children:[(0,he.jsx)("summary",{children:r}),(0,he.jsx)("ul",{children:i.map(s=>(0,he.jsx)("li",{children:s},s))})]}):(0,he.jsx)("p",{children:r})]}),o]})}function DH({fields:e,sections:t,required:o,values:n,held:r,active:i,onChange:s,onReveal:l,createItem:d,renderMedia:p,renderShared:f}){let u=(0,ko.useMemo)(()=>{let P=(t??[]).map(j=>j.map(M=>M.filter(V=>e[V])).filter(M=>M.length)).filter(j=>j.length),O=new Set(P.flat(2)),A=Object.keys(e).filter(j=>!O.has(j)).map(j=>[j]);return A.length?[...P,A]:P},[e,t]),[m,h]=(0,ko.useState)(null),[b,w]=(0,ko.useState)(""),g=(0,ko.useRef)(null),x=(0,ko.useRef)(null),y=u.length<2,R=y?0:m;(0,ko.useEffect)(()=>{i?.path===null&&h(null);let P=i?.path;if(!P)return;let O=u.findIndex(A=>A.flat().includes(AQ(P)));O>=0&&h(O)},[i,u]),(0,ko.useEffect)(()=>{i&&g.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,R]),(0,ko.useEffect)(()=>{x.current&&(g.current?.querySelector(x.current)?.focus(),x.current=null)},[R]);let v=r?.map(P=>(0,he.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",P," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},P));if(!u.length)return v?.length?(0,he.jsx)("div",{className:"sp-ui-content",children:v}):null;let _={onChange:s,createItem:d,renderMedia:p,activePath:i?.path??void 0},C=(0,he.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function k(P){h(P),l?.(u[P].flat())}if(R===null||!u[R]){let P=b.trim().toLowerCase(),O=u.map((A,j)=>({index:j,shared:A.flat().every(M=>e[M]?.shared)&&A.flat().some(M=>!e[M].shared.alone),...OH(A,e,n,j)})).filter(A=>A.search.includes(P));return(0,he.jsxs)("div",{ref:g,className:"sp-ui-content",children:[v,C,u.length>8&&(0,he.jsx)(Vh,{"aria-label":"Search page content",placeholder:"Search",value:b,onValueChange:w}),(0,he.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:O.map(A=>(0,he.jsx)("li",{children:(0,he.jsxs)("button",{type:"button","data-section":A.index,onClick:()=>{x.current="h2",k(A.index)},children:[(0,he.jsx)("span",{children:A.title}),A.shared&&(0,he.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,he.jsx)(qe,{icon:mh,size:20})}),A.summary&&(0,he.jsx)("small",{children:A.summary})]})},A.index))}),!O.length&&(0,he.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let T=u[R];return(0,he.jsxs)("div",{ref:g,className:"sp-ui-content",children:[v,C,!y&&(0,he.jsxs)("div",{className:"sp-ui-content-head",children:[(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:Gs,label:"All sections",onClick:()=>{x.current=`[data-section="${R}"]`,h(null)}}),(0,he.jsx)("h2",{tabIndex:-1,children:OH(T,e,n,R).title}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:yc,label:"Previous section",disabled:R===0,onClick:()=>k(R-1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:xc,label:"Next section",disabled:R===u.length-1,onClick:()=>k(R+1)})]}),(0,he.jsx)("div",{className:"sp-ui-content-fields",children:LQ(T,e).map(P=>{let O=P.lines.map(A=>(0,he.jsx)(DQ,{..._,keys:A,fields:e,values:n,required:o},A[0]));return P.shared?(0,he.jsx)(VQ,{shared:P.shared,actions:f?.(P.shared),children:O},P.lines[0][0]):O})},R)]})}var he,ko,AQ,pi,LH=a(()=>{"use strict";he=c(S(),1);wt();et();ko=c(I(),1);Gn();AQ=e=>e.split(".")[0],pi=e=>typeof e=="string"||typeof e=="number"?String(e):""});var kR,Kp,Rb=a(()=>{"use strict";kR=c(S(),1),Kp=c(I(),1);Gn();ls();li();wR();SR();ba();ds()});var ER=a(()=>{"use strict";li()});var TR,Xp,iVe,HH=a(()=>{"use strict";TR=c(S(),1),Xp=c(I(),1);Gn();ER();ls();li();ba();ds();iVe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var PR,qQ,IR=a(()=>{"use strict";PR=c(S(),1),qQ=c(I(),1);ls();li();Rb();Gn();ER();ba();ds()});var NR,Cb,BH=a(()=>{"use strict";NR=c(S(),1),Cb=c(I(),1);Gn();ls();li();Rb();IR();ba();ds()});var jH,zH=a(()=>{"use strict";jH=c(S(),1);Gn();ds()});var UH,WH=a(()=>{"use strict";UH=c(S(),1);Gn()});var $H=a(()=>{"use strict";li();ls();ba();Gn();SR();LH();Rb();HH();BH();IR();zH();WH()});var xa=Ze((YVe,GH)=>{"use strict";GH.exports=window.wp.blockEditor});import{unlock as YQ}from"@spacepress-admin/admin-toolkit";function ZH({postId:e,current:t}){let o=(0,Jp.useSelect)(r=>{let i=r(AR.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:n}=YQ((0,Jp.useDispatch)(AR.store));return(0,Lo.jsx)(Rn.DropdownMenu,{icon:T1,label:(0,bo.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,Lo.jsx)(Rn.MenuGroup,{label:(0,bo.sprintf)((0,bo.__)("Current build %s","spacepress-admin"),t),children:(0,Lo.jsx)(QH,{path:KQ(e),infoOf:XH,isDisabled:()=>o,onChoose:({id:i})=>{r(),n(i)}})})})}function JH({id:e,name:t}){let{createInfoNotice:o}=(0,Jp.useDispatch)(KH.store),n=i=>!qH(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(qH(i))),o((0,bo.sprintf)((0,bo.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,Lo.jsx)(Rn.DropdownMenu,{icon:i1,label:(0,bo.sprintf)((0,bo.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,Lo.jsx)(Rn.MenuGroup,{label:(0,bo.__)("Bring back text from","spacepress-admin"),children:(0,Lo.jsx)(QH,{path:XQ(e),isDisabled:n,infoOf:s=>n(s)?(0,bo.__)("Made for earlier code","spacepress-admin"):s.versionId?XH(s):void 0,onChoose:s=>{i(),r(s)}})})})}function QH({path:e,infoOf:t,isDisabled:o,onChoose:n}){let[r,i]=(0,Zp.useState)(null),[s,l]=(0,Zp.useState)(!1);return(0,Zp.useEffect)(()=>{let d=new AbortController;return(0,YH.default)({path:e,signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?i(p):l(!0))}).catch(()=>{d.signal.aborted||l(!0)}),()=>d.abort()},[e]),s?(0,Lo.jsx)(Rn.MenuItem,{disabled:!0,children:(0,bo.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,Lo.jsx)(Lo.Fragment,{children:r.map(d=>(0,Lo.jsx)(Rn.MenuItem,{disabled:o(d),info:t(d),onClick:()=>n(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,Lo.jsx)(Rn.MenuItem,{disabled:!0,children:(0,bo.__)("No saved revisions yet.","spacepress-admin")}):(0,Lo.jsx)(Rn.Spinner,{})}var Zp,YH,Rn,Jp,AR,bo,KH,Lo,XH,KQ,XQ,qH,MR=a(()=>{"use strict";Zp=c(I(),1),YH=c(wl(),1),Rn=c(At(),1),Jp=c(Be(),1),AR=c(ci(),1),bo=c($e(),1);et();KH=c(zc(),1),Lo=c(S(),1),XH=({versionId:e})=>e?(0,bo.sprintf)((0,bo.__)("Build %s","spacepress-admin"),e):(0,bo.__)("Build unknown","spacepress-admin"),KQ=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",XQ=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",qH=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var Eb,OR,kb,eB,tB,qn,ZQ,JQ,oB=a(()=>{"use strict";$H();Eb=c(xa(),1),OR=c(Wp(),1),kb=c($e(),1),eB=c(Be(),1),tB=c(ci(),1);wt();MR();qn=c(S(),1),ZQ=({value:e,onSelect:t})=>(0,qn.jsxs)(qn.Fragment,{children:[e&&(0,qn.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,qn.jsx)(Eb.MediaUploadCheck,{children:(0,qn.jsx)(Eb.MediaUpload,{allowedTypes:["image"],onSelect:o=>t(o.url),render:({open:o})=>(0,qn.jsx)(ho,{...Wt("secondary","compact"),onClick:o,children:e?(0,kb.__)("Replace image","spacepress-admin"):(0,kb.__)("Choose image","spacepress-admin")})})})]}),JQ=({id:e,name:t})=>e?(0,qn.jsx)(JH,{id:e,name:t},e):null;(0,OR.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,eB.select)(tB.store).getCurrentPostType()==="sp_tsx_page"?(0,kb.__)("Content","spacepress-admin"):e);(0,OR.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,qn.jsx)(DH,{...t,renderMedia:ZQ,renderShared:JQ}))});function nB(e,t){for(let o of["fill","stroke"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n==="none"?"none":"currentColor")}for(let o of["stroke-width","stroke-linecap","stroke-linejoin"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n)}}function QQ(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill","currentColor"),nB(t,n);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),nB(r,i),n.append(i)}return n}function Tb(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function aB(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return QQ(e,o);if(!sB.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=Tb(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=aB(e,s);l&&r.append(l)}return r}function cB(e){return Array.from(e.attributes).filter(({name:t})=>eee.test(t))}function rB(e,t,o=!0){let n=new Set,r=new Map;for(let d of t)for(let{name:p,value:f}of cB(d))p==="class"?d.classList.forEach(u=>n.add(u)):p.startsWith("data-")&&!e.hasAttribute(p)&&r.set(p,f);let i=Array.from(n).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,p)=>e.setAttribute(p,d)),o&&(e.dataset.spNested="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((d,p)=>e.removeAttribute(p)),delete e.dataset.spNested}}function DR(e,t){let o=[];for(let n=e.parentElement;n&&n!==t;n=n.parentElement)o.unshift(n);return o}function iB(e,t,o){let n=null,r;function i(){if(n&&e.contains(n))return;let l=e.querySelector(t);l&&(r?.(),n=l,r=o(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function LR(e,t,o){let n=e.ownerDocument,r=e.contains(n.activeElement)?n.activeElement:null,i=n.getSelection(),{anchorNode:s,anchorOffset:l=0,focusNode:d,focusOffset:p=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,o):t.insertBefore(e,o),r&&n.hasFocus()&&n.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,l,d,p)}function tee(e,t){let{removeChild:o,insertBefore:n}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):o.call(this,r)},e.insertBefore=function(r,i){return n.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function oee(e,t,o){let n=e.createElement("template");n.innerHTML=t;let r=n.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),l=new Set;for(let p=r[0].parentElement;p;p=p.parentElement)l.add(p);function d(p,f){for(let u of Array.from(p.childNodes))if(u===r[0])f.append(s);else if(l.has(u)){let m=u,h=e.createElement(sB.has(m.localName)?m.localName:"div");for(let{name:b,value:w}of cB(m))h.setAttribute(b,w);f.append(h),d(m,h)}else if(!o){let m=aB(e,u);m&&f.append(m)}}return d(n.content,i),{root:i,page:s}}function nee(e,t,o,n){let r=e.ownerDocument,i=oee(r,t,o);if(!i)return;let{root:s,page:l}=i,d=[l],p=s.querySelectorAll("h1[data-sp-title]"),f=p.length===1?p[0]:null,u=r.createElement("div");u.hidden=!0,f?f.replaceWith(u):l.before(u),d.push(u);let m=DR(u,s),h=DR(l,s),b=[];if(n)for(let v of s.querySelectorAll("[data-sp-image-field]")){let _=v.dataset.spImageField;if(!_||!Object.hasOwn(n.fields,_))continue;let C=r.createElement("span");C.style.display="contents",v.replaceWith(C),b.push({target:C,field:_,kind:n.fields[_],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(C)}let w=new Set([s]);for(let v of d){w.add(v);for(let _ of DR(v,s))w.add(_)}for(let v of w)if(!d.includes(v))for(let _ of Array.from(v.children))w.has(_)||_.setAttribute("inert",""),_!==l&&_.setAttribute(_.contains(l)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let g=new Map,x=tee(e,g);function y(v,_,C){return iB(e,v,k=>{let T=r.createComment("");k.before(T),g.set(k,T),_===l?LR(k,l,null):LR(k,_.parentNode,_);let P=rB(k,C.slice(-1));return()=>{P(),g.delete(k),e.contains(k)&&LR(k,e,T),T.remove()}})}let R=[y(".is-root-container",l,h),y(".editor-visual-editor__post-title-wrapper",u,m)];return f&&R.push(iB(e,".editor-visual-editor__post-title-wrapper > h1",v=>rB(v,[f],!1))),n&&n.mount(b),()=>{R.forEach(v=>v()),x(),s.remove()}}function iee(e){let{documentElement:t,body:o,defaultView:n}=e,r=i=>{let s=n?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(o)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function aee(e){let t=[];for(let{sheet:o}of e.querySelectorAll(see))!o||o.disabled||(o.disabled=!0,t.push(o));return()=>{for(let o of t)o.disabled=!1}}function Pb(e,t,o,n=!1,r){let i=VR(e,o);return i?.render(t,n,r),i?.dispose}function VR(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(x,y=!1,R){i=()=>{n?.();let v=x?nee(e,x,y,R):void 0,_=iee(o);n=()=>{_(),v?.()}},d()}let l=!1;function d(){r||l||(i?.(),i=void 0)}function p(){r--,d()}function f(x){l=x.type==="compositionstart",l||setTimeout(d)}o.addEventListener("compositionstart",f),o.addEventListener("compositionend",f);let u=o.createElement("style");u.textContent=ree+`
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
	`,t.length>0&&(u.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),o.head.append(u);let m,h=t.map(x=>{let y=o.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=()=>{m??=aee(o),p()},y.onerror=p,o.head.append(y),y}),b=t.length>0&&!e.classList.contains("spacepress-app");b&&e.classList.add("spacepress-app");function w(){o.removeEventListener("compositionstart",f),o.removeEventListener("compositionend",f),i=void 0,n?.(),u.remove(),m?.(),b&&e.classList.remove("spacepress-app");for(let x of h)x.onload=x.onerror=null,x.remove()}function g(x,y){return x===e&&y.length===t.length&&y.every((R,v)=>R===t[v])}return{matches:g,render:s,dispose:w}}function Ib(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var sB,eee,ree,see,Nb=a(()=>{"use strict";sB=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));eee=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;ree=`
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
`;see=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function HR(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Qp(e){return HR(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function cee(e){return HR(e)?Qp({...Qp(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function dB({postType:e,postId:t,slot:o,interact:n}){let r=(0,Db.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:f,writable:u,loaded:m}=(0,Db.useSelect)(g=>{let x=g(Ab.store),y=x.getEntityRecord("postType",e,t),R=x.getEntityRecordEdits("postType",e,t)?.meta,v=y&&"meta"in y&&HR(y.meta)?y.meta:void 0,_=R&&Object.hasOwn(R,i)?R[i]:v?.[i],C=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!v,value:_,attachment:C,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),h=m?s==="media"?cee(f):Qp(p):Qp(d),b=Tb(h.src),w=b&&(0,Ob.jsx)("img",{className:d.className,src:b,alt:h.alt??"",width:h.width,height:h.height});return!u||n?(0,FR.createPortal)(w,l):(0,Ob.jsx)(hR,{allowedTypes:["image"],render:({open:g})=>(0,FR.createPortal)((0,Ob.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:g,"aria-label":b?(0,Mb.__)("Replace image","spacepress-admin"):(0,Mb.__)("Add image","spacepress-admin"),children:w||(0,Mb.__)("Add image","spacepress-admin")}),l),onSelect:g=>{let x=Array.isArray(g)?g[0]:g;if(!x||x.media_type!=="image"||!Tb(x.url))return;let y=r.select(lB.store),R=r.select(Ab.store);if(!l.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||R.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=R.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:C}=Qp(x.media_details),k=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof C=="number"&&{height:C}};r.dispatch(Ab.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:k}})}})}var FR,Db,Ab,lB,Mb,Ob,pB=a(()=>{"use strict";FR=c(ye(),1),Db=c(Be(),1),Ab=c(Jt(),1),lB=c(ci(),1),Mb=c($e(),1);vb();Nb();Ob=c(S(),1)});import{speak as mB}from"@wordpress/a11y";function BR(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function uB(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!BR(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function lee({target:e,source:t,position:o,finish:n}){let r=(0,Cn.useSelect)(Tr.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,Cn.useDispatch)(Tr.store),{setIsInserterOpened:p}=(0,Cn.useDispatch)(Lb.store),f=(0,Cn.useSelect)(w=>uB(w(Tr.store),e,t,o),[e,t,o]);if(!f)return null;function u(){let w=uB(r,e,t,o);w&&(n(),t?(l([t],r.getBlockRootClientId(t),w.root,w.index),d(t),mB((0,Yt.__)("Block moved.","spacepress-admin"))):p({rootClientId:w.root,insertionIndex:w.index}))}let m=()=>void s(f.root,f.marker),h=()=>void i(),b={before:t?(0,Yt.__)("Move before","spacepress-admin"):(0,Yt.__)("Insert before","spacepress-admin"),inside:t?(0,Yt.__)("Move inside","spacepress-admin"):(0,Yt.__)("Insert inside","spacepress-admin"),after:t?(0,Yt.__)("Move after","spacepress-admin"):(0,Yt.__)("Insert after","spacepress-admin")};return(0,no.jsx)(Yn.MenuItem,{icon:{before:yc,inside:j1,after:xc}[o],onFocus:m,onBlur:h,onMouseEnter:m,onMouseLeave:h,onClick:u,children:b[o]})}function fB({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,Cn.useDispatch)(Tr.store),i=(0,Cn.useSelect)(d=>d(Tr.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,rl.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,no.jsxs)(Yn.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Yt.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,no.jsx)(Tr.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function gB(){let[e,t]=(0,rl.useState)(null),[o,n]=(0,rl.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,Cn.useDispatch)(Tr.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,Cn.useDispatch)(Lb.store),d=(0,Cn.useSelect)(x=>x(Lb.store).isInserterOpened(),[]),{target:p,parent:f,children:u,canMove:m,validSource:h}=(0,Cn.useSelect)(x=>{let y=x(Tr.store),R=y.getSelectedBlockClientId(),v=C=>y.getBlockEditingMode(C)!=="disabled",_=R&&v(R)?R:null;return{target:_,parent:_&&y.getBlockParents(_,!0).find(v),children:_&&o&&!y.areInnerBlocksControlled(_)?y.getBlockOrder(_):null,canMove:o&&_&&BR(y,_),validSource:!e||BR(y,e)}},[e,o]);(0,rl.useEffect)(()=>{h?e&&p&&p!==e&&n(!0):t(null)},[e,p,h]);function b(){i(),n(!1)}function w(){t(null),b()}function g(x){b(),r(x)}return(0,no.jsx)(Yn.DropdownMenu,{label:e?(0,Yt.__)("Place block","spacepress-admin"):(0,Yt.__)("Block placement","spacepress-admin"),text:e?(0,Yt.__)("Place","spacepress-admin"):void 0,icon:qg,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:x=>{if(!x)return b();d&&l(!1),n(!0)},children:()=>(0,no.jsxs)(no.Fragment,{children:[p&&p!==e&&(0,no.jsxs)(Yn.MenuGroup,{children:[["before","inside","after"].map(x=>(0,no.jsx)(lee,{target:p,source:e,position:x,finish:w},x)),!e&&m&&(0,no.jsx)(Yn.MenuItem,{icon:qg,info:(0,Yt.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),mB((0,Yt.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Yt.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,no.jsx)(Yn.MenuItem,{onClick:()=>{w(),r(e)},children:(0,Yt.__)("Cancel move","spacepress-admin")}),(0,no.jsxs)(Yn.MenuGroup,{label:(0,Yt.__)("Select","spacepress-admin"),children:[f&&(0,no.jsx)(fB,{id:f,choose:g}),u?.map((x,y)=>(0,no.jsx)(fB,{id:x,index:y,choose:g},x)),(0,no.jsx)(Yn.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Yt.__)("Open List View","spacepress-admin")})]})]})})}var rl,Tr,Yn,Cn,Lb,Yt,no,hB=a(()=>{"use strict";rl=c(I(),1),Tr=c(xa(),1),Yn=c(At(),1),Cn=c(Be(),1),Lb=c(ci(),1),Yt=c($e(),1);et();no=c(S(),1)});var Vb=Ze((cFe,bB)=>{"use strict";bB.exports=window.wp.blocks});function dee(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function xB({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,il.useState)(null),[s,l]=(0,il.useState)(null),d=(0,sl.useSelect)(Fb.store),{selectBlock:p,duplicateBlocks:f,mergeBlocks:u}=(0,sl.useDispatch)(Fb.store),{setIsListViewOpened:m}=(0,sl.useDispatch)(jR.store),{order:h,current:b,multiple:w,canDuplicate:g,listOpen:x}=(0,sl.useSelect)(v=>{let _=v(Fb.store),C=_.getBlockOrder(),k=_.getSelectedBlockClientId(),P=[k&&_.getBlockHierarchyRootClientId(k),s,C[o??0],C[0]].find(A=>A!=null&&C.includes(A)),O=P&&_.getBlockName(P);return{order:C,current:P,multiple:_.hasMultiSelection(),canDuplicate:O&&_.getBlockEditingMode(P)==="default"&&(0,Hb.hasBlockSupport)(O,"multiple",!0)&&_.canInsertBlockType(O,""),listOpen:v(jR.store).isListViewOpened()}},[s,o]),y=(r??t)&&!w;if((0,il.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,il.useLayoutEffect)(()=>{if(!y||!b)return;let v=e.ownerDocument,_=v.createElement("style"),C='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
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
			`),v.head.append(_),e.dataset.spFocus=t?"deck":"section";let k=T=>{if(T.defaultPrevented||T.isComposing||T.key!=="Backspace"&&T.key!=="Delete")return;let P=T.key==="Backspace",O=P?-1:1;if(!d.getAdjacentBlockClientId(b,O))return;let A=dee(v,P);if(!A||A!==b&&d.getBlockRootClientId(A)!==b)return;let j=A!==b&&d.getAdjacentBlockClientId(A,O);if(j&&P)return;T.preventDefault();let M=d.getBlockName(A);j&&M&&d.canRemoveBlock(A)&&d.canRemoveBlock(j)&&(0,Hb.getBlockType)(M)?.merge&&u(A,j)};return e.addEventListener("keydown",k,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",k,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+C)?.scrollIntoView({block:"center"})}},[e,b,y,t,d,u]),!b||h.length<2&&!y&&!t)return null;let R=h.indexOf(b);return(0,kn.jsxs)("div",{className:"spacepress-section-focus",children:[(0,kn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:F1,label:t?(0,Pr.__)("Focus slide","spacepress-admin"):(0,Pr.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:w,onClick:()=>i(!y)}),y&&(0,kn.jsxs)(kn.Fragment,{children:[(0,kn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Gs,label:t?(0,Pr.__)("Previous slide","spacepress-admin"):(0,Pr.__)("Previous section","spacepress-admin"),disabled:R===0,onClick:()=>void p(h[R-1],null)}),(0,kn.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,Pr.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,kn.jsxs)("span",{"aria-live":"polite",children:[R+1," / ",h.length]})}),(0,kn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Dd,label:t?(0,Pr.__)("Next slide","spacepress-admin"):(0,Pr.__)("Next section","spacepress-admin"),disabled:R===h.length-1,onClick:()=>void p(h[R+1],null)}),n&&g&&(0,kn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:l0,label:t?(0,Pr.__)("Duplicate slide","spacepress-admin"):(0,Pr.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([b])})]})]})}var il,Fb,Hb,sl,jR,Pr,kn,yB=a(()=>{"use strict";il=c(I(),1),Fb=c(xa(),1),Hb=c(Vb(),1),sl=c(Be(),1),jR=c(ci(),1),Pr=c($e(),1);et();wt();kn=c(S(),1)});var Bb=Ze((uFe,wB)=>{"use strict";wB.exports=window.wp.preferences});function Ub(e){return(0,zb.useSelect)(t=>!!t(zR.store).get(cl,e),[e])}function SB(e,t,o,n){let[r,i]=(0,fi.useState)("design"),[s,l]=(0,fi.useState)(!1);(0,fi.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=t==="sp_tsx_page",p=d?"content":s?"interact":r;function f(m){m!=="interact"&&i(m),l(m==="interact")}(0,fi.useLayoutEffect)(()=>{if(!e||n)return;e.dataset.spEditorMode=p;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,n,p,d]),(0,fi.useLayoutEffect)(()=>{if(!e||n)return;let m=e.ownerDocument.createElement("style");return m.textContent=pee,e.ownerDocument.head.append(m),()=>m.remove()},[e,n]);let u=Ub("markFields");return(0,fi.useLayoutEffect)(()=>{e&&!n&&e.toggleAttribute("data-sp-mark-fields",u&&p==="content")},[e,n,u,p]),{mode:p,fixed:d,choose:f,exit:()=>l(!1)}}function RB({mode:e,choose:t}){let o={content:{icon:E0,title:(0,ui.__)("Content","spacepress-admin"),info:(0,ui.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Ui,title:(0,ui.__)("Design","spacepress-admin"),info:(0,ui.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:a0,title:(0,ui.__)("Interact","spacepress-admin"),info:(0,ui.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,al.jsx)(ps.DropdownMenu,{label:(0,ui.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:$s,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,al.jsx)(ps.MenuGroup,{children:["content","design","interact"].map(r=>(0,al.jsx)(ps.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function CB({body:e,exit:t}){return(0,fi.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,al.jsx)("div",{className:"spacepress-interact-exit",children:(0,al.jsx)(ps.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ui.__)("Back to editing","spacepress-admin")})})}var fi,ps,ui,zb,zR,al,cl,ya,vB,_B,jb,pee,UR=a(()=>{"use strict";fi=c(I(),1),ps=c(At(),1),ui=c($e(),1);et();zb=c(Be(),1),zR=c(Bb(),1),al=c(S(),1),cl="spacepress-admin";(0,zb.dispatch)(zR.store).setDefaults(cl,{markFields:!0,pageStyles:!0});ya=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",vB="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",_B="[data-sp-shared][data-sp-shared]",jb=":not(:focus-visible, :hover, [data-sp-revealed])",pee=`
	${ya} [data-sp-edit] { cursor: text }
	${ya} :is([data-sp-edit], [data-sp-edit-media], ${vB}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${ya} :is([data-sp-edit], [data-sp-edit-media])${jb},
	body[data-sp-mark-fields] ${ya} ${vB}${jb} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${ya} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${jb} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${ya} ${_B}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${ya} ${_B}${jb} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function WR(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function PB(e,t){return t.isValid&&WR(e,t.clientId)&&(0,Vo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>PB(e,o))}function kB(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>WR(e,i)))return{};let n=new Set(t.filter(i=>(0,Vo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,Vo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&PB(e,s)&&e.getBlockParents(i).every(l=>WR(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function EB(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,Vo.createBlock)(e,n)}function IB(e){let[t,o]=(0,wa.useState)(!1),[n]=(0,wa.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,$t.jsxs)($t.Fragment,{children:[(0,$t.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:_c,label:(0,mi.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,$t.jsx)(uee,{names:n,...e,close:()=>o(!1)})]}):null}function uee({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,wa.useState)(""),[s,l]=(0,wa.useState)(),d=(0,eu.useSelect)(ll.store),{insertBlocks:p}=(0,eu.useDispatch)(ll.store),f=(0,eu.useSelect)(g=>kB(g(ll.store),e),[e]),u=Object.entries(f).flatMap(([g,x])=>{let y=(0,Vo.getBlockType)(g);if(!y)return[];let R=x&&(Vo.getBlockLabel??Vo.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),v=y.title;return[v,R].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:g,title:v,label:R,block:x}]:[]}),m=u.find(g=>g.name===s)??u[0],h=(0,wa.useMemo)(()=>m&&EB(m.name,m.block),[m?.name,m?.block]),b=(0,TB.useRefEffect)(g=>Ib(g,".block-editor-block-preview__content iframe",x=>Pb(x,t,o,!0)),[t,o]);function w(){let g=kB(d,e);if(!m||!Object.hasOwn(g,m.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),R=EB(m.name,g[m.name]);n(),p([(0,Vo.cloneSanitizedBlock)(R)],x,y,!0,null)}return(0,$t.jsx)(dl.Modal,{title:(0,mi.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,$t.jsxs)("div",{className:"spacepress-components",children:[(0,$t.jsxs)("div",{className:"spacepress-components__browse",children:[(0,$t.jsx)(dl.SearchControl,{label:(0,mi.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,$t.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:g,title:x,label:y})=>(0,$t.jsxs)("button",{type:"button","aria-pressed":m.name===g,onClick:()=>l(g),children:[x,y&&y!==x&&(0,$t.jsx)("span",{children:y})]},g))})]}),h?(0,$t.jsxs)("div",{className:"spacepress-components__detail",children:[(0,$t.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,$t.jsx)(ll.BlockPreview,{blocks:h},m.name)}),(0,$t.jsx)(dl.Button,{variant:"primary",onClick:w,children:(0,mi.sprintf)((0,mi.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,$t.jsx)("p",{role:"status",children:r?(0,mi.__)("No matching components.","spacepress-admin"):(0,mi.__)("No components can be inserted here.","spacepress-admin")})]})})}var wa,ll,Vo,TB,dl,eu,mi,$t,NB=a(()=>{"use strict";wa=c(I(),1),ll=c(xa(),1),Vo=c(Vb(),1),TB=c(Yr(),1);Nb();dl=c(At(),1),eu=c(Be(),1),mi=c($e(),1);et();wt();$t=c(S(),1)});import{errorMessage as fee}from"@spacepress-admin/admin-toolkit";function MB({postId:e,postType:t}){let[o,n]=(0,va.useState)(!1);return t!=="page"?null:(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Fd,label:(0,En.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Kt.jsx)(mee,{postId:e,close:()=>n(!1)},e)]})}function mee({postId:e,close:t}){let[o,n]=(0,va.useState)(""),[r,i]=(0,va.useState)(""),[s,l]=(0,va.useState)(!1),[d,p]=(0,va.useState)(""),[f,u]=(0,va.useState)("");async function m(){if(!(s||!o.trim())){l(!0),p("");try{let h=await(0,AB.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});u(h.edit)}catch(h){p(fee(h,(0,En.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Kt.jsx)(Ir.Modal,{title:f?(0,En.__)("Draft created","spacepress-admin"):(0,En.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("p",{children:(0,En.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Kt.jsx)(Ir.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,En.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Kt.jsxs)("form",{onSubmit:h=>{h.preventDefault(),m()},children:[(0,Kt.jsx)("p",{children:(0,En.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Kt.jsx)(Ir.Notice,{status:"error",isDismissible:!1,children:d}),(0,Kt.jsx)(Ir.TextControl,{label:(0,En.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Kt.jsx)(Ir.TextControl,{label:(0,En.__)("Slug","spacepress-admin"),disabled:s,help:(0,En.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Kt.jsx)(Ir.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,En.__)("Create draft","spacepress-admin")})]})})}var va,AB,Ir,En,Kt,OB=a(()=>{"use strict";va=c(I(),1),AB=c(wl(),1),Ir=c(At(),1);et();En=c($e(),1);wt();Kt=c(S(),1)});import{unlock as FB}from"@spacepress-admin/admin-toolkit";function jB(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function LB(e,t){return jB(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function zB(e,t,o){let n=(0,Nr.useSelect)(N=>N(Ce).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,Xt.useState)(null),[l,d]=(0,Xt.useState)(null),p=Ub("pageStyles"),[f,u]=(0,Xt.useState)(null),m=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:h,slug:b}=(0,Nr.useSelect)(N=>{let D=m&&N(HB.store).getEntityRecord("postType",e,t);return{status:D&&"status"in D?D.status:void 0,slug:D&&"slug"in D?D.slug:void 0}},[m,e,t]),w=m&&f?.postId===t&&f.postType===e?f:null,g=(0,Xt.useMemo)(()=>w?.styles.length?w.styles:r?.styles??bee,[w,r]);(0,Xt.useEffect)(()=>{if(!m)return;let N=new AbortController;return(0,VB.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:N.signal}).then(D=>{N.signal.aborted||u(D)}).catch(()=>{N.signal.aborted||u({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>N.abort()},[t,e,m,h,b]);let x=(0,Xt.useRef)(null),y=(0,Nr.useSelect)(N=>{if(r?.block==null||x.current===r)return null;let D=N(Kn.store);return D.getCurrentPostType()!==e||String(D.getCurrentPostId())!==t?null:N(Wb.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:R}=(0,Nr.useDispatch)(Wb.store),v=(0,Nr.useSelect)(N=>{let D=N(Wb.store);return!o&&e==="sp_tsx_page"&&!D.hasSelectedBlock()?D.getBlockOrder()[0]??null:null},[o,e]),{enableComplementaryArea:_}=(0,Nr.useDispatch)(gee),C=(0,Xt.useRef)(null);(0,Xt.useEffect)(()=>{!v||C.current===t||(C.current=t,R(v,null),window.matchMedia("(min-width: 782px)").matches&&_("core","edit-post/block"))},[v,t,R,_]);let[k,T]=(0,Xt.useState)([]),P=(0,Xt.useRef)(void 0);(0,Xt.useLayoutEffect)(()=>{if(T([]),!i||!p||!w&&!r){P.current?.dispose(),P.current=void 0;return}P.current?.matches(i,g)||(P.current?.dispose(),P.current=VR(i,g)),P.current?.render(w?.layout,!1,w?.imageFields?{fields:w.imageFields,mount:T}:void 0)},[i,r,w,p,g]);let O=(0,Xt.useRef)(null),A=(0,Xt.useRef)(null),j=(0,ul.useRefEffect)(N=>()=>{P.current?.dispose(),P.current=void 0;let X=Array.from(N.querySelectorAll(".is-root-container > [data-block]")).findIndex(B=>B.matches(".is-selected, .has-child-selected"));A.current=X<0?null:X},[]),M=(0,ul.useRefEffect)(N=>{if(!(!w&&!r))return Ib(N,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',D=>{let X=p?Pb(D,w?.layout,g):void 0,B=A.current??r?.block??null;O.current=B;let L=B===null?void 0:LB(D,B);return()=>{L?.(),X?.()}})},[p,r,w,g]),V=(0,ul.useRefEffect)(N=>{let D=O.current;if(D!=null)return O.current=null,LB(N,D);if(r?.block==null||x.current===r)return;let X=()=>{x.current=r};return jB(N,()=>w&&y?N.querySelector('[data-block="'+y+'"]'):null,B=>{B.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),X(),y&&R(y,null)},X)},[r,w,y,R]);return{page:r,site:w,pageStyles:g,images:k,body:i,setBody:s,deck:l===r,styleRef:j,focusRef:V,revisionsRef:M}}function UB({page:e,site:t,pageStyles:o,body:n,deck:r,canvas:i,children:s}){function l(){if(Un()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(la()??"/")}}let d=(0,ul.useViewportMatch)("medium"),p=(0,Nr.useSelect)(h=>FB(h(Kn.store)).isRevisionsMode(),[]),f=Ub("pageStyles"),{toggle:u}=(0,Nr.useDispatch)(BB.store),m=!!t?.layout||o.length>0;return(0,kt.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,pl.__)("Page editing","spacepress-admin"),children:[e?(0,kt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Td,label:(0,pl.__)("Back to page","spacepress-admin"),onClick:l}):s,n&&!i.fixed&&(0,kt.jsx)(RB,{...i}),!d&&!p&&(0,kt.jsxs)(kt.Fragment,{children:[(0,kt.jsx)(Kn.EditorHistoryUndo,{size:"compact"}),(0,kt.jsx)(Kn.EditorHistoryRedo,{size:"compact"})]}),(0,kt.jsxs)(hee,{children:[i.mode==="content"&&(0,kt.jsx)(DB,{scope:cl,name:"markFields",label:(0,pl.__)("Mark editable text","spacepress-admin")}),m&&(0,kt.jsx)(DB,{scope:cl,name:"pageStyles",label:(0,pl.__)("Use page styles","spacepress-admin")})]}),p&&m&&(0,kt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Pc,label:(0,pl.__)("Use page styles","spacepress-admin"),"aria-pressed":f,onClick:()=>void u(cl,"pageStyles")}),e&&n&&!i.fixed&&(0,kt.jsx)(xB,{body:n,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,kt.jsxs)(kt.Fragment,{children:[n&&(0,kt.jsx)(IB,{layout:t?.layout,styles:o}),(0,kt.jsx)(gB,{})]}),t?.canCopyPage&&(0,kt.jsx)(MB,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,kt.jsx)(ZH,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,kt.jsx)(Kn.PostLastRevision,{})]})}var Xt,VB,Kn,Wb,Nr,HB,ul,pl,BB,kt,gee,DB,hee,bee,WB=a(()=>{"use strict";Xt=c(I(),1),VB=c(wl(),1);Nb();hB();yB();UR();NB();MR();OB();wt();et();Kn=c(ci(),1),Wb=c(xa(),1),Nr=c(Be(),1),HB=c(Jt(),1),ul=c(Yr(),1),pl=c($e(),1),BB=c(Bb(),1);Jo();ii();jp();kt=c(S(),1),{interfaceStore:gee,MoreMenuPreferenceItem:DB,ViewMoreMenuGroup:hee}=FB(Kn.privateApis);bee=[]});var $B=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='2e74083022']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2e74083022"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});function fl(e,t){let{native:o={}}=window.spAdmin??{},n=Object.keys(o).find(r=>o[r].postType===e);return n?`/collections/${encodeURIComponent(n)}/${encodeURIComponent(t)}`:`/types/${encodeURIComponent(e)}/edit/${encodeURIComponent(t)}`}var $b=a(()=>{"use strict"});import{useNavigate as xee,privateApis as yee}from"@wordpress/route";import{unlock as wee,useRouter as vee}from"@spacepress-admin/admin-toolkit";function GB(e,t){let o=xee(),n=vee(),r=_ee(),i=(0,us.useRef)(t?null:e??null);(0,us.useEffect)(()=>{t||!e?i.current=null:!i.current&&e&&(i.current=e)},[e,t]);let s=(0,us.useCallback)(p=>{o({to:fl(p.postType,p.postId)})},[o]),l=e&&i.current&&(e.postType!==i.current.postType||e.postId!==i.current.postId),d=r&&l;return(0,us.useMemo)(()=>({onNavigateToEntityRecord:s,onNavigateToPreviousEntityRecord:d?n.history.back:void 0}),[s,d,n.history.back])}var us,_ee,qB=a(()=>{"use strict";us=c(I(),1);$b();({useCanGoBack:_ee}=wee(yee))});function See(){let e=(0,KB.useSelect)(t=>t(XB.store).get("core","showIconLabels"),[]);(0,YB.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var YB,KB,XB,ZB,JB=a(()=>{"use strict";YB=c(I(),1),KB=c(Be(),1),XB=c(Bb(),1);ZB=See});import{useNavigate as Ree}from"@wordpress/route";function tj(e,t){let o=Ree(),n=(0,Gb.useRef)(null),r=(0,QB.useSelect)(i=>{let s=i(ej.store).getEntityRecord("postType",e,t);return!s||!("status"in s)?null:String(s.status)},[e,t]);(0,Gb.useEffect)(()=>{let i=e+"/"+t;r==="auto-draft"?n.current=i:r&&n.current===i&&(n.current=null,o({to:fl(e,t),replace:!0}))},[r,e,t,o])}var Gb,QB,ej,oj=a(()=>{"use strict";Gb=c(I(),1),QB=c(Be(),1),ej=c(Jt(),1);$b()});function ij(e,t){let o=(0,qb.useSelect)(r=>{let i=r(rj.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!Cee.includes(i.code))return null;let s=r($R.store).getNotices().find(l=>l.id==="editor-save"&&l.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:n}=(0,qb.useDispatch)($R.store);(0,nj.useEffect)(()=>{o&&n(o,{id:"editor-save"})},[o,n])}var nj,qb,rj,$R,Cee,sj=a(()=>{"use strict";nj=c(I(),1),qb=c(Be(),1),rj=c(Jt(),1),$R=c(zc(),1),Cee=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as kee,useLinkProps as Eee}from"@wordpress/route";import{unlock as Tee,SiteIconBackButton as Pee}from"@spacepress-admin/admin-toolkit";function aj(){let{permalink:e,label:t}=(0,tu.useSelect)(n=>{let r=n(gi.store),i=r.getCurrentPostType(),s=i?n(cj.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Et.jsx)(gi.PluginMoreMenuItem,{icon:L1,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,ml.__)("View post","spacepress-admin")}):null}function Oee({to:e}){let t=mb(),o=(0,fs.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Tn.useEffect)(()=>{if(t)return iR(!0),()=>iR(!1)},[t]),t?.compact?(0,Et.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,ml.__)("Dashboard","spacepress-admin"),children:[(0,Et.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Td,label:(0,ml.__)("Go back","spacepress-admin"),onClick:()=>Up("admin")}),(0,Et.jsx)(gi.PluginMoreMenuItem,{icon:Ys,onClick:()=>Up("palette"),children:(0,ml.__)("Search","spacepress-admin")}),o&&(0,Et.jsx)(aj,{})]}):(0,Et.jsxs)(Et.Fragment,{children:[!t&&(0,Et.jsx)(Pee,{to:e}),o&&(0,Et.jsx)(aj,{})]})}function Dee(e,t,o){return e==="sp_tsx_page"?"/":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function Lee({settings:e,postType:t,postId:o,isPreview:n=!1,editLink:r}){let i=r??fl(t,o);ZB(),tj(t,o),ij(t,o);let s=kee(),l=(0,Tn.useRef)(),d=(0,fs.useRefEffect)(j=>{j.inert=!0;function M(){r!==null&&s({to:i})}return j.parentElement?.addEventListener("click",M),()=>{j.parentElement?.removeEventListener("click",M),j.inert=!1}},[s,i,r]),{page:p,site:f,pageStyles:u,images:m,body:h,setBody:b,deck:w,styleRef:g,focusRef:x,revisionsRef:y}=zB(t,o,n),R=SB(h,t,o,n),v=(0,fs.useMergeRefs)([g,x,n?d:null,l,b]),_=(0,Tn.useRef)(null),C=Eee({to:i}),k=(0,fs.usePrevious)(n)??n;(0,Tn.useEffect)(()=>{n!==k&&(n?_.current?.focus():l.current?.focus())},[n,k]);let T=GB({postType:t,postId:o},n),P=(0,tu.useSelect)(j=>j(gi.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:O}=(0,tu.useDispatch)(gi.store);(0,Tn.useLayoutEffect)(()=>{P&&O("post-only")},[P,O]);let A=(0,Tn.useMemo)(()=>({...e,...T,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:R.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:R.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:R.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:n||R.mode==="interact"}),[e,n,T,R.mode]);return!t||!o?null:(0,Et.jsxs)("div",{ref:y,className:"spacepress-admin-site-editor","data-fixed-page":R.fixed||void 0,"data-editor-mode":R.mode,children:[(0,Et.jsxs)(Iee,{postType:t,postId:o,settings:A,styles:e.styles,forceDisableBlockTools:n,contentRef:v,iframeProps:{tabIndex:n?-1:0},children:[!n&&(0,Et.jsx)(Aee,{children:(0,Et.jsx)(UB,{canvas:R,page:p,site:f,pageStyles:u,body:h,deck:w,children:(0,Et.jsx)(Oee,{to:Dee(t,o,i)})})}),f&&m.map((j,M)=>(0,Et.jsx)(dB,{postId:o,postType:t,slot:j,interact:R.mode==="interact"},o+":"+M)),(0,Et.jsx)(Mee,{})]}),R.mode==="interact"&&(0,Et.jsx)(CB,{body:h,exit:R.exit}),(0,Et.jsx)(Nee,{isActive:!n}),n&&r!==null&&(0,Et.jsx)("a",{...C,className:G("spacepress-admin-site-editor__hyperlink",C.className),"aria-label":(0,ml.__)("Edit","spacepress-admin"),ref:_})]})}var Tn,cj,tu,gi,ml,fs,Et,Iee,Nee,Aee,Mee,Vee,lj,dj=a(()=>{"use strict";we();wt();et();sR();Tn=c(I(),1),cj=c(Jt(),1),tu=c(Be(),1),gi=c(ci(),1),ml=c($e(),1),fs=c(Yr(),1);vb();RH();kH();oB();pB();WB();UR();$B();qB();JB();oj();sj();$b();Et=c(S(),1),{Editor:Iee,FullscreenMode:Nee,BackButton:Aee,PreferencesModal:Mee}=Tee(gi.privateApis);Vee=(0,Tn.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(Lee))}}),lj=Vee});function ou({children:e}){return(0,pj.jsx)(Co,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var pj,GR=a(()=>{"use strict";es();pj=c(S(),1)});import{unlock as Fee}from"@spacepress-admin/admin-toolkit";function Bee({settings:e,template:t,postType:o,postId:n}){let r=(0,Yb.useRef)(null);return(0,hi.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,hi.jsx)(Ar.BlockContextProvider,{value:{postId:n,postType:o},children:(0,hi.jsx)(Hee,{value:t,settings:e,children:(0,hi.jsx)(Ar.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,hi.jsxs)(uj.Disabled,{children:[(0,hi.jsx)(Ar.__unstableEditorStyles,{styles:e.styles}),(0,hi.jsx)(Ar.BlockList,{renderAppender:!1})]})})})})})}var Yb,uj,Ar,hi,Hee,jee,fj,mj=a(()=>{"use strict";Yb=c(I(),1),uj=c(At(),1),Ar=c(xa(),1);vb();hi=c(S(),1),{ExperimentalBlockEditorProvider:Hee}=Fee(Ar.privateApis);jee=(0,Yb.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(Bee))}}),fj=jee});function qR({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,hj.jsx)("iframe",{src:t.toString(),title:(0,gj.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var gj,hj,bj=a(()=>{"use strict";gj=c($e(),1),hj=c(S(),1)});var yj=Ze((yHe,xj)=>{"use strict";xj.exports=window.wp.blockSerializationDefaultParser});function zee(e){let t=(0,bi.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,bi.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,bi.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,bi.createBlock)("core/html",{content:e})]}function wj(e,t,o){if(!su(e))return;let n=(0,Kb.select)(YR.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,bi.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?zee(s.originalContent):[s]);(0,Kb.dispatch)(YR.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var bi,YR,Kb,vj=a(()=>{"use strict";bi=c(Vb(),1),YR=c(Jt(),1),Kb=c(Be(),1);rx()});import{unlock as Uee}from"@spacepress-admin/admin-toolkit";function*Sj(e){for(let t of e)yield t,t.innerBlocks&&(yield*Sj(t.innerBlocks))}function KR(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function _j(e){return e?Rj((0,XR.parse)(e)):void 0}async function Rj(e){let t=[];for(let o of Sj(e))if(o.blockName==="core/navigation"){t.push((0,Fo.resolveSelect)(Ho.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Fo.resolveSelect)(Ho.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Fo.resolveSelect)(Ho.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Fo.resolveSelect)(Ho.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>_j(KR(r)))):t.push(Uee((0,Fo.resolveSelect)(Ho.store)).getNavigationFallbackId().then(r=>(0,Fo.resolveSelect)(Ho.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>_j(KR(i)))))}else o.blockName==="core/page-list"&&t.push((0,Fo.resolveSelect)(Ho.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function Wee(e){if(e)return Promise.allSettled([(0,Fo.resolveSelect)(Ho.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Fo.resolveSelect)(Ho.store).getEntityRecord("root","globalStyles",e)])}async function nu(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:o}=e,n=Promise.allSettled([(0,Fo.resolveSelect)(Ho.store).canUser("update",{kind:"root",name:"site"}),(0,Fo.resolveSelect)(Ho.store).__experimentalGetCurrentGlobalStylesId().then(Wee),(0,Fo.resolveSelect)(Ho.store).__experimentalGetCurrentThemeBaseGlobalStyles()]);try{let{editorPost:r,loadEditorAssets:i}=await import("@spacepress-admin/lazy-editor");await i(r(t,o))}catch(r){throw new gl("Could not load editor assets",{cause:r})}await Promise.allSettled([(0,Fo.resolveSelect)(Ho.store).getEntityRecord("postType",t,o).then(r=>{let i=KR(r),s=i?(0,XR.parse)(i):[];return i&&s.some(l=>!l.blockName&&l.innerHTML.trim())&&wj(t,o,i),Rj(s)}),n])}var Fo,Ho,XR,gl,ZR=a(()=>{"use strict";Fo=c(Be(),1),Ho=c(Jt(),1),XR=c(yj(),1);vj();gl=class extends Error{}});var Ej={};yt(Ej,{default:()=>kj});import{privateApis as $ee}from"@wordpress/route";import{unlock as Gee}from"@spacepress-admin/admin-toolkit";function Yee(e){return"url"in e?(0,_a.jsx)(qR,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,_a.jsx)(fj,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,_a.jsx)(lj,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function kj({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=qee({from:e})??{},[n,r]=(0,ru.useState)(),[i,s]=(0,ru.useState)({isLoaded:!1,template:[]});if((0,ru.useEffect)(()=>{let p=!1;return t&&Kee(t,o).then(f=>{p||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof gl){p||r(f);return}p||s({isLoaded:!0,template:void 0})}),()=>{p=!0}},[t,o]),n)throw n;if(!t)return null;let{component:l=Yee,...d}=t;return i.isLoaded?(0,_a.jsx)(l,{...d,template:i.template??[]}):(0,_a.jsx)(ou,{children:(0,_a.jsx)(Cj.ProgressBar,{})})}var ru,Cj,_a,qee,Kee,Tj=a(()=>{"use strict";ru=c(ye(),1),Cj=c(At(),1);dj();GR();mj();bj();ZR();_a=c(S(),1),{useLoaderData:qee}=Gee($ee);Kee=async(e,t)=>{try{await(t??nu(e))}catch(n){if(!t||!(n instanceof gl))throw n;await nu(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var qj=c(lC(),1),Yj=c(wl(),1);var mC=c(Jt(),1),gC=c(Be(),1),hC=c(nx(),1);rx();var bC=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,gC.select)(mC.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&su(p));return t(l?{...e,path:(0,hC.addQueryArgs)(o,{_embed:"author"})}:e)};var Qb=c(I(),1),Bo=c(Be(),1),hBe=c(Ca(),1);import{privateApis as Rte}from"@wordpress/route";import{unlock as Cte}from"@spacepress-admin/admin-toolkit";var iC=c(I(),1),Fj=c(Ca(),1);we();var Hj=c($e(),1),oC=c(Be(),1),nC=c(Jt(),1);import{privateApis as lte}from"@wordpress/route";import{Page as dte,useColorPreference as pte,unlock as ute}from"@spacepress-admin/admin-toolkit";we();var Tt=c(I(),1);wt();var Xb=c(Ca(),1);et();var Mr=c(At(),1),Ij=c(Jt(),1),hl=c($e(),1),Zb=c(Yr(),1),Nj=c(jh(),1),Xn=c(Be(),1),Jb=c(zc(),1),Aj=c(cS(),1);import{NavigableRegion as Xee,useColorPreference as Zee,Page as Jee,unlock as Qee,EntityValidityProvider as ete,formatDocumentTitle as Pj,useRouterState as QR,useSiteName as tte}from"@spacepress-admin/admin-toolkit";import{speak as ote}from"@wordpress/a11y";import{privateApis as nte}from"@wordpress/route";var pa=c(I(),1);es();var ss=c($e(),1),oR=c(Be(),1);et();Jo();we();wt();var KV=c(At(),1);et();var HV=c(I(),1),BV=c(At(),1),jV=c(S(),1);import{privateApis as ZZ}from"@wordpress/route";import{unlock as JZ}from"@spacepress-admin/admin-toolkit";var{createLink:QZ}=JZ(ZZ);function eJ(e,t){return(0,jV.jsx)(BV.__experimentalItem,{as:"a",ref:t,...e})}var tJ=(0,HV.forwardRef)(eJ),oJ=QZ(tJ),eb=oJ;var GV=c(I(),1);wt();es();var ob=c(At(),1),qV=c($e(),1);et();wt();var zV=c(S(),1);function AS({badge:e}){return e==null||e===""?null:(0,zV.jsx)(f_,{children:String(e)})}var YV=c(ne(),1);et();var tb={home:Sc,dashboard:Sc,page:Rc,pages:Rc,post:Ac,verse:Ac,book:Ec,docs:Ec,postContent:Ec,postList:sh,list:sh,listView:zg,table:sp,database:sp,grid:_c,image:qs,media:qs,brush:Ui,calendar:l1,design:Ui,settings:Zr,cog:Zr,gear:Zr,clock:hh,location:Wg,star:ph,person:nh,mail:Pg,people:$i,pin:i0,users:$i,plugins:kc,postAuthor:nh,comment:Kr,comments:Kr,commentContent:Kr,envelope:Pg,store:Ks,commerce:Ks,cart:Ks,products:Ks,globe:Xr,globals:Xr,shield:Tc,starEmpty:ph,identity:Tc,lock:J1,mapMarker:Wg,key:q1,tool:Gi,tools:Gi,chartBar:Wi,analytics:Wi,layout:K1,box:a1,archive:Ed,bell:Nd,tag:S0,time:hh,category:ug,code:kg,file:Ag,wordpress:fp,styles:Pc,navigation:Yg,payment:Cc,paragraph:Xg,"admin-home":Sc,"admin-page":Rc,"admin-post":Ac,"admin-media":qs,"admin-comments":Kr,"admin-appearance":Ui,"admin-plugins":kc,"admin-users":$i,"admin-tools":Gi,"admin-settings":Zr,"admin-generic":Zr,"admin-site":Xr,"admin-site-alt3":Xr,"admin-network":Xr,"admin-customizer":Pc,"admin-links":Yg,"book-alt":Ec,"chart-bar":Wi,"chart-area":Wi,"chart-line":Wi,"chart-pie":Wi,"editor-code":kg,"editor-table":sp,"grid-view":_c,"list-view":zg,"media-document":Ag,"media-archive":Ed,"shield-alt":Tc,"wordpress-alt":fp,groups:$i,networking:Xr,"products-alt":Ks,money:Cc,"money-alt":Cc,art:Ui,category_icon:ug};function UV(e){let t=e.trim();if(t){if(Object.hasOwn(tb,t))return tb[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(tb,o))return tb[o]}}}var nJ={dashboard:Sc,settings:Zr,"settings-general":Zr,"settings-users":$i,"settings-reading":Xg,"settings-discussion":Kr,"settings-plugins":kc,"settings-tools":Gi,"settings-deployments":Ed,"settings-experiments":Gi,page:Rc,post:Ac,plugins:kc,attachment:qs,media:qs,comment:Kr,comments:Kr,globals:Xr,tools:Gi,users:$i,"users-identity":Tc,classic:fp,finance:Cc};function WV(e){for(let[t,o]of Object.entries(nJ))e(t,{icon:o})}var Rr=c(S(),1);function $V(e){return(0,GV.isValidElement)(e)&&(e.type===YV.SVG||e.type==="svg")}function MS(e){if($V(e))return(0,Rr.jsx)(qe,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,Rr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=UV(e);if($V(t))return(0,Rr.jsx)(qe,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,Rr.jsx)(ob.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function nb(){return(0,Rr.jsx)(qe,{icon:(0,qV.isRTL)()?x1:v1})}function ts({icon:e,badge:t,trailing:o,children:n}){return(0,Rr.jsxs)(Co,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[MS(e),(0,Rr.jsx)(ob.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,Rr.jsx)(AS,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var Gc=c(S(),1);function Lp({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,Gc.jsx)(ts,{icon:t,badge:n,children:o});return s?(0,Gc.jsxs)(KV.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:G("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,Gc.jsx)(qe,{icon:o1,size:20})]}):(0,Gc.jsx)(eb,{to:r,className:G("spacepress-admin-sidebar-navigation-item",e),children:l})}we();var XV=c(At(),1);var rb=c(S(),1);function OS({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,rb.jsx)(XV.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,rb.jsx)(ts,{icon:o,badge:r,trailing:(0,rb.jsx)(nb,{}),children:n})})}we();var ZV=c(I(),1);wt();var qc=c(At(),1);et();var JV=c(Yr(),1),QV=c(Be(),1);Jo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var ni=c(S(),1),rJ=.2;function DS({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,QV.useSelect)(f=>f(Ce).getMenuItems(),[]),d=(0,ZV.useMemo)(()=>l.filter(f=>f.parent===t),[l,t]),p=(0,JV.useReducedMotion)();return(0,ni.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,ni.jsx)(qc.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,ni.jsx)(ts,{icon:o,badge:r,trailing:(0,ni.jsx)(qe,{icon:g1,className:G("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,ni.jsx)(qc.__unstableAnimatePresence,{initial:!1,children:i&&(0,ni.jsx)(qc.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:rJ,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((f,u)=>(0,ni.jsx)(Lp,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var ib=c(S(),1);function LS({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,ib.jsx)(eb,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,ib.jsx)(ts,{icon:o,badge:r,trailing:(0,ib.jsx)(nb,{}),children:n})})}wt();es();var Yc=c(At(),1),sb=c($e(),1);et();var tF=c(Yr(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var os=c(S(),1);import{useNavigate as iJ}from"@wordpress/route";var sJ=.3,eF=e=>({x:e==="forward"?100:-100,opacity:0}),aJ={initial:eF,animate:{x:0,opacity:1},exit:eF};function VS({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,navigationKey:i,onNavigate:s}){let l=(0,sb.isRTL)()?Dd:Gs,d=(0,tF.useReducedMotion)(),p=iJ(),f=async u=>{u.preventDefault(),await p({to:r?.to??""}),s({id:r?.id,direction:"backward"})};return(0,os.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,os.jsx)(Yc.__unstableAnimatePresence,{initial:!1,children:(0,os.jsxs)(Yc.__unstableMotion.div,{custom:n,variants:aJ,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:d?0:sJ,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,os.jsxs)(Co,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,os.jsx)(Ue,{icon:l,onClick:f,label:(0,sb.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,os.jsx)(Yc.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},i)})})}wt();es();var oF=c(At(),1);et();var Vp=c($e(),1),nF=c(ye(),1),rF=c(Be(),1),iF=c(Jt(),1);Jo();import{Link as cJ}from"@wordpress/route";import{unlock as lJ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var qt=c(S(),1),{Menu:ca}=lJ(oF.privateApis);function dJ(){let{currentUser:e,logoutUrl:t}=(0,rF.useSelect)(i=>{let{getCurrentUser:s}=i(iF.store),{getDashboardContext:l}=i(Ce);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,nF.useState)();return(0,qt.jsx)(aa.Provider,{delay:0,children:(0,qt.jsxs)(aa.Root,{children:[(0,qt.jsxs)(ca,{onOpenChange:()=>{},children:[(0,qt.jsx)(ca.TriggerButton,{render:(0,qt.jsx)(aa.Trigger,{"aria-label":(0,Vp.__)("Account","spacepress-admin"),render:(0,qt.jsx)(ho,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,qt.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,qt.jsx)(qe,{size:22,icon:I1})})}),(0,qt.jsxs)(ca.Popover,{children:[(0,qt.jsx)(ca.Item,{render:(0,qt.jsx)(cJ,{to:"/profile"}),children:(0,qt.jsx)(ca.ItemLabel,{children:(0,Vp.__)("Profile","spacepress-admin")})}),(0,qt.jsx)(ca.Item,{render:(0,qt.jsx)("a",{href:t}),children:(0,qt.jsx)(ca.ItemLabel,{children:(0,Vp.__)("Log out","spacepress-admin")})})]})]}),(0,qt.jsx)(aa.Popup,{children:(0,Vp.__)("Account","spacepress-admin")})]})})}var sF=dJ;we();wt();var cb=c(Be(),1),rs=c($e(),1),AF=c(Jt(),1),MF=c(cF(),1);et();var Zc=c(dF(),1),OF=c(jh(),1),ZS=c(nx(),1);jp();import{SiteIconLink as SJ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var Cr=c(S(),1),RJ={displayShortcut:Zc.displayShortcut.primary("k"),ariaKeyShortcut:Zc.rawShortcut.primary("k"),label:Zc.shortcutAriaLabel.primary("k")};function CJ(){let{homeUrl:e,siteTitle:t}=(0,cb.useSelect)(l=>{let{getEntityRecord:d}=l(AF.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,ZS.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,cb.useDispatch)(OF.store),n=(0,rs.__)("Open command palette","spacepress-admin"),r=la(),i,s;return r?r==="/"?(i={href:KS(e,r),"aria-label":(0,rs.__)("Back to site","spacepress-admin")},s=(0,rs.__)("\u2190 Back to site","spacepress-admin")):(i={href:KS(e,r),"aria-label":(0,rs.sprintf)((0,rs.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,ZS.filterURLForDisplay)(e):"/"),(0,Cr.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,Cr.jsx)(SJ,{to:"/","aria-label":(0,rs.__)("Go to the Dashboard","spacepress-admin")}),(0,Cr.jsx)(hp,{...i,className:G("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,Cr.jsxs)("span",{children:[(0,Cr.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,MF.decodeEntities)(t)}),(0,Cr.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,Cr.jsx)(xn,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,Cr.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ys,onClick:()=>o(),size:"compact",label:n,shortcut:RJ})})]})}var DF=CJ;var zp=c(I(),1),FF=c(Be(),1);Jo();import{useMatches as EJ}from"@spacepress-admin/admin-toolkit";var LF=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},kJ=(e,t,o)=>{if(!o||o===e)return!1;let n=LF(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},lb=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=LF(e),r=null,i=0;for(let s of t)s.to&&kJ(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Jc=(e,t)=>e?t.find(o=>o.id===e):void 0,JS=(e,t)=>{let o=Jc(Jc(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:JS(o.id,t)},VF=(e,t)=>{let o=Jc(Jc(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},QS=(e,t)=>{let o=Jc(e,t);if(o)return o.parent_type==="submenu"?o.id:QS(Jc(o.parent,t)?.id,t)};var TJ=(e,t)=>{if(e)return e.parent_type==="drilldown"?JS(e.id,t):QS(e.id,t)},eR=(e,t)=>{let o=lb(e,t);return[TJ(o,t),VF(o?.id,t)]};function HF(){let e=EJ(),t=(0,FF.useSelect)(l=>l(Ce).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,zp.useState)(()=>eR(o,t)[0]),[i,s]=(0,zp.useState)(()=>eR(o,t)[1]);return(0,zp.useEffect)(()=>{let[l,d]=eR(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}wt();var jF=c(At(),1);et();var is=c($e(),1);import{Link as PJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var Wn=c(S(),1),IJ={info:$1,warning:p1,star:w0,bell:Nd},BF={primary:"solid",secondary:"outline",link:"minimal"},NJ={info:(0,is.__)("Information","spacepress-admin"),warning:(0,is.__)("Warning","spacepress-admin"),urgent:(0,is.__)("Urgent","spacepress-admin"),error:(0,is.__)("Error","spacepress-admin")},AJ={info:"info",warning:"warning",urgent:"error",error:"error"};function zF({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?IJ[e.icon]:void 0,o=e.action?.style&&BF[e.action.style]?BF[e.action.style]:"outline";return(0,Wn.jsx)(jF.Notice,{status:AJ[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,Wn.jsxs)(xn,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,Wn.jsx)(qe,{icon:t,size:24,"aria-label":(0,is.sprintf)((0,is.__)("%s notification","spacepress-admin"),NJ[e.severity]||e.severity)}),(0,Wn.jsxs)(xn,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,Wn.jsxs)(xn,{direction:"column",children:[(0,Wn.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,Wn.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,Wn.jsx)(ho,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,Wn.jsx)(PJ,{to:e.action.url}),children:e.action.text})]})]})})}var UF=c(I(),1);es();var db=c($e(),1),pb=c(At(),1),da=c(S(),1);import{Page as MJ}from"@spacepress-admin/admin-toolkit";var si=class extends UF.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,da.jsx)(MJ,{title:(0,db.__)("Something went wrong","spacepress-admin"),children:(0,da.jsxs)(Co,{direction:"column",gap:4,align:"flex-start",children:[(0,da.jsx)("div",{style:{width:"100%"},children:(0,da.jsx)(pb.Notice,{status:"error",isDismissible:!1,children:(0,db.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,da.jsx)(pb.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,db.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var ub=c(I(),1);wt();var WF=c(Be(),1),fb=c($e(),1),$F=c(At(),1);Jo();var Lt=c(S(),1);import{Link as OJ,useNavigate as DJ}from"@wordpress/route";import{unlock as LJ}from"@spacepress-admin/admin-toolkit";var{Menu:_n}=LJ($F.privateApis);function GF(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function qF(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!GF(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function VJ(e){if(!(e.callback||!e.to))return GF(e)?(0,Lt.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,Lt.jsx)(OJ,{to:e.to})}function FJ(e,t){return(0,Lt.jsx)(_n.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:qF(e,t),children:e.label?(0,Lt.jsx)(_n.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function HJ(e,t){return(0,Lt.jsxs)(ub.default.Fragment,{children:[(0,Lt.jsx)(_n.Separator,{}),(0,Lt.jsxs)(_n.Group,{children:[e.label&&(0,Lt.jsx)(_n.GroupLabel,{children:e.label}),tR(e.children,t)]})]},`group-${e.id}`)}function BJ(e,t){return(0,Lt.jsxs)(_n,{children:[(0,Lt.jsx)(_n.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,Lt.jsx)(_n.ItemLabel,{children:e.label})}),(0,Lt.jsx)(_n.Popover,{children:tR(e.children,t)})]},`submenu-${e.id}`)}function tR(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?HJ({...o,children:n},t):BJ({...o,children:n},t):FJ(o,t)})}function jJ({icon:e,item:t}){let[o,n]=(0,ub.useState)(!1),r=qF(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,fb.sprintf)((0,fb.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:VJ(t)})}function zJ({parent:e,icon:t,label:o}){let n=(0,WF.useSelect)(s=>s(Ce).getMetaMenuItems(e),[e]),r=n.length,i=DJ();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,Lt.jsx)(jJ,{icon:t,item:n[0]}):(0,Lt.jsxs)(_n,{children:[(0,Lt.jsx)(_n.TriggerButton,{render:(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,Lt.jsx)(_n.Popover,{className:"spacepress-admin-site-hub_help-menu",children:tR(n,i)})]})}var YF=zJ;var Ct=c(S(),1),KF=["home","content","commerce","data","site","extensions"],XF={content:(0,ss.__)("Content","spacepress-admin"),commerce:(0,ss.__)("Commerce","spacepress-admin"),data:(0,ss.__)("Data","spacepress-admin"),site:(0,ss.__)("Manage","spacepress-admin"),extensions:(0,ss.__)("Extensions","spacepress-admin"),system:(0,ss.__)("System","spacepress-admin")};function UJ(e,t){return t||(e in XF?XF[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function WJ(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:UJ(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!KF.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...KF,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function $J(){let e=(0,oR.useSelect)(g=>g(Ce).getCurrentNudge(),[]),[t,o]=(0,pa.useState)(),[n,r,i,s]=HF(),l=(0,oR.useSelect)(g=>g(Ce).getMenuItems(),[]),d=(0,pa.useMemo)(()=>l.find(g=>g.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",f=({id:g,direction:x})=>{o(x),r(g)},u=g=>{s(i===g?void 0:g)},m=(0,pa.useMemo)(()=>l.filter(g=>g.parent===n),[l,n]),h=(0,pa.useMemo)(()=>d?.parent!==void 0?l.find(({id:g})=>g===d.parent):l[0],[d,l]),b=g=>g.parent_type==="dropdown"?(0,Ct.jsx)(DS,{id:g.id,className:"spacepress-admin-sidebar-navigation-item",icon:g.icon,badge:g.badge,isExpanded:i===g.id,onToggle:()=>u(g.id),children:g.label},g.id):g.parent_type==="drilldown"?(0,Ct.jsx)(OS,{id:g.id,icon:g.icon,badge:g.badge,onNavigate:f,children:g.label},g.id):g.parent_type==="submenu"?(0,Ct.jsx)(LS,{id:g.id,to:g.to,icon:g.icon,badge:g.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:g.label},g.id):(0,Ct.jsx)(Lp,{to:g.to,icon:g.icon,badge:g.badge,children:g.label},g.id),w=(0,pa.useMemo)(()=>d?null:WJ(m),[d,m]);return(0,Ct.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,Ct.jsx)(DF,{}),(0,Ct.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,Ct.jsx)(VS,{isRoot:!d,title:d?d.label:"",backMenuItem:h,animationDirection:t,navigationKey:p,onNavigate:f,content:w?(0,Ct.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:w.map(g=>(0,Ct.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":g.key,children:[g.label&&(0,Ct.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:g.label}),(0,Ct.jsx)("div",{role:"list",children:g.items.map(b)})]},g.key))}):(0,Ct.jsx)("div",{role:"list",children:m.map(b)})})}),e&&(0,Ct.jsx)(si,{children:(0,Ct.jsx)(zF,{nudge:e})}),(0,Ct.jsx)(Co,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,Ct.jsxs)(Co,{direction:"row",align:"center",justify:"space-between",children:[(0,Ct.jsx)(sF,{}),(0,Ct.jsx)(Co,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,Ct.jsx)(YF,{parent:"wp-logo",icon:$d,label:(0,ss.__)("Help","spacepress-admin")})})]})})]})}var nR=$J;var ua=c(jh(),1),fa=c(ye(),1),Qc=c($e(),1);sR();var gb=c(Be(),1);import{useNavigate as qJ}from"@wordpress/route";Jo();function YJ(){let e=qJ(),t=(0,gb.useSelect)(n=>n(Ce).getMenuItems(),[]);return{commands:(0,fa.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,Qc._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,Qc.sprintf)((0,Qc.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:MS(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,f=p?p.to:l.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),d()}}))},[t,e])}}function QF(){return(0,ua.useCommandLoader)({name:"spacepress-admin/navigate",hook:YJ}),null}function eH(){let e=(0,gb.useRegistry)(),t=mb(),o=(0,fa.useRef)(!1);(0,fa.useLayoutEffect)(()=>JF(()=>{o.current=!0,e.dispatch(ua.store).open()}),[e]),(0,fa.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(ua.store).isOpen()?o.current||(e.dispatch(ua.store).close(),Up("palette")):o.current=!1},ua.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var hb=c(Be(),1),tH="core",aR=!1;async function cR(){if(!aR){aR=!0;try{await(0,hb.resolveSelect)(tH).getPostTypes({per_page:-1})}catch{aR=!1}}}function KJ(){try{let t=(0,hb.select)(tH)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var XJ=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function ZJ(e,t){let o=t.filter(n=>n.slug!=="product");return XJ.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function JJ(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function QJ(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=JJ(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function lR(e,t){try{let o=KJ(),n=e.flatMap(i=>ZJ(i.path,o));return{menuItems:QJ(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Jo();var dR=c(ye(),1);ii();var oH=c(Be(),1),nH=c(Jt(),1);import{useEntityValidity as eQ}from"@spacepress-admin/admin-toolkit";function bb(){let{isEntityValid:e,documentChanges:t}=eQ(),o=(0,oH.useSelect)(i=>i(nH.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function pR(){let{isDirty:e}=bb();return(0,dR.useEffect)(()=>{$S(e)},[e]),(0,dR.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var el=c(I(),1);import{unlock as tQ}from"@spacepress-admin/admin-toolkit";import{privateApis as oQ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var uR=c(S(),1),{useRouterState:nQ}=tQ(oQ),rQ=150;function fR(){let{isLoading:e,isTransitioning:t}=nQ({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,el.useState)(0),[r,i]=(0,el.useState)(!1);return(0,el.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},rQ);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,el.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,uR.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,uR.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}ii();wt();es();var mR=c(Jt(),1),ma=c(Be(),1),iH=c(Wp(),1),$n=c($e(),1);et();var sH=c(zc(),1),ai=c(I(),1);import{errorMessage as iQ,getNoticeFromSettledResults as sQ,saveDirtyEntitiesSettled as aQ,useBlocker as cQ,useRouter as lQ}from"@spacepress-admin/admin-toolkit";var Sn=c(S(),1),dQ={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function gR(){let e=lQ(),t=(0,ma.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=bb(),{clearEntityRecordEdits:s}=(0,ma.useDispatch)(mR.store),{createErrorNotice:l}=(0,ma.useDispatch)(sH.store),d=(0,ma.useSelect)(k=>i.some(T=>k(mR.store).isSavingEntityRecord(T.kind,T.name,T.key)),[i]),[p,f]=(0,ai.useState)(!1),u=(0,ai.useRef)(!1),m=(0,ai.useRef)(!1),h=(0,ai.useRef)(i),b=(0,ai.useRef)(n);b.current=n;let w=p||d||!!r?.saving,g=cQ({shouldBlockFn:({current:k,next:T})=>b.current&&k.pathname!==T.pathname,withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,ai.useEffect)(()=>e.subscribe("onResolved",()=>{if(m.current){for(let k of h.current)k.key!==void 0&&s(k.kind,k.name,k.key);m.current=!1,h.current=[]}}),[s,e]);let x=o?(0,$n.__)("Save changes before leaving?","spacepress-admin"):(0,$n.__)("Fix errors before leaving?","spacepress-admin"),y=o?(0,$n.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,$n.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),R=(0,$n.__)("Discard changes","spacepress-admin"),v=o?(0,$n.__)("Save changes","spacepress-admin"):(0,$n.__)("Continue editing","spacepress-admin"),_=k=>void l(k,{...dQ,icon:(0,Sn.jsx)(qe,{icon:O1})}),C=()=>{m.current=!1,h.current=[],g.reset?.()};return g.status==="blocked"?(0,Sn.jsx)(ei.Root,{open:!0,title:x,onOpenChange:k=>{k||C()},children:(0,Sn.jsxs)(ei.Popup,{children:[(0,Sn.jsxs)(ei.Header,{children:[(0,Sn.jsx)(ei.Heading,{}),(0,Sn.jsx)(ei.CloseIcon,{})]}),(0,Sn.jsx)("p",{children:y}),(0,Sn.jsxs)(ei.Footer,{children:[(0,Sn.jsx)(ho,{variant:"minimal",tone:"neutral",disabled:w,onClick:()=>{m.current=!0,h.current=[...i],(0,iH.doAction)("spAdmin.unsavedChangesDiscarded"),g.proceed()},children:R}),(0,Sn.jsx)(ho,{loading:o&&w,disabled:w,loadingAnnouncement:(0,$n.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){C();return}if(!u.current){u.current=!0,f(!0),m.current=!1,h.current=[];try{let k=await aQ({registry:t,dirtyEntityRecords:i});if(r?.dirty&&k.push(...await Promise.allSettled([r.save()])),k.every(P=>P.status==="fulfilled")){g.proceed();return}let T=sQ({results:k,messages:{error:(0,$n.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});T.kind==="error"&&_(T.message)}catch(k){_(iQ(k,(0,$n.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:v})]})]})}):null}var De=c(S(),1),rte=(0,Tt.lazy)(()=>import("@spacepress-admin/ai-agent")),ite=(0,Tt.lazy)(()=>Promise.resolve().then(()=>(Tj(),Ej))),{Outlet:JR,useLoaderData:Mj}=Qee(nte),ste=.2,bl=(0,Tt.createContext)("");function ate(e){let t=(0,Tt.useRef)(!1),o=QR({select:m=>m.location.pathname}),n=Mj({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=tte(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,Xn.useSelect)(m=>({labels:!l&&i?m(Ij.store).getPostType(i)?.labels:void 0,menuItems:m(Ce).getMenuItems()}),[l,i]),{fullTitle:f,leafTitle:u}=(0,Tt.useMemo)(()=>{let m=l;!m&&i&&(m=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let h=lb(o,p);if(m){let w=h?.label&&h.to!=="/"&&h.label!==m?h.label:void 0;return{fullTitle:Pj(m,w,s),leafTitle:m}}if(!h?.label)return{fullTitle:void 0,leafTitle:void 0};let b=h.parent?p.find(w=>w.id===h.parent)?.label:void 0;return{fullTitle:Pj(h.label,b,s),leafTitle:h.label}},[o,l,i,d,p,s]);(0,Tt.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,Tt.useEffect)(()=>{u&&vF(u)},[u]),(0,Tt.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&ote(u,"assertive")},[u])}function cte(){let e=(0,Xn.useSelect)(g=>g(Ce).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Zee(),o=(0,Zb.useViewportMatch)("medium","<"),[n,r]=(0,Tt.useState)(!1),i=(0,Mr.__unstableUseNavigateRegions)(),s=(0,Zb.useReducedMotion)(),l=QR({select:g=>String(g.matches.at(-1)?.routeId??"")}),d=QR({select:g=>g.location.pathname});ate(l),QF(),eH();let{createErrorNotice:p}=(0,Xn.useDispatch)(Jb.store);function f(g){p((0,hl.sprintf)((0,hl.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),g))}let{canvas:u}=Mj({from:l})??{};(0,Tt.useEffect)(()=>{r(!1)},[d,o]);let m=Un(),h=u?.isPreview&&o&&!m;(0,Tt.useEffect)(()=>{wF(d)},[d]),(0,Tt.useEffect)(()=>{if(!e)return;let g=!0,x;return cR(),import("@spacepress-admin/ai-agent").then(({store:y})=>{g&&(x=y,(0,Xn.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>lR((0,Xn.select)(Ce).getRoutes(),(0,Xn.select)(Ce).getMenuItems())}))}).catch(()=>{}),()=>{g=!1,x&&(0,Xn.dispatch)(x).removeContextEntry("sitemap")}},[e]);let b=(0,De.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:e0,onClick:()=>r(!0),label:(0,hl.__)("Open sidebar","spacepress-admin"),size:"compact"}),w={type:"tween",duration:s?0:ste,ease:"easeOut"};return(0,De.jsx)(Mr.SlotFillProvider,{children:(0,De.jsxs)(ete,{children:[(0,De.jsxs)(Xb.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,De.jsx)(fR,{}),(0,De.jsxs)(Xb.ThemeProvider,{color:t.sidebar,children:[o&&!m&&(0,De.jsx)(Jee.SidebarToggleFill,{children:b}),(0,De.jsx)(pR,{}),(0,De.jsx)(gR,{}),(0,De.jsx)(Nj.CommandMenu,{}),(0,De.jsx)(Jb.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,De.jsx)("div",{...i,ref:i.ref,className:G("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,De.jsx)(Mr.__unstableAnimatePresence,{children:o&&n&&(0,De.jsx)(Mr.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:w,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:g=>{g.key==="Escape"&&r(!1)}})}),(0,De.jsx)(Mr.__unstableAnimatePresence,{children:o&&n&&!m&&(0,De.jsx)(Mr.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:w,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,De.jsx)(nR,{})})}),!o&&!m&&(0,De.jsx)(Xee,{ariaLabel:(0,hl.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,De.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,De.jsx)(nR,{})})}),(0,De.jsx)(bl.Provider,{value:"base",children:(0,De.jsx)(JR,{})}),(0,De.jsx)(bl.Provider,{value:"stage",children:(0,De.jsx)(JR,{})}),(0,De.jsx)(bl.Provider,{value:"inspector",children:(0,De.jsx)(JR,{})}),u&&(0,De.jsx)(Xb.ThemeProvider,{color:t.app,children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[h&&(0,De.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,De.jsx)("div",{className:G("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":h}),children:(0,De.jsx)(si,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)(ite,{currentRouteId:l})})})})]})})]})})]})]}),(0,De.jsx)(Aj.PluginArea,{onError:f}),e&&(0,De.jsx)(si,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)(rte,{})})})]})})}var eC=cte;GR();ZR();function Oj(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Hp();ii();jp();var en=c(S(),1),{createRootRoute:fte,createRoute:Dj,createRouter:mte,createLazyRoute:gte,createBrowserHistory:Bj,useLoaderData:hte,parseHref:jj}=ute(lte),iu=e=>import(e);function rC({children:e,wrapperClassname:t}){let{themeColorSettings:o}=pte();return(0,en.jsx)(Fj.ThemeProvider,{color:o.app,children:(0,en.jsx)("div",{className:G("spacepress-admin-layout__surface",t),children:(0,en.jsx)(si,{children:e})})})}function bte(){let e=(0,iC.useContext)(bl);if(!e)return(0,en.jsx)(eC,{});if(e==="stage")return(0,en.jsx)(rC,{wrapperClassname:"is-stage",children:(0,en.jsx)(dte,{children:(0,en.jsx)(ou,{children:(0,en.jsx)("h1",{children:(0,Hj.__)("Route not found","spacepress-admin")})})})})}var tC=fte({component:eC,loader:async()=>{await Promise.all([(0,oC.resolveSelect)(nC.store).getEntityRecord("root","__unstableBase"),(0,oC.resolveSelect)(nC.store).getCurrentUser()])}});function Lj(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=nu(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function xte(e,t){return function(){let{inspector:n}=hte({from:e})??{};switch((0,iC.useContext)(bl)){case"inspector":return t.inspector&&n?(0,en.jsx)(rC,{wrapperClassname:"is-inspector",children:(0,en.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,en.jsx)(rC,{wrapperClassname:"is-stage",children:(0,en.jsx)(t.stage,{})}):null}return null}}var Vj=({search:e})=>({search:e});function yte(e,t,o){return o?e.lazy(()=>iu(o).then(n=>gte(t)({component:xte(t,n)}))):e}var wte=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?Dj({getParentRoute:()=>tC,loaderDeps:Vj,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await iu(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await iu(n);if(s)return Lj({...o,...s})(i)}}):Dj({getParentRoute:()=>tC,loaderDeps:Vj,path:o.path,loader:Lj(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return yte(r,o.path,o.content_module)});return tC.addChildren(t)};function zj(e){let t=la();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),Kc(o)}function vte(e){return Bj({parseLocation:()=>{let t=new URL(window.location.href),o=XS(US(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return jj(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of zS())n.set(r,i);return zj(`${window.location.pathname}?${n}`)}})}function _te(){let e=Un();return Bj({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=XS(e?US(t):t);return jj(o,window.history.state)},createHref:e?yF:zj})}function Ste(e){if(!la())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,ab(i),s),e.replace=(r,i,s)=>n(r,ab(i),s),e}var Uj=(e=[])=>{let t=wte(e),{mountPath:o}=Fp(),n=Oj(window.location.pathname,o)==="browser"?_te():vte(o),r=Ste(n);return mte({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:bte,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Hp();ii();jp();Jo();var Wj=c(Be(),1);Jo();var Gj=c(S(),1);function $j(){let t=(0,Wj.useSelect)(r=>r(Ce).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,Gj.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var xl=c(S(),1),{RouterProvider:kte}=Cte(Rte);Yj.default.use(bC);function Ete(){let e=(0,Bo.useSelect)(o=>o(Ce).getRoutes(),[]),t=(0,Qb.useMemo)(()=>Uj(e),[e]);return(0,xl.jsx)(kte,{router:t})}async function Tte(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};if(kF(l),SF(l),NF(l),e.forEach((0,Bo.dispatch)(Ce).registerRoute),t.forEach(p=>{(0,Bo.dispatch)(Ce).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,Bo.dispatch)(Ce).registerSiteHubHelpMenuItem(p.id,p)}),WV((0,Bo.dispatch)(Ce).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let f=await iu(p);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${p}:`,f)}})),r?.dashboard_widget_types&&(0,Bo.dispatch)(Ce).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Bo.dispatch)(Ce).setDashboardDefaultLayout(r.dashboard_default_layout),r){(0,Bo.dispatch)(Ce).setDashboardContext(r);let{inplace:p}=r;p&&window.spPrepared?.then(f=>{f!==null&&(0,Bo.dispatch)(Ce).setDashboardContext({...r,inplace:{...p,block:f}})})}/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,qj.createRoot)(s);return d.render((0,xl.jsxs)(Qb.StrictMode,{children:[(0,xl.jsx)(Ete,{}),(0,xl.jsx)($j,{})]})),()=>{d.unmount();for(let p of e)(0,Bo.dispatch)(Ce).unregisterRoute(p.path);for(let p of t)(0,Bo.dispatch)(Ce).unregisterMenuItem(p.id);for(let p of o)(0,Bo.dispatch)(Ce).unregisterSiteHubHelpMenuItem(p.id)}}var Pte=Tte;var Or=c(Be(),1);Jo();function Ite(e,t){(0,Or.dispatch)(Ce).updateMenuItem(e,t)}function Nte(e){(0,Or.dispatch)(Ce).unregisterSiteHubHelpMenuItem(e)}function Ate(e){(0,Or.dispatch)(Ce).setNudges(e)}function Mte(e){(0,Or.dispatch)(Ce).registerDashboardNotice(e)}function Ote(e){(0,Or.dispatch)(Ce).unregisterDashboardNotice(e)}function Dte(e,t){(0,Or.dispatch)(Ce).updateDashboardNotice(e,t)}function Lte(e){(0,Or.dispatch)(Ce).registerModal(e)}function Vte(e){(0,Or.dispatch)(Ce).unregisterModal(e)}function Fte(e){(0,Or.dispatch)(Ce).setDashboardContext(e)}Jo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Hp();ii();export{lR as buildSitemapData,Pte as init,Un as isEmbedded,cR as preloadSitemapData,Mte as registerDashboardNotice,Lte as registerModal,Fte as setDashboardContext,Ate as setNudges,Fp as siteConfig,Ce as store,Ote as unregisterDashboardNotice,Vte as unregisterModal,Nte as unregisterSiteHubHelpMenuItem,Dte as updateDashboardNotice,Ite as updateMenuItem};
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
