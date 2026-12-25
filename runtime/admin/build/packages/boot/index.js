import '__i18n__';
var Yj=Object.create;var tx=Object.defineProperty;var Kj=Object.getOwnPropertyDescriptor;var Xj=Object.getOwnPropertyNames;var Zj=Object.getPrototypeOf,Jj=Object.prototype.hasOwnProperty;var a=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ze=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),wt=(e,t)=>{for(var o in t)tx(e,o,{get:t[o],enumerable:!0})},Qj=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Xj(t))!Jj.call(e,r)&&r!==o&&tx(e,r,{get:()=>t[r],enumerable:!(n=Kj(t,r))||n.enumerable});return e};var c=(e,t,o)=>(o=e!=null?Yj(Zj(e)):{},Qj(t||!e||!e.__esModule?tx(o,"default",{value:e,enumerable:!0}):o,e));var er=Ze((Fte,rC)=>{"use strict";rC.exports=window.ReactDOM});var sC=Ze(ox=>{"use strict";var iC=er();ox.createRoot=iC.createRoot,ox.hydrateRoot=iC.hydrateRoot;var Hte});var vl=Ze((jte,aC)=>{"use strict";aC.exports=window.wp.apiFetch});var Qt=Ze((zte,cC)=>{"use strict";cC.exports=window.wp.coreData});var Be=Ze((Ute,lC)=>{"use strict";lC.exports=window.wp.data});var nx=Ze((Wte,dC)=>{"use strict";dC.exports=window.wp.url});function iu(e){return e!=="attachment"&&!e.startsWith("wp_")}var rx=a(()=>{"use strict"});var I=Ze((Yte,gC)=>{"use strict";gC.exports=window.React});var Ca=Ze((Kte,hC)=>{"use strict";hC.exports=window.wp.theme});function bC(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=bC(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function ez(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=bC(e))&&(n&&(n+=" "),n+=t);return n}var G,we=a(()=>{"use strict";G=ez});var $e=Ze((Zte,xC)=>{"use strict";xC.exports=window.wp.i18n});function Ye(e,t){let o=wC.useRef(yC);return o.current===yC&&(o.current=e(t)),o}var wC,yC,ao=a(()=>{"use strict";"use client";wC=c(I(),1),yC={}});function Po(e,t,o,n){let r=Ye(_C).current;return tz(r,e,t,o,n)&&SC(r,[e,t,o,n]),r.callback}function vC(e){let t=Ye(_C).current;return oz(t,e)&&SC(t,e),t.callback}function _C(){return{callback:null,cleanup:null,refs:[]}}function tz(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function oz(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function SC(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var gs=a(()=>{"use strict";ao()});function ka(e){return nz>=e}var RC,nz,su=a(()=>{"use strict";RC=c(I(),1),nz=parseInt(RC.version,10)});function ix(e){if(!CC.isValidElement(e))return null;let t=e,o=t.props;return(ka(19)?o?.ref:t.ref)??null}var CC,kC=a(()=>{"use strict";CC=c(I(),1);su()});function _l(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var sx=a(()=>{"use strict"});function Le(){}var rn,Ve,bt=a(()=>{"use strict";rn=Object.freeze([]),Ve=Object.freeze({})});function EC(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var TC=a(()=>{"use strict"});function PC(e,t){return typeof e=="function"?e(t):e}var IC=a(()=>{"use strict"});function NC(e,t){return typeof e=="function"?e(t):e}var AC=a(()=>{"use strict"});function ot(e,t,o,n,r){if(!o&&!n&&!r&&!e)return au(t);let i=au(e);return t&&(i=Sl(i,t)),o&&(i=Sl(i,o)),n&&(i=Sl(i,n)),r&&(i=Sl(i,r)),i}function OC(e){if(e.length===0)return MC;if(e.length===1)return au(e[0]);let t=au(e[0]);for(let o=1;o<e.length;o+=1)t=Sl(t,e[o]);return t}function au(e){return LC(e)?{...e(MC)}:rz(e)}function Sl(e,t){return LC(t)?t(e):iz(e,t)}function rz(e){let t={...e};for(let o in t){let n=t[o];DC(o,n)&&(t[o]=VC(n))}return t}function iz(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=_l(e.style,n);break}case"className":{e[o]=ax(e.className,n);break}default:DC(o,n)?e[o]=sz(e[o],n):e[o]=n}}return e}function DC(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function LC(e){return typeof e=="function"}function sz(e,t){return t?e?(...o)=>{let n=o[0];if(FC(n)){let i=n;Rl(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:VC(t):e}function VC(e){return e&&((...t)=>{let o=t[0];return FC(o)&&Rl(o),e(...t)})}function Rl(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function ax(e,t){return t?e?t+" "+e:t:e}function FC(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var MC,HC=a(()=>{"use strict";sx();MC={}});var wi=a(()=>{"use strict";HC()});function se(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=dz(n));let r=az(t,o,n);if(o.enabled===!1)return null;let i=o.state??Ve;return pz(e,n,r,i)}function az(e,t,o){let{className:n,style:r}=e,{state:i=Ve,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,f=p?PC(n,i):void 0,u=p?NC(r,i):void 0,m=p?EC(i,d):Ve,h=p&&l?cz(l):void 0,b=p?_l(m,h)??{}:Ve;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=vC([b.ref,ix(o),...s]):b.ref=Po(b.ref,ix(o),s):Po(null,null)),p?(f!==void 0&&(b.className=ax(b.className,f)),u!==void 0&&(b.style=_l(b.style,u)),b):Ve}function cz(e){return Array.isArray(e)?OC(e):ot(void 0,e)}function dz(e){if(e?.$$typeof!==lz)return e;let t=vi.Children.toArray(e)[0];return vi.isValidElement(t)?t:e}function pz(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=ot(o,t.props);return r.ref=o.ref,vi.cloneElement(t,r)}return uz(e,o)}function uz(e,t){return e==="button"?(0,cx.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,cx.createElement)("img",{alt:"",...t,key:t.key}):vi.createElement(e,t)}var vi,cx,lz,Me=a(()=>{"use strict";vi=c(I(),1);gs();kC();sx();bt();TC();IC();AC();wi();cx=c(I(),1);lz=Symbol.for("react.lazy")});function fz(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var mz,je,Ft=a(()=>{"use strict";mz=fz("https://base-ui.com/production-error","Base UI"),je=mz});var S=Ze((Soe,BC)=>{"use strict";BC.exports=window.ReactJSXRuntime});var gz,Cl,lx=a(()=>{"use strict";gz=c(I(),1),Cl={...gz}});function q(e){let t=Ye(bz).current;return t.next=e,hz(t.effect),t.trampoline}function bz(){let e={next:void 0,callback:xz,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function xz(){}var dx,hz,Ge=a(()=>{"use strict";"use client";lx();ao();dx=Cl.useInsertionEffect,hz=dx&&dx!==Cl.useLayoutEffect?dx:e=>e()});var jC,yz,j,Ce=a(()=>{"use strict";"use client";jC=c(I(),1),yz=()=>{},j=typeof document<"u"?jC.useLayoutEffect:yz});function Ea(e){zC.useEffect(e,rn)}var zC,cu=a(()=>{"use strict";"use client";zC=c(I(),1);bt()});function yo(){let e=Ye(sn.create).current;return Ea(e.disposeEffect),e}var lu,Moe,px,du,sn,tr=a(()=>{"use strict";"use client";ao();cu();lu=null,Moe=globalThis.requestAnimationFrame,px=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},du=new px,sn=class e{static create(){return new e}static request(t){return du.request(t)}static cancel(t){return du.cancel(t)}currentId=lu;request(t){this.cancel(),this.currentId=du.request(()=>{this.currentId=lu,t()})}cancel=()=>{this.currentId!==lu&&(du.cancel(this.currentId),this.currentId=lu)};disposeEffect=()=>this.cancel}});function Mn(e){return e==null?e:"current"in e?e.current:e}var ux=a(()=>{"use strict"});function fx(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var UC=a(()=>{"use strict"});var Pe={};wt(Pe,{endingStyle:()=>kl,startingStyle:()=>hs});var hs,kl,pu=a(()=>{"use strict";hs="data-starting-style",kl="data-ending-style"});function wz(e){if(!uu){let t=[];uu=t,queueMicrotask(()=>{uu=null,mx.flushSync(()=>{for(let o of t)o()})})}uu.push(e)}function Ta(e,t=!1,o=!1){let n=yo();return q((r,i=null)=>{n.cancel();let s=Mn(e);if(s==null)return;let l=s,d=()=>{if(!o){mx.flushSync(r);return}wz(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(fx(l).map(f=>f.finished.then(Le))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(fx(l).some(u=>u.pending||u.playState!=="finished")){p();return}d()})}if(t){let f=hs;if(!l.hasAttribute(f)){n.request(p);return}let u=new MutationObserver(()=>{l.hasAttribute(f)||(u.disconnect(),p())});u.observe(l,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}n.request(p)})}var mx,uu,fu=a(()=>{"use strict";"use client";mx=c(er(),1);tr();Ge();bt();ux();UC();pu();uu=null});function Io(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=q(i),l=Ta(n,o,r);WC.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var WC,_i=a(()=>{"use strict";"use client";WC=c(I(),1);Ge();fu()});var vz,_z,No,It=a(()=>{"use strict";pu();vz={[hs]:""},_z={[kl]:""},No={transitionStatus(e){return e==="starting"?vz:e==="ending"?_z:null}}});function or(e,t=!1,o=!1,n=!1){let[r,i]=gx.useState(e&&t?"idle":void 0),[s,l]=gx.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),j(()=>{if(!e&&s&&r!=="ending"&&o){let d=sn.request(()=>{i("ending")});return()=>{sn.cancel(d)}}},[e,s,r,o]),j(()=>{if(!e||t||r===void 0)return;let d=sn.request(()=>{i(void 0)});return()=>{sn.cancel(d)}},[t,e,r]),j(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=sn.request(()=>{i("idle")});return()=>{sn.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var gx,Pa=a(()=>{"use strict";"use client";gx=c(I(),1);Ce();tr()});var Ia=a(()=>{"use strict";bt()});function nt(){let e=Ye(wo.create).current;return Ea(e.disposeEffect),e}var El,wo,co=a(()=>{"use strict";"use client";ao();cu();El=0,wo=class e{static create(){return new e}currentId=El;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=El,o()},t)}isStarted(){return this.currentId!==El}clear=()=>{this.currentId!==El&&(clearTimeout(this.currentId),this.currentId=El)};disposeEffect=()=>this.clear}});var $C=a(()=>{"use strict"});var one,nne,GC=a(()=>{"use strict";It();one=Pe.startingStyle,nne=Pe.endingStyle});var qC=a(()=>{"use strict";$C();GC()});var ye=Ze((ine,YC)=>{"use strict";YC.exports=window.wp.element});function bx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kz(document)),e.__wpStyleRuntime}function Cz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${hx}]`))if(o.getAttribute(hx)===t)return!0;return!1}function KC(e,t,o){if(!e.head)return;let n=bx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Cz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(hx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function kz(e){let t=bx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)KC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Ez(e,t){let o=bx();o.styles.set(e,t);for(let n of o.documents.keys())KC(n,e,t)}var hx,lo,Lr=a(()=>{"use strict";hx="data-wp-hash";typeof process>"u",Ez("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");lo={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function yx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Pz(document)),e.__wpStyleRuntime}function Tz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${xx}]`))if(o.getAttribute(xx)===t)return!0;return!1}function XC(e,t,o){if(!e.head)return;let n=yx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Tz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(xx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Pz(e){let t=yx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)XC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Iz(e,t){let o=yx();o.styles.set(e,t);for(let n of o.documents.keys())XC(n,e,t)}var xx,Ht,nr=a(()=>{"use strict";xx="data-wp-hash";typeof process>"u",Iz("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');Ht={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function xs({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=bs.useRef(e!==void 0),[i,s]=bs.useState(()=>t),l=r&&e!==void 0?e:i,d=bs.useCallback(p=>{r||s(p)},[]);return[l,d]}var bs,mu=a(()=>{"use strict";"use client";bs=c(I(),1)});function ZC(){return gu.useContext(wx)}var gu,wx,vx=a(()=>{"use strict";"use client";gu=c(I(),1),wx=gu.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function hu(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=q(r),[,s]=Vr.useState(0),l=Ye(Az).current,d=Ye(Nz).current,p=Vr.useRef(0),f=Vr.useRef(!0),u=Vr.useRef(null),m=Vr.useRef(null),h=q(()=>{f.current||(f.current=!0,s(_=>_+1))}),b=q((_,C)=>{d.set(_,C),h()}),v=q(_=>{d.delete(_),h()}),g=q(_=>{let C=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(k=>{C.set(k.element,{...k.registration.metadata??{},index:k.index}),o.current[k.index]=k.element,n&&(n.current[k.index]=k.registration.label!==void 0?k.registration.label:k.registration.textRef?.current?.textContent??k.element.textContent)}),p.current=o.current.length,C});function x(_){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||_.length<2)return;let C=new MutationObserver(T=>{if(!Dz(T))return;let P=null;for(let O of _)if(O.isConnected){if(P&&QC(P,O)>0){C.disconnect(),h();return}P=O}});m.current=C;let k=new Set;for(let T=1;T<_.length;T+=1){let P=Oz(_[T-1],_[T]);P&&k.add(P)}k.forEach(T=>C.observe(T,{childList:!0}))}let y=q(()=>{let[_,C]=Mz(d),k=g(_),T=u.current,P=!T||T.length!==_.length||_.some((O,N)=>{let U=T[N];return O.index!==U.index||O.element!==U.element||O.registration.index!==U.registration.index||O.registration.metadata!==U.registration.metadata});x(C),u.current=_,f.current=!1,P&&(l.forEach(O=>O(k)),i(k))});j(()=>(!f.current&&u.current&&g(u.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,g]),j(()=>{f.current&&y()}),j(()=>()=>{m.current?.disconnect(),f.current=!0},[]);let R=q(_=>(l.add(_),()=>{l.delete(_)})),w=Vr.useMemo(()=>({register:b,unregister:v,subscribeMapChange:R,nextIndexRef:p}),[b,v,R,p]);return(0,JC.jsx)(wx.Provider,{value:w,children:t})}function Nz(){return new Map}function Az(){return new Set}function Mz(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>QC(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function Oz(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function Dz(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function QC(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Vr,JC,_x=a(()=>{"use strict";"use client";Vr=c(I(),1);ao();Ge();Ce();vx();JC=c(S(),1)});function xu(){let[,e]=bu.useState({});return bu.useCallback(()=>{e({})},[])}var bu,Sx=a(()=>{"use strict";"use client";bu=c(I(),1)});function Lz(e,t="mui"){let o=yu.useRef(void 0),n=xu(),r=e??o.current;return yu.useEffect(()=>{o.current==null&&(ek+=1,o.current=`${t}-${ek}`,e==null&&n())},[e,t,n]),r}function Si(e,t){if(tk!==void 0){let o=tk();return e??(t?`${t}-${o}`:o)}return Lz(e,t)}var yu,ek,tk,Tl=a(()=>{"use strict";"use client";yu=c(I(),1);lx();Sx();ek=0;tk=Cl.useId});function at(e){return Si(e,"base-ui")}var Ao=a(()=>{"use strict";"use client";Tl()});function ue(e,t,o,n){let r=!1,i=!1,s=n??Ve;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ut=a(()=>{"use strict";bt()});var te={};wt(te,{cancelOpen:()=>pU,chipRemovePress:()=>Gz,clearPress:()=>$z,closePress:()=>Uz,closeWatcher:()=>nU,decrementPress:()=>Kz,disabled:()=>fU,drag:()=>aU,escapeKey:()=>oU,focusOut:()=>tU,imperativeAction:()=>hU,incrementPress:()=>Yz,initial:()=>gU,inputBlur:()=>Jz,inputChange:()=>Xz,inputClear:()=>Zz,inputPaste:()=>Qz,inputPress:()=>eU,itemPress:()=>zz,keyboard:()=>iU,linkPress:()=>Wz,listNavigation:()=>rU,missing:()=>mU,none:()=>Vz,outsidePress:()=>jz,pointer:()=>sU,popupClose:()=>dU,scrub:()=>lU,siblingOpen:()=>uU,swipe:()=>bU,trackPress:()=>qz,triggerFocus:()=>Bz,triggerHover:()=>Hz,triggerPress:()=>Fz,wheel:()=>cU,windowResize:()=>xU});var Vz,Fz,Hz,Bz,jz,zz,Uz,Wz,$z,Gz,qz,Yz,Kz,Xz,Zz,Jz,Qz,eU,tU,oU,nU,rU,iU,sU,aU,cU,lU,dU,pU,uU,fU,mU,gU,hU,bU,xU,ok=a(()=>{"use strict";Vz="none",Fz="trigger-press",Hz="trigger-hover",Bz="trigger-focus",jz="outside-press",zz="item-press",Uz="close-press",Wz="link-press",$z="clear-press",Gz="chip-remove-press",qz="track-press",Yz="increment-press",Kz="decrement-press",Xz="input-change",Zz="input-clear",Jz="input-blur",Qz="input-paste",eU="input-press",tU="focus-out",oU="escape-key",nU="close-watcher",rU="list-navigation",iU="keyboard",sU="pointer",aU="drag",cU="wheel",lU="scrub",dU="popup-close",pU="cancel-open",uU="sibling-open",fU="disabled",mU="missing",gU="initial",hU="imperative-action",bU="swipe",xU="window-resize"});var ft=a(()=>{"use strict";ok()});function nk(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=ZC(),f=ys.useRef(-1),[u,m]=ys.useState(i==null&&t?()=>{if(f.current===-1){let g=p.current;p.current+=1,f.current=g}return f.current}:-1),h=i??u,b=ys.useRef(null),v=ys.useCallback(g=>{let x=b.current;x&&l(x),b.current=g,g&&s(g,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return j(()=>{if(i==null)return d(g=>{let x=b.current?g.get(b.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:v,index:h}}var ys,rk=a(()=>{"use strict";"use client";ys=c(I(),1);Ce();vx()});var Tne,Pne,ik=a(()=>{"use strict";It();Tne=Pe.startingStyle,Pne=Pe.endingStyle});var sk=a(()=>{"use strict"});var ak=a(()=>{"use strict"});function wu(){return typeof window<"u"}function Nt(e){return vu(e)?(e.nodeName||"").toLowerCase():"#document"}function Fe(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function ir(e){var t;return(t=(vu(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function vu(e){return wu()?e instanceof Node||e instanceof Fe(e).Node:!1}function Ee(e){return wu()?e instanceof Element||e instanceof Fe(e).Element:!1}function Oe(e){return wu()?e instanceof HTMLElement||e instanceof Fe(e).HTMLElement:!1}function Uo(e){return!wu()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Fe(e).ShadowRoot}function vs(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Bt(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function ck(e){return/^(table|td|th)$/.test(Nt(e))}function Pl(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function _u(e){let t=Ee(e)?Bt(e):e;return ws(t.transform)||ws(t.translate)||ws(t.scale)||ws(t.rotate)||ws(t.perspective)||!Su()&&(ws(t.backdropFilter)||ws(t.filter))||_U.test(t.willChange||"")||SU.test(t.contain||"")}function lk(e){let t=rr(e);for(;Oe(t)&&!sr(t);){if(_u(t))return t;if(Pl(t))return null;t=rr(t)}return null}function Su(){return Rx==null&&(Rx=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Rx}function sr(e){return/^(html|body|#document)$/.test(Nt(e))}function Bt(e){return Fe(e).getComputedStyle(e)}function Il(e){return Ee(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function rr(e){if(Nt(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Uo(e)&&e.host||ir(e);return Uo(t)?t.host:t}function dk(e){let t=rr(e);return sr(t)?(e.ownerDocument||e).body:Oe(t)&&vs(t)?t:dk(t)}function Ri(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=dk(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Fe(r);if(i){let l=Ru(s);return t.concat(s,s.visualViewport||[],vs(r)?r:[],l&&o?Ri(l):[])}else return t.concat(r,Ri(r,[],o))}function Ru(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var _U,SU,ws,Rx,ct=a(()=>{"use strict";_U=/transform|translate|scale|rotate|perspective|filter/,SU=/paint|layout|strict|content/,ws=e=>!!e&&e!=="none"});function pk(e=!1){let t=Cu.useContext(Cx);if(t===void 0&&!e)throw new Error(je(16));return t}var Cu,Cx,kx=a(()=>{"use strict";"use client";Ft();Cu=c(I(),1),Cx=Cu.createContext(void 0)});function fk(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:uk.useMemo(()=>{let p={onKeyDown(f){o&&t&&f.key!=="Tab"&&f.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var uk,mk=a(()=>{"use strict";"use client";uk=c(I(),1)});function _e(e){return e?.ownerDocument||document}var jt=a(()=>{"use strict";ct()});function Na(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(Fe(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var Ex=a(()=>{"use strict";jt()});function Wo(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=Aa.useRef(null),l=pk(!0),d=i??l!==void 0,{props:p}=fk({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),f=Aa.useCallback(()=>{let h=s.current;Tx(h)&&d&&t&&p.disabled===void 0&&h.disabled&&(h.disabled=!1)},[t,p.disabled,d]);j(f,[f]);let u=Aa.useCallback((h={})=>{let{onClick:b,onMouseDown:v,onKeyUp:g,onKeyDown:x,onPointerDown:y,...R}=h;return ot({onClick(w){if(t){w.preventDefault();return}b?.(w)},onMouseDown(w){t||v?.(w)},onKeyDown(w){if(t||(Rl(w),x?.(w),w.baseUIHandlerPrevented))return;let _=w.target===w.currentTarget,C=w.currentTarget,k=Tx(C),T=!r&&RU(C),P=_&&(r?k:!T),O=w.key==="Enter",N=w.key===" ",U=C.getAttribute("role"),M=U?.startsWith("menuitem")||U==="option"||U==="gridcell";if(_&&d&&N){if(w.defaultPrevented&&M)return;w.preventDefault(),(!r||k)&&(w.preventBaseUIHandler(),Na(C,w));return}if(!P||r||!N&&!O){_&&T&&N&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),O&&(w.preventBaseUIHandler(),Na(C,w)))},onKeyUp(w){if(!t){if(Rl(w),g?.(w),w.target===w.currentTarget&&r&&d&&Tx(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!d&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),Na(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}y?.(w)}},r?{type:"button"}:{role:"button"},p,R)},[t,p,d,r]),m=q(h=>{s.current=h,f()});return{getButtonProps:u,buttonRef:m}}function Tx(e){return Oe(e)&&e.tagName==="BUTTON"}function RU(e){return Oe(e)&&e.tagName==="A"&&!!e.href}var Aa,ku=a(()=>{"use strict";"use client";Aa=c(I(),1);ct();Ge();Ce();wi();kx();mk();Ex()});var Nl=a(()=>{"use strict";ku()});function Se(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var ar=a(()=>{"use strict"});function Je(e){let t=Ye(CU,e).current;return t.next=e,j(t.effect),t}function CU(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Ci=a(()=>{"use strict";"use client";Ce();ao()});var gk=a(()=>{"use strict"});var hk=a(()=>{"use strict"});var bk=a(()=>{"use strict"});var xk=a(()=>{"use strict"});var yk=a(()=>{"use strict"});var Qne,ere,wk=a(()=>{"use strict";It();Qne=Pe.startingStyle,ere=Pe.endingStyle});var vk=a(()=>{"use strict";hk();bk();ak();xk();yk();gk();wk()});function AU(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var MU,OU,_k,_s,Ss,Eu=a(()=>{"use strict";({userAgent:MU,platform:OU,maxTouchPoints:_k}=AU()),_s=MU.toLowerCase(),Ss=OU.toLowerCase()});var Nx={};wt(Nx,{android:()=>Rk,apple:()=>Ix,ios:()=>Px,linux:()=>LU,mac:()=>Ck,windows:()=>DU});var Px,Sk,Rk,Ck,DU,LU,Ix,Ax=a(()=>{"use strict";Eu();Px=/^i(os$|p)/.test(Ss)||Ss==="macintel"&&_k>1,Sk="android",Rk=Ss===Sk||_s.includes(Sk),Ck=!Px&&Ss.startsWith("mac"),DU=Ss.startsWith("win"),LU=!Rk&&/^(linux|chrome os)/.test(Ss),Ix=Ck||Px});var Ox={};wt(Ox,{blink:()=>FU,gecko:()=>VU,webkit:()=>Mx});var Mx,VU,FU,kk=a(()=>{"use strict";Eu();Mx=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),VU=!Mx&&_s.includes("firefox"),FU=!Mx&&_s.includes("chrom")});var Dx={};wt(Dx,{voiceOver:()=>HU});var HU,Ek=a(()=>{"use strict";Ax();HU=Ix});var Lx={};wt(Lx,{jsdom:()=>BU});var BU,Tk=a(()=>{"use strict";Eu();BU=/jsdom|happydom/.test(_s)});var Vx={};wt(Vx,{iOS:()=>jU});var jU,Pk=a(()=>{"use strict";jU="@supports (-webkit-touch-callout: none)"});var Qe={};wt(Qe,{engine:()=>Ox,env:()=>Lx,mediaQuery:()=>Vx,os:()=>Nx,screenReader:()=>Dx});var Ik=a(()=>{"use strict";Ax();kk();Ek();Tk();Pk()});var an=a(()=>{"use strict";Ik()});function Tu(e,t){return vs(e)?e:t}function Ok(e,t,o){return/hidden|clip/.test(e.getComputedStyle(Tu(t,o)).overflowY)}function zU(e){if(typeof document>"u")return!1;let t=_e(e);return Fe(t).innerWidth-t.documentElement.clientWidth>0}function UU(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=_e(e),n=o.documentElement,r=o.body,i=Tu(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function WU(e){let t=_e(e),o=t.documentElement,n=t.body,r=Tu(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function $U(e){let t=_e(e),o=t.documentElement,n=t.body,r=Fe(o),i=0,s=0,l=!1,d=sn.create();if(Qe.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let h=r.getComputedStyle(o),b=r.getComputedStyle(n),x=(h.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,Nk={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},Mk=o.style.scrollBehavior,Ak={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let y=o.scrollHeight>o.clientHeight,R=o.scrollWidth>o.clientWidth,w=h.overflowY==="scroll"||b.overflowY==="scroll",_=h.overflowX==="scroll"||b.overflowX==="scroll",C=Math.max(0,r.innerWidth-n.clientWidth),k=Math.max(0,r.innerHeight-n.clientHeight),T=parseFloat(b.marginTop)+parseFloat(b.marginBottom),P=parseFloat(b.marginLeft)+parseFloat(b.marginRight),O=Tu(o,n);if(l=UU(e),l){o.style.scrollbarGutter=x,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||w)&&(o.style.overflowY="scroll"),(R||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:T||k?`calc(100dvh - ${T+k}px)`:"100dvh",width:P||C?`calc(100vw - ${P+C}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function f(){Object.assign(o.style,Nk),Object.assign(n.style,Ak),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=Mk)}function u(){f(),d.request(p)}p();let m=Se(r,"resize",u);return()=>{d.cancel(),f(),typeof r.removeEventListener=="function"&&m()}}function Pu(e=!0,t=null){j(()=>{if(e)return GU.acquire(t)},[e,t])}var Nk,Ak,Mk,Fx,GU,Hx=a(()=>{"use strict";"use client";ct();ar();an();jt();Ce();co();tr();Nk={},Ak={},Mk="";Fx=class{lockCount=0;restore=null;timeoutLock=wo.create();timeoutUnlock=wo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=_e(t),n=o.documentElement,r=o.body,i=Fe(n);if(Ok(i,n,r)){let l=new i.MutationObserver(()=>{Ok(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=Qe.os.ios||!zU(t);this.restore=s?WU(t):$U(t)}},GU=new Fx});function Mo(e){e.preventDefault(),e.stopPropagation()}function Dk(e){return"nativeEvent"in e}function cr(e){return e.pointerType===""&&e.isTrusted?!0:Qe.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Ma(e){return Qe.env.jsdom?!1:!Qe.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(Qe.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function $o(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function Lk(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var cn=a(()=>{"use strict";an()});function zt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Uo(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function On(e,t){let o=e;for(;o;){if(Ee(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Uo(o)?o.host:null)}return null}function Ke(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var Vk=a(()=>{"use strict";ct()});var Al,Bx,Ml,Ol,jx,Iu,Nu=a(()=>{"use strict";Al="data-base-ui-focusable",Bx="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Ml="ArrowLeft",Ol="ArrowRight",jx="ArrowUp",Iu="ArrowDown"});var E={};wt(E,{align:()=>XU,anchorHidden:()=>Wx,closed:()=>Ux,endingStyle:()=>YU,open:()=>zx,side:()=>KU,startingStyle:()=>qU});var zx,Ux,qU,YU,Wx,KU,XU,Fk=a(()=>{"use strict";pu();zx="data-open",Ux="data-closed",qU=hs,YU=kl,Wx="data-anchor-hidden",KU="data-side",XU="data-align"});var Ne={};wt(Ne,{popupOpen:()=>Au,pressed:()=>$x});var Au,$x,Hk=a(()=>{"use strict";Au="data-popup-open",$x="data-pressed"});var ZU,JU,QU,eW,tW,Oa,Bk,Dn,Da,fe=a(()=>{"use strict";It();Fk();Hk();ZU={[Au]:""},JU={[Au]:"",[$x]:""},QU={[zx]:""},eW={[Ux]:""},tW={[Wx]:""},Oa={open(e){return e?ZU:null}},Bk={open(e){return e?JU:null}},Dn={open(e){return e?QU:eW},anchorHidden(e){return e?tW:null}},Da={...Dn,...No}});var Rre,Dl,Mu=a(()=>{"use strict";fe();Rre=Ne.popupOpen,Dl="data-trigger-disabled"});function ki(e,t){if(!Ee(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Dl);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(Dl);return!1}function Ou(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function jk(e){return e.matches("html,body")}function Fr(e){return Oe(e)&&e.matches(Bx)}function qx(e){return On(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Bx}`)!=null}function Ll(e){return e?e.getAttribute("role")==="combobox"&&Fr(e):!1}function zk(e){if(!e||Qe.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Rs(e){return e?e.hasAttribute(Al)?e:e.querySelector(`[${Al}]`)||e:null}var vo=a(()=>{"use strict";ct();an();Vk();Nu();Mu()});function oW(e,t){return t!=null&&!$o(t)?0:typeof e=="function"?e():e}function Ln(e,t,o){let n=oW(e,o);return typeof n=="number"?n:n?.[t]}function Yx(e){return typeof e=="function"?e():e}function Du(e,t){return t||e==="click"||e==="mousedown"}function Uk(e){return e?.includes("mouse")&&e!=="mousedown"}var Vl=a(()=>{"use strict";cn();vo()});function nW(e,t){e.current=t.current}function Kx(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=_o.useRef(o),i=_o.useRef(o),s=_o.useRef(null),l=_o.useRef(null),d=nt();return j(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:Ln(r.current,"open"),close:Ln(o,"close")}},[o,s,r,i]),(0,Wk.jsx)($k.Provider,{value:_o.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function Xx(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=_o.useContext($k),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:f,timeout:u}=r,[m,h]=_o.useState(!1),b=_o.useRef(o);return j(()=>{b.current=o},[o]),j(()=>{function v(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,u.clear()}if(i.current&&!o&&i.current===n){if(h(!1),l){let g=n;return u.start(l,()=>{e.select("open")||i.current&&i.current!==g||v()}),()=>{(b.current||i.current!==g)&&u.clear()}}v()}},[o,n,i,s,l,d,p,u,e]),j(()=>{if(!o)return;let v=p.current,g=i.current;u.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:h},i.current=n,s.current={open:0,close:Ln(d.current,"close")},g!==null&&g!==n?(h(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,ue(te.none))):(h(!1),v?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,u]),j(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,nW(s,d),u.clear()}},[p,i,s,n,d,u]),_o.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:m}),[i,f,s,m])}var _o,Wk,$k,Gk=a(()=>{"use strict";"use client";_o=c(I(),1);co();Ce();Vl();ut();ft();Wk=c(S(),1),$k=_o.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new wo,currentIdRef:{current:null},currentContextRef:{current:null}})});function po(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Cs=a(()=>{"use strict"});var qk,La,Lu,Vu=a(()=>{"use strict";qk={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},La={...qk,position:"fixed",margin:0,top:0,left:0},Lu={...qk,position:"absolute"}});var Fu,Yk,Va,Zx=a(()=>{"use strict";"use client";Fu=c(I(),1);Ce();an();Vu();Yk=c(S(),1),Va=Fu.forwardRef(function(t,o){let[n,r]=Fu.useState();return j(()=>{Qe.screenReader.voiceOver&&Qe.engine.webkit&&r("button")},[]),(0,Yk.jsx)("span",{...t,ref:o,style:La,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function Bu(e,t,o){return Vn(e,Ei(t,o))}function dr(e,t){return typeof e=="function"?e(t):e}function eo(e){return e.split("-")[0]}function Go(e){return e.split("-")[1]}function ju(e){return e==="x"?"y":"x"}function Bl(e){return e==="y"?"height":"width"}function Oo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function jl(e){return ju(Oo(e))}function Zk(e,t,o){o===void 0&&(o=!1);let n=Go(e),r=jl(e),i=Bl(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Fl(s)),[s,Fl(s)]}function Jk(e){let t=Fl(e);return[Hu(e),t,Hu(t)]}function Hu(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function aW(e,t,o){switch(e){case"top":case"bottom":return o?t?Xk:Kk:t?Kk:Xk;case"left":case"right":return t?iW:sW;default:return[]}}function Qk(e,t,o,n){let r=Go(e),i=aW(eo(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Hu)))),i}function Fl(e){let t=eo(e);return rW[t]+e.slice(t.length)}function cW(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function zu(e){return typeof e!="number"?cW(e):{top:e,right:e,bottom:e,left:e}}function Hr(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var Ei,Vn,Ti,Hl,lr,rW,Kk,Xk,iW,sW,Br=a(()=>{"use strict";Ei=Math.min,Vn=Math.max,Ti=Math.round,Hl=Math.floor,lr=e=>({x:e,y:e}),rW={left:"right",right:"left",bottom:"top",top:"bottom"};Kk=["left","right"],Xk=["right","left"],iW=["top","bottom"],sW=["bottom","top"]});function jr(e,t){return t<0||t>=e.length}function ks(e,t){return Pi(e.current,{disabledIndices:t})}function Fa(e,t){return Pi(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function eE(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>Pi(e,{startingIndex:t,decrement:n,disabledIndices:s}),f,u=!1;if(!r)f=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let m=n?-1:e.length;i&&t!==m?f=-1:(f=n?d:l,u=!0)}else f=p();return{index:jr(e,f)?-1:f,wrapped:u}}function Pi(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&zr(e,i,n));return i}function zr(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!Es(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function lW(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Es(e,t=e?Bt(e):null){return!e||!e.isConnected||!t||lW(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Ha=a(()=>{"use strict";ct()});function pW(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Uo(o)?o.host:null}function Qx(e){for(let t of Array.from(e.children))if(Nt(t)==="summary")return t;return null}function uW(e,t){let o=Qx(t);return!!o&&(e===o||de(o,e))}function tE(e){let t=e?Nt(e):"";return e!=null&&e.matches(dW)&&(t!=="summary"||e.parentElement!=null&&Nt(e.parentElement)==="details"&&Qx(e.parentElement)===e)&&(t!=="details"||Qx(e)==null)&&(t!=="input"||e.type!=="hidden")}function oE(e){if(!tE(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=pW(t)){let o=t!==e,n=Nt(t)==="slot";if(t.hasAttribute("inert")||o&&Nt(t)==="details"&&!t.open&&!uW(e,t)||t.hasAttribute("hidden")||!n&&!fW(t,o))return!1}return!0}function fW(e,t){let o=Bt(e);return t?o.display!=="none":Es(e,o)}function nE(e){let t=e.tabIndex;if(t<0){let o=Nt(e);if(o==="details"||o==="audio"||o==="video"||Oe(e)&&e.isContentEditable)return 0}return t}function Jx(e){if(Nt(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function mW(e,t){let o=Jx(e);if(!o)return!0;let n=t.find(r=>{let i=Jx(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=Jx(r);return i?.name===o.name&&i.form===o.form})===o}function rE(e){if(Oe(e)&&Nt(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Oe(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function iE(e,t){rE(e).forEach(o=>{tE(o)&&t.push(o),iE(o,t)})}function sE(e,t,o){rE(e).forEach(n=>{Oe(n)&&n.matches(t)&&o.push(n),sE(n,t,o)})}function Uu(e){return oE(e)&&nE(e)>=0}function ey(e){let t=[];return iE(e,t),t.filter(oE)}function zl(e){let t=ey(e);return t.filter(o=>nE(o)>=0&&mW(o,t))}function aE(e,t){let o=zl(e),n=o.length;if(n===0)return;let r=zt(_e(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function Wu(e){return aE(_e(e).body,1)||e}function $u(e){return aE(_e(e).body,-1)||e}function Ts(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function cE(e){zl(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function ty(e){let t=[];sE(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var dW,Gu=a(()=>{"use strict";ct();jt();vo();Ha();dW='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function ln(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...ln(e,r.id,o)])}function oy(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var Ba=a(()=>{"use strict"});function pr(e){return`data-base-ui-${e}`}var Ul=a(()=>{"use strict"});function ja(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(qu);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Le;let s=requestAnimationFrame(i);return qu=s,()=>{qu===s&&(cancelAnimationFrame(s),qu=0)}}var qu,ny=a(()=>{"use strict";bt();qu=0});function fE(e){return e?Uo(e)?e.host:fE(e.parentNode):null}function gW(e,t,o,{mark:n=!0}){let r=dE(t,e),i=n?uE(t,pE(r),new Set(r)):[],s=[],l=[];if(o){let d=dE(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);uE(t,pE(p),new Set(p)).forEach(u=>{let m=u.getAttribute("aria-hidden"),h=m!==null&&m!=="false",b=(Wl.get(u)||0)+1;Wl.set(u,b),s.push(u),b===1&&h&&Yu.add(u),h||u.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=($l.get(d)||0)+1;$l.set(d,p),l.push(d),p===1&&d.setAttribute(lE,"")}),ry+=1,()=>{s.forEach(d=>{let p=(Wl.get(d)||0)-1;Wl.set(d,p),p||(Yu.has(d)||d.removeAttribute("aria-hidden"),Yu.delete(d))}),n&&l.forEach(d=>{let p=($l.get(d)||0)-1;$l.set(d,p),p||d.removeAttribute(lE)}),ry-=1,ry||(Wl=new WeakMap,Yu=new WeakSet,$l=new WeakMap)}}function iy(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=_e(e[0]).body;return gW(e,r,o,{mark:n})}var lE,Wl,Yu,$l,ry,dE,pE,uE,mE=a(()=>{"use strict";ct();jt();lE="data-base-ui-inert",Wl=new WeakMap,Yu=new WeakSet,$l=new WeakMap,ry=0;dE=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=fE(o);return e.contains(n)?n:null}).filter(o=>o!=null),pE=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},uE=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{Nt(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var gE,Ku,hW,bW,sie,aie,hE,bE,xE,Ps=a(()=>{"use strict";gE={style:{transition:"none"}},Ku="data-base-ui-click-trigger",hW="data-base-ui-swipe-ignore",bW="data-swipe-ignore",sie=`[${hW}]`,aie=`[${bW}]`,hE={fallbackAxisSide:"none"},bE={fallbackAxisSide:"end"},xE={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Xu(e={}){let{ref:t,container:o,componentProps:n=Ve,elementProps:r}=e,i=Si(),l=ay()?.portalNode,[d,p]=mt.useState(null),[f,u]=mt.useState(null),m=q(g=>{g!==null&&u(g)}),h=mt.useRef(null);j(()=>{if(o===null){h.current&&(h.current=null,u(null),p(null));return}let g=(o&&(vu(o)?o:o.current))??l??document.body;if(g==null){h.current&&(h.current=null,u(null),p(null));return}h.current!==g&&(h.current=g,u(null),p(g))},[o,l]);let b=se("div",n,{ref:[t,m],props:[{id:i,[xW]:""},r]}),v=d&&b?sy.createPortal(b,d):null;return{node:f,nodeId:mt.isValidElement(b)?b.props.id:void 0,subtree:v}}var mt,sy,Is,yE,ay,xW,Gl,Zu=a(()=>{"use strict";"use client";mt=c(I(),1),sy=c(er(),1);ct();ar();Cs();Tl();Ce();Ge();bt();Zx();Gu();ut();ft();Ul();Me();Ps();Is=c(S(),1),yE=mt.createContext(null),ay=()=>mt.useContext(yE),xW=pr("portal");Gl=mt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:f,nodeId:u,subtree:m}=Xu({container:l,ref:o,componentProps:t,elementProps:p}),h=mt.useRef(null),b=mt.useRef(null),v=mt.useRef(null),g=mt.useRef(null),[x,y]=mt.useState(null),R=mt.useRef(!1),w=x?.modal,_=x?.open,C=!!x&&!x.modal&&x.open&&!!f;mt.useEffect(()=>{if(!f||w)return;function T(P){f&&P.relatedTarget&&Ts(P)&&(P.type==="focusin"?R.current&&(ty(f),R.current=!1):(cE(f),R.current=!0))}return po(Se(f,"focusin",T,!0),Se(f,"focusout",T,!0))},[f,w]),j(()=>{!f||_!==!0||!R.current||(ty(f),R.current=!1)},[_,f]);let k=mt.useMemo(()=>({beforeOutsideRef:h,afterOutsideRef:b,beforeInsideRef:v,afterInsideRef:g,portalNode:f,setFocusManagerState:y}),[f]);return(0,Is.jsxs)(mt.Fragment,{children:[m,(0,Is.jsxs)(yE.Provider,{value:k,children:[C&&f&&(0,Is.jsx)(Va,{"data-type":"outside",ref:h,onFocus:T=>{if(Ts(T,f))v.current?.focus();else{let P=x?x.domReference:null;$u(P)?.focus()}}}),C&&f&&(0,Is.jsx)("span",{role:d,"aria-owns":u,style:xE}),f&&sy.createPortal(s,f),C&&f&&(0,Is.jsx)(Va,{"data-type":"outside",ref:b,onFocus:T=>{if(Ts(T,f))g.current?.focus();else{let P=x?x.domReference:null;Wu(P)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ue(te.focusOut,T.nativeEvent))}}})]})]})})});function wE(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var vE=a(()=>{"use strict"});var Ns,yW,wW,vW,Ii,dn,Ur=a(()=>{"use strict";"use client";Ns=c(I(),1),yW=c(S(),1),wW=Ns.createContext(null),vW=Ns.createContext(null),Ii=()=>Ns.useContext(wW)?.id||null,dn=e=>{let t=Ns.useContext(vW);return e??t}});function _W(e,t){let o=Fe(Ke(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(cr(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function cy(){Ni=Ni.filter(e=>e.deref()?.isConnected)}function SE(e){cy(),e&&Nt(e)!=="body"&&(Ni.push(new WeakRef(e)),Ni.length>_E&&(Ni=Ni.slice(-_E)))}function RE(){return cy(),Ni[Ni.length-1]?.deref()}function SW(e){return e?Uu(e)?e:zl(e)[0]||e:null}function CE(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=ey(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Uu(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Yl(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:m,beforeContentFocusGuardRef:h,externalTree:b,getInsideElements:v}=e,g=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:R,dataRef:w}=t.context,_=q(()=>w.current.floatingContext?.nodeId),C=r===!1,k=Ll(x)&&C,T=Je(r),P=Je(i),O=Je(s),N=Je(f),U=Je(g),M=dn(b),L=ay(),A=to.useRef(!1),D=to.useRef(!1),X=to.useRef(!1),B=to.useRef(null),V=to.useRef(""),H=to.useRef(""),Y=to.useRef(null),$=to.useRef(null),Q=Po(Y,h,L?.beforeInsideRef),F=Po($,L?.afterInsideRef),W=nt(),Z=nt(),K=yo(),me=L!=null,oe=Rs(y),be=q((ee=oe)=>ee?zl(ee):[]),ve=q(()=>v?.().filter(ee=>ee!=null)??[]);to.useEffect(()=>{if(n||!d)return;function ee(ae){ae.key==="Tab"&&de(oe,zt(_e(oe)))&&be().length===0&&!k&&Mo(ae)}let ge=_e(oe);return Se(ge,"keydown",ee)},[n,oe,d,k,be]),to.useEffect(()=>{if(n||!g)return;let ee=_e(oe);function ge(){X.current=!1}function ae(Xe){let le=Ke(Xe),Ae=ve(),re=de(y,le)||de(x,le)||de(L?.portalNode,le)||Ae.some(Ie=>Ie===le||de(Ie,le));X.current=!re,H.current=Xe.pointerType||"keyboard",On(le,`[${Ku}]`)&&(D.current=!0,Z.start(0,()=>{D.current=!1}))}function Re(){H.current="keyboard"}return po(Se(ee,"pointerdown",ae,!0),Se(ee,"pointerup",ge,!0),Se(ee,"pointercancel",ge,!0),Se(ee,"keydown",Re,!0),ge)},[n,y,x,oe,g,L,Z,ve]),to.useEffect(()=>{if(n||!p)return;let ee=_e(oe);function ge(){D.current=!0,Z.start(0,()=>{D.current=!1})}function ae(Ae){let re=Ke(Ae);Uu(re)&&(B.current=re)}function Re(Ae){let re=Ae.relatedTarget,Ie=Ae.currentTarget,it=Ke(Ae);d&&re==null&&it!=null&&de(y,it)&&SE(it),queueMicrotask(()=>{let pt=_(),z=t.context.triggerElements,J=ve(),Te=re?.hasAttribute(pr("focus-guard"))&&[Y.current,$.current,L?.beforeInsideRef.current,L?.afterInsideRef.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,Mn(m),Mn(u)].includes(re),ie=!(de(x,re)||de(y,re)||de(re,y)||de(L?.portalNode,re)||J.some(pe=>pe===re||de(pe,re))||z.hasMatchingElement(pe=>de(pe,re))||Te||M&&(ln(M.nodesRef.current,pt).find(pe=>de(pe.context?.elements.floating,re)||de(pe.context?.elements.domReference,re))||oy(M.nodesRef.current,pt).find(pe=>[pe.context?.elements.floating,Rs(pe.context?.elements.floating)].includes(re)||pe.context?.elements.domReference===re)));if(Ie===x&&oe&&CE(oe),l&&Ie!==x&&!Es(it)&&zt(ee)===ee.body){if(Oe(oe)&&(oe.focus(),l==="popup")){K.request(()=>{oe.focus()});return}let pe=be(),Pt=B.current,ht=(Pt&&pe.includes(Pt)?Pt:null)||pe[pe.length-1]||oe;Oe(ht)&&ht.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(k||!d)&&re&&ie&&!D.current&&(k||re!==RE())&&(A.current=!0,t.setOpen(!1,ue(te.focusOut,Ae)))})}function Xe(){X.current||(w.current.insideReactTree=!0,W.start(0,()=>{w.current.insideReactTree=!1}))}let le=Oe(x)?x:null;if(!(!y&&!le))return po(le&&Se(le,"focusout",Re),le&&Se(le,"pointerdown",ge),y&&Se(y,"focusin",ae),y&&Se(y,"focusout",Re),y&&L&&Se(y,"focusout",Xe,!0))},[n,x,y,oe,d,M,L,t,p,l,be,k,_,w,W,Z,K,u,m,ve]),to.useEffect(()=>{if(n||!y||!g)return;let ee=Array.from(L?.portalNode?.querySelectorAll(`[${pr("portal")}]`)||[]),ae=(M?oy(M.nodesRef.current,_()):[]).find(Ie=>Ll(Ie.context?.elements.domReference||null))?.context?.elements.domReference,Xe=[...[y,...ee,Y.current,$.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,...ve()],ae,Mn(m),Mn(u),k?x:null].filter(Ie=>Ie!=null),le=iy(Xe,{ariaHidden:d||k,mark:!1}),Ae=[y,...ee].filter(Ie=>Ie!=null),re=iy(Ae);return()=>{re(),le()}},[g,n,x,y,d,L,k,M,_,u,m,ve]),j(()=>{if(!g||n||!Oe(oe))return;V.current="",H.current="";let ee=_e(oe),ge=zt(ee);queueMicrotask(()=>{let ae=T.current,Re=typeof ae=="function"?ae(N.current||""):ae;if(Re===void 0||Re===!1||de(oe,ge))return;let le=null,Ae=()=>(le==null&&(le=be(oe)),le[0]||oe),re;Re===!0||Re===null?re=Ae():re=Mn(Re),re=re||Ae();let Ie=de(oe,zt(ee)),it=w.current.openEvent,pt=it?.type==="mousedown"&&cr(it);ja(re,{sync:pt,preventScroll:re===oe,shouldFocus(){if(!U.current)return!1;if(Ie)return!0;let z=zt(ee);return!(z!==re&&de(oe,z))}})})},[n,g,oe,be,T,N,U,w]);let ce=to.useRef(null);j(()=>{if(n||!oe){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ee=_e(oe),ge=zt(ee),ae=N.current==null;SE(ge);function Re(le){if(le.open||(V.current=_W(le.nativeEvent,H.current)),(le.reason===te.focusOut&&le.triggerElement?.hasAttribute(pr("focus-guard"))||le.reason===te.triggerHover&&le.nativeEvent.type==="mouseleave")&&(A.current=!0),le.reason===te.outsidePress)if(le.nested)A.current=!1;else if(cr(le.nativeEvent)||Ma(le.nativeEvent))A.current=!1;else{let Ae=!1;_e(oe).createElement("div").focus({get preventScroll(){return Ae=!0,!1}}),Ae?A.current=!1:A.current=!0}}R.on("openchange",Re);function Xe(le){let Ae=P.current,re=typeof Ae=="function"?Ae(le):Ae;if(re===void 0||re===!1)return null;re===null&&(re=!0);let Ie=x?.isConnected?x:null,it=ge?.isConnected&&Nt(ge)!=="body"?ge:null,pt=ae?it||Ie:Ie||it;return pt||(pt=RE()||null),typeof re=="boolean"?pt:Mn(re)||pt||null}return()=>{R.off("openchange",Re);let le=zt(ee),Ae=ve(),re=de(y,le)||Ae.some(J=>J===le||de(J,le))||M&&ln(M.nodesRef.current,_(),!1).some(J=>de(J.context?.elements.floating,le)),Ie=P.current,it=V.current,pt=Xe(it),z={cancelled:!1};ce.current=z,queueMicrotask(()=>{ce.current===z&&(ce.current=null);let J=SW(pt),Te=O.current??typeof Ie!="boolean";if(!z.cancelled&&Ie&&!A.current&&Oe(J)&&(!(!Te&&J!==le&&le!==ee.body)||re)){let ie={preventScroll:!0};it==="keyboard"&&(ie.focusVisible=!0),J.focus(ie)}A.current=!1})}},[n,y,oe,P,O,N,R,M,x,_,ve]),j(()=>{if(!Qe.engine.webkit||g||!y)return;let ee=zt(_e(y));!Oe(ee)||!Fr(ee)||de(y,ee)&&ee.blur()},[g,y]),j(()=>{if(!(n||!L))return L.setFocusManagerState({modal:d,closeOnFocusOut:p,open:g,onOpenChange:t.setOpen,domReference:x}),()=>{L.setFocusManagerState(null)}},[n,L,d,g,t,p,x]),j(()=>{if(!(n||!oe))return CE(oe),()=>{queueMicrotask(cy)}},[n,oe]);let xe=!n&&(d?!k:!0)&&(me||d);return(0,ql.jsxs)(to.Fragment,{children:[xe&&(0,ql.jsx)(Va,{"data-type":"inside",ref:Q,onFocus:ee=>{if(d){let ge=be();ja(ge[ge.length-1])}else L?.portalNode&&(A.current=!1,Ts(ee,L.portalNode)?Wu(x)?.focus():Mn(m??L.beforeOutsideRef)?.focus())}}),o,xe&&(0,ql.jsx)(Va,{"data-type":"inside",ref:F,onFocus:ee=>{d?ja(be()[0]):L?.portalNode&&(p&&(A.current=!0),Ts(ee,L.portalNode)?$u(x)?.focus():Mn(u??L.afterOutsideRef)?.focus())}})]})}var to,ql,_E,Ni,kE=a(()=>{"use strict";"use client";to=c(I(),1);ct();ar();Cs();gs();Ci();Ge();Ce();co();an();tr();jt();Zx();vo();cn();Gu();Ba();Ha();ut();ft();Ul();ny();mE();Zu();Ur();Ps();ux();ql=c(S(),1);_E=20,Ni=[]});function Xl(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=te.triggerPress}=t,p=e.context.dataRef,f=Kl.useRef(void 0),u=yo(),m=nt(),h=Kl.useMemo(()=>{function b(g,x,y,R){let w=ue(d,x,y);g&&R==="touch"&&l>0?m.start(l,()=>{e.setOpen(!0,w)}):e.setOpen(g,w)}function v(g,x,y){let R=p.current.openEvent,w=e.select("domReferenceElement")!==x;return g&&w||!g||!r?!0:R&&(typeof s=="function"?s():s)?!y(R.type):!1}return{onPointerDown(g){f.current=$o(g.pointerType,!0)&&Ma(g.nativeEvent)?"virtual":g.pointerType},onMouseDown(g){let x=f.current,y=g.nativeEvent,R=e.select("open");if(g.button!==0||n==="click"||$o(x,!0)&&i)return;let w=v(R,g.currentTarget,T=>T==="click"||T==="mousedown"),_=Ke(y),C=Fr(_);if(C||x==="virtual"){b(w,y,C?_:g.currentTarget,x);return}let k=g.currentTarget;u.request(()=>{b(w,y,k,x)})},onClick(g){if(n==="mousedown-only")return;let x=f.current;if(n==="mousedown"&&x){f.current=void 0;return}if($o(x,!0)&&i)return;let y=e.select("open"),R=v(y,g.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");b(R,g.nativeEvent,g.currentTarget,x)},onKeyDown(){f.current=void 0}}},[p,n,i,d,e,s,r,u,m,l]);return Kl.useMemo(()=>o?{reference:h}:Ve,[o,h])}var Kl,EE=a(()=>{"use strict";"use client";Kl=c(I(),1);tr();co();bt();vo();cn();ut();ft()});function RW(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,m=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),u-=o||0,m-=n||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,m=l&&t.y!=null?t.y:m),r=!0,{width:p,height:f,x:u,y:m,top:m,right:u+p,bottom:m+f,left:u}}}}function TE(e){return e!=null&&e.clientX!=null}function ly(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=Do.useRef(!1),p=Do.useRef(null),[f,u]=Do.useState(),[m,h]=Do.useState([]),b=q(R=>{e.set("positionReference",R)}),v=q((R,w,_)=>{d.current||l.current.openEvent&&!TE(l.current.openEvent)||e.set("positionReference",RW(_??s,{x:R,y:w,axis:n,dataRef:l,pointerType:f}))}),g=q(R=>{r?p.current||(v(R.clientX,R.clientY,R.currentTarget),h([])):v(R.clientX,R.clientY,R.currentTarget)}),x=$o(f)?i:r;Do.useEffect(()=>{if(!o){b(s);return}if(!x)return;function R(){p.current?.(),p.current=null}let w=Fe(i);function _(C){let k=Ke(C);de(i,k)?R():v(C.clientX,C.clientY)}return!l.current.openEvent||TE(l.current.openEvent)?p.current=Se(w,"mousemove",_):b(s),R},[x,o,i,l,s,e,v,b,m]),Do.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Do.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),Do.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let y=Do.useMemo(()=>{function R(w){u(w.pointerType)}return{onPointerDown:R,onPointerEnter:R,onMouseMove:g,onMouseEnter:g}},[g]);return Do.useMemo(()=>o?{reference:y,trigger:y}:{},[o,y])}var Do,PE=a(()=>{"use strict";"use client";Do=c(I(),1);ar();Ge();ct();vo();cn()});function CW(){return!1}function kW(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function As(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=CW,bubbles:l,externalTree:d}=t,p=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:m}=e.context,h=dn(d),b=q(typeof r=="function"?r:()=>!1),v=typeof r=="function"?b:r,g=v!==!1,x=q(()=>i),{escapeKey:y,outsidePress:R}=kW(l),w=uo.useRef(!1),_=uo.useRef(!1),C=uo.useRef(!1),k=uo.useRef(!1),T=uo.useRef(!1),P=uo.useRef(""),O=uo.useRef(null),N=nt(),U=nt(),M=nt(),L=q(()=>{U.clear(),u.current.insideReactTree=!1}),A=q(F=>{let W=u.current.floatingContext?.nodeId;return(h?ln(h.nodesRef.current,W):[]).some(K=>K.context?.open&&!K.context.dataRef.current[F])}),D=q(F=>Ou(F,e.select("floatingElement"))||Ou(F,e.select("domReferenceElement"))),X=q(F=>{s()&&e.setOpen(!1,ue(te.triggerPress,F.nativeEvent))}),B=q(F=>{if(!p||!o||!n||F.key!=="Escape")return;let W=Dk(F)?F.nativeEvent:F;if(T.current||W.isComposing||!y&&A("__escapeKeyBubbles"))return;let Z=ue(te.escapeKey,W);e.setOpen(!1,Z),Z.isCanceled||F.preventDefault(),!y&&!Z.isPropagationAllowed&&F.stopPropagation()}),V=q(()=>{u.current.insideReactTree=!0,U.start(0,L)}),H=q(F=>{if(!p||!o||F.button!==0)return;let W=Ke(F.nativeEvent);de(e.select("floatingElement"),W)&&(w.current||(w.current=!0,_.current=!1))}),Y=q(F=>{!p||!o||(F.defaultPrevented||F.nativeEvent.defaultPrevented)&&w.current&&(_.current=!0)});uo.useEffect(()=>{function F(W){W.open||(k.current=!1)}return m.on("openchange",F),()=>{m.off("openchange",F)}},[m]),uo.useEffect(()=>L,[L]),uo.useEffect(()=>{if(!p||!o)return p||(k.current=!1,T.current=!1,P.current="",O.current=null),L;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=R;let F=new wo,W=_e(f);function Z(){M.clear(),T.current=!0}function K(){T.current=!0,M.start(Qe.engine.webkit?5:0,()=>{T.current=!1})}function me(){C.current=!0,F.start(0,()=>{C.current=!1})}function oe(){w.current=!1,_.current=!1}function be(){let z=P.current,J=z==="pen"||!z?"mouse":z,Te=x(),ie=typeof Te=="function"?Te():Te;return typeof ie=="string"?ie:ie[J]}function ve(z){let J=be();return J==="intentional"&&z.type!=="click"||J==="sloppy"&&z.type==="click"}function ce(z){let J=u.current.floatingContext?.nodeId,Te=h&&ln(h.nodesRef.current,J).some(ie=>Ou(z,ie.context?.elements.floating));return D(z)||Te}function xe(z){if(ve(z)){z.type!=="click"&&!D(z)&&(F.clear(),C.current=!1),L();return}if(u.current.insideReactTree){L();return}let J=Ke(z),Te=`[${pr("inert")}]`,ie=Ee(J)?J.getRootNode():null,pe=Array.from((Uo(ie)?ie:_e(e.select("floatingElement"))).querySelectorAll(Te)),Pt=e.context.triggerElements;if(J&&(Pt.hasElement(J)||Pt.hasMatchingElement(tt=>de(tt,J))))return;let ht=Ee(J)?J:null;for(;ht&&!sr(ht);){let tt=rr(ht);if(sr(tt)||!Ee(tt))break;ht=tt}if(!(pe.length&&Ee(J)&&!jk(J)&&!de(J,e.select("floatingElement"))&&pe.every(tt=>!de(ht,tt)))){if(Oe(J)&&!("touches"in z)){let tt=sr(J),Vt=Bt(J),jo=/auto|scroll/,xi=tt||jo.test(Vt.overflowX),Dr=tt||jo.test(Vt.overflowY),zo=xi&&J.clientWidth>0&&J.scrollWidth>J.clientWidth,Pn=Dr&&J.clientHeight>0&&J.scrollHeight>J.clientHeight,on=Vt.direction==="rtl",In=Pn&&(on?z.offsetX<=J.offsetWidth-J.clientWidth:z.offsetX>J.clientWidth),Mt=zo&&z.offsetY>J.clientHeight;if(In||Mt)return}if(!ce(z)){if(be()==="intentional"){if(z.detail!==0&&!cr(z)&&!k.current)return;if(C.current){F.clear(),C.current=!1;return}}typeof v=="function"&&!v(z)||A("__outsidePressBubbles")||(e.setOpen(!1,ue(te.outsidePress,z)),L())}}}function ee(z){be()!=="sloppy"||z.pointerType==="touch"||!e.select("open")||!o||D(z)||xe(z)}function ge(z){if(be()!=="sloppy"||!e.select("open")||!o||D(z))return;let J=z.touches[0];J&&(O.current={startTime:Date.now(),startX:J.clientX,startY:J.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},N.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function ae(z,J){let Te=Ke(z);if(!Te)return;let ie=Se(Te,z.type,()=>{J(z),ie()})}function Re(z){P.current="touch",ae(z,ge)}function Xe(z){N.clear(),z.type==="pointerdown"&&(z.button===0&&(k.current=!0),P.current=z.pointerType),!(z.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&ae(z,J=>{J.type==="pointerdown"?ee(J):xe(J)})}function le(z){if(z.type==="pointercancel"&&(k.current=!1),!w.current)return;let J=_.current;if(oe(),be()==="intentional"){if(z.type==="pointercancel"){J&&me();return}if(!ce(z)){if(J){me();return}typeof v=="function"&&!v(z)||(F.clear(),C.current=!0,L())}}}function Ae(z){if(be()!=="sloppy"||!O.current||D(z))return;let J=z.touches[0];if(!J)return;let Te=Math.abs(J.clientX-O.current.startX),ie=Math.abs(J.clientY-O.current.startY),pe=Math.sqrt(Te*Te+ie*ie);pe>5&&(O.current.dismissOnTouchEnd=!0),pe>10&&(xe(z),N.clear(),O.current=null)}function re(z){ae(z,Ae)}function Ie(z){be()!=="sloppy"||!O.current||D(z)||(O.current.dismissOnTouchEnd&&xe(z),N.clear(),O.current=null)}function it(z){ae(z,Ie)}let pt=po(n&&po(Se(W,"keydown",B),Se(W,"compositionstart",Z),Se(W,"compositionend",K)),g&&po(Se(W,"click",Xe,!0),Se(W,"pointerdown",Xe,!0),Se(W,"pointerup",le,!0),Se(W,"pointercancel",le,!0),Se(W,"mousedown",Xe,!0),Se(W,"mouseup",le,!0),Se(W,"touchstart",Re,{capture:!0,passive:!0}),Se(W,"touchmove",re,{capture:!0,passive:!0}),Se(W,"touchend",it,{capture:!0,passive:!0})));return()=>{pt(),F.clear(),oe(),C.current=!1}},[u,f,n,g,v,p,o,y,R,B,L,x,A,D,h,e,N,M]);let $=uo.useMemo(()=>({onKeyDown:B,onPointerDown:X,onClick:X}),[B,X]),Q=uo.useMemo(()=>({onKeyDown:B,onPointerDown:Y,onMouseDown:Y,onClickCapture:V,onMouseDownCapture(F){V(),H(F)},onPointerDownCapture(F){V(),H(F)},onMouseUpCapture:V,onTouchEndCapture:V,onTouchMoveCapture:V}),[B,V,H,Y]);return uo.useMemo(()=>o?{reference:$,floating:Q,trigger:$}:{},[o,$,Q])}var uo,IE=a(()=>{"use strict";"use client";uo=c(I(),1);ar();Cs();jt();Ge();co();ct();an();Ur();ut();ft();Ul();vo();cn();Ba()});var NE=a(()=>{"use strict"});var za,Ju=a(()=>{"use strict";Ft();ut();ft();za=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(je(99,this.componentName,t,this.componentName));o.setOpen(!0,ue(te.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ue(te.imperativeAction))}}});function AE(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),j(()=>{let u={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ee(d)&&(u.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(u.positionReference=d),n.update(u)},[l,r,d,p,n]),n.context.onOpenChange=f,n.context.nested=i,n}var ME=a(()=>{"use strict";"use client";Ce();ct()});function Qu(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=q(r),{mounted:d,setMounted:p,transitionStatus:f}=or(t,!1,!1,s),u=t?!1:n;j(()=>{t&&l(!1)},[t,l]);let m=dy.useRef(d),h=dy.useRef(!1),b=xu(),v=()=>{m.current=!1,p(!1),i()};j(()=>{m.current=d,h.current&&(h.current=!1,!t&&d&&v())});let g=q(()=>{if(m.current){if(t){h.current=!0,b();return}v()}});return Io({enabled:d&&!t&&!u,open:t,ref:o,onComplete(){t||g()}}),{mounted:d,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:g}}var dy,py=a(()=>{"use strict";"use client";dy=c(I(),1);Ge();Ce();Sx();Pa();_i()});function LE(e){return t=>t==="touch"?e.current:!0}function ef(e,t=!1){let o=Si(),n=Ii()!=null,r=Ye(()=>e(o,n)).current;return AE({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function tf({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function OE(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function EW(e,t){let o=uy.useRef(null);return q(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),OE(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),OE(t))})}function fy(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function my(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function VE(e,t,o,n={}){let r=o.reason,i=r===te.triggerHover,s=t&&r===te.triggerFocus,l=!t&&(r===te.triggerPress||r===te.escapeKey),d=my(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let f=fy(e.state,t,o.trigger,d()),u={...n.extraState,...f};s?u.instantType="focus":l?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?DE.flushSync(p):p()}function of(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=EW(e,o),s=q(d=>{let p=o.select("open"),f=o.select("activeTriggerId");if(f===e){let u={activeTriggerElement:d,...p?n:null};o.update(u);return}if(f==null&&p&&!o.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(u)}}),l=q(d=>{i(d),d&&s(d)});return j(()=>(l(t.current),()=>l(null)),[l,t,o,e]),j(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function nf(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=uy.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");j(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let f=e.select("activeTriggerId"),u=null;if(f){let m=e.context.triggerElements.getById(f);if(m)n.current=f,m!==e.state.activeTriggerElement&&(p.activeTriggerElement=m);else{for(let[h,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h;break}p.activeTriggerId===void 0&&(n.current===f?u=f:n.current=null)}}else n.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[h,b]=m.value;p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),u&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let m=ue(te.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function rf(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=Qu({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return Ye(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function sf(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve})},[e])}function FE(e,t){j(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),j(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var uy,DE,Ua,gy=a(()=>{"use strict";"use client";uy=c(I(),1),DE=c(er(),1);bt();Tl();Ge();Ce();ao();Nu();Ur();ME();py();ut();ft();Ua={tabIndex:-1,[Al]:""}});var ur,HE=a(()=>{"use strict";ur=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var BE=a(()=>{"use strict"});function Zl(){return{s:IW,v:void 0,o:null,p:null}}function NW(e){return e instanceof zE?e.deref():e}function AW(e,t={}){let o=Zl(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,f=!1;function u(){l>=r&&(s=o,o=Zl(),l=0)}function m(){let h=o,{length:b}=arguments;for(let x=0,y=b;x<y;x++){let R=arguments[x];if(typeof R=="function"||typeof R=="object"&&R!==null){let w=h.o;w===null&&(h.o=w=new WeakMap);let _=w.get(R);_===void 0?(h=Zl(),w.set(R,h)):h=_}else{let w=h.p;w===null&&(h.p=w=new Map);let _=w.get(R);_===void 0?(h=Zl(),w.set(R,h),l++):h=_}}if(h.s===af)return h.v;if(s!==null){let x=s;for(let y=0,R=b;y<R;y++){let w=arguments[y],_;if(typeof w=="function"||typeof w=="object"&&w!==null){let C=x.o;_=C!==null?C.get(w):void 0}else{let C=x.p;_=C!==null?C.get(w):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===af){let y=h;return y.s=af,y.v=x.v,u(),x.v}}let v=h,g=e.apply(null,arguments);if(p++,n){let x=NW(d);x!=null&&n(x,g)&&(g=x,p!==0&&p--),d=typeof g=="object"&&g!==null||typeof g=="function"?new zE(g):g}return v.s=af,v.v=g,i&&u(),g}return m.clearCache=()=>{o=Zl(),s=null,l=0,m.resetResultsCount()},m.resultsCount=()=>p,m.resetResultsCount=()=>{p=0},m}function MW(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function OW(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function DW(e){let t=Array.isArray(e[0])?e[0]:e;return OW(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function UE(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),MW(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let f={...o,...d},{memoize:u,memoizeOptions:m=[],argsMemoize:h=AW,argsMemoizeOptions:b=[]}=f,v=jE(m),g=jE(b),x=DW(r),y=u(function(){return i++,p.apply(null,arguments)},...v),R=!0,w=h(function(){s++;let{length:C}=x,k=new Array(C);for(let T=0;T<C;T++)k[T]=x[T].apply(null,arguments);return l=y.apply(null,k),l},...g);return Object.assign(w,{resultFunc:p,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}function LW(e){let t;return{get(o){return t&&e(t.key,o)?t.value:hy},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function VW(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return hy}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:f}=p;for(let u=0;u<f;u++){let m=p[u];if(d(m.value,l))return m}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function HW(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function by(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=FW,maxSize:r=1,resultEqualityCheck:i}=o,s=HW(n),l=0,d=r<=1?LW(s):VW(r,s);function p(){let f=d.get(arguments);if(f===hy){if(f=e.apply(null,arguments),l++,i){let u=d.findMatchingEntry(f,i);u&&(f=u.value,l!==0&&l--)}d.put(arguments,f)}return f}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var TW,PW,zE,IW,af,hy,jE,FW,xy=a(()=>{"use strict";TW=class{constructor(e){this.value=e}deref(){return this.value}},PW=()=>typeof WeakRef>"u"?TW:WeakRef,zE=PW(),IW=0,af=1;hy=Symbol("NOT_FOUND");jE=e=>Array.isArray(e)?e:[e];FW=(e,t)=>e===t});var WE=a(()=>{"use strict";xy()});var $E,BW,jW,lae,GE=a(()=>{"use strict";Ft();xy();WE();$E={maxSize:1,equalityCheck:Object.is},BW=UE({memoize:by,memoizeOptions:$E}),jW=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...$E,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[u=>u,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(je(2));return(u,m,h,b)=>{let v=u.__cacheKey__;v||(v={id:i},u.__cacheKey__=v,i+=1);let g=r.get(v);if(!g){let x=l,y=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{x=[...l.slice(0,-1),()=>y[0],s];break}case 2:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}o&&(x=[...x,o]),g=BW(...x),g.selectorArgs=y,r.set(v,g)}switch(p){case 3:g.selectorArgs[2]=b;case 2:g.selectorArgs[1]=h;case 1:g.selectorArgs[0]=m;case 0:default:}switch(p){case 0:return g(u);case 1:return g(u,m);case 2:return g(u,m,h);default:return g(u,m,h,b)}}}},lae=jW()});var YE=Ze(qE=>{"use strict";var Wa=I();function zW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var UW=typeof Object.is=="function"?Object.is:zW,WW=Wa.useState,$W=Wa.useEffect,GW=Wa.useLayoutEffect,qW=Wa.useDebugValue;function YW(e,t){var o=t(),n=WW({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return GW(function(){r.value=o,r.getSnapshot=t,yy(r)&&i({inst:r})},[e,o,t]),$W(function(){return yy(r)&&i({inst:r}),e(function(){yy(r)&&i({inst:r})})},[e]),qW(o),o}function yy(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!UW(e,o)}catch{return!0}}function KW(e,t){return t()}var XW=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?KW:YW;qE.useSyncExternalStore=Wa.useSyncExternalStore!==void 0?Wa.useSyncExternalStore:XW});var Jl=Ze((uae,KE)=>{"use strict";KE.exports=YE()});var ZE=Ze(XE=>{"use strict";var cf=I(),ZW=Jl();function JW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var QW=typeof Object.is=="function"?Object.is:JW,e$=ZW.useSyncExternalStore,t$=cf.useRef,o$=cf.useEffect,n$=cf.useMemo,r$=cf.useDebugValue;XE.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=t$(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=n$(function(){function d(h){if(!p){if(p=!0,f=h,h=n(h),r!==void 0&&s.hasValue){var b=s.value;if(r(b,h))return u=b}return u=h}if(b=u,QW(f,h))return b;var v=n(h);return r!==void 0&&r(b,v)?(f=h,b):(f=h,u=v)}var p=!1,f,u,m=o===void 0?null:o;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,o,n,r]);var l=e$(e,i[0],i[1]);return o$(function(){s.hasValue=!0,s.value=l},[l]),r$(l),l}});var QE=Ze((mae,JE)=>{"use strict";JE.exports=ZE()});function t5(){return vy}function o5(e){wy.push(e)}function Ql(e){let t=(o,n)=>{let r=Ye(i$).current,i;try{vy=r;for(let s of wy)s.before(r);i=e(o,n);for(let s of wy)s.after(r);r.didInitialize=!0}finally{vy=void 0}return i};return t.displayName=e.displayName||e.name,t}function lf(e){return e5.forwardRef(Ql(e))}function i$(){return{didInitialize:!1}}var e5,wy,vy,$a=a(()=>{"use strict";e5=c(I(),1);ao();wy=[]});function df(e,t,o,n,r){return a$(e,t,o,n,r)}function c$(e,t,o,n,r){let i=n5.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,_y.useSyncExternalStore)(e.subscribe,i,i)}function l$(e,t,o,n,r){let i=t5();if(!i)return c$(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function d$(e,t,o,n,r){return(0,r5.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var n5,_y,r5,s$,a$,pf=a(()=>{"use strict";n5=c(I(),1),_y=c(Jl(),1),r5=c(QE(),1);su();$a();s$=ka(19),a$=s$?l$:d$;o5({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,_y.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var uf,Sy=a(()=>{"use strict";pf();uf=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return df(this,t,o,n,r)}}});var Ms,pn,i5=a(()=>{"use strict";"use client";Ms=c(I(),1);Sy();pf();Ge();Ce();bt();pn=class extends uf{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){Ms.useDebugValue(t);let n=this;j(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;j(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);j(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){Ms.useDebugValue(t);let n=this,r=o!==void 0;j(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return Ms.useDebugValue(t),df(this,this.selectors[t],o,n,r)}useContextCallback(t,o){Ms.useDebugValue(t);let n=q(o??Le);this.context[t]=n}useStateSetter(t){let o=Ms.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var ff,p$,u$,s5,a5=a(()=>{"use strict";"use client";ff=c(I(),1),p$=c(er(),1),u$=c(Jl(),1),s5=c(S(),1)});var Ga=a(()=>{"use strict";BE();GE();pf();Sy();i5();a5()});var Wr=a(()=>{"use strict";vo();Ba();cn();Ha();Gu()});var f$,qa,Ry=a(()=>{"use strict";Ga();vE();Wr();f$={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},qa=class extends pn{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:wE(),nested:n,triggerElements:i},f$),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&Lk(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function gf(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new qa({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve}}function l5(e,t){return t!==void 0&&mf(e)&&ed(e)===t}function m$(e,t){return l5(e,t)?!0:t!==void 0&&mf(e)&&ed(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var ed,mf,c5,hf,d5=a(()=>{"use strict";bt();Ry();ed=e=>e.triggerIdProp??e.activeTriggerId,mf=e=>e.openProp??e.open,c5=e=>(e.popupElement?.id??e.floatingId)||void 0;hf={open:mf,mounted:e=>e.mounted,transitionStatus:e=>mf(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:ed,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:c5,isTriggerActive:(e,t)=>t!==void 0&&ed(e)===t,isOpenedByTrigger:(e,t)=>l5(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&ed(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>m$(e,t)?c5(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function bf(e){let t=Cy.useCallback(n=>e===void 0?Le:e.subscribeStore(n),[e]),o=Cy.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,p5.useSyncExternalStore)(t,o,()=>e?.serverStore)}var Cy,p5,u5=a(()=>{"use strict";"use client";Cy=c(I(),1),p5=c(Jl(),1);bt()});var un=a(()=>{"use strict";NE();Ju();gy();HE();d5();u5()});function ky(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=Si(),i=Ii()!=null,s=Ye(()=>new qa({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new ur,floatingId:r,syncOnly:!1,nested:i})).current;return j(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ee(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var f5=a(()=>{"use strict";"use client";ct();Tl();Ce();ao();un();Ur();Ry()});function Ty(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=fr.useRef(!1),l=fr.useRef(null),d=fr.useRef(!0),p=nt();fr.useEffect(()=>{let u=e.select("domReferenceElement");if(!o)return;let m=Fe(u);function h(){let g=e.select("domReferenceElement");!e.select("open")&&Oe(g)&&g===zt(_e(g))&&(s.current=!0,l.current=g)}function b(){d.current=!0}function v(){d.current=!1}return po(Se(m,"blur",h),Ey&&Se(m,"keydown",b,!0),Ey&&Se(m,"pointerdown",v,!0))},[e,o]),fr.useEffect(()=>{if(!o)return;function u(m){if(m.reason===te.triggerPress||m.reason===te.escapeKey){let h=e.select("domReferenceElement");Ee(h)&&(l.current=h,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,o,e]);let f=fr.useMemo(()=>{function u(){s.current=!1,l.current=null}return{onMouseLeave(){u()},onFocus(m){let h=m.currentTarget;if(s.current){if(l.current===h)return;u()}let b=Ke(m.nativeEvent);if(Ee(b)){if(Ey&&!m.relatedTarget){if(!d.current&&!Fr(b))return}else if(!zk(b))return}let v=ki(m.relatedTarget,e.context.triggerElements),{nativeEvent:g,currentTarget:x}=m;if(e.select("open")&&v||!n){e.setOpen(!0,ue(te.triggerFocus,g,x));return}p.start(n,()=>{s.current||e.setOpen(!0,ue(te.triggerFocus,g,x))})},onBlur(m){u();let h=m.relatedTarget,b=m.nativeEvent,v=Ee(h)&&h.hasAttribute(pr("focus-guard"))&&h.getAttribute("data-type")==="outside";p.start(0,()=>{let g=e.select("domReferenceElement"),x=zt(_e(g));!h&&x===g||de(i.current.floatingContext?.refs.floating.current,x)||de(g,x)||v||ki(h??x,e.context.triggerElements)||e.setOpen(!1,ue(te.triggerFocus,b))})}}},[i,n,e,p]);return fr.useMemo(()=>o?{reference:f,trigger:f}:{},[o,f])}var fr,Ey,m5=a(()=>{"use strict";"use client";fr=c(I(),1);ar();an();Cs();jt();co();ct();Ul();vo();ut();ft();Ey=Qe.os.mac&&Qe.engine.webkit});function Ya(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&xf.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),xf.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function yf(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=xf.get(o);i&&i!==e&&Ya(i),Ya(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,xf.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Ka(e){let t=e.context.dataRef.current,o=Ye(()=>t.hoverInteractionState??Py.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Ea(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var Py,xf,wf=a(()=>{"use strict";"use client";cu();ao();co();Wr();Py=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new wo;restTimeout=new wo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},xf=new WeakMap});function Ny(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=dn(),f=Ii(),u=Ka(e),m=nt(),h=q(()=>Du(d.current.openEvent?.type,u.interactedInside)),b=q(()=>Uk(d.current.openEvent?.type)),v=q(()=>{Ya(u)});j(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,v())},[i,u,v]),Iy.useEffect(()=>v,[v]),j(()=>{if(o&&i&&u.handleCloseOptions?.blockPointerEvents&&b()&&Ee(l)&&s){let g=l,x=s,y=_e(s),R=p?.nodesRef.current.find(k=>k.id===f)?.context?.elements.floating;R&&(R.style.pointerEvents="");let w=u.pointerEventsScopeElement!==x?u.pointerEventsScopeElement:null,_=R!==x?R:null,C=u.handleCloseOptions?.getScope?.()??w??_??On(g,"[data-rootownerid]")??y.body;return yf(u,{scopeElement:C,referenceElement:g,floatingElement:x}),()=>{v()}}},[o,i,l,s,u,b,p,f,v]),Iy.useEffect(()=>{if(!o)return;function g(){return!!(p&&f&&ln(p.nodesRef.current,f).length>0)}function x(k){let T=Ln(n,"close",u.pointerType),P=()=>{e.setOpen(!1,ue(te.triggerHover,k)),p?.events.emit("floating.closed",k)};T?u.openChangeTimeout.start(T,P):(u.openChangeTimeout.clear(),P())}function y(k){let T=Ke(k);if(!qx(T)){u.interactedInside=!1;return}u.interactedInside=On(T,"[aria-haspopup]")!=null}function R(){u.openChangeTimeout.clear(),m.clear(),p?.events.off("floating.closed",_),v()}function w(k){if(g()&&p){p.events.on("floating.closed",_);return}if(ki(k.relatedTarget,e.context.triggerElements))return;let T=d.current.floatingContext?.nodeId??r,P=k.relatedTarget;if(!(p&&T&&Ee(P)&&ln(p.nodesRef.current,T,!1).some(N=>de(N.context?.elements.floating,P)))){if(u.handler){u.handler(k);return}v(),b()&&!h()&&x(k)}}function _(k){!p||!f||g()||m.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,ue(te.triggerHover,k)),p.events.emit("floating.closed",k)})}let C=s;return po(C&&Se(C,"mouseenter",R),C&&Se(C,"mouseleave",w),C&&Se(C,"pointerdown",y,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,h,v,u,p,f,m])}var Iy,g5=a(()=>{"use strict";"use client";Iy=c(I(),1);ar();Cs();Ce();jt();Ge();co();ct();ut();ft();Ur();vo();Ba();wf();Vl()});function Ay(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=g$,externalTree:p,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:m,shouldOpen:h,guardStaleOpen:b=!1}=t,{dataRef:v,events:g}=e.context,x=dn(p),y=Ka(e),R=Ai.useRef(!1),w=Je(r),_=Je(n),C=Je(s),k=Je(o),T=Je(h),P=Je(m),O=q(()=>Du(v.current.openEvent?.type,y.interactedInside)),N=q(()=>T.current?.()!==!1),U=q((A,D,X)=>{let B=e.context.triggerElements;if(B.hasElement(D))return!A||!de(A,D);if(!Ee(X))return!1;let V=X;return B.hasMatchingElement(H=>de(H,V))&&(!A||!de(A,V))}),M=q(()=>{if(!y.handler)return;_e(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),L=q(()=>{Ya(y)});return f&&(y.handleCloseOptions=r?.__options),Ai.useEffect(()=>M,[M]),Ai.useEffect(()=>{if(!o)return;function A(D){D.open?R.current=!1:(R.current=D.reason===te.triggerHover,M(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return g.on("openchange",A),()=>{g.off("openchange",A)}},[o,g,y,M]),Ai.useEffect(()=>{if(!o)return;function A(Y,$=!0){let Q=Ln(_.current,"close",y.pointerType);Q?y.openChangeTimeout.start(Q,()=>{e.setOpen(!1,ue(te.triggerHover,Y)),x?.events.emit("floating.closed",Y)}):$&&(y.openChangeTimeout.clear(),e.setOpen(!1,ue(te.triggerHover,Y)),x?.events.emit("floating.closed",Y))}let D=d.current??(f?e.select("domReferenceElement"):null);if(!Ee(D))return;function X(Y){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!$o(y.pointerType))return;let $=Yx(C.current),Q=Ln(_.current,"open",y.pointerType),F=Ke(Y),W=Y.currentTarget??null,Z=e.select("domReferenceElement"),K=W;if(Ee(F)&&!e.context.triggerElements.hasElement(F)){for(let ae of e.context.triggerElements.elements())if(de(ae,F)){K=ae;break}}Ee(W)&&Ee(Z)&&!e.context.triggerElements.hasElement(W)&&de(W,Z)&&(K=Z);let me=K==null?!1:U(Z,K,F),oe=e.select("open"),be=P.current?.()??e.select("transitionStatus")==="ending",ve=!oe&&be&&R.current,ce=!me&&Ee(K)&&Ee(Z)&&de(Z,K)&&ve,xe=$>0&&!Q,ee=me&&(oe||ve)||ce,ge=!oe||me;if(ee){N()&&e.setOpen(!0,ue(te.triggerHover,Y,K));return}xe||(Q?y.openChangeTimeout.start(Q,()=>{ge&&N()&&e.setOpen(!0,ue(te.triggerHover,Y,K))}):ge&&N()&&e.setOpen(!0,ue(te.triggerHover,Y,K)))}function B(Y){if(O()){L();return}M();let $=e.select("domReferenceElement"),Q=_e($);y.restTimeout.clear(),y.restTimeoutPending=!1;let F=v.current.floatingContext??u?.();if(ki(Y.relatedTarget,e.context.triggerElements))return;if(w.current&&F){e.select("open")||y.openChangeTimeout.clear();let Z=d.current;y.handler=w.current({...F,tree:x,x:Y.clientX,y:Y.clientY,onClose(){L(),M(),k.current&&!O()&&Z===e.select("domReferenceElement")&&A(Y,!0)}}),Q.addEventListener("mousemove",y.handler),y.handler(Y);return}(y.pointerType==="touch"?!de(e.select("floatingElement"),Y.relatedTarget):!0)&&A(Y)}function V(Y){de(D,Y.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let H=b?Se(D,"mouseout",V):void 0;return l?po(Se(D,"mousemove",X,{once:!0}),Se(D,"mouseenter",X),Se(D,"mouseleave",B),H):po(Se(D,"mouseenter",X),Se(D,"mouseleave",B),H)},[M,L,v,_,e,o,w,y,f,U,O,i,l,C,d,x,k,u,P,N,b]),Ai.useMemo(()=>{if(!o)return;function A(D){y.pointerType=D.pointerType}return{onPointerDown:A,onPointerEnter:A,onMouseMove(D){let{nativeEvent:X}=D,B=D.currentTarget,V=e.select("domReferenceElement"),H=e.select("open"),Y=U(V,B,D.target);if(i&&!$o(y.pointerType))return;if(H&&Y&&y.handleCloseOptions?.blockPointerEvents){let F=e.select("floatingElement");if(F){let W=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;yf(y,{scopeElement:W,referenceElement:B,floatingElement:F})}}let $=Yx(C.current);if(H&&!Y||$===0||!Y&&y.restTimeoutPending&&D.movementX**2+D.movementY**2<2)return;y.restTimeout.clear();function Q(){if(y.restTimeoutPending=!1,O())return;let F=e.select("open");!y.blockMouseMove&&(!F||Y)&&N()&&e.setOpen(!0,ue(te.triggerHover,X,B))}y.pointerType==="touch"?h5.flushSync(()=>{Q()}):Y&&H?Q():(y.restTimeoutPending=!0,y.restTimeout.start($,Q))}}},[o,y,O,U,i,e,C,N])}var Ai,h5,g$,b5=a(()=>{"use strict";"use client";Ai=c(I(),1),h5=c(er(),1);ar();Cs();jt();Ge();Ci();ct();ut();ft();Ur();vo();cn();wf();Vl();g$={current:null}});function x5(e){return Qe.engine.webkit&&e.movementX===0&&e.movementY===0}function _f(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function vf(e,t){return _f(t,e===jx||e===Iu,e===Ml||e===Ol)}function My(e,t,o){return _f(t,e===Iu,o?e===Ml:e===Ol)||e==="Enter"||e===" "||e===""}function h$(e,t,o){return _f(t,o?e===Ml:e===Ol,e===Iu)}function b$(e,t,o,n){let r=o?e===Ol:e===Ml,i=e===jx;return t==="both"||t==="horizontal"&&n?e==="Escape":_f(t,r,i)}function Oy(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:m="auto",focusItemOnHover:h=!0,openOnArrowKeyDown:b=!0,disabledIndices:v=void 0,orientation:g="vertical",triggerOrientation:x=g,parentOrientation:y,id:R,resetOnPointerLeave:w=!0,externalTree:_,nestedReturnFocusRef:C,grid:k}=t,T=k!=null,P=e.useState("open"),O=e.useState("floatingElement"),N=e.useState("domReferenceElement"),U=e.context.dataRef,M=Rs(O),L=Ll(N),A=Je(M),D=Ii(),X=dn(_),B=oo.useRef(m),V=oo.useRef(s??-1),H=oo.useRef(null),Y=oo.useRef(!0),$=q(z=>{r(V.current===-1?null:V.current,z)}),Q=oo.useRef(!!O),F=oo.useRef(P),W=oo.useRef(!1),Z=oo.useRef(!1),K=oo.useRef(null),me=Je(v),oe=Je(P),be=Je(s),ve=Je(w),ce=yo(),xe=yo(),ee=q(()=>{ce.cancel();function z(pe){u||(K.current=ja(pe,{sync:W.current,preventScroll:!0}))}let J=o.current[V.current],Te=Z.current;J&&z(J),(W.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[V.current]||J;if(!pe)return;J||z(pe),Ae&&(Te||!Y.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});j(()=>{U.current.orientation=g},[U,g]),j(()=>{P||(H.current=null),(!P||m!=="auto")&&(B.current=m)},[P,m]),j(()=>{i&&(P&&O?(V.current=s??-1,B.current&&s!=null&&(Z.current=!0,$())):Q.current&&(V.current=-1,$()))},[i,P,O,s,$]),j(()=>{if(i){if(!P){W.current=!1;return}if(O)if(n==null){if(W.current=!1,be.current!=null)return;if(Q.current&&(V.current=-1,ee()),(!F.current||!Q.current)&&B.current&&(H.current!=null||B.current===!0&&H.current==null)){let z=0,J=()=>{o.current[0]==null?(z<2&&(z?ie=>xe.request(ie):queueMicrotask)(J),z+=1):(V.current=H.current==null||My(H.current,x,f)||p?ks(o):Fa(o),H.current=null,$())};J()}}else jr(o.current,n)||(V.current=n,ee(),Z.current=!1)}},[i,P,O,n,be,p,o,x,f,$,ee,xe]),j(()=>{if(!i||O||!X||u||!Q.current)return;let z=X.nodesRef.current,J=z.find(pe=>pe.id===D)?.context?.elements.floating,Te=zt(_e(N??J??null)),ie=z.some(pe=>pe.context&&de(pe.context.elements.floating,Te));J&&!ie&&Y.current&&J.focus({preventScroll:!0})},[i,O,N,X,D,u]),j(()=>{F.current=P,Q.current=!!O});let ge=n!=null,ae=q(z=>{if(!oe.current)return;let J=o.current.indexOf(z.currentTarget);J!==-1&&(V.current!==J||n!==J)&&(V.current=J,$(z))}),Re=q(()=>y??X?.nodesRef.current.find(z=>z.id===D)?.context?.dataRef?.current.orientation),Xe=q(()=>ks(o,me.current)),le=q(z=>{if(Y.current=!1,W.current=!0,z.which===229||!oe.current&&z.currentTarget===A.current)return;if(p&&b$(z.key,g,f,T)){vf(z.key,Re())||Mo(z),e.setOpen(!1,ue(te.listNavigation,z.nativeEvent));let pe=C?.current??N;Oe(pe)&&pe.focus();return}n!=null&&n!==V.current&&!jr(o.current,n)&&(V.current=n);let J=V.current,Te=ks(o,v),ie=Fa(o,v);if(L||(z.key==="Home"&&(Mo(z),V.current=Te,$(z)),z.key==="End"&&(Mo(z),V.current=ie,$(z))),k!=null){let pe=k(z,V.current,o,g,d,f,v,Te,ie);if(pe!=null&&pe!==V.current&&(V.current=pe,$(z)),g==="both")return}if(vf(z.key,g)){Mo(z);let pe=zt(z.currentTarget.ownerDocument);if(P&&!u&&de(z.currentTarget,pe)&&!o.current.some(tt=>tt!=null&&de(tt,pe))){V.current=My(z.key,g,f)?Te:ie,$(z),n===V.current&&ee();return}let{index:Pt,wrapped:ht}=eE(o.current,J,{decrement:!My(z.key,g,f),loopFocus:d,allowEscape:l,disabledIndices:v,minIndex:Te,maxIndex:ie});ht&&(W.current=!1),V.current=Pt,$(z)}}),Ae=oo.useMemo(()=>({onFocus(J){W.current=!0,ae(J)},onClick({currentTarget:J}){u||J.focus({preventScroll:!0})},onMouseMove(J){x5(J)||(W.current=!0,Z.current=!1,h&&ae(J))},onPointerLeave(J){if(!oe.current||!Y.current||J.pointerType==="touch")return;W.current=!0;let Te=J.relatedTarget;if(!(!h||o.current.includes(Te))&&ve.current&&(K.current?.(),K.current=null,V.current=-1,$(J),!u)){let ie=A.current,pe=zt(_e(ie));ie&&de(ie,pe)&&ie.focus({preventScroll:!0})}}}),[ae,oe,A,h,o,$,ve,u]),re=oo.useMemo(()=>u&&P&&ge&&{"aria-activedescendant":`${R}-${n}`},[u,P,ge,R,n]),Ie=oo.useMemo(()=>({...L?{}:re,onKeyDown(z){if(z.key==="Tab"&&z.shiftKey&&P&&!u){let J=Ke(z.nativeEvent);if(J&&!de(A.current,J))return;Mo(z);let Te=ue(te.focusOut,z.nativeEvent);e.setOpen(!1,Te);let ie=C?.current??N;!Te.isCanceled&&Oe(ie)&&ie.focus();return}le(z)},onPointerMove(z){x5(z)||(Y.current=!0)}}),[re,le,A,L,e,P,u,N,C]),it=oo.useMemo(()=>{function z(ie){e.setOpen(!0,ue(te.listNavigation,ie.nativeEvent,ie.currentTarget))}function J(ie){m==="auto"&&cr(ie.nativeEvent)&&(B.current=!u)}function Te(ie){B.current=m,m==="auto"&&Ma(ie.nativeEvent)&&(B.current=!0)}return{onKeyDown(ie){let pe=e.select("open");Y.current=!1;let Pt=ie.key.startsWith("Arrow"),ht=h$(ie.key,Re(),f),tt=vf(ie.key,pe?g:x),Vt=(p?ht:tt)||ie.key==="Enter"||ie.key.trim()==="";if(u&&pe&&(!p||Fr(ie.currentTarget)))return le(ie);if(!(!pe&&!b&&Pt)){if(Vt){let jo=vf(ie.key,Re());H.current=p&&jo?null:ie.key}if(p){ht&&(Mo(ie),pe?(V.current=Xe(),$(ie),u&&A.current?.focus()):z(ie));return}tt&&(be.current!=null&&(V.current=be.current),Mo(ie),!pe&&b?z(ie):le(ie),pe&&$(ie))}},onFocus(ie){ie.target===ie.currentTarget&&e.select("open")&&!u&&(V.current=-1,$(ie))},onPointerDown:Te,onPointerEnter:Te,onMouseDown:J,onClick:J}},[le,m,Xe,p,$,e,b,g,x,Re,f,be,u,A]),pt=oo.useMemo(()=>({...re,...it}),[re,it]);return oo.useMemo(()=>i?{reference:pt,floating:Ie,item:Ae,trigger:it}:{},[i,pt,Ie,it,Ae])}var oo,y5=a(()=>{"use strict";"use client";oo=c(I(),1);tr();Ce();jt();Ge();Ci();an();ct();ut();ft();Ur();Ha();Nu();vo();ny();cn()});function Dy(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:f=null}=t,u=q(l),m=e.useState("open"),h=nt(),b=Os.useRef(""),v=Os.useRef(f??r??-1),g=Os.useRef(null),x=q(w=>{function _(L){return n?.current[L]}function C(L){let A=_(L);return A&&!Es(A)||A?.matches(":disabled")?!1:s==null||!zr(rn,L,s)}function k(L,A,D=0){if(L.length===0)return-1;let X=(D%L.length+L.length)%L.length,B=A.toLowerCase();for(let V=0;V<L.length;V+=1){let H=(X+V)%L.length;if(!(!L[H]?.toLowerCase().startsWith(B)||!C(H)))return H}return-1}let T=o.current;if(b.current.length>0&&w.key===" "&&(Mo(w),u?.(!0)),b.current.length>0&&b.current[0]!==" "&&k(T,b.current)===-1&&w.key!==" "&&u?.(!1),T==null||w.key.length!==1||w.ctrlKey||w.metaKey||w.altKey)return;m&&w.key!==" "&&(Mo(w),u?.(!0));let P=b.current==="";P&&(v.current=f??r??-1),T.every((L,A)=>L&&C(A)?L[0]?.toLowerCase()!==L[1]?.toLowerCase():!0)&&b.current===w.key&&(b.current="",v.current=g.current),b.current+=w.key,h.start(p,()=>{b.current="",v.current=g.current,u?.(!1)});let U=((P?f??r??-1:v.current)??0)+1,M=k(T,b.current,U);M!==-1?(i?.(M,w),g.current=M):w.key!==" "&&(b.current="",u?.(!1))}),y=q(w=>{let _=w.relatedTarget,C=e.select("domReferenceElement"),k=e.select("floatingElement");de(C,_)||de(k,_)||(h.clear(),b.current="",v.current=g.current,u?.(!1))});j(()=>{!m&&f!==null||(h.clear(),g.current=null,b.current!==""&&(b.current="",u?.(!1)))},[m,f,h,u]);let R=Os.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return Os.useMemo(()=>d?{reference:R,floating:R}:{},[d,R])}var Os,w5=a(()=>{"use strict";"use client";Os=c(I(),1);Ce();Ge();co();bt();Ha();vo();cn()});function Sf(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function Rf(e,t,o,n,r,i,s,l,d,p){let f=!1;return Sf(e,t,o,n,r,i)&&(f=!f),Sf(e,t,r,i,s,l)&&(f=!f),Sf(e,t,s,l,d,p)&&(f=!f),Sf(e,t,d,p,o,n)&&(f=!f),f}function y$(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function Cf(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function Ly(e={}){let{blockPointerEvents:t=!1}=e,o=new wo,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:f})=>{let u=s?.split("-")[0],m=!1,h=null,b=null,v=typeof performance<"u"?performance.now():0;function g(y,R){let w=performance.now(),_=w-v;if(h===null||b===null||_===0)return h=y,b=R,v=w,!1;let C=y-h,k=R-b,T=C*C+k*k,P=_*_*x$;return h=y,b=R,v=w,T<P}function x(){o.clear(),d()}return function(R){o.clear();let w=l.domReference,_=l.floating;if(!w||!_||u==null||r==null||i==null)return;let{clientX:C,clientY:k}=R,T=Ke(R),P=R.type==="mouseleave",O=de(_,T),N=de(w,T);if(O&&(m=!0,!P))return;if(N&&(m=!1,!P)){m=!0;return}if(P&&Ee(R.relatedTarget)&&de(_,R.relatedTarget))return;function U(){return!!(f&&ln(f.nodesRef.current,p).length>0)}function M(){U()||x()}if(U())return;let L=w.getBoundingClientRect(),A=_.getBoundingClientRect(),D=r>A.right-A.width/2,X=i>A.bottom-A.height/2,B=A.width>L.width,V=A.height>L.height,H=(B?L:A).left,Y=(B?L:A).right,$=(V?L:A).top,Q=(V?L:A).bottom;if(u==="top"&&i>=L.bottom-1||u==="bottom"&&i<=L.top+1||u==="left"&&r>=L.right-1||u==="right"&&r<=L.left+1){M();return}let F=!1;switch(u){case"top":F=Cf(C,k,H,L.top+1,Y,A.bottom-1);break;case"bottom":F=Cf(C,k,H,A.top+1,Y,L.bottom-1);break;case"left":F=Cf(C,k,A.right-1,Q,L.left+1,$);break;case"right":F=Cf(C,k,L.right-1,Q,A.left+1,$);break;default:}if(F)return;if(m&&!y$(C,k,L)){M();return}if(!P&&g(C,k)){M();return}let W=!1;switch(u){case"top":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i+st+1,be=D||B?A.bottom-st:A.top,ve=D?B?A.bottom-st:A.top:A.bottom-st;W=Rf(C,k,K,oe,me,oe,A.left,be,A.right,ve);break}case"bottom":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i-st,be=D||B?A.top+st:A.bottom,ve=D?B?A.top+st:A.bottom:A.top+st;W=Rf(C,k,K,oe,me,oe,A.left,be,A.right,ve);break}case"left":{let Z=V?st/2:st*4,K=V||X?i+Z:i-Z,me=V?i-Z:X?i+Z:i-Z,oe=r+st+1,be=X||V?A.right-st:A.left,ve=X?V?A.right-st:A.left:A.right-st;W=Rf(C,k,be,A.top,ve,A.bottom,oe,K,oe,me);break}case"right":{let Z=V?st/2:st*4,K=V||X?i+Z:i-Z,me=V?i-Z:X?i+Z:i-Z,oe=r-st,be=X||V?A.left+st:A.right,ve=X?V?A.left+st:A.right:A.left+st;W=Rf(C,k,oe,K,oe,me,be,A.top,ve,A.bottom);break}default:}W?m||o.start(40,M):M()}};return n.__options={...e,blockPointerEvents:t},n}var v5,x$,st,_5=a(()=>{"use strict";ct();co();vo();Ba();v5=.1,x$=v5*v5,st=.5});function S5(e,t,o){let{reference:n,floating:r}=e,i=Oo(t),s=jl(t),l=Bl(s),d=eo(t),p=i==="y",f=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,m=n[l]/2-r[l]/2,h;switch(d){case"top":h={x:f,y:n.y-r.height};break;case"bottom":h={x:f,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:u};break;case"left":h={x:n.x-r.width,y:u};break;default:h={x:n.x,y:n.y}}let b=Go(t);return b&&(h[s]+=m*(b==="end"?1:-1)*(o&&p?-1:1)),h}async function R5(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:m=!1,padding:h=0}=dr(t,e),b=zu(h),g=l[m?u==="floating"?"reference":"floating":u],x=Hr(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(g)))==null||o?g:g.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:f,strategy:d})),y=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,R=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),w=await(i.isElement==null?void 0:i.isElement(R))&&await(i.getScale==null?void 0:i.getScale(R))||{x:1,y:1},_=Hr(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:R,strategy:d}):y);return{top:(x.top-_.top+b.top)/w.y,bottom:(_.bottom-x.bottom+b.bottom)/w.y,left:(x.left-_.left+b.left)/w.x,right:(_.right-x.right+b.right)/w.x}}async function v$(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=eo(o),l=Go(o),d=Oo(o)==="y",p=E5.has(s)?-1:1,f=i&&d?-1:1,u=dr(t,e),{mainAxis:m,crossAxis:h,alignmentAxis:b}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return l&&typeof b=="number"&&(h=l==="end"?b*-1:b),d?{x:h*f,y:m*p}:{x:m*p,y:h*f}}var w$,C5,k5,E5,T5,P5,I5,N5,A5=a(()=>{"use strict";Br();Br();w$=50,C5=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:R5},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=S5(p,n,d),m=n,h=0,b={};for(let v=0;v<i.length;v++){let g=i[v];if(!g)continue;let{name:x,fn:y}=g,{x:R,y:w,data:_,reset:C}=await y({x:f,y:u,initialPlacement:n,placement:m,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});f=R??f,u=w??u,b[x]={...b[x],..._},C&&h<w$&&(h++,typeof C=="object"&&(C.placement&&(m=C.placement),C.rects&&(p=C.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):C.rects),{x:f,y:u}=S5(p,m,d)),v=-1)}return{x:f,y:u,placement:m,strategy:r,middlewareData:b}},k5=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:m,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:v=!0,...g}=dr(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let x=eo(r),y=Oo(l),R=eo(l)===l,w=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=m||(R||!v?[Fl(l)]:Jk(l)),C=b!=="none";!m&&C&&_.push(...Qk(l,v,b,w));let k=[l,..._],T=await d.detectOverflow(t,g),P=[],O=((n=i.flip)==null?void 0:n.overflows)||[];if(f&&P.push(T[x]),u){let L=Zk(r,s,w);P.push(T[L[0]],T[L[1]])}if(O=[...O,{placement:r,overflows:P}],!P.every(L=>L<=0)){var N,U;let L=(((N=i.flip)==null?void 0:N.index)||0)+1,A=k[L];if(A&&(!(u==="alignment"?y!==Oo(A):!1)||O.every(B=>Oo(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:L,overflows:O},reset:{placement:A}};let D=(U=O.filter(X=>X.overflows[0]<=0).sort((X,B)=>X.overflows[1]-B.overflows[1])[0])==null?void 0:U.placement;if(!D)switch(h){case"bestFit":{var M;let X=(M=O.filter(B=>{if(C){let V=Oo(B.placement);return V===y||V==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(V=>V>0).reduce((V,H)=>V+H,0)]).sort((B,V)=>B[1]-V[1])[0])==null?void 0:M[0];X&&(D=X);break}case"initialPlacement":D=l;break}if(r!==D)return{reset:{placement:D}}}return{}}}},E5=new Set(["left","top"]);T5=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await v$(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},P5=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:y=>{let{x:R,y:w}=y;return{x:R,y:w}}},...p}=dr(e,t),f={x:o,y:n},u=await i.detectOverflow(t,p),m=Oo(r),h=ju(m),b=f[h],v=f[m],g=(y,R)=>Bu(R+u[y==="y"?"top":"left"],R,R-u[y==="y"?"bottom":"right"]);s&&(b=g(h,b)),l&&(v=g(m,v));let x=d.fn({...t,[h]:b,[m]:v});return{...x,data:{x:x.x-o,y:x.y-n,enabled:{[h]:s,[m]:l}}}}}},I5=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:f=!0,crossAxis:u=!0}=dr(e,t),m={x:r,y:i},h=Oo(s),b=ju(h),v=m[b],g=m[h],x=dr(p,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(o=x.mainAxis)!=null?o:0,crossAxis:(n=x.crossAxis)!=null?n:0};if(f){let _=b==="y"?"height":"width",C=l.reference[b]-l.floating[_]+y.mainAxis,k=l.reference[b]+l.reference[_]-y.mainAxis;v<C?v=C:v>k&&(v=k)}if(u){var R,w;let _=b==="y"?"width":"height",C=E5.has(eo(s)),k=l.reference[h]-l.floating[_]+(C&&((R=d.offset)==null?void 0:R[h])||0)+(C?0:y.crossAxis),T=l.reference[h]+l.reference[_]+(C?0:((w=d.offset)==null?void 0:w[h])||0)-(C?y.crossAxis:0);g<k?g=k:g>T&&(g=T)}return{[b]:v,[h]:g}}}},N5=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=dr(e,t),d=await r.detectOverflow(t,l),p=eo(o),f=Go(o),u=Oo(o)==="y",{width:m,height:h}=n.floating,b,v;p==="top"||p==="bottom"?(b=p,v=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=p,b=f==="end"?"top":"bottom");let g=h-d.top-d.bottom,x=m-d.left-d.right,y=Ei(h-d[b],g),R=Ei(m-d[v],x),w=t.middlewareData.shift,_=!w,C=y,k=R;w!=null&&w.enabled.x&&(k=x),w!=null&&w.enabled.y&&(C=g),_&&!f&&(u?k=m-2*Vn(d.left,d.right):C=h-2*Vn(d.top,d.bottom)),await s({...t,availableWidth:k,availableHeight:C});let T=await r.getDimensions(i.floating);return m!==T.width||h!==T.height?{reset:{rects:!0}}:{}}}}});function D5(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=Ti(o)!==i||Ti(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function Fy(e){return Ee(e)?e:e.contextElement}function Xa(e){let t=Fy(e);if(!Oe(t))return lr(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=D5(t),s=(i?Ti(o.width):o.width)/n,l=(i?Ti(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function L5(e){let t=Fe(e);return!Su()||!t.visualViewport?_$:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function S$(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Fe(e)}function Ds(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=Fy(e),s=lr(1);t&&(n?Ee(n)&&(s=Xa(n)):s=Xa(e));let l=S$(i,o,n)?L5(i):lr(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&n){let m=Fe(i),h=Ee(n)?Fe(n):n,b=m,v=Ru(b);for(;v&&h!==b;){let g=Xa(v),x=v.getBoundingClientRect(),y=Bt(v),R=x.left+(v.clientLeft+parseFloat(y.paddingLeft))*g.x,w=x.top+(v.clientTop+parseFloat(y.paddingTop))*g.y;d*=g.x,p*=g.y,f*=g.x,u*=g.y,d+=R,p+=w,b=Fe(v),v=Ru(b)}}return Hr({width:f,height:u,x:d,y:p})}function kf(e,t){let o=Il(e).scrollLeft;return t?t.left+o:Ds(ir(e)).left+o}function V5(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-kf(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function R$(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=ir(n),l=t?Pl(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=lr(1),f=lr(0),u=Oe(n);if((u||!i)&&((Nt(n)!=="body"||vs(s))&&(d=Il(n)),u)){let h=Ds(n);p=Xa(n),f.x=h.x+n.clientLeft,f.y=h.y+n.clientTop}let m=s&&!u&&!i?V5(s,d):lr(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+f.x+m.x,y:o.y*p.y-d.scrollTop*p.y+f.y+m.y}}function C$(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function k$(e){let t=Il(e),o=e.ownerDocument.body,n=Vn(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=Vn(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+kf(e),s=-t.scrollTop;return Bt(o).direction==="rtl"&&(i+=Vn(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function T$(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Fe(e),i=ir(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,f=0;if(s){let m=!Su()||t==="fixed";n?m||(p=-s.offsetLeft,f=-s.offsetTop):(l=s.width,d=s.height,m&&(p=s.offsetLeft,f=s.offsetTop))}if(kf(i)<=0){let m=i.ownerDocument,h=m.body,b=getComputedStyle(h),v=m.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,g=Math.abs(i.clientWidth-h.clientWidth-v),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?g/2:g;x<=E$&&(l-=x)}return{width:l,height:d,x:p,y:f}}function P$(e,t){let o=Ds(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=Xa(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function M5(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=T$(e,o,t);else if(t==="document")n=k$(ir(e));else if(Ee(t))n=P$(t,o);else{let r=L5(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Hr(n)}function I$(e,t){let o=t.get(e);if(o)return o;let n=Ri(e,[],!1).filter(l=>Ee(l)&&Nt(l)!=="body"),r=null,i=Bt(e).position==="fixed",s=i?rr(e):e;for(;Ee(s)&&!sr(s);){let l=Bt(s),d=_u(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(u=>u!==s):r=l,s=rr(s)}return t.set(e,n),n}function N$(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Pl(t)?[]:I$(t,this._c):[].concat(o),n],l=M5(t,s[0],r),d=l.top,p=l.right,f=l.bottom,u=l.left;for(let m=1;m<s.length;m++){let h=M5(t,s[m],r);d=Vn(h.top,d),p=Ei(h.right,p),f=Ei(h.bottom,f),u=Vn(h.left,u)}return{width:p-u,height:f-d,x:u,y:d}}function A$(e){let{width:t,height:o}=D5(e);return{width:t,height:o}}function M$(e,t,o){let n=Oe(t),r=ir(t),i=o==="fixed",s=Ds(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=lr(0);if((n||!i)&&((Nt(t)!=="body"||vs(r))&&(l=Il(t)),n)){let m=Ds(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!n&&r&&(d.x=kf(r));let p=r&&!n&&!i?V5(r,l):lr(0),f=s.left+l.scrollLeft-d.x-p.x,u=s.top+l.scrollTop-d.y-p.y;return{x:f,y:u,width:s.width,height:s.height}}function Vy(e){return Bt(e).position==="static"}function O5(e,t){if(!Oe(e)||Bt(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return ir(e)===o&&(o=o.ownerDocument.body),o}function F5(e,t){let o=Fe(e);if(Pl(e))return o;if(!Oe(e)){let r=rr(e);for(;r&&!sr(r);){if(Ee(r)&&!Vy(r))return r;r=rr(r)}return o}let n=O5(e,t);for(;n&&ck(n)&&Vy(n);)n=O5(n,t);return n&&sr(n)&&Vy(n)&&!_u(n)?o:n||lk(e)||o}function D$(e){return Bt(e).direction==="rtl"}function H5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function L$(e,t,o){let n=null,r,i=ir(e);function s(){var f;clearTimeout(r),(f=n)==null||f.disconnect(),n=null}function l(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let m=e.getBoundingClientRect(),{left:h,top:b,width:v,height:g}=m;if(f||t(),!v||!g)return;let x=Hl(b),y=Hl(i.clientWidth-(h+v)),R=Hl(i.clientHeight-(b+g)),w=Hl(h),C={rootMargin:-x+"px "+-y+"px "+-R+"px "+-w+"px",threshold:Vn(0,Ei(1,u))||1},k=!0;function T(P){let O=P[0].intersectionRatio;if(!H5(m,e.getBoundingClientRect()))return l();if(O!==u){if(!k)return l();O?l(!1,O):r=setTimeout(()=>{l(!1,1e-7)},1e3)}k=!1}try{n=new IntersectionObserver(T,{...C,root:i.ownerDocument})}catch{n=new IntersectionObserver(T,C)}n.observe(e)}let d=Fe(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function od(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=Fy(e),f=r||i?[...p?Ri(p):[],...t?Ri(t):[]]:[];f.forEach(x=>{r&&x.addEventListener("scroll",o),i&&x.addEventListener("resize",o)});let u=p&&l?L$(p,o,i):null,m=-1,h=null;s&&(h=new ResizeObserver(x=>{let[y]=x;y&&y.target===p&&h&&t&&(h.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var R;(R=h)==null||R.observe(t)})),o()}),p&&!d&&h.observe(p),t&&h.observe(t));let b,v=d?Ds(e):null;d&&g();function g(){let x=Ds(e);v&&!H5(v,x)&&o(),v=x,b=requestAnimationFrame(g)}return o(),()=>{var x;f.forEach(y=>{r&&y.removeEventListener("scroll",o),i&&y.removeEventListener("resize",o)}),u?.(),(x=h)==null||x.disconnect(),h=null,d&&cancelAnimationFrame(b)}}var _$,E$,O$,td,B5,j5,z5,U5,W5,Ef,Hy=a(()=>{"use strict";A5();Br();ct();_$=lr(0);E$=25;O$=async function(e){let t=this.getOffsetParent||F5,o=this.getDimensions,n=await o(e.floating);return{reference:M$(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};td={convertOffsetParentRelativeRectToViewportRelativeRect:R$,getDocumentElement:ir,getClippingRect:N$,getOffsetParent:F5,getElementRects:O$,getClientRects:C$,getDimensions:A$,getScale:Xa,isElement:Ee,isRTL:D$};B5=T5,j5=P5,z5=k5,U5=N5,W5=I5,Ef=(e,t,o)=>{let n=new Map,r=o??{},i={...td,...r.platform,_c:n};return C5(e,t,{...r,platform:i})}});function Pf(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!Pf(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!Pf(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function Y5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function $5(e,t){let o=Y5(e);return Math.round(t*o)/o}function By(e){let t=Ot.useRef(e);return Tf(()=>{t.current=e}),t}function K5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[f,u]=Ot.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[m,h]=Ot.useState(n);Pf(m,n)||h(n);let[b,v]=Ot.useState(null),[g,x]=Ot.useState(null),y=Ot.useCallback(B=>{B!==C.current&&(C.current=B,v(B))},[]),R=Ot.useCallback(B=>{B!==k.current&&(k.current=B,x(B))},[]),w=i||b,_=s||g,C=Ot.useRef(null),k=Ot.useRef(null),T=Ot.useRef(f),P=d!=null,O=By(d),N=By(r),U=By(p),M=Ot.useCallback(()=>{if(!C.current||!k.current)return;let B={placement:t,strategy:o,middleware:m};N.current&&(B.platform=N.current),Ef(C.current,k.current,B).then(V=>{let H={...V,isPositioned:U.current!==!1};L.current&&!Pf(T.current,H)&&(T.current=H,q5.flushSync(()=>{u(H)}))})},[m,t,o,N,U]);Tf(()=>{p===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[p]);let L=Ot.useRef(!1);Tf(()=>(L.current=!0,()=>{L.current=!1}),[]),Tf(()=>{if(w&&(C.current=w),_&&(k.current=_),w&&_){if(O.current)return O.current(w,_,M);M()}},[w,_,M,O,P]);let A=Ot.useMemo(()=>({reference:C,floating:k,setReference:y,setFloating:R}),[y,R]),D=Ot.useMemo(()=>({reference:w,floating:_}),[w,_]),X=Ot.useMemo(()=>{let B={position:o,left:0,top:0};if(!D.floating)return B;let V=$5(D.floating,f.x),H=$5(D.floating,f.y);return l?{...B,transform:"translate("+V+"px, "+H+"px)",...Y5(D.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:V,top:H}},[o,l,D.floating,f.x,f.y]);return Ot.useMemo(()=>({...f,update:M,refs:A,elements:D,floatingStyles:X}),[f,M,A,D,X])}var Ot,G5,q5,F$,H$,Tf,jy,zy,Uy,Wy,$y,Gy=a(()=>{"use strict";Hy();Hy();Ot=c(I(),1),G5=c(I(),1),q5=c(er(),1),F$=typeof document<"u",H$=function(){},Tf=F$?G5.useLayoutEffect:H$;jy=(e,t)=>{let o=B5(e);return{name:o.name,fn:o.fn,options:[e,t]}},zy=(e,t)=>{let o=j5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Uy=(e,t)=>({fn:W5(e).fn,options:[e,t]}),Wy=(e,t)=>{let o=z5(e);return{name:o.name,fn:o.fn,options:[e,t]}},$y=(e,t)=>{let o=U5(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var qo=a(()=>{"use strict";Gk();kE();Zu();EE();PE();IE();f5();m5();g5();b5();y5();w5();_5();Gy()});function X5({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,f]=qy.useState(0),[u,m]=qy.useState(0),h=p===0,b=As(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let g=Ke(v);if(h&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===g||y===g||de(g,l)&&!g?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:h});return Pu(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(v,g)=>{!e.select("open")&&!e.select("mounted")||(f(v),m(g))}),j(()=>{!n&&!r&&(f(0),m(0))},[n,r]),j(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,u+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,u,t]),sf(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:u}),null}var qy,Z5=a(()=>{"use strict";"use client";qy=c(I(),1);Ce();Hx();qo();Wr();un()});function Gt(e){let t=If.useContext(Yy);if(!e&&t===void 0)throw new Error(je(27));return t}var If,Yy,mr=a(()=>{"use strict";"use client";Ft();If=c(I(),1),Yy=If.createContext(void 0)});var Za,Ky=a(()=>{"use strict";Ga();Za=class extends pn{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function Q5(){let e=new ur;return new Za(Object.freeze(e2(void 0,e)),Object.freeze(t2(e)),J5)}function e2(e,t,o,n=!1){return{...gf(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function t2(e){return{popupRef:Nf.createRef(),backdropRef:Nf.createRef(),internalBackdropRef:Nf.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Nf,J5,Af,Xy=a(()=>{"use strict";Nf=c(I(),1);Ga();Ky();un();J5={...hf,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Af=class extends pn{constructor(t,o,n){let r=new ur,i=e2(t,r,o,n);super(i,t2(r),J5)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(fy(this.state,t,o.trigger)))}}});function n2(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:f,triggerId:u,defaultTriggerId:m=null}=t,h=e==="drawer",b=e==="alert-dialog",v=b?!0:d,g=b||l,x=b?"alertdialog":"dialog",y=Gt(!0),R=y!=null,w={modal:v,disablePointerDismissal:g,nested:R,role:x},_=ef((N,U)=>new Af({open:r,openProp:n,activeTriggerId:m,triggerIdProp:u,...w},N,U),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",u),_.useSyncedValues(w),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let C=_.useState("open"),k=_.useState("mounted"),T=_.useState("payload");FE(_,C),nf(_);let{forceUnmount:P}=rf(C,_);o2.useImperativeHandle(p,()=>({unmount:P,close:()=>_.setOpen(!1,ue(te.imperativeAction))}),[P,_]);let O=C||k||f!=null;return(0,nd.jsxs)(Yy.Provider,{value:_,children:[f&&(0,nd.jsx)(tf,{handle:f,store:_}),O&&(0,nd.jsx)(X5,{store:_,parentContext:y?.context,isDrawer:h}),typeof o=="function"?o({payload:T}):o]})}var o2,nd,r2=a(()=>{"use strict";"use client";o2=c(I(),1);Z5();mr();Xy();ut();ft();un();nd=c(S(),1)});var i2,s2,a2=a(()=>{"use strict";"use client";i2=c(I(),1);mr();Me();fe();s2=i2.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Gt(),p=d.useState("open"),f=d.useState("nested"),u=d.useState("mounted"),m=d.useState("transitionStatus");return se("div",t,{state:{open:p,transitionStatus:m},ref:[d.context.backdropRef,o],stateAttributesMapping:Da,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!f})})});var c2,l2,d2=a(()=>{"use strict";"use client";c2=c(I(),1);mr();Me();Nl();ut();ft();l2=c2.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Gt(),f=p.useState("open"),{getButtonProps:u,buttonRef:m}=Wo({disabled:s,native:l}),h={disabled:s};function b(v){f&&p.setOpen(!1,ue(te.closePress,v.nativeEvent))}return se("button",t,{state:h,ref:[o,m],props:[{onClick:b},d,u]})})});var p2,u2,f2=a(()=>{"use strict";"use client";p2=c(I(),1);mr();Me();Ao();u2=p2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),se("p",t,{ref:o,props:[{id:p},l]})})});function Of(){let e=Mf.useContext(Zy);if(e===void 0)throw new Error(je(26));return e}var Mf,Zy,Df=a(()=>{"use strict";"use client";Ft();Mf=c(I(),1),Zy=Mf.createContext(void 0)});function B$(e){return Oe(e)&&e.tagName==="INPUT"}function Qy(e){return!!(B$(e)&&e.selectionStart!=null||Oe(e)&&e.tagName==="TEXTAREA")}function ew(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=m2(e,t,"left"),p=Lf(e),f=Lf(t);o==="ltr"&&(d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-f.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-f.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=m2(e,t,"top"),p=Lf(e),f=Lf(t);d-f.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-f.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function m2(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function Lf(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Vf,Ff,Hf,Bf,jf,zf,Ja,Jy,g2,rd=a(()=>{"use strict";ct();Wr();Vf="ArrowUp",Ff="ArrowDown",Hf="ArrowLeft",Bf="ArrowRight",jf="Home",zf="End",Ja=new Set([Vf,Ff,Hf,Bf,jf,zf]),Jy="Shift",g2=[Jy,"Control","Alt","Meta"]});var h2,Uf=a(()=>{"use strict";h2="--nested-dialogs"});var rpe,ipe,spe,ape,b2,Wf=a(()=>{"use strict";fe();rpe=E.open,ipe=E.closed,spe=E.startingStyle,ape=E.endingStyle,b2="data-nested-dialog-open"});var $f,nw=a(()=>{"use strict";It();fe();Wf();$f={...Dn,...No,nestedDialogOpen(e){return e?{[b2]:""}:null}}});var x2,y2,w2,v2=a(()=>{"use strict";"use client";x2=c(I(),1);qo();mr();Me();Df();_i();rd();un();Uf();nw();y2=c(S(),1),w2=x2.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Gt(),f=p.useState("descriptionElementId"),u=p.useState("disablePointerDismissal"),m=p.useState("floatingRootContext"),h=p.useState("popupProps"),b=p.useState("modal"),v=p.useState("mounted"),g=p.useState("nested"),x=p.useState("nestedOpenDialogCount"),y=p.useState("open"),R=p.useState("openMethod"),w=p.useState("titleElementId"),_=p.useState("transitionStatus"),C=p.useState("role"),k=m.useState("floatingId");Of(),Io({open:y,ref:p.context.popupRef,onComplete(){y&&p.context.onOpenChangeComplete?.(!0)}});let T=l===void 0?LE(p.context.popupRef):l,P=x>0,O=p.useStateSetter("popupElement"),U=se("div",t,{state:{open:y,nested:g,transitionStatus:_,nestedDialogOpen:P},props:[h,{id:k,"aria-labelledby":w,"aria-describedby":f,role:C,...Ua,hidden:!v,onKeyDown(M){Ja.has(M.key)&&M.stopPropagation()},style:{[h2]:x}},d],ref:[o,p.context.popupRef,O],stateAttributesMapping:$f});return(0,y2.jsx)(Yl,{context:m,openInteractionType:R,disabled:!v,closeOnFocusOut:!u,initialFocus:T,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:U})})});function Qa(e){return ka(19)?e:e?"true":void 0}var Gf=a(()=>{"use strict";su()});var _2,S2,qf,rw=a(()=>{"use strict";_2=c(I(),1),S2=c(S(),1),qf=_2.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,S2.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var R2,id,C2,k2=a(()=>{"use strict";"use client";R2=c(I(),1);Gf();qo();mr();Df();rw();id=c(S(),1),C2=R2.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Gt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,id.jsx)(Zy.Provider,{value:n,children:(0,id.jsxs)(Gl,{ref:o,...r,children:[s&&l===!0&&(0,id.jsx)(qf,{ref:i.context.internalBackdropRef,inert:Qa(!d)}),t.children]})}):null})});var E2,T2,P2=a(()=>{"use strict";"use client";E2=c(I(),1);mr();Me();Ao();T2=E2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("titleElementId",p),se("h2",t,{ref:o,props:[{id:p},l]})})});function I2(e){let t=sd.useRef(""),o=sd.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:sd.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var sd,N2=a(()=>{"use strict";"use client";sd=c(I(),1)});function gr(e,t){let o=A2.useRef(e),n=q(t);j(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var A2,ec=a(()=>{"use strict";"use client";A2=c(I(),1);Ce();Ge()});function iw(e,t){let o=q((i,s)=>{(typeof e=="function"?e():e)||t(s||(Qe.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=I2(o);return ad.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function M2(e){let[t,o]=ad.useState(null),n=iw(e,o);return gr(e,r=>{r&&!e&&o(null)}),ad.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var ad,sw=a(()=>{"use strict";"use client";ad=c(I(),1);Ge();N2();an();ec()});var O2,D2,L2=a(()=>{"use strict";"use client";Ft();O2=c(I(),1);$a();mr();ku();Me();fe();Ps();un();Ao();qo();sw();D2=lf(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:f,...u}=t,m=Gt(!0),b=bf(f)??m;if(!b)throw new Error(je(79));let v=at(d),g=b.useState("floatingRootContext"),x=b.useState("isOpenedByTrigger",v),y=b.useState("triggerPopupId",v),R=O2.useRef(null),{registerTrigger:w,isMountedByThisTrigger:_}=of(v,R,b,{payload:p}),{getButtonProps:C,buttonRef:k}=Wo({disabled:s,native:l}),T=Xl(g),P=iw(()=>b.select("open"),U=>{b.set("openMethod",U)}),O={disabled:s,open:x},N=b.useState("triggerProps",_);return se("button",t,{state:O,ref:[k,o,w,R],props:[T.reference,N,P,{[Ku]:"",id:v,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},u,C],stateAttributesMapping:Oa})})});var V2,F2,H2=a(()=>{"use strict";"use client";V2=c(I(),1);Me();mr();Df();nw();F2=V2.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=Of(),p=Gt(),f=p.useState("open"),u=p.useState("nested"),m=p.useState("transitionStatus"),h=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),v=p.useStateSetter("viewportElement"),g=h>0;return se("div",t,{enabled:d||b,state:{open:f,nested:u,transitionStatus:m,nestedDialogOpen:g},ref:[o,v],stateAttributesMapping:$f,props:[{role:"presentation",hidden:!b,style:{pointerEvents:f?void 0:"none"},children:s},l]})})});function B2(){return new cd}var cd,j2=a(()=>{"use strict";Xy();ut();ft();Ju();cd=class extends za{constructor(){super(Q5(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ue(te.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var z2=a(()=>{"use strict"});var pue,uue,fue,mue,aw=a(()=>{"use strict";fe();pue=E.open,uue=E.closed,fue=E.startingStyle,mue=E.endingStyle});var Yf=a(()=>{"use strict"});var hue,W2=a(()=>{"use strict";fe();hue=Ne.popupOpen});var xue,yue,wue,vue,lw=a(()=>{"use strict";fe();xue=E.open,yue=E.closed,wue=E.startingStyle,vue=E.endingStyle});var G2=a(()=>{"use strict";z2();aw();Yf();Uf();Wf();W2();lw()});function Y2(e){let t=q2.useRef(!0);t.current&&(t.current=!1,e())}var q2,K2=a(()=>{"use strict";"use client";q2=c(I(),1)});function X2(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var Z2=a(()=>{"use strict"});function $r(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function J2(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!X2(e,t,(n,r)=>$r(n,r,o)):e!==t}function dw(e,t,o){return e?e.some(n=>n===void 0?!1:$r(t,n,o)):!1}function ld(e,t,o){return e?e.findIndex(n=>n===void 0?!1:$r(n,t,o)):-1}function U$(e,t){if(t!==pw)return n=>dw(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function uw(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(U$(t,o)):ld(e,t,o);return r===-1?null:r}function Q2(e,t,o,n,r,i){return dw(n,t,r)?i!=null&&e>i&&dw(n,o[i],r)?i:e:e===i?uw(o,n,r,!0):i}function eT(e,t,o){return e.filter(n=>!$r(t,n,o))}var pw,dd=a(()=>{"use strict";Z2();pw=(e,t)=>Object.is(e,t)});function Kf(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var tT=a(()=>{"use strict"});function W$(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function rT(e){return W$(e?.[0])}function $$(e){return rT(e)?e.flatMap(t=>t.items):e}function iT(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(rT(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function fw(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Kf(e)}function Mi(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Kf(e.value):Kf(e)}function mw(e,t,o){function n(){return fw(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=$$(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function sT(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,nT.jsx)(oT.Fragment,{children:mw(r,t,o)},i)),n),[])}var oT,nT,Xf=a(()=>{"use strict";"use client";oT=c(I(),1);tT();nT=c(S(),1)});var aT,cT,gw=a(()=>{"use strict";aT="data-valid",cT="data-invalid"});var Ls,G$,dT,Dt,Yo=a(()=>{"use strict";gw();Ls={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},G$={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},dT={disabled:!1,...G$},Dt={valid(e){return e===null?null:e?{[aT]:""}:{[cT]:""}}}});function lt(e=!0){let t=Zf.useContext(hw);if(t.setValidityData===Le&&!e)throw new Error(je(28));return t}var Zf,q$,hw,So=a(()=>{"use strict";"use client";Ft();Zf=c(I(),1);bt();Ia();Yo();q$={invalid:void 0,name:void 0,validityData:{state:Ls,errors:[],error:"",value:"",initialValue:null},setValidityData:Le,disabled:void 0,setTouched:Le,setDirty:Le,setFilled:Le,setFocused:Le,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:dT,registerFieldControl:Le,validation:{getValidationProps:(e,t=Ve)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Le,getInputControl:()=>null,commit:async()=>{},change:Le}},hw=Zf.createContext(q$)});function Oi(e,t,o,n,r=!0,i){let{registerFieldControl:s}=lt(),l=Ye(()=>Symbol());j(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),j(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var pd=a(()=>{"use strict";"use client";Ce();ao();So()});function fo(){return Jf.useContext(Y$)}var Jf,Y$,Gr=a(()=>{"use strict";"use client";Jf=c(I(),1);Ia();Y$=Jf.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Le,validationMode:"onSubmit",submitCountRef:{current:0}})});function _t(){return Qf.useContext(bw)}var Qf,bw,fn=a(()=>{"use strict";"use client";Qf=c(I(),1);Ia();bw=Qf.createContext({controlId:void 0,registerControlId:Le,resetControlId:Le,labelId:void 0,setLabelId:Le,messageIds:[],setMessageIds:Le,getDescriptionProps:e=>e})});function Di(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=_t(),s=at(),l=Ye(()=>Symbol()),d=xw.useRef(!1),p=xw.useRef(!1),f=q(()=>{!d.current||r===Le||(d.current=!1,r(l.current,void 0))});return j(()=>{if(!o||r===Le){f();return}let u;if(t!==void 0)p.current=!0,u=t;else if(p.current)u=s;else{i();return}if(u===void 0){f();return}d.current=!0,r(l.current,u)},[t,o,r,i,s,l,f]),j(()=>f,[f]),(o?n:void 0)??t??s}var xw,ud=a(()=>{"use strict";"use client";xw=c(I(),1);Ce();Ge();ao();Ia();Ao();fn()});function hr(){return em.useContext(yw)?.direction??"ltr"}var em,yw,tc=a(()=>{"use strict";"use client";em=c(I(),1),yw=em.createContext(void 0)});var Que,efe,ww=a(()=>{"use strict";fe();Que=Ne.popupOpen,efe=Ne.pressed});function oc(e,t,o){let{setFocused:n,focusOwnerRef:r}=lt(),i=q(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var tm=a(()=>{"use strict";"use client";Ce();Ge();So()});function uT(e,t){let o=K$(t);return e.clientX>=o.left-om&&e.clientX<=o.right+om&&e.clientY>=o.top-om&&e.clientY<=o.bottom+om}function K$(e){let t=e.getBoundingClientRect(),o=Fe(e);if(Qe.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,f=Math.max(t.width,s,d),u=Math.max(t.height,l,p),m=f-t.width,h=u-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-h/2,bottom:t.bottom+h/2}}var om,fT=a(()=>{"use strict";jt();an();om=5});function mT(e){return e==null?void 0:`${e}-label`}function gT(e,t){return e??t}var vw=a(()=>{"use strict";"use client"});function hT(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,f]=mn.useState(null),u=mn.useRef(null),m=dn(o),h=mn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=K5({...e,elements:{...h,...p&&{reference:p}}}),v=mn.useCallback(R=>{let w=Ee(R)?{getBoundingClientRect:()=>R.getBoundingClientRect(),getClientRects:()=>R.getClientRects(),contextElement:R}:R;f(w),b.refs.setReference(w)},[b.refs]),g=mn.useMemo(()=>({...b.refs,setPositionReference:v,domReference:u}),[b.refs,v]),x=mn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),y=mn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:g,elements:x,nodeId:t,rootStore:n}),[b,g,x,t,n,l,d]);return j(()=>{s&&(u.current=s)},[s]),j(()=>{n.context.dataRef.current.floatingContext=y;let R=m?.nodesRef.current.find(w=>w.id===t);R&&(R.context=y)}),mn.useMemo(()=>({...b,context:y,refs:g,elements:x,rootStore:n}),[b,g,x,y,n])}var mn,bT=a(()=>{"use strict";"use client";mn=c(I(),1);Ce();Gy();ct();Ur()});var X$,xT,yT=a(()=>{"use strict";Br();X$=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:f=0}=dr(e,t)||{};if(p==null)return{};let u=zu(f),m={x:o,y:n},h=jl(r),b=Bl(h),v=await s.getDimensions(p),g=h==="y",x=g?"top":"left",y=g?"bottom":"right",R=g?"clientHeight":"clientWidth",w=i.reference[b]+i.reference[h]-m[h]-i.floating[b],_=m[h]-i.reference[h],C=l.floating[R]||i.floating[b],k=w/2-_/2,T=C/2-v[b]/2-1,P=Math.min(u[x],T),O=Math.min(u[y],T),N=P,U=C-v[b]-O,M=C/2-v[b]/2+k,L=Bu(N,M,U),A=!d.arrow&&Go(r)!=null&&M!==L&&i.reference[b]/2-(M<N?P:O)-v[b]/2<0,D=A?M<N?M-N:M-U:0;return{[h]:m[h]+D,data:{[h]:L,centerOffset:M-L-D,...A&&{alignmentOffset:D}},reset:A}}}),xT=(e,t)=>{let{name:o,fn:n}=X$(e);return{name:o,fn:n,options:[e,t]}}});var wT,vT=a(()=>{"use strict";wT={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var nc,_w=a(()=>{"use strict";nc={sideX:"left",sideY:"top"}});var nm,rm,_T,ST,RT,CT,kT,Sw=a(()=>{"use strict";nm="--available-width",rm="--available-height",_T="--anchor-width",ST="--anchor-height",RT="--transform-origin",CT="--positioner-width",kT="--positioner-height"});function AT(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function IT(e,t,o){let{rects:n,placement:r}=e;return{side:AT(t,eo(r),o),align:Go(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function im(e){return Z$(e,hT)}function Z$(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:m=!1,inline:h,keepMounted:b=!1,floatingRootContext:v,mounted:g,collisionAvoidance:x,shift:y,nodeId:R,adaptiveOrigin:w,lazyFlip:_=!1,externalTree:C}=e,k=x.side||"flip",T=x.align||"flip",P=x.fallbackAxisSide||"end",O=y?.crossAxis??!1,N=y?.rootBoundary,U=typeof o=="function"?o:void 0,M=q(U),L=U?M:o,A=Je(o),D=Je(g),B=hr()==="rtl",[V,H]=Ko.useState(null);!g&&V!==null&&H(null);let Y=_==="placement",$=V?eo(V):null,Q=V&&Y?Go(V)||"center":null,F=$||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],W=Q||s,Z=W==="center"?F:`${F}-${W}`,K=p;typeof K=="number"?K={top:K,right:K,bottom:K,left:K}:K&&(K={top:K.top||0,right:K.right||0,bottom:K.bottom||0,left:K.left||0});let me=1,oe=r==="bottom"?me:0,be=r==="top"?me:0,ve=r==="right"?me:0,ce=r==="left"?me:0,xe={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:K},ee=Ko.useRef(null),ge=Je(i),ae=Je(l),Re=typeof i!="function"?i:0,Xe=typeof l!="function"?l:0,le=[];h&&le.push(h),le.push(jy(We=>{let io=IT(We,r,B),xo=typeof ge.current=="function"?ge.current(io):ge.current,Jt=typeof ae.current=="function"?ae.current(io):ae.current;return{mainAxis:xo,crossAxis:Jt,alignmentAxis:Jt}},[Re,Xe,B,r]));let Ae=T==="none"&&k!=="shift",re=!Ae&&(f||O||k==="shift"),Ie=k==="none"?null:Wy({...xe,padding:{top:K.top+me+oe,right:K.right+me+ce,bottom:K.bottom+me+be,left:K.left+me+ve},mainAxis:!O&&k==="flip",crossAxis:T==="flip"?"alignment":!1,fallbackAxisSideDirection:P}),it=Ae?null:zy({...xe,rootBoundary:N,mainAxis:T!=="none",crossAxis:re,limiter:f||O?void 0:Uy(We=>{if(!ee.current)return{};let{width:io,height:xo}=ee.current.getBoundingClientRect(),Jt=Oo(eo(We.placement)),Qn=Jt==="y"?io:xo,To=Jt==="y"?K.left+K.right:K.top+K.bottom;return{offset:Qn/2+To/2}})},[xe,f,O,N,K,T]);k==="shift"||T==="shift"||W==="center"?le.push(it,Ie):le.push(Ie,it),le.push($y({...xe,apply({elements:{floating:We},availableWidth:io,availableHeight:xo,rects:Jt}){if(!D.current)return;let Qn=We.style;Qn.setProperty(TT,`${io}px`),Qn.setProperty(PT,`${xo}px`);let To=Fe(We).devicePixelRatio||1,{x:Sa,y:He,width:yt,height:so}=Jt.reference,Nn=(Math.round((Sa+yt)*To)-Math.round(Sa*To))/To,An=(Math.round((He+so)*To)-Math.round(He*To))/To;Qn.setProperty(_T,`${Nn}px`),Qn.setProperty(ST,`${An}px`)}}),xT(We=>({element:ee.current||_e(We.elements.floating).createElement("div"),padding:ee.current?u:0}),[u]),{name:"transformOrigin",fn(We){let{elements:{floating:io},middlewareData:xo,placement:Jt,platform:Qn,rects:To,y:Sa}=We,He=eo(Jt),yt=Go(Jt),so=Oo(He)==="y",Nn=ee.current,An=typeof i=="function"?i(IT(We,r,B)):i,yi;if(!Nn&&yt&&Math.abs(so?xo.shift?.x||0:xo.shift?.y||0)<=1)yi=yt==="start"===(so&&Qn.isRTL?.(io)===!0)?"100%":"0%";else{let wl=so?xo.arrow?.x||0:xo.arrow?.y||0,ex=so?Nn?.clientWidth||0:Nn?.clientHeight||0;yi=`${wl+ex/2}px`}let Ra=He==="top"||He==="left"?`calc(100% + ${An}px)`:`${-An}px`;return re&&so&&Math.abs(xo.shift?.y||0)>An&&(Ra=`${To.reference.y+To.reference.height/2-Sa}px`),io.style.setProperty(RT,so?`${yi} ${Ra}`:`${Ra} ${yi}`),{}}},wT,w),j(()=>{!g&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[g,v]);let pt=Ko.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:z,elements:J,x:Te,y:ie,middlewareData:pe,update:Pt,placement:ht,context:tt,isPositioned:Vt,floatingStyles:jo}=t({rootContext:v,open:b?g:void 0,placement:Z,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...We)=>od(...We,pt),nodeId:R,externalTree:C}),{sideX:xi,sideY:Dr}=pe.adaptiveOrigin||nc,zo=Vt?n:"fixed",Pn=Ko.useMemo(()=>{let We;return Vt?w?We={position:zo,[xi]:Te,[Dr]:ie}:We={...jo,position:zo}:We={position:zo,top:0,left:0},We[TT]="100vw",We[PT]="100vh",Vt||(We.opacity=0),We},[w,zo,xi,Te,Dr,ie,jo,Vt]),on=Ko.useRef(null);j(()=>{if(!g)return;let We=A.current,io=typeof We=="function"?We():We,Jt=(NT(io)?io.current:io)||null||null;Jt!==on.current&&(z.setPositionReference(Jt),on.current=Jt)},[g,z,L,A]),Ko.useEffect(()=>{if(!g)return;let We=A.current;typeof We!="function"&&NT(We)&&We.current!==on.current&&(z.setPositionReference(We.current),on.current=We.current)},[g,z,L,A]),Ko.useEffect(()=>{if(b&&g&&J.reference&&J.floating)return od(J.reference,J.floating,Pt,pt)},[b,g,J,Pt,pt]);let In=eo(ht),Mt=AT(r,In,B),nn=Go(ht)||"center",Zn=!!pe.hide?.referenceHidden;j(()=>{_&&g&&Vt&&(In!==F||Y&&nn!==W)&&H(ht)},[_,Y,g,Vt,ht,In,nn,F,W]);let Jn=Ko.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),ms=pe.arrow?.centerOffset!==0;return Ko.useMemo(()=>({positionerStyles:Pn,arrowStyles:Jn,arrowRef:ee,arrowUncentered:ms,side:Mt,align:nn,physicalSide:In,anchorHidden:Zn,refs:z,context:tt,isPositioned:Vt,update:Pt}),[Pn,Jn,ee,ms,Mt,nn,In,Zn,z,tt,Vt,Pt])}function NT(e){return e!=null&&"current"in e}var Ko,TT,PT,Rw=a(()=>{"use strict";"use client";Ko=c(I(),1);Br();jt();Ce();Ci();Ge();qo();bT();tc();yT();vT();_w();Sw();TT=nm,PT=rm});function rc(e){return e==="starting"?gE:Ve}var sm=a(()=>{"use strict";bt();Ps()});function am(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),se("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},rc(n),r],stateAttributesMapping:Dn})}var Cw=a(()=>{"use strict";"use client";fe();Me();sm()});function OT(e,t,o,n){let[r,i]=MT.useState(!1);j(()=>{if(!e||!t||o==null){i(!1);return}let s=_e(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-J$)},[e,t,o]),Pu(e&&(!t||r),n)}var MT,J$,DT=a(()=>{"use strict";"use client";MT=c(I(),1);jt();Hx();Ce();J$=20});var LT,VT,FT=a(()=>{"use strict";"use client";LT=c(I(),1);Me();VT=LT.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return se("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var HT=a(()=>{"use strict"});var Wfe,$fe,BT=a(()=>{"use strict";fe();Wfe=Ne.popupOpen,$fe=Ne.pressed});var jT=a(()=>{"use strict"});var qfe,Yfe,Kfe,kw=a(()=>{"use strict";fe();qfe=Ne.popupOpen,Yfe=E.startingStyle,Kfe=E.endingStyle});var zT=a(()=>{"use strict";kw()});var Jfe,Qfe,eme,tme,Ew=a(()=>{"use strict";fe();Jfe=E.open,Qfe=E.closed,eme=E.startingStyle,tme=E.endingStyle});var Tw=a(()=>{"use strict"});var nme,rme,ime,sme,ame,Pw=a(()=>{"use strict";fe();nme=E.open,rme=E.closed,ime=E.anchorHidden,sme=E.side,ame=E.align});var lme,dme,pme,ume,fme,mme,gme,Iw=a(()=>{"use strict";fe();lme=E.open,dme=E.closed,pme=E.startingStyle,ume=E.endingStyle,fme=E.side,mme=E.align,gme=E.anchorHidden});var bme,xme,yme,wme,Nw=a(()=>{"use strict";fe();bme=E.open,xme=E.closed,yme=E.side,wme=E.align});var YT=a(()=>{"use strict"});var KT=a(()=>{"use strict"});var Li=a(()=>{"use strict"});var XT=a(()=>{"use strict";HT();BT();ww();jT();zT();Ew();Tw();Pw();Iw();Nw();KT();Li()});var ZT,Aw,JT=a(()=>{"use strict";"use client";ZT=c(I(),1);ku();Me();Aw=ZT.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:f,buttonRef:u}=Wo({disabled:i,focusableWhenDisabled:s,native:l});return se("button",t,{state:{disabled:i},ref:[o,u],props:[p,f]})})});var QT=a(()=>{"use strict"});var Mw=a(()=>{"use strict";JT();QT()});var eP=a(()=>{"use strict"});function lm(){return cm.useContext(Ow)}var cm,Ow,dm=a(()=>{"use strict";"use client";cm=c(I(),1),Ow=cm.createContext({disabled:!1})});function oP(e,t,o,n=!0,r,i){let[s,l]=tP.useState(),d=at(r?`${r}-label`:void 0),p=!!i?.trim(),u=e??(p?void 0:t)??s;return j(()=>{let m=e||t||p||!n?void 0:cG(o.current,d);s!==m&&l(m)}),u}function cG(e,t){let o=lG(e);if(o)return!o.id&&t&&(o.id=t),o.id||void 0}function lG(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let o=e.id;if(o){let r=e.nextElementSibling;if(r&&r.htmlFor===o)return r}let n=e.labels;return n&&n[0]}var tP,nP=a(()=>{"use strict";"use client";tP=c(I(),1);Ce();Ao()});var rP=a(()=>{"use strict"});var Ame,Mme,iP=a(()=>{"use strict";It();Ame=Pe.startingStyle,Mme=Pe.endingStyle});var sP=a(()=>{"use strict";rP();eP();iP()});function Fs(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var pm=a(()=>{"use strict"});function Vw(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function aP(e,t){let o=null;for(let n of e.keys())if(Vw(n,t)){if(!n.validity.valid)return n;o??=n}return o}function cP(e){return{...Ls,valid:!e,customError:e}}function Lw(e){return e&&e.validationMessage?[e.validationMessage]:[]}function lP(e){let{elementRef:t,formRef:o}=fo(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:m}=e,{controlId:h,getDescriptionProps:b}=_t(),v=nt(),g=qr.useRef(null),x=Ye(()=>new Map).current,y=qr.useRef(0),R=qr.useRef(null),w=qr.useCallback((P,O)=>(x.set(P,O),()=>{x.delete(P)}),[x]),_=q(()=>{let P=aP(x,t.current);return P&&x.get(P)?.controlRef.current||null}),C=q(async(P,O=!1)=>{y.current+=1;let N=y.current;function U(F,W=l){let Z=m.current??h;if(Z==null)return;let K=o.current.fields.get(Z);if(!K)return;let me=Fs(F,W);o.current.fields.set(Z,{...K,validityData:me})}function M(F,W){let Z=F.valid===!1?W:[];return{value:P,state:F,error:Z[0]??"",errors:Z,initialValue:i.initialValue}}function L(F,W){let Z=F.validity.customError?F.validationMessage:"",K=W.replace(/\r\n?/g,`
`);F.setCustomValidity(K),R.current=[F,K,Z]}function A(){let F=R.current;R.current=null,F&&(!F[0].willValidate||F[0].validationMessage===F[1])&&F[0].setCustomValidity(F[2])}function D(F,W,Z){let K=M(F,W);U(K,Z),n(K)}function X(F){let W=Dw.reduce((K,me)=>(K[me]=F.validity[me],K),{}),Z=!1;for(let K of Dw)if(K!=="valid"){if(K==="valueMissing"&&W[K])Z=!0;else if(W[K])return W}return Z&&!d.current&&(W.valid=!0,W.valueMissing=!1),W}function B(){return x.size>0?aP(x,t.current):g.current}let V=B();function H(){return V=B(),V?.willValidate?X(V):cP(!1)}if(O){if(p.valid!==!1||!V)return;if(!V.validity.valueMissing){A();let F=B(),W=F?.validity.customError?Lw(F):[];D(cP(W.length>0),W,!1);return}for(let F of Dw)if(F!=="valid"&&F!=="valueMissing"&&F!=="customError"&&V.validity[F])return}v.clear(),A();let Y=H(),$=Lw(V),Q=f();if($.length===0||Q){let F=Array.from(o.current.fields.values()).reduce((K,me)=>(me.name&&(K[me.name]=me.getValue()),K),{}),W=r(P,F),Z;if(typeof W=="object"&&W!==null&&"then"in W){if(Y.valid===!1?D(Y,$):(u==="onSubmit"||!i.state.customError)&&(Y.valid=null,D(Y,$)),Z=await W,N!==y.current)return;Y=H()}else Z=W;$=Z?[].concat(Z).filter(Boolean):[],$.length>0?(Y.valid=!1,Y.customError=!0,V?.willValidate&&L(V,$.join(`
`))):$=Lw(V)}D(Y,$)}),k=q((P,O=!1)=>{if(v.clear(),y.current+=1,O)return;let N=f();N&&P!==""&&s?v.start(s,()=>{C(P)}):C(P,!N)}),T=qr.useCallback((P,O={})=>ot(b(O),p.valid===!1&&!p.disabled&&!P?{"aria-invalid":!0}:Ve),[b,p.disabled,p.valid]);return qr.useMemo(()=>({getValidationProps:T,inputRef:g,registeredInputs:x,registerInput:w,getInputControl:_,commit:C,change:k}),[T,x,w,_,C,k])}var qr,Dw,Fw=a(()=>{"use strict";"use client";qr=c(I(),1);bt();co();Ge();ao();fn();wi();Yo();Gr();pm();Dw=Object.keys(Ls)});var dP=a(()=>{"use strict"});var pP=a(()=>{"use strict";dP()});var uP=a(()=>{"use strict"});var fP=a(()=>{"use strict"});var Yme,Kme,mP=a(()=>{"use strict";It();Yme=Pe.startingStyle,Kme=Pe.endingStyle});var gP=a(()=>{"use strict";fP();mP();sk();uP();ik()});function hP(e,t){let o=at(e);return j(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var bP=a(()=>{"use strict";"use client";Ce();Ao()});function um(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=_t(),d=q(h=>{l(h),r?.(h)}),p=hP(t,d),f=s??o;function u(h){if(i){i(h,f);return}if(!f)return;let b=hG(h.currentTarget,f);Oe(b)&&bG(b)}function m(h){let b=Ke(h.nativeEvent);On(b,"button,input,select,textarea")||(!h.defaultPrevented&&h.detail>1&&h.preventDefault(),!n&&u(h))}return n?{id:p,htmlFor:f,onMouseDown:m}:{id:p,onClick:m,onPointerDown(h){h.preventDefault()}}}function hG(e,t){let o=e.getRootNode();for(;Uo(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return _e(e).getElementById(t)}function bG(e){e.focus({focusVisible:!0})}var Hw=a(()=>{"use strict";"use client";ct();jt();Ge();Wr();bP();fn()});var ic,xP,yP=a(()=>{"use strict";"use client";ic=c(I(),1);Pa();_i();Me();It();xP=ic.memo(ic.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=ic.useRef(null),{transitionStatus:f,setMounted:u}=or(l),h=se("span",t,{ref:[o,p],state:{selected:l,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:No});return Io({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||u(!1)}}),h}))});var wP=a(()=>{"use strict"});var vP=a(()=>{"use strict"});var fge,mge,_P=a(()=>{"use strict";fe();fge=Ne.popupOpen,mge=Ne.pressed});var hge,bge,SP=a(()=>{"use strict";It();hge=Pe.startingStyle,bge=Pe.endingStyle});var RP=a(()=>{"use strict";wP();ww();vP();_P();Ew();Tw();Pw();Iw();Nw();YT();SP();kw();Li()});var Bw=a(()=>{"use strict"});function kP(e){let t=fm.useContext(_G);if(t===void 0&&!e)throw new Error(je(69));return t}var fm,_G,EP=a(()=>{"use strict";"use client";Ft();fm=c(I(),1),_G=fm.createContext(void 0)});function mm(e){let[t,o]=TP.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var TP,jw=a(()=>{"use strict";"use client";TP=c(I(),1)});function zw(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(Ti(o)!==i||Ti(n)!==s)&&(o=i,n=s),{width:o,height:n}}var PP=a(()=>{"use strict";Br();ct()});var fd,md,Uw=a(()=>{"use strict";fd="--popup-width",md="--popup-height"});function AP(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=Ta(t,!0),f=yo(),u=bm.useRef(null),m=q(i),h=q(s),b=bm.useMemo(()=>SG(l,d),[l,d]);j(()=>{if(!r){u.current=null;return}if(!t||!o)return;let v=NP(t,b);Ww(t,"auto");let g=hm(t,"position","static"),x=hm(t,"transform","none"),y=hm(t,"scale","1"),R=NP(o,{[nm]:"max-content",[rm]:"max-content"});function w(){g(),x(),R(),y()}if(m?.(),u.current===null){gm(o,"max-content");let T=zw(t);return u.current=T,gm(o,T),w(),h?.(null,T),v}gm(o,"max-content");let _=u.current,C=zw(t);u.current=C,Ww(t,_),w(),h?.(_,C),gm(o,C);let k=new AbortController;return f.request(()=>{Ww(t,C),p(()=>{t.style.setProperty(fd,"auto"),t.style.setProperty(md,"auto")},k.signal)}),()=>{k.abort(),f.cancel(),v()}},[n,t,o,p,f,r,m,h,b])}function SG(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Ve:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function hm(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function NP(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(hm(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Le}function Ww(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(fd,o),e.style.setProperty(md,n)}function gm(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(CT,o),e.style.setProperty(kT,n)}var bm,MP=a(()=>{"use strict";"use client";bm=c(I(),1);tr();Ce();Ge();bt();fu();PP();Uw();Sw()});var OP,DP,xm,LP=a(()=>{"use strict";"use client";OP=c(I(),1);tc();DP=c(S(),1),xm=function(t){let{direction:o="ltr"}=t,n=OP.useMemo(()=>({direction:o}),[o]);return(0,DP.jsx)(yw.Provider,{value:n,children:t.children})}});var VP=a(()=>{"use strict";LP();tc()});var ym=a(()=>{"use strict";VP()});var FP,HP=a(()=>{"use strict";jt();Br();_w();FP={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=Fe(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:nc};let u=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let y=_e(r);m={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(m=await i.getDimensions(u));let h=eo(l),b=t,v=o;h==="left"&&(b=m.width-(t+n.width)),h==="top"&&(v=m.height-(o+n.height));let g=h==="left"?"right":nc.sideX,x=h==="top"?"bottom":nc.sideY;return{x:b,y:v,data:{sideX:g,sideY:x}}}}});var BP,jP=a(()=>{"use strict";BP="data-activation-direction"});function $P(e){let{store:t,side:o,children:n}=e,r=hr(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),m=mm(l?i:null),h=EG(s,d),b=no.useRef(null),[v,g]=no.useState(null),[x,y]=no.useState(null),R=no.useRef(null),w=no.useRef(null),_=Ta(R,!0),C=yo(),k=no.useRef(null),[T,P]=no.useState(null),[O,N]=no.useState(!1);j(()=>(t.set("adaptiveOrigin",FP),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let U=q(()=>{R.current?.style.setProperty("animation","none"),R.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),M=q(V=>{R.current?.style.removeProperty("animation"),R.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),V&&P(V)}),L=q(()=>{k.current?.abort();let V=new AbortController;k.current=V,_(()=>{g(null),P(null),b.current=null},V.signal)}),A=no.useRef(null);j(()=>{(!l||!p)&&(A.current=null)},[l,p]),j(()=>{if(l&&i&&m&&i!==m&&A.current!==i&&b.current){g(b.current),N(!0);let V=kG(m,i);y(V),A.current=i}},[l,i,m]),j(()=>{v!=null&&(k.current?.abort(),N(!0),C.request(()=>{UP.flushSync(()=>{N(!1)}),L()}))},[h,v,L,C]),j(()=>{let V=R.current;if(!V)return;let H=_e(V).createElement("div");for(let Y of Array.from(V.childNodes))H.appendChild(Y.cloneNode(!0));b.current=H});let D=v!=null,X;D?X=(0,sc.jsxs)(no.Fragment,{children:[(0,sc.jsx)("div",{"data-previous":!0,inert:Qa(!0),ref:w,style:{...T?{[fd]:`${T.width}px`,[md]:`${T.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,sc.jsx)("div",{"data-current":!0,ref:R,"data-starting-style":O?"":void 0,children:n},h)]}):X=(0,sc.jsx)("div",{"data-current":!0,ref:R,children:n},h),j(()=>{let V=w.current;!V||!v||V.replaceChildren(...Array.from(v.childNodes))},[v]),AP({popupElement:f,positionerElement:u,mounted:p,content:d,onMeasureLayout:U,onMeasureLayoutComplete:M,side:o,direction:r});let B={activationDirection:CG(x),transitioning:D};return{children:X,state:B}}function CG(e){if(e)return`${zP(e.horizontal,5,"right","left")} ${zP(e.vertical,5,"down","up")}`}function zP(e,t,o,n){return e>t?o:e<-t?n:""}function kG(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function EG(e,t){let[o,n]=no.useState(0),r=no.useRef(e),i=no.useRef(t),s=no.useRef(!1);return j(()=>{let l=r.current,d=i.current,p=e!==l,f=t!==d;p?(n(u=>u+1),s.current=!f):s.current&&f&&(n(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var no,UP,sc,WP,GP=a(()=>{"use strict";"use client";no=c(I(),1),UP=c(er(),1);Gf();tr();jw();Ce();Ge();jt();fu();MP();ym();HP();Uw();jP();sc=c(S(),1),WP={activationDirection:e=>e?{[BP]:e}:null}});function wm(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var $w=a(()=>{"use strict"});var qP=a(()=>{"use strict"});var ohe,nhe,rhe,ihe,Gw=a(()=>{"use strict";fe();ohe=E.open,nhe=E.closed,rhe=E.side,ihe=E.align});var ahe,che,lhe,dhe,qw=a(()=>{"use strict";fe();ahe=E.open,che=E.closed,lhe=E.startingStyle,dhe=E.endingStyle});var uhe,fhe,Yw=a(()=>{"use strict";It();uhe=Pe.startingStyle,fhe=Pe.endingStyle});var Kw=a(()=>{"use strict"});var Xw=a(()=>{"use strict"});var ghe,hhe,bhe,xhe,yhe,whe,Zw=a(()=>{"use strict";fe();ghe=E.open,hhe=E.closed,bhe=E.startingStyle,xhe=E.endingStyle,yhe=E.side,whe=E.align});var Jw=a(()=>{"use strict"});var _he,She,Rhe,Che,khe,Qw=a(()=>{"use strict";fe();_he=E.open,She=E.closed,Rhe=E.anchorHidden,Che=E.side,khe=E.align});var ev=a(()=>{"use strict"});var The,Phe,tv=a(()=>{"use strict";It();The=Pe.startingStyle,Phe=Pe.endingStyle});var Nhe,Ahe,rI=a(()=>{"use strict";fe();Nhe=Ne.popupOpen,Ahe=Ne.pressed});var iI=a(()=>{"use strict"});var sI=a(()=>{"use strict"});var Ohe,ov=a(()=>{"use strict";fe();Ohe=Ne.popupOpen});var cI=a(()=>{"use strict"});var lI=a(()=>{"use strict"});var dI=a(()=>{"use strict";qP();Gw();qw();Bw();Yw();Kw();Xw();Zw();Jw();Qw();ev();tv();rI();iI();sI();Li();ov();cI();lI()});var pI=a(()=>{"use strict"});var Vhe,Fhe,uI=a(()=>{"use strict";fe();Vhe=Ne.popupOpen,Fhe=Ne.pressed});var fI=a(()=>{"use strict";pI();uI();qw();Jw();Qw();Zw();Gw();Kw();Bw();Yw();Xw();ev();tv();ov();Li()});function mI(){return vm.useContext(LG)??VG}var vm,LG,VG,gI=a(()=>{"use strict";"use client";vm=c(I(),1),LG=vm.createContext(void 0),VG={disableStyleElements:!1}});var hI=a(()=>{"use strict"});var bI,xI=a(()=>{"use strict";"use client";$a();r2();bI=Ql(function(t){return n2("dialog",t)})});var mo={};wt(mo,{Backdrop:()=>s2,Close:()=>l2,Description:()=>u2,Handle:()=>cd,Popup:()=>w2,Portal:()=>C2,Root:()=>bI,Title:()=>T2,Trigger:()=>D2,Viewport:()=>F2,createHandle:()=>B2});var yI=a(()=>{"use strict";a2();d2();f2();v2();k2();xI();H2();P2();L2();j2()});var obe,nv=a(()=>{"use strict";fe();obe=Ne.popupOpen});var Vi=a(()=>{"use strict";yI();aw();Yf();Uf();Wf();lw();nv()});var vI=a(()=>{"use strict"});var _I=a(()=>{"use strict"});var ibe,sbe,abe,cbe,SI=a(()=>{"use strict";fe();ibe=E.open,sbe=E.closed,abe=E.startingStyle,cbe=E.endingStyle});function Hs(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var rv=a(()=>{"use strict"});var pbe,ube,RI=a(()=>{"use strict";fe();pbe=E.open,ube=E.closed});var CI=a(()=>{"use strict"});var kI=a(()=>{"use strict"});var mbe,gbe,hbe,bbe,EI=a(()=>{"use strict";fe();mbe=E.open,gbe=E.closed,hbe=E.startingStyle,bbe=E.endingStyle});var ybe,wbe,vbe,_be,TI=a(()=>{"use strict";fe();ybe=E.open,wbe=E.closed,vbe=E.startingStyle,_be=E.endingStyle});var PI=a(()=>{"use strict";kI();_I();EI();vI();SI();RI();CI();TI();nv();Yf()});function Sm(e=!1){let t=_m.useContext(GG);if(!t&&!e)throw new Error(je(86));return t}var _m,GG,iv=a(()=>{"use strict";"use client";Ft();_m=c(I(),1),GG=_m.createContext(void 0)});var Fi,II,Rm,NI=a(()=>{"use strict";"use client";Fi=c(I(),1);Ge();ao();Ao();fn();II=c(S(),1),Rm=function(t){let o=at(),[n,r]=Fi.useState(o),[i,s]=Fi.useState(),[l,d]=Fi.useState([]),p=n===void 0?o:n,f=Ye(()=>new Map),{messageIds:u}=_t(),m=q((g,x)=>{let y=f.current;x===void 0?y.delete(g):y.set(g,x),r(R=>{if(y.size===0)return R;let w;for(let _ of y.values()){if(_===R)return R;w===void 0&&(w=_)}return w})}),h=q(()=>{f.current.size===0&&r(o)}),b=Fi.useCallback(g=>{let x=g["aria-describedby"]?g["aria-describedby"].split(" "):[];return x.push(...u,...l),{...g,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[u,l]),v=Fi.useMemo(()=>({controlId:p,registerControlId:m,resetControlId:h,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,m,h,i,s,l,d,b]);return(0,II.jsx)(bw.Provider,{value:v,children:t.children})}});var sv=a(()=>{"use strict";NI()});function AI(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:f}=fo(),u=Cm.useRef(null),m=Cm.useRef(null),h=Cm.useRef(!1),b=q(()=>{let _=m.current;if(_)return _.getValue?_.getValue():_.value});function v(_){return _.value===void 0?b():_.value}let g=q(()=>{let _=m.current;if(r.current=!0,!_){o(p.value);return}o(v(_))});function x(){let _=m.current;!_||!_.id||f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Fs(p,n),validate:g})}function y(_=m.current?.id){_&&f.current.fields.delete(_)}function R(_){if(h.current)return;h.current=!0;let C=v(_);d(k=>k.initialValue===C?k:{...k,initialValue:C})}j(()=>{let _=m.current;!_||!_.id||(s(i?void 0:_.name),f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Fs(p,n),validate:g}))},[f,b,n,i,s,g,p]),j(()=>{let _=f.current.fields;return()=>{let C=m.current?.id;C&&_.delete(C)}},[f]);let w=q((_,C)=>{if(!C){u.current===_&&(u.current=null,t(void 0,!0),y(),m.current=null,s(void 0),l.current=void 0);return}let k=m.current?.id,T=u.current;T&&T!==_&&t(void 0,!0),u.current=_,m.current=C,i||s(C.name),l.current=C.id,k&&k!==C.id&&y(k),R(C),x()});return[g,w]}var Cm,MI=a(()=>{"use strict";"use client";Cm=c(I(),1);Ce();Ge();pm();Gr()});var Ut,km,qG,OI,DI=a(()=>{"use strict";"use client";Ut=c(I(),1);Ce();Ge();So();Yo();iv();Gr();sv();Me();Fw();MI();km=c(S(),1),qG=Ut.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=fo(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:f=r,name:u,disabled:m=!1,invalid:h,dirty:b,touched:v,actionsRef:g,style:x,...y}=t,R=Sm(!0)?.disabled,w=q(d||(()=>null)),_=R||m,[C,k]=Ut.useState(!1),[T,P]=Ut.useState(!1),[O,N]=Ut.useState(!1),[U,M]=Ut.useState(!1),L=Ut.useRef(void 0),A=b??T,D=v??C,X=Ut.useRef(A),B=Ut.useRef(void 0),[V,H]=Ut.useState(),Y=u??V;j(()=>{b!==void 0&&(X.current=b)},[b]);let $=q(Re=>{b===void 0&&(Re&&(X.current=!0),P(Re))}),Q=q(Re=>{v===void 0&&k(Re)}),F=q(()=>f==="onChange"||f==="onSubmit"&&i.current>0),W=Y&&Object.hasOwn(n,Y)?n[Y]:null,Z=!!(Array.isArray(W)?W.length:W),K=h===!0||Z,[me,oe]=Ut.useState({state:Ls,error:"",errors:[],value:null,initialValue:null}),be=!K&&(_?null:me.state.valid),ve=Ut.useMemo(()=>({disabled:_,touched:D,dirty:A,valid:be,filled:O,focused:U}),[_,D,A,be,O,U]),ce=lP({setValidityData:oe,validate:w,validityData:me,validationDebounceTime:p,invalid:K,markedDirtyRef:X,state:ve,shouldValidateOnChange:F,validationMode:f,registeredFieldIdRef:B}),[xe,ee]=AI({change:ce.change,commit:ce.commit,invalid:K,markedDirtyRef:X,name:u,setRegisteredFieldName:H,registeredFieldIdRef:B,setValidityData:oe,validityData:me});Ut.useImperativeHandle(g,()=>({validate:xe}),[xe]);let ge=Ut.useMemo(()=>({invalid:K,name:Y,validityData:me,setValidityData:oe,disabled:_,setTouched:Q,setDirty:$,setFilled:N,setFocused:M,focusOwnerRef:L,validationMode:f,shouldValidateOnChange:F,state:ve,registerFieldControl:ee,validation:ce}),[K,Y,me,_,Q,$,N,M,f,F,ve,ee,ce]),ae=se("div",t,{ref:o,state:ve,props:y,stateAttributesMapping:Dt});return(0,km.jsx)(hw.Provider,{value:ge,children:ae})}),OI=Ut.forwardRef(function(t,o){return(0,km.jsx)(Rm,{children:(0,km.jsx)(qG,{...t,ref:o})})})});var gd,LI,VI=a(()=>{"use strict";"use client";gd=c(I(),1);So();Yo();Me();fn();Hw();dm();LI=gd.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=lt(!1),f=lm(),{labelId:u}=_t(),m={...p.state,disabled:p.disabled||f.disabled},h=gd.useRef(null),b=um({id:u??s,native:l});return se("label",t,{ref:[o,h],state:m,props:[b,d],stateAttributesMapping:Dt})})});var Bs,av,YG,FI,HI=a(()=>{"use strict";"use client";Bs=c(I(),1);Ce();So();fn();Yo();Gr();Me();Ao();_i();It();Pa();av=c(S(),1),YG={...Dt,...No},FI=Bs.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=at(r),{validityData:f,state:u,name:m}=lt(!1),{setMessageIds:h}=_t(),{errors:b}=fo(),v=m&&Object.hasOwn(b,m)?b[m]:null,g=!!(Array.isArray(v)?v.length:v),x=typeof s=="string",y=!1;s===!0?y=!0:u.disabled?y=!1:x?y=!!f.state[s]:y=g||f.state.valid===!1;let{mounted:R,transitionStatus:w,setMounted:_}=or(y);j(()=>{if(!(!y||!p))return h(D=>D.concat(p)),()=>{h(D=>D.filter(X=>X!==p))}},[y,p,h]);let C=Bs.useRef(null),[k,T]=Bs.useState(null),[P,O]=Bs.useState(null),N=f.error;!x&&g?N=v:f.errors.length>1&&(N=f.errors);let U=N;Array.isArray(N)&&(U=N.length>1?(0,av.jsx)("ul",{children:N.map(D=>(0,av.jsx)("li",{children:D},D))}):N[0]);let M=Array.isArray(N)?JSON.stringify(N):N;y&&M!==P&&(O(M),T(U)),Io({open:y,ref:C,onComplete(){y||_(!1)}});let L={...u,transitionStatus:w},A=se("div",t,{ref:[o,C],state:L,props:[{id:p,children:y?U:k},d],stateAttributesMapping:YG,enabled:R});return R?A:null})});var BI,jI,zI=a(()=>{"use strict";"use client";BI=c(I(),1);Ce();So();fn();Yo();Ao();Me();dm();jI=BI.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=at(r),p=lt(!1),f=lm(),{setMessageIds:u}=_t(),m={...p.state,disabled:p.disabled||f.disabled};return j(()=>{if(d)return u(b=>b.concat(d)),()=>{u(b=>b.filter(v=>v!==d))}},[d,u]),se("p",t,{ref:o,state:m,props:[{id:d},l],stateAttributesMapping:Dt})})});var Em,UI,WI=a(()=>{"use strict";"use client";Em=c(I(),1);Ce();Ge();co();So();tm();pd();Gr();fn();ud();Yo();Me();ec();ut();ft();UI=Em.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:f,autoFocus:u=!1,style:m,...h}=t,{state:b,name:v,disabled:g,setTouched:x,setDirty:y,validityData:R,setFilled:w,validationMode:_,validation:C}=lt(),{clearErrors:k,elementRef:T,submitCountRef:P}=fo(),O=g||d,N=v??s,U={...b,disabled:O},{labelId:M}=_t(),L=Di({id:i}),A=l!==void 0,D=l==null?void 0:String(l),X=q(()=>C.inputRef.current?.value);Oi(C.inputRef,L,D,X,!O,s),j(()=>{let $=D??C.inputRef.current?.value;$!==void 0&&w($!=="")},[D,f,C.inputRef,w]),gr(D,()=>{D!==void 0&&(k(N),y(D!==(R.initialValue??"")),C.change(D))});let B=Em.useRef(null),V=oc(O,B),H=nt();return se("input",t,{ref:[o,B],state:U,props:[{id:L,disabled:O,name:N,ref:C.inputRef,"aria-labelledby":M,autoFocus:u,...A?{value:l}:{defaultValue:f},onChange($){let Q=$.currentTarget.value,F=ue(te.none,$.nativeEvent);p?.(Q,F),!A&&(y(Q!==(R.initialValue??"")),w(Q!==""),!$.nativeEvent.defaultPrevented&&!F.isCanceled&&(k(N),C.change(Q)))},onFocus(){V(!0)},onBlur($){if(x(!0),V(!1),_==="onBlur"){let Q=$.currentTarget.value;C.commit(Q),A&&queueMicrotask(()=>{let F=C.inputRef.current?.value;F!==void 0&&F!==Q&&F!==(R.initialValue??"")&&C.commit(F)})}},onKeyDown($){if($.currentTarget.tagName==="INPUT"&&$.key==="Enter"){x(!0);let Q=$.currentTarget.value,F=$.currentTarget.form;if(F&&F===T.current&&!$.defaultPrevented){let W=$.currentTarget,Z=P.current;H.start(0,()=>{P.current===Z&&C.commit(W.value)})}else C.commit(Q)}}},h,$=>C.getValidationProps(O,$)],stateAttributesMapping:Dt})})});var hd,$I,GI,qI=a(()=>{"use strict";"use client";hd=c(I(),1);So();pm();Pa();$I=c(S(),1),GI=function(t){let{children:o}=t,{validityData:n,invalid:r}=lt(!1),i=hd.useMemo(()=>Fs(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=or(s),d=hd.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,$I.jsx)(hd.Fragment,{children:o(d)})}});var Tm,cv,YI,KI=a(()=>{"use strict";"use client";Tm=c(I(),1);So();Yo();Me();dm();sv();cv=c(S(),1),YI=Tm.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=lt(!1),f=p||s,u={...d,disabled:f},m=Tm.useMemo(()=>({disabled:f}),[f]),h=se("div",t,{ref:o,state:u,props:l,stateAttributesMapping:Dt});return(0,cv.jsx)(Rm,{children:(0,cv.jsx)(Ow.Provider,{value:m,children:h})})})});var St={};wt(St,{Control:()=>UI,Description:()=>jI,Error:()=>FI,Item:()=>YI,Label:()=>LI,Root:()=>OI,Validity:()=>GI});var XI=a(()=>{"use strict";DI();VI();HI();zI();WI();qI();KI()});var ZI=a(()=>{"use strict"});var JI=a(()=>{"use strict"});var eye,tye,QI=a(()=>{"use strict";It();eye=Pe.startingStyle,tye=Pe.endingStyle});var e4=a(()=>{"use strict"});var t4=a(()=>{"use strict"});var gn=a(()=>{"use strict";XI();ZI();JI();QI();e4();gw();t4()});var o4=a(()=>{"use strict"});var n4=a(()=>{"use strict"});var r4=a(()=>{"use strict";o4();n4()});var i4=a(()=>{"use strict"});var s4,a4,bd,c4=a(()=>{"use strict";"use client";s4=c(I(),1);gn();a4=c(S(),1),bd=s4.forwardRef(function(t,o){return(0,a4.jsx)(St.Control,{ref:o,...t})})});var l4=a(()=>{"use strict"});var Pm=a(()=>{"use strict";c4();l4()});var lv,d4=a(()=>{"use strict";lv="data-composite-item-active"});function p4(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:m=rn}=e,[h,b]=js.useState(0),v=n!=null,g=js.useRef(null),x=Po(g,d),y=js.useRef([]),R=js.useRef(!1),w=js.useRef(null),_=s??h,C=q((N,U=!1)=>{if(w.current=y.current[N]??null,(l??b)(N),U){let M=y.current[N];ew(g.current,M,i,o)}}),k=q(N=>{if(N.size===0)return;if(R.current){let A=y.current,D=A.indexOf(w.current);if(D===-1){let X=A[_];!X||zr(A,_,u)?C(nq(A,u)):w.current=X}else D!==_&&C(D);return}R.current=!0;let U=Array.from(N.keys()),M=U.find(A=>A?.hasAttribute(lv))??null,L=M?N.get(M)?.index??-1:-1;if(L!==-1)C(L);else if(zr(U,_,u)){let A=Pi(U,{disabledIndices:u});jr(U,A)||C(A)}ew(g.current,M,i,o)});j(()=>{if(u==null||s!=null||!R.current)return;let N=y.current;if(zr(N,_,u)){let U=Pi(N,{disabledIndices:u});jr(N,U)||C(U)}},[u,s,_,y,C]);let T=q((N,U,M)=>r?r(N,U,M,y):M),P=q(N=>{let U=N.key===jf||N.key===zf;if(!Ja.has(N.key)||!p&&U||rq(N,m)||!g.current)return;let L=i==="rtl",A=L?Hf:Bf,D=L?Bf:Hf,X=o==="vertical"?Ff:A,B=o==="vertical"?Vf:D,V=Ke(N.nativeEvent);if(V!=null&&Qy(V)&&!wm(V)){let W=V.selectionStart,Z=V.selectionEnd,K=V.value;if(W==null||N.shiftKey||W!==Z||N.key!==B&&W<K.length||N.key!==X&&W>0)return}let H=_,Y=ks(y,u),$=Fa(y,u);n!=null&&(H=n({disabledIndices:u,elementsRef:y,event:N,highlightedIndex:_,loopFocus:t,maxIndex:$,minIndex:Y,onLoop:T,orientation:o,rtl:L}));let Q=o!=="vertical"&&N.key===A||o!=="horizontal"&&N.key===Ff,F=o!=="vertical"&&N.key===D||o!=="horizontal"&&N.key===Vf;p&&(N.key===jf?H=Y:N.key===zf&&(H=$)),H===_&&(Q||F)&&(t&&H===$&&Q?(H=Y,r&&(H=r(N,_,H,y))):t&&H===Y&&F?(H=$,r&&(H=r(N,_,H,y))):H=Pi(y.current,{startingIndex:H,decrement:F,disabledIndices:u})),H!==_&&!jr(y.current,H)&&(f&&N.stopPropagation(),(v||U||Q||F)&&N.preventDefault(),C(H,!0),queueMicrotask(()=>{y.current[H]?.focus()}))});return{props:{ref:x,onFocus(N){let U=g.current,M=Ke(N.nativeEvent);!U||M==null||!Qy(M)||M.setSelectionRange(0,M.value.length)},onKeyDown:P},highlightedIndex:_,onHighlightedIndexChange:C,elementsRef:y,onMapChange:k,relayKeyboardEvent:P}}function nq(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||zr(e,n,t))){if(r.hasAttribute(lv))return n;o===-1&&(o=n)}}return Math.max(o,0)}function rq(e,t){for(let o of g2)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var js,u4=a(()=>{"use strict";"use client";js=c(I(),1);$w();Ge();gs();Ce();bt();rd();d4();Wr()});function m4(e){let{render:t,className:o,style:n,refs:r=rn,props:i=rn,state:s=Ve,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:f,grid:u,loopFocus:m,onLoop:h,enableHomeAndEndKeys:b,onMapChange:v,stopEventPropagation:g=!0,rootRef:x,disabledIndices:y,modifierKeys:R,highlightItemOnHover:w=!1,tag:_="div",...C}=e,k=hr(),{props:T,highlightedIndex:P,onHighlightedIndexChange:O,elementsRef:N,onMapChange:U,relayKeyboardEvent:M}=p4({grid:u,loopFocus:m,onLoop:h,orientation:f,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:x,stopEventPropagation:g,enableHomeAndEndKeys:b,direction:k,disabledIndices:y,modifierKeys:R}),L=se(_,e,{state:s,ref:r,props:[T,...i,C],stateAttributesMapping:l}),A=f4.useMemo(()=>({highlightedIndex:P,onHighlightedIndexChange:O,highlightItemOnHover:w,relayKeyboardEvent:M}),[P,O,w,M]);return(0,dv.jsx)(Cx.Provider,{value:A,children:(0,dv.jsx)(hu,{elementsRef:N,onMapChange:D=>{v?.(D),U(D)},children:L})})}var f4,dv,g4=a(()=>{"use strict";"use client";f4=c(I(),1);bt();_x();u4();kx();Me();tc();dv=c(S(),1)});var h4=a(()=>{"use strict"});var b4=a(()=>{"use strict";h4()});var x4=a(()=>{"use strict"});var y4=a(()=>{"use strict";x4()});var w4=a(()=>{"use strict"});var v4=a(()=>{"use strict"});var Pye,Iye,Nye,Aye,_4=a(()=>{"use strict";fe();Pye=E.open,Iye=E.closed,Nye=E.startingStyle,Aye=E.endingStyle});var S4=a(()=>{"use strict"});var Oye,Dye,R4=a(()=>{"use strict";fe();Oye=Ne.popupOpen,Dye=Ne.pressed});var Vye,Fye,Hye,Bye,jye,C4=a(()=>{"use strict";fe();Vye=E.open,Fye=E.closed,Hye=E.anchorHidden,Bye=E.side,jye=E.align});var Uye,Wye,$ye,Gye,k4=a(()=>{"use strict";fe();Uye=E.open,Wye=E.closed,$ye=E.startingStyle,Gye=E.endingStyle});var Yye,Kye,Xye,Zye,Jye,Qye,ewe,E4=a(()=>{"use strict";fe();Yye=E.open,Kye=E.closed,Xye=E.startingStyle,Zye=E.endingStyle,Jye=E.anchorHidden,Qye=E.side,ewe=E.align});var owe,nwe,rwe,iwe,T4=a(()=>{"use strict";fe();owe=E.open,nwe=E.closed,rwe=E.side,iwe=E.align});var P4=a(()=>{"use strict"});var awe,I4=a(()=>{"use strict";fe();awe=Ne.popupOpen});var N4=a(()=>{"use strict";S4();_4();R4();w4();C4();k4();v4();E4();T4();P4();I4()});var A4=a(()=>{"use strict"});var M4=a(()=>{"use strict"});var O4=a(()=>{"use strict"});var D4=a(()=>{"use strict"});var L4=a(()=>{"use strict"});var V4=a(()=>{"use strict"});var F4=a(()=>{"use strict"});var H4=a(()=>{"use strict"});var B4=a(()=>{"use strict";A4();M4();O4();D4();L4();V4();F4();H4()});var j4=a(()=>{"use strict"});var z4=a(()=>{"use strict"});var U4=a(()=>{"use strict"});var W4=a(()=>{"use strict";j4();z4();U4();Li()});var $4=a(()=>{"use strict"});var uwe,fwe,G4=a(()=>{"use strict";fe();uwe=Ne.popupOpen,fwe=Ne.pressed});var q4=a(()=>{"use strict"});var gwe,hwe,bwe,xwe,ywe,Y4=a(()=>{"use strict";fe();gwe=E.open,hwe=E.closed,bwe=E.anchorHidden,xwe=E.side,ywe=E.align});var K4=a(()=>{"use strict"});var vwe,_we,Swe,Rwe,Cwe,kwe,X4=a(()=>{"use strict";fe();vwe=E.open,_we=E.closed,Swe=E.startingStyle,Rwe=E.endingStyle,Cwe=E.side,kwe=E.align});var Twe,Pwe,Iwe,Nwe,Z4=a(()=>{"use strict";fe();Twe=E.open,Pwe=E.closed,Iwe=E.side,Nwe=E.align});var Mwe,Owe,Dwe,Lwe,J4=a(()=>{"use strict";fe();Mwe=E.open,Owe=E.closed,Dwe=E.startingStyle,Lwe=E.endingStyle});var Q4=a(()=>{"use strict"});var eN=a(()=>{"use strict"});var tN=a(()=>{"use strict";$4();G4();q4();Y4();K4();X4();Z4();J4();Q4();eN()});var Im,oN,nN,rN,iN=a(()=>{"use strict";"use client";Im=c(I(),1),oN=c(er(),1);Zu();nN=c(S(),1),rN=Im.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:f}=Xu({container:r,ref:o,componentProps:t,elementProps:d});return!f&&!p?null:(0,nN.jsxs)(Im.Fragment,{children:[f,p&&oN.createPortal(n,p)]})})});var sN=a(()=>{"use strict"});var jwe,aN=a(()=>{"use strict";fe();jwe=Ne.popupOpen});var cN=a(()=>{"use strict"});var Uwe,Wwe,$we,Gwe,qwe,lN=a(()=>{"use strict";fe();Uwe=E.open,Wwe=E.closed,$we=E.anchorHidden,Gwe=E.side,qwe=E.align});var Kwe,Xwe,Zwe,Jwe,Qwe,eve,dN=a(()=>{"use strict";fe();Kwe=E.open,Xwe=E.closed,Zwe=E.startingStyle,Jwe=E.endingStyle,Qwe=E.side,eve=E.align});var ove,nve,rve,ive,pN=a(()=>{"use strict";fe();ove=E.open,nve=E.closed,rve=E.side,ive=E.align});var ave,cve,lve,dve,uN=a(()=>{"use strict";fe();ave=E.open,cve=E.closed,lve=E.startingStyle,dve=E.endingStyle});var fN=a(()=>{"use strict"});var mN=a(()=>{"use strict"});var gN=a(()=>{"use strict";sN();aN();cN();lN();dN();pN();uN();fN();mN()});var hN=a(()=>{"use strict"});var bN=a(()=>{"use strict"});var xN=a(()=>{"use strict"});var yN=a(()=>{"use strict"});var wN=a(()=>{"use strict"});var vN=a(()=>{"use strict"});var _N=a(()=>{"use strict";bN();hN();xN();yN();wN();vN()});var SN=a(()=>{"use strict"});var pv,RN,CN=a(()=>{"use strict";"use client";pv=c(I(),1),RN=pv.createContext(void 0)});var kN=a(()=>{"use strict"});var gve,hve,EN=a(()=>{"use strict";It();gve=Pe.startingStyle,hve=Pe.endingStyle});var TN=a(()=>{"use strict";kN();SN();EN()});var Fn,uv,nY,fv,PN=a(()=>{"use strict";"use client";Fn=c(I(),1);mu();Ce();gs();Ge();Ao();Wr();rd();g4();So();pd();Yo();Fw();iv();Gr();fn();ec();CN();uv=c(S(),1),nY=[Jy],fv=Fn.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:f,form:u,name:m,inputRef:h,id:b,style:v,...g}=t,{setTouched:x,setFocused:y,validationMode:R,name:w,disabled:_,state:C,validation:k,setDirty:T,setFilled:P,validityData:O}=lt(),{labelId:N}=_t(),{clearErrors:U,elementRef:M}=fo(),L=Sm(!0),A=_||i,D=w??m,X=at(b),[B,V]=xs({controlled:p,default:f,name:"RadioGroup",state:"value"}),[H,Y]=Fn.useState(!1),$=q((ae,Re)=>{d?.(ae,Re),!Re.isCanceled&&V(ae)}),Q=k.getInputControl,F=Fn.useMemo(()=>({get current(){return Q()}}),[Q]),W=Fn.useRef(null),Z=Fn.useRef(null),K=Po(W,h),me=Fn.useRef(K),oe=q(ae=>{W.current===ae&&me.current===K||(me.current=K,K?.(ae))});j(()=>{oe(W.current)},[K,oe]);let be=q(ae=>{if(ae){if(!ae.disabled){Z.current||(Z.current=ae);let Re=W.current;(ae.checked||Re==null||Re.disabled)&&oe(ae)}return()=>{Z.current===ae&&(Z.current=null),W.current===ae&&oe(null)}}}),ve=q(()=>{let ae=M.current;if(!ae)return B??null;for(let Re of k.registeredInputs.keys())if(Re.checked&&Vw(Re,ae))return B??null;return null});Oi(F,X,B??null,ve,!A,m),gr(B,()=>{U(D),T(B!==O.initialValue),P(B!=null),k.change(B);let ae=Z.current;B==null&&ae&&!ae.disabled&&oe(ae)});let ce=N??L?.legendId,xe={...C,disabled:A??!1,required:l??!1,readOnly:s??!1},ee=Fn.useMemo(()=>({checkedValue:B,disabled:A,form:u,validation:k,name:D,readOnly:s,registerInputRef:be,required:l,setCheckedValue:$,setTouched:Y,touched:H}),[B,A,u,k,D,s,be,l,$,Y,H]),ge={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":A||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(Y(!1),x(!0),y(!1),R==="onBlur"&&k.commit(B))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&Y(!0)}};return(0,uv.jsx)(RN.Provider,{value:ee,children:(0,uv.jsx)(m4,{render:n,className:r,style:v,state:xe,props:[ge,g,ae=>k.getValidationProps(A??!1,ae)],refs:[o],stateAttributesMapping:Dt,enableHomeAndEndKeys:!1,modifierKeys:nY})})})});var IN=a(()=>{"use strict"});var mv=a(()=>{"use strict";PN();IN()});var NN,Nm,xd,gv=a(()=>{"use strict";NN=c(S(),1),Nm="base-ui-disable-scrollbar",xd={className:Nm,getElement(e){return(0,NN.jsx)("style",{nonce:e,href:Nm,precedence:"base-ui:low",children:`.${Nm}{scrollbar-width:none}.${Nm}::-webkit-scrollbar{display:none}`})}}});var AN=a(()=>{"use strict"});var MN=a(()=>{"use strict"});var ON=a(()=>{"use strict"});function ac(e,t){return Math.max(0,e-t)}function cc(e,t){if(t<=0)return 0;let o=Hs(e,0,t),n=o,r=t-o,i=n<=Xo,s=r<=Xo;return i&&s?n<=r?0:t:i?0:s?t:o}var Xo,Am=a(()=>{"use strict";rv();Xo=1});var DN=a(()=>{"use strict"});var LN=a(()=>{"use strict"});var VN=a(()=>{"use strict"});var FN=a(()=>{"use strict"});var HN=a(()=>{"use strict"});var BN=a(()=>{"use strict"});var jN=a(()=>{"use strict";VN();MN();AN();DN();FN();LN();ON();HN();BN()});function dt(){let e=lc.useContext(hv);if(e===void 0)throw new Error(je(60));return e}function Mm(){let e=lc.useContext(bv);if(e===void 0)throw new Error(je(61));return e}var lc,hv,bv,Ro=a(()=>{"use strict";"use client";Ft();lc=c(I(),1),hv=lc.createContext(void 0),bv=lc.createContext(void 0)});var zN,UN=a(()=>{"use strict";dd();Xf();zN={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Mi(t,n)!==""},hasNullItemLabel:(e,t)=>t?iT(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>$r(t,r,o)):$r(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function WN(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:f,disabled:u=!1,readOnly:m=!1,required:h=!1,modal:b=!0,actionsRef:v,inputRef:g,onOpenChangeComplete:x,items:y,multiple:R=!1,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:C=pw,highlightItemOnHover:k=!0,children:T}=e,{clearErrors:P}=fo(),{setDirty:O,setTouched:N,setFocused:U,validityData:M,setFilled:L,name:A,disabled:D,validation:X,validationMode:B}=lt(),V=Di({id:t}),H=D||u,Y=A??d,[$,Q]=xs({controlled:o,default:R?n??rn:n,name:"Select",state:"value"}),[F,W]=xs({controlled:i,default:s,name:"Select",state:"open"}),Z=gt.useRef([]),K=gt.useRef([]),me=gt.useRef(null),oe=gt.useRef(null),be=gt.useRef(0),ve=gt.useRef(null),ce=gt.useRef([]),xe=gt.useRef(!1),ee=gt.useRef(null),ge=gt.useRef(null),ae=gt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Re=gt.useRef(!1),Xe=gt.useRef($),{openMethod:le,triggerProps:Ae}=M2(F),re=Ye(()=>new pn({id:V,labelId:void 0,modal:b,multiple:R,disabled:H,readOnly:m,required:h,highlightItemOnHover:k,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:C,value:$,open:F,mounted:F,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Ve,triggerProps:Ve,itemRoot:{props:Ve,multiple:R,disabled:H,readOnly:m,isItemEqualToValue:C},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Le,setOpen:Le,handleScrollArrowVisibility:Le,onOpenChangeComplete:Le,listRef:Z,popupRef:me,scrollHandlerRef:oe,scrollArrowsMountedCountRef:be,valueRef:ve,valuesRef:ce,labelsRef:K,typingRef:xe,selectionRef:ae,firstItemTextRef:ee,selectedItemTextRef:ge,alignItemWithTriggerActiveRef:Re,initialValueRef:Xe},zN)).current,[Ie,it]=gt.useState(!1),{mounted:pt,transitionStatus:z,forceUnmount:J}=Qu({open:F,ref:me,preventUnmountOnClose:Ie,setPreventUnmountOnClose:it,onUnmount(){re.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),Te=re.useState("activeIndex"),ie=re.useState("selectedIndex"),pe=re.useState("triggerElement"),Pt=re.useState("positionerElement"),ht=mm(le),tt=le??ht,Vt=gt.useMemo(()=>R?"":Mi($,_),[R,$,_]),jo=gt.useMemo(()=>R&&Array.isArray($)?$.map(He=>Mi(He,_)):Mi($,_),[R,$,_]),xi=Je(pe),Dr=q(()=>jo);Oi(xi,V,$,Dr,!H,d);let zo=R?Array.isArray($)&&$.length>0:$!=null&&Vt!=="";j(()=>{L(zo)},[zo,L]),j(function(){let yt=uw(ce.current,$,C,R);yt===null&&(ge.current=null),!F&&re.set("selectedIndex",yt)},[R,F,$,C,re]),gr($,()=>{P(Y),O(J2($,M.initialValue,C)),X.change($)});let Pn=q((He,yt)=>{let so=yt,Nn=my(so);l?.(He,so),!yt.isCanceled&&(He||it(Nn()),W(He),!He&&(yt.reason===te.focusOut||yt.reason===te.outsidePress)&&(N(!0),U(!1),B==="onBlur"&&X.commit($)))});gt.useImperativeHandle(v,()=>({unmount:J,close:()=>{re.state.open&&Pn(!1,ue(te.imperativeAction))}}),[J,Pn,re]);let on=q((He,yt)=>{r?.(He,yt),!yt.isCanceled&&Q(He)}),In=q(He=>{let yt=ac(He.scrollHeight,He.clientHeight),so=cc(He.scrollTop,yt),Nn=so>0,An=so<yt;re.set("scrollUpArrowVisible",Nn),re.set("scrollDownArrowVisible",An)}),Mt=ky({open:F,onOpenChange:Pn,elements:{reference:pe,floating:Pt}}),nn=Xl(Mt,{enabled:!H,event:"mousedown"}),Zn=As(Mt),Jn=Oy(Mt,{enabled:!H,listRef:Z,activeIndex:Te,selectedIndex:ie,disabledIndices:rn,onNavigate(He){He===null&&!F||re.set("activeIndex",He)},focusItemOnHover:k}),ms=Dy(Mt,{enabled:!H&&(F||!m&&!R),listRef:K,activeIndex:Te,selectedIndex:ie,disabledIndices:He=>wm(Z.current[He]),onMatch(He){F?re.set("activeIndex",He):on(ce.current[He],ue(te.none))},onTyping(He){xe.current=He}}),We=gt.useMemo(()=>ot(ms.reference,Jn.reference,Zn.reference,nn.reference,Ae),[nn.reference,ms.reference,Jn.reference,Zn.reference,Ae]),io=gt.useMemo(()=>ot(Ua,ms.floating,Jn.floating,Zn.floating),[ms.floating,Jn.floating,Zn.floating]),xo=Jn.item??Ve,Jt=gt.useMemo(()=>({props:xo,multiple:R,disabled:H,readOnly:m,isItemEqualToValue:C}),[xo,R,H,m,C]);re.useContextCallback("setValue",on),re.useContextCallback("setOpen",Pn),re.useContextCallback("handleScrollArrowVisibility",In),re.useContextCallback("onOpenChangeComplete",x),Y2(()=>{re.update({popupProps:io,triggerProps:We,itemRoot:Jt})}),re.useSyncedValues({id:V,modal:b,multiple:R,disabled:H,readOnly:m,required:h,highlightItemOnHover:k,value:$,open:F,mounted:pt,transitionStatus:z,popupProps:io,triggerProps:We,itemRoot:Jt,items:y,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:C,openMethod:tt});let Qn=Po(g,X.inputRef),To=R?void 0:Y,Sa=gt.useMemo(()=>!R||!Array.isArray($)||!Y?null:$.map(He=>{let yt=Mi(He,_);return(0,dc.jsx)("input",{type:"hidden",form:p,name:Y,value:yt,disabled:H},yt)}),[R,$,p,Y,_,H]);return(0,dc.jsxs)(hv.Provider,{value:re,children:[(0,dc.jsx)(bv.Provider,{value:Mt,children:T}),(0,dc.jsx)("input",{...X.getValidationProps(H,{onFocus(){re.state.triggerElement?.focus({focusVisible:!0})},onChange(He){if(He.nativeEvent.defaultPrevented||H||m)return;let yt=He.currentTarget.value,so=ue(te.none,He.nativeEvent);function Nn(){if(R)return;let An=yt.toLowerCase(),yi=ce.current.findIndex(wl=>Mi(wl,_).toLowerCase()===An||fw(wl,w).toLowerCase()===An);yi===-1&&(yi=ce.current.findIndex((wl,ex)=>{let nC=K.current[ex];return nC!=null&&nC.toLowerCase()===An}));let Ra=ce.current[yi];Ra!=null&&on(Ra,so)}re.set("forceMount",!0),queueMicrotask(Nn)}}),id:V&&To==null?`${V}-hidden-input`:void 0,form:p,name:To,autoComplete:f,value:Vt,disabled:H,required:h&&!(R&&zo),readOnly:m,ref:Qn,style:Y?Lu:La,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Sa]})}var gt,dc,$N=a(()=>{"use strict";"use client";gt=c(I(),1);Vu();gs();ao();K2();jw();$w();mu();Ce();Ge();Ci();Ga();bt();qo();Ro();So();pd();ud();py();UN();ut();ft();gy();Gr();Xf();dd();ec();sw();Am();un();wi();Ia();dc=c(S(),1)});var GN,qN,YN=a(()=>{"use strict";"use client";GN=c(I(),1);Me();So();Yo();Hw();vw();Ro();qN=GN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=lt(),p=dt(),f=p.useState("triggerElement"),u=p.useState("id"),m=mT(u),h=um({id:m,fallbackControlId:f?.id??u,setLabelId(b){let v=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",v)}});return se("div",t,{ref:o,state:d.state,props:[h,s],stateAttributesMapping:Dt})})});var M1e,O1e,KN,xv=a(()=>{"use strict";fe();M1e=Ne.popupOpen,O1e=Ne.pressed,KN="data-popup-side"});var pc,mY,gY,ZN,JN=a(()=>{"use strict";"use client";pc=c(I(),1);jt();co();Ci();Ro();So();tm();fn();fe();Yo();Me();fT();Wr();wi();Nl();ut();ft();ud();vw();xv();mY=400,gY={...Bk,...Dt,popupSide:e=>e?{[KN]:e}:null,value:()=>null},ZN=pc.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:f,validationMode:u,validation:m,state:h,disabled:b}=lt(),{labelId:v}=_t(),g=dt(),x=g.useState("readOnly"),y=g.useState("required"),R=g.useState("disabled"),w=b||R||s,_=g.useState("open"),C=g.useState("mounted"),k=g.useState("value"),T=g.useState("triggerProps"),P=g.useState("positionerElement"),O=g.useState("listElement"),N=g.useState("popupSide"),U=g.useState("id"),M=g.useState("labelId"),L=g.useState("hasSelectedValue"),A=C&&P?N:null,D=i??U,X=gT(v,M);Di({id:i});let B=Je(P),V=pc.useRef(null),H=oc(w,V),{getButtonProps:Y,buttonRef:$}=Wo({disabled:w,native:l}),Q=g.useStateSetter("triggerElement"),F=nt(),W=nt(),Z=nt();pc.useEffect(()=>{if(_)return Z.start(mY,()=>{g.context.selectionRef.current.allowUnselectedMouseUp=!0,g.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{Z.clear()};g.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},W.clear()},[_,g,W,Z]);let K=ot(T,{id:D,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?O?.id??Rs(P)?.id:void 0,"aria-labelledby":X,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:w?-1:0,onFocus(be){H(!0),_&&g.context.alignItemWithTriggerActiveRef.current&&g.context.setOpen(!1,ue(te.none,be.nativeEvent)),F.start(0,()=>{g.set("forceMount",!0)})},onBlur(be){de(P,be.relatedTarget)||(f(!0),H(!1),u==="onBlur"&&m.commit(k))},onMouseDown(be){if(_)return;let ve=_e(be.currentTarget);function ce(xe){if(!V.current)return;let ee=xe.target;de(V.current,ee)||de(B.current,ee)||uT(xe,V.current)||g.context.setOpen(!1,ue(te.cancelOpen,xe))}W.start(0,()=>{ve.addEventListener("mouseup",ce,{once:!0})})}},p,Y),me=m.getValidationProps(w,K);me.role="combobox";let oe={...h,open:_,disabled:w,value:k,readOnly:x,popupSide:A,placeholder:!L};return se("button",t,{ref:[o,V,$,Q],state:oe,stateAttributesMapping:gY,props:me})})});var QN,hY,eA,tA=a(()=>{"use strict";"use client";QN=c(I(),1);Me();Ro();Xf();hY={value:()=>null},eA=QN.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=dt(),f=p.useState("value"),u=p.useState("items"),m=p.useState("itemToStringLabel"),h=p.useState("hasSelectedValue"),b=!h&&s!=null&&i==null,v=p.useState("hasNullItemLabel",b),g={value:f,placeholder:!h},x=null;return typeof i=="function"?x=i(f):i!=null?x=i:b&&!v?x=s:Array.isArray(f)?x=sT(f,u,m):x=mw(f,u,m),se("span",t,{state:g,ref:[o,p.context.valueRef],props:[{children:x},d],stateAttributesMapping:hY})})});var oA,nA,rA=a(()=>{"use strict";"use client";oA=c(I(),1);Me();Ro();fe();nA=oA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:dt().useState("open")};return se("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:Oa})})});var iA,sA,aA,cA=a(()=>{"use strict";"use client";iA=c(I(),1);qo();Ro();sA=c(S(),1),aA=iA.forwardRef(function(t,o){let n=dt(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,sA.jsx)(Gl,{ref:o,...t}):null})});var lA,bY,dA,pA=a(()=>{"use strict";"use client";lA=c(I(),1);Ro();fe();It();Me();bY={...Dn,...No},dA=lA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("open"),p=l.useState("mounted"),f=l.useState("transitionStatus");return se("div",t,{state:{open:d,transitionStatus:f},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:bY})})});function Hi(){let e=Om.useContext(yv);if(!e)throw new Error(je(59));return e}var Om,yv,uc=a(()=>{"use strict";"use client";Ft();Om=c(I(),1),yv=Om.createContext(void 0)});function fc(e,t){e&&Object.assign(e.style,t)}var Dm,Lm=a(()=>{"use strict";Dm={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var hn,yd,xY,uA,fA=a(()=>{"use strict";"use client";hn=c(I(),1);Gf();Ce();Ge();Ro();_x();Rw();uc();rw();Ps();Lm();ut();ft();dd();Cw();DT();yd=c(S(),1),xY={position:"fixed"},uA=hn.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:m,arrowPadding:h,sticky:b,disableAnchorTracking:v,alignItemWithTrigger:g=!0,collisionAvoidance:x=hE,style:y,...R}=t,w=dt(),_=Mm(),C=w.useState("open"),k=w.useState("mounted"),T=w.useState("modal"),P=w.useState("value"),O=w.useState("openMethod"),N=w.useState("positionerElement"),U=w.useState("triggerElement"),M=w.useState("isItemEqualToValue"),L=w.useState("transitionStatus"),A=hn.useRef(null),D=hn.useRef(null),[X,B]=hn.useState(g),V=k&&X&&O!=="touch";!k&&X!==g&&B(g),hn.useImperativeHandle(w.context.alignItemWithTriggerActiveRef,()=>V),OT((V||T)&&C,O==="touch",N,U);let H=im({anchor:n,floatingRootContext:_,positionMethod:s,mounted:k,side:l,sideOffset:p,align:d,alignOffset:f,arrowPadding:h,collisionBoundary:u,collisionPadding:m,sticky:b,disableAnchorTracking:v??V,collisionAvoidance:x,keepMounted:!0}),Y=V?"none":H.side,$=V?xY:H.positionerStyles,Q={open:C,side:Y,align:H.align,anchorHidden:H.anchorHidden};j(()=>{w.set("popupSide",H.side)},[w,H.side]);let F=w.useStateSetter("positionerElement"),W=am(t,Q,{styles:$,transitionStatus:L,props:R,refs:[o,F],hidden:!k,inert:!C}),Z=hn.useRef(0),K=q(oe=>{if(w.context.valuesRef.current.length===0)return;let be=Z.current;Z.current=oe.size;let ve=ue(te.none);if(be!==0&&!w.state.multiple&&P!==null&&ld(w.context.valuesRef.current,P,M)===-1){let xe=w.context.initialValueRef.current,ge=xe!=null&&ld(w.context.valuesRef.current,xe,M)!==-1?xe:null;w.context.setValue(ge,ve),ge===null&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null)}if(be!==0&&w.state.multiple&&Array.isArray(P)){let ce=P.filter(xe=>ld(w.context.valuesRef.current,xe,M)!==-1);ce.length!==P.length&&(w.context.setValue(ce,ve),ce.length===0&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null))}if(C&&V){w.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};fc(N,ce),fc(w.context.popupRef.current,ce)}}),me=hn.useMemo(()=>({...H,side:Y,alignItemWithTriggerActive:V,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:A,scrollDownArrowRef:D}),[H,Y,V,B]);return(0,yd.jsx)(hu,{elementsRef:w.context.listRef,labelsRef:w.context.labelsRef,onMapChange:K,children:(0,yd.jsxs)(yv.Provider,{value:me,children:[k&&T&&(0,yd.jsx)(qf,{inert:Qa(!C),cutout:U}),W]})})})});var wv,vv=a(()=>{"use strict";wv="--transform-origin"});function gA(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Vm(e){return ac(e.scrollHeight,e.clientHeight)}function hA(e){return td.getScale(e)}function wd(e,t,o){return e/o[t]}function Fm(e,t){return Hr({x:wd(e.x,"x",t),y:wd(e.y,"y",t),width:wd(e.width,"x",t),height:wd(e.height,"y",t)})}function wY(e){let{style:t}=e,o={};for(let[n,r]of bA)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of bA){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var bn,Hm,yY,xA,bA,yA=a(()=>{"use strict";"use client";bn=c(I(),1);Br();ar();an();Ge();jt();Ce();tr();rv();qo();Ro();fe();uc();gv();It();_i();Me();Lm();ut();ft();EP();rd();sm();Am();gI();tc();vv();Hm=c(S(),1),yY={...Dn,...No},xA=bn.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=dt(),p=d.useState("multiple"),f=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),m=Mm(),{side:h,align:b,alignItemWithTriggerActive:v,isPositioned:g,setControlledAlignItemWithTrigger:x}=Hi(),y=kP(!0)!=null,R=hr(),{nonce:w,disableStyleElements:_}=mI(),C=d.useState("id"),k=d.useState("open"),T=d.useState("openMethod"),P=d.useState("mounted"),O=d.useState("popupProps"),N=d.useState("transitionStatus"),U=d.useState("triggerElement"),M=d.useState("positionerElement"),L=d.useState("listElement"),A=bn.useRef(!1),D=bn.useRef(!1),X=bn.useRef({}),B=yo(),V=q(Q=>{if(!M||!d.context.popupRef.current||!D.current)return;let F=M.style.top==="0px",W=M.style.bottom==="0px";if(A.current||!v||!F&&!W){d.context.handleScrollArrowVisibility(Q);return}let Z=hA(M),K=wd(M.getBoundingClientRect().height,"y",Z),me=_e(M),oe=Fe(M),be=oe.getComputedStyle(M),ve=parseFloat(be.marginTop),ce=parseFloat(be.marginBottom),xe=gA(oe.getComputedStyle(d.context.popupRef.current)),ee=Math.min(me.documentElement.clientHeight-ve-ce,xe),ge=Q.scrollTop,ae=Vm(Q),Re=null,Xe=Ie=>{M.style.height=`${Ie}px`},le=F?ae-ge:ge,Ae=Math.min(K+le,ee);if(le<=Xo){let Ie=Hs(le,0,ee-K);Ie>0&&Xe(K+Ie),Q.scrollTop=F?ae:0,ee-(K+Ie)<=Xo&&(A.current=!0),d.context.handleScrollArrowVisibility(Q);return}if(ee-Ae>Xo)Re=F?1/0:0;else if(W&&ge<ae){let Ie=K+le-ee;Re=ge-(le-Ie)}let re=Math.ceil(Ae);if(re!==0&&Xe(re),Re!=null){let Ie=Hs(Re,0,Vm(Q));Math.abs(Q.scrollTop-Ie)>Xo&&(Q.scrollTop=Ie)}re>=ee-Xo&&(A.current=!0),d.context.handleScrollArrowVisibility(Q)});bn.useImperativeHandle(d.context.scrollHandlerRef,()=>V,[V]),Io({open:k,ref:d.context.popupRef,onComplete(){k&&d.context.onOpenChangeComplete(!0)}});let H={open:k,transitionStatus:N,side:h,align:b};j(()=>{!M||!d.context.popupRef.current||Object.keys(X.current).length||(X.current={top:M.style.top||"0",left:M.style.left||"0",right:M.style.right,height:M.style.height,bottom:M.style.bottom,minHeight:M.style.minHeight,maxHeight:M.style.maxHeight,marginTop:M.style.marginTop,marginBottom:M.style.marginBottom})},[d,M]),j(()=>{k||v||(D.current=!1,A.current=!1,fc(M,X.current))},[k,v,M]),j(()=>{let Q=d.context.popupRef.current;if(!k||!U||!M||!Q||v&&!g||d.state.transitionStatus==="ending")return;if(D.current=!0,Q.style.removeProperty(wv),!v){B.request(()=>d.context.handleScrollArrowVisibility(L||Q));return}let F=wY(Q);try{let W=d.context.selectedItemTextRef.current;W?.isConnected||(W=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let Z=d.context.valueRef.current,K=Fe(M),me=K.getComputedStyle(M),oe=K.getComputedStyle(Q),be=_e(U),ve=hA(U),ce=Fm(U.getBoundingClientRect(),ve),xe=Fm(M.getBoundingClientRect(),ve),ee=ce.height,ge=L||Q,ae=ge.scrollHeight,Re=parseFloat(oe.borderBottomWidth),Xe=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Ae=parseFloat(me.minHeight)||100,re=gA(oe),Ie=5,it=5,pt=20,z=be.documentElement.clientHeight-Xe-le,J=be.documentElement.clientWidth,Te=z-ce.bottom+ee,ie,pe=R==="rtl"?ce.right-xe.width:ce.left,Pt=0;if(W&&Z){let Mt=Fm(Z.getBoundingClientRect(),ve);ie=Fm(W.getBoundingClientRect(),ve),pe=xe.left+(R==="rtl"?Mt.right-ie.right:Mt.left-ie.left);let nn=Mt.top-ce.top+Mt.height/2;Pt=ie.top-xe.top+ie.height/2-nn}let ht=Te+Pt+le+Re,tt=Math.min(z,ht),Vt=z-Xe-le,jo=ht-tt,xi=J-it;M.style.left=`${Hs(pe,Ie,xi-xe.width)}px`,M.style.height=`${tt}px`,M.style.maxHeight="none",M.style.marginTop=`${Xe}px`,M.style.marginBottom=`${le}px`,Q.style.height="100%";let Dr=Vm(ge),zo=jo>=Dr-Xo;zo&&(tt=Math.min(z,xe.height)-(jo-Dr));let Pn=ce.top<pt||ce.bottom>z-pt||Math.ceil(tt)+Xo<Math.min(ae,Ae),on=(K.visualViewport?.scale??1)!==1&&Qe.engine.webkit;if(Pn||on){fc(M,X.current),x(!1);return}let In=Math.max(Ae,tt);if(zo){let Mt=Math.max(0,z-ht);M.style.top=xe.height>=Vt?"0":`${Mt}px`,M.style.height=`${tt}px`,ge.scrollTop=Vm(ge)}else M.style.bottom="0",ge.scrollTop=jo;if(ie){let Mt=xe.top,nn=xe.height,Zn=ie.top+ie.height/2,Jn=Hs(nn>0?(Zn-Mt)/nn*100:50,0,100);Q.style.setProperty(wv,`50% ${Jn}%`)}(In===z||tt>=re)&&(A.current=!0),d.context.handleScrollArrowVisibility(ge),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{F()}},[d,k,M,U,v,x,B,L,u,R,g]),bn.useEffect(()=>{if(!v||!M||!k)return;let Q=Fe(M);function F(W){d.context.setOpen(!1,ue(te.windowResize,W))}return Se(Q,"resize",F)},[d,v,M,k]);let Y={...L?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":f||void 0,id:`${C}-list`},onKeyDown(Q){y&&Ja.has(Q.key)&&Q.stopPropagation()},onScroll(Q){L||V(Q.currentTarget)},...v&&{style:L?{height:"100%"}:Dm},className:!L&&v?xd.className:void 0},$=se("div",t,{ref:[o,d.context.popupRef],state:H,stateAttributesMapping:yY,props:[O,Y,rc(N),l]});return(0,Hm.jsxs)(bn.Fragment,{children:[!_&&xd.getElement(w),(0,Hm.jsx)(Yl,{context:m,modal:!1,disabled:!P,openInteractionType:T,returnFocus:s,restoreFocus:!0,children:$})]})});bA=[["transform","none"],["scale","1"],["translate","0 0"]]});var wA,vA,_A=a(()=>{"use strict";"use client";wA=c(I(),1);Ro();uc();Me();gv();Lm();vA=wA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:f}=Hi(),u=l.useState("hasScrollArrows"),m=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(g){l.context.scrollHandlerRef.current?.(g.currentTarget)},...f&&{style:Dm},className:u&&m!=="touch"?xd.className:void 0},v=l.useStateSetter("listElement");return se("div",t,{ref:[o,v],props:[b,s]})})});function jm(){let e=Bm.useContext(_v);if(!e)throw new Error(je(57));return e}var Bm,_v,zm=a(()=>{"use strict";"use client";Ft();Bm=c(I(),1),_v=Bm.createContext(void 0)});var Hn,SA,RA,CA=a(()=>{"use strict";"use client";Hn=c(I(),1);Ce();Ro();rk();Me();zm();Nl();ut();ft();dd();cn();SA=c(S(),1),RA=Hn.memo(Hn.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...f}=t,u=Hn.useRef(null),m=nk({guess:!0,label:l,textRef:u}),h=dt(),{props:b,multiple:v,disabled:g,readOnly:x,isItemEqualToValue:y}=h.useState("itemRoot"),R=g||d,w=h.useState("isActive",m.index),_=h.useState("open"),C=h.useState("isSelected",s),k=h.useState("isSelectedByFocus",m.index),T=m.index,P=Hn.useRef(null);j(()=>{let H=h.context.valuesRef.current;return H[T]=s,()=>{delete H[T]}},[T,s,h]),j(()=>{let H=h.state.value,Y=h.state.selectedIndex,$=Y,Q;v&&Array.isArray(H)?($=Q2(T,s,h.context.valuesRef.current,H,y,Y),Q=$===T,T===Y&&!Q&&(h.context.selectedItemTextRef.current=null)):(Q=H!==void 0&&$r(s,H,y),Q&&($=T)),h.set("selectedIndex",$),Q&&u.current&&(h.context.selectedItemTextRef.current=u.current)},[T,v,y,h,s]);let O=Hn.useRef("mouse"),N=Hn.useRef(!1),{getButtonProps:U,buttonRef:M}=Wo({disabled:R,focusableWhenDisabled:!0,native:p,composite:!0}),L={disabled:R,selected:C,highlighted:w};function A(H){if(g||x)return;let Y=h.state.value;if(v){let $=Array.isArray(Y)?Y:[],Q=C?eT($,s,y):[...$,s];h.context.setValue(Q,ue(te.itemPress,H))}else h.context.setValue(s,ue(te.itemPress,H)),h.context.setOpen(!1,ue(te.itemPress,H))}function D(){h.context.selectionRef.current.dragY=0}let X={role:"option","aria-selected":C,tabIndex:_&&w?0:-1,onKeyDown(H){h.set("activeIndex",T),H.key===" "&&h.context.typingRef.current&&H.preventDefault()},onClick(H){let Y=O.current!=="touch",$=H.nativeEvent.pointerType,Q=Y&&cr(H.nativeEvent)&&($!==void 0||w),F=Y&&!Q&&!N.current;N.current=!1,!(R||F)&&A(H.nativeEvent)},onPointerEnter(H){O.current=H.pointerType},onPointerMove(H){if(H.pointerType==="mouse"&&H.buttons===1){let Y=h.context.selectionRef.current;Y.dragY+=H.movementY,Y.dragY**2>=64&&(Y.allowUnselectedMouseUp=!0)}},onPointerDown(H){O.current=H.pointerType,N.current=!0,D()},onMouseUp(){if(D(),R||O.current==="touch"||N.current)return;let H=!h.context.selectionRef.current.allowSelectedMouseUp&&C,Y=!h.context.selectionRef.current.allowUnselectedMouseUp&&!C;H||Y||(N.current=!0,P.current?.click(),N.current=!1)}},B=se("div",t,{ref:[M,o,m.ref,P],state:L,props:[b,X,f,U]}),V=Hn.useMemo(()=>({selected:C,index:T,textRef:u,selectedByFocus:k}),[C,T,u,k]);return(0,SA.jsx)(_v.Provider,{value:V,children:B})}))});var kA,EA,TA,PA=a(()=>{"use strict";"use client";kA=c(I(),1);zm();yP();EA=c(S(),1),TA=kA.forwardRef(function(t,o){let{selected:n}=jm();return t.keepMounted||n?(0,EA.jsx)(xP,{...t,selected:n,ref:o}):null})});var mc,IA,NA=a(()=>{"use strict";"use client";mc=c(I(),1);Ro();zm();Me();IA=mc.memo(mc.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=jm(),s=dt(),{render:l,className:d,style:p,...f}=t,u=mc.useCallback(h=>{h&&(n===0&&(s.context.firstItemTextRef.current=h),i&&(s.context.selectedItemTextRef.current=h))},[s,n,i]);return se("div",t,{ref:[u,o,r],props:f})}))});var AA,MA,OA=a(()=>{"use strict";"use client";AA=c(I(),1);uc();Ro();fe();Me();MA=AA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),{side:d,align:p,arrowRef:f,arrowStyles:u,arrowUncentered:m,alignItemWithTriggerActive:h}=Hi(),v={open:l.useState("open"),side:d,align:p,uncentered:m},g=se("div",t,{state:v,ref:[f,o],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:Da});return h?null:g})});function vY(e,t,o,n,r,i){if(t){let f=0,u=o+r-Xo;for(let b=0;b<e.length;b+=1){let v=e[b];if(v&&v.offsetTop>=u){f=b;break}}let m=Math.max(0,f-1),h=e[m];return m<f&&h?cc(h.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+Xo;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>l){s=Math.max(0,f-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?cc(p.offsetTop+p.offsetHeight-n+r,i):i}var DA,Um,Sv=a(()=>{"use strict";"use client";DA=c(I(),1);co();Ce();Ro();uc();Pa();_i();Me();It();Am();Um=DA.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",f=dt(),{side:u,scrollDownArrowRef:m,scrollUpArrowRef:h}=Hi(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",v=f.useState(b),g=f.useState("openMethod"),x=v&&g!=="touch",y=nt(),R=p?h:m,{mounted:w,transitionStatus:_,setMounted:C}=or(x);j(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),Io({open:x,ref:R,onComplete(){x||C(!1)}});let P=se("div",t,{ref:[o,R],state:{direction:s,visible:x,side:u,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(N){if(N.movementX===0&&N.movementY===0||y.isStarted())return;f.set("activeIndex",null);function U(){let M=f.state.listElement??f.context.popupRef.current;if(!M)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(M);let L=ac(M.scrollHeight,M.clientHeight),A=cc(M.scrollTop,L),D=A===(p?0:L),X=f.context.listRef.current;if(A!==M.scrollTop&&(M.scrollTop=A),D){y.clear();return}if(X.length>0){let B=R.current?.offsetHeight||0;M.scrollTop=vY(X,p,A,M.clientHeight,B,L)}y.start(40,U)}y.start(40,U)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:No});return w||l?P:null})});var LA,VA,FA,HA=a(()=>{"use strict";"use client";LA=c(I(),1);Sv();VA=c(S(),1),FA=LA.forwardRef(function(t,o){return(0,VA.jsx)(Um,{...t,ref:o,direction:"down"})})});var BA,jA,zA,UA=a(()=>{"use strict";"use client";BA=c(I(),1);Sv();jA=c(S(),1),zA=BA.forwardRef(function(t,o){return(0,jA.jsx)(Um,{...t,ref:o,direction:"up"})})});function WA(){let e=Wm.useContext(Rv);if(e===void 0)throw new Error(je(56));return e}var Wm,Rv,Cv=a(()=>{"use strict";"use client";Ft();Wm=c(I(),1),Rv=Wm.createContext(void 0)});var gc,$A,GA,qA=a(()=>{"use strict";"use client";gc=c(I(),1);Cv();Me();$A=c(S(),1),GA=gc.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=gc.useState(),p=gc.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),f=se("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,$A.jsx)(Rv.Provider,{value:p,children:f})})});var YA,KA,XA=a(()=>{"use strict";"use client";YA=c(I(),1);Ce();Ao();Cv();Me();KA=YA.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=WA(),p=at(s);return j(()=>(d(p),()=>{d(u=>u===p?void 0:u)}),[p,d]),se("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var ZA,JA=a(()=>{"use strict";"use client";FT();ZA=VT});var ze={};wt(ze,{Arrow:()=>MA,Backdrop:()=>dA,Group:()=>GA,GroupLabel:()=>KA,Icon:()=>nA,Item:()=>RA,ItemIndicator:()=>TA,ItemText:()=>IA,Label:()=>qN,List:()=>vA,Popup:()=>xA,Portal:()=>aA,Positioner:()=>uA,Root:()=>WN,ScrollDownArrow:()=>FA,ScrollUpArrow:()=>zA,Separator:()=>ZA,Trigger:()=>ZN,Value:()=>eA});var QA=a(()=>{"use strict";$N();YN();JN();tA();rA();cA();pA();fA();yA();_A();CA();PA();NA();OA();HA();UA();qA();XA();JA()});var eM=a(()=>{"use strict"});var ISe,tM=a(()=>{"use strict";fe();ISe=Ne.popupOpen});var ASe,MSe,OSe,DSe,oM=a(()=>{"use strict";fe();ASe=E.open,MSe=E.closed,OSe=E.startingStyle,DSe=E.endingStyle});var VSe,FSe,HSe,BSe,jSe,nM=a(()=>{"use strict";fe();VSe=E.open,FSe=E.closed,HSe=E.anchorHidden,BSe=E.side,jSe=E.align});var USe,WSe,$Se,GSe,qSe,YSe,rM=a(()=>{"use strict";fe();USe=E.open,WSe=E.closed,$Se=E.startingStyle,GSe=E.endingStyle,qSe=E.side,YSe=E.align});var iM=a(()=>{"use strict"});var XSe,ZSe,sM=a(()=>{"use strict";It();XSe=Pe.startingStyle,ZSe=Pe.endingStyle});var QSe,eRe,tRe,oRe,aM=a(()=>{"use strict";fe();QSe=E.open,eRe=E.closed,tRe=E.side,oRe=E.align});var rRe,iRe,sRe,cM=a(()=>{"use strict";fe();rRe=E.startingStyle,iRe=E.endingStyle,sRe=E.side});var cRe,lRe,dRe,lM=a(()=>{"use strict";fe();cRe=E.startingStyle,lRe=E.endingStyle,dRe=E.side});var go=a(()=>{"use strict";QA();xv();eM();tM();oM();vv();nM();rM();iM();sM();aM();cM();lM();Li()});var dM=a(()=>{"use strict";Li()});var pM=a(()=>{"use strict"});var uM=a(()=>{"use strict"});var fM=a(()=>{"use strict"});var mM=a(()=>{"use strict"});var gM=a(()=>{"use strict"});var hM=a(()=>{"use strict"});var bM=a(()=>{"use strict"});var xM=a(()=>{"use strict";uM();fM();mM();gM();hM();pM();bM()});function yM(){let e=$m.useContext(kv);if(e===void 0)throw new Error(je(63));return e}var $m,kv,Ev=a(()=>{"use strict";"use client";Ft();$m=c(I(),1),kv=$m.createContext(void 0)});var wM,vM,Tv=a(()=>{"use strict";wM="data-checked",vM="data-unchecked"});var Gm,Pv=a(()=>{"use strict";Yo();Tv();Gm={...Dt,checked(e){return e?{[wM]:""}:{[vM]:""}}}});var zs,vd,SM,RM=a(()=>{"use strict";"use client";zs=c(I(),1);mu();gs();Ce();Vu();bt();Me();Ao();Nl();Ev();Pv();Ex();So();tm();pd();Gr();fn();nP();ud();ut();ft();ec();vd=c(S(),1),SM=zs.forwardRef(function(t,o){let{checked:n,className:r,defaultChecked:i,"aria-labelledby":s,form:l,id:d,inputRef:p,name:f,nativeButton:u=!1,onCheckedChange:m,readOnly:h=!1,required:b=!1,disabled:v=!1,render:g,uncheckedValue:x,value:y,style:R,...w}=t,{clearErrors:_}=fo(),{state:C,setTouched:k,setDirty:T,validityData:P,setFilled:O,validationMode:N,disabled:U,name:M,validation:L}=lt(),{labelId:A}=_t(),D=U||v,X=M??f,B=zs.useRef(null),V=Po(B,p,L.inputRef),H=zs.useRef(null),Y=oc(D,H),$=at(),Q=Di({id:d}),F=u?void 0:Q,[W,Z]=xs({controlled:n,default:!!i,name:"Switch",state:"checked"});Oi(H,$,W,void 0,!D,f),j(()=>{O(W)},[W,O]),gr(W,()=>{_(X),T(W!==P.initialValue),L.change(W)});let{getButtonProps:K,buttonRef:me}=Wo({disabled:D,native:u}),oe=oP(s,A,B,!u,F,w["aria-label"]),be={id:u?Q:$,role:"switch","aria-checked":W,"aria-readonly":h||void 0,"aria-required":b||void 0,"aria-labelledby":oe,onFocus(){Y(!0)},onBlur(){let ee=B.current;!ee||D||(k(!0),Y(!1),N==="onBlur"&&L.commit(ee.checked))},onClick(ee){if(h||D)return;ee.preventDefault();let ge=B.current;ge&&Na(ge,ee)}},ve={...L.getValidationProps(D),checked:W,disabled:D,form:l,id:F,name:X,required:b,style:X?Lu:La,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:V,onChange(ee){if(ee.nativeEvent.defaultPrevented)return;if(h){ee.preventDefault();return}let ge=ee.currentTarget.checked,ae=ue(te.none,ee.nativeEvent);m?.(ge,ae),!ae.isCanceled&&Z(ge)},onClick(ee){ee.stopPropagation()},onFocus(){H.current?.focus()},...y!==void 0?{value:y}:Ve},ce=zs.useMemo(()=>({...C,checked:W,disabled:D,readOnly:h,required:b}),[C,W,D,h,b]),xe=se("span",t,{state:ce,ref:[o,H,me],props:[be,w,K,ee=>L.getValidationProps(D,ee)],stateAttributesMapping:Gm});return(0,vd.jsxs)(kv.Provider,{value:ce,children:[xe,!W&&X&&x!==void 0&&(0,vd.jsx)("input",{type:"hidden",form:l,name:X,value:x,disabled:D}),(0,vd.jsx)("input",{...ve,suppressHydrationWarning:!0})]})})});var CM,kM,EM=a(()=>{"use strict";"use client";CM=c(I(),1);Ev();Me();Pv();kM=CM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=yM();return se("span",t,{state:l,ref:o,stateAttributesMapping:Gm,props:s})})});var _d={};wt(_d,{Root:()=>SM,Thumb:()=>kM});var TM=a(()=>{"use strict";RM();EM()});var PM=a(()=>{"use strict"});var Iv=a(()=>{"use strict";TM();Tv();PM()});var IM=a(()=>{"use strict"});var NM=a(()=>{"use strict"});var YRe,KRe,AM=a(()=>{"use strict";It();YRe=Pe.startingStyle,KRe=Pe.endingStyle});var MM=a(()=>{"use strict"});var OM=a(()=>{"use strict"});var DM=a(()=>{"use strict"});var LM=a(()=>{"use strict"});var VM=a(()=>{"use strict";MM();IM();OM();NM();DM();AM();LM()});var FM=a(()=>{"use strict"});var HM=a(()=>{"use strict"});var JRe,QRe,BM=a(()=>{"use strict";It();JRe=Pe.startingStyle,QRe=Pe.endingStyle});var jM=a(()=>{"use strict"});var zM=a(()=>{"use strict"});var UM=a(()=>{"use strict"});var WM=a(()=>{"use strict"});var $M=a(()=>{"use strict"});var GM=a(()=>{"use strict"});var qM=a(()=>{"use strict"});var YM=a(()=>{"use strict"});var tCe,oCe,nCe,KM=a(()=>{"use strict";fe();tCe=E.anchorHidden,oCe=E.side,nCe=E.align});var iCe,sCe,XM=a(()=>{"use strict";fe();iCe=E.side,sCe=E.align});var ZM=a(()=>{"use strict";jM();FM();zM();HM();BM();UM();WM();$M();GM();qM();YM();KM();XM()});var JM=a(()=>{"use strict"});var QM=a(()=>{"use strict";JM()});var e6=a(()=>{"use strict"});var t6=a(()=>{"use strict";e6()});var o6=a(()=>{"use strict"});var n6=a(()=>{"use strict"});var r6=a(()=>{"use strict"});var i6=a(()=>{"use strict"});var s6=a(()=>{"use strict"});var a6=a(()=>{"use strict"});var c6=a(()=>{"use strict"});var l6=a(()=>{"use strict";o6();n6();r6();i6();s6();a6();c6()});function xn(e){let t=qm.useContext(Nv);if(t===void 0&&!e)throw new Error(je(72));return t}var qm,Nv,Bi=a(()=>{"use strict";"use client";Ft();qm=c(I(),1),Nv=qm.createContext(void 0)});function u6(){let e=new ur,t=new Za(Object.freeze(f6(void 0,e)),Object.freeze(m6(e)),p6);return Object.assign(t,{setOpen:Le,cancelPendingOpen:Le})}function f6(e,t,o,n=!1){return{...gf(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function m6(e){return{popupRef:d6.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var d6,p6,Ym,Av=a(()=>{"use strict";d6=c(I(),1);Ga();bt();ut();ft();Ky();un();p6={...hf,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Ym=class extends pn{constructor(t,o,n){let r=new ur;super(f6(t,r,o,n),m6(r),p6)}setOpen=(t,o)=>{VE(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ue(te.triggerPress,t))}}});function gK({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=As(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=ly(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=hc.useMemo(()=>ot(i.reference,r.reference),[i.reference,r.reference]);return sf(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Ve}),null}var hc,Sd,g6,h6=a(()=>{"use strict";"use client";hc=c(I(),1);$a();bt();Ce();Bi();qo();ut();un();wi();Av();ft();Sd=c(S(),1),g6=Ql(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:f,triggerId:u,defaultTriggerId:m=null,children:h}=t,b=ef((N,U)=>new Ym({open:n,openProp:r,activeTriggerId:m,triggerIdProp:u},N,U));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",u),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let v=b.useState("open"),g=!o&&v,x=b.useState("activeTriggerId"),y=b.useState("mounted"),R=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),nf(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:_}=rf(g,b),C=b.useState("isInstantPhase"),k=b.useState("instantType"),T=b.useState("lastOpenChangeReason"),P=hc.useRef(null);j(()=>{v&&o&&b.setOpen(!1,ue(te.disabled))},[v,o,b]),j(()=>{_==="ending"&&T===te.none||_!=="ending"&&C?(k!=="delay"&&(P.current=k),b.set("instantType","delay")):P.current!==null&&(b.set("instantType",P.current),P.current=null)},[_,C,T,k,b]),j(()=>{g&&x==null&&b.set("payload",void 0)},[b,x,g]),hc.useImperativeHandle(l,()=>({unmount:w,close:()=>b.setOpen(!1,ue(te.imperativeAction))}),[w,b]);let O=g||y||!o&&s!=="none";return(0,Sd.jsxs)(Nv.Provider,{value:b,children:[f&&(0,Sd.jsx)(tf,{handle:f,store:b}),O&&(0,Sd.jsx)(gK,{store:b,disabled:o,trackCursorAxis:s}),typeof h=="function"?h({payload:R}):h]})})});function b6(){return Km.useContext(Mv)}var Km,Mv,Ov=a(()=>{"use strict";"use client";Km=c(I(),1),Mv=Km.createContext(void 0)});function y6(e){let t=Ke(e);return Ee(t)?t:null}var Xm,x6,w6,v6=a(()=>{"use strict";"use client";Ft();Xm=c(I(),1);ct();$a();co();Ci();Bi();fe();Me();un();Ao();Ov();qo();vo();cn();ut();ft();wf();Vl();Mu();x6="data-base-ui-tooltip-trigger";w6=lf(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:f=!0,closeDelay:u,id:m,...h}=t,b=xn(!0),g=bf(s)??b;if(!g)throw new Error(je(82));let x=at(m),y=g.useState("isTriggerActive",x),R=g.useState("isOpenedByTrigger",x),w=g.useState("floatingRootContext"),_=Xm.useRef(null),C=u??0,{registerTrigger:k,isMountedByThisTrigger:T}=of(x,_,g,{payload:l,closeOnClick:f,closeDelay:C}),P=b6(),{activeIdRef:O,delayRef:N,isInstantPhase:U,hasProvider:M}=Xx(w,{open:R}),L=Ka(w);g.useSyncedValue("isInstantPhase",U);let A=g.useState("disabled"),D=d??A,X=Je(D),B=g.useState("trackCursorAxis"),V=g.useState("disableHoverablePopup"),H=Xm.useRef(!1),Y=nt(),$=Xm.useRef(void 0);function Q(){return M&&O.current!=null?0:p??P??600}function F(ce){let xe=_.current;if(!xe||!ce)return!1;let ee=On(ce,`[${x6}]`);return ee!==null&&ee!==xe&&de(xe,ee)}function W(ce){let xe=F(ce);return H.current=xe,xe&&(L.openChangeTimeout.clear(),L.restTimeout.clear(),L.restTimeoutPending=!1,Y.clear()),xe}let Z=Ay(w,{enabled:!D,mouseOnly:!0,move:!1,handleClose:!V&&B!=="both"?Ly():null,restMs:Q,delay(){return u==null&&M?{close:Ln(N.current,"close")}:{close:C}},triggerElementRef:_,isActiveTrigger:y,isClosing:()=>g.select("transitionStatus")==="ending",shouldOpen(){return!H.current}}),K=Ty(w,{enabled:!D}).reference,me=ce=>{let xe=H.current,ee=y6(ce),ge=W(ee),ae=_.current,Re=ae&&ee&&de(ae,ee);if(ge&&g.select("open")&&g.select("lastOpenChangeReason")===te.triggerHover){g.setOpen(!1,ue(te.triggerHover,ce));return}if(xe&&!ge&&Re&&!X.current&&!g.select("open")&&ae&&$o($.current)){let Xe=()=>{!H.current&&!X.current&&!g.select("open")&&g.setOpen(!0,ue(te.triggerHover,ce,ae))},le=Q();le===0?(Y.clear(),Xe()):Y.start(le,Xe)}},oe=g.useState("appliedTriggerProps",T||B!=="none");return se("button",t,{state:{open:R},ref:[o,k,_],props:[Z,K,oe,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){F(y6(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){H.current=!1,Y.clear(),$.current=void 0},onPointerEnter(ce){$.current=ce.pointerType},onPointerDown(ce){$.current=ce.pointerType,g.set("closeOnClick",f),f&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},onClick(ce){f&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},id:x,[Dl]:D?"":void 0,[x6]:D?void 0:""},h],stateAttributesMapping:Oa})})});function _6(){let e=Zm.useContext(Dv);if(e===void 0)throw new Error(je(70));return e}var Zm,Dv,Lv=a(()=>{"use strict";"use client";Ft();Zm=c(I(),1),Dv=Zm.createContext(void 0)});var S6,Vv,R6,C6=a(()=>{"use strict";"use client";S6=c(I(),1);Bi();Lv();iN();Vv=c(S(),1),R6=S6.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return xn().useState("mounted")||n?(0,Vv.jsx)(Dv.Provider,{value:n,children:(0,Vv.jsx)(rN,{ref:o,...r})}):null})});function bc(){let e=Jm.useContext(Fv);if(e===void 0)throw new Error(je(71));return e}var Jm,Fv,Rd=a(()=>{"use strict";"use client";Ft();Jm=c(I(),1),Fv=Jm.createContext(void 0)});var Qm,k6,E6,T6=a(()=>{"use strict";"use client";Qm=c(I(),1);Bi();Rd();Rw();Lv();Ps();Cw();k6=c(S(),1),E6=Qm.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:m=5,arrowPadding:h=5,sticky:b=!1,disableAnchorTracking:v=!1,collisionAvoidance:g=bE,style:x,...y}=t,R=xn(),w=_6(),_=R.useState("open"),C=R.useState("mounted"),k=R.useState("trackCursorAxis"),T=R.useState("disableHoverablePopup"),P=R.useState("floatingRootContext"),O=R.useState("instantType"),N=R.useState("transitionStatus"),U=R.useState("adaptiveOrigin"),M=im({anchor:i,positionMethod:s,floatingRootContext:P,mounted:C,side:l,sideOffset:p,align:d,alignOffset:f,collisionBoundary:u,collisionPadding:m,sticky:b,arrowPadding:h,disableAnchorTracking:v,keepMounted:w,collisionAvoidance:g,adaptiveOrigin:U}),L=Qm.useMemo(()=>({open:_,side:M.side,align:M.align,anchorHidden:M.anchorHidden,instant:k!=="none"?"tracking-cursor":O}),[_,M.side,M.align,M.anchorHidden,k,O]),A=am(t,L,{styles:M.positionerStyles,transitionStatus:N,props:y,refs:[o,R.useStateSetter("positionerElement")],hidden:!C,inert:!_||k==="both"||T});return(0,k6.jsx)(Fv.Provider,{value:M,children:A})})});var P6,I6,N6=a(()=>{"use strict";"use client";P6=c(I(),1);Bi();Rd();fe();_i();Me();sm();qo();un();I6=P6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=xn(),{side:d,align:p}=bc(),f=l.useState("open"),u=l.useState("instantType"),m=l.useState("transitionStatus"),h=l.useState("popupProps"),b=l.useState("floatingRootContext"),v=l.useState("disabled"),g=l.useState("closeDelay");Io({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}}),Ny(b,{enabled:!v,closeDelay:g});let x=l.useStateSetter("popupElement");return se("div",t,{state:{open:f,side:d,align:p,instant:u,transitionStatus:m},ref:[o,l.context.popupRef,x],props:[Ua,h,rc(m),s],stateAttributesMapping:Da})})});var A6,M6,O6=a(()=>{"use strict";"use client";A6=c(I(),1);Rd();fe();Me();Bi();M6=A6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=xn(),{arrowRef:d,side:p,align:f,arrowUncentered:u,arrowStyles:m}=bc(),h=l.useState("open"),b=l.useState("instantType");return se("div",t,{state:{open:h,side:p,align:f,uncentered:u,instant:b},ref:[o,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:Dn})})});var D6,Hv,L6,V6=a(()=>{"use strict";"use client";D6=c(I(),1);qo();Ov();Hv=c(S(),1),L6=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=D6.useMemo(()=>({open:o,close:n}),[o,n]);return(0,Hv.jsx)(Mv.Provider,{value:o,children:(0,Hv.jsx)(Kx,{delay:i,timeoutMs:r,children:t.children})})}});var F6,H6,B6=a(()=>{"use strict";"use client";F6=c(I(),1);Bi();Rd();Me();GP();H6=F6.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=xn(),p=bc(),f=d.useState("instantType"),{children:u,state:m}=$P({store:d,side:p.side,children:s}),h={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:f};return se("div",t,{state:h,ref:o,props:[l,{children:u}],stateAttributesMapping:WP})})});function j6(){return new Cd}var Cd,z6=a(()=>{"use strict";Av();Ju();Cd=class extends za{constructor(){super(u6(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Rt={};wt(Rt,{Arrow:()=>M6,Handle:()=>Cd,Popup:()=>I6,Portal:()=>R6,Positioner:()=>E6,Provider:()=>L6,Root:()=>g6,Trigger:()=>w6,Viewport:()=>H6,createHandle:()=>j6});var U6=a(()=>{"use strict";h6();v6();C6();T6();N6();O6();V6();B6();z6()});var W6=a(()=>{"use strict"});var Yke,Kke,Xke,Zke,Jke,$6=a(()=>{"use strict";fe();Yke=E.open,Kke=E.closed,Xke=E.anchorHidden,Zke=E.side,Jke=E.align});var eEe,tEe,oEe,nEe,rEe,iEe,G6=a(()=>{"use strict";fe();eEe=E.open,tEe=E.closed,oEe=E.startingStyle,nEe=E.endingStyle,rEe=E.side,iEe=E.align});var aEe,cEe,lEe,dEe,q6=a(()=>{"use strict";fe();aEe=E.open,cEe=E.closed,lEe=E.side,dEe=E.align});var Y6=a(()=>{"use strict"});var K6=a(()=>{"use strict"});var Bn=a(()=>{"use strict";U6();Mu();W6();$6();G6();q6();Y6();K6()});function ho(e){return se(e.defaultTagName??"div",e,e)}var X6=a(()=>{"use strict";Me()});var Z6=a(()=>{"use strict";X6()});var br=a(()=>{"use strict";vk();G2();XT();qC();Mw();sP();pP();gP();RP();fI();hI();Vi();ym();PI();gn();r4();i4();Pm();dI();b4();wi();y4();N4();B4();W4();tN();gN();_N();TN();mv();jN();go();dM();xM();Iv();VM();ZM();QM();t6();l6();Bn();Z6();});var Yr=Ze((i5e,J6)=>{"use strict";J6.exports=window.wp.compose});function jv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&SK(document)),e.__wpStyleRuntime}function _K(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Bv}]`))if(o.getAttribute(Bv)===t)return!0;return!1}function Q6(e,t,o){if(!e.head)return;let n=jv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(_K(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Bv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function SK(e){let t=jv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)Q6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function RK(e,t){let o=jv();o.styles.set(e,t);for(let n of o.documents.keys())Q6(n,e,t)}var Bv,zv,e9=a(()=>{"use strict";Bv="data-wp-hash";typeof process>"u",RK("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");zv={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var t9,Uv,Wv,o9=a(()=>{"use strict";we();t9=c(ye(),1);e9();Uv=c(S(),1),Wv=(0,t9.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,Uv.jsx)("svg",{className:G(zv.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,Uv.jsx)("path",{className:zv.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var $v=a(()=>{"use strict";o9()});function qv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kK(document)),e.__wpStyleRuntime}function CK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Gv}]`))if(o.getAttribute(Gv)===t)return!0;return!1}function n9(e,t,o){if(!e.head)return;let n=qv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(CK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Gv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function kK(e){let t=qv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)n9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function EK(e,t){let o=qv();o.styles.set(e,t);for(let n of o.documents.keys())n9(n,e,t)}var Gv,Lo,eg=a(()=>{"use strict";Gv="data-wp-hash";typeof process>"u",EK("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Lo={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function Kv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&PK(document)),e.__wpStyleRuntime}function TK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Yv}]`))if(o.getAttribute(Yv)===t)return!0;return!1}function r9(e,t,o){if(!e.head)return;let n=Kv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(TK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Yv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function PK(e){let t=Kv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)r9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function IK(e,t){let o=Kv();o.styles.set(e,t);for(let n of o.documents.keys())r9(n,e,t)}var Yv,ji,kd=a(()=>{"use strict";Yv="data-wp-hash";typeof process>"u",IK("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");ji={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as NK}from"@wordpress/a11y";var tg,i9,og,s9,a9=a(()=>{"use strict";Mw();we();tg=c(ye(),1),i9=c($e(),1);$v();eg();Lr();kd();nr();og=c(S(),1),s9=(0,tg.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,i9.__)("Loading"),children:p,...f},u){let m=G(Ht.button,lo["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Lo.button,Lo[`is-${t}`],Lo[`is-${o}`],Lo[`is-${n}`],l&&Lo["is-loading"],r);return(0,tg.useEffect)(()=>{l&&d&&NK(d)},[l,d]),(0,og.jsxs)(Aw,{ref:u,className:m,focusableWhenDisabled:i,disabled:s??l,...f,children:[p,l&&o!=="unstyled"&&(0,og.jsx)(Wv,{className:Lo.spinner})]})})});var ne=Ze((S5e,c9)=>{"use strict";c9.exports=window.wp.primitives});var l9,d9,p9,qe,u9=a(()=>{"use strict";l9=c(ye(),1),d9=c(ne(),1),p9=c(S(),1),qe=(0,l9.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,p9.jsx)(d9.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var zi=a(()=>{"use strict";u9()});var f9,m9,Ed,Xv=a(()=>{"use strict";we();f9=c(ye(),1);zi();eg();m9=c(S(),1),Ed=(0,f9.forwardRef)(function({className:t,icon:o,...n},r){return(0,m9.jsx)(qe,{ref:r,icon:o,className:G(Lo.icon,t),size:24,...n})})});var bo,Zv=a(()=>{"use strict";a9();Xv();Ed.displayName="Button.Icon";bo=Object.assign(s9,{Icon:Ed})});var ng,Jv,Td,g9=a(()=>{"use strict";ng=c(ne(),1),Jv=c(S(),1),Td=(0,Jv.jsx)(ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Jv.jsx)(ng.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var rg,Qv,xc,h9=a(()=>{"use strict";rg=c(ne(),1),Qv=c(S(),1),xc=(0,Qv.jsx)(rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Qv.jsx)(rg.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var ig,e1,Pd,b9=a(()=>{"use strict";ig=c(ne(),1),e1=c(S(),1),Pd=(0,e1.jsx)(ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e1.jsx)(ig.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var sg,t1,o1,x9=a(()=>{"use strict";sg=c(ne(),1),t1=c(S(),1),o1=(0,t1.jsx)(sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t1.jsx)(sg.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var ag,n1,yc,y9=a(()=>{"use strict";ag=c(ne(),1),n1=c(S(),1),yc=(0,n1.jsx)(ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n1.jsx)(ag.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var cg,r1,i1,w9=a(()=>{"use strict";cg=c(ne(),1),r1=c(S(),1),i1=(0,r1.jsx)(cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r1.jsx)(cg.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Id,Nd,Ad,v9=a(()=>{"use strict";Id=c(ne(),1),Nd=c(S(),1),Ad=(0,Nd.jsxs)(Id.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Nd.jsx)(Id.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Nd.jsx)(Id.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var lg,s1,a1,_9=a(()=>{"use strict";lg=c(ne(),1),s1=c(S(),1),a1=(0,s1.jsx)(lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s1.jsx)(lg.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var dg,c1,Ui,S9=a(()=>{"use strict";dg=c(ne(),1),c1=c(S(),1),Ui=(0,c1.jsx)(dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c1.jsx)(dg.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Md,Od,l1,R9=a(()=>{"use strict";Md=c(ne(),1),Od=c(S(),1),l1=(0,Od.jsxs)(Md.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Od.jsx)(Md.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Od.jsx)(Md.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var Us,Ws,pg,C9=a(()=>{"use strict";Us=c(ne(),1),Ws=c(S(),1),pg=(0,Ws.jsxs)(Us.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ws.jsx)(Us.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,Ws.jsx)(Us.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,Ws.jsx)(Us.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,Ws.jsx)(Us.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var ug,d1,p1,k9=a(()=>{"use strict";ug=c(ne(),1),d1=c(S(),1),p1=(0,d1.jsx)(ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d1.jsx)(ug.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var fg,u1,Wi,E9=a(()=>{"use strict";fg=c(ne(),1),u1=c(S(),1),Wi=(0,u1.jsx)(fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u1.jsx)(fg.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var mg,f1,Dd,T9=a(()=>{"use strict";mg=c(ne(),1),f1=c(S(),1),Dd=(0,f1.jsx)(mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f1.jsx)(mg.Path,{d:"M7 12L10 15L17 8"})})});var gg,m1,g1,P9=a(()=>{"use strict";gg=c(ne(),1),m1=c(S(),1),g1=(0,m1.jsx)(gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m1.jsx)(gg.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var hg,h1,$s,I9=a(()=>{"use strict";hg=c(ne(),1),h1=c(S(),1),$s=(0,h1.jsx)(hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h1.jsx)(hg.Path,{d:"M7 11L12 15L17 11"})})});var bg,b1,x1,N9=a(()=>{"use strict";bg=c(ne(),1),b1=c(S(),1),x1=(0,b1.jsx)(bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b1.jsx)(bg.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var xg,y1,Gs,A9=a(()=>{"use strict";xg=c(ne(),1),y1=c(S(),1),Gs=(0,y1.jsx)(xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y1.jsx)(xg.Path,{d:"M14 6.5L9 12L14 17.5"})})});var yg,w1,v1,M9=a(()=>{"use strict";yg=c(ne(),1),w1=c(S(),1),v1=(0,w1.jsx)(yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w1.jsx)(yg.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var wg,_1,Ld,O9=a(()=>{"use strict";wg=c(ne(),1),_1=c(S(),1),Ld=(0,_1.jsx)(wg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_1.jsx)(wg.Path,{d:"M10 6.5L15 12L10 17.5"})})});var vg,S1,R1,D9=a(()=>{"use strict";vg=c(ne(),1),S1=c(S(),1),R1=(0,S1.jsx)(vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S1.jsx)(vg.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var _g,C1,k1,L9=a(()=>{"use strict";_g=c(ne(),1),C1=c(S(),1),k1=(0,C1.jsx)(_g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C1.jsx)(_g.Path,{d:"M5 19L19 5M19 19L5 5"})})});var Sg,E1,T1,V9=a(()=>{"use strict";Sg=c(ne(),1),E1=c(S(),1),T1=(0,E1.jsx)(Sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E1.jsx)(Sg.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var Rg,P1,Cg,F9=a(()=>{"use strict";Rg=c(ne(),1),P1=c(S(),1),Cg=(0,P1.jsx)(Rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,P1.jsx)(Rg.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var wc,vc,I1,H9=a(()=>{"use strict";wc=c(ne(),1),vc=c(S(),1),I1=(0,vc.jsxs)(wc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,vc.jsx)(wc.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,vc.jsx)(wc.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,vc.jsx)(wc.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var kg,N1,Kr,B9=a(()=>{"use strict";kg=c(ne(),1),N1=c(S(),1),Kr=(0,N1.jsx)(kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,N1.jsx)(kg.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Vd,Fd,Hd,j9=a(()=>{"use strict";Vd=c(ne(),1),Fd=c(S(),1),Hd=(0,Fd.jsxs)(Vd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Fd.jsx)(Vd.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Fd.jsx)(Vd.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var Eg,A1,Tg,z9=a(()=>{"use strict";Eg=c(ne(),1),A1=c(S(),1),Tg=(0,A1.jsx)(Eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,A1.jsx)(Eg.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Pg,M1,O1,U9=a(()=>{"use strict";Pg=c(ne(),1),M1=c(S(),1),O1=(0,M1.jsx)(Pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,M1.jsx)(Pg.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Ig,D1,L1,W9=a(()=>{"use strict";Ig=c(ne(),1),D1=c(S(),1),L1=(0,D1.jsx)(Ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,D1.jsx)(Ig.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Bd,jd,Ng,$9=a(()=>{"use strict";Bd=c(ne(),1),jd=c(S(),1),Ng=(0,jd.jsxs)(Bd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,jd.jsx)(Bd.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,jd.jsx)(Bd.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Ag,V1,F1,G9=a(()=>{"use strict";Ag=c(ne(),1),V1=c(S(),1),F1=(0,V1.jsx)(Ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,V1.jsx)(Ag.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Mg,H1,Xr,q9=a(()=>{"use strict";Mg=c(ne(),1),H1=c(S(),1),Xr=(0,H1.jsx)(Mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,H1.jsx)(Mg.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Og,B1,_c,Y9=a(()=>{"use strict";Og=c(ne(),1),B1=c(S(),1),_c=(0,B1.jsx)(Og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,B1.jsx)(Og.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var zd,Ud,j1,K9=a(()=>{"use strict";zd=c(ne(),1),Ud=c(S(),1),j1=(0,Ud.jsxs)(zd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ud.jsx)(zd.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Ud.jsx)(zd.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Wd,$d,Gd,X9=a(()=>{"use strict";Wd=c(ne(),1),$d=c(S(),1),Gd=(0,$d.jsxs)(Wd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,$d.jsx)(Wd.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,$d.jsx)(Wd.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Dg,z1,Sc,Z9=a(()=>{"use strict";Dg=c(ne(),1),z1=c(S(),1),Sc=(0,z1.jsx)(Dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,z1.jsx)(Dg.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Lg,U1,qs,J9=a(()=>{"use strict";Lg=c(ne(),1),U1=c(S(),1),qs=(0,U1.jsx)(Lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,U1.jsx)(Lg.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Vg,W1,$1,Q9=a(()=>{"use strict";Vg=c(ne(),1),W1=c(S(),1),$1=(0,W1.jsx)(Vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,W1.jsx)(Vg.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Fg,G1,q1,e8=a(()=>{"use strict";Fg=c(ne(),1),G1=c(S(),1),q1=(0,G1.jsx)(Fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,G1.jsx)(Fg.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Hg,Y1,K1,t8=a(()=>{"use strict";Hg=c(ne(),1),Y1=c(S(),1),K1=(0,Y1.jsx)(Hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Y1.jsx)(Hg.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Bg,X1,jg,o8=a(()=>{"use strict";Bg=c(ne(),1),X1=c(S(),1),jg=(0,X1.jsx)(Bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,X1.jsx)(Bg.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var zg,Z1,J1,n8=a(()=>{"use strict";zg=c(ne(),1),Z1=c(S(),1),J1=(0,Z1.jsx)(zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Z1.jsx)(zg.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var qd,Yd,Ug,r8=a(()=>{"use strict";qd=c(ne(),1),Yd=c(S(),1),Ug=(0,Yd.jsxs)(qd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Yd.jsx)(qd.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Yd.jsx)(qd.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Wg,Q1,e0,i8=a(()=>{"use strict";Wg=c(ne(),1),Q1=c(S(),1),e0=(0,Q1.jsx)(Wg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q1.jsx)(Wg.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var $g,t0,Gg,s8=a(()=>{"use strict";$g=c(ne(),1),t0=c(S(),1),Gg=(0,t0.jsx)($g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t0.jsx)($g.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Kd,Xd,qg,a8=a(()=>{"use strict";Kd=c(ne(),1),Xd=c(S(),1),qg=(0,Xd.jsxs)(Kd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Xd.jsx)(Kd.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Xd.jsx)(Kd.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Yg,o0,Rc,c8=a(()=>{"use strict";Yg=c(ne(),1),o0=c(S(),1),Rc=(0,o0.jsx)(Yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o0.jsx)(Yg.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Zd,Jd,Kg,l8=a(()=>{"use strict";Zd=c(ne(),1),Jd=c(S(),1),Kg=(0,Jd.jsxs)(Zd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Jd.jsx)(Zd.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,Jd.jsx)(Zd.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var Qd,ep,Cc,d8=a(()=>{"use strict";Qd=c(ne(),1),ep=c(S(),1),Cc=(0,ep.jsxs)(Qd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ep.jsx)(Qd.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,ep.jsx)(Qd.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Xg,n0,$i,p8=a(()=>{"use strict";Xg=c(ne(),1),n0=c(S(),1),$i=(0,n0.jsx)(Xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n0.jsx)(Xg.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Zg,r0,i0,u8=a(()=>{"use strict";Zg=c(ne(),1),r0=c(S(),1),i0=(0,r0.jsx)(Zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r0.jsx)(Zg.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Jg,s0,a0,f8=a(()=>{"use strict";Jg=c(ne(),1),s0=c(S(),1),a0=(0,s0.jsx)(Jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s0.jsx)(Jg.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Qg,c0,kc,m8=a(()=>{"use strict";Qg=c(ne(),1),c0=c(S(),1),kc=(0,c0.jsx)(Qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c0.jsx)(Qg.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var tp,op,l0,g8=a(()=>{"use strict";tp=c(ne(),1),op=c(S(),1),l0=(0,op.jsxs)(tp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,op.jsx)(tp.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,op.jsx)(tp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var eh,d0,p0,h8=a(()=>{"use strict";eh=c(ne(),1),d0=c(S(),1),p0=(0,d0.jsx)(eh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d0.jsx)(eh.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var th,u0,oh,b8=a(()=>{"use strict";th=c(ne(),1),u0=c(S(),1),oh=(0,u0.jsx)(th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u0.jsx)(th.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var nh,f0,Ec,x8=a(()=>{"use strict";nh=c(ne(),1),f0=c(S(),1),Ec=(0,f0.jsx)(nh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f0.jsx)(nh.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var rh,m0,ih,y8=a(()=>{"use strict";rh=c(ne(),1),m0=c(S(),1),ih=(0,m0.jsx)(rh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m0.jsx)(rh.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var sh,g0,Ys,w8=a(()=>{"use strict";sh=c(ne(),1),g0=c(S(),1),Ys=(0,g0.jsx)(sh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g0.jsx)(sh.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var ah,h0,Zr,v8=a(()=>{"use strict";ah=c(ne(),1),h0=c(S(),1),Zr=(0,h0.jsx)(ah.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h0.jsx)(ah.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var ch,b0,Tc,_8=a(()=>{"use strict";ch=c(ne(),1),b0=c(S(),1),Tc=(0,b0.jsx)(ch.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b0.jsx)(ch.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var lh,x0,dh,S8=a(()=>{"use strict";lh=c(ne(),1),x0=c(S(),1),dh=(0,x0.jsx)(lh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x0.jsx)(lh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var ph,y0,w0,R8=a(()=>{"use strict";ph=c(ne(),1),y0=c(S(),1),w0=(0,y0.jsx)(ph.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y0.jsx)(ph.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var uh,v0,Ks,C8=a(()=>{"use strict";uh=c(ne(),1),v0=c(S(),1),Ks=(0,v0.jsx)(uh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v0.jsx)(uh.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var np,rp,Pc,k8=a(()=>{"use strict";np=c(ne(),1),rp=c(S(),1),Pc=(0,rp.jsxs)(np.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rp.jsx)(np.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,rp.jsx)(np.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var ip,sp,fh,E8=a(()=>{"use strict";ip=c(ne(),1),sp=c(S(),1),fh=(0,sp.jsxs)(ip.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sp.jsx)(ip.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,sp.jsx)(ip.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var mh,_0,ap,T8=a(()=>{"use strict";mh=c(ne(),1),_0=c(S(),1),ap=(0,_0.jsx)(mh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_0.jsx)(mh.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var cp,lp,S0,P8=a(()=>{"use strict";cp=c(ne(),1),lp=c(S(),1),S0=(0,lp.jsxs)(cp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,lp.jsx)(cp.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,lp.jsx)(cp.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var dp,pp,gh,I8=a(()=>{"use strict";dp=c(ne(),1),pp=c(S(),1),gh=(0,pp.jsxs)(dp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pp.jsx)(dp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,pp.jsx)(dp.Path,{d:"M15 15L11.75 12.25V8"})]})});var hh,R0,Gi,N8=a(()=>{"use strict";hh=c(ne(),1),R0=c(S(),1),Gi=(0,R0.jsx)(hh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R0.jsx)(hh.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var bh,C0,k0,A8=a(()=>{"use strict";bh=c(ne(),1),C0=c(S(),1),k0=(0,C0.jsx)(bh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C0.jsx)(bh.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var up,fp,E0,M8=a(()=>{"use strict";up=c(ne(),1),fp=c(S(),1),E0=(0,fp.jsxs)(up.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,fp.jsx)(up.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,fp.jsx)(up.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var xh,T0,P0,O8=a(()=>{"use strict";xh=c(ne(),1),T0=c(S(),1),P0=(0,T0.jsx)(xh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T0.jsx)(xh.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Ic,Nc,Ac,D8=a(()=>{"use strict";Ic=c(ne(),1),Nc=c(S(),1),Ac=(0,Nc.jsxs)(Ic.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Nc.jsx)(Ic.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Nc.jsx)(Ic.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Nc.jsx)(Ic.Path,{d:"M5 19.25H12"})]})});var yh,I0,mp,L8=a(()=>{"use strict";yh=c(ne(),1),I0=c(S(),1),mp=(0,I0.jsx)(yh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,I0.jsx)(yh.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var V8=a(()=>{"use strict";g9();h9();b9();x9();y9();w9();v9();_9();S9();R9();C9();k9();E9();T9();P9();I9();N9();A9();M9();O9();D9();L9();V9();F9();H9();B9();j9();z9();U9();W9();$9();G9();q9();Y9();K9();X9();Z9();J9();Q9();e8();t8();o8();n8();r8();i8();s8();a8();c8();l8();d8();p8();u8();f8();m8();g8();h8();b8();x8();y8();w8();v8();_8();S8();R8();C8();k8();E8();T8();P8();I8();N8();A8();M8();O8();D8();L8()});var et=a(()=>{"use strict";V8()});function A0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&MK(document)),e.__wpStyleRuntime}function AK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${N0}]`))if(o.getAttribute(N0)===t)return!0;return!1}function F8(e,t,o){if(!e.head)return;let n=A0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(AK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function MK(e){let t=A0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)F8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function OK(e,t){let o=A0();o.styles.set(e,t);for(let n of o.documents.keys())F8(n,e,t)}var N0,H8,B8=a(()=>{"use strict";N0="data-wp-hash";typeof process>"u",OK("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");H8={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var j8,Xs,z8=a(()=>{"use strict";br();j8=c(ye(),1);B8();Xs=(0,j8.forwardRef)(function({render:t,...o},n){return ho({render:t,ref:n,props:ot({className:H8["visually-hidden"]},o,{"data-visually-hidden":""})})})});var gp=a(()=>{"use strict";z8()});function U8({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,hp.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var hp,vh,wh,W8,$8,G8=a(()=>{"use strict";hp=c(ye(),1),vh=c($e(),1);gp();wh=c(S(),1);W8=(0,hp.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,wh.jsx)(Xs,{id:t,"aria-hidden":"true",render:(0,wh.jsx)("span",{ref:n}),children:(0,vh.sprintf)((0,vh.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),$8=(0,hp.forwardRef)(function({className:t,shortcut:o},n){return(0,wh.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function q8(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=Zo.Children.toArray(e),s=(0,Zo.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,Zo.isValidElement)(d)&&d.type===o);if(DK&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function M0(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,Zo.useId)(),s=(0,Zo.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=q8(e,t),f=d?p??i:void 0,u=l.map((x,y)=>x??`${s}-${y}`),m=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),h=0,{Label:b,Description:v,descriptionValidationToken:g}=t;return{contentChildren:Zo.Children.map(e,x=>{if(!(0,Zo.isValidElement)(x))return x;if(x.type===b)return x.props.id===f?x:(0,Zo.cloneElement)(x,{id:f});if(x.type!==v)return x;let y=u[h++];return!g&&x.props.id===y?x:(0,Zo.cloneElement)(x,{id:y,...g&&{validationToken:g}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:f)}}}var Zo,DK,Y8=a(()=>{"use strict";Zo=c(ye(),1),DK=!1});var K8=a(()=>{"use strict";Y8()});function D0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&VK(document)),e.__wpStyleRuntime}function LK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${O0}]`))if(o.getAttribute(O0)===t)return!0;return!1}function X8(e,t,o){if(!e.head)return;let n=D0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(LK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(O0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function VK(e){let t=D0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)X8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function FK(e,t){let o=D0();o.styles.set(e,t);for(let n of o.documents.keys())X8(n,e,t)}var O0,L0,Z8=a(()=>{"use strict";O0="data-wp-hash";typeof process>"u",FK("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');L0={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var J8,Jr,Q8=a(()=>{"use strict";br();we();J8=c(ye(),1);Z8();nr();Jr=(0,J8.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return ho({render:o,defaultTagName:"span",ref:i,props:ot(r,{className:G(L0.text,Ht.heading,Ht.p,L0[t],n)})})})});var Mc=a(()=>{"use strict";Q8()});function Oc(e,t,o){return(0,eO.cloneElement)(e??t,{children:o})}var eO,V0=a(()=>{"use strict";eO=c(ye(),1)});function H0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&BK(document)),e.__wpStyleRuntime}function HK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${F0}]`))if(o.getAttribute(F0)===t)return!0;return!1}function tO(e,t,o){if(!e.head)return;let n=H0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(HK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function BK(e){let t=H0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)tO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function jK(e,t){let o=H0();o.styles.set(e,t);for(let n of o.documents.keys())tO(n,e,t)}var F0,rt,xr=a(()=>{"use strict";F0="data-wp-hash";typeof process>"u",jK("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');rt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function oO(e="anchor"){switch(e){case"available":return rt["is-width-available"];case"content":return rt["is-width-content"];case"lg":return rt["is-width-lg"];case"md":return rt["is-width-md"];case"sm":return rt["is-width-sm"];case"anchor":return rt["is-width-anchor"];default:return!1}}var nO=a(()=>{"use strict";xr()});function j0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&UK(document)),e.__wpStyleRuntime}function zK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${B0}]`))if(o.getAttribute(B0)===t)return!0;return!1}function rO(e,t,o){if(!e.head)return;let n=j0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(zK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function UK(e){let t=j0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)rO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function WK(e,t){let o=j0();o.styles.set(e,t);for(let n of o.documents.keys())rO(n,e,t)}var B0,z0,iO=a(()=>{"use strict";B0="data-wp-hash";typeof process>"u",WK("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");z0={slot:"_9e7887c25dedb459__slot"}});function $K(){return typeof document>"u"?null:document}function GK(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function U0(e){return e.setAttribute("aria-hidden","false"),e}function qK(e){let t=e.createElement("div");return t.setAttribute(sO,""),z0.slot&&t.classList.add(z0.slot),e.body.appendChild(t),t}function _h(){if(typeof window>"u"||!GK()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=$K();if(!e||!e.body)return;if(yr&&yr.ownerDocument===e&&yr.isConnected)return U0(yr);let t=e.querySelector(`[${sO}]`);return t instanceof HTMLDivElement?(yr=U0(t),yr):(yr?.isConnected&&yr.remove(),yr=U0(qK(e)),yr)}var sO,yr,W0=a(()=>{"use strict";iO();sO="data-wp-compat-overlay-slot";yr=null});var aO,cO=a(()=>{"use strict";aO={align:"start",sideOffset:8,collisionPadding:12}});function Sh({children:e}){return(0,dO.jsx)(xm,{direction:(0,lO.isRTL)()?"rtl":"ltr",children:e})}var lO,dO,$0=a(()=>{"use strict";ym();lO=c($e(),1),dO=c(S(),1)});function pO({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,Dc.useRef)(null),i=e??r,[s,l]=(0,Dc.useState)(t??!1),d=n??s;return(0,Dc.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,f){o?.(p,f),f.isCanceled||l(p)}}}var Dc,uO=a(()=>{"use strict";Dc=c(ye(),1)});var fO,mO,gO,hO=a(()=>{"use strict";Bn();fO=c(ye(),1);W0();mO=c(S(),1),gO=(0,fO.forwardRef)(function({container:t,...o},n){return(0,mO.jsx)(Rt.Portal,{container:t===void 0?_h():t,...o,ref:n})})});function q0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&KK(document)),e.__wpStyleRuntime}function YK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${G0}]`))if(o.getAttribute(G0)===t)return!0;return!1}function bO(e,t,o){if(!e.head)return;let n=q0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(YK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function KK(e){let t=q0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)bO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function XK(e,t){let o=q0();o.styles.set(e,t);for(let n of o.documents.keys())bO(n,e,t)}var G0,Rh,Y0=a(()=>{"use strict";G0="data-wp-hash";typeof process>"u",XK("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');Rh={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var xO,yO,wO,vO=a(()=>{"use strict";we();Bn();xO=c(ye(),1);Lr();Y0();yO=c(S(),1),wO=(0,xO.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,yO.jsx)(Rt.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:G(lo["box-sizing"],Rh.positioner,o)})})});var _O,Ch,K0,SO=a(()=>{"use strict";we();Bn();_O=c(ye(),1);hO();vO();V0();Y0();Ch=c(S(),1),K0=(0,_O.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,Ch.jsx)(Rt.Popup,{ref:s,className:G(Rh.popup,r),...i,children:n}),d=Oc(o,(0,Ch.jsx)(wO,{}),l);return Oc(t,(0,Ch.jsx)(gO,{}),d)})});var RO,CO,X0,kO=a(()=>{"use strict";Bn();RO=c(ye(),1),CO=c(S(),1),X0=(0,RO.forwardRef)(function(t,o){return(0,CO.jsx)(Rt.Trigger,{ref:o,...t})})});function J0(e){return(0,Z0.jsx)(Sh,{children:(0,Z0.jsx)(Rt.Root,{...e})})}var Z0,EO=a(()=>{"use strict";Bn();$0();Z0=c(S(),1)});var TO=a(()=>{"use strict";SO();kO();EO()});function e_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&QK(document)),e.__wpStyleRuntime}function JK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Q0}]`))if(o.getAttribute(Q0)===t)return!0;return!1}function PO(e,t,o){if(!e.head)return;let n=e_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(JK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Q0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function QK(e){let t=e_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)PO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function eX(e,t){let o=e_();o.styles.set(e,t);for(let n of o.documents.keys())PO(n,e,t)}var Q0,Zs,IO=a(()=>{"use strict";Q0="data-wp-hash";typeof process>"u",eX("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Zs={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var NO,AO,Js,bp,MO=a(()=>{"use strict";br();we();NO=c(ye(),1),AO=c($e(),1);Lr();kd();IO();nr();Js=c(S(),1),bp=(0,NO.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let f=r||/^_blank$/i.test(i??"");return ho({render:s,defaultTagName:"a",ref:p,props:ot(d,{className:G(Ht.a,lo["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Zs.link,o!=="unstyled"&&f&&Zs["link-with-icon"],o!=="unstyled"&&Zs[`is-${n}`],o==="unstyled"&&Zs["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,Js.jsxs)(Js.Fragment,{children:[f&&o!=="unstyled"?(0,Js.jsx)("span",{className:Zs["link-contents"],children:t}):t,f&&(0,Js.jsx)("span",{className:Zs["link-icon"],role:"img","aria-label":(0,AO.__)("(opens in a new tab)")})]})})})})});var t_=a(()=>{"use strict";MO()});function n_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&oX(document)),e.__wpStyleRuntime}function tX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${o_}]`))if(o.getAttribute(o_)===t)return!0;return!1}function OO(e,t,o){if(!e.head)return;let n=n_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(tX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(o_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function oX(e){let t=n_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)OO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function nX(e,t){let o=n_();o.styles.set(e,t);for(let n of o.documents.keys())OO(n,e,t)}var o_,DO,LO=a(()=>{"use strict";o_="data-wp-hash";typeof process>"u",nX("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");DO={stack:"_8e8e79c1a2eec43b__stack"}});var VO,rX,yn,FO=a(()=>{"use strict";br();VO=c(ye(),1);LO();rX={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},yn=(0,VO.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&rX[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return ho({render:s,ref:d,props:ot(l,{style:p,className:DO.stack})})})});var kh=a(()=>{"use strict";FO()});function i_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&sX(document)),e.__wpStyleRuntime}function iX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${r_}]`))if(o.getAttribute(r_)===t)return!0;return!1}function HO(e,t,o){if(!e.head)return;let n=i_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(iX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(r_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function sX(e){let t=i_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)HO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function aX(e,t){let o=i_();o.styles.set(e,t);for(let n of o.documents.keys())HO(n,e,t)}var r_,s_,BO=a(()=>{"use strict";r_="data-wp-hash";typeof process>"u",aX("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");s_={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var jO,wn,Ue,zO=a(()=>{"use strict";we();jO=c(ye(),1);Zv();zi();TO();G8();BO();wn=c(S(),1),Ue=(0,jO.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":f,"aria-keyshortcuts":u,...m},h){let b=G(s_["icon-button"],o),{descriptionId:v,targetProps:g}=U8({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:d});return(0,wn.jsxs)(J0,{children:[(0,wn.jsxs)(X0,{ref:h,...g,disabled:r&&!i,render:(0,wn.jsx)(bo,{...m,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,wn.jsx)(qe,{icon:s,size:24,className:s_.icon}),d&&v&&(0,wn.jsx)(W8,{descriptionId:v,shortcut:d})]}),(0,wn.jsxs)(K0,{positioner:p,children:[t,d&&(0,wn.jsxs)(wn.Fragment,{children:[" ",(0,wn.jsx)($8,{shortcut:d})]})]})]})})});var a_=a(()=>{"use strict";zO()});function l_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&lX(document)),e.__wpStyleRuntime}function cX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${c_}]`))if(o.getAttribute(c_)===t)return!0;return!1}function UO(e,t,o){if(!e.head)return;let n=l_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(cX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(c_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function lX(e){let t=l_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)UO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function dX(e,t){let o=l_();o.styles.set(e,t);for(let n of o.documents.keys())UO(n,e,t)}var c_,WO,$O=a(()=>{"use strict";c_="data-wp-hash";typeof process>"u",dX("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");WO={"button-link":"_536f317cc24e88ad__button-link"}});var GO,qO,YO,KO=a(()=>{"use strict";we();GO=c(ye(),1);t_();eg();$O();qO=c(S(),1),YO=(0,GO.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,qO.jsx)(bp,{ref:l,variant:"unstyled",className:G(WO["button-link"],o!=="unstyled"&&Lo.button,Lo[`is-${t}`],Lo[`is-${o}`],Lo[`is-${n}`],r),...s,children:i})})});var XO,ZO,d_,JO=a(()=>{"use strict";XO=c(ye(),1);Xv();ZO=c(S(),1),d_=(0,XO.forwardRef)(function(t,o){return(0,ZO.jsx)(Ed,{ref:o,...t})})});var c4e,QO=a(()=>{"use strict";KO();JO();d_.displayName="ButtonLink.Icon";c4e=Object.assign(YO,{Icon:d_})});function u_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&uX(document)),e.__wpStyleRuntime}function pX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${p_}]`))if(o.getAttribute(p_)===t)return!0;return!1}function e7(e,t,o){if(!e.head)return;let n=u_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(pX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(p_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function uX(e){let t=u_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)e7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function fX(e,t){let o=u_();o.styles.set(e,t);for(let n of o.documents.keys())e7(n,e,t)}var p_,Lc,t7=a(()=>{"use strict";p_="data-wp-hash";typeof process>"u",fX("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Lc={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var o7,Qs,f_,n7=a(()=>{"use strict";we();o7=c(ye(),1);et();t7();Mc();zi();nr();Qs=c(S(),1),f_=(0,o7.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,Qs.jsxs)(Jr,{ref:l,className:G(Lc.badge,Lc[`is-${t}-intent`],o),...s,render:r?(0,Qs.jsx)(r.popover.Trigger,{className:G(Lc["infotip-trigger"],Ht.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,Qs.jsx)("span",{className:Lc.label,children:n}),r&&(0,Qs.jsx)(qe,{icon:Gd,size:16,"aria-hidden":"true",className:Lc["infotip-icon"]})]});return r?(0,Qs.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var r7=a(()=>{"use strict";n7()});var i7=a(()=>{"use strict"});function g_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&gX(document)),e.__wpStyleRuntime}function mX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${m_}]`))if(o.getAttribute(m_)===t)return!0;return!1}function s7(e,t,o){if(!e.head)return;let n=g_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(mX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(m_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function gX(e){let t=g_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)s7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function hX(e,t){let o=g_();o.styles.set(e,t);for(let n of o.documents.keys())s7(n,e,t)}var m_,h_,a7=a(()=>{"use strict";m_="data-wp-hash";typeof process>"u",hX("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");h_={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function x_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&xX(document)),e.__wpStyleRuntime}function bX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${b_}]`))if(o.getAttribute(b_)===t)return!0;return!1}function c7(e,t,o){if(!e.head)return;let n=x_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(bX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(b_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function xX(e){let t=x_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)c7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function yX(e,t){let o=x_();o.styles.set(e,t);for(let n of o.documents.keys())c7(n,e,t)}var b_,wr,y_=a(()=>{"use strict";b_="data-wp-hash";typeof process>"u",yX("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');wr={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var xp,yp,l7,d7=a(()=>{"use strict";we();xp=c(ye(),1);nr();Lr();y_();yp=c(S(),1),l7=(0,xp.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,yp.jsxs)("div",{ref:p,className:G(Ht.div,lo["box-sizing"],wr["input-layout"],wr[`is-size-${r}`],n&&wr["is-disabled"],i&&wr["is-borderless"],t),...d,children:[xp.Children.count(s)>0&&(0,yp.jsx)("div",{className:wr["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,xp.Children.count(l)>0&&(0,yp.jsx)("div",{className:wr["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var p7,u7,w_,f7=a(()=>{"use strict";we();p7=c(ye(),1);y_();u7=c(S(),1),w_=(0,p7.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,u7.jsx)("div",{ref:r,className:G(wr["input-layout-slot"],wr[`is-padding-${t}`],o),...n})});w_.displayName="InputLayout.Slot"});var jn,Vc=a(()=>{"use strict";d7();f7();jn=Object.assign(l7,{Slot:w_})});function m7(e){return e==null?"":String(e)}function g7(e){let{type:t,value:o,defaultValue:n,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,l=s&&o===void 0,d=(0,Fc.useRef)(null),[p,f]=(0,Fc.useState)(()=>m7(n));(0,Fc.useEffect)(()=>{let h=d.current;if(!l||!h)return;f(h.value);let b=g=>{g.target===h.form&&setTimeout(()=>f(h.value))},{ownerDocument:v}=h;return v.addEventListener("reset",b),()=>v.removeEventListener("reset",b)},[l]);let u=(h,b)=>{l&&f(h),i?.(h,b)},m=l?p:m7(o);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:u}}var Fc,h7=a(()=>{"use strict";Fc=c(ye(),1)});var b7,x7,v_,qi,y7=a(()=>{"use strict";Pm();we();b7=c(Yr(),1),x7=c(ye(),1);nr();kd();a7();Vc();h7();v_=c(S(),1),qi=(0,x7.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,"aria-valuetext":s,onValueChange:l,...d},p){let{ref:f,...u}=g7({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:l}),m=(0,b7.useMergeRefs)([p,f]);return(0,v_.jsx)(jn,{className:G(h_.layout,ji["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:d.disabled,prefix:n,suffix:r,children:(0,v_.jsx)(bd,{ref:m,className:G(Ht.input,h_.input),...u,...d})})})});var Eh=a(()=>{"use strict";y7()});function S_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vX(document)),e.__wpStyleRuntime}function wX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${__}]`))if(o.getAttribute(__)===t)return!0;return!1}function w7(e,t,o){if(!e.head)return;let n=S_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(wX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(__,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function vX(e){let t=S_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)w7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function _X(e,t){let o=S_();o.styles.set(e,t);for(let n of o.documents.keys())w7(n,e,t)}var __,v7,_7=a(()=>{"use strict";__="data-wp-hash";typeof process>"u",_X("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");v7={"search-icon":"c77daded24059704__search-icon"}});function C_(){return(0,R_.jsx)(jn.Slot,{padding:"minimal",children:(0,R_.jsx)(qe,{icon:Ys,className:v7["search-icon"]})})}var R_,S7=a(()=>{"use strict";et();zi();Vc();_7();R_=c(S(),1)});var R7=a(()=>{"use strict";S7()});function E_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&RX(document)),e.__wpStyleRuntime}function SX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${k_}]`))if(o.getAttribute(k_)===t)return!0;return!1}function C7(e,t,o){if(!e.head)return;let n=E_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(SX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(k_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function RX(e){let t=E_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)C7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function CX(e,t){let o=E_();o.styles.set(e,t);for(let n of o.documents.keys())C7(n,e,t)}var k_,ea,k7=a(()=>{"use strict";k_="data-wp-hash";typeof process>"u",CX("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");ea={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var E7,T_,kX,T7,P7=a(()=>{"use strict";we();gn();E7=c(ye(),1);Lr();kh();T_=c(S(),1),kX=e=>(0,T_.jsx)(yn,{...e,direction:"column",gap:"sm"}),T7=(0,E7.forwardRef)(function({className:t,render:o=kX,...n},r){return(0,T_.jsx)(St.Root,{ref:r,className:G(lo["box-sizing"],t),render:o,...n})})});var I7,N7,A7,M7=a(()=>{"use strict";gn();I7=c(ye(),1),N7=c(S(),1),A7=(0,I7.forwardRef)(function(t,o){return(0,N7.jsx)(St.Item,{ref:o,...t})})});function I_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&TX(document)),e.__wpStyleRuntime}function EX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${P_}]`))if(o.getAttribute(P_)===t)return!0;return!1}function O7(e,t,o){if(!e.head)return;let n=I_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(EX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(P_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function TX(e){let t=I_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)O7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function PX(e,t){let o=I_();o.styles.set(e,t);for(let n of o.documents.keys())O7(n,e,t)}var P_,vr,wp=a(()=>{"use strict";P_="data-wp-hash";typeof process>"u",PX("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');vr={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var D7,N_,L7,V7=a(()=>{"use strict";we();gn();D7=c(ye(),1);wp();gp();N_=c(S(),1),L7=(0,D7.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,N_.jsx)(St.Label,{ref:i,className:G(vr.label,n&&vr[`is-${n}`],t),...r});return o?(0,N_.jsx)(Xs,{render:s}):s})});var F7,H7,B7,j7=a(()=>{"use strict";we();gn();F7=c(ye(),1);nr();wp();H7=c(S(),1),B7=(0,F7.forwardRef)(function({className:t,...o},n){return(0,H7.jsx)(St.Description,{ref:n,className:G(Ht.p,vr.description,t),...o})})});var z7,U7,Yi,W7,$7=a(()=>{"use strict";we();gn();z7=c(ye(),1),U7=c($e(),1);wp();gp();Yi=c(S(),1),W7=(0,z7.forwardRef)(function({className:t,...o},n){return(0,Yi.jsxs)(Yi.Fragment,{children:[(0,Yi.jsx)(Xs,{render:(0,Yi.jsx)(St.Description,{}),children:(0,U7.__)("More details follow the field.")}),(0,Yi.jsx)("div",{ref:n,className:G(vr.description,t),...o})]})})});var G7,q7,Y7,K7=a(()=>{"use strict";gn();G7=c(ye(),1),q7=c(S(),1),Y7=(0,G7.forwardRef)(function(t,o){return(0,q7.jsx)(St.Control,{ref:o,...t})})});var X7,A_,Z7=a(()=>{"use strict";br();we();X7=c(ye(),1);wp();A_=(0,X7.forwardRef)(function({className:t,render:o,variant:n,...r},i){return ho({defaultTagName:"span",render:o,ref:i,props:ot(r,{className:G(vr.label,n&&vr[`is-${n}`],t)})})});A_.displayName="Field.VisualLabel"});var Ct={};wt(Ct,{Control:()=>Y7,Description:()=>B7,Details:()=>W7,Item:()=>A7,Label:()=>L7,Root:()=>T7,VisualLabel:()=>A_});var J7=a(()=>{"use strict";P7();M7();V7();j7();$7();K7();Z7()});var Q7,eD,vp,M_=a(()=>{"use strict";go();we();Q7=c(ye(),1);xr();eD=c(S(),1),vp=(0,Q7.forwardRef)(function({className:t,children:o,...n},r){return(0,eD.jsx)(ze.Group,{className:G(rt.group,t),ref:r,...n,children:o})})});var tD,O_,_p,D_=a(()=>{"use strict";go();we();tD=c(ye(),1);Mc();xr();O_=c(S(),1),_p=(0,tD.forwardRef)(function({className:t,children:o,...n},r){return(0,O_.jsx)(Jr,{variant:"heading-sm",className:G(rt["group-label"],t),render:(0,O_.jsx)(ze.GroupLabel,{ref:r,...n}),children:o})})});var oD,nD,rD,ta,Th=a(()=>{"use strict";we();oD=c(ye(),1);Mc();xr();nD=c(S(),1),rD=Symbol(),ta=(0,oD.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,nD.jsx)(Jr,{ref:o,variant:"body-sm",className:G(rt["item-description"],n),...i})})});var iD,L_,oa,Ph=a(()=>{"use strict";go();we();iD=c(ye(),1);Mc();xr();L_=c(S(),1),oa=(0,iD.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,L_.jsx)(Jr,{ref:i,variant:"body-md",render:(0,L_.jsx)(ze.ItemText,{render:n}),className:G(rt["item-label"],o),...r,children:t})})});var sD,Hc,IX,aD,cD=a(()=>{"use strict";go();we();sD=c(ye(),1);et();K8();nr();xr();Lr();zi();Th();Ph();Hc=c(S(),1),IX={Label:oa,Description:ta,descriptionValidationToken:rD,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},aD=(0,sD.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:f,itemAriaProps:u}=M0(r,IX,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,Hc.jsxs)(ze.Item,{className:G(Ht.div,lo["box-sizing"],rt.item,n==="small"&&rt["is-size-small"],t),value:o,ref:p,...u,...d,children:[(0,Hc.jsx)("span",{className:rt["item-icon"],children:(0,Hc.jsx)(qe,{icon:Dd,className:rt["item-indicator-icon"],size:20})}),(0,Hc.jsx)("div",{className:rt["item-text"],children:f})]})})});var lD,dD,Ih,V_=a(()=>{"use strict";go();lD=c(ye(),1);W0();dD=c(S(),1),Ih=(0,lD.forwardRef)(function({container:t,...o},n){return(0,dD.jsx)(ze.Portal,{container:t===void 0?_h():t,...o,ref:n})})});function H_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&AX(document)),e.__wpStyleRuntime}function NX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${F_}]`))if(o.getAttribute(F_)===t)return!0;return!1}function pD(e,t,o){if(!e.head)return;let n=H_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(NX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function AX(e){let t=H_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)pD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function MX(e,t){let o=H_();o.styles.set(e,t);for(let n of o.documents.keys())pD(n,e,t)}var F_,Nh,B_=a(()=>{"use strict";F_="data-wp-hash";typeof process>"u",MX("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Nh={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var uD,fD,Ah,j_=a(()=>{"use strict";we();go();uD=c(ye(),1);Lr();xr();B_();cO();fD=c(S(),1),Ah=(0,uD.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,fD.jsx)(ze.Positioner,{...aO,...n,alignItemWithTrigger:o,ref:r,className:G(lo["box-sizing"],Nh.positioner,o&&rt["is-align-item-with-trigger"],t)})})});var mD,Sp,gD,hD=a(()=>{"use strict";go();we();mD=c(ye(),1);V_();j_();V0();xr();nO();B_();Sp=c(S(),1),gD=(0,mD.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,Sp.jsx)(ze.Popup,{ref:l,className:G(rt.popup,oO(r),t),...s,children:(0,Sp.jsx)(ze.List,{className:G(rt["list-chrome"],rt["list-scroller"],Nh.list),children:i})}),p=Oc(n,(0,Sp.jsx)(Ah,{}),d);return Oc(o,(0,Sp.jsx)(Ih,{}),p)})});function bD(e){let t=pO(e);return(0,z_.jsx)(Sh,{children:(0,z_.jsx)(ze.Root,{...e,...t})})}var z_,xD=a(()=>{"use strict";go();$0();uO();z_=c(S(),1)});var yD,wD,Mh,U_=a(()=>{"use strict";go();we();yD=c(ye(),1);xr();wD=c(S(),1),Mh=(0,yD.forwardRef)(function({className:t,orientation:o,...n},r){return(0,wD.jsx)(ze.Separator,{ref:r,className:G(rt.separator,t),...n})})});var vD,_D,Bc,SD,RD=a(()=>{"use strict";go();we();vD=c(ye(),1);et();_D=c($e(),1);kd();k7();Vc();zi();Bc=c(S(),1),SD=(0,vD.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,_D.__)("Select"),...s},l){return(0,Bc.jsx)(jn,{className:G(ji["outset-ring--focus-within-except-active"],ea["trigger-wrapper"],n==="minimal"&&ea["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Bc.jsxs)(ze.Trigger,{...s,className:G(ea.trigger,n==="minimal"&&ea["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,Bc.jsx)(ze.Value,{placeholder:i,className:ea["trigger-value"],children:r}),(0,Bc.jsx)(qe,{className:ea["trigger-caret"],icon:$s,size:18})]})})})});var zn={};wt(zn,{Group:()=>vp,GroupLabel:()=>_p,Item:()=>aD,ItemDescription:()=>ta,ItemLabel:()=>oa,Popup:()=>gD,Portal:()=>Ih,Positioner:()=>Ah,Root:()=>bD,Separator:()=>Mh,Trigger:()=>SD});var CD=a(()=>{"use strict";M_();D_();cD();Th();Ph();hD();V_();j_();xD();U_();RD()});function $_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&DX(document)),e.__wpStyleRuntime}function OX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${W_}]`))if(o.getAttribute(W_)===t)return!0;return!1}function kD(e,t,o){if(!e.head)return;let n=$_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(OX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(W_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function DX(e){let t=$_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)kD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function LX(e,t){let o=$_();o.styles.set(e,t);for(let n of o.documents.keys())kD(n,e,t)}var W_,G_,ED=a(()=>{"use strict";W_="data-wp-hash";typeof process>"u",LX("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");G_={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function VX(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Dh,jc,Oh,Rp,Lh,TD=a(()=>{"use strict";we();Dh=c(Yr(),1),jc=c(ye(),1),Oh=c($e(),1);et();a_();Eh();Vc();R7();ED();Rp=c(S(),1);Lh=(0,jc.forwardRef)(function({className:t,"aria-label":o,placeholder:n=(0,Oh.__)("Search"),autoComplete:r="off",...i},s){let l=(0,jc.useRef)(null),d=(0,Dh.useMergeRefs)([l,s]),[p,f]=(0,jc.useState)(!1);(0,Dh.useIsomorphicLayoutEffect)(()=>{f(!!l.current?.labels?.length)});let u=()=>{let m=l.current;m&&(m.focus(),VX(m))};return(0,Rp.jsx)(qi,{ref:d,type:"search",className:G(G_["search-input"],t),"aria-label":o??(p?void 0:(0,Oh.__)("Search")),placeholder:n,autoComplete:r,prefix:(0,Rp.jsx)(C_,{}),suffix:(0,Rp.jsx)(jn.Slot,{padding:"minimal",className:G_["clear-slot"],children:(0,Rp.jsx)(Ue,{icon:R1,label:(0,Oh.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var PD=a(()=>{"use strict";TD()});function Y_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&HX(document)),e.__wpStyleRuntime}function FX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${q_}]`))if(o.getAttribute(q_)===t)return!0;return!1}function ID(e,t,o){if(!e.head)return;let n=Y_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(FX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(q_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function HX(e){let t=Y_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)ID(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function BX(e,t){let o=Y_();o.styles.set(e,t);for(let n of o.documents.keys())ID(n,e,t)}var q_,Ki,ND=a(()=>{"use strict";q_="data-wp-hash";typeof process>"u",BX("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');Ki={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var AD,na,Qr,jX,zX,Vh,MD=a(()=>{"use strict";Iv();we();AD=c(ye(),1),na=c(ne(),1);Lr();ND();Qr=c(S(),1),jX=(0,Qr.jsx)(na.SVG,{className:G(Ki.label,Ki["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qr.jsx)(na.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),zX=(0,Qr.jsx)(na.SVG,{className:G(Ki.label,Ki["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Qr.jsx)(na.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Vh=(0,AD.forwardRef)(function({className:t,...o},n){return(0,Qr.jsxs)(_d.Root,{ref:n,className:G(lo["box-sizing"],Ki.root,t),...o,children:[(0,Qr.jsxs)("span",{className:Ki.labels,children:[jX,zX]}),(0,Qr.jsx)(_d.Thumb,{className:Ki.thumb})]})})});var OD=a(()=>{"use strict";MD()});function X_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&WX(document)),e.__wpStyleRuntime}function UX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${K_}]`))if(o.getAttribute(K_)===t)return!0;return!1}function DD(e,t,o){if(!e.head)return;let n=X_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(UX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(K_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function WX(e){let t=X_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)DD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function $X(e,t){let o=X_();o.styles.set(e,t);for(let n of o.documents.keys())DD(n,e,t)}var K_,Z_,LD=a(()=>{"use strict";K_="data-wp-hash";typeof process>"u",$X("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");Z_={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var Q_,J_,GX,Fh,VD=a(()=>{"use strict";br();we();Q_=c(ye(),1);LD();Eh();nr();J_=c(S(),1),GX=(0,Q_.forwardRef)(function({render:t,...o},n){return ho({render:t,defaultTagName:"textarea",ref:n,props:o})}),Fh=(0,Q_.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,J_.jsx)(qi,{ref:f,className:G(Z_.wrapper,t),style:l,render:(0,J_.jsx)(GX,{className:G(Ht.textarea,Z_.textarea),rows:s,...p,render:i}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var FD=a(()=>{"use strict";VD()});var Xi=a(()=>{"use strict";J7();Eh();Vc();CD();PD();OD();FD()});var HD=a(()=>{"use strict"});function tS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&YX(document)),e.__wpStyleRuntime}function qX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${eS}]`))if(o.getAttribute(eS)===t)return!0;return!1}function BD(e,t,o){if(!e.head)return;let n=tS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(qX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(eS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function YX(e){let t=tS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)BD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function KX(e,t){let o=tS();o.styles.set(e,t);for(let n of o.documents.keys())BD(n,e,t)}var eS,jD,zD=a(()=>{"use strict";eS="data-wp-hash";typeof process>"u",KX("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");jD={root:"df5861c8fb684609__root"}});var UD,ra,Cp,WD=a(()=>{"use strict";we();UD=c(ye(),1);Xi();zD();ra=c(S(),1),Cp=(0,UD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ra.jsxs)(Ct.Root,{className:G(jD.root,t),children:[(0,ra.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,ra.jsx)(qi,{ref:l,...s}),n&&(0,ra.jsx)(Ct.Description,{children:n}),r&&(0,ra.jsx)(Ct.Details,{children:r})]})})});var $D=a(()=>{"use strict";WD()});var GD=a(()=>{"use strict"});var qD,YD,kp,oS=a(()=>{"use strict";qD=c(ye(),1);Xi();YD=c(S(),1),kp=(0,qD.forwardRef)(function(t,o){return(0,YD.jsx)(zn.Item,{ref:o,...t})})});var KD,XD,Ep,nS=a(()=>{"use strict";KD=c(ye(),1);Xi();XD=c(S(),1),Ep=(0,KD.forwardRef)(function(t,o){return(0,XD.jsx)(zn.Trigger,{ref:o,...t})})});var ZD,vn,XX,JD,QD=a(()=>{"use strict";br();ZD=c(ye(),1);Xi();oS();nS();vn=c(S(),1),XX=(0,vn.jsx)(Ep,{}),JD=(0,ZD.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:f="default",trigger:u,...m},h){let b=ho({render:u??XX,ref:h,props:{placeholder:d,size:f}});return(0,vn.jsxs)(Ct.Root,{className:t,children:[(0,vn.jsx)(Ct.Label,{hideFromVision:l,children:r}),(0,vn.jsxs)(zn.Root,{items:n,...m,children:[b,(0,vn.jsx)(zn.Popup,{width:p,children:o!==void 0?o:n?.map(v=>(0,vn.jsxs)(kp,{value:v,label:v.label,disabled:v.disabled,children:[(0,vn.jsx)(zn.ItemLabel,{children:v.label}),v.description?(0,vn.jsx)(zn.ItemDescription,{children:v.description}):null]},v.value??"null"))})]}),i&&(0,vn.jsx)(Ct.Description,{children:i}),s&&(0,vn.jsx)(Ct.Details,{children:s})]})})});var eL,tL=a(()=>{"use strict";QD();M_();D_();Th();Ph();U_();oS();nS();Ep.displayName="SelectControl.Trigger";vp.displayName="SelectControl.Group";_p.displayName="SelectControl.GroupLabel";kp.displayName="SelectControl.Item";oa.displayName="SelectControl.ItemLabel";ta.displayName="SelectControl.ItemDescription";eL=Object.assign(JD,{Trigger:Ep,Group:vp,GroupLabel:_p,Item:kp,ItemLabel:oa,ItemDescription:ta,Separator:Mh})});function iS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&JX(document)),e.__wpStyleRuntime}function ZX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${rS}]`))if(o.getAttribute(rS)===t)return!0;return!1}function oL(e,t,o){if(!e.head)return;let n=iS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(ZX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(rS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function JX(e){let t=iS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)oL(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function QX(e,t){let o=iS();o.styles.set(e,t);for(let n of o.documents.keys())oL(n,e,t)}var rS,Tp,nL=a(()=>{"use strict";rS="data-wp-hash";typeof process>"u",QX("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Tp={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Hh,_n,eZ,tZ,sS,rL=a(()=>{"use strict";we();Hh=c(ye(),1);Xi();kh();nL();_n=c(S(),1),eZ=(0,_n.jsx)(yn,{gap:"sm",align:"start"}),tZ=({isStack:e,...t})=>e?(0,_n.jsx)(yn,{direction:"column",gap:"xs",...t}):(0,_n.jsx)(Hh.Fragment,{...t}),sS=(0,Hh.forwardRef)(function({label:t,description:o,details:n,hideLabelFromVision:r,className:i,name:s,...l},d){let p=!!o||!!n;return(0,_n.jsxs)(Ct.Root,{name:s,className:G(Tp.root,i),render:eZ,children:[(0,_n.jsx)("div",{className:Tp["switch-wrapper"],children:(0,_n.jsx)(Vh,{ref:d,className:Tp.switch,...l})}),(0,_n.jsxs)(tZ,{isStack:p,children:[(0,_n.jsx)(Ct.Label,{variant:"plain",hideFromVision:r,className:Tp.label,children:t}),o&&(0,_n.jsx)(Ct.Description,{children:o}),n&&(0,_n.jsx)(Ct.Details,{children:n})]})]})})});var iL=a(()=>{"use strict";rL()});var sL,ia,aS,aL=a(()=>{"use strict";sL=c(ye(),1);Xi();ia=c(S(),1),aS=(0,sL.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ia.jsxs)(Ct.Root,{className:t,children:[(0,ia.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,ia.jsx)(Fh,{ref:l,...s}),n&&(0,ia.jsx)(Ct.Description,{children:n}),r&&(0,ia.jsx)(Ct.Details,{children:r})]})})});var cL=a(()=>{"use strict";aL()});var lL=a(()=>{"use strict"});var dL=a(()=>{"use strict"});var pL=a(()=>{"use strict";lL();dL()});var uL=a(()=>{"use strict";Xi();HD();$D();GD();tL();iL();cL();pL()});var fL=a(()=>{"use strict"});var vt=a(()=>{"use strict";r7();Zv();QO();i7();uL();zi();a_();t_();fL();$v();kh();Mc();gp()});var At=Ze((J6e,mL)=>{"use strict";mL.exports=window.wp.components});var Bh=Ze((Q6e,gL)=>{"use strict";gL.exports=window.wp.commands});var zc=Ze((e9e,hL)=>{"use strict";hL.exports=window.wp.notices});var cS=Ze((t9e,bL)=>{"use strict";bL.exports=window.wp.plugins});var xL,Uc,jh=a(()=>{"use strict";xL=c(I(),1),Uc=(0,xL.createContext)({})});function wL({title:e,...t}){let o=(0,yL.useMemo)(()=>({title:e}),[e]);return(0,lS.jsx)(mo.Root,{...t,children:(0,lS.jsx)(Uc.Provider,{value:o,children:t.children})})}var yL,lS,vL=a(()=>{"use strict";Vi();yL=c(I(),1);jh();lS=c(S(),1)});var _L,RL,SL,CL=a(()=>{"use strict";_L=c(I(),1);Vi();RL=c(S(),1),SL=(0,_L.forwardRef)(function(t,o){return(0,RL.jsx)(mo.Trigger,{ref:o,...t})})});var _r,Pp=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}_r={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var zh,Ip,kL,EL=a(()=>{"use strict";zh=c(I(),1);we();Vi();Pp();jh();Ip=c(S(),1),kL=(0,zh.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,zh.useContext)(Uc);return(0,Ip.jsxs)(mo.Portal,{children:[(0,Ip.jsx)(mo.Backdrop,{className:_r.backdrop}),(0,Ip.jsx)(mo.Popup,{ref:i,className:G(_r.popup,t,o&&_r[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var TL,IL,PL,NL=a(()=>{"use strict";TL=c(I(),1);we();Pp();IL=c(S(),1),PL=(0,TL.forwardRef)(function({className:t,...o},n){return(0,IL.jsx)("div",{ref:n,className:G(_r.header,t),...o})})});var Uh,ML,AL,OL=a(()=>{"use strict";Uh=c(I(),1);Vi();Pp();jh();ML=c(S(),1),AL=(0,Uh.forwardRef)(function(t,o){let{title:n}=(0,Uh.useContext)(Uc);return(0,ML.jsx)(mo.Title,{ref:o,className:_r.heading,...t,children:n})})});var DL,LL,dS,VL,FL=a(()=>{"use strict";DL=c(I(),1);Vi();et();LL=c($e(),1);vt();dS=c(S(),1),VL=(0,DL.forwardRef)(function(t,o){return(0,dS.jsx)(mo.Close,{ref:o,render:(0,dS.jsx)(Ue,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:k1,label:(0,LL.__)("Close","wpds")})})})});var HL,pS,BL,jL=a(()=>{"use strict";HL=c(I(),1);Vi();vt();pS=c(S(),1),BL=(0,HL.forwardRef)(function({render:t,...o},n){return(0,pS.jsx)(mo.Close,{ref:n,render:(0,pS.jsx)(bo,{render:t}),...o})})});var zL,WL,UL,$L=a(()=>{"use strict";zL=c(I(),1);we();Pp();WL=c(S(),1),UL=(0,zL.forwardRef)(function({className:t,children:o,...n},r){return(0,WL.jsx)("div",{ref:r,className:G(_r.footer,t),...n,children:o})})});var ei={};wt(ei,{Action:()=>BL,CloseIcon:()=>VL,Footer:()=>UL,Header:()=>PL,Heading:()=>AL,Popup:()=>kL,Root:()=>wL,Trigger:()=>SL});var GL=a(()=>{"use strict";vL();CL();EL();NL();OL();FL();jL();$L()});var qL=a(()=>{"use strict"});var Sr,Wc=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Sr={"box-sizing":"kgxacW-box-sizing"}});var Wh,uS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Wh={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var YL=a(()=>{"use strict"});var ti,fS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ti={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var KL,XL=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}KL={input:"d-Zr1W-input"}});var oi,mS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}oi={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function JL(){return(0,$h.useContext)(ZL)}function gS({type:e,children:t}){return t==null?null:(0,QL.jsx)(ZL.Provider,{value:e,children:t})}var $h,QL,ZL,hS=a(()=>{"use strict";$h=c(I(),1),QL=c(S(),1),ZL=(0,$h.createContext)(null)});var e3,Np,t3,o3=a(()=>{"use strict";we();e3=c(I(),1);Wc();mS();hS();Np=c(S(),1),t3=(0,e3.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Np.jsxs)("div",{ref:p,className:G(Sr["box-sizing"],oi["input-layout"],oi[`is-size-${r}`],n&&oi["is-disabled"],i&&oi["is-borderless"],t),...d,children:[(0,Np.jsx)(gS,{type:"prefix",children:s}),o,(0,Np.jsx)(gS,{type:"suffix",children:l})]})})});var n3,r3,bS,i3=a(()=>{"use strict";we();n3=c(I(),1);mS();hS();r3=c(S(),1),bS=(0,n3.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=JL(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,r3.jsx)("div",{ref:i,className:G(oi["input-layout-slot"],oi[`is-${l}`],o!=="default"&&oi[`is-padding-${o}`],n),...r})});bS.displayName="InputLayout.Slot"});var Gh,qh=a(()=>{"use strict";o3();i3();Gh=Object.assign(t3,{Slot:bS})});var s3,xS,yS,a3=a(()=>{"use strict";Pm();we();s3=c(I(),1);uS();XL();qh();xS=c(S(),1),yS=(0,s3.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,xS.jsx)(Gh,{className:G(Wh["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,xS.jsx)(bd,{ref:l,className:KL.input,...s})})})});var wS=a(()=>{"use strict";a3()});var c3,l3=a(()=>{"use strict";c3=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var Zi,d3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Zi={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var p3=a(()=>{"use strict"});var Yh,u3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Yh={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var f3,rZ,Co,m3=a(()=>{"use strict";f3=c(I(),1);br();we();u3();rZ=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,Co=(0,f3.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=G(Yh.stack,Yh[`is-direction-${t}`],Yh[`is-${i}`]),f={"--wp-ui-stack-gap":rZ(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return ho({render:s,ref:d,props:ot({style:f,className:p},l)})})});var vS=a(()=>{"use strict";m3()});var g3,_S,iZ,h3,b3=a(()=>{"use strict";we();gn();g3=c(I(),1);Wc();vS();_S=c(S(),1),iZ=e=>(0,_S.jsx)(Co,{...e,direction:"column",gap:2}),h3=(0,g3.forwardRef)(function({className:t,render:o=iZ,...n},r){return(0,_S.jsx)(St.Root,{ref:r,className:G(Sr["box-sizing"],t),render:o,...n})})});var Ap,SS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Ap={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var x3,w3,y3,v3=a(()=>{"use strict";we();gn();x3=c(I(),1);SS();w3=c(S(),1),y3=(0,x3.forwardRef)(function({className:t,variant:o,...n},r){return(0,w3.jsx)(St.Label,{ref:r,className:G(Ap.label,o&&Ap[`is-${o}`],t),...n})})});var _3,R3,S3,C3=a(()=>{"use strict";we();gn();_3=c(I(),1);SS();R3=c(S(),1),S3=(0,_3.forwardRef)(function({className:t,...o},n){return(0,R3.jsx)(St.Description,{ref:n,className:G(Ap.description,t),...o})})});var k3=a(()=>{"use strict"});var E3=a(()=>{"use strict"});var T3=a(()=>{"use strict"});var P3,I3,V8e,N3=a(()=>{"use strict";mv();P3=c(I(),1),I3=c(S(),1),V8e=(0,P3.forwardRef)(function(t,o){return(0,I3.jsx)(fv,{ref:o,...t})})});var A3,Mp,M3,O3=a(()=>{"use strict";go();we();A3=c(I(),1);et();vt();fS();Wc();Mp=c(S(),1),M3=(0,A3.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,Mp.jsxs)(ze.Item,{className:G(Sr["box-sizing"],ti.item,ti["is-default"],ti[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,Mp.jsx)(qe,{icon:Dd,className:G(ti["item-indicator-icon"]),size:n==="small"?20:24}),(0,Mp.jsx)(ze.ItemText,{children:r})]})})});var D3,L3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}D3={positioner:"wLaC4W-positioner"}});var V3,F3,sa,H3,B3=a(()=>{"use strict";go();we();V3=c(I(),1),F3=c(Ca(),1);fS();Wc();L3();l3();sa=c(S(),1),H3=(0,V3.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,sa.jsx)(ze.Portal,{children:(0,sa.jsx)(ze.Positioner,{...c3,alignItemWithTrigger:!1,style:n,className:G(Sr["box-sizing"],D3.positioner,t),children:(0,sa.jsx)(F3.ThemeProvider,{children:(0,sa.jsx)(ze.Popup,{ref:i,className:ti.popup,...r,children:(0,sa.jsx)(ze.List,{className:ti.list,children:(0,sa.jsx)("div",{className:ti["list-scrollable-container"],children:o})})})})})})})});function j3(e){return(0,z3.jsx)(ze.Root,{...e})}var z3,U3=a(()=>{"use strict";go();z3=c(S(),1)});var W3,$c,$3,G3=a(()=>{"use strict";go();we();W3=c(I(),1);et();vt();uS();d3();qh();$c=c(S(),1),$3=(0,W3.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,$c.jsx)(Gh,{className:G(Wh["outset-ring--focus-within-except-active"],Zi["trigger-wrapper"],n==="minimal"&&Zi["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,$c.jsxs)(ze.Trigger,{...i,className:G(Zi.trigger,n==="minimal"&&Zi["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,$c.jsx)(ze.Value,{className:l=>G(Zi["trigger-value"],l.value===""&&Zi["is-placeholder"]),children:r}),(0,$c.jsx)(qe,{className:Zi["trigger-caret"],icon:$s,size:18})]})})})});var Ji={};wt(Ji,{Item:()=>M3,Popup:()=>H3,Root:()=>j3,Trigger:()=>$3});var q3=a(()=>{"use strict";O3();B3();U3();G3()});var RS,Y3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}RS={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Kh,CS,cZ,yOe,K3=a(()=>{"use strict";we();Kh=c(I(),1);br();Y3();wS();CS=c(S(),1),cZ=(e,t)=>function(n){return typeof e=="function"?e(ot(n,t)):(0,Kh.cloneElement)(e,ot(n,t))},yOe=(0,Kh.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,CS.jsx)(yS,{className:G(RS.wrapper,t),style:l,render:cZ(i||(u=>(0,CS.jsx)("textarea",{...u})),{className:RS.textarea,ref:f,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var Xh=a(()=>{"use strict";YL();p3();k3();E3();wS();qh();T3();N3();q3();K3()});var X3=a(()=>{"use strict"});function Z3({className:e,label:t,description:o,children:n}){return(0,Op.jsxs)(h3,{className:e,children:[(0,Op.jsx)(y3,{children:t}),n,o&&(0,Op.jsx)(S3,{children:o})]})}var Op,J3=a(()=>{"use strict";b3();v3();C3();Op=c(S(),1)});var Q3=a(()=>{"use strict"});var eV=a(()=>{"use strict"});var Zh,kS,tV,ES=a(()=>{"use strict";Zh=c(I(),1),kS=(0,Zh.createContext)(void 0),tV=()=>(0,Zh.useContext)(kS)});var oV,nV,Dp,TS=a(()=>{"use strict";oV=c(I(),1);Xh();ES();nV=c(S(),1),Dp=(0,oV.forwardRef)(function({size:t,...o},n){let r=tV(),i=t??r;return(0,nV.jsx)(Ji.Item,{size:i,ref:n,...o})})});var rV,Qi,iV,sV=a(()=>{"use strict";rV=c(I(),1);Xh();J3();ES();TS();Qi=c(S(),1),iV=(0,rV.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,Qi.jsx)(Z3,{className:t,label:r,description:i,children:(0,Qi.jsxs)(Ji.Root,{items:n,inputRef:p,...d,children:[(0,Qi.jsx)(Ji.Trigger,{size:s,children:l}),(0,Qi.jsx)(Ji.Popup,{children:(0,Qi.jsx)(kS.Provider,{value:s,children:o||n?.map(f=>(0,Qi.jsx)(Dp,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var GOe,aV=a(()=>{"use strict";sV();TS();Dp.displayName="SelectControl.Item";GOe=Object.assign(iV,{Item:Dp})});var cV=a(()=>{"use strict"});var lV=a(()=>{"use strict";Xh();X3();Q3();eV();aV();cV()});var dV=a(()=>{"use strict"});var PS,pV=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}PS={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var uV,fV,Lp,mV,gV=a(()=>{"use strict";uV=c(I(),1);we();Bn();fV=c(Ca(),1);Wc();pV();Lp=c(S(),1),mV=(0,uV.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,Lp.jsx)(Rt.Portal,{children:(0,Lp.jsx)(Rt.Positioner,{align:t,side:o,sideOffset:n,style:s,className:G(Sr["box-sizing"],i,PS.positioner),children:(0,Lp.jsx)(fV.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Lp.jsx)(Rt.Popup,{ref:d,className:PS.popup,...l,children:r})})})})})});var hV,xV,bV,yV=a(()=>{"use strict";hV=c(I(),1);Bn();xV=c(S(),1),bV=(0,hV.forwardRef)(function({children:t,...o},n){return(0,xV.jsx)(Rt.Trigger,{ref:n,...o,children:t})})});function wV(e){return(0,vV.jsx)(Rt.Root,{...e})}var vV,_V=a(()=>{"use strict";Bn();vV=c(S(),1)});function SV({children:e,...t}){return(0,RV.jsx)(Rt.Provider,{...t,children:e})}var RV,CV=a(()=>{"use strict";Bn();RV=c(S(),1)});var aa={};wt(aa,{Popup:()=>mV,Provider:()=>SV,Root:()=>wV,Trigger:()=>bV});var kV=a(()=>{"use strict";gV();yV();_V();CV()});var es=a(()=>{"use strict";GL();qL();lV();vS();dV();kV()});function dZ(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function pZ(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function uZ(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function fZ(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function mZ(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function gZ(e=EV,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...EV,...t.context}}return e}function hZ(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function bZ(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function xZ(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var TV,EV,PV,IV=a(()=>{"use strict";TV=c(Be(),1);EV={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};PV=(0,TV.combineReducers)({routes:dZ,menuItems:pZ,metaMenuItems:uZ,dashboardWidgetTypes:fZ,dashboardDefaultLayout:mZ,dashboardContext:gZ,nudges:hZ,dashboardNotices:bZ,modals:xZ})});var IS={};wt(IS,{registerDashboardNotice:()=>PZ,registerMenuItem:()=>vZ,registerModal:()=>MZ,registerRoute:()=>yZ,registerSiteHubHelpMenuItem:()=>_Z,setDashboardContext:()=>EZ,setDashboardDefaultLayout:()=>AZ,setDashboardWidgetTypes:()=>kZ,setNudges:()=>TZ,unregisterDashboardNotice:()=>IZ,unregisterMenuItem:()=>RZ,unregisterModal:()=>OZ,unregisterRoute:()=>wZ,unregisterSiteHubHelpMenuItem:()=>SZ,updateDashboardNotice:()=>NZ,updateMenuItem:()=>CZ});function yZ(e){return{type:"REGISTER_ROUTE",route:e}}function wZ(e){return{type:"UNREGISTER_ROUTE",path:e}}function vZ(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function _Z(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function SZ(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function RZ(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function CZ(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function kZ(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function EZ(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function TZ(e){return{type:"SET_NUDGES",nudges:e}}function PZ(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function IZ(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function NZ(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function AZ(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function MZ(e){return{type:"REGISTER_MODAL",modal:e}}function OZ(e){return{type:"UNREGISTER_MODAL",id:e}}var NV=a(()=>{"use strict"});function AV(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var MV=a(()=>{"use strict"});var NS={};wt(NS,{getCurrentNudge:()=>jZ,getDashboardContext:()=>FZ,getDashboardDefaultLayout:()=>HZ,getDashboardNotices:()=>GZ,getDashboardWidgetTypes:()=>VZ,getMenuItems:()=>LZ,getMetaMenuItems:()=>WZ,getModals:()=>qZ,getNudgeByType:()=>zZ,getNudges:()=>BZ,getRoutes:()=>DZ,getSettingsRoute:()=>$Z});function DZ(e){return e.routes}function LZ(e){return e.menuItems}function VZ(e){return e.dashboardWidgetTypes}function FZ(e){return e.dashboardContext}function HZ(e){return e.dashboardDefaultLayout}function BZ(e){return e.nudges}function jZ(e){return e.nudges[0]??null}function zZ(e,t){return e.nudges?.find(n=>n.type===t)??null}function $Z(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function GZ(e){return e.dashboardNotices}function qZ(e){return e.modals}var OV,UZ,WZ,DV=a(()=>{"use strict";OV=c(Be(),1);MV();UZ=[],WZ=(0,OV.createSelector)((e,t)=>AV(e.metaMenuItems).find(({id:r})=>r===t)?.children??UZ,e=>[e.metaMenuItems])});var Jh,YZ,KZ,ke,Jo=a(()=>{"use strict";Jh=c(Be(),1);IV();NV();DV();YZ="spacepress-admin",KZ={reducer:PV,actions:IS,selectors:NS},ke=(0,Jh.createReduxStore)(YZ,KZ);(0,Jh.register)(ke)});var iF=Ze((wDe,rF)=>{"use strict";rF.exports=window.wp.htmlEntities});var aF=Ze((vDe,sF)=>{"use strict";sF.exports=window.wp.keycodes});function FS(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(cF);for(let n of Object.values(cF)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function HS(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function lF(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function ri(e,t,o=4.5){let n=lF(HS(e,t)),r=lF(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function dF(e){let t=FS();if(!t){e();return}let o=!1;for(let u of["primary","destructive"]){let m=t[u+"-fg"],h=t[u];((h[3]??1)<1||!ri(m,h)||!ri(m,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(o=!0))}let n=o?FS():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=u=>["field","muted","muted-hover"].filter(m=>r.some(h=>{let b=HS(u[m],h);return!ri(u.fg,b)||!ri(u["muted-fg"],b)})),s=i(n),l=u=>r.every(m=>ri(u["muted-fg"],m)),d=r.every(u=>(u[3]??1)===1&&ri(n.fg,u)&&ri(n.ring,u,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let u=FS();d=!!u&&l(u)&&!i(u).length}let p=u=>r.every(m=>{let h=n[u+"-text"];return ri(h,m)&&ri(h,HS(n[u+"-soft"],m))}),f=!p("destructive");f&&e("destructive-text","destructive-soft"),(!d||!p("warning")||f&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var cF,pF=a(()=>{"use strict";cF={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as dJ,setHostThemeColorSettings as pJ}from"@spacepress-admin/admin-toolkit";function Un(){return ns}function Kc(e){return`${e.pathname}${e.search}${e.hash}`}function fF(e){return e==="light"||e==="dark"?e:void 0}function fJ(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function mF(e,t){jS=e,pJ(e?dJ[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;BS.delete(i)&&o.style.removeProperty(i)};for(let r of uF){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;fJ(s)?(o.style.setProperty(i,s),BS.add(i)):n(r)}BS.size&&dF((...r)=>{for(let i of r.length?r:uF)n(i)})}function zS(){let e=new URLSearchParams;return ns&&(e.set("embed","1"),jS&&e.set("theme",jS)),e}function hF(e){if(!ns)return e;let t=new URL(e,window.location.origin);for(let[o,n]of zS())t.searchParams.set(o,n);return Kc(t)}function US(e){let t=new URL(e,window.location.origin);for(let o of uJ)t.searchParams.delete(o);return Kc(t)}function WS(e){window.parent!==window&&window.parent.postMessage(e,"*")}function bF(e){ns&&(WS({type:gF?"spacepress:route":"spacepress:ready",route:e}),gF=!0)}function xF(e){ns&&WS({type:"spacepress:title",title:e})}function yF(e){ns&&WS({type:"spacepress:dirty",dirty:e})}function wF(e){ns=e.embed===!0,ns&&(document.documentElement.classList.add("is-embedded"),mF(fF(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=fF(n);i&&mF(i,r)}))}var uJ,uF,ns,jS,BS,gF,ii=a(()=>{"use strict";pF();uJ=["embed","theme"],uF=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],ns=!1,BS=new Set;gF=!1});function _F(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function mJ(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function SF(e){let t=_F();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=mJ(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}vF=t}function Hp(){return vF??_F()}var vF,Bp=a(()=>{"use strict"});function GS(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function kF(e){try{return decodeURIComponent(e)}catch{return e}}function bJ(e,t){let o=GS(kF(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function xJ(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=Hp();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function EF(e){return xJ().some(t=>bJ(e,t))}function qS(e){return e&&typeof e=="object"?e:{}}function jp(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>gJ||!t.startsWith("/")||t.startsWith("//")||RF.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(hJ.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return CF.test(o)||CF.test(n)||RF.test(n)||EF(GS(n))?null:t}function yJ(e){let t=new URLSearchParams(e),o=jp(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return jp(r.searchParams.get("return"))}catch{return null}return null}function wJ(){return jp(qS(window.history.state)[$S])}function sb(e,t=Xc){return t?{...qS(e),[$S]:t}:e}function vJ(e=Xc){if(e)try{let t=window.history.state;if(qS(t)[$S]===e)return;window.history.replaceState(sb(t,e),"")}catch{}}function TF(e={}){if(Un()){Xc=null;return}let t=jp(e.return_path)??yJ(window.location.search);if(t){Xc=t,vJ(t);return}Xc=wJ()}function la(){return Xc}function YS(e,t){let o=e??"/",n=jp(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=GS(kF(i.pathname));return EF(s)?o:i.href}catch{return o}}function KS(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Kc(t)):e}var $S,gJ,RF,hJ,CF,Xc,zp=a(()=>{"use strict";ii();Bp();$S="spAdminReturnPath",gJ=1024,RF=/[\\\x00-\x20\x7f]/,hJ=/%(?![0-9a-fA-F]{2})/,CF=/(?:^|\/)\.\.(?:\/|$)/,Xc=null});function $J(e){return nR.add(e),()=>nR.delete(e)}function fb(){return(0,YF.useSyncExternalStore)($J,()=>as)}function Wp(e){as&&window.parent.postMessage({type:"spacepress:navigate",action:e},as.origin)}function rR(e){as&&window.parent.postMessage({type:"spacepress:editor",active:e},as.origin)}function KF(e){if(!Un()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){as={origin:o.origin,compact:n.compact};for(let r of nR)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&as?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),as=void 0}}var YF,as,nR,iR=a(()=>{"use strict";YF=c(I(),1);ii();nR=new Set});var $p=Ze((OLe,tH)=>{"use strict";tH.exports=window.wp.hooks});var ci=Ze((jLe,rH)=>{"use strict";rH.exports=window.wp.editor});var sH=Ze((zLe,iH)=>{"use strict";iH.exports=window.wp.mediaUtils});var aH=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as dQ,viewToQuery as pQ}from"@spacepress-admin/admin-toolkit";function uQ(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function hQ({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,bb.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,Qo.useState)(e),f=(0,xb.useRegistry)(),{record:u,hasResolved:m}=(0,ga.useEntityRecord)("root","postType",t),h=(0,xb.useSelect)(O=>O(ga.store).canUser("create",{kind:"postType",name:t}),[t]),[b,v]=(0,Qo.useState)();(0,Qo.useEffect)(()=>{if(m&&!b){let O=u?.default_view??cH;v({...O,type:"pickerGrid",layout:{}})}},[u?.default_view,m,b]);let g=(0,Qo.useMemo)(()=>b?pQ(b,t):{},[t,b]),x=(0,Qo.useMemo)(()=>({...g,...o}),[g,o]),{isLoading:y,fields:R}=s({postType:t}),{records:w,totalItems:_,totalPages:C,hasResolved:k}=mQ("postType",t,x,{enabled:m&&!!b}),T=(0,Qo.useMemo)(()=>[{id:"select",label:(0,bb.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let O={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},U=await f.resolveSelect(ga.store).getEntityRecords("postType",t,O),M=r?U:U?.[0];M&&n(M)},supportsBulk:!!r}],[r,n,f,d,t,o]),P=(0,Qo.useCallback)(O=>{m&&v(O)},[v,m]);return(0,cs.jsxs)(cs.Fragment,{children:[h&&u&&"import_handler"in u&&(0,cs.jsx)(lH.DropZone,{onFilesDrop:O=>{let N=O,U=o?.media_type;if(U){let M=Array.isArray(U)?U:U.split(",");N=O.filter(L=>M.some(A=>L.type===A||L.type.startsWith(A.replace("*",""))))}N.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(M=>{uQ(M)&&M.default(f,N)}).catch(M=>{console.error("Error loading import handler:",M)})},label:(0,bb.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,cs.jsx)(l,{data:w??[],fields:R,view:b??cH,actions:T,defaultLayouts:{pickerGrid:{}},onChangeView:P,isLoading:!m||!k||y,paginationInfo:{totalItems:_??0,totalPages:C??0},selection:d,onChangeSelection:p,getItemId:gQ,itemListLabel:i})]})}var Qo,ga,bb,lH,xb,cs,fQ,mQ,gQ,cH,bQ,dH,pH=a(()=>{"use strict";Qo=c(I(),1),ga=c(Qt(),1),bb=c($e(),1),lH=c(At(),1),xb=c(Be(),1);aH();cs=c(S(),1);fQ=dQ(ga.privateApis),mQ=fQ.useEntityRecordsWithPermissions,gQ=e=>e.id.toString(),cH={type:"pickerGrid",page:1,search:""};bQ=(0,Qo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,cs.jsx)(hQ,{...n,usePostFields:e,DataViewsPicker:t})}}}),dH=bQ});var uH=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function gR({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,yb.useState)(!1),l=(0,bH.useRegistry)(),d=(0,yb.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,kr.jsxs)(kr.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,kr.jsx)(tl.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Gp.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,kr.jsx)(tl.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let f=p.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(l,u)).catch(m=>{let h=m instanceof Error&&m.message?m.message:(0,Gp.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(xH.store).createErrorNotice(h,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,kr.jsx)(tl.Button,{icon:P0,onClick:p,children:(0,Gp.__)("Upload","spacepress-admin")})}),children:(0,kr.jsx)(mH.Suspense,{fallback:null,children:(0,kr.jsx)(dH,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map(fH):fH(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,Gp.__)("Media list","spacepress-admin")})})})]})}var mH,gH,tl,yb,hH,Gp,bH,xH,kr,xQ,fH,wb=a(()=>{"use strict";mH=c(I(),1),gH=c($p(),1),tl=c(At(),1),yb=c(ye(),1),hH=c(sH(),1),Gp=c($e(),1);et();bH=c(Be(),1),xH=c(zc(),1);pH();uH();kr=c(S(),1),xQ=e=>({...(0,hH.transformAttachment)(e),type:e.media_type}),fH=e=>xQ(e);(0,gH.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>gR,10)});import{useEntityValidity as yQ}from"@spacepress-admin/admin-toolkit";import{useParams as yH}from"@wordpress/route";function wQ(){let e=yH({from:"/collections/$collection/$slug",shouldThrow:!1}),t=yH({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,ol.useSelect)(i=>{let s=i(qp.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,ha.jsx)(Er.Suspense,{fallback:null,children:(0,ha.jsx)(_Q,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function vQ({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:f,collectionSpec:u,defaults:m,fromNative:h,toNative:b,useLoad:v,object:g,map:x}=r,[y]=(0,Er.useState)(()=>new i),{setIsEntityValid:R}=yQ(),{lockPostSaving:w,unlockPostSaving:_,lockPostAutosaving:C,unlockPostAutosaving:k}=(0,ol.useDispatch)(qp.store),T=v(()=>u(e),[e]),{base:P,edited:O,pending:N}=(0,ol.useSelect)(B=>{let V=B(hR.store);return{base:V.getEntityRecord("postType",t,o),edited:V.getEditedEntityRecord("postType",t,o),pending:V.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:U}=(0,ol.useDispatch)(hR.store),{record:M,values:L,omit:A}=(0,Er.useMemo)(()=>{let B=P&&O&&{...O,meta:{...x(g(P).meta??{}),...x(g(O).meta??{})}},V=T.kind==="ready"&&B?h(T.value,B):void 0;if(!n&&T.kind==="ready"&&V){let{role:Y}=f(),$=m(T.value.columns,F=>p(F.create,Y)),Q=h(T.value,N??{});for(let[F,W]of Object.entries($))V[F]==null&&!(F in Q)&&(V[F]=W)}let H=T.kind==="ready"?[T.value.primaryKey,T.value.title??"",T.value.content??"",T.value.slug??"","status","publishedAt"]:[];return{record:B,values:V,omit:H}},[T,P,O,N,n,p,f,m,h,x,g]),D=l(T.kind==="ready"&&L?{fields:T.value.columns,values:L,objects:y,omit:A,editing:n}:void 0),X=D.valid;return(0,Er.useEffect)(()=>{let B=`spacepress-fields:${e}/${o}`;return R(X),X||(w(B),C(B)),()=>{_(B),k(B),R(!0)}},[X,e,o,R,w,_,C,k]),M?(0,ha.jsx)(qp.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:T.kind!=="ready"?(0,ha.jsx)(d,{state:T}):(0,ha.jsx)(s,{fields:T.value.columns,editing:n,values:L??{},objects:y,jsonDrafts:D,omit:A,onChange:(B,V)=>{let H=b(T.value,{[B]:V});U("postType",t,o,{...H,...H.meta?{meta:{...x(g(N??{}).meta??{}),...g(H.meta??{})}}:{}})}})}):null}var Er,wH,qp,ol,hR,ha,_Q,vH=a(()=>{"use strict";Er=c(I(),1),wH=c(cS(),1),qp=c(ci(),1),ol=c(Be(),1),hR=c(Qt(),1),ha=c(S(),1);_Q=(0,Er.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,ha.jsx)(vQ,{...o,collection:n,schemaMod:e})}}});(0,wH.registerPlugin)("spacepress-admin-content-fields",{render:wQ})});import{unlock as SQ}from"@spacepress-admin/admin-toolkit";var _H,SH=a(()=>{"use strict";_H=c($p(),1);(0,_H.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=SQ(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});import{unlock as CH}from"@spacepress-admin/admin-toolkit";function PH({postId:e,current:t}){let o=(0,nl.useSelect)(r=>{let i=r(vb.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:n}=CH((0,nl.useDispatch)(vb.store));return(0,ko.jsx)(Vo.DropdownMenu,{icon:T1,label:(0,Yt.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,ko.jsx)(Vo.MenuGroup,{label:(0,Yt.sprintf)((0,Yt.__)("Current build %s","spacepress-admin"),t),children:(0,ko.jsx)(AH,{path:RQ(e),infoOf:TH,isDisabled:()=>o,onChoose:({id:i})=>{r(),n(i)}})})})}function IH(){return(0,nl.useSelect)(t=>{let{getCurrentRevision:o}=CH(t(vb.store));return o()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,ko.jsx)(Vo.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,Yt.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function NH({id:e,name:t}){let{createInfoNotice:o}=(0,nl.useDispatch)(EH.store),n=i=>!RH(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(RH(i))),o((0,Yt.sprintf)((0,Yt.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,ko.jsx)(Vo.DropdownMenu,{icon:i1,label:(0,Yt.sprintf)((0,Yt.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,ko.jsx)(Vo.MenuGroup,{label:(0,Yt.__)("Bring back text from","spacepress-admin"),children:(0,ko.jsx)(AH,{path:CQ(e),isDisabled:n,infoOf:s=>s.textGone?(0,Yt.__)("Its text is no longer stored","spacepress-admin"):n(s)?(0,Yt.__)("Made for earlier code","spacepress-admin"):s.versionId?TH(s):void 0,onChoose:s=>{i(),r(s)}})})})}function AH({path:e,infoOf:t,isDisabled:o,onChoose:n}){let[r,i]=(0,Yp.useState)(null),[s,l]=(0,Yp.useState)(!1);return(0,Yp.useEffect)(()=>{let d=new AbortController;return(0,kH.default)({path:e,signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?i(p):l(!0))}).catch(()=>{d.signal.aborted||l(!0)}),()=>d.abort()},[e]),s?(0,ko.jsx)(Vo.MenuItem,{disabled:!0,children:(0,Yt.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,ko.jsx)(ko.Fragment,{children:r.map(d=>(0,ko.jsx)(Vo.MenuItem,{disabled:o(d),info:t(d),onClick:()=>n(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,ko.jsx)(Vo.MenuItem,{disabled:!0,children:(0,Yt.__)("No saved revisions yet.","spacepress-admin")}):(0,ko.jsx)(Vo.Spinner,{})}var Yp,kH,Vo,nl,vb,Yt,EH,ko,TH,RQ,CQ,RH,_b=a(()=>{"use strict";Yp=c(I(),1),kH=c(vl(),1),Vo=c(At(),1),nl=c(Be(),1),vb=c(ci(),1),Yt=c($e(),1);et();EH=c(zc(),1),ko=c(S(),1),TH=({versionId:e})=>e?(0,Yt.sprintf)((0,Yt.__)("Build %s","spacepress-admin"),e):(0,Yt.__)("Build unknown","spacepress-admin"),RQ=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",CQ=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",RH=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var li=a(()=>{"use strict"});var EQ,d3e,ls=a(()=>{"use strict";li();EQ=new Map([["published","publish"],["scheduled","future"]]),d3e=new Map([...EQ].map(([e,t])=>[t,e]))});var DH,TQ,ds=a(()=>{"use strict";DH=c(S(),1),TQ=c(I(),1)});var LH,rl,g3e,ba=a(()=>{"use strict";LH=c(S(),1),rl=c(I(),1);ls();ds();g3e=(0,rl.createContext)(null)});function Wt(e,t="default",o){return{...PQ[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",o].filter(Boolean).join(" ")}}var PQ,Gn=a(()=>{"use strict";PQ={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var VH,FH,y3e,yR=a(()=>{"use strict";VH=c(S(),1),FH=c(I(),1);Gn();y3e=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var vR,di,P3e,_R=a(()=>{"use strict";vR=c(S(),1),di=c(I(),1);Gn();ls();li();ba();yR();ds();P3e=(0,di.createContext)(null)});function SR(e,t){return t?t.kind==="text"?pi(e).trim()?[pi(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(o=>SR(o,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([o,n])=>SR(e[o],n)):[]:[]}function BH(e,t,o,n){let r=e.map(s=>({title:s.some(l=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[l]?.label??"")),text:s.flatMap(l=>SR(o[l],t[l])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r[0];return{title:i?.text??`Section ${n+1}`,summary:r.find(s=>s!==i)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function OQ({path:e,field:t,value:o,...n}){let{onChange:r,createItem:i,activePath:s}=n,l=Array.isArray(o)?o:[],d=t.item??{kind:"text"},p=u=>{let m=l.slice();u(m),r(e,m)},f=(u,m)=>p(h=>h.splice(m,0,...h.splice(u,1)));return(0,he.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,he.jsx)("legend",{children:t.label}),l.map((u,m)=>{let h=`${e}.${m}`,b=`${t.label??"Item"} ${m+1}`,v=s===h||s?.startsWith(h+".");return(0,he.jsxs)("div",{className:"sp-ui-content-item","data-active":v||void 0,children:[(0,he.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,he.jsx)("span",{children:m+1}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:yc,label:`Move ${b} up`,disabled:m===0,onClick:()=>f(m,m-1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:xc,label:`Move ${b} down`,disabled:m===l.length-1,onClick:()=>f(m,m+1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:Hd,label:`Duplicate ${b}`,onClick:()=>p(g=>g.splice(m+1,0,structuredClone(u)))}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:k0,label:`Remove ${b}`,disabled:l.length<=(t.minItems??0),onClick:()=>p(g=>g.splice(m,1))})]}),(0,he.jsx)(RR,{...n,path:h,field:{...d,label:d.label||b},value:u,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,he.jsxs)(bo,{...Wt("secondary","compact"),onClick:()=>p(u=>u.push(i(d))),children:[(0,he.jsx)(bo.Icon,{icon:p0})," Add"]})]})}function RR({path:e,field:t,value:o,required:n,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:l,activePath:d}=i,p=t.label||e,f={label:p,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,he.jsx)(OQ,{...i,path:e,field:t,value:o});case"object":return(0,he.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":p,children:Object.entries(t.fields??{}).map(([u,m])=>(0,he.jsx)(RR,{...i,path:`${e}.${u}`,field:{...m,label:m.label||u},value:o?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,he.jsx)(sS,{label:p,checked:!!o,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(b=>({label:b,value:b})),m=n?u:[{label:"Not set",value:null},...u],h=pi(o)||(n?t.options?.[0]:null)||null;return(0,he.jsx)(eL,{...f,items:m,value:m.find(b=>b.value===h)??null,onValueChange:b=>s(e,b?.value??void 0)})}case"media":return(0,he.jsxs)("div",{className:"sp-ui-content-media",children:[l({value:pi(o),label:p,onSelect:u=>s(e,u)}),(0,he.jsx)(Cp,{...f,label:`${p} address`,value:pi(o),onValueChange:u=>s(e,u)})]});case"number":return(0,he.jsx)(Cp,{...f,type:"number",value:pi(o),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,he.jsx)(Cp,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:pi(o),onValueChange:u=>s(e,u)});default:return(0,he.jsx)(aS,{...f,rows:1,value:pi(o),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function DQ({keys:e,label:t,values:o,onChange:n,activePath:r}){let i=(0,Eo.useId)();return(0,he.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,he.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,he.jsx)(jn,{role:"group","aria-labelledby":i,children:(0,he.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,l)=>(0,he.jsx)("textarea",{rows:1,value:pi(o[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${l+1} of ${e.length}`,onChange:d=>n(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function LQ({keys:e,fields:t,values:o,required:n,...r}){let i=e.filter(l=>t[l]?.kind==="text"&&!/ alt$/i.test(t[l]?.label??"")),s=i.length>1;return(0,he.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,he.jsx)(DQ,{...r,keys:i,values:o,label:t[i[0]]?.label??"Text"}),e.filter(l=>t[l]&&!(s&&i.includes(l))).map(l=>(0,he.jsx)(RR,{...r,path:l,field:t[l],value:o[l],required:n?.includes(l)},l))]})}function VQ(e,t){let o=[];for(let n of e){let r=!1;for(let i of n){let s=t[i]?.shared,l=o.at(-1);l&&l.shared?.id===s?.id&&l.shared?.name===s?.name?r?l.lines.at(-1).push(i):l.lines.push([i]):o.push({shared:s,lines:[[i]]}),r=!0}}return o}function FQ({shared:e,actions:t,children:o}){let n=(0,Eo.useId)(),{where:r,pages:i}=e.all??e;return(0,he.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":n,children:[(0,he.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,he.jsx)(qe,{icon:fh,size:20}),(0,he.jsx)("h3",{id:n,children:e.name}),t,i.length>1?(0,he.jsxs)("details",{children:[(0,he.jsx)("summary",{children:r}),(0,he.jsx)("ul",{children:i.map(s=>(0,he.jsx)("li",{children:s},s))})]}):(0,he.jsx)("p",{children:r})]}),o]})}function jH({fields:e,sections:t,required:o,values:n,held:r,active:i,onChange:s,onReveal:l,createItem:d,renderMedia:p,renderShared:f}){let u=(0,Eo.useMemo)(()=>{let P=(t??[]).map(U=>U.map(M=>M.filter(L=>e[L])).filter(M=>M.length)).filter(U=>U.length),O=new Set(P.flat(2)),N=Object.keys(e).filter(U=>!O.has(U)).map(U=>[U]);return N.length?[...P,N]:P},[e,t]),[m,h]=(0,Eo.useState)(null),[b,v]=(0,Eo.useState)(""),g=(0,Eo.useRef)(null),x=(0,Eo.useRef)(null),y=u.length<2,R=y?0:m;(0,Eo.useEffect)(()=>{i?.path===null&&h(null);let P=i?.path;if(!P)return;let O=u.findIndex(N=>N.flat().includes(MQ(P)));O>=0&&h(O)},[i,u]),(0,Eo.useEffect)(()=>{i&&g.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,R]),(0,Eo.useEffect)(()=>{x.current&&(g.current?.querySelector(x.current)?.focus(),x.current=null)},[R]);let w=r?.map(P=>(0,he.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",P," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},P));if(!u.length)return w?.length?(0,he.jsx)("div",{className:"sp-ui-content",children:w}):null;let _={onChange:s,createItem:d,renderMedia:p,activePath:i?.path??void 0},C=(0,he.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function k(P){h(P),l?.(u[P].flat())}if(R===null||!u[R]){let P=b.trim().toLowerCase(),O=u.map((N,U)=>({index:U,shared:N.flat().every(M=>e[M]?.shared)&&N.flat().some(M=>!e[M].shared.alone),...BH(N,e,n,U)})).filter(N=>N.search.includes(P));return(0,he.jsxs)("div",{ref:g,className:"sp-ui-content",children:[w,C,u.length>8&&(0,he.jsx)(Lh,{"aria-label":"Search page content",placeholder:"Search",value:b,onValueChange:v}),(0,he.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:O.map(N=>(0,he.jsx)("li",{children:(0,he.jsxs)("button",{type:"button","data-section":N.index,onClick:()=>{x.current="h2",k(N.index)},children:[(0,he.jsx)("span",{children:N.title}),N.shared&&(0,he.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,he.jsx)(qe,{icon:fh,size:20})}),N.summary&&(0,he.jsx)("small",{children:N.summary})]})},N.index))}),!O.length&&(0,he.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let T=u[R];return(0,he.jsxs)("div",{ref:g,className:"sp-ui-content",children:[w,C,!y&&(0,he.jsxs)("div",{className:"sp-ui-content-head",children:[(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:Gs,label:"All sections",onClick:()=>{x.current=`[data-section="${R}"]`,h(null)}}),(0,he.jsx)("h2",{tabIndex:-1,children:BH(T,e,n,R).title}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:yc,label:"Previous section",disabled:R===0,onClick:()=>k(R-1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:xc,label:"Next section",disabled:R===u.length-1,onClick:()=>k(R+1)})]}),(0,he.jsx)("div",{className:"sp-ui-content-fields",children:VQ(T,e).map(P=>{let O=P.lines.map(N=>(0,he.jsx)(LQ,{..._,keys:N,fields:e,values:n,required:o},N[0]));return P.shared?(0,he.jsx)(FQ,{shared:P.shared,actions:f?.(P.shared),children:O},P.lines[0][0]):O})},R)]})}var he,Eo,MQ,pi,zH=a(()=>{"use strict";he=c(S(),1);vt();et();Eo=c(I(),1);Gn();MQ=e=>e.split(".")[0],pi=e=>typeof e=="string"||typeof e=="number"?String(e):""});var CR,Zp,Cb=a(()=>{"use strict";CR=c(S(),1),Zp=c(I(),1);Gn();ls();li();yR();_R();ba();ds()});var kR=a(()=>{"use strict";li()});var ER,Jp,sVe,$H=a(()=>{"use strict";ER=c(S(),1),Jp=c(I(),1);Gn();kR();ls();li();ba();ds();sVe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var TR,YQ,PR=a(()=>{"use strict";TR=c(S(),1),YQ=c(I(),1);ls();li();Cb();Gn();kR();ba();ds()});var IR,kb,GH=a(()=>{"use strict";IR=c(S(),1),kb=c(I(),1);Gn();ls();li();Cb();PR();ba();ds()});var qH,YH=a(()=>{"use strict";qH=c(S(),1);Gn();ds()});var KH,XH=a(()=>{"use strict";KH=c(S(),1);Gn()});var ZH=a(()=>{"use strict";li();ls();ba();Gn();_R();zH();Cb();$H();GH();PR();YH();XH()});var xa=Ze((KVe,JH)=>{"use strict";JH.exports=window.wp.blockEditor});var Tb,NR,Eb,QH,eB,qn,KQ,XQ,tB=a(()=>{"use strict";ZH();Tb=c(xa(),1),NR=c($p(),1),Eb=c($e(),1),QH=c(Be(),1),eB=c(ci(),1);vt();_b();qn=c(S(),1),KQ=({value:e,onSelect:t})=>(0,qn.jsxs)(qn.Fragment,{children:[e&&(0,qn.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,qn.jsx)(Tb.MediaUploadCheck,{children:(0,qn.jsx)(Tb.MediaUpload,{allowedTypes:["image"],onSelect:o=>t(o.url),render:({open:o})=>(0,qn.jsx)(bo,{...Wt("secondary","compact"),onClick:o,children:e?(0,Eb.__)("Replace image","spacepress-admin"):(0,Eb.__)("Choose image","spacepress-admin")})})})]}),XQ=({id:e,name:t})=>e?(0,qn.jsx)(NH,{id:e,name:t},e):null;(0,NR.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,QH.select)(eB.store).getCurrentPostType()==="sp_tsx_page"?(0,Eb.__)("Content","spacepress-admin"):e);(0,NR.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,qn.jsx)(jH,{...t,renderMedia:KQ,renderShared:XQ}))});function oB(e,t){for(let o of["fill","stroke"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n==="none"?"none":"currentColor")}for(let o of["stroke-width","stroke-linecap","stroke-linejoin"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n)}}function ZQ(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill","currentColor"),oB(t,n);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),oB(r,i),n.append(i)}return n}function Pb(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function sB(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return ZQ(e,o);if(!iB.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=Pb(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=sB(e,s);l&&r.append(l)}return r}function aB(e){return Array.from(e.attributes).filter(({name:t})=>JQ.test(t))}function nB(e,t,o=!0){let n=new Set,r=new Map;for(let d of t)for(let{name:p,value:f}of aB(d))p==="class"?d.classList.forEach(u=>n.add(u)):p.startsWith("data-")&&!e.hasAttribute(p)&&r.set(p,f);let i=Array.from(n).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,p)=>e.setAttribute(p,d)),o&&(e.dataset.spNested="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((d,p)=>e.removeAttribute(p)),delete e.dataset.spNested}}function AR(e,t){let o=[];for(let n=e.parentElement;n&&n!==t;n=n.parentElement)o.unshift(n);return o}function rB(e,t,o){let n=null,r;function i(){if(n&&e.contains(n))return;let l=e.querySelector(t);l&&(r?.(),n=l,r=o(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function MR(e,t,o){let n=e.ownerDocument,r=e.contains(n.activeElement)?n.activeElement:null,i=n.getSelection(),{anchorNode:s,anchorOffset:l=0,focusNode:d,focusOffset:p=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,o):t.insertBefore(e,o),r&&n.hasFocus()&&n.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,l,d,p)}function QQ(e,t){let{removeChild:o,insertBefore:n}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):o.call(this,r)},e.insertBefore=function(r,i){return n.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function eee(e,t,o){let n=e.createElement("template");n.innerHTML=t;let r=n.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),l=new Set;for(let p=r[0].parentElement;p;p=p.parentElement)l.add(p);function d(p,f){for(let u of Array.from(p.childNodes))if(u===r[0])f.append(s);else if(l.has(u)){let m=u,h=e.createElement(iB.has(m.localName)?m.localName:"div");for(let{name:b,value:v}of aB(m))h.setAttribute(b,v);f.append(h),d(m,h)}else if(!o){let m=sB(e,u);m&&f.append(m)}}return d(n.content,i),{root:i,page:s}}function tee(e,t,o,n){let r=e.ownerDocument,i=eee(r,t,o);if(!i)return;let{root:s,page:l}=i,d=[l],p=s.querySelectorAll("h1[data-sp-title]"),f=p.length===1?p[0]:null,u=r.createElement("div");u.hidden=!0,f?f.replaceWith(u):l.before(u),d.push(u);let m=AR(u,s),h=AR(l,s),b=[];if(n)for(let w of s.querySelectorAll("[data-sp-image-field]")){let _=w.dataset.spImageField;if(!_||!Object.hasOwn(n.fields,_))continue;let C=r.createElement("span");C.style.display="contents",w.replaceWith(C),b.push({target:C,field:_,kind:n.fields[_],original:{src:w.getAttribute("src"),alt:w.getAttribute("alt")??"",className:w.className}}),d.push(C)}let v=new Set([s]);for(let w of d){v.add(w);for(let _ of AR(w,s))v.add(_)}for(let w of v)if(!d.includes(w))for(let _ of Array.from(w.children))v.has(_)||_.setAttribute("inert",""),_!==l&&_.setAttribute(_.contains(l)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let g=new Map,x=QQ(e,g);function y(w,_,C){return rB(e,w,k=>{let T=r.createComment("");k.before(T),g.set(k,T),_===l?MR(k,l,null):MR(k,_.parentNode,_);let P=nB(k,C.slice(-1));return()=>{P(),g.delete(k),e.contains(k)&&MR(k,e,T),T.remove()}})}let R=[y(".is-root-container",l,h),y(".editor-visual-editor__post-title-wrapper",u,m)];return f&&R.push(rB(e,".editor-visual-editor__post-title-wrapper > h1",w=>nB(w,[f],!1))),n&&n.mount(b),()=>{R.forEach(w=>w()),x(),s.remove()}}function nee(e){let{documentElement:t,body:o,defaultView:n}=e,r=i=>{let s=n?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(o)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function iee(e){let t=[];for(let{sheet:o}of e.querySelectorAll(ree))!o||o.disabled||(o.disabled=!0,t.push(o));return()=>{for(let o of t)o.disabled=!1}}function Ib(e,t,o,n=!1,r){let i=OR(e,o);return i?.render(t,n,r),i?.dispose}function OR(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(x,y=!1,R){i=()=>{n?.();let w=x?tee(e,x,y,R):void 0,_=nee(o);n=()=>{_(),w?.()}},d()}let l=!1;function d(){r||l||(i?.(),i=void 0)}function p(){r--,d()}function f(x){l=x.type==="compositionstart",l||setTimeout(d)}o.addEventListener("compositionstart",f),o.addEventListener("compositionend",f);let u=o.createElement("style");u.textContent=oee+`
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
	`,t.length>0&&(u.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),o.head.append(u);let m,h=t.map(x=>{let y=o.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=()=>{m??=iee(o),p()},y.onerror=p,o.head.append(y),y}),b=t.length>0&&!e.classList.contains("spacepress-app");b&&e.classList.add("spacepress-app");function v(){o.removeEventListener("compositionstart",f),o.removeEventListener("compositionend",f),i=void 0,n?.(),u.remove(),m?.(),b&&e.classList.remove("spacepress-app");for(let x of h)x.onload=x.onerror=null,x.remove()}function g(x,y){return x===e&&y.length===t.length&&y.every((R,w)=>R===t[w])}return{matches:g,render:s,dispose:v}}function Nb(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var iB,JQ,oee,ree,Ab=a(()=>{"use strict";iB=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));JQ=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;oee=`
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
`;ree=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function LR(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Qp(e){return LR(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function see(e){return LR(e)?Qp({...Qp(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function lB({postType:e,postId:t,slot:o,interact:n}){let r=(0,Lb.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:f,writable:u,loaded:m}=(0,Lb.useSelect)(g=>{let x=g(Mb.store),y=x.getEntityRecord("postType",e,t),R=x.getEntityRecordEdits("postType",e,t)?.meta,w=y&&"meta"in y&&LR(y.meta)?y.meta:void 0,_=R&&Object.hasOwn(R,i)?R[i]:w?.[i],C=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!w,value:_,attachment:C,writable:!!w&&Object.hasOwn(w,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),h=m?s==="media"?see(f):Qp(p):Qp(d),b=Pb(h.src),v=b&&(0,Db.jsx)("img",{className:d.className,src:b,alt:h.alt??"",width:h.width,height:h.height});return!u||n?(0,DR.createPortal)(v,l):(0,Db.jsx)(gR,{allowedTypes:["image"],render:({open:g})=>(0,DR.createPortal)((0,Db.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:g,"aria-label":b?(0,Ob.__)("Replace image","spacepress-admin"):(0,Ob.__)("Add image","spacepress-admin"),children:v||(0,Ob.__)("Add image","spacepress-admin")}),l),onSelect:g=>{let x=Array.isArray(g)?g[0]:g;if(!x||x.media_type!=="image"||!Pb(x.url))return;let y=r.select(cB.store),R=r.select(Mb.store);if(!l.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||R.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let w=R.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:C}=Qp(x.media_details),k=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof C=="number"&&{height:C}};r.dispatch(Mb.store).editEntityRecord("postType",e,t,{meta:{...w,[i]:k}})}})}var DR,Lb,Mb,cB,Ob,Db,dB=a(()=>{"use strict";DR=c(ye(),1),Lb=c(Be(),1),Mb=c(Qt(),1),cB=c(ci(),1),Ob=c($e(),1);wb();Ab();Db=c(S(),1)});import{speak as fB}from"@wordpress/a11y";function VR(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function pB(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!VR(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function aee({target:e,source:t,position:o,finish:n}){let r=(0,Cn.useSelect)(Tr.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,Cn.useDispatch)(Tr.store),{setIsInserterOpened:p}=(0,Cn.useDispatch)(Vb.store),f=(0,Cn.useSelect)(v=>pB(v(Tr.store),e,t,o),[e,t,o]);if(!f)return null;function u(){let v=pB(r,e,t,o);v&&(n(),t?(l([t],r.getBlockRootClientId(t),v.root,v.index),d(t),fB((0,Kt.__)("Block moved.","spacepress-admin"))):p({rootClientId:v.root,insertionIndex:v.index}))}let m=()=>void s(f.root,f.marker),h=()=>void i(),b={before:t?(0,Kt.__)("Move before","spacepress-admin"):(0,Kt.__)("Insert before","spacepress-admin"),inside:t?(0,Kt.__)("Move inside","spacepress-admin"):(0,Kt.__)("Insert inside","spacepress-admin"),after:t?(0,Kt.__)("Move after","spacepress-admin"):(0,Kt.__)("Insert after","spacepress-admin")};return(0,ro.jsx)(Yn.MenuItem,{icon:{before:yc,inside:j1,after:xc}[o],onFocus:m,onBlur:h,onMouseEnter:m,onMouseLeave:h,onClick:u,children:b[o]})}function uB({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,Cn.useDispatch)(Tr.store),i=(0,Cn.useSelect)(d=>d(Tr.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,il.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,ro.jsxs)(Yn.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Kt.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,ro.jsx)(Tr.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function mB(){let[e,t]=(0,il.useState)(null),[o,n]=(0,il.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,Cn.useDispatch)(Tr.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,Cn.useDispatch)(Vb.store),d=(0,Cn.useSelect)(x=>x(Vb.store).isInserterOpened(),[]),{target:p,parent:f,children:u,canMove:m,validSource:h}=(0,Cn.useSelect)(x=>{let y=x(Tr.store),R=y.getSelectedBlockClientId(),w=C=>y.getBlockEditingMode(C)!=="disabled",_=R&&w(R)?R:null;return{target:_,parent:_&&y.getBlockParents(_,!0).find(w),children:_&&o&&!y.areInnerBlocksControlled(_)?y.getBlockOrder(_):null,canMove:o&&_&&VR(y,_),validSource:!e||VR(y,e)}},[e,o]);(0,il.useEffect)(()=>{h?e&&p&&p!==e&&n(!0):t(null)},[e,p,h]);function b(){i(),n(!1)}function v(){t(null),b()}function g(x){b(),r(x)}return(0,ro.jsx)(Yn.DropdownMenu,{label:e?(0,Kt.__)("Place block","spacepress-admin"):(0,Kt.__)("Block placement","spacepress-admin"),text:e?(0,Kt.__)("Place","spacepress-admin"):void 0,icon:Gg,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:x=>{if(!x)return b();d&&l(!1),n(!0)},children:()=>(0,ro.jsxs)(ro.Fragment,{children:[p&&p!==e&&(0,ro.jsxs)(Yn.MenuGroup,{children:[["before","inside","after"].map(x=>(0,ro.jsx)(aee,{target:p,source:e,position:x,finish:v},x)),!e&&m&&(0,ro.jsx)(Yn.MenuItem,{icon:Gg,info:(0,Kt.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),fB((0,Kt.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Kt.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,ro.jsx)(Yn.MenuItem,{onClick:()=>{v(),r(e)},children:(0,Kt.__)("Cancel move","spacepress-admin")}),(0,ro.jsxs)(Yn.MenuGroup,{label:(0,Kt.__)("Select","spacepress-admin"),children:[f&&(0,ro.jsx)(uB,{id:f,choose:g}),u?.map((x,y)=>(0,ro.jsx)(uB,{id:x,index:y,choose:g},x)),(0,ro.jsx)(Yn.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Kt.__)("Open List View","spacepress-admin")})]})]})})}var il,Tr,Yn,Cn,Vb,Kt,ro,gB=a(()=>{"use strict";il=c(I(),1),Tr=c(xa(),1),Yn=c(At(),1),Cn=c(Be(),1),Vb=c(ci(),1),Kt=c($e(),1);et();ro=c(S(),1)});var Fb=Ze((sFe,hB)=>{"use strict";hB.exports=window.wp.blocks});function cee(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function bB({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,sl.useState)(null),[s,l]=(0,sl.useState)(null),d=(0,al.useSelect)(Hb.store),{selectBlock:p,duplicateBlocks:f,mergeBlocks:u}=(0,al.useDispatch)(Hb.store),{setIsListViewOpened:m}=(0,al.useDispatch)(FR.store),{order:h,current:b,multiple:v,canDuplicate:g,listOpen:x}=(0,al.useSelect)(w=>{let _=w(Hb.store),C=_.getBlockOrder(),k=_.getSelectedBlockClientId(),P=[k&&_.getBlockHierarchyRootClientId(k),s,C[o??0],C[0]].find(N=>N!=null&&C.includes(N)),O=P&&_.getBlockName(P);return{order:C,current:P,multiple:_.hasMultiSelection(),canDuplicate:O&&_.getBlockEditingMode(P)==="default"&&(0,Bb.hasBlockSupport)(O,"multiple",!0)&&_.canInsertBlockType(O,""),listOpen:w(FR.store).isListViewOpened()}},[s,o]),y=(r??t)&&!v;if((0,sl.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,sl.useLayoutEffect)(()=>{if(!y||!b)return;let w=e.ownerDocument,_=w.createElement("style"),C='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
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
			`),w.head.append(_),e.dataset.spFocus=t?"deck":"section";let k=T=>{if(T.defaultPrevented||T.isComposing||T.key!=="Backspace"&&T.key!=="Delete")return;let P=T.key==="Backspace",O=P?-1:1;if(!d.getAdjacentBlockClientId(b,O))return;let N=cee(w,P);if(!N||N!==b&&d.getBlockRootClientId(N)!==b)return;let U=N!==b&&d.getAdjacentBlockClientId(N,O);if(U&&P)return;T.preventDefault();let M=d.getBlockName(N);U&&M&&d.canRemoveBlock(N)&&d.canRemoveBlock(U)&&(0,Bb.getBlockType)(M)?.merge&&u(N,U)};return e.addEventListener("keydown",k,!0),w.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",k,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+C)?.scrollIntoView({block:"center"})}},[e,b,y,t,d,u]),!b||h.length<2&&!y&&!t)return null;let R=h.indexOf(b);return(0,kn.jsxs)("div",{className:"spacepress-section-focus",children:[(0,kn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:F1,label:t?(0,Pr.__)("Focus slide","spacepress-admin"):(0,Pr.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:v,onClick:()=>i(!y)}),y&&(0,kn.jsxs)(kn.Fragment,{children:[(0,kn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Gs,label:t?(0,Pr.__)("Previous slide","spacepress-admin"):(0,Pr.__)("Previous section","spacepress-admin"),disabled:R===0,onClick:()=>void p(h[R-1],null)}),(0,kn.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,Pr.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,kn.jsxs)("span",{"aria-live":"polite",children:[R+1," / ",h.length]})}),(0,kn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ld,label:t?(0,Pr.__)("Next slide","spacepress-admin"):(0,Pr.__)("Next section","spacepress-admin"),disabled:R===h.length-1,onClick:()=>void p(h[R+1],null)}),n&&g&&(0,kn.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:l0,label:t?(0,Pr.__)("Duplicate slide","spacepress-admin"):(0,Pr.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([b])})]})]})}var sl,Hb,Bb,al,FR,Pr,kn,xB=a(()=>{"use strict";sl=c(I(),1),Hb=c(xa(),1),Bb=c(Fb(),1),al=c(Be(),1),FR=c(ci(),1),Pr=c($e(),1);et();vt();kn=c(S(),1)});var jb=Ze((dFe,yB)=>{"use strict";yB.exports=window.wp.preferences});function Wb(e){return(0,Ub.useSelect)(t=>!!t(HR.store).get(ll,e),[e])}function _B(e,t,o,n){let[r,i]=(0,fi.useState)("design"),[s,l]=(0,fi.useState)(!1);(0,fi.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=t==="sp_tsx_page",p=d?"content":s?"interact":r;function f(m){m!=="interact"&&i(m),l(m==="interact")}(0,fi.useLayoutEffect)(()=>{if(!e||n)return;e.dataset.spEditorMode=p;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,n,p,d]),(0,fi.useLayoutEffect)(()=>{if(!e||n)return;let m=e.ownerDocument.createElement("style");return m.textContent=lee,e.ownerDocument.head.append(m),()=>m.remove()},[e,n]);let u=Wb("markFields");return(0,fi.useLayoutEffect)(()=>{e&&!n&&e.toggleAttribute("data-sp-mark-fields",u&&p==="content")},[e,n,u,p]),{mode:p,fixed:d,choose:f,exit:()=>l(!1)}}function SB({mode:e,choose:t}){let o={content:{icon:E0,title:(0,ui.__)("Content","spacepress-admin"),info:(0,ui.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Ui,title:(0,ui.__)("Design","spacepress-admin"),info:(0,ui.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:a0,title:(0,ui.__)("Interact","spacepress-admin"),info:(0,ui.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,cl.jsx)(ps.DropdownMenu,{label:(0,ui.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:$s,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,cl.jsx)(ps.MenuGroup,{children:["content","design","interact"].map(r=>(0,cl.jsx)(ps.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function RB({body:e,exit:t}){return(0,fi.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,cl.jsx)("div",{className:"spacepress-interact-exit",children:(0,cl.jsx)(ps.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ui.__)("Back to editing","spacepress-admin")})})}var fi,ps,ui,Ub,HR,cl,ll,ya,wB,vB,zb,lee,BR=a(()=>{"use strict";fi=c(I(),1),ps=c(At(),1),ui=c($e(),1);et();Ub=c(Be(),1),HR=c(jb(),1),cl=c(S(),1),ll="spacepress-admin";(0,Ub.dispatch)(HR.store).setDefaults(ll,{markFields:!0,pageStyles:!0});ya=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",wB="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",vB="[data-sp-shared][data-sp-shared]",zb=":not(:focus-visible, :hover, [data-sp-revealed])",lee=`
	${ya} [data-sp-edit] { cursor: text }
	${ya} :is([data-sp-edit], [data-sp-edit-media], ${wB}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${ya} :is([data-sp-edit], [data-sp-edit-media])${zb},
	body[data-sp-mark-fields] ${ya} ${wB}${zb} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${ya} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${zb} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${ya} ${vB}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${ya} ${vB}${zb} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function jR(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function TB(e,t){return t.isValid&&jR(e,t.clientId)&&(0,Fo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>TB(e,o))}function CB(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>jR(e,i)))return{};let n=new Set(t.filter(i=>(0,Fo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,Fo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&TB(e,s)&&e.getBlockParents(i).every(l=>jR(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function kB(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,Fo.createBlock)(e,n)}function PB(e){let[t,o]=(0,wa.useState)(!1),[n]=(0,wa.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,$t.jsxs)($t.Fragment,{children:[(0,$t.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:_c,label:(0,mi.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,$t.jsx)(dee,{names:n,...e,close:()=>o(!1)})]}):null}function dee({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,wa.useState)(""),[s,l]=(0,wa.useState)(),d=(0,eu.useSelect)(dl.store),{insertBlocks:p}=(0,eu.useDispatch)(dl.store),f=(0,eu.useSelect)(g=>CB(g(dl.store),e),[e]),u=Object.entries(f).flatMap(([g,x])=>{let y=(0,Fo.getBlockType)(g);if(!y)return[];let R=x&&(Fo.getBlockLabel??Fo.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),w=y.title;return[w,R].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:g,title:w,label:R,block:x}]:[]}),m=u.find(g=>g.name===s)??u[0],h=(0,wa.useMemo)(()=>m&&kB(m.name,m.block),[m?.name,m?.block]),b=(0,EB.useRefEffect)(g=>Nb(g,".block-editor-block-preview__content iframe",x=>Ib(x,t,o,!0)),[t,o]);function v(){let g=CB(d,e);if(!m||!Object.hasOwn(g,m.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),R=kB(m.name,g[m.name]);n(),p([(0,Fo.cloneSanitizedBlock)(R)],x,y,!0,null)}return(0,$t.jsx)(pl.Modal,{title:(0,mi.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,$t.jsxs)("div",{className:"spacepress-components",children:[(0,$t.jsxs)("div",{className:"spacepress-components__browse",children:[(0,$t.jsx)(pl.SearchControl,{label:(0,mi.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,$t.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:g,title:x,label:y})=>(0,$t.jsxs)("button",{type:"button","aria-pressed":m.name===g,onClick:()=>l(g),children:[x,y&&y!==x&&(0,$t.jsx)("span",{children:y})]},g))})]}),h?(0,$t.jsxs)("div",{className:"spacepress-components__detail",children:[(0,$t.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,$t.jsx)(dl.BlockPreview,{blocks:h},m.name)}),(0,$t.jsx)(pl.Button,{variant:"primary",onClick:v,children:(0,mi.sprintf)((0,mi.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,$t.jsx)("p",{role:"status",children:r?(0,mi.__)("No matching components.","spacepress-admin"):(0,mi.__)("No components can be inserted here.","spacepress-admin")})]})})}var wa,dl,Fo,EB,pl,eu,mi,$t,IB=a(()=>{"use strict";wa=c(I(),1),dl=c(xa(),1),Fo=c(Fb(),1),EB=c(Yr(),1);Ab();pl=c(At(),1),eu=c(Be(),1),mi=c($e(),1);et();vt();$t=c(S(),1)});import{errorMessage as pee}from"@spacepress-admin/admin-toolkit";function AB({postId:e,postType:t}){let[o,n]=(0,va.useState)(!1);return t!=="page"?null:(0,Xt.jsxs)(Xt.Fragment,{children:[(0,Xt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Hd,label:(0,En.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Xt.jsx)(uee,{postId:e,close:()=>n(!1)},e)]})}function uee({postId:e,close:t}){let[o,n]=(0,va.useState)(""),[r,i]=(0,va.useState)(""),[s,l]=(0,va.useState)(!1),[d,p]=(0,va.useState)(""),[f,u]=(0,va.useState)("");async function m(){if(!(s||!o.trim())){l(!0),p("");try{let h=await(0,NB.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});u(h.edit)}catch(h){p(pee(h,(0,En.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Xt.jsx)(Ir.Modal,{title:f?(0,En.__)("Draft created","spacepress-admin"):(0,En.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,Xt.jsxs)(Xt.Fragment,{children:[(0,Xt.jsx)("p",{children:(0,En.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Xt.jsx)(Ir.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,En.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Xt.jsxs)("form",{onSubmit:h=>{h.preventDefault(),m()},children:[(0,Xt.jsx)("p",{children:(0,En.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Xt.jsx)(Ir.Notice,{status:"error",isDismissible:!1,children:d}),(0,Xt.jsx)(Ir.TextControl,{label:(0,En.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Xt.jsx)(Ir.TextControl,{label:(0,En.__)("Slug","spacepress-admin"),disabled:s,help:(0,En.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Xt.jsx)(Ir.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,En.__)("Create draft","spacepress-admin")})]})})}var va,NB,Ir,En,Xt,MB=a(()=>{"use strict";va=c(I(),1),NB=c(vl(),1),Ir=c(At(),1);et();En=c($e(),1);vt();Xt=c(S(),1)});import{unlock as VB}from"@spacepress-admin/admin-toolkit";function BB(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function DB(e,t){return BB(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function jB(e,t,o){let n=(0,Nr.useSelect)(A=>A(ke).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,Zt.useState)(null),[l,d]=(0,Zt.useState)(null),p=Wb("pageStyles"),[f,u]=(0,Zt.useState)(null),m=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:h,slug:b}=(0,Nr.useSelect)(A=>{let D=m&&A(FB.store).getEntityRecord("postType",e,t);return{status:D&&"status"in D?D.status:void 0,slug:D&&"slug"in D?D.slug:void 0}},[m,e,t]),v=m&&f?.postId===t&&f.postType===e?f:null,g=(0,Zt.useMemo)(()=>v?.styles.length?v.styles:r?.styles??gee,[v,r]);(0,Zt.useEffect)(()=>{if(!m)return;let A=new AbortController;return(0,LB.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:A.signal}).then(D=>{A.signal.aborted||u(D)}).catch(()=>{A.signal.aborted||u({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>A.abort()},[t,e,m,h,b]);let x=(0,Zt.useRef)(null),y=(0,Nr.useSelect)(A=>{if(r?.block==null||x.current===r)return null;let D=A(Kn.store);return D.getCurrentPostType()!==e||String(D.getCurrentPostId())!==t?null:A($b.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:R}=(0,Nr.useDispatch)($b.store),w=(0,Nr.useSelect)(A=>{let D=A($b.store);return!o&&e==="sp_tsx_page"&&!D.hasSelectedBlock()?D.getBlockOrder()[0]??null:null},[o,e]),{enableComplementaryArea:_}=(0,Nr.useDispatch)(fee),C=(0,Zt.useRef)(null);(0,Zt.useEffect)(()=>{!w||C.current===t||(C.current=t,R(w,null),window.matchMedia("(min-width: 782px)").matches&&_("core","edit-post/block"))},[w,t,R,_]);let[k,T]=(0,Zt.useState)([]),P=(0,Zt.useRef)(void 0);(0,Zt.useLayoutEffect)(()=>{if(T([]),!i||!p||!v&&!r){P.current?.dispose(),P.current=void 0;return}P.current?.matches(i,g)||(P.current?.dispose(),P.current=OR(i,g)),P.current?.render(v?.layout,!1,v?.imageFields?{fields:v.imageFields,mount:T}:void 0)},[i,r,v,p,g]);let O=(0,Zt.useRef)(null),N=(0,Zt.useRef)(null),U=(0,fl.useRefEffect)(A=>()=>{P.current?.dispose(),P.current=void 0;let X=Array.from(A.querySelectorAll(".is-root-container > [data-block]")).findIndex(B=>B.matches(".is-selected, .has-child-selected"));N.current=X<0?null:X},[]),M=(0,fl.useRefEffect)(A=>{if(!(!v&&!r))return Nb(A,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',D=>{let X=p?Ib(D,v?.layout,g):void 0,B=N.current??r?.block??null;O.current=B;let V=B===null?void 0:DB(D,B);return()=>{V?.(),X?.()}})},[p,r,v,g]),L=(0,fl.useRefEffect)(A=>{let D=O.current;if(D!=null)return O.current=null,DB(A,D);if(r?.block==null||x.current===r)return;let X=()=>{x.current=r};return BB(A,()=>v&&y?A.querySelector('[data-block="'+y+'"]'):null,B=>{B.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),X(),y&&R(y,null)},X)},[r,v,y,R]);return{page:r,site:v,pageStyles:g,images:k,body:i,setBody:s,deck:l===r,styleRef:U,focusRef:L,revisionsRef:M}}function zB({page:e,site:t,pageStyles:o,body:n,deck:r,canvas:i,children:s}){function l(){if(Un()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(la()??"/")}}let d=(0,fl.useViewportMatch)("medium"),p=(0,Nr.useSelect)(h=>VB(h(Kn.store)).isRevisionsMode(),[]),f=Wb("pageStyles"),{toggle:u}=(0,Nr.useDispatch)(HB.store),m=!!t?.layout||o.length>0;return(0,Et.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,ul.__)("Page editing","spacepress-admin"),children:[e?(0,Et.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Pd,label:(0,ul.__)("Back to page","spacepress-admin"),onClick:l}):s,n&&!i.fixed&&(0,Et.jsx)(SB,{...i}),!d&&!p&&(0,Et.jsxs)(Et.Fragment,{children:[(0,Et.jsx)(Kn.EditorHistoryUndo,{size:"compact"}),(0,Et.jsx)(Kn.EditorHistoryRedo,{size:"compact"})]}),(0,Et.jsxs)(mee,{children:[i.mode==="content"&&(0,Et.jsx)(OB,{scope:ll,name:"markFields",label:(0,ul.__)("Mark editable text","spacepress-admin")}),m&&(0,Et.jsx)(OB,{scope:ll,name:"pageStyles",label:(0,ul.__)("Use page styles","spacepress-admin")})]}),p&&m&&(0,Et.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Pc,label:(0,ul.__)("Use page styles","spacepress-admin"),"aria-pressed":f,onClick:()=>void u(ll,"pageStyles")}),e&&n&&!i.fixed&&(0,Et.jsx)(bB,{body:n,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Et.jsxs)(Et.Fragment,{children:[n&&(0,Et.jsx)(PB,{layout:t?.layout,styles:o}),(0,Et.jsx)(mB,{})]}),t?.canCopyPage&&(0,Et.jsx)(AB,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Et.jsx)(PH,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Et.jsx)(Kn.PostLastRevision,{})]})}var Zt,LB,Kn,$b,Nr,FB,fl,ul,HB,Et,fee,OB,mee,gee,UB=a(()=>{"use strict";Zt=c(I(),1),LB=c(vl(),1);Ab();gB();xB();BR();IB();_b();MB();vt();et();Kn=c(ci(),1),$b=c(xa(),1),Nr=c(Be(),1),FB=c(Qt(),1),fl=c(Yr(),1),ul=c($e(),1),HB=c(jb(),1);Jo();ii();zp();Et=c(S(),1),{interfaceStore:fee,MoreMenuPreferenceItem:OB,ViewMoreMenuGroup:mee}=VB(Kn.privateApis);gee=[]});var WB=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e571f0ef6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e571f0ef6"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as hee,privateApis as bee}from"@wordpress/route";import{unlock as xee,useRouter as yee}from"@spacepress-admin/admin-toolkit";function $B(e,t,o){let n=hee(),r=yee(),i=wee(),s=(0,us.useRef)(t?null:e??null);(0,us.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,us.useCallback)(f=>{n({to:o(f.postType,f.postId)})},[n,o]),d=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,us.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var us,wee,GB=a(()=>{"use strict";us=c(I(),1),{useCanGoBack:wee}=xee(bee)});function vee(){let e=(0,YB.useSelect)(t=>t(KB.store).get("core","showIconLabels"),[]);(0,qB.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var qB,YB,KB,XB,ZB=a(()=>{"use strict";qB=c(I(),1),YB=c(Be(),1),KB=c(jb(),1);XB=vee});import{useNavigate as _ee}from"@wordpress/route";function ej(e,t,o){let n=_ee(),r=(0,Gb.useRef)(null),i=(0,JB.useSelect)(s=>{let l=s(QB.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,Gb.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var Gb,JB,QB,tj=a(()=>{"use strict";Gb=c(I(),1),JB=c(Be(),1),QB=c(Qt(),1)});function rj(e,t){let o=(0,qb.useSelect)(r=>{let i=r(nj.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!See.includes(i.code))return null;let s=r(zR.store).getNotices().find(l=>l.id==="editor-save"&&l.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:n}=(0,qb.useDispatch)(zR.store);(0,oj.useEffect)(()=>{o&&n(o,{id:"editor-save"})},[o,n])}var oj,qb,nj,zR,See,ij=a(()=>{"use strict";oj=c(I(),1),qb=c(Be(),1),nj=c(Qt(),1),zR=c(zc(),1),See=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as Ree,useLinkProps as Cee}from"@wordpress/route";import{unlock as kee,SiteIconBackButton as Eee}from"@spacepress-admin/admin-toolkit";function sj(){let{permalink:e,label:t}=(0,tu.useSelect)(n=>{let r=n(gi.store),i=r.getCurrentPostType(),s=i?n(aj.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,xt.jsx)(gi.PluginMoreMenuItem,{icon:L1,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,ml.__)("View post","spacepress-admin")}):null}function Aee({to:e}){let t=fb(),o=(0,fs.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Tn.useEffect)(()=>{if(t)return rR(!0),()=>rR(!1)},[t]),t?.compact?(0,xt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,ml.__)("Dashboard","spacepress-admin"),children:[(0,xt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Pd,label:(0,ml.__)("Go back","spacepress-admin"),onClick:()=>Wp("admin")}),(0,xt.jsx)(gi.PluginMoreMenuItem,{icon:Ys,onClick:()=>Wp("palette"),children:(0,ml.__)("Search","spacepress-admin")}),o&&(0,xt.jsx)(sj,{})]}):(0,xt.jsxs)(xt.Fragment,{children:[!t&&(0,xt.jsx)(Eee,{to:e}),o&&(0,xt.jsx)(sj,{})]})}function Mee(e,t,o){return e==="sp_tsx_page"?"/":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function Oee({settings:e,postType:t,postId:o,isPreview:n=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,o);XB(),ej(t,o,i),rj(t,o);let l=Ree(),d=(0,Tn.useRef)(),p=(0,fs.useRefEffect)(M=>{M.inert=!0;function L(){r!==null&&l({to:s})}return M.parentElement?.addEventListener("click",L),()=>{M.parentElement?.removeEventListener("click",L),M.inert=!1}},[l,s,r]),{page:f,site:u,pageStyles:m,images:h,body:b,setBody:v,deck:g,styleRef:x,focusRef:y,revisionsRef:R}=jB(t,o,n),w=_B(b,t,o,n),_=(0,fs.useMergeRefs)([x,y,n?p:null,d,v]),C=(0,Tn.useRef)(null),k=Cee({to:s}),T=(0,fs.usePrevious)(n)??n;(0,Tn.useEffect)(()=>{n!==T&&(n?C.current?.focus():d.current?.focus())},[n,T]);let P=$B({postType:t,postId:o},n,i),O=(0,tu.useSelect)(M=>M(gi.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:N}=(0,tu.useDispatch)(gi.store);(0,Tn.useLayoutEffect)(()=>{O&&N("post-only")},[O,N]);let U=(0,Tn.useMemo)(()=>({...e,...P,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:w.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:w.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:w.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:n||w.mode==="interact"}),[e,n,P,w.mode]);return!t||!o?null:(0,xt.jsxs)("div",{ref:R,className:"spacepress-admin-site-editor","data-fixed-page":w.fixed||void 0,"data-editor-mode":w.mode,children:[(0,xt.jsxs)(Tee,{postType:t,postId:o,settings:U,styles:e.styles,forceDisableBlockTools:n,contentRef:_,iframeProps:{tabIndex:n?-1:0},children:[!n&&(0,xt.jsx)(Iee,{children:(0,xt.jsx)(zB,{canvas:w,page:f,site:u,pageStyles:m,body:b,deck:g,children:(0,xt.jsx)(Aee,{to:Mee(t,o,s)})})}),u&&h.map((M,L)=>(0,xt.jsx)(lB,{postId:o,postType:t,slot:M,interact:w.mode==="interact"},o+":"+L)),(0,xt.jsx)(Nee,{})]}),w.fixed&&(0,xt.jsx)(IH,{}),w.mode==="interact"&&(0,xt.jsx)(RB,{body:b,exit:w.exit}),(0,xt.jsx)(Pee,{isActive:!n}),n&&r!==null&&(0,xt.jsx)("a",{...k,className:G("spacepress-admin-site-editor__hyperlink",k.className),"aria-label":(0,ml.__)("Edit","spacepress-admin"),ref:C})]})}var Tn,aj,tu,gi,ml,fs,xt,Tee,Pee,Iee,Nee,Dee,cj,lj=a(()=>{"use strict";we();vt();et();iR();Tn=c(I(),1),aj=c(Qt(),1),tu=c(Be(),1),gi=c(ci(),1),ml=c($e(),1),fs=c(Yr(),1);wb();vH();SH();_b();tB();dB();UB();BR();WB();GB();ZB();tj();ij();xt=c(S(),1),{Editor:Tee,FullscreenMode:Pee,BackButton:Iee,PreferencesModal:Nee}=kee(gi.privateApis);Dee=(0,Tn.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,xt.jsx)(Oee,{...r,entityEditorPath:o})}return{default:t(e(n))}}),cj=Dee});function ou({children:e}){return(0,dj.jsx)(Co,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var dj,UR=a(()=>{"use strict";es();dj=c(S(),1)});import{unlock as Lee}from"@spacepress-admin/admin-toolkit";function Fee({settings:e,template:t,postType:o,postId:n}){let r=(0,Yb.useRef)(null);return(0,hi.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,hi.jsx)(Ar.BlockContextProvider,{value:{postId:n,postType:o},children:(0,hi.jsx)(Vee,{value:t,settings:e,children:(0,hi.jsx)(Ar.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,hi.jsxs)(pj.Disabled,{children:[(0,hi.jsx)(Ar.__unstableEditorStyles,{styles:e.styles}),(0,hi.jsx)(Ar.BlockList,{renderAppender:!1})]})})})})})}var Yb,pj,Ar,hi,Vee,Hee,uj,fj=a(()=>{"use strict";Yb=c(I(),1),pj=c(At(),1),Ar=c(xa(),1);wb();hi=c(S(),1),{ExperimentalBlockEditorProvider:Vee}=Lee(Ar.privateApis);Hee=(0,Yb.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(Fee))}}),uj=Hee});function WR({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,gj.jsx)("iframe",{src:t.toString(),title:(0,mj.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var mj,gj,hj=a(()=>{"use strict";mj=c($e(),1),gj=c(S(),1)});var xj=Ze((mHe,bj)=>{"use strict";bj.exports=window.wp.blockSerializationDefaultParser});function Bee(e){let t=(0,bi.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,bi.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,bi.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,bi.createBlock)("core/html",{content:e})]}function yj(e,t,o){if(!iu(e))return;let n=(0,Kb.select)($R.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,bi.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?Bee(s.originalContent):[s]);(0,Kb.dispatch)($R.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var bi,$R,Kb,wj=a(()=>{"use strict";bi=c(Fb(),1),$R=c(Qt(),1),Kb=c(Be(),1);rx()});import{unlock as jee}from"@spacepress-admin/admin-toolkit";function*_j(e){for(let t of e)yield t,t.innerBlocks&&(yield*_j(t.innerBlocks))}function GR(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function vj(e){return e?Sj((0,qR.parse)(e)):void 0}async function Sj(e){let t=[];for(let o of _j(e))if(o.blockName==="core/navigation"){t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>vj(GR(r)))):t.push(jee((0,Ho.resolveSelect)(Bo.store)).getNavigationFallbackId().then(r=>(0,Ho.resolveSelect)(Bo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>vj(GR(i)))))}else o.blockName==="core/page-list"&&t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function zee(e){if(e)return Promise.allSettled([(0,Ho.resolveSelect)(Bo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Ho.resolveSelect)(Bo.store).getEntityRecord("root","globalStyles",e)])}async function nu(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:o}=e;try{let{editorPost:n,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(n(t,o))}catch(n){throw new gl("Could not load editor assets",{cause:n})}await Promise.allSettled([(0,Ho.resolveSelect)(Bo.store).getEntityRecord("postType",t,o).then(n=>{let r=GR(n),i=r?(0,qR.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&yj(t,o,r),Sj(i)}),(0,Ho.resolveSelect)(Bo.store).canUser("update",{kind:"root",name:"site"}),(0,Ho.resolveSelect)(Bo.store).__experimentalGetCurrentGlobalStylesId().then(zee),(0,Ho.resolveSelect)(Bo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Ho,Bo,qR,gl,YR=a(()=>{"use strict";Ho=c(Be(),1),Bo=c(Qt(),1),qR=c(xj(),1);wj();gl=class extends Error{}});var kj={};wt(kj,{default:()=>Cj});import{privateApis as Uee}from"@wordpress/route";import{unlock as Wee}from"@spacepress-admin/admin-toolkit";function Gee(e){return"url"in e?(0,_a.jsx)(WR,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,_a.jsx)(uj,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,_a.jsx)(cj,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function Cj({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=$ee({from:e})??{},[n,r]=(0,ru.useState)(),[i,s]=(0,ru.useState)({isLoaded:!1,template:[]});if((0,ru.useEffect)(()=>{let p=!1;return t&&qee(t,o).then(f=>{p||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof gl){p||r(f);return}p||s({isLoaded:!0,template:void 0})}),()=>{p=!0}},[t,o]),n)throw n;if(!t)return null;let{component:l=Gee,...d}=t;return i.isLoaded?(0,_a.jsx)(l,{...d,template:i.template??[]}):(0,_a.jsx)(ou,{children:(0,_a.jsx)(Rj.ProgressBar,{})})}var ru,Rj,_a,$ee,qee,Ej=a(()=>{"use strict";ru=c(ye(),1),Rj=c(At(),1);lj();UR();fj();hj();YR();_a=c(S(),1),{useLoaderData:$ee}=Wee(Uee);qee=async(e,t)=>{try{await(t??nu(e))}catch(n){if(!t||!(n instanceof gl))throw n;await nu(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var Gj=c(sC(),1),qj=c(vl(),1);var pC=c(Qt(),1),uC=c(Be(),1),fC=c(nx(),1);rx();var mC=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,uC.select)(pC.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&iu(p));return t(l?{...e,path:(0,fC.addQueryArgs)(o,{_embed:"author"})}:e)};var Qb=c(I(),1),tn=c(Be(),1),pBe=c(Ca(),1);import{privateApis as _te}from"@wordpress/route";import{unlock as Ste}from"@spacepress-admin/admin-toolkit";var oC=c(I(),1),Vj=c(Ca(),1);we();var Fj=c($e(),1),QR=c(Be(),1),eC=c(Qt(),1);import{privateApis as ate}from"@wordpress/route";import{Page as cte,useColorPreference as lte,unlock as dte}from"@spacepress-admin/admin-toolkit";we();var Tt=c(I(),1);vt();var Xb=c(Ca(),1);et();var Mr=c(At(),1),Pj=c(Qt(),1),hl=c($e(),1),Zb=c(Yr(),1),Ij=c(Bh(),1),Xn=c(Be(),1),Jb=c(zc(),1),Nj=c(cS(),1);import{NavigableRegion as Yee,useColorPreference as Kee,Page as Xee,unlock as Zee,EntityValidityProvider as Jee,formatDocumentTitle as Tj,useRouterState as XR,useSiteName as Qee}from"@spacepress-admin/admin-toolkit";import{speak as ete}from"@wordpress/a11y";import{privateApis as tte}from"@wordpress/route";var pa=c(I(),1);es();var ss=c($e(),1),tR=c(Be(),1);et();Jo();we();vt();var GV=c(At(),1);et();var LV=c(I(),1),VV=c(At(),1),FV=c(S(),1);import{privateApis as XZ}from"@wordpress/route";import{unlock as ZZ}from"@spacepress-admin/admin-toolkit";var{createLink:JZ}=ZZ(XZ);function QZ(e,t){return(0,FV.jsx)(VV.__experimentalItem,{as:"a",ref:t,...e})}var eJ=(0,LV.forwardRef)(QZ),tJ=JZ(eJ),Qh=tJ;var UV=c(I(),1);vt();es();var tb=c(At(),1),WV=c($e(),1);et();vt();var HV=c(S(),1);function AS({badge:e}){return e==null||e===""?null:(0,HV.jsx)(f_,{children:String(e)})}var $V=c(ne(),1);et();var eb={home:Sc,dashboard:Sc,page:Rc,pages:Rc,post:Ac,verse:Ac,book:Ec,docs:Ec,postContent:Ec,postList:ih,list:ih,listView:jg,table:ap,database:ap,grid:_c,image:qs,media:qs,brush:Ui,calendar:l1,design:Ui,settings:Zr,cog:Zr,gear:Zr,clock:gh,location:Ug,star:dh,person:oh,mail:Tg,people:$i,pin:i0,users:$i,plugins:kc,postAuthor:oh,comment:Kr,comments:Kr,commentContent:Kr,envelope:Tg,store:Ks,commerce:Ks,cart:Ks,products:Ks,globe:Xr,globals:Xr,shield:Tc,starEmpty:dh,identity:Tc,lock:J1,mapMarker:Ug,key:q1,tool:Gi,tools:Gi,chartBar:Wi,analytics:Wi,layout:K1,box:a1,archive:Td,bell:Ad,tag:S0,time:gh,category:pg,code:Cg,file:Ng,wordpress:mp,styles:Pc,navigation:qg,payment:Cc,paragraph:Kg,"admin-home":Sc,"admin-page":Rc,"admin-post":Ac,"admin-media":qs,"admin-comments":Kr,"admin-appearance":Ui,"admin-plugins":kc,"admin-users":$i,"admin-tools":Gi,"admin-settings":Zr,"admin-generic":Zr,"admin-site":Xr,"admin-site-alt3":Xr,"admin-network":Xr,"admin-customizer":Pc,"admin-links":qg,"book-alt":Ec,"chart-bar":Wi,"chart-area":Wi,"chart-line":Wi,"chart-pie":Wi,"editor-code":Cg,"editor-table":ap,"grid-view":_c,"list-view":jg,"media-document":Ng,"media-archive":Td,"shield-alt":Tc,"wordpress-alt":mp,groups:$i,networking:Xr,"products-alt":Ks,money:Cc,"money-alt":Cc,art:Ui,category_icon:pg};function BV(e){let t=e.trim();if(t){if(Object.hasOwn(eb,t))return eb[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(eb,o))return eb[o]}}}var oJ={dashboard:Sc,settings:Zr,"settings-general":Zr,"settings-users":$i,"settings-reading":Kg,"settings-discussion":Kr,"settings-plugins":kc,"settings-tools":Gi,"settings-deployments":Td,"settings-experiments":Gi,page:Rc,post:Ac,plugins:kc,attachment:qs,media:qs,comment:Kr,comments:Kr,globals:Xr,tools:Gi,users:$i,"users-identity":Tc,classic:mp,finance:Cc};function jV(e){for(let[t,o]of Object.entries(oJ))e(t,{icon:o})}var Rr=c(S(),1);function zV(e){return(0,UV.isValidElement)(e)&&(e.type===$V.SVG||e.type==="svg")}function MS(e){if(zV(e))return(0,Rr.jsx)(qe,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,Rr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=BV(e);if(zV(t))return(0,Rr.jsx)(qe,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,Rr.jsx)(tb.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function ob(){return(0,Rr.jsx)(qe,{icon:(0,WV.isRTL)()?x1:v1})}function ts({icon:e,badge:t,trailing:o,children:n}){return(0,Rr.jsxs)(Co,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[MS(e),(0,Rr.jsx)(tb.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,Rr.jsx)(AS,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var Gc=c(S(),1);function Vp({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,Gc.jsx)(ts,{icon:t,badge:n,children:o});return s?(0,Gc.jsxs)(GV.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:G("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,Gc.jsx)(qe,{icon:o1,size:20})]}):(0,Gc.jsx)(Qh,{to:r,className:G("spacepress-admin-sidebar-navigation-item",e),children:l})}we();var qV=c(At(),1);var nb=c(S(),1);function OS({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,nb.jsx)(qV.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,nb.jsx)(ts,{icon:o,badge:r,trailing:(0,nb.jsx)(ob,{}),children:n})})}we();var YV=c(I(),1);vt();var qc=c(At(),1);et();var KV=c(Yr(),1),XV=c(Be(),1);Jo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var ni=c(S(),1),nJ=.2;function DS({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,XV.useSelect)(f=>f(ke).getMenuItems(),[]),d=(0,YV.useMemo)(()=>l.filter(f=>f.parent===t),[l,t]),p=(0,KV.useReducedMotion)();return(0,ni.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,ni.jsx)(qc.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,ni.jsx)(ts,{icon:o,badge:r,trailing:(0,ni.jsx)(qe,{icon:g1,className:G("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,ni.jsx)(qc.__unstableAnimatePresence,{initial:!1,children:i&&(0,ni.jsx)(qc.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:nJ,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((f,u)=>(0,ni.jsx)(Vp,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var rb=c(S(),1);function LS({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,rb.jsx)(Qh,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,rb.jsx)(ts,{icon:o,badge:r,trailing:(0,rb.jsx)(ob,{}),children:n})})}vt();es();var Yc=c(At(),1),ib=c($e(),1);et();var JV=c(Yr(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var os=c(S(),1);import{useNavigate as rJ}from"@wordpress/route";var iJ=.3,ZV=e=>({x:e==="forward"?100:-100,opacity:0}),sJ={initial:ZV,animate:{x:0,opacity:1},exit:ZV};function VS({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:l}){let d=(0,ib.isRTL)()?Ld:Gs,p=(0,JV.useReducedMotion)(),f=rJ(),u=async m=>{m.preventDefault(),await f({to:r?.to??""}),l({id:i,direction:"backward"})};return(0,os.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,os.jsx)(Yc.__unstableAnimatePresence,{initial:!1,children:(0,os.jsxs)(Yc.__unstableMotion.div,{custom:n,variants:sJ,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:p?0:iJ,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,os.jsxs)(Co,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,os.jsx)(Ue,{icon:d,onClick:u,label:(0,ib.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,os.jsx)(Yc.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},s)})})}vt();es();var QV=c(At(),1);et();var Fp=c($e(),1),eF=c(ye(),1),tF=c(Be(),1),oF=c(Qt(),1);Jo();import{Link as aJ}from"@wordpress/route";import{unlock as cJ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var qt=c(S(),1),{Menu:ca}=cJ(QV.privateApis);function lJ(){let{currentUser:e,logoutUrl:t}=(0,tF.useSelect)(i=>{let{getCurrentUser:s}=i(oF.store),{getDashboardContext:l}=i(ke);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,eF.useState)();return(0,qt.jsx)(aa.Provider,{delay:0,children:(0,qt.jsxs)(aa.Root,{children:[(0,qt.jsxs)(ca,{onOpenChange:()=>{},children:[(0,qt.jsx)(ca.TriggerButton,{render:(0,qt.jsx)(aa.Trigger,{"aria-label":(0,Fp.__)("Account","spacepress-admin"),render:(0,qt.jsx)(bo,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,qt.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,qt.jsx)(qe,{size:22,icon:I1})})}),(0,qt.jsxs)(ca.Popover,{children:[(0,qt.jsx)(ca.Item,{render:(0,qt.jsx)(aJ,{to:"/profile"}),children:(0,qt.jsx)(ca.ItemLabel,{children:(0,Fp.__)("Profile","spacepress-admin")})}),(0,qt.jsx)(ca.Item,{render:(0,qt.jsx)("a",{href:t}),children:(0,qt.jsx)(ca.ItemLabel,{children:(0,Fp.__)("Log out","spacepress-admin")})})]})]}),(0,qt.jsx)(aa.Popup,{children:(0,Fp.__)("Account","spacepress-admin")})]})})}var nF=lJ;we();vt();var ab=c(Be(),1),rs=c($e(),1),PF=c(Qt(),1),IF=c(iF(),1);et();var Zc=c(aF(),1),NF=c(Bh(),1),XS=c(nx(),1);zp();import{SiteIconLink as _J}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var Cr=c(S(),1),SJ={displayShortcut:Zc.displayShortcut.primary("k"),ariaKeyShortcut:Zc.rawShortcut.primary("k"),label:Zc.shortcutAriaLabel.primary("k")};function RJ(){let{homeUrl:e,siteTitle:t}=(0,ab.useSelect)(l=>{let{getEntityRecord:d}=l(PF.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,XS.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,ab.useDispatch)(NF.store),n=(0,rs.__)("Open command palette","spacepress-admin"),r=la(),i,s;return r?r==="/"?(i={href:YS(e,r),"aria-label":(0,rs.__)("Back to site","spacepress-admin")},s=(0,rs.__)("\u2190 Back to site","spacepress-admin")):(i={href:YS(e,r),"aria-label":(0,rs.sprintf)((0,rs.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,XS.filterURLForDisplay)(e):"/"),(0,Cr.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,Cr.jsx)(_J,{to:"/","aria-label":(0,rs.__)("Go to the Dashboard","spacepress-admin")}),(0,Cr.jsx)(bp,{...i,className:G("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,Cr.jsxs)("span",{children:[(0,Cr.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,IF.decodeEntities)(t)}),(0,Cr.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,Cr.jsx)(yn,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,Cr.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ys,onClick:()=>o(),size:"compact",label:n,shortcut:SJ})})]})}var AF=RJ;var Up=c(I(),1),DF=c(Be(),1);Jo();import{useMatches as kJ}from"@spacepress-admin/admin-toolkit";var MF=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},CJ=(e,t,o)=>{if(!o||o===e)return!1;let n=MF(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},cb=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=MF(e),r=null,i=0;for(let s of t)s.to&&CJ(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Jc=(e,t)=>e?t.find(o=>o.id===e):void 0,ZS=(e,t)=>{let o=Jc(Jc(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:ZS(o.id,t)},OF=(e,t)=>{let o=Jc(Jc(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},JS=(e,t)=>{let o=Jc(e,t);if(o)return o.parent_type==="submenu"?o.id:JS(Jc(o.parent,t)?.id,t)};var EJ=(e,t)=>{if(e)return e.parent_type==="drilldown"?ZS(e.id,t):JS(e.id,t)},QS=(e,t)=>{let o=cb(e,t);return[EJ(o,t),OF(o?.id,t)]};function LF(){let e=kJ(),t=(0,DF.useSelect)(l=>l(ke).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,Up.useState)(()=>QS(o,t)[0]),[i,s]=(0,Up.useState)(()=>QS(o,t)[1]);return(0,Up.useEffect)(()=>{let[l,d]=QS(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}vt();var FF=c(At(),1);et();var is=c($e(),1);import{Link as TJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var Wn=c(S(),1),PJ={info:$1,warning:p1,star:w0,bell:Ad},VF={primary:"solid",secondary:"outline",link:"minimal"},IJ={info:(0,is.__)("Information","spacepress-admin"),warning:(0,is.__)("Warning","spacepress-admin"),urgent:(0,is.__)("Urgent","spacepress-admin"),error:(0,is.__)("Error","spacepress-admin")},NJ={info:"info",warning:"warning",urgent:"error",error:"error"};function HF({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?PJ[e.icon]:void 0,o=e.action?.style&&VF[e.action.style]?VF[e.action.style]:"outline";return(0,Wn.jsx)(FF.Notice,{status:NJ[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,Wn.jsxs)(yn,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,Wn.jsx)(qe,{icon:t,size:24,"aria-label":(0,is.sprintf)((0,is.__)("%s notification","spacepress-admin"),IJ[e.severity]||e.severity)}),(0,Wn.jsxs)(yn,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,Wn.jsxs)(yn,{direction:"column",children:[(0,Wn.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,Wn.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,Wn.jsx)(bo,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,Wn.jsx)(TJ,{to:e.action.url}),children:e.action.text})]})]})})}var BF=c(I(),1);es();var lb=c($e(),1),db=c(At(),1),da=c(S(),1);import{Page as AJ}from"@spacepress-admin/admin-toolkit";var si=class extends BF.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,da.jsx)(AJ,{title:(0,lb.__)("Something went wrong","spacepress-admin"),children:(0,da.jsxs)(Co,{direction:"column",gap:4,align:"flex-start",children:[(0,da.jsx)("div",{style:{width:"100%"},children:(0,da.jsx)(db.Notice,{status:"error",isDismissible:!1,children:(0,lb.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,da.jsx)(db.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,lb.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var pb=c(I(),1);vt();var jF=c(Be(),1),ub=c($e(),1),zF=c(At(),1);Jo();var Lt=c(S(),1);import{Link as MJ,useNavigate as OJ}from"@wordpress/route";import{unlock as DJ}from"@spacepress-admin/admin-toolkit";var{Menu:Sn}=DJ(zF.privateApis);function UF(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function WF(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!UF(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function LJ(e){if(!(e.callback||!e.to))return UF(e)?(0,Lt.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,Lt.jsx)(MJ,{to:e.to})}function VJ(e,t){return(0,Lt.jsx)(Sn.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:WF(e,t),children:e.label?(0,Lt.jsx)(Sn.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function FJ(e,t){return(0,Lt.jsxs)(pb.default.Fragment,{children:[(0,Lt.jsx)(Sn.Separator,{}),(0,Lt.jsxs)(Sn.Group,{children:[e.label&&(0,Lt.jsx)(Sn.GroupLabel,{children:e.label}),eR(e.children,t)]})]},`group-${e.id}`)}function HJ(e,t){return(0,Lt.jsxs)(Sn,{children:[(0,Lt.jsx)(Sn.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,Lt.jsx)(Sn.ItemLabel,{children:e.label})}),(0,Lt.jsx)(Sn.Popover,{children:eR(e.children,t)})]},`submenu-${e.id}`)}function eR(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?FJ({...o,children:n},t):HJ({...o,children:n},t):VJ(o,t)})}function BJ({icon:e,item:t}){let[o,n]=(0,pb.useState)(!1),r=WF(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,ub.sprintf)((0,ub.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:LJ(t)})}function jJ({parent:e,icon:t,label:o}){let n=(0,jF.useSelect)(s=>s(ke).getMetaMenuItems(e),[e]),r=n.length,i=OJ();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,Lt.jsx)(BJ,{icon:t,item:n[0]}):(0,Lt.jsxs)(Sn,{children:[(0,Lt.jsx)(Sn.TriggerButton,{render:(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,Lt.jsx)(Sn.Popover,{className:"spacepress-admin-site-hub_help-menu",children:eR(n,i)})]})}var $F=jJ;var kt=c(S(),1),GF=["home","content","commerce","data","site","extensions"],qF={content:(0,ss.__)("Content","spacepress-admin"),commerce:(0,ss.__)("Commerce","spacepress-admin"),data:(0,ss.__)("Data","spacepress-admin"),site:(0,ss.__)("Manage","spacepress-admin"),extensions:(0,ss.__)("Extensions","spacepress-admin"),system:(0,ss.__)("System","spacepress-admin")};function zJ(e,t){return t||(e in qF?qF[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function UJ(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:zJ(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!GF.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...GF,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function WJ(){let e=(0,tR.useSelect)(g=>g(ke).getCurrentNudge(),[]),[t,o]=(0,pa.useState)(),[n,r,i,s]=LF(),l=(0,tR.useSelect)(g=>g(ke).getMenuItems(),[]),d=(0,pa.useMemo)(()=>l.find(g=>g.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",f=({id:g,direction:x})=>{o(x),r(g)},u=g=>{s(i===g?void 0:g)},m=(0,pa.useMemo)(()=>l.filter(g=>g.parent===n),[l,n]),h=(0,pa.useMemo)(()=>d?.parent!==void 0?l.find(({id:g})=>g===d.parent):l[0],[d,l]),b=g=>g.parent_type==="dropdown"?(0,kt.jsx)(DS,{id:g.id,className:"spacepress-admin-sidebar-navigation-item",icon:g.icon,badge:g.badge,isExpanded:i===g.id,onToggle:()=>u(g.id),children:g.label},g.id):g.parent_type==="drilldown"?(0,kt.jsx)(OS,{id:g.id,icon:g.icon,badge:g.badge,onNavigate:f,children:g.label},g.id):g.parent_type==="submenu"?(0,kt.jsx)(LS,{id:g.id,to:g.to,icon:g.icon,badge:g.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:g.label},g.id):(0,kt.jsx)(Vp,{to:g.to,icon:g.icon,badge:g.badge,children:g.label},g.id),v=(0,pa.useMemo)(()=>d?null:UJ(m),[d,m]);return(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,kt.jsx)(AF,{}),(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,kt.jsx)(VS,{isRoot:!d,title:d?d.label:"",backMenuItem:h,backLevelId:d?.parent&&h?.id,animationDirection:t,navigationKey:p,onNavigate:f,content:v?(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:v.map(g=>(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":g.key,children:[g.label&&(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:g.label}),(0,kt.jsx)("div",{role:"list",children:g.items.map(b)})]},g.key))}):(0,kt.jsx)("div",{role:"list",children:m.map(b)})})}),e&&(0,kt.jsx)(si,{children:(0,kt.jsx)(HF,{nudge:e})}),(0,kt.jsx)(Co,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,kt.jsxs)(Co,{direction:"row",align:"center",justify:"space-between",children:[(0,kt.jsx)(nF,{}),(0,kt.jsx)(Co,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,kt.jsx)($F,{parent:"wp-logo",icon:Gd,label:(0,ss.__)("Help","spacepress-admin")})})]})})]})}var oR=WJ;var ua=c(Bh(),1),fa=c(ye(),1),Qc=c($e(),1);iR();var mb=c(Be(),1);import{useNavigate as GJ}from"@wordpress/route";Jo();function qJ(){let e=GJ(),t=(0,mb.useSelect)(n=>n(ke).getMenuItems(),[]);return{commands:(0,fa.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,Qc._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,Qc.sprintf)((0,Qc.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:MS(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,f=p?p.to:l.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),d()}}))},[t,e])}}function XF(){return(0,ua.useCommandLoader)({name:"spacepress-admin/navigate",hook:qJ}),null}function ZF(){let e=(0,mb.useRegistry)(),t=fb(),o=(0,fa.useRef)(!1);(0,fa.useLayoutEffect)(()=>KF(()=>{o.current=!0,e.dispatch(ua.store).open()}),[e]),(0,fa.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(ua.store).isOpen()?o.current||(e.dispatch(ua.store).close(),Wp("palette")):o.current=!1},ua.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var gb=c(Be(),1),JF="core",sR=!1;async function aR(){if(!sR){sR=!0;try{await(0,gb.resolveSelect)(JF).getPostTypes({per_page:-1})}catch{sR=!1}}}function YJ(){try{let t=(0,gb.select)(JF)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var KJ=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function XJ(e,t){let o=t.filter(n=>n.slug!=="product");return KJ.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function ZJ(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function JJ(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=ZJ(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function cR(e,t){try{let o=YJ(),n=e.flatMap(i=>XJ(i.path,o));return{menuItems:JJ(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Jo();var lR=c(ye(),1);ii();var QF=c(Be(),1),eH=c(Qt(),1);import{useEntityValidity as QJ}from"@spacepress-admin/admin-toolkit";function hb(){let{isEntityValid:e,documentChanges:t}=QJ(),o=(0,QF.useSelect)(i=>i(eH.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function dR(){let{isDirty:e}=hb();return(0,lR.useEffect)(()=>{yF(e)},[e]),(0,lR.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var el=c(I(),1);import{unlock as eQ}from"@spacepress-admin/admin-toolkit";import{privateApis as tQ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var pR=c(S(),1),{useRouterState:oQ}=eQ(tQ),nQ=150;function uR(){let{isLoading:e,isTransitioning:t}=oQ({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,el.useState)(0),[r,i]=(0,el.useState)(!1);return(0,el.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},nQ);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,el.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,pR.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,pR.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}ii();vt();es();var fR=c(Qt(),1),ma=c(Be(),1),oH=c($p(),1),$n=c($e(),1);et();var nH=c(zc(),1),ai=c(I(),1);import{errorMessage as rQ,getNoticeFromSettledResults as iQ,saveDirtyEntitiesSettled as sQ,useBlocker as aQ,useRouter as cQ}from"@spacepress-admin/admin-toolkit";var Rn=c(S(),1),lQ={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function mR(){let e=cQ(),t=(0,ma.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=hb(),{clearEntityRecordEdits:s}=(0,ma.useDispatch)(fR.store),{createErrorNotice:l}=(0,ma.useDispatch)(nH.store),d=(0,ma.useSelect)(k=>i.some(T=>k(fR.store).isSavingEntityRecord(T.kind,T.name,T.key)),[i]),[p,f]=(0,ai.useState)(!1),u=(0,ai.useRef)(!1),m=(0,ai.useRef)(!1),h=(0,ai.useRef)(i),b=(0,ai.useRef)(n);b.current=n;let v=p||d||!!r?.saving,g=aQ({shouldBlockFn:({current:k,next:T})=>b.current&&k.pathname!==T.pathname,withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,ai.useEffect)(()=>e.subscribe("onResolved",()=>{if(m.current){for(let k of h.current)k.key!==void 0&&s(k.kind,k.name,k.key);m.current=!1,h.current=[]}}),[s,e]);let x=o?(0,$n.__)("Save changes before leaving?","spacepress-admin"):(0,$n.__)("Fix errors before leaving?","spacepress-admin"),y=o?(0,$n.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,$n.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),R=(0,$n.__)("Discard changes","spacepress-admin"),w=o?(0,$n.__)("Save changes","spacepress-admin"):(0,$n.__)("Continue editing","spacepress-admin"),_=k=>void l(k,{...lQ,icon:(0,Rn.jsx)(qe,{icon:O1})}),C=()=>{m.current=!1,h.current=[],g.reset?.()};return g.status==="blocked"?(0,Rn.jsx)(ei.Root,{open:!0,title:x,onOpenChange:k=>{k||C()},children:(0,Rn.jsxs)(ei.Popup,{children:[(0,Rn.jsxs)(ei.Header,{children:[(0,Rn.jsx)(ei.Heading,{}),(0,Rn.jsx)(ei.CloseIcon,{})]}),(0,Rn.jsx)("p",{children:y}),(0,Rn.jsxs)(ei.Footer,{children:[(0,Rn.jsx)(bo,{variant:"minimal",tone:"neutral",disabled:v,onClick:()=>{m.current=!0,h.current=[...i],(0,oH.doAction)("spAdmin.unsavedChangesDiscarded"),g.proceed()},children:R}),(0,Rn.jsx)(bo,{loading:o&&v,disabled:v,loadingAnnouncement:(0,$n.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){C();return}if(!u.current){u.current=!0,f(!0),m.current=!1,h.current=[];try{let k=await sQ({registry:t,dirtyEntityRecords:i});if(r?.dirty&&k.push(...await Promise.allSettled([r.save()])),k.every(P=>P.status==="fulfilled")){g.proceed();return}let T=iQ({results:k,messages:{error:(0,$n.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});T.kind==="error"&&_(T.message)}catch(k){_(rQ(k,(0,$n.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:w})]})]})}):null}var De=c(S(),1),ote=(0,Tt.lazy)(()=>import("@spacepress-admin/ai-agent")),nte=(0,Tt.lazy)(()=>Promise.resolve().then(()=>(Ej(),kj))),{Outlet:KR,useLoaderData:Aj}=Zee(tte),rte=.2,bl=(0,Tt.createContext)("");function ite(e){let t=(0,Tt.useRef)(!1),o=XR({select:m=>m.location.pathname}),n=Aj({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=Qee(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,Xn.useSelect)(m=>({labels:!l&&i?m(Pj.store).getPostType(i)?.labels:void 0,menuItems:m(ke).getMenuItems()}),[l,i]),{fullTitle:f,leafTitle:u}=(0,Tt.useMemo)(()=>{let m=l;!m&&i&&(m=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let h=cb(o,p);if(m){let v=h?.label&&h.to!=="/"&&h.label!==m?h.label:void 0;return{fullTitle:Tj(m,v,s),leafTitle:m}}if(!h?.label)return{fullTitle:void 0,leafTitle:void 0};let b=h.parent?p.find(v=>v.id===h.parent)?.label:void 0;return{fullTitle:Tj(h.label,b,s),leafTitle:h.label}},[o,l,i,d,p,s]);(0,Tt.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,Tt.useEffect)(()=>{u&&xF(u)},[u]),(0,Tt.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&ete(u,"assertive")},[u])}function ste(){let e=(0,Xn.useSelect)(g=>g(ke).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Kee(),o=(0,Zb.useViewportMatch)("medium","<"),[n,r]=(0,Tt.useState)(!1),i=(0,Mr.__unstableUseNavigateRegions)(),s=(0,Zb.useReducedMotion)(),l=XR({select:g=>String(g.matches.at(-1)?.routeId??"")}),d=XR({select:g=>g.location.pathname});ite(l),XF(),ZF();let{createErrorNotice:p}=(0,Xn.useDispatch)(Jb.store);function f(g){p((0,hl.sprintf)((0,hl.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),g))}let{canvas:u}=Aj({from:l})??{};(0,Tt.useEffect)(()=>{r(!1)},[d,o]);let m=Un(),h=u?.isPreview&&o&&!m;(0,Tt.useEffect)(()=>{bF(d)},[d]),(0,Tt.useEffect)(()=>{if(!e)return;let g=!0,x;return aR(),import("@spacepress-admin/ai-agent").then(({store:y})=>{g&&(x=y,(0,Xn.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>cR((0,Xn.select)(ke).getRoutes(),(0,Xn.select)(ke).getMenuItems())}))}).catch(()=>{}),()=>{g=!1,x&&(0,Xn.dispatch)(x).removeContextEntry("sitemap")}},[e]);let b=(0,De.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:e0,onClick:()=>r(!0),label:(0,hl.__)("Open sidebar","spacepress-admin"),size:"compact"}),v={type:"tween",duration:s?0:rte,ease:"easeOut"};return(0,De.jsx)(Mr.SlotFillProvider,{children:(0,De.jsxs)(Jee,{children:[(0,De.jsxs)(Xb.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,De.jsx)(uR,{}),(0,De.jsxs)(Xb.ThemeProvider,{color:t.sidebar,children:[o&&!m&&(0,De.jsx)(Xee.SidebarToggleFill,{children:b}),(0,De.jsx)(dR,{}),(0,De.jsx)(mR,{}),(0,De.jsx)(Ij.CommandMenu,{}),(0,De.jsx)(Jb.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,De.jsx)("div",{...i,ref:i.ref,className:G("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,De.jsx)(Mr.__unstableAnimatePresence,{children:o&&n&&(0,De.jsx)(Mr.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:v,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:g=>{g.key==="Escape"&&r(!1)}})}),(0,De.jsx)(Mr.__unstableAnimatePresence,{children:o&&n&&!m&&(0,De.jsx)(Mr.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:v,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,De.jsx)(oR,{})})}),!o&&!m&&(0,De.jsx)(Yee,{ariaLabel:(0,hl.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,De.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,De.jsx)(oR,{})})}),(0,De.jsx)(bl.Provider,{value:"base",children:(0,De.jsx)(KR,{})}),(0,De.jsx)(bl.Provider,{value:"stage",children:(0,De.jsx)(KR,{})}),(0,De.jsx)(bl.Provider,{value:"inspector",children:(0,De.jsx)(KR,{})}),u&&(0,De.jsx)(Xb.ThemeProvider,{color:t.app,children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[h&&(0,De.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,De.jsx)("div",{className:G("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":h}),children:(0,De.jsx)(si,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)(nte,{currentRouteId:l})})})})]})})]})})]})]}),(0,De.jsx)(Nj.PluginArea,{onError:f}),e&&(0,De.jsx)(si,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)(ote,{})})})]})})}var ZR=ste;UR();YR();function Mj(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Bp();ii();zp();var en=c(S(),1),{createRootRoute:pte,createRoute:Oj,createRouter:ute,createLazyRoute:fte,createBrowserHistory:Hj,useLoaderData:mte,parseHref:Bj}=dte(ate),xl=e=>import(e);function tC({children:e,wrapperClassname:t}){let{themeColorSettings:o}=lte();return(0,en.jsx)(Vj.ThemeProvider,{color:o.app,children:(0,en.jsx)("div",{className:G("spacepress-admin-layout__surface",t),children:(0,en.jsx)(si,{children:e})})})}function gte(){let e=(0,oC.useContext)(bl);if(!e)return(0,en.jsx)(ZR,{});if(e==="stage")return(0,en.jsx)(tC,{wrapperClassname:"is-stage",children:(0,en.jsx)(cte,{children:(0,en.jsx)(ou,{children:(0,en.jsx)("h1",{children:(0,Fj.__)("Route not found","spacepress-admin")})})})})}var JR=pte({component:ZR,loader:async()=>{await Promise.all([(0,QR.resolveSelect)(eC.store).getEntityRecord("root","__unstableBase"),(0,QR.resolveSelect)(eC.store).getCurrentUser()])}});function Dj(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=nu(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function hte(e,t){return function(){let{inspector:n}=mte({from:e})??{};switch((0,oC.useContext)(bl)){case"inspector":return t.inspector&&n?(0,en.jsx)(tC,{wrapperClassname:"is-inspector",children:(0,en.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,en.jsx)(tC,{wrapperClassname:"is-stage",children:(0,en.jsx)(t.stage,{})}):null}return null}}var Lj=({search:e})=>({search:e});function bte(e,t,o){return o?e.lazy(()=>xl(o).then(n=>fte(t)({component:hte(t,n)}))):e}var xte=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?Oj({getParentRoute:()=>JR,loaderDeps:Lj,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await xl(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await xl(n);if(s)return Dj({...o,...s})(i)}}):Oj({getParentRoute:()=>JR,loaderDeps:Lj,path:o.path,loader:Dj(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return bte(r,o.path,o.content_module)});return JR.addChildren(t)};function jj(e){let t=la();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),Kc(o)}function yte(e){return Hj({parseLocation:()=>{let t=new URL(window.location.href),o=KS(US(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return Bj(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of zS())n.set(r,i);return jj(`${window.location.pathname}?${n}`)}})}function wte(){let e=Un();return Hj({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=KS(e?US(t):t);return Bj(o,window.history.state)},createHref:e?hF:jj})}function vte(e){if(!la())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,sb(i),s),e.replace=(r,i,s)=>n(r,sb(i),s),e}var zj=(e=[])=>{let t=xte(e),{mountPath:o}=Hp(),n=Mj(window.location.pathname,o)==="browser"?wte():yte(o),r=vte(n);return ute({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:gte,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Bp();ii();zp();Jo();var Uj=c(Be(),1);Jo();var $j=c(S(),1);function Wj(){let t=(0,Uj.useSelect)(r=>r(ke).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,$j.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var yl=c(S(),1),{RouterProvider:Rte}=Ste(_te);qj.default.use(mC);function Cte(){let e=(0,tn.useSelect)(o=>o(ke).getRoutes(),[]),t=(0,Qb.useMemo)(()=>zj(e),[e]);return(0,yl.jsx)(Rte,{router:t})}async function kte(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};SF(l),wF(l),TF(l),e=await Promise.all(e.map(async p=>{if(p.route_module&&p.before_load){let{route:f}=await xl(p.route_module);return{...p,...f}}return p})),e.forEach((0,tn.dispatch)(ke).registerRoute),t.forEach(p=>{(0,tn.dispatch)(ke).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,tn.dispatch)(ke).registerSiteHubHelpMenuItem(p.id,p)}),jV((0,tn.dispatch)(ke).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let f=await xl(p);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${p}:`,f)}})),r?.dashboard_widget_types&&(0,tn.dispatch)(ke).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,tn.dispatch)(ke).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,tn.dispatch)(ke).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,Gj.createRoot)(s);return d.render((0,yl.jsxs)(Qb.StrictMode,{children:[(0,yl.jsx)(Cte,{}),(0,yl.jsx)(Wj,{})]})),()=>{d.unmount();for(let p of e)(0,tn.dispatch)(ke).unregisterRoute(p.path);for(let p of t)(0,tn.dispatch)(ke).unregisterMenuItem(p.id);for(let p of o)(0,tn.dispatch)(ke).unregisterSiteHubHelpMenuItem(p.id)}}var Ete=kte;var Or=c(Be(),1);Jo();function Tte(e,t){(0,Or.dispatch)(ke).updateMenuItem(e,t)}function Pte(e){(0,Or.dispatch)(ke).unregisterSiteHubHelpMenuItem(e)}function Ite(e){(0,Or.dispatch)(ke).setNudges(e)}function Nte(e){(0,Or.dispatch)(ke).registerDashboardNotice(e)}function Ate(e){(0,Or.dispatch)(ke).unregisterDashboardNotice(e)}function Mte(e,t){(0,Or.dispatch)(ke).updateDashboardNotice(e,t)}function Ote(e){(0,Or.dispatch)(ke).registerModal(e)}function Dte(e){(0,Or.dispatch)(ke).unregisterModal(e)}function Lte(e){(0,Or.dispatch)(ke).setDashboardContext(e)}Jo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Bp();ii();export{cR as buildSitemapData,Ete as init,Un as isEmbedded,aR as preloadSitemapData,Nte as registerDashboardNotice,Ote as registerModal,Lte as setDashboardContext,Ite as setNudges,Hp as siteConfig,ke as store,Ate as unregisterDashboardNotice,Dte as unregisterModal,Pte as unregisterSiteHubHelpMenuItem,Mte as updateDashboardNotice,Tte as updateMenuItem};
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
