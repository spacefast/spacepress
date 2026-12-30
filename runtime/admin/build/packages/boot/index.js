import '__i18n__';
var tz=Object.create;var nx=Object.defineProperty;var oz=Object.getOwnPropertyDescriptor;var nz=Object.getOwnPropertyNames;var rz=Object.getPrototypeOf,iz=Object.prototype.hasOwnProperty;var a=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ze=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),wt=(e,t)=>{for(var o in t)nx(e,o,{get:t[o],enumerable:!0})},sz=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of nz(t))!iz.call(e,r)&&r!==o&&nx(e,r,{get:()=>t[r],enumerable:!(n=oz(t,r))||n.enumerable});return e};var c=(e,t,o)=>(o=e!=null?tz(rz(e)):{},sz(t||!e||!e.__esModule?nx(o,"default",{value:e,enumerable:!0}):o,e));var er=Ze((qte,cC)=>{"use strict";cC.exports=window.ReactDOM});var dC=Ze(rx=>{"use strict";var lC=er();rx.createRoot=lC.createRoot,rx.hydrateRoot=lC.hydrateRoot;var Yte});var _l=Ze((Xte,pC)=>{"use strict";pC.exports=window.wp.apiFetch});var Qt=Ze((Zte,uC)=>{"use strict";uC.exports=window.wp.coreData});var Be=Ze((Jte,fC)=>{"use strict";fC.exports=window.wp.data});var ix=Ze((Qte,mC)=>{"use strict";mC.exports=window.wp.url});function su(e){return e!=="attachment"&&!e.startsWith("wp_")}var sx=a(()=>{"use strict"});var P=Ze((noe,yC)=>{"use strict";yC.exports=window.React});var ka=Ze((roe,wC)=>{"use strict";wC.exports=window.wp.theme});function vC(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=vC(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function az(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=vC(e))&&(n&&(n+=" "),n+=t);return n}var G,we=a(()=>{"use strict";G=az});var $e=Ze((soe,_C)=>{"use strict";_C.exports=window.wp.i18n});function Ye(e,t){let o=RC.useRef(SC);return o.current===SC&&(o.current=e(t)),o}var RC,SC,ao=a(()=>{"use strict";"use client";RC=c(P(),1),SC={}});function Po(e,t,o,n){let r=Ye(kC).current;return cz(r,e,t,o,n)&&EC(r,[e,t,o,n]),r.callback}function CC(e){let t=Ye(kC).current;return lz(t,e)&&EC(t,e),t.callback}function kC(){return{callback:null,cleanup:null,refs:[]}}function cz(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function lz(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function EC(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var gs=a(()=>{"use strict";ao()});function Ea(e){return dz>=e}var TC,dz,au=a(()=>{"use strict";TC=c(P(),1),dz=parseInt(TC.version,10)});function ax(e){if(!PC.isValidElement(e))return null;let t=e,o=t.props;return(Ea(19)?o?.ref:t.ref)??null}var PC,IC=a(()=>{"use strict";PC=c(P(),1);au()});function Sl(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var cx=a(()=>{"use strict"});function Le(){}var rn,Fe,bt=a(()=>{"use strict";rn=Object.freeze([]),Fe=Object.freeze({})});function NC(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var AC=a(()=>{"use strict"});function MC(e,t){return typeof e=="function"?e(t):e}var OC=a(()=>{"use strict"});function DC(e,t){return typeof e=="function"?e(t):e}var LC=a(()=>{"use strict"});function ot(e,t,o,n,r){if(!o&&!n&&!r&&!e)return cu(t);let i=cu(e);return t&&(i=Rl(i,t)),o&&(i=Rl(i,o)),n&&(i=Rl(i,n)),r&&(i=Rl(i,r)),i}function VC(e){if(e.length===0)return FC;if(e.length===1)return cu(e[0]);let t=cu(e[0]);for(let o=1;o<e.length;o+=1)t=Rl(t,e[o]);return t}function cu(e){return BC(e)?{...e(FC)}:pz(e)}function Rl(e,t){return BC(t)?t(e):uz(e,t)}function pz(e){let t={...e};for(let o in t){let n=t[o];HC(o,n)&&(t[o]=jC(n))}return t}function uz(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=Sl(e.style,n);break}case"className":{e[o]=lx(e.className,n);break}default:HC(o,n)?e[o]=fz(e[o],n):e[o]=n}}return e}function HC(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function BC(e){return typeof e=="function"}function fz(e,t){return t?e?(...o)=>{let n=o[0];if(zC(n)){let i=n;Cl(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:jC(t):e}function jC(e){return e&&((...t)=>{let o=t[0];return zC(o)&&Cl(o),e(...t)})}function Cl(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function lx(e,t){return t?e?t+" "+e:t:e}function zC(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var FC,UC=a(()=>{"use strict";cx();FC={}});var wi=a(()=>{"use strict";UC()});function se(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=bz(n));let r=mz(t,o,n);if(o.enabled===!1)return null;let i=o.state??Fe;return xz(e,n,r,i)}function mz(e,t,o){let{className:n,style:r}=e,{state:i=Fe,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,f=p?MC(n,i):void 0,u=p?DC(r,i):void 0,m=p?NC(i,d):Fe,h=p&&l?gz(l):void 0,b=p?Sl(m,h)??{}:Fe;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=CC([b.ref,ax(o),...s]):b.ref=Po(b.ref,ax(o),s):Po(null,null)),p?(f!==void 0&&(b.className=lx(b.className,f)),u!==void 0&&(b.style=Sl(b.style,u)),b):Fe}function gz(e){return Array.isArray(e)?VC(e):ot(void 0,e)}function bz(e){if(e?.$$typeof!==hz)return e;let t=vi.Children.toArray(e)[0];return vi.isValidElement(t)?t:e}function xz(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=ot(o,t.props);return r.ref=o.ref,vi.cloneElement(t,r)}return yz(e,o)}function yz(e,t){return e==="button"?(0,dx.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,dx.createElement)("img",{alt:"",...t,key:t.key}):vi.createElement(e,t)}var vi,dx,hz,Me=a(()=>{"use strict";vi=c(P(),1);gs();IC();cx();bt();AC();OC();LC();wi();dx=c(P(),1);hz=Symbol.for("react.lazy")});function wz(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var vz,je,Ht=a(()=>{"use strict";vz=wz("https://base-ui.com/production-error","Base UI"),je=vz});var S=Ze((Aoe,WC)=>{"use strict";WC.exports=window.ReactJSXRuntime});var _z,kl,px=a(()=>{"use strict";_z=c(P(),1),kl={..._z}});function q(e){let t=Ye(Rz).current;return t.next=e,Sz(t.effect),t.trampoline}function Rz(){let e={next:void 0,callback:Cz,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Cz(){}var ux,Sz,Ge=a(()=>{"use strict";"use client";px();ao();ux=kl.useInsertionEffect,Sz=ux&&ux!==kl.useLayoutEffect?ux:e=>e()});var $C,kz,j,Ce=a(()=>{"use strict";"use client";$C=c(P(),1),kz=()=>{},j=typeof document<"u"?$C.useLayoutEffect:kz});function Ta(e){GC.useEffect(e,rn)}var GC,lu=a(()=>{"use strict";"use client";GC=c(P(),1);bt()});function yo(){let e=Ye(sn.create).current;return Ta(e.disposeEffect),e}var du,zoe,fx,pu,sn,tr=a(()=>{"use strict";"use client";ao();lu();du=null,zoe=globalThis.requestAnimationFrame,fx=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},pu=new fx,sn=class e{static create(){return new e}static request(t){return pu.request(t)}static cancel(t){return pu.cancel(t)}currentId=du;request(t){this.cancel(),this.currentId=pu.request(()=>{this.currentId=du,t()})}cancel=()=>{this.currentId!==du&&(pu.cancel(this.currentId),this.currentId=du)};disposeEffect=()=>this.cancel}});function On(e){return e==null?e:"current"in e?e.current:e}var mx=a(()=>{"use strict"});function gx(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var qC=a(()=>{"use strict"});var Pe={};wt(Pe,{endingStyle:()=>El,startingStyle:()=>hs});var hs,El,uu=a(()=>{"use strict";hs="data-starting-style",El="data-ending-style"});function Ez(e){if(!fu){let t=[];fu=t,queueMicrotask(()=>{fu=null,hx.flushSync(()=>{for(let o of t)o()})})}fu.push(e)}function Pa(e,t=!1,o=!1){let n=yo();return q((r,i=null)=>{n.cancel();let s=On(e);if(s==null)return;let l=s,d=()=>{if(!o){hx.flushSync(r);return}Ez(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(gx(l).map(f=>f.finished.then(Le))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(gx(l).some(u=>u.pending||u.playState!=="finished")){p();return}d()})}if(t){let f=hs;if(!l.hasAttribute(f)){n.request(p);return}let u=new MutationObserver(()=>{l.hasAttribute(f)||(u.disconnect(),p())});u.observe(l,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}n.request(p)})}var hx,fu,mu=a(()=>{"use strict";"use client";hx=c(er(),1);tr();Ge();bt();mx();qC();uu();fu=null});function Io(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=q(i),l=Pa(n,o,r);YC.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var YC,_i=a(()=>{"use strict";"use client";YC=c(P(),1);Ge();mu()});var Tz,Pz,No,It=a(()=>{"use strict";uu();Tz={[hs]:""},Pz={[El]:""},No={transitionStatus(e){return e==="starting"?Tz:e==="ending"?Pz:null}}});function or(e,t=!1,o=!1,n=!1){let[r,i]=bx.useState(e&&t?"idle":void 0),[s,l]=bx.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),j(()=>{if(!e&&s&&r!=="ending"&&o){let d=sn.request(()=>{i("ending")});return()=>{sn.cancel(d)}}},[e,s,r,o]),j(()=>{if(!e||t||r===void 0)return;let d=sn.request(()=>{i(void 0)});return()=>{sn.cancel(d)}},[t,e,r]),j(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=sn.request(()=>{i("idle")});return()=>{sn.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var bx,Ia=a(()=>{"use strict";"use client";bx=c(P(),1);Ce();tr()});var Na=a(()=>{"use strict";bt()});function nt(){let e=Ye(wo.create).current;return Ta(e.disposeEffect),e}var Tl,wo,co=a(()=>{"use strict";"use client";ao();lu();Tl=0,wo=class e{static create(){return new e}currentId=Tl;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Tl,o()},t)}isStarted(){return this.currentId!==Tl}clear=()=>{this.currentId!==Tl&&(clearTimeout(this.currentId),this.currentId=Tl)};disposeEffect=()=>this.clear}});var KC=a(()=>{"use strict"});var pne,une,XC=a(()=>{"use strict";It();pne=Pe.startingStyle,une=Pe.endingStyle});var ZC=a(()=>{"use strict";KC();XC()});var ye=Ze((mne,JC)=>{"use strict";JC.exports=window.wp.element});function yx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Mz(document)),e.__wpStyleRuntime}function Az(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${xx}]`))if(o.getAttribute(xx)===t)return!0;return!1}function QC(e,t,o){if(!e.head)return;let n=yx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Az(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(xx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Mz(e){let t=yx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)QC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Oz(e,t){let o=yx();o.styles.set(e,t);for(let n of o.documents.keys())QC(n,e,t)}var xx,lo,Fr=a(()=>{"use strict";xx="data-wp-hash";typeof process>"u",Oz("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");lo={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function vx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Lz(document)),e.__wpStyleRuntime}function Dz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${wx}]`))if(o.getAttribute(wx)===t)return!0;return!1}function ek(e,t,o){if(!e.head)return;let n=vx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Dz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(wx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Lz(e){let t=vx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)ek(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Fz(e,t){let o=vx();o.styles.set(e,t);for(let n of o.documents.keys())ek(n,e,t)}var wx,Bt,nr=a(()=>{"use strict";wx="data-wp-hash";typeof process>"u",Fz("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');Bt={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function xs({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=bs.useRef(e!==void 0),[i,s]=bs.useState(()=>t),l=r&&e!==void 0?e:i,d=bs.useCallback(p=>{r||s(p)},[]);return[l,d]}var bs,gu=a(()=>{"use strict";"use client";bs=c(P(),1)});function tk(){return hu.useContext(_x)}var hu,_x,Sx=a(()=>{"use strict";"use client";hu=c(P(),1),_x=hu.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function bu(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=q(r),[,s]=Vr.useState(0),l=Ye(Hz).current,d=Ye(Vz).current,p=Vr.useRef(0),f=Vr.useRef(!0),u=Vr.useRef(null),m=Vr.useRef(null),h=q(()=>{f.current||(f.current=!0,s(_=>_+1))}),b=q((_,C)=>{d.set(_,C),h()}),v=q(_=>{d.delete(_),h()}),g=q(_=>{let C=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(k=>{C.set(k.element,{...k.registration.metadata??{},index:k.index}),o.current[k.index]=k.element,n&&(n.current[k.index]=k.registration.label!==void 0?k.registration.label:k.registration.textRef?.current?.textContent??k.element.textContent)}),p.current=o.current.length,C});function x(_){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||_.length<2)return;let C=new MutationObserver(T=>{if(!zz(T))return;let I=null;for(let O of _)if(O.isConnected){if(I&&nk(I,O)>0){C.disconnect(),h();return}I=O}});m.current=C;let k=new Set;for(let T=1;T<_.length;T+=1){let I=jz(_[T-1],_[T]);I&&k.add(I)}k.forEach(T=>C.observe(T,{childList:!0}))}let y=q(()=>{let[_,C]=Bz(d),k=g(_),T=u.current,I=!T||T.length!==_.length||_.some((O,N)=>{let U=T[N];return O.index!==U.index||O.element!==U.element||O.registration.index!==U.registration.index||O.registration.metadata!==U.registration.metadata});x(C),u.current=_,f.current=!1,I&&(l.forEach(O=>O(k)),i(k))});j(()=>(!f.current&&u.current&&g(u.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,g]),j(()=>{f.current&&y()}),j(()=>()=>{m.current?.disconnect(),f.current=!0},[]);let R=q(_=>(l.add(_),()=>{l.delete(_)})),w=Vr.useMemo(()=>({register:b,unregister:v,subscribeMapChange:R,nextIndexRef:p}),[b,v,R,p]);return(0,ok.jsx)(_x.Provider,{value:w,children:t})}function Vz(){return new Map}function Hz(){return new Set}function Bz(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>nk(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function jz(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function zz(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function nk(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Vr,ok,Rx=a(()=>{"use strict";"use client";Vr=c(P(),1);ao();Ge();Ce();Sx();ok=c(S(),1)});function yu(){let[,e]=xu.useState({});return xu.useCallback(()=>{e({})},[])}var xu,Cx=a(()=>{"use strict";"use client";xu=c(P(),1)});function Uz(e,t="mui"){let o=wu.useRef(void 0),n=yu(),r=e??o.current;return wu.useEffect(()=>{o.current==null&&(rk+=1,o.current=`${t}-${rk}`,e==null&&n())},[e,t,n]),r}function Si(e,t){if(ik!==void 0){let o=ik();return e??(t?`${t}-${o}`:o)}return Uz(e,t)}var wu,rk,ik,Pl=a(()=>{"use strict";"use client";wu=c(P(),1);px();Cx();rk=0;ik=kl.useId});function at(e){return Si(e,"base-ui")}var Ao=a(()=>{"use strict";"use client";Pl()});function ue(e,t,o,n){let r=!1,i=!1,s=n??Fe;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ut=a(()=>{"use strict";bt()});var te={};wt(te,{cancelOpen:()=>xU,chipRemovePress:()=>Qz,clearPress:()=>Jz,closePress:()=>Xz,closeWatcher:()=>dU,decrementPress:()=>oU,disabled:()=>wU,drag:()=>mU,escapeKey:()=>lU,focusOut:()=>cU,imperativeAction:()=>SU,incrementPress:()=>tU,initial:()=>_U,inputBlur:()=>iU,inputChange:()=>nU,inputClear:()=>rU,inputPaste:()=>sU,inputPress:()=>aU,itemPress:()=>Kz,keyboard:()=>uU,linkPress:()=>Zz,listNavigation:()=>pU,missing:()=>vU,none:()=>Wz,outsidePress:()=>Yz,pointer:()=>fU,popupClose:()=>bU,scrub:()=>hU,siblingOpen:()=>yU,swipe:()=>RU,trackPress:()=>eU,triggerFocus:()=>qz,triggerHover:()=>Gz,triggerPress:()=>$z,wheel:()=>gU,windowResize:()=>CU});var Wz,$z,Gz,qz,Yz,Kz,Xz,Zz,Jz,Qz,eU,tU,oU,nU,rU,iU,sU,aU,cU,lU,dU,pU,uU,fU,mU,gU,hU,bU,xU,yU,wU,vU,_U,SU,RU,CU,sk=a(()=>{"use strict";Wz="none",$z="trigger-press",Gz="trigger-hover",qz="trigger-focus",Yz="outside-press",Kz="item-press",Xz="close-press",Zz="link-press",Jz="clear-press",Qz="chip-remove-press",eU="track-press",tU="increment-press",oU="decrement-press",nU="input-change",rU="input-clear",iU="input-blur",sU="input-paste",aU="input-press",cU="focus-out",lU="escape-key",dU="close-watcher",pU="list-navigation",uU="keyboard",fU="pointer",mU="drag",gU="wheel",hU="scrub",bU="popup-close",xU="cancel-open",yU="sibling-open",wU="disabled",vU="missing",_U="initial",SU="imperative-action",RU="swipe",CU="window-resize"});var ft=a(()=>{"use strict";sk()});function ak(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=tk(),f=ys.useRef(-1),[u,m]=ys.useState(i==null&&t?()=>{if(f.current===-1){let g=p.current;p.current+=1,f.current=g}return f.current}:-1),h=i??u,b=ys.useRef(null),v=ys.useCallback(g=>{let x=b.current;x&&l(x),b.current=g,g&&s(g,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return j(()=>{if(i==null)return d(g=>{let x=b.current?g.get(b.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:v,index:h}}var ys,ck=a(()=>{"use strict";"use client";ys=c(P(),1);Ce();Sx()});var Fne,Vne,lk=a(()=>{"use strict";It();Fne=Pe.startingStyle,Vne=Pe.endingStyle});var dk=a(()=>{"use strict"});var pk=a(()=>{"use strict"});function vu(){return typeof window<"u"}function Nt(e){return _u(e)?(e.nodeName||"").toLowerCase():"#document"}function Ve(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function ir(e){var t;return(t=(_u(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function _u(e){return vu()?e instanceof Node||e instanceof Ve(e).Node:!1}function Ee(e){return vu()?e instanceof Element||e instanceof Ve(e).Element:!1}function Oe(e){return vu()?e instanceof HTMLElement||e instanceof Ve(e).HTMLElement:!1}function Uo(e){return!vu()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Ve(e).ShadowRoot}function vs(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=jt(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function uk(e){return/^(table|td|th)$/.test(Nt(e))}function Il(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function Su(e){let t=Ee(e)?jt(e):e;return ws(t.transform)||ws(t.translate)||ws(t.scale)||ws(t.rotate)||ws(t.perspective)||!Ru()&&(ws(t.backdropFilter)||ws(t.filter))||PU.test(t.willChange||"")||IU.test(t.contain||"")}function fk(e){let t=rr(e);for(;Oe(t)&&!sr(t);){if(Su(t))return t;if(Il(t))return null;t=rr(t)}return null}function Ru(){return kx==null&&(kx=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),kx}function sr(e){return/^(html|body|#document)$/.test(Nt(e))}function jt(e){return Ve(e).getComputedStyle(e)}function Nl(e){return Ee(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function rr(e){if(Nt(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Uo(e)&&e.host||ir(e);return Uo(t)?t.host:t}function mk(e){let t=rr(e);return sr(t)?(e.ownerDocument||e).body:Oe(t)&&vs(t)?t:mk(t)}function Ri(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=mk(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Ve(r);if(i){let l=Cu(s);return t.concat(s,s.visualViewport||[],vs(r)?r:[],l&&o?Ri(l):[])}else return t.concat(r,Ri(r,[],o))}function Cu(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var PU,IU,ws,kx,ct=a(()=>{"use strict";PU=/transform|translate|scale|rotate|perspective|filter/,IU=/paint|layout|strict|content/,ws=e=>!!e&&e!=="none"});function gk(e=!1){let t=ku.useContext(Ex);if(t===void 0&&!e)throw new Error(je(16));return t}var ku,Ex,Tx=a(()=>{"use strict";"use client";Ht();ku=c(P(),1),Ex=ku.createContext(void 0)});function bk(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:hk.useMemo(()=>{let p={onKeyDown(f){o&&t&&f.key!=="Tab"&&f.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var hk,xk=a(()=>{"use strict";"use client";hk=c(P(),1)});function _e(e){return e?.ownerDocument||document}var zt=a(()=>{"use strict";ct()});function Aa(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(Ve(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var Px=a(()=>{"use strict";zt()});function Wo(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=Ma.useRef(null),l=gk(!0),d=i??l!==void 0,{props:p}=bk({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),f=Ma.useCallback(()=>{let h=s.current;Ix(h)&&d&&t&&p.disabled===void 0&&h.disabled&&(h.disabled=!1)},[t,p.disabled,d]);j(f,[f]);let u=Ma.useCallback((h={})=>{let{onClick:b,onMouseDown:v,onKeyUp:g,onKeyDown:x,onPointerDown:y,...R}=h;return ot({onClick(w){if(t){w.preventDefault();return}b?.(w)},onMouseDown(w){t||v?.(w)},onKeyDown(w){if(t||(Cl(w),x?.(w),w.baseUIHandlerPrevented))return;let _=w.target===w.currentTarget,C=w.currentTarget,k=Ix(C),T=!r&&NU(C),I=_&&(r?k:!T),O=w.key==="Enter",N=w.key===" ",U=C.getAttribute("role"),M=U?.startsWith("menuitem")||U==="option"||U==="gridcell";if(_&&d&&N){if(w.defaultPrevented&&M)return;w.preventDefault(),(!r||k)&&(w.preventBaseUIHandler(),Aa(C,w));return}if(!I||r||!N&&!O){_&&T&&N&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),O&&(w.preventBaseUIHandler(),Aa(C,w)))},onKeyUp(w){if(!t){if(Cl(w),g?.(w),w.target===w.currentTarget&&r&&d&&Ix(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!d&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),Aa(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}y?.(w)}},r?{type:"button"}:{role:"button"},p,R)},[t,p,d,r]),m=q(h=>{s.current=h,f()});return{getButtonProps:u,buttonRef:m}}function Ix(e){return Oe(e)&&e.tagName==="BUTTON"}function NU(e){return Oe(e)&&e.tagName==="A"&&!!e.href}var Ma,Eu=a(()=>{"use strict";"use client";Ma=c(P(),1);ct();Ge();Ce();wi();Tx();xk();Px()});var Al=a(()=>{"use strict";Eu()});function Se(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var ar=a(()=>{"use strict"});function Je(e){let t=Ye(AU,e).current;return t.next=e,j(t.effect),t}function AU(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Ci=a(()=>{"use strict";"use client";Ce();ao()});var yk=a(()=>{"use strict"});var wk=a(()=>{"use strict"});var vk=a(()=>{"use strict"});var _k=a(()=>{"use strict"});var Sk=a(()=>{"use strict"});var cre,lre,Rk=a(()=>{"use strict";It();cre=Pe.startingStyle,lre=Pe.endingStyle});var Ck=a(()=>{"use strict";wk();vk();pk();_k();Sk();yk();Rk()});function HU(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var BU,jU,kk,_s,Ss,Tu=a(()=>{"use strict";({userAgent:BU,platform:jU,maxTouchPoints:kk}=HU()),_s=BU.toLowerCase(),Ss=jU.toLowerCase()});var Mx={};wt(Mx,{android:()=>Tk,apple:()=>Ax,ios:()=>Nx,linux:()=>UU,mac:()=>Pk,windows:()=>zU});var Nx,Ek,Tk,Pk,zU,UU,Ax,Ox=a(()=>{"use strict";Tu();Nx=/^i(os$|p)/.test(Ss)||Ss==="macintel"&&kk>1,Ek="android",Tk=Ss===Ek||_s.includes(Ek),Pk=!Nx&&Ss.startsWith("mac"),zU=Ss.startsWith("win"),UU=!Tk&&/^(linux|chrome os)/.test(Ss),Ax=Pk||Nx});var Lx={};wt(Lx,{blink:()=>$U,gecko:()=>WU,webkit:()=>Dx});var Dx,WU,$U,Ik=a(()=>{"use strict";Tu();Dx=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),WU=!Dx&&_s.includes("firefox"),$U=!Dx&&_s.includes("chrom")});var Fx={};wt(Fx,{voiceOver:()=>GU});var GU,Nk=a(()=>{"use strict";Ox();GU=Ax});var Vx={};wt(Vx,{jsdom:()=>qU});var qU,Ak=a(()=>{"use strict";Tu();qU=/jsdom|happydom/.test(_s)});var Hx={};wt(Hx,{iOS:()=>YU});var YU,Mk=a(()=>{"use strict";YU="@supports (-webkit-touch-callout: none)"});var Qe={};wt(Qe,{engine:()=>Lx,env:()=>Vx,mediaQuery:()=>Hx,os:()=>Mx,screenReader:()=>Fx});var Ok=a(()=>{"use strict";Ox();Ik();Nk();Ak();Mk()});var an=a(()=>{"use strict";Ok()});function Pu(e,t){return vs(e)?e:t}function Vk(e,t,o){return/hidden|clip/.test(e.getComputedStyle(Pu(t,o)).overflowY)}function KU(e){if(typeof document>"u")return!1;let t=_e(e);return Ve(t).innerWidth-t.documentElement.clientWidth>0}function XU(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=_e(e),n=o.documentElement,r=o.body,i=Pu(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function ZU(e){let t=_e(e),o=t.documentElement,n=t.body,r=Pu(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function JU(e){let t=_e(e),o=t.documentElement,n=t.body,r=Ve(o),i=0,s=0,l=!1,d=sn.create();if(Qe.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let h=r.getComputedStyle(o),b=r.getComputedStyle(n),x=(h.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,Dk={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},Fk=o.style.scrollBehavior,Lk={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let y=o.scrollHeight>o.clientHeight,R=o.scrollWidth>o.clientWidth,w=h.overflowY==="scroll"||b.overflowY==="scroll",_=h.overflowX==="scroll"||b.overflowX==="scroll",C=Math.max(0,r.innerWidth-n.clientWidth),k=Math.max(0,r.innerHeight-n.clientHeight),T=parseFloat(b.marginTop)+parseFloat(b.marginBottom),I=parseFloat(b.marginLeft)+parseFloat(b.marginRight),O=Pu(o,n);if(l=XU(e),l){o.style.scrollbarGutter=x,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||w)&&(o.style.overflowY="scroll"),(R||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:T||k?`calc(100dvh - ${T+k}px)`:"100dvh",width:I||C?`calc(100vw - ${I+C}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function f(){Object.assign(o.style,Dk),Object.assign(n.style,Lk),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=Fk)}function u(){f(),d.request(p)}p();let m=Se(r,"resize",u);return()=>{d.cancel(),f(),typeof r.removeEventListener=="function"&&m()}}function Iu(e=!0,t=null){j(()=>{if(e)return QU.acquire(t)},[e,t])}var Dk,Lk,Fk,Bx,QU,jx=a(()=>{"use strict";"use client";ct();ar();an();zt();Ce();co();tr();Dk={},Lk={},Fk="";Bx=class{lockCount=0;restore=null;timeoutLock=wo.create();timeoutUnlock=wo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=_e(t),n=o.documentElement,r=o.body,i=Ve(n);if(Vk(i,n,r)){let l=new i.MutationObserver(()=>{Vk(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=Qe.os.ios||!KU(t);this.restore=s?ZU(t):JU(t)}},QU=new Bx});function Mo(e){e.preventDefault(),e.stopPropagation()}function Hk(e){return"nativeEvent"in e}function cr(e){return e.pointerType===""&&e.isTrusted?!0:Qe.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Oa(e){return Qe.env.jsdom?!1:!Qe.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(Qe.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function $o(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function Bk(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var cn=a(()=>{"use strict";an()});function Ut(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Uo(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function Dn(e,t){let o=e;for(;o;){if(Ee(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Uo(o)?o.host:null)}return null}function Ke(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var jk=a(()=>{"use strict";ct()});var Ml,zx,Ol,Dl,Ux,Nu,Au=a(()=>{"use strict";Ml="data-base-ui-focusable",zx="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Ol="ArrowLeft",Dl="ArrowRight",Ux="ArrowUp",Nu="ArrowDown"});var E={};wt(E,{align:()=>nW,anchorHidden:()=>Gx,closed:()=>$x,endingStyle:()=>tW,open:()=>Wx,side:()=>oW,startingStyle:()=>eW});var Wx,$x,eW,tW,Gx,oW,nW,zk=a(()=>{"use strict";uu();Wx="data-open",$x="data-closed",eW=hs,tW=El,Gx="data-anchor-hidden",oW="data-side",nW="data-align"});var Ne={};wt(Ne,{popupOpen:()=>Mu,pressed:()=>qx});var Mu,qx,Uk=a(()=>{"use strict";Mu="data-popup-open",qx="data-pressed"});var rW,iW,sW,aW,cW,Da,Wk,Ln,La,fe=a(()=>{"use strict";It();zk();Uk();rW={[Mu]:""},iW={[Mu]:"",[qx]:""},sW={[Wx]:""},aW={[$x]:""},cW={[Gx]:""},Da={open(e){return e?rW:null}},Wk={open(e){return e?iW:null}},Ln={open(e){return e?sW:aW},anchorHidden(e){return e?cW:null}},La={...Ln,...No}});var Mre,Ll,Ou=a(()=>{"use strict";fe();Mre=Ne.popupOpen,Ll="data-trigger-disabled"});function ki(e,t){if(!Ee(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Ll);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(Ll);return!1}function Du(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function $k(e){return e.matches("html,body")}function Hr(e){return Oe(e)&&e.matches(zx)}function Kx(e){return Dn(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${zx}`)!=null}function Fl(e){return e?e.getAttribute("role")==="combobox"&&Hr(e):!1}function Gk(e){if(!e||Qe.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Rs(e){return e?e.hasAttribute(Ml)?e:e.querySelector(`[${Ml}]`)||e:null}var vo=a(()=>{"use strict";ct();an();jk();Au();Ou()});function lW(e,t){return t!=null&&!$o(t)?0:typeof e=="function"?e():e}function Fn(e,t,o){let n=lW(e,o);return typeof n=="number"?n:n?.[t]}function Xx(e){return typeof e=="function"?e():e}function Lu(e,t){return t||e==="click"||e==="mousedown"}function qk(e){return e?.includes("mouse")&&e!=="mousedown"}var Vl=a(()=>{"use strict";cn();vo()});function dW(e,t){e.current=t.current}function Zx(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=_o.useRef(o),i=_o.useRef(o),s=_o.useRef(null),l=_o.useRef(null),d=nt();return j(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:Fn(r.current,"open"),close:Fn(o,"close")}},[o,s,r,i]),(0,Yk.jsx)(Kk.Provider,{value:_o.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function Jx(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=_o.useContext(Kk),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:f,timeout:u}=r,[m,h]=_o.useState(!1),b=_o.useRef(o);return j(()=>{b.current=o},[o]),j(()=>{function v(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,u.clear()}if(i.current&&!o&&i.current===n){if(h(!1),l){let g=n;return u.start(l,()=>{e.select("open")||i.current&&i.current!==g||v()}),()=>{(b.current||i.current!==g)&&u.clear()}}v()}},[o,n,i,s,l,d,p,u,e]),j(()=>{if(!o)return;let v=p.current,g=i.current;u.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:h},i.current=n,s.current={open:0,close:Fn(d.current,"close")},g!==null&&g!==n?(h(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,ue(te.none))):(h(!1),v?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,u]),j(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,dW(s,d),u.clear()}},[p,i,s,n,d,u]),_o.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:m}),[i,f,s,m])}var _o,Yk,Kk,Xk=a(()=>{"use strict";"use client";_o=c(P(),1);co();Ce();Vl();ut();ft();Yk=c(S(),1),Kk=_o.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new wo,currentIdRef:{current:null},currentContextRef:{current:null}})});function po(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Cs=a(()=>{"use strict"});var Zk,Fa,Fu,Vu=a(()=>{"use strict";Zk={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Fa={...Zk,position:"fixed",margin:0,top:0,left:0},Fu={...Zk,position:"absolute"}});var Hu,Jk,Va,Qx=a(()=>{"use strict";"use client";Hu=c(P(),1);Ce();an();Vu();Jk=c(S(),1),Va=Hu.forwardRef(function(t,o){let[n,r]=Hu.useState();return j(()=>{Qe.screenReader.voiceOver&&Qe.engine.webkit&&r("button")},[]),(0,Jk.jsx)("span",{...t,ref:o,style:Fa,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function ju(e,t,o){return Vn(e,Ei(t,o))}function dr(e,t){return typeof e=="function"?e(t):e}function eo(e){return e.split("-")[0]}function Go(e){return e.split("-")[1]}function zu(e){return e==="x"?"y":"x"}function jl(e){return e==="y"?"height":"width"}function Oo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function zl(e){return zu(Oo(e))}function tE(e,t,o){o===void 0&&(o=!1);let n=Go(e),r=zl(e),i=jl(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Hl(s)),[s,Hl(s)]}function oE(e){let t=Hl(e);return[Bu(e),t,Bu(t)]}function Bu(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function mW(e,t,o){switch(e){case"top":case"bottom":return o?t?eE:Qk:t?Qk:eE;case"left":case"right":return t?uW:fW;default:return[]}}function nE(e,t,o,n){let r=Go(e),i=mW(eo(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Bu)))),i}function Hl(e){let t=eo(e);return pW[t]+e.slice(t.length)}function gW(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function Uu(e){return typeof e!="number"?gW(e):{top:e,right:e,bottom:e,left:e}}function Br(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var Ei,Vn,Ti,Bl,lr,pW,Qk,eE,uW,fW,jr=a(()=>{"use strict";Ei=Math.min,Vn=Math.max,Ti=Math.round,Bl=Math.floor,lr=e=>({x:e,y:e}),pW={left:"right",right:"left",bottom:"top",top:"bottom"};Qk=["left","right"],eE=["right","left"],uW=["top","bottom"],fW=["bottom","top"]});function zr(e,t){return t<0||t>=e.length}function ks(e,t){return Pi(e.current,{disabledIndices:t})}function Ha(e,t){return Pi(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function rE(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>Pi(e,{startingIndex:t,decrement:n,disabledIndices:s}),f,u=!1;if(!r)f=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let m=n?-1:e.length;i&&t!==m?f=-1:(f=n?d:l,u=!0)}else f=p();return{index:zr(e,f)?-1:f,wrapped:u}}function Pi(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&Ur(e,i,n));return i}function Ur(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!Es(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function hW(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Es(e,t=e?jt(e):null){return!e||!e.isConnected||!t||hW(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Ba=a(()=>{"use strict";ct()});function xW(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Uo(o)?o.host:null}function ty(e){for(let t of Array.from(e.children))if(Nt(t)==="summary")return t;return null}function yW(e,t){let o=ty(t);return!!o&&(e===o||de(o,e))}function iE(e){let t=e?Nt(e):"";return e!=null&&e.matches(bW)&&(t!=="summary"||e.parentElement!=null&&Nt(e.parentElement)==="details"&&ty(e.parentElement)===e)&&(t!=="details"||ty(e)==null)&&(t!=="input"||e.type!=="hidden")}function sE(e){if(!iE(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=xW(t)){let o=t!==e,n=Nt(t)==="slot";if(t.hasAttribute("inert")||o&&Nt(t)==="details"&&!t.open&&!yW(e,t)||t.hasAttribute("hidden")||!n&&!wW(t,o))return!1}return!0}function wW(e,t){let o=jt(e);return t?o.display!=="none":Es(e,o)}function aE(e){let t=e.tabIndex;if(t<0){let o=Nt(e);if(o==="details"||o==="audio"||o==="video"||Oe(e)&&e.isContentEditable)return 0}return t}function ey(e){if(Nt(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function vW(e,t){let o=ey(e);if(!o)return!0;let n=t.find(r=>{let i=ey(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=ey(r);return i?.name===o.name&&i.form===o.form})===o}function cE(e){if(Oe(e)&&Nt(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Oe(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function lE(e,t){cE(e).forEach(o=>{iE(o)&&t.push(o),lE(o,t)})}function dE(e,t,o){cE(e).forEach(n=>{Oe(n)&&n.matches(t)&&o.push(n),dE(n,t,o)})}function Wu(e){return sE(e)&&aE(e)>=0}function oy(e){let t=[];return lE(e,t),t.filter(sE)}function Ul(e){let t=oy(e);return t.filter(o=>aE(o)>=0&&vW(o,t))}function pE(e,t){let o=Ul(e),n=o.length;if(n===0)return;let r=Ut(_e(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function $u(e){return pE(_e(e).body,1)||e}function Gu(e){return pE(_e(e).body,-1)||e}function Ts(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function uE(e){Ul(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function ny(e){let t=[];dE(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var bW,qu=a(()=>{"use strict";ct();zt();vo();Ba();bW='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function ln(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...ln(e,r.id,o)])}function ry(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var ja=a(()=>{"use strict"});function pr(e){return`data-base-ui-${e}`}var Wl=a(()=>{"use strict"});function za(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(Yu);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Le;let s=requestAnimationFrame(i);return Yu=s,()=>{Yu===s&&(cancelAnimationFrame(s),Yu=0)}}var Yu,iy=a(()=>{"use strict";bt();Yu=0});function bE(e){return e?Uo(e)?e.host:bE(e.parentNode):null}function _W(e,t,o,{mark:n=!0}){let r=mE(t,e),i=n?hE(t,gE(r),new Set(r)):[],s=[],l=[];if(o){let d=mE(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);hE(t,gE(p),new Set(p)).forEach(u=>{let m=u.getAttribute("aria-hidden"),h=m!==null&&m!=="false",b=($l.get(u)||0)+1;$l.set(u,b),s.push(u),b===1&&h&&Ku.add(u),h||u.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(Gl.get(d)||0)+1;Gl.set(d,p),l.push(d),p===1&&d.setAttribute(fE,"")}),sy+=1,()=>{s.forEach(d=>{let p=($l.get(d)||0)-1;$l.set(d,p),p||(Ku.has(d)||d.removeAttribute("aria-hidden"),Ku.delete(d))}),n&&l.forEach(d=>{let p=(Gl.get(d)||0)-1;Gl.set(d,p),p||d.removeAttribute(fE)}),sy-=1,sy||($l=new WeakMap,Ku=new WeakSet,Gl=new WeakMap)}}function ay(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=_e(e[0]).body;return _W(e,r,o,{mark:n})}var fE,$l,Ku,Gl,sy,mE,gE,hE,xE=a(()=>{"use strict";ct();zt();fE="data-base-ui-inert",$l=new WeakMap,Ku=new WeakSet,Gl=new WeakMap,sy=0;mE=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=bE(o);return e.contains(n)?n:null}).filter(o=>o!=null),gE=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},hE=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{Nt(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var yE,Xu,SW,RW,gie,hie,wE,vE,_E,Ps=a(()=>{"use strict";yE={style:{transition:"none"}},Xu="data-base-ui-click-trigger",SW="data-base-ui-swipe-ignore",RW="data-swipe-ignore",gie=`[${SW}]`,hie=`[${RW}]`,wE={fallbackAxisSide:"none"},vE={fallbackAxisSide:"end"},_E={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Zu(e={}){let{ref:t,container:o,componentProps:n=Fe,elementProps:r}=e,i=Si(),l=ly()?.portalNode,[d,p]=mt.useState(null),[f,u]=mt.useState(null),m=q(g=>{g!==null&&u(g)}),h=mt.useRef(null);j(()=>{if(o===null){h.current&&(h.current=null,u(null),p(null));return}let g=(o&&(_u(o)?o:o.current))??l??document.body;if(g==null){h.current&&(h.current=null,u(null),p(null));return}h.current!==g&&(h.current=g,u(null),p(g))},[o,l]);let b=se("div",n,{ref:[t,m],props:[{id:i,[CW]:""},r]}),v=d&&b?cy.createPortal(b,d):null;return{node:f,nodeId:mt.isValidElement(b)?b.props.id:void 0,subtree:v}}var mt,cy,Is,SE,ly,CW,ql,Ju=a(()=>{"use strict";"use client";mt=c(P(),1),cy=c(er(),1);ct();ar();Cs();Pl();Ce();Ge();bt();Qx();qu();ut();ft();Wl();Me();Ps();Is=c(S(),1),SE=mt.createContext(null),ly=()=>mt.useContext(SE),CW=pr("portal");ql=mt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:f,nodeId:u,subtree:m}=Zu({container:l,ref:o,componentProps:t,elementProps:p}),h=mt.useRef(null),b=mt.useRef(null),v=mt.useRef(null),g=mt.useRef(null),[x,y]=mt.useState(null),R=mt.useRef(!1),w=x?.modal,_=x?.open,C=!!x&&!x.modal&&x.open&&!!f;mt.useEffect(()=>{if(!f||w)return;function T(I){f&&I.relatedTarget&&Ts(I)&&(I.type==="focusin"?R.current&&(ny(f),R.current=!1):(uE(f),R.current=!0))}return po(Se(f,"focusin",T,!0),Se(f,"focusout",T,!0))},[f,w]),j(()=>{!f||_!==!0||!R.current||(ny(f),R.current=!1)},[_,f]);let k=mt.useMemo(()=>({beforeOutsideRef:h,afterOutsideRef:b,beforeInsideRef:v,afterInsideRef:g,portalNode:f,setFocusManagerState:y}),[f]);return(0,Is.jsxs)(mt.Fragment,{children:[m,(0,Is.jsxs)(SE.Provider,{value:k,children:[C&&f&&(0,Is.jsx)(Va,{"data-type":"outside",ref:h,onFocus:T=>{if(Ts(T,f))v.current?.focus();else{let I=x?x.domReference:null;Gu(I)?.focus()}}}),C&&f&&(0,Is.jsx)("span",{role:d,"aria-owns":u,style:_E}),f&&cy.createPortal(s,f),C&&f&&(0,Is.jsx)(Va,{"data-type":"outside",ref:b,onFocus:T=>{if(Ts(T,f))g.current?.focus();else{let I=x?x.domReference:null;$u(I)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ue(te.focusOut,T.nativeEvent))}}})]})]})})});function RE(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var CE=a(()=>{"use strict"});var Ns,kW,EW,TW,Ii,dn,Wr=a(()=>{"use strict";"use client";Ns=c(P(),1),kW=c(S(),1),EW=Ns.createContext(null),TW=Ns.createContext(null),Ii=()=>Ns.useContext(EW)?.id||null,dn=e=>{let t=Ns.useContext(TW);return e??t}});function PW(e,t){let o=Ve(Ke(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(cr(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function dy(){Ni=Ni.filter(e=>e.deref()?.isConnected)}function EE(e){dy(),e&&Nt(e)!=="body"&&(Ni.push(new WeakRef(e)),Ni.length>kE&&(Ni=Ni.slice(-kE)))}function TE(){return dy(),Ni[Ni.length-1]?.deref()}function IW(e){return e?Wu(e)?e:Ul(e)[0]||e:null}function PE(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=oy(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Wu(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Kl(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:m,beforeContentFocusGuardRef:h,externalTree:b,getInsideElements:v}=e,g=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:R,dataRef:w}=t.context,_=q(()=>w.current.floatingContext?.nodeId),C=r===!1,k=Fl(x)&&C,T=Je(r),I=Je(i),O=Je(s),N=Je(f),U=Je(g),M=dn(b),L=ly(),A=to.useRef(!1),D=to.useRef(!1),X=to.useRef(!1),B=to.useRef(null),F=to.useRef(""),H=to.useRef(""),Y=to.useRef(null),$=to.useRef(null),Q=Po(Y,h,L?.beforeInsideRef),V=Po($,L?.afterInsideRef),W=nt(),Z=nt(),K=yo(),me=L!=null,oe=Rs(y),be=q((ee=oe)=>ee?Ul(ee):[]),ve=q(()=>v?.().filter(ee=>ee!=null)??[]);to.useEffect(()=>{if(n||!d)return;function ee(ae){ae.key==="Tab"&&de(oe,Ut(_e(oe)))&&be().length===0&&!k&&Mo(ae)}let ge=_e(oe);return Se(ge,"keydown",ee)},[n,oe,d,k,be]),to.useEffect(()=>{if(n||!g)return;let ee=_e(oe);function ge(){X.current=!1}function ae(Xe){let le=Ke(Xe),Ae=ve(),re=de(y,le)||de(x,le)||de(L?.portalNode,le)||Ae.some(Ie=>Ie===le||de(Ie,le));X.current=!re,H.current=Xe.pointerType||"keyboard",Dn(le,`[${Xu}]`)&&(D.current=!0,Z.start(0,()=>{D.current=!1}))}function Re(){H.current="keyboard"}return po(Se(ee,"pointerdown",ae,!0),Se(ee,"pointerup",ge,!0),Se(ee,"pointercancel",ge,!0),Se(ee,"keydown",Re,!0),ge)},[n,y,x,oe,g,L,Z,ve]),to.useEffect(()=>{if(n||!p)return;let ee=_e(oe);function ge(){D.current=!0,Z.start(0,()=>{D.current=!1})}function ae(Ae){let re=Ke(Ae);Wu(re)&&(B.current=re)}function Re(Ae){let re=Ae.relatedTarget,Ie=Ae.currentTarget,it=Ke(Ae);d&&re==null&&it!=null&&de(y,it)&&EE(it),queueMicrotask(()=>{let pt=_(),z=t.context.triggerElements,J=ve(),Te=re?.hasAttribute(pr("focus-guard"))&&[Y.current,$.current,L?.beforeInsideRef.current,L?.afterInsideRef.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,On(m),On(u)].includes(re),ie=!(de(x,re)||de(y,re)||de(re,y)||de(L?.portalNode,re)||J.some(pe=>pe===re||de(pe,re))||z.hasMatchingElement(pe=>de(pe,re))||Te||M&&(ln(M.nodesRef.current,pt).find(pe=>de(pe.context?.elements.floating,re)||de(pe.context?.elements.domReference,re))||ry(M.nodesRef.current,pt).find(pe=>[pe.context?.elements.floating,Rs(pe.context?.elements.floating)].includes(re)||pe.context?.elements.domReference===re)));if(Ie===x&&oe&&PE(oe),l&&Ie!==x&&!Es(it)&&Ut(ee)===ee.body){if(Oe(oe)&&(oe.focus(),l==="popup")){K.request(()=>{oe.focus()});return}let pe=be(),Pt=B.current,ht=(Pt&&pe.includes(Pt)?Pt:null)||pe[pe.length-1]||oe;Oe(ht)&&ht.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(k||!d)&&re&&ie&&!D.current&&(k||re!==TE())&&(A.current=!0,t.setOpen(!1,ue(te.focusOut,Ae)))})}function Xe(){X.current||(w.current.insideReactTree=!0,W.start(0,()=>{w.current.insideReactTree=!1}))}let le=Oe(x)?x:null;if(!(!y&&!le))return po(le&&Se(le,"focusout",Re),le&&Se(le,"pointerdown",ge),y&&Se(y,"focusin",ae),y&&Se(y,"focusout",Re),y&&L&&Se(y,"focusout",Xe,!0))},[n,x,y,oe,d,M,L,t,p,l,be,k,_,w,W,Z,K,u,m,ve]),to.useEffect(()=>{if(n||!y||!g)return;let ee=Array.from(L?.portalNode?.querySelectorAll(`[${pr("portal")}]`)||[]),ae=(M?ry(M.nodesRef.current,_()):[]).find(Ie=>Fl(Ie.context?.elements.domReference||null))?.context?.elements.domReference,Xe=[...[y,...ee,Y.current,$.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,...ve()],ae,On(m),On(u),k?x:null].filter(Ie=>Ie!=null),le=ay(Xe,{ariaHidden:d||k,mark:!1}),Ae=[y,...ee].filter(Ie=>Ie!=null),re=ay(Ae);return()=>{re(),le()}},[g,n,x,y,d,L,k,M,_,u,m,ve]),j(()=>{if(!g||n||!Oe(oe))return;F.current="",H.current="";let ee=_e(oe),ge=Ut(ee);queueMicrotask(()=>{let ae=T.current,Re=typeof ae=="function"?ae(N.current||""):ae;if(Re===void 0||Re===!1||de(oe,ge))return;let le=null,Ae=()=>(le==null&&(le=be(oe)),le[0]||oe),re;Re===!0||Re===null?re=Ae():re=On(Re),re=re||Ae();let Ie=de(oe,Ut(ee)),it=w.current.openEvent,pt=it?.type==="mousedown"&&cr(it);za(re,{sync:pt,preventScroll:re===oe,shouldFocus(){if(!U.current)return!1;if(Ie)return!0;let z=Ut(ee);return!(z!==re&&de(oe,z))}})})},[n,g,oe,be,T,N,U,w]);let ce=to.useRef(null);j(()=>{if(n||!oe){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ee=_e(oe),ge=Ut(ee),ae=N.current==null;EE(ge);function Re(le){if(le.open||(F.current=PW(le.nativeEvent,H.current)),(le.reason===te.focusOut&&le.triggerElement?.hasAttribute(pr("focus-guard"))||le.reason===te.triggerHover&&le.nativeEvent.type==="mouseleave")&&(A.current=!0),le.reason===te.outsidePress)if(le.nested)A.current=!1;else if(cr(le.nativeEvent)||Oa(le.nativeEvent))A.current=!1;else{let Ae=!1;_e(oe).createElement("div").focus({get preventScroll(){return Ae=!0,!1}}),Ae?A.current=!1:A.current=!0}}R.on("openchange",Re);function Xe(le){let Ae=I.current,re=typeof Ae=="function"?Ae(le):Ae;if(re===void 0||re===!1)return null;re===null&&(re=!0);let Ie=x?.isConnected?x:null,it=ge?.isConnected&&Nt(ge)!=="body"?ge:null,pt=ae?it||Ie:Ie||it;return pt||(pt=TE()||null),typeof re=="boolean"?pt:On(re)||pt||null}return()=>{R.off("openchange",Re);let le=Ut(ee),Ae=ve(),re=de(y,le)||Ae.some(J=>J===le||de(J,le))||M&&ln(M.nodesRef.current,_(),!1).some(J=>de(J.context?.elements.floating,le)),Ie=I.current,it=F.current,pt=Xe(it),z={cancelled:!1};ce.current=z,queueMicrotask(()=>{ce.current===z&&(ce.current=null);let J=IW(pt),Te=O.current??typeof Ie!="boolean";if(!z.cancelled&&Ie&&!A.current&&Oe(J)&&(!(!Te&&J!==le&&le!==ee.body)||re)){let ie={preventScroll:!0};it==="keyboard"&&(ie.focusVisible=!0),J.focus(ie)}A.current=!1})}},[n,y,oe,I,O,N,R,M,x,_,ve]),j(()=>{if(!Qe.engine.webkit||g||!y)return;let ee=Ut(_e(y));!Oe(ee)||!Hr(ee)||de(y,ee)&&ee.blur()},[g,y]),j(()=>{if(!(n||!L))return L.setFocusManagerState({modal:d,closeOnFocusOut:p,open:g,onOpenChange:t.setOpen,domReference:x}),()=>{L.setFocusManagerState(null)}},[n,L,d,g,t,p,x]),j(()=>{if(!(n||!oe))return PE(oe),()=>{queueMicrotask(dy)}},[n,oe]);let xe=!n&&(d?!k:!0)&&(me||d);return(0,Yl.jsxs)(to.Fragment,{children:[xe&&(0,Yl.jsx)(Va,{"data-type":"inside",ref:Q,onFocus:ee=>{if(d){let ge=be();za(ge[ge.length-1])}else L?.portalNode&&(A.current=!1,Ts(ee,L.portalNode)?$u(x)?.focus():On(m??L.beforeOutsideRef)?.focus())}}),o,xe&&(0,Yl.jsx)(Va,{"data-type":"inside",ref:V,onFocus:ee=>{d?za(be()[0]):L?.portalNode&&(p&&(A.current=!0),Ts(ee,L.portalNode)?Gu(x)?.focus():On(u??L.afterOutsideRef)?.focus())}})]})}var to,Yl,kE,Ni,IE=a(()=>{"use strict";"use client";to=c(P(),1);ct();ar();Cs();gs();Ci();Ge();Ce();co();an();tr();zt();Qx();vo();cn();qu();ja();Ba();ut();ft();Wl();iy();xE();Ju();Wr();Ps();mx();Yl=c(S(),1);kE=20,Ni=[]});function Zl(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=te.triggerPress}=t,p=e.context.dataRef,f=Xl.useRef(void 0),u=yo(),m=nt(),h=Xl.useMemo(()=>{function b(g,x,y,R){let w=ue(d,x,y);g&&R==="touch"&&l>0?m.start(l,()=>{e.setOpen(!0,w)}):e.setOpen(g,w)}function v(g,x,y){let R=p.current.openEvent,w=e.select("domReferenceElement")!==x;return g&&w||!g||!r?!0:R&&(typeof s=="function"?s():s)?!y(R.type):!1}return{onPointerDown(g){f.current=$o(g.pointerType,!0)&&Oa(g.nativeEvent)?"virtual":g.pointerType},onMouseDown(g){let x=f.current,y=g.nativeEvent,R=e.select("open");if(g.button!==0||n==="click"||$o(x,!0)&&i)return;let w=v(R,g.currentTarget,T=>T==="click"||T==="mousedown"),_=Ke(y),C=Hr(_);if(C||x==="virtual"){b(w,y,C?_:g.currentTarget,x);return}let k=g.currentTarget;u.request(()=>{b(w,y,k,x)})},onClick(g){if(n==="mousedown-only")return;let x=f.current;if(n==="mousedown"&&x){f.current=void 0;return}if($o(x,!0)&&i)return;let y=e.select("open"),R=v(y,g.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");b(R,g.nativeEvent,g.currentTarget,x)},onKeyDown(){f.current=void 0}}},[p,n,i,d,e,s,r,u,m,l]);return Xl.useMemo(()=>o?{reference:h}:Fe,[o,h])}var Xl,NE=a(()=>{"use strict";"use client";Xl=c(P(),1);tr();co();bt();vo();cn();ut();ft()});function NW(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,m=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),u-=o||0,m-=n||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,m=l&&t.y!=null?t.y:m),r=!0,{width:p,height:f,x:u,y:m,top:m,right:u+p,bottom:m+f,left:u}}}}function AE(e){return e!=null&&e.clientX!=null}function py(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=Do.useRef(!1),p=Do.useRef(null),[f,u]=Do.useState(),[m,h]=Do.useState([]),b=q(R=>{e.set("positionReference",R)}),v=q((R,w,_)=>{d.current||l.current.openEvent&&!AE(l.current.openEvent)||e.set("positionReference",NW(_??s,{x:R,y:w,axis:n,dataRef:l,pointerType:f}))}),g=q(R=>{r?p.current||(v(R.clientX,R.clientY,R.currentTarget),h([])):v(R.clientX,R.clientY,R.currentTarget)}),x=$o(f)?i:r;Do.useEffect(()=>{if(!o){b(s);return}if(!x)return;function R(){p.current?.(),p.current=null}let w=Ve(i);function _(C){let k=Ke(C);de(i,k)?R():v(C.clientX,C.clientY)}return!l.current.openEvent||AE(l.current.openEvent)?p.current=Se(w,"mousemove",_):b(s),R},[x,o,i,l,s,e,v,b,m]),Do.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Do.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),Do.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let y=Do.useMemo(()=>{function R(w){u(w.pointerType)}return{onPointerDown:R,onPointerEnter:R,onMouseMove:g,onMouseEnter:g}},[g]);return Do.useMemo(()=>o?{reference:y,trigger:y}:{},[o,y])}var Do,ME=a(()=>{"use strict";"use client";Do=c(P(),1);ar();Ge();ct();vo();cn()});function AW(){return!1}function MW(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function As(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=AW,bubbles:l,externalTree:d}=t,p=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:m}=e.context,h=dn(d),b=q(typeof r=="function"?r:()=>!1),v=typeof r=="function"?b:r,g=v!==!1,x=q(()=>i),{escapeKey:y,outsidePress:R}=MW(l),w=uo.useRef(!1),_=uo.useRef(!1),C=uo.useRef(!1),k=uo.useRef(!1),T=uo.useRef(!1),I=uo.useRef(""),O=uo.useRef(null),N=nt(),U=nt(),M=nt(),L=q(()=>{U.clear(),u.current.insideReactTree=!1}),A=q(V=>{let W=u.current.floatingContext?.nodeId;return(h?ln(h.nodesRef.current,W):[]).some(K=>K.context?.open&&!K.context.dataRef.current[V])}),D=q(V=>Du(V,e.select("floatingElement"))||Du(V,e.select("domReferenceElement"))),X=q(V=>{s()&&e.setOpen(!1,ue(te.triggerPress,V.nativeEvent))}),B=q(V=>{if(!p||!o||!n||V.key!=="Escape")return;let W=Hk(V)?V.nativeEvent:V;if(T.current||W.isComposing||!y&&A("__escapeKeyBubbles"))return;let Z=ue(te.escapeKey,W);e.setOpen(!1,Z),Z.isCanceled||V.preventDefault(),!y&&!Z.isPropagationAllowed&&V.stopPropagation()}),F=q(()=>{u.current.insideReactTree=!0,U.start(0,L)}),H=q(V=>{if(!p||!o||V.button!==0)return;let W=Ke(V.nativeEvent);de(e.select("floatingElement"),W)&&(w.current||(w.current=!0,_.current=!1))}),Y=q(V=>{!p||!o||(V.defaultPrevented||V.nativeEvent.defaultPrevented)&&w.current&&(_.current=!0)});uo.useEffect(()=>{function V(W){W.open||(k.current=!1)}return m.on("openchange",V),()=>{m.off("openchange",V)}},[m]),uo.useEffect(()=>L,[L]),uo.useEffect(()=>{if(!p||!o)return p||(k.current=!1,T.current=!1,I.current="",O.current=null),L;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=R;let V=new wo,W=_e(f);function Z(){M.clear(),T.current=!0}function K(){T.current=!0,M.start(Qe.engine.webkit?5:0,()=>{T.current=!1})}function me(){C.current=!0,V.start(0,()=>{C.current=!1})}function oe(){w.current=!1,_.current=!1}function be(){let z=I.current,J=z==="pen"||!z?"mouse":z,Te=x(),ie=typeof Te=="function"?Te():Te;return typeof ie=="string"?ie:ie[J]}function ve(z){let J=be();return J==="intentional"&&z.type!=="click"||J==="sloppy"&&z.type==="click"}function ce(z){let J=u.current.floatingContext?.nodeId,Te=h&&ln(h.nodesRef.current,J).some(ie=>Du(z,ie.context?.elements.floating));return D(z)||Te}function xe(z){if(ve(z)){z.type!=="click"&&!D(z)&&(V.clear(),C.current=!1),L();return}if(u.current.insideReactTree){L();return}let J=Ke(z),Te=`[${pr("inert")}]`,ie=Ee(J)?J.getRootNode():null,pe=Array.from((Uo(ie)?ie:_e(e.select("floatingElement"))).querySelectorAll(Te)),Pt=e.context.triggerElements;if(J&&(Pt.hasElement(J)||Pt.hasMatchingElement(tt=>de(tt,J))))return;let ht=Ee(J)?J:null;for(;ht&&!sr(ht);){let tt=rr(ht);if(sr(tt)||!Ee(tt))break;ht=tt}if(!(pe.length&&Ee(J)&&!$k(J)&&!de(J,e.select("floatingElement"))&&pe.every(tt=>!de(ht,tt)))){if(Oe(J)&&!("touches"in z)){let tt=sr(J),Vt=jt(J),jo=/auto|scroll/,xi=tt||jo.test(Vt.overflowX),Lr=tt||jo.test(Vt.overflowY),zo=xi&&J.clientWidth>0&&J.scrollWidth>J.clientWidth,In=Lr&&J.clientHeight>0&&J.scrollHeight>J.clientHeight,on=Vt.direction==="rtl",Nn=In&&(on?z.offsetX<=J.offsetWidth-J.clientWidth:z.offsetX>J.clientWidth),Mt=zo&&z.offsetY>J.clientHeight;if(Nn||Mt)return}if(!ce(z)){if(be()==="intentional"){if(z.detail!==0&&!cr(z)&&!k.current)return;if(C.current){V.clear(),C.current=!1;return}}typeof v=="function"&&!v(z)||A("__outsidePressBubbles")||(e.setOpen(!1,ue(te.outsidePress,z)),L())}}}function ee(z){be()!=="sloppy"||z.pointerType==="touch"||!e.select("open")||!o||D(z)||xe(z)}function ge(z){if(be()!=="sloppy"||!e.select("open")||!o||D(z))return;let J=z.touches[0];J&&(O.current={startTime:Date.now(),startX:J.clientX,startY:J.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},N.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function ae(z,J){let Te=Ke(z);if(!Te)return;let ie=Se(Te,z.type,()=>{J(z),ie()})}function Re(z){I.current="touch",ae(z,ge)}function Xe(z){N.clear(),z.type==="pointerdown"&&(z.button===0&&(k.current=!0),I.current=z.pointerType),!(z.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&ae(z,J=>{J.type==="pointerdown"?ee(J):xe(J)})}function le(z){if(z.type==="pointercancel"&&(k.current=!1),!w.current)return;let J=_.current;if(oe(),be()==="intentional"){if(z.type==="pointercancel"){J&&me();return}if(!ce(z)){if(J){me();return}typeof v=="function"&&!v(z)||(V.clear(),C.current=!0,L())}}}function Ae(z){if(be()!=="sloppy"||!O.current||D(z))return;let J=z.touches[0];if(!J)return;let Te=Math.abs(J.clientX-O.current.startX),ie=Math.abs(J.clientY-O.current.startY),pe=Math.sqrt(Te*Te+ie*ie);pe>5&&(O.current.dismissOnTouchEnd=!0),pe>10&&(xe(z),N.clear(),O.current=null)}function re(z){ae(z,Ae)}function Ie(z){be()!=="sloppy"||!O.current||D(z)||(O.current.dismissOnTouchEnd&&xe(z),N.clear(),O.current=null)}function it(z){ae(z,Ie)}let pt=po(n&&po(Se(W,"keydown",B),Se(W,"compositionstart",Z),Se(W,"compositionend",K)),g&&po(Se(W,"click",Xe,!0),Se(W,"pointerdown",Xe,!0),Se(W,"pointerup",le,!0),Se(W,"pointercancel",le,!0),Se(W,"mousedown",Xe,!0),Se(W,"mouseup",le,!0),Se(W,"touchstart",Re,{capture:!0,passive:!0}),Se(W,"touchmove",re,{capture:!0,passive:!0}),Se(W,"touchend",it,{capture:!0,passive:!0})));return()=>{pt(),V.clear(),oe(),C.current=!1}},[u,f,n,g,v,p,o,y,R,B,L,x,A,D,h,e,N,M]);let $=uo.useMemo(()=>({onKeyDown:B,onPointerDown:X,onClick:X}),[B,X]),Q=uo.useMemo(()=>({onKeyDown:B,onPointerDown:Y,onMouseDown:Y,onClickCapture:F,onMouseDownCapture(V){F(),H(V)},onPointerDownCapture(V){F(),H(V)},onMouseUpCapture:F,onTouchEndCapture:F,onTouchMoveCapture:F}),[B,F,H,Y]);return uo.useMemo(()=>o?{reference:$,floating:Q,trigger:$}:{},[o,$,Q])}var uo,OE=a(()=>{"use strict";"use client";uo=c(P(),1);ar();Cs();zt();Ge();co();ct();an();Wr();ut();ft();Wl();vo();cn();ja()});var DE=a(()=>{"use strict"});var Ua,Qu=a(()=>{"use strict";Ht();ut();ft();Ua=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(je(99,this.componentName,t,this.componentName));o.setOpen(!0,ue(te.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ue(te.imperativeAction))}}});function LE(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),j(()=>{let u={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ee(d)&&(u.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(u.positionReference=d),n.update(u)},[l,r,d,p,n]),n.context.onOpenChange=f,n.context.nested=i,n}var FE=a(()=>{"use strict";"use client";Ce();ct()});function ef(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=q(r),{mounted:d,setMounted:p,transitionStatus:f}=or(t,!1,!1,s),u=t?!1:n;j(()=>{t&&l(!1)},[t,l]);let m=uy.useRef(d),h=uy.useRef(!1),b=yu(),v=()=>{m.current=!1,p(!1),i()};j(()=>{m.current=d,h.current&&(h.current=!1,!t&&d&&v())});let g=q(()=>{if(m.current){if(t){h.current=!0,b();return}v()}});return Io({enabled:d&&!t&&!u,open:t,ref:o,onComplete(){t||g()}}),{mounted:d,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:g}}var uy,fy=a(()=>{"use strict";"use client";uy=c(P(),1);Ge();Ce();Cx();Ia();_i()});function BE(e){return t=>t==="touch"?e.current:!0}function tf(e,t=!1){let o=Si(),n=Ii()!=null,r=Ye(()=>e(o,n)).current;return LE({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function of({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function VE(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function OW(e,t){let o=my.useRef(null);return q(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),VE(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),VE(t))})}function gy(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function hy(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function jE(e,t,o,n={}){let r=o.reason,i=r===te.triggerHover,s=t&&r===te.triggerFocus,l=!t&&(r===te.triggerPress||r===te.escapeKey),d=hy(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let f=gy(e.state,t,o.trigger,d()),u={...n.extraState,...f};s?u.instantType="focus":l?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?HE.flushSync(p):p()}function nf(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=OW(e,o),s=q(d=>{let p=o.select("open"),f=o.select("activeTriggerId");if(f===e){let u={activeTriggerElement:d,...p?n:null};o.update(u);return}if(f==null&&p&&!o.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(u)}}),l=q(d=>{i(d),d&&s(d)});return j(()=>(l(t.current),()=>l(null)),[l,t,o,e]),j(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function rf(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=my.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");j(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let f=e.select("activeTriggerId"),u=null;if(f){let m=e.context.triggerElements.getById(f);if(m)n.current=f,m!==e.state.activeTriggerElement&&(p.activeTriggerElement=m);else{for(let[h,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h;break}p.activeTriggerId===void 0&&(n.current===f?u=f:n.current=null)}}else n.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[h,b]=m.value;p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),u&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let m=ue(te.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function sf(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=ef({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return Ye(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function af(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:Fe,inactiveTriggerProps:Fe,popupProps:Fe})},[e])}function zE(e,t){j(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),j(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var my,HE,Wa,by=a(()=>{"use strict";"use client";my=c(P(),1),HE=c(er(),1);bt();Pl();Ge();Ce();ao();Au();Wr();FE();fy();ut();ft();Wa={tabIndex:-1,[Ml]:""}});var ur,UE=a(()=>{"use strict";ur=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var WE=a(()=>{"use strict"});function Jl(){return{s:FW,v:void 0,o:null,p:null}}function VW(e){return e instanceof GE?e.deref():e}function HW(e,t={}){let o=Jl(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,f=!1;function u(){l>=r&&(s=o,o=Jl(),l=0)}function m(){let h=o,{length:b}=arguments;for(let x=0,y=b;x<y;x++){let R=arguments[x];if(typeof R=="function"||typeof R=="object"&&R!==null){let w=h.o;w===null&&(h.o=w=new WeakMap);let _=w.get(R);_===void 0?(h=Jl(),w.set(R,h)):h=_}else{let w=h.p;w===null&&(h.p=w=new Map);let _=w.get(R);_===void 0?(h=Jl(),w.set(R,h),l++):h=_}}if(h.s===cf)return h.v;if(s!==null){let x=s;for(let y=0,R=b;y<R;y++){let w=arguments[y],_;if(typeof w=="function"||typeof w=="object"&&w!==null){let C=x.o;_=C!==null?C.get(w):void 0}else{let C=x.p;_=C!==null?C.get(w):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===cf){let y=h;return y.s=cf,y.v=x.v,u(),x.v}}let v=h,g=e.apply(null,arguments);if(p++,n){let x=VW(d);x!=null&&n(x,g)&&(g=x,p!==0&&p--),d=typeof g=="object"&&g!==null||typeof g=="function"?new GE(g):g}return v.s=cf,v.v=g,i&&u(),g}return m.clearCache=()=>{o=Jl(),s=null,l=0,m.resetResultsCount()},m.resultsCount=()=>p,m.resetResultsCount=()=>{p=0},m}function BW(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function jW(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function zW(e){let t=Array.isArray(e[0])?e[0]:e;return jW(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function qE(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),BW(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let f={...o,...d},{memoize:u,memoizeOptions:m=[],argsMemoize:h=HW,argsMemoizeOptions:b=[]}=f,v=$E(m),g=$E(b),x=zW(r),y=u(function(){return i++,p.apply(null,arguments)},...v),R=!0,w=h(function(){s++;let{length:C}=x,k=new Array(C);for(let T=0;T<C;T++)k[T]=x[T].apply(null,arguments);return l=y.apply(null,k),l},...g);return Object.assign(w,{resultFunc:p,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}function UW(e){let t;return{get(o){return t&&e(t.key,o)?t.value:xy},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function WW(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return xy}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:f}=p;for(let u=0;u<f;u++){let m=p[u];if(d(m.value,l))return m}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function GW(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function yy(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=$W,maxSize:r=1,resultEqualityCheck:i}=o,s=GW(n),l=0,d=r<=1?UW(s):WW(r,s);function p(){let f=d.get(arguments);if(f===xy){if(f=e.apply(null,arguments),l++,i){let u=d.findMatchingEntry(f,i);u&&(f=u.value,l!==0&&l--)}d.put(arguments,f)}return f}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var DW,LW,GE,FW,cf,xy,$E,$W,wy=a(()=>{"use strict";DW=class{constructor(e){this.value=e}deref(){return this.value}},LW=()=>typeof WeakRef>"u"?DW:WeakRef,GE=LW(),FW=0,cf=1;xy=Symbol("NOT_FOUND");$E=e=>Array.isArray(e)?e:[e];$W=(e,t)=>e===t});var YE=a(()=>{"use strict";wy()});var KE,qW,YW,xae,XE=a(()=>{"use strict";Ht();wy();YE();KE={maxSize:1,equalityCheck:Object.is},qW=qE({memoize:yy,memoizeOptions:KE}),YW=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...KE,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[u=>u,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(je(2));return(u,m,h,b)=>{let v=u.__cacheKey__;v||(v={id:i},u.__cacheKey__=v,i+=1);let g=r.get(v);if(!g){let x=l,y=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{x=[...l.slice(0,-1),()=>y[0],s];break}case 2:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}o&&(x=[...x,o]),g=qW(...x),g.selectorArgs=y,r.set(v,g)}switch(p){case 3:g.selectorArgs[2]=b;case 2:g.selectorArgs[1]=h;case 1:g.selectorArgs[0]=m;case 0:default:}switch(p){case 0:return g(u);case 1:return g(u,m);case 2:return g(u,m,h);default:return g(u,m,h,b)}}}},xae=YW()});var JE=Ze(ZE=>{"use strict";var $a=P();function KW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var XW=typeof Object.is=="function"?Object.is:KW,ZW=$a.useState,JW=$a.useEffect,QW=$a.useLayoutEffect,e$=$a.useDebugValue;function t$(e,t){var o=t(),n=ZW({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return QW(function(){r.value=o,r.getSnapshot=t,vy(r)&&i({inst:r})},[e,o,t]),JW(function(){return vy(r)&&i({inst:r}),e(function(){vy(r)&&i({inst:r})})},[e]),e$(o),o}function vy(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!XW(e,o)}catch{return!0}}function o$(e,t){return t()}var n$=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?o$:t$;ZE.useSyncExternalStore=$a.useSyncExternalStore!==void 0?$a.useSyncExternalStore:n$});var Ql=Ze((vae,QE)=>{"use strict";QE.exports=JE()});var t5=Ze(e5=>{"use strict";var lf=P(),r$=Ql();function i$(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var s$=typeof Object.is=="function"?Object.is:i$,a$=r$.useSyncExternalStore,c$=lf.useRef,l$=lf.useEffect,d$=lf.useMemo,p$=lf.useDebugValue;e5.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=c$(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=d$(function(){function d(h){if(!p){if(p=!0,f=h,h=n(h),r!==void 0&&s.hasValue){var b=s.value;if(r(b,h))return u=b}return u=h}if(b=u,s$(f,h))return b;var v=n(h);return r!==void 0&&r(b,v)?(f=h,b):(f=h,u=v)}var p=!1,f,u,m=o===void 0?null:o;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,o,n,r]);var l=a$(e,i[0],i[1]);return l$(function(){s.hasValue=!0,s.value=l},[l]),p$(l),l}});var n5=Ze((Sae,o5)=>{"use strict";o5.exports=t5()});function i5(){return Sy}function s5(e){_y.push(e)}function ed(e){let t=(o,n)=>{let r=Ye(u$).current,i;try{Sy=r;for(let s of _y)s.before(r);i=e(o,n);for(let s of _y)s.after(r);r.didInitialize=!0}finally{Sy=void 0}return i};return t.displayName=e.displayName||e.name,t}function df(e){return r5.forwardRef(ed(e))}function u$(){return{didInitialize:!1}}var r5,_y,Sy,Ga=a(()=>{"use strict";r5=c(P(),1);ao();_y=[]});function pf(e,t,o,n,r){return m$(e,t,o,n,r)}function g$(e,t,o,n,r){let i=a5.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,Ry.useSyncExternalStore)(e.subscribe,i,i)}function h$(e,t,o,n,r){let i=i5();if(!i)return g$(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function b$(e,t,o,n,r){return(0,c5.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var a5,Ry,c5,f$,m$,uf=a(()=>{"use strict";a5=c(P(),1),Ry=c(Ql(),1),c5=c(n5(),1);au();Ga();f$=Ea(19),m$=f$?h$:b$;s5({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,Ry.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var ff,Cy=a(()=>{"use strict";uf();ff=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return pf(this,t,o,n,r)}}});var Ms,pn,l5=a(()=>{"use strict";"use client";Ms=c(P(),1);Cy();uf();Ge();Ce();bt();pn=class extends ff{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){Ms.useDebugValue(t);let n=this;j(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;j(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);j(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){Ms.useDebugValue(t);let n=this,r=o!==void 0;j(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return Ms.useDebugValue(t),pf(this,this.selectors[t],o,n,r)}useContextCallback(t,o){Ms.useDebugValue(t);let n=q(o??Le);this.context[t]=n}useStateSetter(t){let o=Ms.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var mf,x$,y$,d5,p5=a(()=>{"use strict";"use client";mf=c(P(),1),x$=c(er(),1),y$=c(Ql(),1),d5=c(S(),1)});var qa=a(()=>{"use strict";WE();XE();uf();Cy();l5();p5()});var $r=a(()=>{"use strict";vo();ja();cn();Ba();qu()});var w$,Ya,ky=a(()=>{"use strict";qa();CE();$r();w$={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Ya=class extends pn{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:RE(),nested:n,triggerElements:i},w$),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&Bk(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function hf(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Ya({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Fe,inactiveTriggerProps:Fe,popupProps:Fe}}function f5(e,t){return t!==void 0&&gf(e)&&td(e)===t}function v$(e,t){return f5(e,t)?!0:t!==void 0&&gf(e)&&td(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var td,gf,u5,bf,m5=a(()=>{"use strict";bt();ky();td=e=>e.triggerIdProp??e.activeTriggerId,gf=e=>e.openProp??e.open,u5=e=>(e.popupElement?.id??e.floatingId)||void 0;bf={open:gf,mounted:e=>e.mounted,transitionStatus:e=>gf(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:td,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:u5,isTriggerActive:(e,t)=>t!==void 0&&td(e)===t,isOpenedByTrigger:(e,t)=>f5(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&td(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>v$(e,t)?u5(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function xf(e){let t=Ey.useCallback(n=>e===void 0?Le:e.subscribeStore(n),[e]),o=Ey.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,g5.useSyncExternalStore)(t,o,()=>e?.serverStore)}var Ey,g5,h5=a(()=>{"use strict";"use client";Ey=c(P(),1),g5=c(Ql(),1);bt()});var un=a(()=>{"use strict";DE();Qu();by();UE();m5();h5()});function Ty(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=Si(),i=Ii()!=null,s=Ye(()=>new Ya({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new ur,floatingId:r,syncOnly:!1,nested:i})).current;return j(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ee(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var b5=a(()=>{"use strict";"use client";ct();Pl();Ce();ao();un();Wr();ky()});function Iy(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=fr.useRef(!1),l=fr.useRef(null),d=fr.useRef(!0),p=nt();fr.useEffect(()=>{let u=e.select("domReferenceElement");if(!o)return;let m=Ve(u);function h(){let g=e.select("domReferenceElement");!e.select("open")&&Oe(g)&&g===Ut(_e(g))&&(s.current=!0,l.current=g)}function b(){d.current=!0}function v(){d.current=!1}return po(Se(m,"blur",h),Py&&Se(m,"keydown",b,!0),Py&&Se(m,"pointerdown",v,!0))},[e,o]),fr.useEffect(()=>{if(!o)return;function u(m){if(m.reason===te.triggerPress||m.reason===te.escapeKey){let h=e.select("domReferenceElement");Ee(h)&&(l.current=h,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,o,e]);let f=fr.useMemo(()=>{function u(){s.current=!1,l.current=null}return{onMouseLeave(){u()},onFocus(m){let h=m.currentTarget;if(s.current){if(l.current===h)return;u()}let b=Ke(m.nativeEvent);if(Ee(b)){if(Py&&!m.relatedTarget){if(!d.current&&!Hr(b))return}else if(!Gk(b))return}let v=ki(m.relatedTarget,e.context.triggerElements),{nativeEvent:g,currentTarget:x}=m;if(e.select("open")&&v||!n){e.setOpen(!0,ue(te.triggerFocus,g,x));return}p.start(n,()=>{s.current||e.setOpen(!0,ue(te.triggerFocus,g,x))})},onBlur(m){u();let h=m.relatedTarget,b=m.nativeEvent,v=Ee(h)&&h.hasAttribute(pr("focus-guard"))&&h.getAttribute("data-type")==="outside";p.start(0,()=>{let g=e.select("domReferenceElement"),x=Ut(_e(g));!h&&x===g||de(i.current.floatingContext?.refs.floating.current,x)||de(g,x)||v||ki(h??x,e.context.triggerElements)||e.setOpen(!1,ue(te.triggerFocus,b))})}}},[i,n,e,p]);return fr.useMemo(()=>o?{reference:f,trigger:f}:{},[o,f])}var fr,Py,x5=a(()=>{"use strict";"use client";fr=c(P(),1);ar();an();Cs();zt();co();ct();Wl();vo();ut();ft();Py=Qe.os.mac&&Qe.engine.webkit});function Ka(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&yf.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),yf.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function wf(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=yf.get(o);i&&i!==e&&Ka(i),Ka(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,yf.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Xa(e){let t=e.context.dataRef.current,o=Ye(()=>t.hoverInteractionState??Ny.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Ta(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var Ny,yf,vf=a(()=>{"use strict";"use client";lu();ao();co();$r();Ny=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new wo;restTimeout=new wo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},yf=new WeakMap});function My(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=dn(),f=Ii(),u=Xa(e),m=nt(),h=q(()=>Lu(d.current.openEvent?.type,u.interactedInside)),b=q(()=>qk(d.current.openEvent?.type)),v=q(()=>{Ka(u)});j(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,v())},[i,u,v]),Ay.useEffect(()=>v,[v]),j(()=>{if(o&&i&&u.handleCloseOptions?.blockPointerEvents&&b()&&Ee(l)&&s){let g=l,x=s,y=_e(s),R=p?.nodesRef.current.find(k=>k.id===f)?.context?.elements.floating;R&&(R.style.pointerEvents="");let w=u.pointerEventsScopeElement!==x?u.pointerEventsScopeElement:null,_=R!==x?R:null,C=u.handleCloseOptions?.getScope?.()??w??_??Dn(g,"[data-rootownerid]")??y.body;return wf(u,{scopeElement:C,referenceElement:g,floatingElement:x}),()=>{v()}}},[o,i,l,s,u,b,p,f,v]),Ay.useEffect(()=>{if(!o)return;function g(){return!!(p&&f&&ln(p.nodesRef.current,f).length>0)}function x(k){let T=Fn(n,"close",u.pointerType),I=()=>{e.setOpen(!1,ue(te.triggerHover,k)),p?.events.emit("floating.closed",k)};T?u.openChangeTimeout.start(T,I):(u.openChangeTimeout.clear(),I())}function y(k){let T=Ke(k);if(!Kx(T)){u.interactedInside=!1;return}u.interactedInside=Dn(T,"[aria-haspopup]")!=null}function R(){u.openChangeTimeout.clear(),m.clear(),p?.events.off("floating.closed",_),v()}function w(k){if(g()&&p){p.events.on("floating.closed",_);return}if(ki(k.relatedTarget,e.context.triggerElements))return;let T=d.current.floatingContext?.nodeId??r,I=k.relatedTarget;if(!(p&&T&&Ee(I)&&ln(p.nodesRef.current,T,!1).some(N=>de(N.context?.elements.floating,I)))){if(u.handler){u.handler(k);return}v(),b()&&!h()&&x(k)}}function _(k){!p||!f||g()||m.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,ue(te.triggerHover,k)),p.events.emit("floating.closed",k)})}let C=s;return po(C&&Se(C,"mouseenter",R),C&&Se(C,"mouseleave",w),C&&Se(C,"pointerdown",y,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,h,v,u,p,f,m])}var Ay,y5=a(()=>{"use strict";"use client";Ay=c(P(),1);ar();Cs();Ce();zt();Ge();co();ct();ut();ft();Wr();vo();ja();vf();Vl()});function Oy(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=_$,externalTree:p,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:m,shouldOpen:h,guardStaleOpen:b=!1}=t,{dataRef:v,events:g}=e.context,x=dn(p),y=Xa(e),R=Ai.useRef(!1),w=Je(r),_=Je(n),C=Je(s),k=Je(o),T=Je(h),I=Je(m),O=q(()=>Lu(v.current.openEvent?.type,y.interactedInside)),N=q(()=>T.current?.()!==!1),U=q((A,D,X)=>{let B=e.context.triggerElements;if(B.hasElement(D))return!A||!de(A,D);if(!Ee(X))return!1;let F=X;return B.hasMatchingElement(H=>de(H,F))&&(!A||!de(A,F))}),M=q(()=>{if(!y.handler)return;_e(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),L=q(()=>{Ka(y)});return f&&(y.handleCloseOptions=r?.__options),Ai.useEffect(()=>M,[M]),Ai.useEffect(()=>{if(!o)return;function A(D){D.open?R.current=!1:(R.current=D.reason===te.triggerHover,M(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return g.on("openchange",A),()=>{g.off("openchange",A)}},[o,g,y,M]),Ai.useEffect(()=>{if(!o)return;function A(Y,$=!0){let Q=Fn(_.current,"close",y.pointerType);Q?y.openChangeTimeout.start(Q,()=>{e.setOpen(!1,ue(te.triggerHover,Y)),x?.events.emit("floating.closed",Y)}):$&&(y.openChangeTimeout.clear(),e.setOpen(!1,ue(te.triggerHover,Y)),x?.events.emit("floating.closed",Y))}let D=d.current??(f?e.select("domReferenceElement"):null);if(!Ee(D))return;function X(Y){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!$o(y.pointerType))return;let $=Xx(C.current),Q=Fn(_.current,"open",y.pointerType),V=Ke(Y),W=Y.currentTarget??null,Z=e.select("domReferenceElement"),K=W;if(Ee(V)&&!e.context.triggerElements.hasElement(V)){for(let ae of e.context.triggerElements.elements())if(de(ae,V)){K=ae;break}}Ee(W)&&Ee(Z)&&!e.context.triggerElements.hasElement(W)&&de(W,Z)&&(K=Z);let me=K==null?!1:U(Z,K,V),oe=e.select("open"),be=I.current?.()??e.select("transitionStatus")==="ending",ve=!oe&&be&&R.current,ce=!me&&Ee(K)&&Ee(Z)&&de(Z,K)&&ve,xe=$>0&&!Q,ee=me&&(oe||ve)||ce,ge=!oe||me;if(ee){N()&&e.setOpen(!0,ue(te.triggerHover,Y,K));return}xe||(Q?y.openChangeTimeout.start(Q,()=>{ge&&N()&&e.setOpen(!0,ue(te.triggerHover,Y,K))}):ge&&N()&&e.setOpen(!0,ue(te.triggerHover,Y,K)))}function B(Y){if(O()){L();return}M();let $=e.select("domReferenceElement"),Q=_e($);y.restTimeout.clear(),y.restTimeoutPending=!1;let V=v.current.floatingContext??u?.();if(ki(Y.relatedTarget,e.context.triggerElements))return;if(w.current&&V){e.select("open")||y.openChangeTimeout.clear();let Z=d.current;y.handler=w.current({...V,tree:x,x:Y.clientX,y:Y.clientY,onClose(){L(),M(),k.current&&!O()&&Z===e.select("domReferenceElement")&&A(Y,!0)}}),Q.addEventListener("mousemove",y.handler),y.handler(Y);return}(y.pointerType==="touch"?!de(e.select("floatingElement"),Y.relatedTarget):!0)&&A(Y)}function F(Y){de(D,Y.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let H=b?Se(D,"mouseout",F):void 0;return l?po(Se(D,"mousemove",X,{once:!0}),Se(D,"mouseenter",X),Se(D,"mouseleave",B),H):po(Se(D,"mouseenter",X),Se(D,"mouseleave",B),H)},[M,L,v,_,e,o,w,y,f,U,O,i,l,C,d,x,k,u,I,N,b]),Ai.useMemo(()=>{if(!o)return;function A(D){y.pointerType=D.pointerType}return{onPointerDown:A,onPointerEnter:A,onMouseMove(D){let{nativeEvent:X}=D,B=D.currentTarget,F=e.select("domReferenceElement"),H=e.select("open"),Y=U(F,B,D.target);if(i&&!$o(y.pointerType))return;if(H&&Y&&y.handleCloseOptions?.blockPointerEvents){let V=e.select("floatingElement");if(V){let W=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;wf(y,{scopeElement:W,referenceElement:B,floatingElement:V})}}let $=Xx(C.current);if(H&&!Y||$===0||!Y&&y.restTimeoutPending&&D.movementX**2+D.movementY**2<2)return;y.restTimeout.clear();function Q(){if(y.restTimeoutPending=!1,O())return;let V=e.select("open");!y.blockMouseMove&&(!V||Y)&&N()&&e.setOpen(!0,ue(te.triggerHover,X,B))}y.pointerType==="touch"?w5.flushSync(()=>{Q()}):Y&&H?Q():(y.restTimeoutPending=!0,y.restTimeout.start($,Q))}}},[o,y,O,U,i,e,C,N])}var Ai,w5,_$,v5=a(()=>{"use strict";"use client";Ai=c(P(),1),w5=c(er(),1);ar();Cs();zt();Ge();Ci();ct();ut();ft();Wr();vo();cn();vf();Vl();_$={current:null}});function _5(e){return Qe.engine.webkit&&e.movementX===0&&e.movementY===0}function Sf(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function _f(e,t){return Sf(t,e===Ux||e===Nu,e===Ol||e===Dl)}function Dy(e,t,o){return Sf(t,e===Nu,o?e===Ol:e===Dl)||e==="Enter"||e===" "||e===""}function S$(e,t,o){return Sf(t,o?e===Ol:e===Dl,e===Nu)}function R$(e,t,o,n){let r=o?e===Dl:e===Ol,i=e===Ux;return t==="both"||t==="horizontal"&&n?e==="Escape":Sf(t,r,i)}function Ly(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:m="auto",focusItemOnHover:h=!0,openOnArrowKeyDown:b=!0,disabledIndices:v=void 0,orientation:g="vertical",triggerOrientation:x=g,parentOrientation:y,id:R,resetOnPointerLeave:w=!0,externalTree:_,nestedReturnFocusRef:C,grid:k}=t,T=k!=null,I=e.useState("open"),O=e.useState("floatingElement"),N=e.useState("domReferenceElement"),U=e.context.dataRef,M=Rs(O),L=Fl(N),A=Je(M),D=Ii(),X=dn(_),B=oo.useRef(m),F=oo.useRef(s??-1),H=oo.useRef(null),Y=oo.useRef(!0),$=q(z=>{r(F.current===-1?null:F.current,z)}),Q=oo.useRef(!!O),V=oo.useRef(I),W=oo.useRef(!1),Z=oo.useRef(!1),K=oo.useRef(null),me=Je(v),oe=Je(I),be=Je(s),ve=Je(w),ce=yo(),xe=yo(),ee=q(()=>{ce.cancel();function z(pe){u||(K.current=za(pe,{sync:W.current,preventScroll:!0}))}let J=o.current[F.current],Te=Z.current;J&&z(J),(W.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[F.current]||J;if(!pe)return;J||z(pe),Ae&&(Te||!Y.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});j(()=>{U.current.orientation=g},[U,g]),j(()=>{I||(H.current=null),(!I||m!=="auto")&&(B.current=m)},[I,m]),j(()=>{i&&(I&&O?(F.current=s??-1,B.current&&s!=null&&(Z.current=!0,$())):Q.current&&(F.current=-1,$()))},[i,I,O,s,$]),j(()=>{if(i){if(!I){W.current=!1;return}if(O)if(n==null){if(W.current=!1,be.current!=null)return;if(Q.current&&(F.current=-1,ee()),(!V.current||!Q.current)&&B.current&&(H.current!=null||B.current===!0&&H.current==null)){let z=0,J=()=>{o.current[0]==null?(z<2&&(z?ie=>xe.request(ie):queueMicrotask)(J),z+=1):(F.current=H.current==null||Dy(H.current,x,f)||p?ks(o):Ha(o),H.current=null,$())};J()}}else zr(o.current,n)||(F.current=n,ee(),Z.current=!1)}},[i,I,O,n,be,p,o,x,f,$,ee,xe]),j(()=>{if(!i||O||!X||u||!Q.current)return;let z=X.nodesRef.current,J=z.find(pe=>pe.id===D)?.context?.elements.floating,Te=Ut(_e(N??J??null)),ie=z.some(pe=>pe.context&&de(pe.context.elements.floating,Te));J&&!ie&&Y.current&&J.focus({preventScroll:!0})},[i,O,N,X,D,u]),j(()=>{V.current=I,Q.current=!!O});let ge=n!=null,ae=q(z=>{if(!oe.current)return;let J=o.current.indexOf(z.currentTarget);J!==-1&&(F.current!==J||n!==J)&&(F.current=J,$(z))}),Re=q(()=>y??X?.nodesRef.current.find(z=>z.id===D)?.context?.dataRef?.current.orientation),Xe=q(()=>ks(o,me.current)),le=q(z=>{if(Y.current=!1,W.current=!0,z.which===229||!oe.current&&z.currentTarget===A.current)return;if(p&&R$(z.key,g,f,T)){_f(z.key,Re())||Mo(z),e.setOpen(!1,ue(te.listNavigation,z.nativeEvent));let pe=C?.current??N;Oe(pe)&&pe.focus();return}n!=null&&n!==F.current&&!zr(o.current,n)&&(F.current=n);let J=F.current,Te=ks(o,v),ie=Ha(o,v);if(L||(z.key==="Home"&&(Mo(z),F.current=Te,$(z)),z.key==="End"&&(Mo(z),F.current=ie,$(z))),k!=null){let pe=k(z,F.current,o,g,d,f,v,Te,ie);if(pe!=null&&pe!==F.current&&(F.current=pe,$(z)),g==="both")return}if(_f(z.key,g)){Mo(z);let pe=Ut(z.currentTarget.ownerDocument);if(I&&!u&&de(z.currentTarget,pe)&&!o.current.some(tt=>tt!=null&&de(tt,pe))){F.current=Dy(z.key,g,f)?Te:ie,$(z),n===F.current&&ee();return}let{index:Pt,wrapped:ht}=rE(o.current,J,{decrement:!Dy(z.key,g,f),loopFocus:d,allowEscape:l,disabledIndices:v,minIndex:Te,maxIndex:ie});ht&&(W.current=!1),F.current=Pt,$(z)}}),Ae=oo.useMemo(()=>({onFocus(J){W.current=!0,ae(J)},onClick({currentTarget:J}){u||J.focus({preventScroll:!0})},onMouseMove(J){_5(J)||(W.current=!0,Z.current=!1,h&&ae(J))},onPointerLeave(J){if(!oe.current||!Y.current||J.pointerType==="touch")return;W.current=!0;let Te=J.relatedTarget;if(!(!h||o.current.includes(Te))&&ve.current&&(K.current?.(),K.current=null,F.current=-1,$(J),!u)){let ie=A.current,pe=Ut(_e(ie));ie&&de(ie,pe)&&ie.focus({preventScroll:!0})}}}),[ae,oe,A,h,o,$,ve,u]),re=oo.useMemo(()=>u&&I&&ge&&{"aria-activedescendant":`${R}-${n}`},[u,I,ge,R,n]),Ie=oo.useMemo(()=>({...L?{}:re,onKeyDown(z){if(z.key==="Tab"&&z.shiftKey&&I&&!u){let J=Ke(z.nativeEvent);if(J&&!de(A.current,J))return;Mo(z);let Te=ue(te.focusOut,z.nativeEvent);e.setOpen(!1,Te);let ie=C?.current??N;!Te.isCanceled&&Oe(ie)&&ie.focus();return}le(z)},onPointerMove(z){_5(z)||(Y.current=!0)}}),[re,le,A,L,e,I,u,N,C]),it=oo.useMemo(()=>{function z(ie){e.setOpen(!0,ue(te.listNavigation,ie.nativeEvent,ie.currentTarget))}function J(ie){m==="auto"&&cr(ie.nativeEvent)&&(B.current=!u)}function Te(ie){B.current=m,m==="auto"&&Oa(ie.nativeEvent)&&(B.current=!0)}return{onKeyDown(ie){let pe=e.select("open");Y.current=!1;let Pt=ie.key.startsWith("Arrow"),ht=S$(ie.key,Re(),f),tt=_f(ie.key,pe?g:x),Vt=(p?ht:tt)||ie.key==="Enter"||ie.key.trim()==="";if(u&&pe&&(!p||Hr(ie.currentTarget)))return le(ie);if(!(!pe&&!b&&Pt)){if(Vt){let jo=_f(ie.key,Re());H.current=p&&jo?null:ie.key}if(p){ht&&(Mo(ie),pe?(F.current=Xe(),$(ie),u&&A.current?.focus()):z(ie));return}tt&&(be.current!=null&&(F.current=be.current),Mo(ie),!pe&&b?z(ie):le(ie),pe&&$(ie))}},onFocus(ie){ie.target===ie.currentTarget&&e.select("open")&&!u&&(F.current=-1,$(ie))},onPointerDown:Te,onPointerEnter:Te,onMouseDown:J,onClick:J}},[le,m,Xe,p,$,e,b,g,x,Re,f,be,u,A]),pt=oo.useMemo(()=>({...re,...it}),[re,it]);return oo.useMemo(()=>i?{reference:pt,floating:Ie,item:Ae,trigger:it}:{},[i,pt,Ie,it,Ae])}var oo,S5=a(()=>{"use strict";"use client";oo=c(P(),1);tr();Ce();zt();Ge();Ci();an();ct();ut();ft();Wr();Ba();Au();vo();iy();cn()});function Fy(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:f=null}=t,u=q(l),m=e.useState("open"),h=nt(),b=Os.useRef(""),v=Os.useRef(f??r??-1),g=Os.useRef(null),x=q(w=>{function _(L){return n?.current[L]}function C(L){let A=_(L);return A&&!Es(A)||A?.matches(":disabled")?!1:s==null||!Ur(rn,L,s)}function k(L,A,D=0){if(L.length===0)return-1;let X=(D%L.length+L.length)%L.length,B=A.toLowerCase();for(let F=0;F<L.length;F+=1){let H=(X+F)%L.length;if(!(!L[H]?.toLowerCase().startsWith(B)||!C(H)))return H}return-1}let T=o.current;if(b.current.length>0&&w.key===" "&&(Mo(w),u?.(!0)),b.current.length>0&&b.current[0]!==" "&&k(T,b.current)===-1&&w.key!==" "&&u?.(!1),T==null||w.key.length!==1||w.ctrlKey||w.metaKey||w.altKey)return;m&&w.key!==" "&&(Mo(w),u?.(!0));let I=b.current==="";I&&(v.current=f??r??-1),T.every((L,A)=>L&&C(A)?L[0]?.toLowerCase()!==L[1]?.toLowerCase():!0)&&b.current===w.key&&(b.current="",v.current=g.current),b.current+=w.key,h.start(p,()=>{b.current="",v.current=g.current,u?.(!1)});let U=((I?f??r??-1:v.current)??0)+1,M=k(T,b.current,U);M!==-1?(i?.(M,w),g.current=M):w.key!==" "&&(b.current="",u?.(!1))}),y=q(w=>{let _=w.relatedTarget,C=e.select("domReferenceElement"),k=e.select("floatingElement");de(C,_)||de(k,_)||(h.clear(),b.current="",v.current=g.current,u?.(!1))});j(()=>{!m&&f!==null||(h.clear(),g.current=null,b.current!==""&&(b.current="",u?.(!1)))},[m,f,h,u]);let R=Os.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return Os.useMemo(()=>d?{reference:R,floating:R}:{},[d,R])}var Os,R5=a(()=>{"use strict";"use client";Os=c(P(),1);Ce();Ge();co();bt();Ba();vo();cn()});function Rf(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function Cf(e,t,o,n,r,i,s,l,d,p){let f=!1;return Rf(e,t,o,n,r,i)&&(f=!f),Rf(e,t,r,i,s,l)&&(f=!f),Rf(e,t,s,l,d,p)&&(f=!f),Rf(e,t,d,p,o,n)&&(f=!f),f}function k$(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function kf(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function Vy(e={}){let{blockPointerEvents:t=!1}=e,o=new wo,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:f})=>{let u=s?.split("-")[0],m=!1,h=null,b=null,v=typeof performance<"u"?performance.now():0;function g(y,R){let w=performance.now(),_=w-v;if(h===null||b===null||_===0)return h=y,b=R,v=w,!1;let C=y-h,k=R-b,T=C*C+k*k,I=_*_*C$;return h=y,b=R,v=w,T<I}function x(){o.clear(),d()}return function(R){o.clear();let w=l.domReference,_=l.floating;if(!w||!_||u==null||r==null||i==null)return;let{clientX:C,clientY:k}=R,T=Ke(R),I=R.type==="mouseleave",O=de(_,T),N=de(w,T);if(O&&(m=!0,!I))return;if(N&&(m=!1,!I)){m=!0;return}if(I&&Ee(R.relatedTarget)&&de(_,R.relatedTarget))return;function U(){return!!(f&&ln(f.nodesRef.current,p).length>0)}function M(){U()||x()}if(U())return;let L=w.getBoundingClientRect(),A=_.getBoundingClientRect(),D=r>A.right-A.width/2,X=i>A.bottom-A.height/2,B=A.width>L.width,F=A.height>L.height,H=(B?L:A).left,Y=(B?L:A).right,$=(F?L:A).top,Q=(F?L:A).bottom;if(u==="top"&&i>=L.bottom-1||u==="bottom"&&i<=L.top+1||u==="left"&&r>=L.right-1||u==="right"&&r<=L.left+1){M();return}let V=!1;switch(u){case"top":V=kf(C,k,H,L.top+1,Y,A.bottom-1);break;case"bottom":V=kf(C,k,H,A.top+1,Y,L.bottom-1);break;case"left":V=kf(C,k,A.right-1,Q,L.left+1,$);break;case"right":V=kf(C,k,L.right-1,Q,A.left+1,$);break;default:}if(V)return;if(m&&!k$(C,k,L)){M();return}if(!I&&g(C,k)){M();return}let W=!1;switch(u){case"top":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i+st+1,be=D||B?A.bottom-st:A.top,ve=D?B?A.bottom-st:A.top:A.bottom-st;W=Cf(C,k,K,oe,me,oe,A.left,be,A.right,ve);break}case"bottom":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i-st,be=D||B?A.top+st:A.bottom,ve=D?B?A.top+st:A.bottom:A.top+st;W=Cf(C,k,K,oe,me,oe,A.left,be,A.right,ve);break}case"left":{let Z=F?st/2:st*4,K=F||X?i+Z:i-Z,me=F?i-Z:X?i+Z:i-Z,oe=r+st+1,be=X||F?A.right-st:A.left,ve=X?F?A.right-st:A.left:A.right-st;W=Cf(C,k,be,A.top,ve,A.bottom,oe,K,oe,me);break}case"right":{let Z=F?st/2:st*4,K=F||X?i+Z:i-Z,me=F?i-Z:X?i+Z:i-Z,oe=r-st,be=X||F?A.left+st:A.right,ve=X?F?A.left+st:A.right:A.left+st;W=Cf(C,k,oe,K,oe,me,be,A.top,ve,A.bottom);break}default:}W?m||o.start(40,M):M()}};return n.__options={...e,blockPointerEvents:t},n}var C5,C$,st,k5=a(()=>{"use strict";ct();co();vo();ja();C5=.1,C$=C5*C5,st=.5});function E5(e,t,o){let{reference:n,floating:r}=e,i=Oo(t),s=zl(t),l=jl(s),d=eo(t),p=i==="y",f=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,m=n[l]/2-r[l]/2,h;switch(d){case"top":h={x:f,y:n.y-r.height};break;case"bottom":h={x:f,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:u};break;case"left":h={x:n.x-r.width,y:u};break;default:h={x:n.x,y:n.y}}let b=Go(t);return b&&(h[s]+=m*(b==="end"?1:-1)*(o&&p?-1:1)),h}async function T5(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:m=!1,padding:h=0}=dr(t,e),b=Uu(h),g=l[m?u==="floating"?"reference":"floating":u],x=Br(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(g)))==null||o?g:g.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:f,strategy:d})),y=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,R=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),w=await(i.isElement==null?void 0:i.isElement(R))&&await(i.getScale==null?void 0:i.getScale(R))||{x:1,y:1},_=Br(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:R,strategy:d}):y);return{top:(x.top-_.top+b.top)/w.y,bottom:(_.bottom-x.bottom+b.bottom)/w.y,left:(x.left-_.left+b.left)/w.x,right:(_.right-x.right+b.right)/w.x}}async function T$(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=eo(o),l=Go(o),d=Oo(o)==="y",p=N5.has(s)?-1:1,f=i&&d?-1:1,u=dr(t,e),{mainAxis:m,crossAxis:h,alignmentAxis:b}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return l&&typeof b=="number"&&(h=l==="end"?b*-1:b),d?{x:h*f,y:m*p}:{x:m*p,y:h*f}}var E$,P5,I5,N5,A5,M5,O5,D5,L5=a(()=>{"use strict";jr();jr();E$=50,P5=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:T5},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=E5(p,n,d),m=n,h=0,b={};for(let v=0;v<i.length;v++){let g=i[v];if(!g)continue;let{name:x,fn:y}=g,{x:R,y:w,data:_,reset:C}=await y({x:f,y:u,initialPlacement:n,placement:m,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});f=R??f,u=w??u,b[x]={...b[x],..._},C&&h<E$&&(h++,typeof C=="object"&&(C.placement&&(m=C.placement),C.rects&&(p=C.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):C.rects),{x:f,y:u}=E5(p,m,d)),v=-1)}return{x:f,y:u,placement:m,strategy:r,middlewareData:b}},I5=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:m,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:v=!0,...g}=dr(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let x=eo(r),y=Oo(l),R=eo(l)===l,w=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=m||(R||!v?[Hl(l)]:oE(l)),C=b!=="none";!m&&C&&_.push(...nE(l,v,b,w));let k=[l,..._],T=await d.detectOverflow(t,g),I=[],O=((n=i.flip)==null?void 0:n.overflows)||[];if(f&&I.push(T[x]),u){let L=tE(r,s,w);I.push(T[L[0]],T[L[1]])}if(O=[...O,{placement:r,overflows:I}],!I.every(L=>L<=0)){var N,U;let L=(((N=i.flip)==null?void 0:N.index)||0)+1,A=k[L];if(A&&(!(u==="alignment"?y!==Oo(A):!1)||O.every(B=>Oo(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:L,overflows:O},reset:{placement:A}};let D=(U=O.filter(X=>X.overflows[0]<=0).sort((X,B)=>X.overflows[1]-B.overflows[1])[0])==null?void 0:U.placement;if(!D)switch(h){case"bestFit":{var M;let X=(M=O.filter(B=>{if(C){let F=Oo(B.placement);return F===y||F==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(F=>F>0).reduce((F,H)=>F+H,0)]).sort((B,F)=>B[1]-F[1])[0])==null?void 0:M[0];X&&(D=X);break}case"initialPlacement":D=l;break}if(r!==D)return{reset:{placement:D}}}return{}}}},N5=new Set(["left","top"]);A5=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await T$(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},M5=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:y=>{let{x:R,y:w}=y;return{x:R,y:w}}},...p}=dr(e,t),f={x:o,y:n},u=await i.detectOverflow(t,p),m=Oo(r),h=zu(m),b=f[h],v=f[m],g=(y,R)=>ju(R+u[y==="y"?"top":"left"],R,R-u[y==="y"?"bottom":"right"]);s&&(b=g(h,b)),l&&(v=g(m,v));let x=d.fn({...t,[h]:b,[m]:v});return{...x,data:{x:x.x-o,y:x.y-n,enabled:{[h]:s,[m]:l}}}}}},O5=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:f=!0,crossAxis:u=!0}=dr(e,t),m={x:r,y:i},h=Oo(s),b=zu(h),v=m[b],g=m[h],x=dr(p,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(o=x.mainAxis)!=null?o:0,crossAxis:(n=x.crossAxis)!=null?n:0};if(f){let _=b==="y"?"height":"width",C=l.reference[b]-l.floating[_]+y.mainAxis,k=l.reference[b]+l.reference[_]-y.mainAxis;v<C?v=C:v>k&&(v=k)}if(u){var R,w;let _=b==="y"?"width":"height",C=N5.has(eo(s)),k=l.reference[h]-l.floating[_]+(C&&((R=d.offset)==null?void 0:R[h])||0)+(C?0:y.crossAxis),T=l.reference[h]+l.reference[_]+(C?0:((w=d.offset)==null?void 0:w[h])||0)-(C?y.crossAxis:0);g<k?g=k:g>T&&(g=T)}return{[b]:v,[h]:g}}}},D5=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=dr(e,t),d=await r.detectOverflow(t,l),p=eo(o),f=Go(o),u=Oo(o)==="y",{width:m,height:h}=n.floating,b,v;p==="top"||p==="bottom"?(b=p,v=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=p,b=f==="end"?"top":"bottom");let g=h-d.top-d.bottom,x=m-d.left-d.right,y=Ei(h-d[b],g),R=Ei(m-d[v],x),w=t.middlewareData.shift,_=!w,C=y,k=R;w!=null&&w.enabled.x&&(k=x),w!=null&&w.enabled.y&&(C=g),_&&!f&&(u?k=m-2*Vn(d.left,d.right):C=h-2*Vn(d.top,d.bottom)),await s({...t,availableWidth:k,availableHeight:C});let T=await r.getDimensions(i.floating);return m!==T.width||h!==T.height?{reset:{rects:!0}}:{}}}}});function H5(e){let t=jt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=Ti(o)!==i||Ti(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function By(e){return Ee(e)?e:e.contextElement}function Za(e){let t=By(e);if(!Oe(t))return lr(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=H5(t),s=(i?Ti(o.width):o.width)/n,l=(i?Ti(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function B5(e){let t=Ve(e);return!Ru()||!t.visualViewport?P$:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function I$(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Ve(e)}function Ds(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=By(e),s=lr(1);t&&(n?Ee(n)&&(s=Za(n)):s=Za(e));let l=I$(i,o,n)?B5(i):lr(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&n){let m=Ve(i),h=Ee(n)?Ve(n):n,b=m,v=Cu(b);for(;v&&h!==b;){let g=Za(v),x=v.getBoundingClientRect(),y=jt(v),R=x.left+(v.clientLeft+parseFloat(y.paddingLeft))*g.x,w=x.top+(v.clientTop+parseFloat(y.paddingTop))*g.y;d*=g.x,p*=g.y,f*=g.x,u*=g.y,d+=R,p+=w,b=Ve(v),v=Cu(b)}}return Br({width:f,height:u,x:d,y:p})}function Ef(e,t){let o=Nl(e).scrollLeft;return t?t.left+o:Ds(ir(e)).left+o}function j5(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-Ef(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function N$(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=ir(n),l=t?Il(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=lr(1),f=lr(0),u=Oe(n);if((u||!i)&&((Nt(n)!=="body"||vs(s))&&(d=Nl(n)),u)){let h=Ds(n);p=Za(n),f.x=h.x+n.clientLeft,f.y=h.y+n.clientTop}let m=s&&!u&&!i?j5(s,d):lr(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+f.x+m.x,y:o.y*p.y-d.scrollTop*p.y+f.y+m.y}}function A$(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function M$(e){let t=Nl(e),o=e.ownerDocument.body,n=Vn(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=Vn(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+Ef(e),s=-t.scrollTop;return jt(o).direction==="rtl"&&(i+=Vn(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function D$(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Ve(e),i=ir(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,f=0;if(s){let m=!Ru()||t==="fixed";n?m||(p=-s.offsetLeft,f=-s.offsetTop):(l=s.width,d=s.height,m&&(p=s.offsetLeft,f=s.offsetTop))}if(Ef(i)<=0){let m=i.ownerDocument,h=m.body,b=getComputedStyle(h),v=m.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,g=Math.abs(i.clientWidth-h.clientWidth-v),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?g/2:g;x<=O$&&(l-=x)}return{width:l,height:d,x:p,y:f}}function L$(e,t){let o=Ds(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=Za(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function F5(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=D$(e,o,t);else if(t==="document")n=M$(ir(e));else if(Ee(t))n=L$(t,o);else{let r=B5(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Br(n)}function F$(e,t){let o=t.get(e);if(o)return o;let n=Ri(e,[],!1).filter(l=>Ee(l)&&Nt(l)!=="body"),r=null,i=jt(e).position==="fixed",s=i?rr(e):e;for(;Ee(s)&&!sr(s);){let l=jt(s),d=Su(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(u=>u!==s):r=l,s=rr(s)}return t.set(e,n),n}function V$(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Il(t)?[]:F$(t,this._c):[].concat(o),n],l=F5(t,s[0],r),d=l.top,p=l.right,f=l.bottom,u=l.left;for(let m=1;m<s.length;m++){let h=F5(t,s[m],r);d=Vn(h.top,d),p=Ei(h.right,p),f=Ei(h.bottom,f),u=Vn(h.left,u)}return{width:p-u,height:f-d,x:u,y:d}}function H$(e){let{width:t,height:o}=H5(e);return{width:t,height:o}}function B$(e,t,o){let n=Oe(t),r=ir(t),i=o==="fixed",s=Ds(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=lr(0);if((n||!i)&&((Nt(t)!=="body"||vs(r))&&(l=Nl(t)),n)){let m=Ds(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!n&&r&&(d.x=Ef(r));let p=r&&!n&&!i?j5(r,l):lr(0),f=s.left+l.scrollLeft-d.x-p.x,u=s.top+l.scrollTop-d.y-p.y;return{x:f,y:u,width:s.width,height:s.height}}function Hy(e){return jt(e).position==="static"}function V5(e,t){if(!Oe(e)||jt(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return ir(e)===o&&(o=o.ownerDocument.body),o}function z5(e,t){let o=Ve(e);if(Il(e))return o;if(!Oe(e)){let r=rr(e);for(;r&&!sr(r);){if(Ee(r)&&!Hy(r))return r;r=rr(r)}return o}let n=V5(e,t);for(;n&&uk(n)&&Hy(n);)n=V5(n,t);return n&&sr(n)&&Hy(n)&&!Su(n)?o:n||fk(e)||o}function z$(e){return jt(e).direction==="rtl"}function U5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function U$(e,t,o){let n=null,r,i=ir(e);function s(){var f;clearTimeout(r),(f=n)==null||f.disconnect(),n=null}function l(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let m=e.getBoundingClientRect(),{left:h,top:b,width:v,height:g}=m;if(f||t(),!v||!g)return;let x=Bl(b),y=Bl(i.clientWidth-(h+v)),R=Bl(i.clientHeight-(b+g)),w=Bl(h),C={rootMargin:-x+"px "+-y+"px "+-R+"px "+-w+"px",threshold:Vn(0,Ei(1,u))||1},k=!0;function T(I){let O=I[0].intersectionRatio;if(!U5(m,e.getBoundingClientRect()))return l();if(O!==u){if(!k)return l();O?l(!1,O):r=setTimeout(()=>{l(!1,1e-7)},1e3)}k=!1}try{n=new IntersectionObserver(T,{...C,root:i.ownerDocument})}catch{n=new IntersectionObserver(T,C)}n.observe(e)}let d=Ve(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function nd(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=By(e),f=r||i?[...p?Ri(p):[],...t?Ri(t):[]]:[];f.forEach(x=>{r&&x.addEventListener("scroll",o),i&&x.addEventListener("resize",o)});let u=p&&l?U$(p,o,i):null,m=-1,h=null;s&&(h=new ResizeObserver(x=>{let[y]=x;y&&y.target===p&&h&&t&&(h.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var R;(R=h)==null||R.observe(t)})),o()}),p&&!d&&h.observe(p),t&&h.observe(t));let b,v=d?Ds(e):null;d&&g();function g(){let x=Ds(e);v&&!U5(v,x)&&o(),v=x,b=requestAnimationFrame(g)}return o(),()=>{var x;f.forEach(y=>{r&&y.removeEventListener("scroll",o),i&&y.removeEventListener("resize",o)}),u?.(),(x=h)==null||x.disconnect(),h=null,d&&cancelAnimationFrame(b)}}var P$,O$,j$,od,W5,$5,G5,q5,Y5,Tf,jy=a(()=>{"use strict";L5();jr();ct();P$=lr(0);O$=25;j$=async function(e){let t=this.getOffsetParent||z5,o=this.getDimensions,n=await o(e.floating);return{reference:B$(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};od={convertOffsetParentRelativeRectToViewportRelativeRect:N$,getDocumentElement:ir,getClippingRect:V$,getOffsetParent:z5,getElementRects:j$,getClientRects:A$,getDimensions:H$,getScale:Za,isElement:Ee,isRTL:z$};W5=A5,$5=M5,G5=I5,q5=D5,Y5=O5,Tf=(e,t,o)=>{let n=new Map,r=o??{},i={...od,...r.platform,_c:n};return P5(e,t,{...r,platform:i})}});function If(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!If(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!If(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function J5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function K5(e,t){let o=J5(e);return Math.round(t*o)/o}function zy(e){let t=Ot.useRef(e);return Pf(()=>{t.current=e}),t}function Q5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[f,u]=Ot.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[m,h]=Ot.useState(n);If(m,n)||h(n);let[b,v]=Ot.useState(null),[g,x]=Ot.useState(null),y=Ot.useCallback(B=>{B!==C.current&&(C.current=B,v(B))},[]),R=Ot.useCallback(B=>{B!==k.current&&(k.current=B,x(B))},[]),w=i||b,_=s||g,C=Ot.useRef(null),k=Ot.useRef(null),T=Ot.useRef(f),I=d!=null,O=zy(d),N=zy(r),U=zy(p),M=Ot.useCallback(()=>{if(!C.current||!k.current)return;let B={placement:t,strategy:o,middleware:m};N.current&&(B.platform=N.current),Tf(C.current,k.current,B).then(F=>{let H={...F,isPositioned:U.current!==!1};L.current&&!If(T.current,H)&&(T.current=H,Z5.flushSync(()=>{u(H)}))})},[m,t,o,N,U]);Pf(()=>{p===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[p]);let L=Ot.useRef(!1);Pf(()=>(L.current=!0,()=>{L.current=!1}),[]),Pf(()=>{if(w&&(C.current=w),_&&(k.current=_),w&&_){if(O.current)return O.current(w,_,M);M()}},[w,_,M,O,I]);let A=Ot.useMemo(()=>({reference:C,floating:k,setReference:y,setFloating:R}),[y,R]),D=Ot.useMemo(()=>({reference:w,floating:_}),[w,_]),X=Ot.useMemo(()=>{let B={position:o,left:0,top:0};if(!D.floating)return B;let F=K5(D.floating,f.x),H=K5(D.floating,f.y);return l?{...B,transform:"translate("+F+"px, "+H+"px)",...J5(D.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:F,top:H}},[o,l,D.floating,f.x,f.y]);return Ot.useMemo(()=>({...f,update:M,refs:A,elements:D,floatingStyles:X}),[f,M,A,D,X])}var Ot,X5,Z5,$$,G$,Pf,Uy,Wy,$y,Gy,qy,Yy=a(()=>{"use strict";jy();jy();Ot=c(P(),1),X5=c(P(),1),Z5=c(er(),1),$$=typeof document<"u",G$=function(){},Pf=$$?X5.useLayoutEffect:G$;Uy=(e,t)=>{let o=W5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Wy=(e,t)=>{let o=$5(e);return{name:o.name,fn:o.fn,options:[e,t]}},$y=(e,t)=>({fn:Y5(e).fn,options:[e,t]}),Gy=(e,t)=>{let o=G5(e);return{name:o.name,fn:o.fn,options:[e,t]}},qy=(e,t)=>{let o=q5(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var qo=a(()=>{"use strict";Xk();IE();Ju();NE();ME();OE();b5();x5();y5();v5();S5();R5();k5();Yy()});function e2({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,f]=Ky.useState(0),[u,m]=Ky.useState(0),h=p===0,b=As(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let g=Ke(v);if(h&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===g||y===g||de(g,l)&&!g?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:h});return Iu(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(v,g)=>{!e.select("open")&&!e.select("mounted")||(f(v),m(g))}),j(()=>{!n&&!r&&(f(0),m(0))},[n,r]),j(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,u+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,u,t]),af(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:u}),null}var Ky,t2=a(()=>{"use strict";"use client";Ky=c(P(),1);Ce();jx();qo();$r();un()});function Gt(e){let t=Nf.useContext(Xy);if(!e&&t===void 0)throw new Error(je(27));return t}var Nf,Xy,mr=a(()=>{"use strict";"use client";Ht();Nf=c(P(),1),Xy=Nf.createContext(void 0)});var Ja,Zy=a(()=>{"use strict";qa();Ja=class extends pn{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function n2(){let e=new ur;return new Ja(Object.freeze(r2(void 0,e)),Object.freeze(i2(e)),o2)}function r2(e,t,o,n=!1){return{...hf(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function i2(e){return{popupRef:Af.createRef(),backdropRef:Af.createRef(),internalBackdropRef:Af.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Af,o2,Mf,Jy=a(()=>{"use strict";Af=c(P(),1);qa();Zy();un();o2={...bf,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Mf=class extends pn{constructor(t,o,n){let r=new ur,i=r2(t,r,o,n);super(i,i2(r),o2)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(gy(this.state,t,o.trigger)))}}});function a2(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:f,triggerId:u,defaultTriggerId:m=null}=t,h=e==="drawer",b=e==="alert-dialog",v=b?!0:d,g=b||l,x=b?"alertdialog":"dialog",y=Gt(!0),R=y!=null,w={modal:v,disablePointerDismissal:g,nested:R,role:x},_=tf((N,U)=>new Mf({open:r,openProp:n,activeTriggerId:m,triggerIdProp:u,...w},N,U),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",u),_.useSyncedValues(w),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let C=_.useState("open"),k=_.useState("mounted"),T=_.useState("payload");zE(_,C),rf(_);let{forceUnmount:I}=sf(C,_);s2.useImperativeHandle(p,()=>({unmount:I,close:()=>_.setOpen(!1,ue(te.imperativeAction))}),[I,_]);let O=C||k||f!=null;return(0,rd.jsxs)(Xy.Provider,{value:_,children:[f&&(0,rd.jsx)(of,{handle:f,store:_}),O&&(0,rd.jsx)(e2,{store:_,parentContext:y?.context,isDrawer:h}),typeof o=="function"?o({payload:T}):o]})}var s2,rd,c2=a(()=>{"use strict";"use client";s2=c(P(),1);t2();mr();Jy();ut();ft();un();rd=c(S(),1)});var l2,d2,p2=a(()=>{"use strict";"use client";l2=c(P(),1);mr();Me();fe();d2=l2.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Gt(),p=d.useState("open"),f=d.useState("nested"),u=d.useState("mounted"),m=d.useState("transitionStatus");return se("div",t,{state:{open:p,transitionStatus:m},ref:[d.context.backdropRef,o],stateAttributesMapping:La,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!f})})});var u2,f2,m2=a(()=>{"use strict";"use client";u2=c(P(),1);mr();Me();Al();ut();ft();f2=u2.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Gt(),f=p.useState("open"),{getButtonProps:u,buttonRef:m}=Wo({disabled:s,native:l}),h={disabled:s};function b(v){f&&p.setOpen(!1,ue(te.closePress,v.nativeEvent))}return se("button",t,{state:h,ref:[o,m],props:[{onClick:b},d,u]})})});var g2,h2,b2=a(()=>{"use strict";"use client";g2=c(P(),1);mr();Me();Ao();h2=g2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),se("p",t,{ref:o,props:[{id:p},l]})})});function Df(){let e=Of.useContext(Qy);if(e===void 0)throw new Error(je(26));return e}var Of,Qy,Lf=a(()=>{"use strict";"use client";Ht();Of=c(P(),1),Qy=Of.createContext(void 0)});function q$(e){return Oe(e)&&e.tagName==="INPUT"}function tw(e){return!!(q$(e)&&e.selectionStart!=null||Oe(e)&&e.tagName==="TEXTAREA")}function ow(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=x2(e,t,"left"),p=Ff(e),f=Ff(t);o==="ltr"&&(d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-f.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-f.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=x2(e,t,"top"),p=Ff(e),f=Ff(t);d-f.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-f.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function x2(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function Ff(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Vf,Hf,Bf,jf,zf,Uf,Qa,ew,y2,id=a(()=>{"use strict";ct();$r();Vf="ArrowUp",Hf="ArrowDown",Bf="ArrowLeft",jf="ArrowRight",zf="Home",Uf="End",Qa=new Set([Vf,Hf,Bf,jf,zf,Uf]),ew="Shift",y2=[ew,"Control","Alt","Meta"]});var w2,Wf=a(()=>{"use strict";w2="--nested-dialogs"});var fpe,mpe,gpe,hpe,v2,$f=a(()=>{"use strict";fe();fpe=E.open,mpe=E.closed,gpe=E.startingStyle,hpe=E.endingStyle,v2="data-nested-dialog-open"});var Gf,iw=a(()=>{"use strict";It();fe();$f();Gf={...Ln,...No,nestedDialogOpen(e){return e?{[v2]:""}:null}}});var _2,S2,R2,C2=a(()=>{"use strict";"use client";_2=c(P(),1);qo();mr();Me();Lf();_i();id();un();Wf();iw();S2=c(S(),1),R2=_2.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Gt(),f=p.useState("descriptionElementId"),u=p.useState("disablePointerDismissal"),m=p.useState("floatingRootContext"),h=p.useState("popupProps"),b=p.useState("modal"),v=p.useState("mounted"),g=p.useState("nested"),x=p.useState("nestedOpenDialogCount"),y=p.useState("open"),R=p.useState("openMethod"),w=p.useState("titleElementId"),_=p.useState("transitionStatus"),C=p.useState("role"),k=m.useState("floatingId");Df(),Io({open:y,ref:p.context.popupRef,onComplete(){y&&p.context.onOpenChangeComplete?.(!0)}});let T=l===void 0?BE(p.context.popupRef):l,I=x>0,O=p.useStateSetter("popupElement"),U=se("div",t,{state:{open:y,nested:g,transitionStatus:_,nestedDialogOpen:I},props:[h,{id:k,"aria-labelledby":w,"aria-describedby":f,role:C,...Wa,hidden:!v,onKeyDown(M){Qa.has(M.key)&&M.stopPropagation()},style:{[w2]:x}},d],ref:[o,p.context.popupRef,O],stateAttributesMapping:Gf});return(0,S2.jsx)(Kl,{context:m,openInteractionType:R,disabled:!v,closeOnFocusOut:!u,initialFocus:T,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:U})})});function ec(e){return Ea(19)?e:e?"true":void 0}var qf=a(()=>{"use strict";au()});var k2,E2,Yf,sw=a(()=>{"use strict";k2=c(P(),1),E2=c(S(),1),Yf=k2.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,E2.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var T2,sd,P2,I2=a(()=>{"use strict";"use client";T2=c(P(),1);qf();qo();mr();Lf();sw();sd=c(S(),1),P2=T2.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Gt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,sd.jsx)(Qy.Provider,{value:n,children:(0,sd.jsxs)(ql,{ref:o,...r,children:[s&&l===!0&&(0,sd.jsx)(Yf,{ref:i.context.internalBackdropRef,inert:ec(!d)}),t.children]})}):null})});var N2,A2,M2=a(()=>{"use strict";"use client";N2=c(P(),1);mr();Me();Ao();A2=N2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("titleElementId",p),se("h2",t,{ref:o,props:[{id:p},l]})})});function O2(e){let t=ad.useRef(""),o=ad.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:ad.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var ad,D2=a(()=>{"use strict";"use client";ad=c(P(),1)});function gr(e,t){let o=L2.useRef(e),n=q(t);j(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var L2,tc=a(()=>{"use strict";"use client";L2=c(P(),1);Ce();Ge()});function aw(e,t){let o=q((i,s)=>{(typeof e=="function"?e():e)||t(s||(Qe.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=O2(o);return cd.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function F2(e){let[t,o]=cd.useState(null),n=aw(e,o);return gr(e,r=>{r&&!e&&o(null)}),cd.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var cd,cw=a(()=>{"use strict";"use client";cd=c(P(),1);Ge();D2();an();tc()});var V2,H2,B2=a(()=>{"use strict";"use client";Ht();V2=c(P(),1);Ga();mr();Eu();Me();fe();Ps();un();Ao();qo();cw();H2=df(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:f,...u}=t,m=Gt(!0),b=xf(f)??m;if(!b)throw new Error(je(79));let v=at(d),g=b.useState("floatingRootContext"),x=b.useState("isOpenedByTrigger",v),y=b.useState("triggerPopupId",v),R=V2.useRef(null),{registerTrigger:w,isMountedByThisTrigger:_}=nf(v,R,b,{payload:p}),{getButtonProps:C,buttonRef:k}=Wo({disabled:s,native:l}),T=Zl(g),I=aw(()=>b.select("open"),U=>{b.set("openMethod",U)}),O={disabled:s,open:x},N=b.useState("triggerProps",_);return se("button",t,{state:O,ref:[k,o,w,R],props:[T.reference,N,I,{[Xu]:"",id:v,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},u,C],stateAttributesMapping:Da})})});var j2,z2,U2=a(()=>{"use strict";"use client";j2=c(P(),1);Me();mr();Lf();iw();z2=j2.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=Df(),p=Gt(),f=p.useState("open"),u=p.useState("nested"),m=p.useState("transitionStatus"),h=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),v=p.useStateSetter("viewportElement"),g=h>0;return se("div",t,{enabled:d||b,state:{open:f,nested:u,transitionStatus:m,nestedDialogOpen:g},ref:[o,v],stateAttributesMapping:Gf,props:[{role:"presentation",hidden:!b,style:{pointerEvents:f?void 0:"none"},children:s},l]})})});function W2(){return new ld}var ld,$2=a(()=>{"use strict";Jy();ut();ft();Qu();ld=class extends Ua{constructor(){super(n2(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ue(te.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var G2=a(()=>{"use strict"});var wue,vue,_ue,Sue,lw=a(()=>{"use strict";fe();wue=E.open,vue=E.closed,_ue=E.startingStyle,Sue=E.endingStyle});var Kf=a(()=>{"use strict"});var Cue,Y2=a(()=>{"use strict";fe();Cue=Ne.popupOpen});var Eue,Tue,Pue,Iue,pw=a(()=>{"use strict";fe();Eue=E.open,Tue=E.closed,Pue=E.startingStyle,Iue=E.endingStyle});var X2=a(()=>{"use strict";G2();lw();Kf();Wf();$f();Y2();pw()});function J2(e){let t=Z2.useRef(!0);t.current&&(t.current=!1,e())}var Z2,Q2=a(()=>{"use strict";"use client";Z2=c(P(),1)});function eT(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var tT=a(()=>{"use strict"});function Gr(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function oT(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!eT(e,t,(n,r)=>Gr(n,r,o)):e!==t}function uw(e,t,o){return e?e.some(n=>n===void 0?!1:Gr(t,n,o)):!1}function dd(e,t,o){return e?e.findIndex(n=>n===void 0?!1:Gr(n,t,o)):-1}function X$(e,t){if(t!==fw)return n=>uw(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function mw(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(X$(t,o)):dd(e,t,o);return r===-1?null:r}function nT(e,t,o,n,r,i){return uw(n,t,r)?i!=null&&e>i&&uw(n,o[i],r)?i:e:e===i?mw(o,n,r,!0):i}function rT(e,t,o){return e.filter(n=>!Gr(t,n,o))}var fw,pd=a(()=>{"use strict";tT();fw=(e,t)=>Object.is(e,t)});function Xf(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var iT=a(()=>{"use strict"});function Z$(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function cT(e){return Z$(e?.[0])}function J$(e){return cT(e)?e.flatMap(t=>t.items):e}function lT(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(cT(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function gw(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Xf(e)}function Mi(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Xf(e.value):Xf(e)}function hw(e,t,o){function n(){return gw(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=J$(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function dT(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,aT.jsx)(sT.Fragment,{children:hw(r,t,o)},i)),n),[])}var sT,aT,Zf=a(()=>{"use strict";"use client";sT=c(P(),1);iT();aT=c(S(),1)});var pT,uT,bw=a(()=>{"use strict";pT="data-valid",uT="data-invalid"});var Ls,Q$,mT,Dt,Yo=a(()=>{"use strict";bw();Ls={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},Q$={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},mT={disabled:!1,...Q$},Dt={valid(e){return e===null?null:e?{[pT]:""}:{[uT]:""}}}});function lt(e=!0){let t=Jf.useContext(xw);if(t.setValidityData===Le&&!e)throw new Error(je(28));return t}var Jf,eG,xw,So=a(()=>{"use strict";"use client";Ht();Jf=c(P(),1);bt();Na();Yo();eG={invalid:void 0,name:void 0,validityData:{state:Ls,errors:[],error:"",value:"",initialValue:null},setValidityData:Le,disabled:void 0,setTouched:Le,setDirty:Le,setFilled:Le,setFocused:Le,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:mT,registerFieldControl:Le,validation:{getValidationProps:(e,t=Fe)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Le,getInputControl:()=>null,commit:async()=>{},change:Le}},xw=Jf.createContext(eG)});function Oi(e,t,o,n,r=!0,i){let{registerFieldControl:s}=lt(),l=Ye(()=>Symbol());j(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),j(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var ud=a(()=>{"use strict";"use client";Ce();ao();So()});function fo(){return Qf.useContext(tG)}var Qf,tG,qr=a(()=>{"use strict";"use client";Qf=c(P(),1);Na();tG=Qf.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Le,validationMode:"onSubmit",submitCountRef:{current:0}})});function _t(){return em.useContext(yw)}var em,yw,fn=a(()=>{"use strict";"use client";em=c(P(),1);Na();yw=em.createContext({controlId:void 0,registerControlId:Le,resetControlId:Le,labelId:void 0,setLabelId:Le,messageIds:[],setMessageIds:Le,getDescriptionProps:e=>e})});function Di(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=_t(),s=at(),l=Ye(()=>Symbol()),d=ww.useRef(!1),p=ww.useRef(!1),f=q(()=>{!d.current||r===Le||(d.current=!1,r(l.current,void 0))});return j(()=>{if(!o||r===Le){f();return}let u;if(t!==void 0)p.current=!0,u=t;else if(p.current)u=s;else{i();return}if(u===void 0){f();return}d.current=!0,r(l.current,u)},[t,o,r,i,s,l,f]),j(()=>f,[f]),(o?n:void 0)??t??s}var ww,fd=a(()=>{"use strict";"use client";ww=c(P(),1);Ce();Ge();ao();Na();Ao();fn()});function hr(){return tm.useContext(vw)?.direction??"ltr"}var tm,vw,oc=a(()=>{"use strict";"use client";tm=c(P(),1),vw=tm.createContext(void 0)});var cfe,lfe,_w=a(()=>{"use strict";fe();cfe=Ne.popupOpen,lfe=Ne.pressed});function nc(e,t,o){let{setFocused:n,focusOwnerRef:r}=lt(),i=q(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var om=a(()=>{"use strict";"use client";Ce();Ge();So()});function hT(e,t){let o=oG(t);return e.clientX>=o.left-nm&&e.clientX<=o.right+nm&&e.clientY>=o.top-nm&&e.clientY<=o.bottom+nm}function oG(e){let t=e.getBoundingClientRect(),o=Ve(e);if(Qe.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,f=Math.max(t.width,s,d),u=Math.max(t.height,l,p),m=f-t.width,h=u-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-h/2,bottom:t.bottom+h/2}}var nm,bT=a(()=>{"use strict";zt();an();nm=5});function xT(e){return e==null?void 0:`${e}-label`}function yT(e,t){return e??t}var Sw=a(()=>{"use strict";"use client"});function wT(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,f]=mn.useState(null),u=mn.useRef(null),m=dn(o),h=mn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=Q5({...e,elements:{...h,...p&&{reference:p}}}),v=mn.useCallback(R=>{let w=Ee(R)?{getBoundingClientRect:()=>R.getBoundingClientRect(),getClientRects:()=>R.getClientRects(),contextElement:R}:R;f(w),b.refs.setReference(w)},[b.refs]),g=mn.useMemo(()=>({...b.refs,setPositionReference:v,domReference:u}),[b.refs,v]),x=mn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),y=mn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:g,elements:x,nodeId:t,rootStore:n}),[b,g,x,t,n,l,d]);return j(()=>{s&&(u.current=s)},[s]),j(()=>{n.context.dataRef.current.floatingContext=y;let R=m?.nodesRef.current.find(w=>w.id===t);R&&(R.context=y)}),mn.useMemo(()=>({...b,context:y,refs:g,elements:x,rootStore:n}),[b,g,x,y,n])}var mn,vT=a(()=>{"use strict";"use client";mn=c(P(),1);Ce();Yy();ct();Wr()});var nG,_T,ST=a(()=>{"use strict";jr();nG=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:f=0}=dr(e,t)||{};if(p==null)return{};let u=Uu(f),m={x:o,y:n},h=zl(r),b=jl(h),v=await s.getDimensions(p),g=h==="y",x=g?"top":"left",y=g?"bottom":"right",R=g?"clientHeight":"clientWidth",w=i.reference[b]+i.reference[h]-m[h]-i.floating[b],_=m[h]-i.reference[h],C=l.floating[R]||i.floating[b],k=w/2-_/2,T=C/2-v[b]/2-1,I=Math.min(u[x],T),O=Math.min(u[y],T),N=I,U=C-v[b]-O,M=C/2-v[b]/2+k,L=ju(N,M,U),A=!d.arrow&&Go(r)!=null&&M!==L&&i.reference[b]/2-(M<N?I:O)-v[b]/2<0,D=A?M<N?M-N:M-U:0;return{[h]:m[h]+D,data:{[h]:L,centerOffset:M-L-D,...A&&{alignmentOffset:D}},reset:A}}}),_T=(e,t)=>{let{name:o,fn:n}=nG(e);return{name:o,fn:n,options:[e,t]}}});var RT,CT=a(()=>{"use strict";RT={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var rc,Rw=a(()=>{"use strict";rc={sideX:"left",sideY:"top"}});var rm,im,kT,ET,TT,PT,IT,Cw=a(()=>{"use strict";rm="--available-width",im="--available-height",kT="--anchor-width",ET="--anchor-height",TT="--transform-origin",PT="--positioner-width",IT="--positioner-height"});function LT(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function OT(e,t,o){let{rects:n,placement:r}=e;return{side:LT(t,eo(r),o),align:Go(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function sm(e){return rG(e,wT)}function rG(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:m=!1,inline:h,keepMounted:b=!1,floatingRootContext:v,mounted:g,collisionAvoidance:x,shift:y,nodeId:R,adaptiveOrigin:w,lazyFlip:_=!1,externalTree:C}=e,k=x.side||"flip",T=x.align||"flip",I=x.fallbackAxisSide||"end",O=y?.crossAxis??!1,N=y?.rootBoundary,U=typeof o=="function"?o:void 0,M=q(U),L=U?M:o,A=Je(o),D=Je(g),B=hr()==="rtl",[F,H]=Ko.useState(null);!g&&F!==null&&H(null);let Y=_==="placement",$=F?eo(F):null,Q=F&&Y?Go(F)||"center":null,V=$||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],W=Q||s,Z=W==="center"?V:`${V}-${W}`,K=p;typeof K=="number"?K={top:K,right:K,bottom:K,left:K}:K&&(K={top:K.top||0,right:K.right||0,bottom:K.bottom||0,left:K.left||0});let me=1,oe=r==="bottom"?me:0,be=r==="top"?me:0,ve=r==="right"?me:0,ce=r==="left"?me:0,xe={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:K},ee=Ko.useRef(null),ge=Je(i),ae=Je(l),Re=typeof i!="function"?i:0,Xe=typeof l!="function"?l:0,le=[];h&&le.push(h),le.push(Uy(We=>{let io=OT(We,r,B),xo=typeof ge.current=="function"?ge.current(io):ge.current,Jt=typeof ae.current=="function"?ae.current(io):ae.current;return{mainAxis:xo,crossAxis:Jt,alignmentAxis:Jt}},[Re,Xe,B,r]));let Ae=T==="none"&&k!=="shift",re=!Ae&&(f||O||k==="shift"),Ie=k==="none"?null:Gy({...xe,padding:{top:K.top+me+oe,right:K.right+me+ce,bottom:K.bottom+me+be,left:K.left+me+ve},mainAxis:!O&&k==="flip",crossAxis:T==="flip"?"alignment":!1,fallbackAxisSideDirection:I}),it=Ae?null:Wy({...xe,rootBoundary:N,mainAxis:T!=="none",crossAxis:re,limiter:f||O?void 0:$y(We=>{if(!ee.current)return{};let{width:io,height:xo}=ee.current.getBoundingClientRect(),Jt=Oo(eo(We.placement)),Qn=Jt==="y"?io:xo,To=Jt==="y"?K.left+K.right:K.top+K.bottom;return{offset:Qn/2+To/2}})},[xe,f,O,N,K,T]);k==="shift"||T==="shift"||W==="center"?le.push(it,Ie):le.push(Ie,it),le.push(qy({...xe,apply({elements:{floating:We},availableWidth:io,availableHeight:xo,rects:Jt}){if(!D.current)return;let Qn=We.style;Qn.setProperty(AT,`${io}px`),Qn.setProperty(MT,`${xo}px`);let To=Ve(We).devicePixelRatio||1,{x:Ra,y:He,width:yt,height:so}=Jt.reference,An=(Math.round((Ra+yt)*To)-Math.round(Ra*To))/To,Mn=(Math.round((He+so)*To)-Math.round(He*To))/To;Qn.setProperty(kT,`${An}px`),Qn.setProperty(ET,`${Mn}px`)}}),_T(We=>({element:ee.current||_e(We.elements.floating).createElement("div"),padding:ee.current?u:0}),[u]),{name:"transformOrigin",fn(We){let{elements:{floating:io},middlewareData:xo,placement:Jt,platform:Qn,rects:To,y:Ra}=We,He=eo(Jt),yt=Go(Jt),so=Oo(He)==="y",An=ee.current,Mn=typeof i=="function"?i(OT(We,r,B)):i,yi;if(!An&&yt&&Math.abs(so?xo.shift?.x||0:xo.shift?.y||0)<=1)yi=yt==="start"===(so&&Qn.isRTL?.(io)===!0)?"100%":"0%";else{let vl=so?xo.arrow?.x||0:xo.arrow?.y||0,ox=so?An?.clientWidth||0:An?.clientHeight||0;yi=`${vl+ox/2}px`}let Ca=He==="top"||He==="left"?`calc(100% + ${Mn}px)`:`${-Mn}px`;return re&&so&&Math.abs(xo.shift?.y||0)>Mn&&(Ca=`${To.reference.y+To.reference.height/2-Ra}px`),io.style.setProperty(TT,so?`${yi} ${Ca}`:`${Ca} ${yi}`),{}}},RT,w),j(()=>{!g&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[g,v]);let pt=Ko.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:z,elements:J,x:Te,y:ie,middlewareData:pe,update:Pt,placement:ht,context:tt,isPositioned:Vt,floatingStyles:jo}=t({rootContext:v,open:b?g:void 0,placement:Z,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...We)=>nd(...We,pt),nodeId:R,externalTree:C}),{sideX:xi,sideY:Lr}=pe.adaptiveOrigin||rc,zo=Vt?n:"fixed",In=Ko.useMemo(()=>{let We;return Vt?w?We={position:zo,[xi]:Te,[Lr]:ie}:We={...jo,position:zo}:We={position:zo,top:0,left:0},We[AT]="100vw",We[MT]="100vh",Vt||(We.opacity=0),We},[w,zo,xi,Te,Lr,ie,jo,Vt]),on=Ko.useRef(null);j(()=>{if(!g)return;let We=A.current,io=typeof We=="function"?We():We,Jt=(DT(io)?io.current:io)||null||null;Jt!==on.current&&(z.setPositionReference(Jt),on.current=Jt)},[g,z,L,A]),Ko.useEffect(()=>{if(!g)return;let We=A.current;typeof We!="function"&&DT(We)&&We.current!==on.current&&(z.setPositionReference(We.current),on.current=We.current)},[g,z,L,A]),Ko.useEffect(()=>{if(b&&g&&J.reference&&J.floating)return nd(J.reference,J.floating,Pt,pt)},[b,g,J,Pt,pt]);let Nn=eo(ht),Mt=LT(r,Nn,B),nn=Go(ht)||"center",Zn=!!pe.hide?.referenceHidden;j(()=>{_&&g&&Vt&&(Nn!==V||Y&&nn!==W)&&H(ht)},[_,Y,g,Vt,ht,Nn,nn,V,W]);let Jn=Ko.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),ms=pe.arrow?.centerOffset!==0;return Ko.useMemo(()=>({positionerStyles:In,arrowStyles:Jn,arrowRef:ee,arrowUncentered:ms,side:Mt,align:nn,physicalSide:Nn,anchorHidden:Zn,refs:z,context:tt,isPositioned:Vt,update:Pt}),[In,Jn,ee,ms,Mt,nn,Nn,Zn,z,tt,Vt,Pt])}function DT(e){return e!=null&&"current"in e}var Ko,AT,MT,kw=a(()=>{"use strict";"use client";Ko=c(P(),1);jr();zt();Ce();Ci();Ge();qo();vT();oc();ST();CT();Rw();Cw();AT=rm,MT=im});function ic(e){return e==="starting"?yE:Fe}var am=a(()=>{"use strict";bt();Ps()});function cm(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),se("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},ic(n),r],stateAttributesMapping:Ln})}var Ew=a(()=>{"use strict";"use client";fe();Me();am()});function VT(e,t,o,n){let[r,i]=FT.useState(!1);j(()=>{if(!e||!t||o==null){i(!1);return}let s=_e(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-iG)},[e,t,o]),Iu(e&&(!t||r),n)}var FT,iG,HT=a(()=>{"use strict";"use client";FT=c(P(),1);zt();jx();Ce();iG=20});var BT,jT,zT=a(()=>{"use strict";"use client";BT=c(P(),1);Me();jT=BT.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return se("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var UT=a(()=>{"use strict"});var Qfe,eme,WT=a(()=>{"use strict";fe();Qfe=Ne.popupOpen,eme=Ne.pressed});var $T=a(()=>{"use strict"});var ome,nme,rme,Tw=a(()=>{"use strict";fe();ome=Ne.popupOpen,nme=E.startingStyle,rme=E.endingStyle});var GT=a(()=>{"use strict";Tw()});var ame,cme,lme,dme,Pw=a(()=>{"use strict";fe();ame=E.open,cme=E.closed,lme=E.startingStyle,dme=E.endingStyle});var Iw=a(()=>{"use strict"});var ume,fme,mme,gme,hme,Nw=a(()=>{"use strict";fe();ume=E.open,fme=E.closed,mme=E.anchorHidden,gme=E.side,hme=E.align});var xme,yme,wme,vme,_me,Sme,Rme,Aw=a(()=>{"use strict";fe();xme=E.open,yme=E.closed,wme=E.startingStyle,vme=E.endingStyle,_me=E.side,Sme=E.align,Rme=E.anchorHidden});var kme,Eme,Tme,Pme,Mw=a(()=>{"use strict";fe();kme=E.open,Eme=E.closed,Tme=E.side,Pme=E.align});var JT=a(()=>{"use strict"});var QT=a(()=>{"use strict"});var Li=a(()=>{"use strict"});var eP=a(()=>{"use strict";UT();WT();_w();$T();GT();Pw();Iw();Nw();Aw();Mw();QT();Li()});var tP,Ow,oP=a(()=>{"use strict";"use client";tP=c(P(),1);Eu();Me();Ow=tP.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:f,buttonRef:u}=Wo({disabled:i,focusableWhenDisabled:s,native:l});return se("button",t,{state:{disabled:i},ref:[o,u],props:[p,f]})})});var nP=a(()=>{"use strict"});var Dw=a(()=>{"use strict";oP();nP()});var rP=a(()=>{"use strict"});function dm(){return lm.useContext(Lw)}var lm,Lw,pm=a(()=>{"use strict";"use client";lm=c(P(),1),Lw=lm.createContext({disabled:!1})});function sP(e,t,o,n=!0,r,i){let[s,l]=iP.useState(),d=at(r?`${r}-label`:void 0),p=!!i?.trim(),u=e??(p?void 0:t)??s;return j(()=>{let m=e||t||p||!n?void 0:gG(o.current,d);s!==m&&l(m)}),u}function gG(e,t){let o=hG(e);if(o)return!o.id&&t&&(o.id=t),o.id||void 0}function hG(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let o=e.id;if(o){let r=e.nextElementSibling;if(r&&r.htmlFor===o)return r}let n=e.labels;return n&&n[0]}var iP,aP=a(()=>{"use strict";"use client";iP=c(P(),1);Ce();Ao()});var cP=a(()=>{"use strict"});var jme,zme,lP=a(()=>{"use strict";It();jme=Pe.startingStyle,zme=Pe.endingStyle});var dP=a(()=>{"use strict";cP();rP();lP()});function Vs(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var um=a(()=>{"use strict"});function Hw(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function pP(e,t){let o=null;for(let n of e.keys())if(Hw(n,t)){if(!n.validity.valid)return n;o??=n}return o}function uP(e){return{...Ls,valid:!e,customError:e}}function Vw(e){return e&&e.validationMessage?[e.validationMessage]:[]}function fP(e){let{elementRef:t,formRef:o}=fo(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:m}=e,{controlId:h,getDescriptionProps:b}=_t(),v=nt(),g=Yr.useRef(null),x=Ye(()=>new Map).current,y=Yr.useRef(0),R=Yr.useRef(null),w=Yr.useCallback((I,O)=>(x.set(I,O),()=>{x.delete(I)}),[x]),_=q(()=>{let I=pP(x,t.current);return I&&x.get(I)?.controlRef.current||null}),C=q(async(I,O=!1)=>{y.current+=1;let N=y.current;function U(V,W=l){let Z=m.current??h;if(Z==null)return;let K=o.current.fields.get(Z);if(!K)return;let me=Vs(V,W);o.current.fields.set(Z,{...K,validityData:me})}function M(V,W){let Z=V.valid===!1?W:[];return{value:I,state:V,error:Z[0]??"",errors:Z,initialValue:i.initialValue}}function L(V,W){let Z=V.validity.customError?V.validationMessage:"",K=W.replace(/\r\n?/g,`
`);V.setCustomValidity(K),R.current=[V,K,Z]}function A(){let V=R.current;R.current=null,V&&(!V[0].willValidate||V[0].validationMessage===V[1])&&V[0].setCustomValidity(V[2])}function D(V,W,Z){let K=M(V,W);U(K,Z),n(K)}function X(V){let W=Fw.reduce((K,me)=>(K[me]=V.validity[me],K),{}),Z=!1;for(let K of Fw)if(K!=="valid"){if(K==="valueMissing"&&W[K])Z=!0;else if(W[K])return W}return Z&&!d.current&&(W.valid=!0,W.valueMissing=!1),W}function B(){return x.size>0?pP(x,t.current):g.current}let F=B();function H(){return F=B(),F?.willValidate?X(F):uP(!1)}if(O){if(p.valid!==!1||!F)return;if(!F.validity.valueMissing){A();let V=B(),W=V?.validity.customError?Vw(V):[];D(uP(W.length>0),W,!1);return}for(let V of Fw)if(V!=="valid"&&V!=="valueMissing"&&V!=="customError"&&F.validity[V])return}v.clear(),A();let Y=H(),$=Vw(F),Q=f();if($.length===0||Q){let V=Array.from(o.current.fields.values()).reduce((K,me)=>(me.name&&(K[me.name]=me.getValue()),K),{}),W=r(I,V),Z;if(typeof W=="object"&&W!==null&&"then"in W){if(Y.valid===!1?D(Y,$):(u==="onSubmit"||!i.state.customError)&&(Y.valid=null,D(Y,$)),Z=await W,N!==y.current)return;Y=H()}else Z=W;$=Z?[].concat(Z).filter(Boolean):[],$.length>0?(Y.valid=!1,Y.customError=!0,F?.willValidate&&L(F,$.join(`
`))):$=Vw(F)}D(Y,$)}),k=q((I,O=!1)=>{if(v.clear(),y.current+=1,O)return;let N=f();N&&I!==""&&s?v.start(s,()=>{C(I)}):C(I,!N)}),T=Yr.useCallback((I,O={})=>ot(b(O),p.valid===!1&&!p.disabled&&!I?{"aria-invalid":!0}:Fe),[b,p.disabled,p.valid]);return Yr.useMemo(()=>({getValidationProps:T,inputRef:g,registeredInputs:x,registerInput:w,getInputControl:_,commit:C,change:k}),[T,x,w,_,C,k])}var Yr,Fw,Bw=a(()=>{"use strict";"use client";Yr=c(P(),1);bt();co();Ge();ao();fn();wi();Yo();qr();um();Fw=Object.keys(Ls)});var mP=a(()=>{"use strict"});var gP=a(()=>{"use strict";mP()});var hP=a(()=>{"use strict"});var bP=a(()=>{"use strict"});var nge,rge,xP=a(()=>{"use strict";It();nge=Pe.startingStyle,rge=Pe.endingStyle});var yP=a(()=>{"use strict";bP();xP();dk();hP();lk()});function wP(e,t){let o=at(e);return j(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var vP=a(()=>{"use strict";"use client";Ce();Ao()});function fm(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=_t(),d=q(h=>{l(h),r?.(h)}),p=wP(t,d),f=s??o;function u(h){if(i){i(h,f);return}if(!f)return;let b=SG(h.currentTarget,f);Oe(b)&&RG(b)}function m(h){let b=Ke(h.nativeEvent);Dn(b,"button,input,select,textarea")||(!h.defaultPrevented&&h.detail>1&&h.preventDefault(),!n&&u(h))}return n?{id:p,htmlFor:f,onMouseDown:m}:{id:p,onClick:m,onPointerDown(h){h.preventDefault()}}}function SG(e,t){let o=e.getRootNode();for(;Uo(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return _e(e).getElementById(t)}function RG(e){e.focus({focusVisible:!0})}var jw=a(()=>{"use strict";"use client";ct();zt();Ge();$r();vP();fn()});var sc,_P,SP=a(()=>{"use strict";"use client";sc=c(P(),1);Ia();_i();Me();It();_P=sc.memo(sc.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=sc.useRef(null),{transitionStatus:f,setMounted:u}=or(l),h=se("span",t,{ref:[o,p],state:{selected:l,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:No});return Io({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||u(!1)}}),h}))});var RP=a(()=>{"use strict"});var CP=a(()=>{"use strict"});var _ge,Sge,kP=a(()=>{"use strict";fe();_ge=Ne.popupOpen,Sge=Ne.pressed});var Cge,kge,EP=a(()=>{"use strict";It();Cge=Pe.startingStyle,kge=Pe.endingStyle});var TP=a(()=>{"use strict";RP();_w();CP();kP();Pw();Iw();Nw();Aw();Mw();JT();EP();Tw();Li()});var zw=a(()=>{"use strict"});function IP(e){let t=mm.useContext(PG);if(t===void 0&&!e)throw new Error(je(69));return t}var mm,PG,NP=a(()=>{"use strict";"use client";Ht();mm=c(P(),1),PG=mm.createContext(void 0)});function gm(e){let[t,o]=AP.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var AP,Uw=a(()=>{"use strict";"use client";AP=c(P(),1)});function Ww(e){let t=jt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(Ti(o)!==i||Ti(n)!==s)&&(o=i,n=s),{width:o,height:n}}var MP=a(()=>{"use strict";jr();ct()});var md,gd,$w=a(()=>{"use strict";md="--popup-width",gd="--popup-height"});function LP(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=Pa(t,!0),f=yo(),u=xm.useRef(null),m=q(i),h=q(s),b=xm.useMemo(()=>IG(l,d),[l,d]);j(()=>{if(!r){u.current=null;return}if(!t||!o)return;let v=DP(t,b);Gw(t,"auto");let g=bm(t,"position","static"),x=bm(t,"transform","none"),y=bm(t,"scale","1"),R=DP(o,{[rm]:"max-content",[im]:"max-content"});function w(){g(),x(),R(),y()}if(m?.(),u.current===null){hm(o,"max-content");let T=Ww(t);return u.current=T,hm(o,T),w(),h?.(null,T),v}hm(o,"max-content");let _=u.current,C=Ww(t);u.current=C,Gw(t,_),w(),h?.(_,C),hm(o,C);let k=new AbortController;return f.request(()=>{Gw(t,C),p(()=>{t.style.setProperty(md,"auto"),t.style.setProperty(gd,"auto")},k.signal)}),()=>{k.abort(),f.cancel(),v()}},[n,t,o,p,f,r,m,h,b])}function IG(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Fe:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function bm(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function DP(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(bm(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Le}function Gw(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(md,o),e.style.setProperty(gd,n)}function hm(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(PT,o),e.style.setProperty(IT,n)}var xm,FP=a(()=>{"use strict";"use client";xm=c(P(),1);tr();Ce();Ge();bt();mu();MP();$w();Cw()});var VP,HP,ym,BP=a(()=>{"use strict";"use client";VP=c(P(),1);oc();HP=c(S(),1),ym=function(t){let{direction:o="ltr"}=t,n=VP.useMemo(()=>({direction:o}),[o]);return(0,HP.jsx)(vw.Provider,{value:n,children:t.children})}});var jP=a(()=>{"use strict";BP();oc()});var wm=a(()=>{"use strict";jP()});var zP,UP=a(()=>{"use strict";zt();jr();Rw();zP={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=Ve(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:rc};let u=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let y=_e(r);m={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(m=await i.getDimensions(u));let h=eo(l),b=t,v=o;h==="left"&&(b=m.width-(t+n.width)),h==="top"&&(v=m.height-(o+n.height));let g=h==="left"?"right":rc.sideX,x=h==="top"?"bottom":rc.sideY;return{x:b,y:v,data:{sideX:g,sideY:x}}}}});var WP,$P=a(()=>{"use strict";WP="data-activation-direction"});function KP(e){let{store:t,side:o,children:n}=e,r=hr(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),m=gm(l?i:null),h=OG(s,d),b=no.useRef(null),[v,g]=no.useState(null),[x,y]=no.useState(null),R=no.useRef(null),w=no.useRef(null),_=Pa(R,!0),C=yo(),k=no.useRef(null),[T,I]=no.useState(null),[O,N]=no.useState(!1);j(()=>(t.set("adaptiveOrigin",zP),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let U=q(()=>{R.current?.style.setProperty("animation","none"),R.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),M=q(F=>{R.current?.style.removeProperty("animation"),R.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),F&&I(F)}),L=q(()=>{k.current?.abort();let F=new AbortController;k.current=F,_(()=>{g(null),I(null),b.current=null},F.signal)}),A=no.useRef(null);j(()=>{(!l||!p)&&(A.current=null)},[l,p]),j(()=>{if(l&&i&&m&&i!==m&&A.current!==i&&b.current){g(b.current),N(!0);let F=MG(m,i);y(F),A.current=i}},[l,i,m]),j(()=>{v!=null&&(k.current?.abort(),N(!0),C.request(()=>{qP.flushSync(()=>{N(!1)}),L()}))},[h,v,L,C]),j(()=>{let F=R.current;if(!F)return;let H=_e(F).createElement("div");for(let Y of Array.from(F.childNodes))H.appendChild(Y.cloneNode(!0));b.current=H});let D=v!=null,X;D?X=(0,ac.jsxs)(no.Fragment,{children:[(0,ac.jsx)("div",{"data-previous":!0,inert:ec(!0),ref:w,style:{...T?{[md]:`${T.width}px`,[gd]:`${T.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,ac.jsx)("div",{"data-current":!0,ref:R,"data-starting-style":O?"":void 0,children:n},h)]}):X=(0,ac.jsx)("div",{"data-current":!0,ref:R,children:n},h),j(()=>{let F=w.current;!F||!v||F.replaceChildren(...Array.from(v.childNodes))},[v]),LP({popupElement:f,positionerElement:u,mounted:p,content:d,onMeasureLayout:U,onMeasureLayoutComplete:M,side:o,direction:r});let B={activationDirection:AG(x),transitioning:D};return{children:X,state:B}}function AG(e){if(e)return`${GP(e.horizontal,5,"right","left")} ${GP(e.vertical,5,"down","up")}`}function GP(e,t,o,n){return e>t?o:e<-t?n:""}function MG(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function OG(e,t){let[o,n]=no.useState(0),r=no.useRef(e),i=no.useRef(t),s=no.useRef(!1);return j(()=>{let l=r.current,d=i.current,p=e!==l,f=t!==d;p?(n(u=>u+1),s.current=!f):s.current&&f&&(n(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var no,qP,ac,YP,XP=a(()=>{"use strict";"use client";no=c(P(),1),qP=c(er(),1);qf();tr();Uw();Ce();Ge();zt();mu();FP();wm();UP();$w();$P();ac=c(S(),1),YP={activationDirection:e=>e?{[WP]:e}:null}});function vm(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var qw=a(()=>{"use strict"});var ZP=a(()=>{"use strict"});var phe,uhe,fhe,mhe,Yw=a(()=>{"use strict";fe();phe=E.open,uhe=E.closed,fhe=E.side,mhe=E.align});var hhe,bhe,xhe,yhe,Kw=a(()=>{"use strict";fe();hhe=E.open,bhe=E.closed,xhe=E.startingStyle,yhe=E.endingStyle});var vhe,_he,Xw=a(()=>{"use strict";It();vhe=Pe.startingStyle,_he=Pe.endingStyle});var Zw=a(()=>{"use strict"});var Jw=a(()=>{"use strict"});var Rhe,Che,khe,Ehe,The,Phe,Qw=a(()=>{"use strict";fe();Rhe=E.open,Che=E.closed,khe=E.startingStyle,Ehe=E.endingStyle,The=E.side,Phe=E.align});var ev=a(()=>{"use strict"});var Nhe,Ahe,Mhe,Ohe,Dhe,tv=a(()=>{"use strict";fe();Nhe=E.open,Ahe=E.closed,Mhe=E.anchorHidden,Ohe=E.side,Dhe=E.align});var ov=a(()=>{"use strict"});var Fhe,Vhe,nv=a(()=>{"use strict";It();Fhe=Pe.startingStyle,Vhe=Pe.endingStyle});var Bhe,jhe,cI=a(()=>{"use strict";fe();Bhe=Ne.popupOpen,jhe=Ne.pressed});var lI=a(()=>{"use strict"});var dI=a(()=>{"use strict"});var Uhe,rv=a(()=>{"use strict";fe();Uhe=Ne.popupOpen});var uI=a(()=>{"use strict"});var fI=a(()=>{"use strict"});var mI=a(()=>{"use strict";ZP();Yw();Kw();zw();Xw();Zw();Jw();Qw();ev();tv();ov();nv();cI();lI();dI();Li();rv();uI();fI()});var gI=a(()=>{"use strict"});var Ghe,qhe,hI=a(()=>{"use strict";fe();Ghe=Ne.popupOpen,qhe=Ne.pressed});var bI=a(()=>{"use strict";gI();hI();Kw();ev();tv();Qw();Yw();Zw();zw();Xw();Jw();ov();nv();rv();Li()});function xI(){return _m.useContext(UG)??WG}var _m,UG,WG,yI=a(()=>{"use strict";"use client";_m=c(P(),1),UG=_m.createContext(void 0),WG={disableStyleElements:!1}});var wI=a(()=>{"use strict"});var vI,_I=a(()=>{"use strict";"use client";Ga();c2();vI=ed(function(t){return a2("dialog",t)})});var mo={};wt(mo,{Backdrop:()=>d2,Close:()=>f2,Description:()=>h2,Handle:()=>ld,Popup:()=>R2,Portal:()=>P2,Root:()=>vI,Title:()=>A2,Trigger:()=>H2,Viewport:()=>z2,createHandle:()=>W2});var SI=a(()=>{"use strict";p2();m2();b2();C2();I2();_I();U2();M2();B2();$2()});var pbe,iv=a(()=>{"use strict";fe();pbe=Ne.popupOpen});var Fi=a(()=>{"use strict";SI();lw();Kf();Wf();$f();pw();iv()});var CI=a(()=>{"use strict"});var kI=a(()=>{"use strict"});var mbe,gbe,hbe,bbe,EI=a(()=>{"use strict";fe();mbe=E.open,gbe=E.closed,hbe=E.startingStyle,bbe=E.endingStyle});function Hs(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var sv=a(()=>{"use strict"});var wbe,vbe,TI=a(()=>{"use strict";fe();wbe=E.open,vbe=E.closed});var PI=a(()=>{"use strict"});var II=a(()=>{"use strict"});var Sbe,Rbe,Cbe,kbe,NI=a(()=>{"use strict";fe();Sbe=E.open,Rbe=E.closed,Cbe=E.startingStyle,kbe=E.endingStyle});var Tbe,Pbe,Ibe,Nbe,AI=a(()=>{"use strict";fe();Tbe=E.open,Pbe=E.closed,Ibe=E.startingStyle,Nbe=E.endingStyle});var MI=a(()=>{"use strict";II();kI();NI();CI();EI();TI();PI();AI();iv();Kf()});function Rm(e=!1){let t=Sm.useContext(QG);if(!t&&!e)throw new Error(je(86));return t}var Sm,QG,av=a(()=>{"use strict";"use client";Ht();Sm=c(P(),1),QG=Sm.createContext(void 0)});var Vi,OI,Cm,DI=a(()=>{"use strict";"use client";Vi=c(P(),1);Ge();ao();Ao();fn();OI=c(S(),1),Cm=function(t){let o=at(),[n,r]=Vi.useState(o),[i,s]=Vi.useState(),[l,d]=Vi.useState([]),p=n===void 0?o:n,f=Ye(()=>new Map),{messageIds:u}=_t(),m=q((g,x)=>{let y=f.current;x===void 0?y.delete(g):y.set(g,x),r(R=>{if(y.size===0)return R;let w;for(let _ of y.values()){if(_===R)return R;w===void 0&&(w=_)}return w})}),h=q(()=>{f.current.size===0&&r(o)}),b=Vi.useCallback(g=>{let x=g["aria-describedby"]?g["aria-describedby"].split(" "):[];return x.push(...u,...l),{...g,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[u,l]),v=Vi.useMemo(()=>({controlId:p,registerControlId:m,resetControlId:h,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,m,h,i,s,l,d,b]);return(0,OI.jsx)(yw.Provider,{value:v,children:t.children})}});var cv=a(()=>{"use strict";DI()});function LI(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:f}=fo(),u=km.useRef(null),m=km.useRef(null),h=km.useRef(!1),b=q(()=>{let _=m.current;if(_)return _.getValue?_.getValue():_.value});function v(_){return _.value===void 0?b():_.value}let g=q(()=>{let _=m.current;if(r.current=!0,!_){o(p.value);return}o(v(_))});function x(){let _=m.current;!_||!_.id||f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Vs(p,n),validate:g})}function y(_=m.current?.id){_&&f.current.fields.delete(_)}function R(_){if(h.current)return;h.current=!0;let C=v(_);d(k=>k.initialValue===C?k:{...k,initialValue:C})}j(()=>{let _=m.current;!_||!_.id||(s(i?void 0:_.name),f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Vs(p,n),validate:g}))},[f,b,n,i,s,g,p]),j(()=>{let _=f.current.fields;return()=>{let C=m.current?.id;C&&_.delete(C)}},[f]);let w=q((_,C)=>{if(!C){u.current===_&&(u.current=null,t(void 0,!0),y(),m.current=null,s(void 0),l.current=void 0);return}let k=m.current?.id,T=u.current;T&&T!==_&&t(void 0,!0),u.current=_,m.current=C,i||s(C.name),l.current=C.id,k&&k!==C.id&&y(k),R(C),x()});return[g,w]}var km,FI=a(()=>{"use strict";"use client";km=c(P(),1);Ce();Ge();um();qr()});var Wt,Em,eq,VI,HI=a(()=>{"use strict";"use client";Wt=c(P(),1);Ce();Ge();So();Yo();av();qr();cv();Me();Bw();FI();Em=c(S(),1),eq=Wt.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=fo(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:f=r,name:u,disabled:m=!1,invalid:h,dirty:b,touched:v,actionsRef:g,style:x,...y}=t,R=Rm(!0)?.disabled,w=q(d||(()=>null)),_=R||m,[C,k]=Wt.useState(!1),[T,I]=Wt.useState(!1),[O,N]=Wt.useState(!1),[U,M]=Wt.useState(!1),L=Wt.useRef(void 0),A=b??T,D=v??C,X=Wt.useRef(A),B=Wt.useRef(void 0),[F,H]=Wt.useState(),Y=u??F;j(()=>{b!==void 0&&(X.current=b)},[b]);let $=q(Re=>{b===void 0&&(Re&&(X.current=!0),I(Re))}),Q=q(Re=>{v===void 0&&k(Re)}),V=q(()=>f==="onChange"||f==="onSubmit"&&i.current>0),W=Y&&Object.hasOwn(n,Y)?n[Y]:null,Z=!!(Array.isArray(W)?W.length:W),K=h===!0||Z,[me,oe]=Wt.useState({state:Ls,error:"",errors:[],value:null,initialValue:null}),be=!K&&(_?null:me.state.valid),ve=Wt.useMemo(()=>({disabled:_,touched:D,dirty:A,valid:be,filled:O,focused:U}),[_,D,A,be,O,U]),ce=fP({setValidityData:oe,validate:w,validityData:me,validationDebounceTime:p,invalid:K,markedDirtyRef:X,state:ve,shouldValidateOnChange:V,validationMode:f,registeredFieldIdRef:B}),[xe,ee]=LI({change:ce.change,commit:ce.commit,invalid:K,markedDirtyRef:X,name:u,setRegisteredFieldName:H,registeredFieldIdRef:B,setValidityData:oe,validityData:me});Wt.useImperativeHandle(g,()=>({validate:xe}),[xe]);let ge=Wt.useMemo(()=>({invalid:K,name:Y,validityData:me,setValidityData:oe,disabled:_,setTouched:Q,setDirty:$,setFilled:N,setFocused:M,focusOwnerRef:L,validationMode:f,shouldValidateOnChange:V,state:ve,registerFieldControl:ee,validation:ce}),[K,Y,me,_,Q,$,N,M,f,V,ve,ee,ce]),ae=se("div",t,{ref:o,state:ve,props:y,stateAttributesMapping:Dt});return(0,Em.jsx)(xw.Provider,{value:ge,children:ae})}),VI=Wt.forwardRef(function(t,o){return(0,Em.jsx)(Cm,{children:(0,Em.jsx)(eq,{...t,ref:o})})})});var hd,BI,jI=a(()=>{"use strict";"use client";hd=c(P(),1);So();Yo();Me();fn();jw();pm();BI=hd.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=lt(!1),f=dm(),{labelId:u}=_t(),m={...p.state,disabled:p.disabled||f.disabled},h=hd.useRef(null),b=fm({id:u??s,native:l});return se("label",t,{ref:[o,h],state:m,props:[b,d],stateAttributesMapping:Dt})})});var Bs,lv,tq,zI,UI=a(()=>{"use strict";"use client";Bs=c(P(),1);Ce();So();fn();Yo();qr();Me();Ao();_i();It();Ia();lv=c(S(),1),tq={...Dt,...No},zI=Bs.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=at(r),{validityData:f,state:u,name:m}=lt(!1),{setMessageIds:h}=_t(),{errors:b}=fo(),v=m&&Object.hasOwn(b,m)?b[m]:null,g=!!(Array.isArray(v)?v.length:v),x=typeof s=="string",y=!1;s===!0?y=!0:u.disabled?y=!1:x?y=!!f.state[s]:y=g||f.state.valid===!1;let{mounted:R,transitionStatus:w,setMounted:_}=or(y);j(()=>{if(!(!y||!p))return h(D=>D.concat(p)),()=>{h(D=>D.filter(X=>X!==p))}},[y,p,h]);let C=Bs.useRef(null),[k,T]=Bs.useState(null),[I,O]=Bs.useState(null),N=f.error;!x&&g?N=v:f.errors.length>1&&(N=f.errors);let U=N;Array.isArray(N)&&(U=N.length>1?(0,lv.jsx)("ul",{children:N.map(D=>(0,lv.jsx)("li",{children:D},D))}):N[0]);let M=Array.isArray(N)?JSON.stringify(N):N;y&&M!==I&&(O(M),T(U)),Io({open:y,ref:C,onComplete(){y||_(!1)}});let L={...u,transitionStatus:w},A=se("div",t,{ref:[o,C],state:L,props:[{id:p,children:y?U:k},d],stateAttributesMapping:tq,enabled:R});return R?A:null})});var WI,$I,GI=a(()=>{"use strict";"use client";WI=c(P(),1);Ce();So();fn();Yo();Ao();Me();pm();$I=WI.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=at(r),p=lt(!1),f=dm(),{setMessageIds:u}=_t(),m={...p.state,disabled:p.disabled||f.disabled};return j(()=>{if(d)return u(b=>b.concat(d)),()=>{u(b=>b.filter(v=>v!==d))}},[d,u]),se("p",t,{ref:o,state:m,props:[{id:d},l],stateAttributesMapping:Dt})})});var Tm,qI,YI=a(()=>{"use strict";"use client";Tm=c(P(),1);Ce();Ge();co();So();om();ud();qr();fn();fd();Yo();Me();tc();ut();ft();qI=Tm.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:f,autoFocus:u=!1,style:m,...h}=t,{state:b,name:v,disabled:g,setTouched:x,setDirty:y,validityData:R,setFilled:w,validationMode:_,validation:C}=lt(),{clearErrors:k,elementRef:T,submitCountRef:I}=fo(),O=g||d,N=v??s,U={...b,disabled:O},{labelId:M}=_t(),L=Di({id:i}),A=l!==void 0,D=l==null?void 0:String(l),X=q(()=>C.inputRef.current?.value);Oi(C.inputRef,L,D,X,!O,s),j(()=>{let $=D??C.inputRef.current?.value;$!==void 0&&w($!=="")},[D,f,C.inputRef,w]),gr(D,()=>{D!==void 0&&(k(N),y(D!==(R.initialValue??"")),C.change(D))});let B=Tm.useRef(null),F=nc(O,B),H=nt();return se("input",t,{ref:[o,B],state:U,props:[{id:L,disabled:O,name:N,ref:C.inputRef,"aria-labelledby":M,autoFocus:u,...A?{value:l}:{defaultValue:f},onChange($){let Q=$.currentTarget.value,V=ue(te.none,$.nativeEvent);p?.(Q,V),!A&&(y(Q!==(R.initialValue??"")),w(Q!==""),!$.nativeEvent.defaultPrevented&&!V.isCanceled&&(k(N),C.change(Q)))},onFocus(){F(!0)},onBlur($){if(x(!0),F(!1),_==="onBlur"){let Q=$.currentTarget.value;C.commit(Q),A&&queueMicrotask(()=>{let V=C.inputRef.current?.value;V!==void 0&&V!==Q&&V!==(R.initialValue??"")&&C.commit(V)})}},onKeyDown($){if($.currentTarget.tagName==="INPUT"&&$.key==="Enter"){x(!0);let Q=$.currentTarget.value,V=$.currentTarget.form;if(V&&V===T.current&&!$.defaultPrevented){let W=$.currentTarget,Z=I.current;H.start(0,()=>{I.current===Z&&C.commit(W.value)})}else C.commit(Q)}}},h,$=>C.getValidationProps(O,$)],stateAttributesMapping:Dt})})});var bd,KI,XI,ZI=a(()=>{"use strict";"use client";bd=c(P(),1);So();um();Ia();KI=c(S(),1),XI=function(t){let{children:o}=t,{validityData:n,invalid:r}=lt(!1),i=bd.useMemo(()=>Vs(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=or(s),d=bd.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,KI.jsx)(bd.Fragment,{children:o(d)})}});var Pm,dv,JI,QI=a(()=>{"use strict";"use client";Pm=c(P(),1);So();Yo();Me();pm();cv();dv=c(S(),1),JI=Pm.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=lt(!1),f=p||s,u={...d,disabled:f},m=Pm.useMemo(()=>({disabled:f}),[f]),h=se("div",t,{ref:o,state:u,props:l,stateAttributesMapping:Dt});return(0,dv.jsx)(Cm,{children:(0,dv.jsx)(Lw.Provider,{value:m,children:h})})})});var St={};wt(St,{Control:()=>qI,Description:()=>$I,Error:()=>zI,Item:()=>JI,Label:()=>BI,Root:()=>VI,Validity:()=>XI});var e4=a(()=>{"use strict";HI();jI();UI();GI();YI();ZI();QI()});var t4=a(()=>{"use strict"});var o4=a(()=>{"use strict"});var lye,dye,n4=a(()=>{"use strict";It();lye=Pe.startingStyle,dye=Pe.endingStyle});var r4=a(()=>{"use strict"});var i4=a(()=>{"use strict"});var gn=a(()=>{"use strict";e4();t4();o4();n4();r4();bw();i4()});var s4=a(()=>{"use strict"});var a4=a(()=>{"use strict"});var c4=a(()=>{"use strict";s4();a4()});var l4=a(()=>{"use strict"});var d4,p4,xd,u4=a(()=>{"use strict";"use client";d4=c(P(),1);gn();p4=c(S(),1),xd=d4.forwardRef(function(t,o){return(0,p4.jsx)(St.Control,{ref:o,...t})})});var f4=a(()=>{"use strict"});var Im=a(()=>{"use strict";u4();f4()});var pv,m4=a(()=>{"use strict";pv="data-composite-item-active"});function g4(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:m=rn}=e,[h,b]=js.useState(0),v=n!=null,g=js.useRef(null),x=Po(g,d),y=js.useRef([]),R=js.useRef(!1),w=js.useRef(null),_=s??h,C=q((N,U=!1)=>{if(w.current=y.current[N]??null,(l??b)(N),U){let M=y.current[N];ow(g.current,M,i,o)}}),k=q(N=>{if(N.size===0)return;if(R.current){let A=y.current,D=A.indexOf(w.current);if(D===-1){let X=A[_];!X||Ur(A,_,u)?C(dq(A,u)):w.current=X}else D!==_&&C(D);return}R.current=!0;let U=Array.from(N.keys()),M=U.find(A=>A?.hasAttribute(pv))??null,L=M?N.get(M)?.index??-1:-1;if(L!==-1)C(L);else if(Ur(U,_,u)){let A=Pi(U,{disabledIndices:u});zr(U,A)||C(A)}ow(g.current,M,i,o)});j(()=>{if(u==null||s!=null||!R.current)return;let N=y.current;if(Ur(N,_,u)){let U=Pi(N,{disabledIndices:u});zr(N,U)||C(U)}},[u,s,_,y,C]);let T=q((N,U,M)=>r?r(N,U,M,y):M),I=q(N=>{let U=N.key===zf||N.key===Uf;if(!Qa.has(N.key)||!p&&U||pq(N,m)||!g.current)return;let L=i==="rtl",A=L?Bf:jf,D=L?jf:Bf,X=o==="vertical"?Hf:A,B=o==="vertical"?Vf:D,F=Ke(N.nativeEvent);if(F!=null&&tw(F)&&!vm(F)){let W=F.selectionStart,Z=F.selectionEnd,K=F.value;if(W==null||N.shiftKey||W!==Z||N.key!==B&&W<K.length||N.key!==X&&W>0)return}let H=_,Y=ks(y,u),$=Ha(y,u);n!=null&&(H=n({disabledIndices:u,elementsRef:y,event:N,highlightedIndex:_,loopFocus:t,maxIndex:$,minIndex:Y,onLoop:T,orientation:o,rtl:L}));let Q=o!=="vertical"&&N.key===A||o!=="horizontal"&&N.key===Hf,V=o!=="vertical"&&N.key===D||o!=="horizontal"&&N.key===Vf;p&&(N.key===zf?H=Y:N.key===Uf&&(H=$)),H===_&&(Q||V)&&(t&&H===$&&Q?(H=Y,r&&(H=r(N,_,H,y))):t&&H===Y&&V?(H=$,r&&(H=r(N,_,H,y))):H=Pi(y.current,{startingIndex:H,decrement:V,disabledIndices:u})),H!==_&&!zr(y.current,H)&&(f&&N.stopPropagation(),(v||U||Q||V)&&N.preventDefault(),C(H,!0),queueMicrotask(()=>{y.current[H]?.focus()}))});return{props:{ref:x,onFocus(N){let U=g.current,M=Ke(N.nativeEvent);!U||M==null||!tw(M)||M.setSelectionRange(0,M.value.length)},onKeyDown:I},highlightedIndex:_,onHighlightedIndexChange:C,elementsRef:y,onMapChange:k,relayKeyboardEvent:I}}function dq(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||Ur(e,n,t))){if(r.hasAttribute(pv))return n;o===-1&&(o=n)}}return Math.max(o,0)}function pq(e,t){for(let o of y2)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var js,h4=a(()=>{"use strict";"use client";js=c(P(),1);qw();Ge();gs();Ce();bt();id();m4();$r()});function x4(e){let{render:t,className:o,style:n,refs:r=rn,props:i=rn,state:s=Fe,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:f,grid:u,loopFocus:m,onLoop:h,enableHomeAndEndKeys:b,onMapChange:v,stopEventPropagation:g=!0,rootRef:x,disabledIndices:y,modifierKeys:R,highlightItemOnHover:w=!1,tag:_="div",...C}=e,k=hr(),{props:T,highlightedIndex:I,onHighlightedIndexChange:O,elementsRef:N,onMapChange:U,relayKeyboardEvent:M}=g4({grid:u,loopFocus:m,onLoop:h,orientation:f,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:x,stopEventPropagation:g,enableHomeAndEndKeys:b,direction:k,disabledIndices:y,modifierKeys:R}),L=se(_,e,{state:s,ref:r,props:[T,...i,C],stateAttributesMapping:l}),A=b4.useMemo(()=>({highlightedIndex:I,onHighlightedIndexChange:O,highlightItemOnHover:w,relayKeyboardEvent:M}),[I,O,w,M]);return(0,uv.jsx)(Ex.Provider,{value:A,children:(0,uv.jsx)(bu,{elementsRef:N,onMapChange:D=>{v?.(D),U(D)},children:L})})}var b4,uv,y4=a(()=>{"use strict";"use client";b4=c(P(),1);bt();Rx();h4();Tx();Me();oc();uv=c(S(),1)});var w4=a(()=>{"use strict"});var v4=a(()=>{"use strict";w4()});var _4=a(()=>{"use strict"});var S4=a(()=>{"use strict";_4()});var R4=a(()=>{"use strict"});var C4=a(()=>{"use strict"});var Vye,Hye,Bye,jye,k4=a(()=>{"use strict";fe();Vye=E.open,Hye=E.closed,Bye=E.startingStyle,jye=E.endingStyle});var E4=a(()=>{"use strict"});var Uye,Wye,T4=a(()=>{"use strict";fe();Uye=Ne.popupOpen,Wye=Ne.pressed});var Gye,qye,Yye,Kye,Xye,P4=a(()=>{"use strict";fe();Gye=E.open,qye=E.closed,Yye=E.anchorHidden,Kye=E.side,Xye=E.align});var Jye,Qye,ewe,twe,I4=a(()=>{"use strict";fe();Jye=E.open,Qye=E.closed,ewe=E.startingStyle,twe=E.endingStyle});var nwe,rwe,iwe,swe,awe,cwe,lwe,N4=a(()=>{"use strict";fe();nwe=E.open,rwe=E.closed,iwe=E.startingStyle,swe=E.endingStyle,awe=E.anchorHidden,cwe=E.side,lwe=E.align});var pwe,uwe,fwe,mwe,A4=a(()=>{"use strict";fe();pwe=E.open,uwe=E.closed,fwe=E.side,mwe=E.align});var M4=a(()=>{"use strict"});var hwe,O4=a(()=>{"use strict";fe();hwe=Ne.popupOpen});var D4=a(()=>{"use strict";E4();k4();T4();R4();P4();I4();C4();N4();A4();M4();O4()});var L4=a(()=>{"use strict"});var F4=a(()=>{"use strict"});var V4=a(()=>{"use strict"});var H4=a(()=>{"use strict"});var B4=a(()=>{"use strict"});var j4=a(()=>{"use strict"});var z4=a(()=>{"use strict"});var U4=a(()=>{"use strict"});var W4=a(()=>{"use strict";L4();F4();V4();H4();B4();j4();z4();U4()});var $4=a(()=>{"use strict"});var G4=a(()=>{"use strict"});var q4=a(()=>{"use strict"});var Y4=a(()=>{"use strict";$4();G4();q4();Li()});var K4=a(()=>{"use strict"});var vwe,_we,X4=a(()=>{"use strict";fe();vwe=Ne.popupOpen,_we=Ne.pressed});var Z4=a(()=>{"use strict"});var Rwe,Cwe,kwe,Ewe,Twe,J4=a(()=>{"use strict";fe();Rwe=E.open,Cwe=E.closed,kwe=E.anchorHidden,Ewe=E.side,Twe=E.align});var Q4=a(()=>{"use strict"});var Iwe,Nwe,Awe,Mwe,Owe,Dwe,eN=a(()=>{"use strict";fe();Iwe=E.open,Nwe=E.closed,Awe=E.startingStyle,Mwe=E.endingStyle,Owe=E.side,Dwe=E.align});var Fwe,Vwe,Hwe,Bwe,tN=a(()=>{"use strict";fe();Fwe=E.open,Vwe=E.closed,Hwe=E.side,Bwe=E.align});var zwe,Uwe,Wwe,$we,oN=a(()=>{"use strict";fe();zwe=E.open,Uwe=E.closed,Wwe=E.startingStyle,$we=E.endingStyle});var nN=a(()=>{"use strict"});var rN=a(()=>{"use strict"});var iN=a(()=>{"use strict";K4();X4();Z4();J4();Q4();eN();tN();oN();nN();rN()});var Nm,sN,aN,cN,lN=a(()=>{"use strict";"use client";Nm=c(P(),1),sN=c(er(),1);Ju();aN=c(S(),1),cN=Nm.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:f}=Zu({container:r,ref:o,componentProps:t,elementProps:d});return!f&&!p?null:(0,aN.jsxs)(Nm.Fragment,{children:[f,p&&sN.createPortal(n,p)]})})});var dN=a(()=>{"use strict"});var Xwe,pN=a(()=>{"use strict";fe();Xwe=Ne.popupOpen});var uN=a(()=>{"use strict"});var Jwe,Qwe,eve,tve,ove,fN=a(()=>{"use strict";fe();Jwe=E.open,Qwe=E.closed,eve=E.anchorHidden,tve=E.side,ove=E.align});var rve,ive,sve,ave,cve,lve,mN=a(()=>{"use strict";fe();rve=E.open,ive=E.closed,sve=E.startingStyle,ave=E.endingStyle,cve=E.side,lve=E.align});var pve,uve,fve,mve,gN=a(()=>{"use strict";fe();pve=E.open,uve=E.closed,fve=E.side,mve=E.align});var hve,bve,xve,yve,hN=a(()=>{"use strict";fe();hve=E.open,bve=E.closed,xve=E.startingStyle,yve=E.endingStyle});var bN=a(()=>{"use strict"});var xN=a(()=>{"use strict"});var yN=a(()=>{"use strict";dN();pN();uN();fN();mN();gN();hN();bN();xN()});var wN=a(()=>{"use strict"});var vN=a(()=>{"use strict"});var _N=a(()=>{"use strict"});var SN=a(()=>{"use strict"});var RN=a(()=>{"use strict"});var CN=a(()=>{"use strict"});var kN=a(()=>{"use strict";vN();wN();_N();SN();RN();CN()});var EN=a(()=>{"use strict"});var fv,TN,PN=a(()=>{"use strict";"use client";fv=c(P(),1),TN=fv.createContext(void 0)});var IN=a(()=>{"use strict"});var Rve,Cve,NN=a(()=>{"use strict";It();Rve=Pe.startingStyle,Cve=Pe.endingStyle});var AN=a(()=>{"use strict";IN();EN();NN()});var Hn,mv,dY,gv,MN=a(()=>{"use strict";"use client";Hn=c(P(),1);gu();Ce();gs();Ge();Ao();$r();id();y4();So();ud();Yo();Bw();av();qr();fn();tc();PN();mv=c(S(),1),dY=[ew],gv=Hn.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:f,form:u,name:m,inputRef:h,id:b,style:v,...g}=t,{setTouched:x,setFocused:y,validationMode:R,name:w,disabled:_,state:C,validation:k,setDirty:T,setFilled:I,validityData:O}=lt(),{labelId:N}=_t(),{clearErrors:U,elementRef:M}=fo(),L=Rm(!0),A=_||i,D=w??m,X=at(b),[B,F]=xs({controlled:p,default:f,name:"RadioGroup",state:"value"}),[H,Y]=Hn.useState(!1),$=q((ae,Re)=>{d?.(ae,Re),!Re.isCanceled&&F(ae)}),Q=k.getInputControl,V=Hn.useMemo(()=>({get current(){return Q()}}),[Q]),W=Hn.useRef(null),Z=Hn.useRef(null),K=Po(W,h),me=Hn.useRef(K),oe=q(ae=>{W.current===ae&&me.current===K||(me.current=K,K?.(ae))});j(()=>{oe(W.current)},[K,oe]);let be=q(ae=>{if(ae){if(!ae.disabled){Z.current||(Z.current=ae);let Re=W.current;(ae.checked||Re==null||Re.disabled)&&oe(ae)}return()=>{Z.current===ae&&(Z.current=null),W.current===ae&&oe(null)}}}),ve=q(()=>{let ae=M.current;if(!ae)return B??null;for(let Re of k.registeredInputs.keys())if(Re.checked&&Hw(Re,ae))return B??null;return null});Oi(V,X,B??null,ve,!A,m),gr(B,()=>{U(D),T(B!==O.initialValue),I(B!=null),k.change(B);let ae=Z.current;B==null&&ae&&!ae.disabled&&oe(ae)});let ce=N??L?.legendId,xe={...C,disabled:A??!1,required:l??!1,readOnly:s??!1},ee=Hn.useMemo(()=>({checkedValue:B,disabled:A,form:u,validation:k,name:D,readOnly:s,registerInputRef:be,required:l,setCheckedValue:$,setTouched:Y,touched:H}),[B,A,u,k,D,s,be,l,$,Y,H]),ge={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":A||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(Y(!1),x(!0),y(!1),R==="onBlur"&&k.commit(B))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&Y(!0)}};return(0,mv.jsx)(TN.Provider,{value:ee,children:(0,mv.jsx)(x4,{render:n,className:r,style:v,state:xe,props:[ge,g,ae=>k.getValidationProps(A??!1,ae)],refs:[o],stateAttributesMapping:Dt,enableHomeAndEndKeys:!1,modifierKeys:dY})})})});var ON=a(()=>{"use strict"});var hv=a(()=>{"use strict";MN();ON()});var DN,Am,yd,bv=a(()=>{"use strict";DN=c(S(),1),Am="base-ui-disable-scrollbar",yd={className:Am,getElement(e){return(0,DN.jsx)("style",{nonce:e,href:Am,precedence:"base-ui:low",children:`.${Am}{scrollbar-width:none}.${Am}::-webkit-scrollbar{display:none}`})}}});var LN=a(()=>{"use strict"});var FN=a(()=>{"use strict"});var VN=a(()=>{"use strict"});function cc(e,t){return Math.max(0,e-t)}function lc(e,t){if(t<=0)return 0;let o=Hs(e,0,t),n=o,r=t-o,i=n<=Xo,s=r<=Xo;return i&&s?n<=r?0:t:i?0:s?t:o}var Xo,Mm=a(()=>{"use strict";sv();Xo=1});var HN=a(()=>{"use strict"});var BN=a(()=>{"use strict"});var jN=a(()=>{"use strict"});var zN=a(()=>{"use strict"});var UN=a(()=>{"use strict"});var WN=a(()=>{"use strict"});var $N=a(()=>{"use strict";jN();FN();LN();HN();zN();BN();VN();UN();WN()});function dt(){let e=dc.useContext(xv);if(e===void 0)throw new Error(je(60));return e}function Om(){let e=dc.useContext(yv);if(e===void 0)throw new Error(je(61));return e}var dc,xv,yv,Ro=a(()=>{"use strict";"use client";Ht();dc=c(P(),1),xv=dc.createContext(void 0),yv=dc.createContext(void 0)});var GN,qN=a(()=>{"use strict";pd();Zf();GN={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Mi(t,n)!==""},hasNullItemLabel:(e,t)=>t?lT(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>Gr(t,r,o)):Gr(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function YN(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:f,disabled:u=!1,readOnly:m=!1,required:h=!1,modal:b=!0,actionsRef:v,inputRef:g,onOpenChangeComplete:x,items:y,multiple:R=!1,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:C=fw,highlightItemOnHover:k=!0,children:T}=e,{clearErrors:I}=fo(),{setDirty:O,setTouched:N,setFocused:U,validityData:M,setFilled:L,name:A,disabled:D,validation:X,validationMode:B}=lt(),F=Di({id:t}),H=D||u,Y=A??d,[$,Q]=xs({controlled:o,default:R?n??rn:n,name:"Select",state:"value"}),[V,W]=xs({controlled:i,default:s,name:"Select",state:"open"}),Z=gt.useRef([]),K=gt.useRef([]),me=gt.useRef(null),oe=gt.useRef(null),be=gt.useRef(0),ve=gt.useRef(null),ce=gt.useRef([]),xe=gt.useRef(!1),ee=gt.useRef(null),ge=gt.useRef(null),ae=gt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Re=gt.useRef(!1),Xe=gt.useRef($),{openMethod:le,triggerProps:Ae}=F2(V),re=Ye(()=>new pn({id:F,labelId:void 0,modal:b,multiple:R,disabled:H,readOnly:m,required:h,highlightItemOnHover:k,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:C,value:$,open:V,mounted:V,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Fe,triggerProps:Fe,itemRoot:{props:Fe,multiple:R,disabled:H,readOnly:m,isItemEqualToValue:C},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Le,setOpen:Le,handleScrollArrowVisibility:Le,onOpenChangeComplete:Le,listRef:Z,popupRef:me,scrollHandlerRef:oe,scrollArrowsMountedCountRef:be,valueRef:ve,valuesRef:ce,labelsRef:K,typingRef:xe,selectionRef:ae,firstItemTextRef:ee,selectedItemTextRef:ge,alignItemWithTriggerActiveRef:Re,initialValueRef:Xe},GN)).current,[Ie,it]=gt.useState(!1),{mounted:pt,transitionStatus:z,forceUnmount:J}=ef({open:V,ref:me,preventUnmountOnClose:Ie,setPreventUnmountOnClose:it,onUnmount(){re.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),Te=re.useState("activeIndex"),ie=re.useState("selectedIndex"),pe=re.useState("triggerElement"),Pt=re.useState("positionerElement"),ht=gm(le),tt=le??ht,Vt=gt.useMemo(()=>R?"":Mi($,_),[R,$,_]),jo=gt.useMemo(()=>R&&Array.isArray($)?$.map(He=>Mi(He,_)):Mi($,_),[R,$,_]),xi=Je(pe),Lr=q(()=>jo);Oi(xi,F,$,Lr,!H,d);let zo=R?Array.isArray($)&&$.length>0:$!=null&&Vt!=="";j(()=>{L(zo)},[zo,L]),j(function(){let yt=mw(ce.current,$,C,R);yt===null&&(ge.current=null),!V&&re.set("selectedIndex",yt)},[R,V,$,C,re]),gr($,()=>{I(Y),O(oT($,M.initialValue,C)),X.change($)});let In=q((He,yt)=>{let so=yt,An=hy(so);l?.(He,so),!yt.isCanceled&&(He||it(An()),W(He),!He&&(yt.reason===te.focusOut||yt.reason===te.outsidePress)&&(N(!0),U(!1),B==="onBlur"&&X.commit($)))});gt.useImperativeHandle(v,()=>({unmount:J,close:()=>{re.state.open&&In(!1,ue(te.imperativeAction))}}),[J,In,re]);let on=q((He,yt)=>{r?.(He,yt),!yt.isCanceled&&Q(He)}),Nn=q(He=>{let yt=cc(He.scrollHeight,He.clientHeight),so=lc(He.scrollTop,yt),An=so>0,Mn=so<yt;re.set("scrollUpArrowVisible",An),re.set("scrollDownArrowVisible",Mn)}),Mt=Ty({open:V,onOpenChange:In,elements:{reference:pe,floating:Pt}}),nn=Zl(Mt,{enabled:!H,event:"mousedown"}),Zn=As(Mt),Jn=Ly(Mt,{enabled:!H,listRef:Z,activeIndex:Te,selectedIndex:ie,disabledIndices:rn,onNavigate(He){He===null&&!V||re.set("activeIndex",He)},focusItemOnHover:k}),ms=Fy(Mt,{enabled:!H&&(V||!m&&!R),listRef:K,activeIndex:Te,selectedIndex:ie,disabledIndices:He=>vm(Z.current[He]),onMatch(He){V?re.set("activeIndex",He):on(ce.current[He],ue(te.none))},onTyping(He){xe.current=He}}),We=gt.useMemo(()=>ot(ms.reference,Jn.reference,Zn.reference,nn.reference,Ae),[nn.reference,ms.reference,Jn.reference,Zn.reference,Ae]),io=gt.useMemo(()=>ot(Wa,ms.floating,Jn.floating,Zn.floating),[ms.floating,Jn.floating,Zn.floating]),xo=Jn.item??Fe,Jt=gt.useMemo(()=>({props:xo,multiple:R,disabled:H,readOnly:m,isItemEqualToValue:C}),[xo,R,H,m,C]);re.useContextCallback("setValue",on),re.useContextCallback("setOpen",In),re.useContextCallback("handleScrollArrowVisibility",Nn),re.useContextCallback("onOpenChangeComplete",x),J2(()=>{re.update({popupProps:io,triggerProps:We,itemRoot:Jt})}),re.useSyncedValues({id:F,modal:b,multiple:R,disabled:H,readOnly:m,required:h,highlightItemOnHover:k,value:$,open:V,mounted:pt,transitionStatus:z,popupProps:io,triggerProps:We,itemRoot:Jt,items:y,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:C,openMethod:tt});let Qn=Po(g,X.inputRef),To=R?void 0:Y,Ra=gt.useMemo(()=>!R||!Array.isArray($)||!Y?null:$.map(He=>{let yt=Mi(He,_);return(0,pc.jsx)("input",{type:"hidden",form:p,name:Y,value:yt,disabled:H},yt)}),[R,$,p,Y,_,H]);return(0,pc.jsxs)(xv.Provider,{value:re,children:[(0,pc.jsx)(yv.Provider,{value:Mt,children:T}),(0,pc.jsx)("input",{...X.getValidationProps(H,{onFocus(){re.state.triggerElement?.focus({focusVisible:!0})},onChange(He){if(He.nativeEvent.defaultPrevented||H||m)return;let yt=He.currentTarget.value,so=ue(te.none,He.nativeEvent);function An(){if(R)return;let Mn=yt.toLowerCase(),yi=ce.current.findIndex(vl=>Mi(vl,_).toLowerCase()===Mn||gw(vl,w).toLowerCase()===Mn);yi===-1&&(yi=ce.current.findIndex((vl,ox)=>{let aC=K.current[ox];return aC!=null&&aC.toLowerCase()===Mn}));let Ca=ce.current[yi];Ca!=null&&on(Ca,so)}re.set("forceMount",!0),queueMicrotask(An)}}),id:F&&To==null?`${F}-hidden-input`:void 0,form:p,name:To,autoComplete:f,value:Vt,disabled:H,required:h&&!(R&&zo),readOnly:m,ref:Qn,style:Y?Fu:Fa,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Ra]})}var gt,pc,KN=a(()=>{"use strict";"use client";gt=c(P(),1);Vu();gs();ao();Q2();Uw();qw();gu();Ce();Ge();Ci();qa();bt();qo();Ro();So();ud();fd();fy();qN();ut();ft();by();qr();Zf();pd();tc();cw();Mm();un();wi();Na();pc=c(S(),1)});var XN,ZN,JN=a(()=>{"use strict";"use client";XN=c(P(),1);Me();So();Yo();jw();Sw();Ro();ZN=XN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=lt(),p=dt(),f=p.useState("triggerElement"),u=p.useState("id"),m=xT(u),h=fm({id:m,fallbackControlId:f?.id??u,setLabelId(b){let v=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",v)}});return se("div",t,{ref:o,state:d.state,props:[h,s],stateAttributesMapping:Dt})})});var z0e,U0e,QN,wv=a(()=>{"use strict";fe();z0e=Ne.popupOpen,U0e=Ne.pressed,QN="data-popup-side"});var uc,vY,_Y,tA,oA=a(()=>{"use strict";"use client";uc=c(P(),1);zt();co();Ci();Ro();So();om();fn();fe();Yo();Me();bT();$r();wi();Al();ut();ft();fd();Sw();wv();vY=400,_Y={...Wk,...Dt,popupSide:e=>e?{[QN]:e}:null,value:()=>null},tA=uc.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:f,validationMode:u,validation:m,state:h,disabled:b}=lt(),{labelId:v}=_t(),g=dt(),x=g.useState("readOnly"),y=g.useState("required"),R=g.useState("disabled"),w=b||R||s,_=g.useState("open"),C=g.useState("mounted"),k=g.useState("value"),T=g.useState("triggerProps"),I=g.useState("positionerElement"),O=g.useState("listElement"),N=g.useState("popupSide"),U=g.useState("id"),M=g.useState("labelId"),L=g.useState("hasSelectedValue"),A=C&&I?N:null,D=i??U,X=yT(v,M);Di({id:i});let B=Je(I),F=uc.useRef(null),H=nc(w,F),{getButtonProps:Y,buttonRef:$}=Wo({disabled:w,native:l}),Q=g.useStateSetter("triggerElement"),V=nt(),W=nt(),Z=nt();uc.useEffect(()=>{if(_)return Z.start(vY,()=>{g.context.selectionRef.current.allowUnselectedMouseUp=!0,g.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{Z.clear()};g.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},W.clear()},[_,g,W,Z]);let K=ot(T,{id:D,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?O?.id??Rs(I)?.id:void 0,"aria-labelledby":X,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:w?-1:0,onFocus(be){H(!0),_&&g.context.alignItemWithTriggerActiveRef.current&&g.context.setOpen(!1,ue(te.none,be.nativeEvent)),V.start(0,()=>{g.set("forceMount",!0)})},onBlur(be){de(I,be.relatedTarget)||(f(!0),H(!1),u==="onBlur"&&m.commit(k))},onMouseDown(be){if(_)return;let ve=_e(be.currentTarget);function ce(xe){if(!F.current)return;let ee=xe.target;de(F.current,ee)||de(B.current,ee)||hT(xe,F.current)||g.context.setOpen(!1,ue(te.cancelOpen,xe))}W.start(0,()=>{ve.addEventListener("mouseup",ce,{once:!0})})}},p,Y),me=m.getValidationProps(w,K);me.role="combobox";let oe={...h,open:_,disabled:w,value:k,readOnly:x,popupSide:A,placeholder:!L};return se("button",t,{ref:[o,F,$,Q],state:oe,stateAttributesMapping:_Y,props:me})})});var nA,SY,rA,iA=a(()=>{"use strict";"use client";nA=c(P(),1);Me();Ro();Zf();SY={value:()=>null},rA=nA.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=dt(),f=p.useState("value"),u=p.useState("items"),m=p.useState("itemToStringLabel"),h=p.useState("hasSelectedValue"),b=!h&&s!=null&&i==null,v=p.useState("hasNullItemLabel",b),g={value:f,placeholder:!h},x=null;return typeof i=="function"?x=i(f):i!=null?x=i:b&&!v?x=s:Array.isArray(f)?x=dT(f,u,m):x=hw(f,u,m),se("span",t,{state:g,ref:[o,p.context.valueRef],props:[{children:x},d],stateAttributesMapping:SY})})});var sA,aA,cA=a(()=>{"use strict";"use client";sA=c(P(),1);Me();Ro();fe();aA=sA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:dt().useState("open")};return se("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:Da})})});var lA,dA,pA,uA=a(()=>{"use strict";"use client";lA=c(P(),1);qo();Ro();dA=c(S(),1),pA=lA.forwardRef(function(t,o){let n=dt(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,dA.jsx)(ql,{ref:o,...t}):null})});var fA,RY,mA,gA=a(()=>{"use strict";"use client";fA=c(P(),1);Ro();fe();It();Me();RY={...Ln,...No},mA=fA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("open"),p=l.useState("mounted"),f=l.useState("transitionStatus");return se("div",t,{state:{open:d,transitionStatus:f},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:RY})})});function Hi(){let e=Dm.useContext(vv);if(!e)throw new Error(je(59));return e}var Dm,vv,fc=a(()=>{"use strict";"use client";Ht();Dm=c(P(),1),vv=Dm.createContext(void 0)});function mc(e,t){e&&Object.assign(e.style,t)}var Lm,Fm=a(()=>{"use strict";Lm={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var hn,wd,CY,hA,bA=a(()=>{"use strict";"use client";hn=c(P(),1);qf();Ce();Ge();Ro();Rx();kw();fc();sw();Ps();Fm();ut();ft();pd();Ew();HT();wd=c(S(),1),CY={position:"fixed"},hA=hn.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:m,arrowPadding:h,sticky:b,disableAnchorTracking:v,alignItemWithTrigger:g=!0,collisionAvoidance:x=wE,style:y,...R}=t,w=dt(),_=Om(),C=w.useState("open"),k=w.useState("mounted"),T=w.useState("modal"),I=w.useState("value"),O=w.useState("openMethod"),N=w.useState("positionerElement"),U=w.useState("triggerElement"),M=w.useState("isItemEqualToValue"),L=w.useState("transitionStatus"),A=hn.useRef(null),D=hn.useRef(null),[X,B]=hn.useState(g),F=k&&X&&O!=="touch";!k&&X!==g&&B(g),hn.useImperativeHandle(w.context.alignItemWithTriggerActiveRef,()=>F),VT((F||T)&&C,O==="touch",N,U);let H=sm({anchor:n,floatingRootContext:_,positionMethod:s,mounted:k,side:l,sideOffset:p,align:d,alignOffset:f,arrowPadding:h,collisionBoundary:u,collisionPadding:m,sticky:b,disableAnchorTracking:v??F,collisionAvoidance:x,keepMounted:!0}),Y=F?"none":H.side,$=F?CY:H.positionerStyles,Q={open:C,side:Y,align:H.align,anchorHidden:H.anchorHidden};j(()=>{w.set("popupSide",H.side)},[w,H.side]);let V=w.useStateSetter("positionerElement"),W=cm(t,Q,{styles:$,transitionStatus:L,props:R,refs:[o,V],hidden:!k,inert:!C}),Z=hn.useRef(0),K=q(oe=>{if(w.context.valuesRef.current.length===0)return;let be=Z.current;Z.current=oe.size;let ve=ue(te.none);if(be!==0&&!w.state.multiple&&I!==null&&dd(w.context.valuesRef.current,I,M)===-1){let xe=w.context.initialValueRef.current,ge=xe!=null&&dd(w.context.valuesRef.current,xe,M)!==-1?xe:null;w.context.setValue(ge,ve),ge===null&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null)}if(be!==0&&w.state.multiple&&Array.isArray(I)){let ce=I.filter(xe=>dd(w.context.valuesRef.current,xe,M)!==-1);ce.length!==I.length&&(w.context.setValue(ce,ve),ce.length===0&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null))}if(C&&F){w.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};mc(N,ce),mc(w.context.popupRef.current,ce)}}),me=hn.useMemo(()=>({...H,side:Y,alignItemWithTriggerActive:F,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:A,scrollDownArrowRef:D}),[H,Y,F,B]);return(0,wd.jsx)(bu,{elementsRef:w.context.listRef,labelsRef:w.context.labelsRef,onMapChange:K,children:(0,wd.jsxs)(vv.Provider,{value:me,children:[k&&T&&(0,wd.jsx)(Yf,{inert:ec(!C),cutout:U}),W]})})})});var _v,Sv=a(()=>{"use strict";_v="--transform-origin"});function yA(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Vm(e){return cc(e.scrollHeight,e.clientHeight)}function wA(e){return od.getScale(e)}function vd(e,t,o){return e/o[t]}function Hm(e,t){return Br({x:vd(e.x,"x",t),y:vd(e.y,"y",t),width:vd(e.width,"x",t),height:vd(e.height,"y",t)})}function EY(e){let{style:t}=e,o={};for(let[n,r]of vA)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of vA){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var bn,Bm,kY,_A,vA,SA=a(()=>{"use strict";"use client";bn=c(P(),1);jr();ar();an();Ge();zt();Ce();tr();sv();qo();Ro();fe();fc();bv();It();_i();Me();Fm();ut();ft();NP();id();am();Mm();yI();oc();Sv();Bm=c(S(),1),kY={...Ln,...No},_A=bn.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=dt(),p=d.useState("multiple"),f=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),m=Om(),{side:h,align:b,alignItemWithTriggerActive:v,isPositioned:g,setControlledAlignItemWithTrigger:x}=Hi(),y=IP(!0)!=null,R=hr(),{nonce:w,disableStyleElements:_}=xI(),C=d.useState("id"),k=d.useState("open"),T=d.useState("openMethod"),I=d.useState("mounted"),O=d.useState("popupProps"),N=d.useState("transitionStatus"),U=d.useState("triggerElement"),M=d.useState("positionerElement"),L=d.useState("listElement"),A=bn.useRef(!1),D=bn.useRef(!1),X=bn.useRef({}),B=yo(),F=q(Q=>{if(!M||!d.context.popupRef.current||!D.current)return;let V=M.style.top==="0px",W=M.style.bottom==="0px";if(A.current||!v||!V&&!W){d.context.handleScrollArrowVisibility(Q);return}let Z=wA(M),K=vd(M.getBoundingClientRect().height,"y",Z),me=_e(M),oe=Ve(M),be=oe.getComputedStyle(M),ve=parseFloat(be.marginTop),ce=parseFloat(be.marginBottom),xe=yA(oe.getComputedStyle(d.context.popupRef.current)),ee=Math.min(me.documentElement.clientHeight-ve-ce,xe),ge=Q.scrollTop,ae=Vm(Q),Re=null,Xe=Ie=>{M.style.height=`${Ie}px`},le=V?ae-ge:ge,Ae=Math.min(K+le,ee);if(le<=Xo){let Ie=Hs(le,0,ee-K);Ie>0&&Xe(K+Ie),Q.scrollTop=V?ae:0,ee-(K+Ie)<=Xo&&(A.current=!0),d.context.handleScrollArrowVisibility(Q);return}if(ee-Ae>Xo)Re=V?1/0:0;else if(W&&ge<ae){let Ie=K+le-ee;Re=ge-(le-Ie)}let re=Math.ceil(Ae);if(re!==0&&Xe(re),Re!=null){let Ie=Hs(Re,0,Vm(Q));Math.abs(Q.scrollTop-Ie)>Xo&&(Q.scrollTop=Ie)}re>=ee-Xo&&(A.current=!0),d.context.handleScrollArrowVisibility(Q)});bn.useImperativeHandle(d.context.scrollHandlerRef,()=>F,[F]),Io({open:k,ref:d.context.popupRef,onComplete(){k&&d.context.onOpenChangeComplete(!0)}});let H={open:k,transitionStatus:N,side:h,align:b};j(()=>{!M||!d.context.popupRef.current||Object.keys(X.current).length||(X.current={top:M.style.top||"0",left:M.style.left||"0",right:M.style.right,height:M.style.height,bottom:M.style.bottom,minHeight:M.style.minHeight,maxHeight:M.style.maxHeight,marginTop:M.style.marginTop,marginBottom:M.style.marginBottom})},[d,M]),j(()=>{k||v||(D.current=!1,A.current=!1,mc(M,X.current))},[k,v,M]),j(()=>{let Q=d.context.popupRef.current;if(!k||!U||!M||!Q||v&&!g||d.state.transitionStatus==="ending")return;if(D.current=!0,Q.style.removeProperty(_v),!v){B.request(()=>d.context.handleScrollArrowVisibility(L||Q));return}let V=EY(Q);try{let W=d.context.selectedItemTextRef.current;W?.isConnected||(W=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let Z=d.context.valueRef.current,K=Ve(M),me=K.getComputedStyle(M),oe=K.getComputedStyle(Q),be=_e(U),ve=wA(U),ce=Hm(U.getBoundingClientRect(),ve),xe=Hm(M.getBoundingClientRect(),ve),ee=ce.height,ge=L||Q,ae=ge.scrollHeight,Re=parseFloat(oe.borderBottomWidth),Xe=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Ae=parseFloat(me.minHeight)||100,re=yA(oe),Ie=5,it=5,pt=20,z=be.documentElement.clientHeight-Xe-le,J=be.documentElement.clientWidth,Te=z-ce.bottom+ee,ie,pe=R==="rtl"?ce.right-xe.width:ce.left,Pt=0;if(W&&Z){let Mt=Hm(Z.getBoundingClientRect(),ve);ie=Hm(W.getBoundingClientRect(),ve),pe=xe.left+(R==="rtl"?Mt.right-ie.right:Mt.left-ie.left);let nn=Mt.top-ce.top+Mt.height/2;Pt=ie.top-xe.top+ie.height/2-nn}let ht=Te+Pt+le+Re,tt=Math.min(z,ht),Vt=z-Xe-le,jo=ht-tt,xi=J-it;M.style.left=`${Hs(pe,Ie,xi-xe.width)}px`,M.style.height=`${tt}px`,M.style.maxHeight="none",M.style.marginTop=`${Xe}px`,M.style.marginBottom=`${le}px`,Q.style.height="100%";let Lr=Vm(ge),zo=jo>=Lr-Xo;zo&&(tt=Math.min(z,xe.height)-(jo-Lr));let In=ce.top<pt||ce.bottom>z-pt||Math.ceil(tt)+Xo<Math.min(ae,Ae),on=(K.visualViewport?.scale??1)!==1&&Qe.engine.webkit;if(In||on){mc(M,X.current),x(!1);return}let Nn=Math.max(Ae,tt);if(zo){let Mt=Math.max(0,z-ht);M.style.top=xe.height>=Vt?"0":`${Mt}px`,M.style.height=`${tt}px`,ge.scrollTop=Vm(ge)}else M.style.bottom="0",ge.scrollTop=jo;if(ie){let Mt=xe.top,nn=xe.height,Zn=ie.top+ie.height/2,Jn=Hs(nn>0?(Zn-Mt)/nn*100:50,0,100);Q.style.setProperty(_v,`50% ${Jn}%`)}(Nn===z||tt>=re)&&(A.current=!0),d.context.handleScrollArrowVisibility(ge),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{V()}},[d,k,M,U,v,x,B,L,u,R,g]),bn.useEffect(()=>{if(!v||!M||!k)return;let Q=Ve(M);function V(W){d.context.setOpen(!1,ue(te.windowResize,W))}return Se(Q,"resize",V)},[d,v,M,k]);let Y={...L?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":f||void 0,id:`${C}-list`},onKeyDown(Q){y&&Qa.has(Q.key)&&Q.stopPropagation()},onScroll(Q){L||F(Q.currentTarget)},...v&&{style:L?{height:"100%"}:Lm},className:!L&&v?yd.className:void 0},$=se("div",t,{ref:[o,d.context.popupRef],state:H,stateAttributesMapping:kY,props:[O,Y,ic(N),l]});return(0,Bm.jsxs)(bn.Fragment,{children:[!_&&yd.getElement(w),(0,Bm.jsx)(Kl,{context:m,modal:!1,disabled:!I,openInteractionType:T,returnFocus:s,restoreFocus:!0,children:$})]})});vA=[["transform","none"],["scale","1"],["translate","0 0"]]});var RA,CA,kA=a(()=>{"use strict";"use client";RA=c(P(),1);Ro();fc();Me();bv();Fm();CA=RA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:f}=Hi(),u=l.useState("hasScrollArrows"),m=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(g){l.context.scrollHandlerRef.current?.(g.currentTarget)},...f&&{style:Lm},className:u&&m!=="touch"?yd.className:void 0},v=l.useStateSetter("listElement");return se("div",t,{ref:[o,v],props:[b,s]})})});function zm(){let e=jm.useContext(Rv);if(!e)throw new Error(je(57));return e}var jm,Rv,Um=a(()=>{"use strict";"use client";Ht();jm=c(P(),1),Rv=jm.createContext(void 0)});var Bn,EA,TA,PA=a(()=>{"use strict";"use client";Bn=c(P(),1);Ce();Ro();ck();Me();Um();Al();ut();ft();pd();cn();EA=c(S(),1),TA=Bn.memo(Bn.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...f}=t,u=Bn.useRef(null),m=ak({guess:!0,label:l,textRef:u}),h=dt(),{props:b,multiple:v,disabled:g,readOnly:x,isItemEqualToValue:y}=h.useState("itemRoot"),R=g||d,w=h.useState("isActive",m.index),_=h.useState("open"),C=h.useState("isSelected",s),k=h.useState("isSelectedByFocus",m.index),T=m.index,I=Bn.useRef(null);j(()=>{let H=h.context.valuesRef.current;return H[T]=s,()=>{delete H[T]}},[T,s,h]),j(()=>{let H=h.state.value,Y=h.state.selectedIndex,$=Y,Q;v&&Array.isArray(H)?($=nT(T,s,h.context.valuesRef.current,H,y,Y),Q=$===T,T===Y&&!Q&&(h.context.selectedItemTextRef.current=null)):(Q=H!==void 0&&Gr(s,H,y),Q&&($=T)),h.set("selectedIndex",$),Q&&u.current&&(h.context.selectedItemTextRef.current=u.current)},[T,v,y,h,s]);let O=Bn.useRef("mouse"),N=Bn.useRef(!1),{getButtonProps:U,buttonRef:M}=Wo({disabled:R,focusableWhenDisabled:!0,native:p,composite:!0}),L={disabled:R,selected:C,highlighted:w};function A(H){if(g||x)return;let Y=h.state.value;if(v){let $=Array.isArray(Y)?Y:[],Q=C?rT($,s,y):[...$,s];h.context.setValue(Q,ue(te.itemPress,H))}else h.context.setValue(s,ue(te.itemPress,H)),h.context.setOpen(!1,ue(te.itemPress,H))}function D(){h.context.selectionRef.current.dragY=0}let X={role:"option","aria-selected":C,tabIndex:_&&w?0:-1,onKeyDown(H){h.set("activeIndex",T),H.key===" "&&h.context.typingRef.current&&H.preventDefault()},onClick(H){let Y=O.current!=="touch",$=H.nativeEvent.pointerType,Q=Y&&cr(H.nativeEvent)&&($!==void 0||w),V=Y&&!Q&&!N.current;N.current=!1,!(R||V)&&A(H.nativeEvent)},onPointerEnter(H){O.current=H.pointerType},onPointerMove(H){if(H.pointerType==="mouse"&&H.buttons===1){let Y=h.context.selectionRef.current;Y.dragY+=H.movementY,Y.dragY**2>=64&&(Y.allowUnselectedMouseUp=!0)}},onPointerDown(H){O.current=H.pointerType,N.current=!0,D()},onMouseUp(){if(D(),R||O.current==="touch"||N.current)return;let H=!h.context.selectionRef.current.allowSelectedMouseUp&&C,Y=!h.context.selectionRef.current.allowUnselectedMouseUp&&!C;H||Y||(N.current=!0,I.current?.click(),N.current=!1)}},B=se("div",t,{ref:[M,o,m.ref,I],state:L,props:[b,X,f,U]}),F=Bn.useMemo(()=>({selected:C,index:T,textRef:u,selectedByFocus:k}),[C,T,u,k]);return(0,EA.jsx)(Rv.Provider,{value:F,children:B})}))});var IA,NA,AA,MA=a(()=>{"use strict";"use client";IA=c(P(),1);Um();SP();NA=c(S(),1),AA=IA.forwardRef(function(t,o){let{selected:n}=zm();return t.keepMounted||n?(0,NA.jsx)(_P,{...t,selected:n,ref:o}):null})});var gc,OA,DA=a(()=>{"use strict";"use client";gc=c(P(),1);Ro();Um();Me();OA=gc.memo(gc.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=zm(),s=dt(),{render:l,className:d,style:p,...f}=t,u=gc.useCallback(h=>{h&&(n===0&&(s.context.firstItemTextRef.current=h),i&&(s.context.selectedItemTextRef.current=h))},[s,n,i]);return se("div",t,{ref:[u,o,r],props:f})}))});var LA,FA,VA=a(()=>{"use strict";"use client";LA=c(P(),1);fc();Ro();fe();Me();FA=LA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),{side:d,align:p,arrowRef:f,arrowStyles:u,arrowUncentered:m,alignItemWithTriggerActive:h}=Hi(),v={open:l.useState("open"),side:d,align:p,uncentered:m},g=se("div",t,{state:v,ref:[f,o],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:La});return h?null:g})});function TY(e,t,o,n,r,i){if(t){let f=0,u=o+r-Xo;for(let b=0;b<e.length;b+=1){let v=e[b];if(v&&v.offsetTop>=u){f=b;break}}let m=Math.max(0,f-1),h=e[m];return m<f&&h?lc(h.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+Xo;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>l){s=Math.max(0,f-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?lc(p.offsetTop+p.offsetHeight-n+r,i):i}var HA,Wm,Cv=a(()=>{"use strict";"use client";HA=c(P(),1);co();Ce();Ro();fc();Ia();_i();Me();It();Mm();Wm=HA.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",f=dt(),{side:u,scrollDownArrowRef:m,scrollUpArrowRef:h}=Hi(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",v=f.useState(b),g=f.useState("openMethod"),x=v&&g!=="touch",y=nt(),R=p?h:m,{mounted:w,transitionStatus:_,setMounted:C}=or(x);j(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),Io({open:x,ref:R,onComplete(){x||C(!1)}});let I=se("div",t,{ref:[o,R],state:{direction:s,visible:x,side:u,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(N){if(N.movementX===0&&N.movementY===0||y.isStarted())return;f.set("activeIndex",null);function U(){let M=f.state.listElement??f.context.popupRef.current;if(!M)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(M);let L=cc(M.scrollHeight,M.clientHeight),A=lc(M.scrollTop,L),D=A===(p?0:L),X=f.context.listRef.current;if(A!==M.scrollTop&&(M.scrollTop=A),D){y.clear();return}if(X.length>0){let B=R.current?.offsetHeight||0;M.scrollTop=TY(X,p,A,M.clientHeight,B,L)}y.start(40,U)}y.start(40,U)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:No});return w||l?I:null})});var BA,jA,zA,UA=a(()=>{"use strict";"use client";BA=c(P(),1);Cv();jA=c(S(),1),zA=BA.forwardRef(function(t,o){return(0,jA.jsx)(Wm,{...t,ref:o,direction:"down"})})});var WA,$A,GA,qA=a(()=>{"use strict";"use client";WA=c(P(),1);Cv();$A=c(S(),1),GA=WA.forwardRef(function(t,o){return(0,$A.jsx)(Wm,{...t,ref:o,direction:"up"})})});function YA(){let e=$m.useContext(kv);if(e===void 0)throw new Error(je(56));return e}var $m,kv,Ev=a(()=>{"use strict";"use client";Ht();$m=c(P(),1),kv=$m.createContext(void 0)});var hc,KA,XA,ZA=a(()=>{"use strict";"use client";hc=c(P(),1);Ev();Me();KA=c(S(),1),XA=hc.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=hc.useState(),p=hc.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),f=se("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,KA.jsx)(kv.Provider,{value:p,children:f})})});var JA,QA,eM=a(()=>{"use strict";"use client";JA=c(P(),1);Ce();Ao();Ev();Me();QA=JA.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=YA(),p=at(s);return j(()=>(d(p),()=>{d(u=>u===p?void 0:u)}),[p,d]),se("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var tM,oM=a(()=>{"use strict";"use client";zT();tM=jT});var ze={};wt(ze,{Arrow:()=>FA,Backdrop:()=>mA,Group:()=>XA,GroupLabel:()=>QA,Icon:()=>aA,Item:()=>TA,ItemIndicator:()=>AA,ItemText:()=>OA,Label:()=>ZN,List:()=>CA,Popup:()=>_A,Portal:()=>pA,Positioner:()=>hA,Root:()=>YN,ScrollDownArrow:()=>zA,ScrollUpArrow:()=>GA,Separator:()=>tM,Trigger:()=>tA,Value:()=>rA});var nM=a(()=>{"use strict";KN();JN();oA();iA();cA();uA();gA();bA();SA();kA();PA();MA();DA();VA();UA();qA();ZA();eM();oM()});var rM=a(()=>{"use strict"});var HSe,iM=a(()=>{"use strict";fe();HSe=Ne.popupOpen});var jSe,zSe,USe,WSe,sM=a(()=>{"use strict";fe();jSe=E.open,zSe=E.closed,USe=E.startingStyle,WSe=E.endingStyle});var GSe,qSe,YSe,KSe,XSe,aM=a(()=>{"use strict";fe();GSe=E.open,qSe=E.closed,YSe=E.anchorHidden,KSe=E.side,XSe=E.align});var JSe,QSe,eRe,tRe,oRe,nRe,cM=a(()=>{"use strict";fe();JSe=E.open,QSe=E.closed,eRe=E.startingStyle,tRe=E.endingStyle,oRe=E.side,nRe=E.align});var lM=a(()=>{"use strict"});var iRe,sRe,dM=a(()=>{"use strict";It();iRe=Pe.startingStyle,sRe=Pe.endingStyle});var cRe,lRe,dRe,pRe,pM=a(()=>{"use strict";fe();cRe=E.open,lRe=E.closed,dRe=E.side,pRe=E.align});var fRe,mRe,gRe,uM=a(()=>{"use strict";fe();fRe=E.startingStyle,mRe=E.endingStyle,gRe=E.side});var bRe,xRe,yRe,fM=a(()=>{"use strict";fe();bRe=E.startingStyle,xRe=E.endingStyle,yRe=E.side});var go=a(()=>{"use strict";nM();wv();rM();iM();sM();Sv();aM();cM();lM();dM();pM();uM();fM();Li()});var mM=a(()=>{"use strict";Li()});var gM=a(()=>{"use strict"});var hM=a(()=>{"use strict"});var bM=a(()=>{"use strict"});var xM=a(()=>{"use strict"});var yM=a(()=>{"use strict"});var wM=a(()=>{"use strict"});var vM=a(()=>{"use strict"});var _M=a(()=>{"use strict";hM();bM();xM();yM();wM();gM();vM()});function SM(){let e=Gm.useContext(Tv);if(e===void 0)throw new Error(je(63));return e}var Gm,Tv,Pv=a(()=>{"use strict";"use client";Ht();Gm=c(P(),1),Tv=Gm.createContext(void 0)});var RM,CM,Iv=a(()=>{"use strict";RM="data-checked",CM="data-unchecked"});var qm,Nv=a(()=>{"use strict";Yo();Iv();qm={...Dt,checked(e){return e?{[RM]:""}:{[CM]:""}}}});var zs,_d,EM,TM=a(()=>{"use strict";"use client";zs=c(P(),1);gu();gs();Ce();Vu();bt();Me();Ao();Al();Pv();Nv();Px();So();om();ud();qr();fn();aP();fd();ut();ft();tc();_d=c(S(),1),EM=zs.forwardRef(function(t,o){let{checked:n,className:r,defaultChecked:i,"aria-labelledby":s,form:l,id:d,inputRef:p,name:f,nativeButton:u=!1,onCheckedChange:m,readOnly:h=!1,required:b=!1,disabled:v=!1,render:g,uncheckedValue:x,value:y,style:R,...w}=t,{clearErrors:_}=fo(),{state:C,setTouched:k,setDirty:T,validityData:I,setFilled:O,validationMode:N,disabled:U,name:M,validation:L}=lt(),{labelId:A}=_t(),D=U||v,X=M??f,B=zs.useRef(null),F=Po(B,p,L.inputRef),H=zs.useRef(null),Y=nc(D,H),$=at(),Q=Di({id:d}),V=u?void 0:Q,[W,Z]=xs({controlled:n,default:!!i,name:"Switch",state:"checked"});Oi(H,$,W,void 0,!D,f),j(()=>{O(W)},[W,O]),gr(W,()=>{_(X),T(W!==I.initialValue),L.change(W)});let{getButtonProps:K,buttonRef:me}=Wo({disabled:D,native:u}),oe=sP(s,A,B,!u,V,w["aria-label"]),be={id:u?Q:$,role:"switch","aria-checked":W,"aria-readonly":h||void 0,"aria-required":b||void 0,"aria-labelledby":oe,onFocus(){Y(!0)},onBlur(){let ee=B.current;!ee||D||(k(!0),Y(!1),N==="onBlur"&&L.commit(ee.checked))},onClick(ee){if(h||D)return;ee.preventDefault();let ge=B.current;ge&&Aa(ge,ee)}},ve={...L.getValidationProps(D),checked:W,disabled:D,form:l,id:V,name:X,required:b,style:X?Fu:Fa,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:F,onChange(ee){if(ee.nativeEvent.defaultPrevented)return;if(h){ee.preventDefault();return}let ge=ee.currentTarget.checked,ae=ue(te.none,ee.nativeEvent);m?.(ge,ae),!ae.isCanceled&&Z(ge)},onClick(ee){ee.stopPropagation()},onFocus(){H.current?.focus()},...y!==void 0?{value:y}:Fe},ce=zs.useMemo(()=>({...C,checked:W,disabled:D,readOnly:h,required:b}),[C,W,D,h,b]),xe=se("span",t,{state:ce,ref:[o,H,me],props:[be,w,K,ee=>L.getValidationProps(D,ee)],stateAttributesMapping:qm});return(0,_d.jsxs)(Tv.Provider,{value:ce,children:[xe,!W&&X&&x!==void 0&&(0,_d.jsx)("input",{type:"hidden",form:l,name:X,value:x,disabled:D}),(0,_d.jsx)("input",{...ve,suppressHydrationWarning:!0})]})})});var PM,IM,NM=a(()=>{"use strict";"use client";PM=c(P(),1);Pv();Me();Nv();IM=PM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=SM();return se("span",t,{state:l,ref:o,stateAttributesMapping:qm,props:s})})});var Sd={};wt(Sd,{Root:()=>EM,Thumb:()=>IM});var AM=a(()=>{"use strict";TM();NM()});var MM=a(()=>{"use strict"});var Av=a(()=>{"use strict";AM();Iv();MM()});var OM=a(()=>{"use strict"});var DM=a(()=>{"use strict"});var nCe,rCe,LM=a(()=>{"use strict";It();nCe=Pe.startingStyle,rCe=Pe.endingStyle});var FM=a(()=>{"use strict"});var VM=a(()=>{"use strict"});var HM=a(()=>{"use strict"});var BM=a(()=>{"use strict"});var jM=a(()=>{"use strict";FM();OM();VM();DM();HM();LM();BM()});var zM=a(()=>{"use strict"});var UM=a(()=>{"use strict"});var aCe,cCe,WM=a(()=>{"use strict";It();aCe=Pe.startingStyle,cCe=Pe.endingStyle});var $M=a(()=>{"use strict"});var GM=a(()=>{"use strict"});var qM=a(()=>{"use strict"});var YM=a(()=>{"use strict"});var KM=a(()=>{"use strict"});var XM=a(()=>{"use strict"});var ZM=a(()=>{"use strict"});var JM=a(()=>{"use strict"});var dCe,pCe,uCe,QM=a(()=>{"use strict";fe();dCe=E.anchorHidden,pCe=E.side,uCe=E.align});var mCe,gCe,e6=a(()=>{"use strict";fe();mCe=E.side,gCe=E.align});var t6=a(()=>{"use strict";$M();zM();GM();UM();WM();qM();YM();KM();XM();ZM();JM();QM();e6()});var o6=a(()=>{"use strict"});var n6=a(()=>{"use strict";o6()});var r6=a(()=>{"use strict"});var i6=a(()=>{"use strict";r6()});var s6=a(()=>{"use strict"});var a6=a(()=>{"use strict"});var c6=a(()=>{"use strict"});var l6=a(()=>{"use strict"});var d6=a(()=>{"use strict"});var p6=a(()=>{"use strict"});var u6=a(()=>{"use strict"});var f6=a(()=>{"use strict";s6();a6();c6();l6();d6();p6();u6()});function xn(e){let t=Ym.useContext(Mv);if(t===void 0&&!e)throw new Error(je(72));return t}var Ym,Mv,Bi=a(()=>{"use strict";"use client";Ht();Ym=c(P(),1),Mv=Ym.createContext(void 0)});function h6(){let e=new ur,t=new Ja(Object.freeze(b6(void 0,e)),Object.freeze(x6(e)),g6);return Object.assign(t,{setOpen:Le,cancelPendingOpen:Le})}function b6(e,t,o,n=!1){return{...hf(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function x6(e){return{popupRef:m6.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var m6,g6,Km,Ov=a(()=>{"use strict";m6=c(P(),1);qa();bt();ut();ft();Zy();un();g6={...bf,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Km=class extends pn{constructor(t,o,n){let r=new ur;super(b6(t,r,o,n),x6(r),g6)}setOpen=(t,o)=>{jE(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ue(te.triggerPress,t))}}});function _K({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=As(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=py(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=bc.useMemo(()=>ot(i.reference,r.reference),[i.reference,r.reference]);return af(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Fe}),null}var bc,Rd,y6,w6=a(()=>{"use strict";"use client";bc=c(P(),1);Ga();bt();Ce();Bi();qo();ut();un();wi();Ov();ft();Rd=c(S(),1),y6=ed(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:f,triggerId:u,defaultTriggerId:m=null,children:h}=t,b=tf((N,U)=>new Km({open:n,openProp:r,activeTriggerId:m,triggerIdProp:u},N,U));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",u),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let v=b.useState("open"),g=!o&&v,x=b.useState("activeTriggerId"),y=b.useState("mounted"),R=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),rf(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:_}=sf(g,b),C=b.useState("isInstantPhase"),k=b.useState("instantType"),T=b.useState("lastOpenChangeReason"),I=bc.useRef(null);j(()=>{v&&o&&b.setOpen(!1,ue(te.disabled))},[v,o,b]),j(()=>{_==="ending"&&T===te.none||_!=="ending"&&C?(k!=="delay"&&(I.current=k),b.set("instantType","delay")):I.current!==null&&(b.set("instantType",I.current),I.current=null)},[_,C,T,k,b]),j(()=>{g&&x==null&&b.set("payload",void 0)},[b,x,g]),bc.useImperativeHandle(l,()=>({unmount:w,close:()=>b.setOpen(!1,ue(te.imperativeAction))}),[w,b]);let O=g||y||!o&&s!=="none";return(0,Rd.jsxs)(Mv.Provider,{value:b,children:[f&&(0,Rd.jsx)(of,{handle:f,store:b}),O&&(0,Rd.jsx)(_K,{store:b,disabled:o,trackCursorAxis:s}),typeof h=="function"?h({payload:R}):h]})})});function v6(){return Xm.useContext(Dv)}var Xm,Dv,Lv=a(()=>{"use strict";"use client";Xm=c(P(),1),Dv=Xm.createContext(void 0)});function S6(e){let t=Ke(e);return Ee(t)?t:null}var Zm,_6,R6,C6=a(()=>{"use strict";"use client";Ht();Zm=c(P(),1);ct();Ga();co();Ci();Bi();fe();Me();un();Ao();Lv();qo();vo();cn();ut();ft();vf();Vl();Ou();_6="data-base-ui-tooltip-trigger";R6=df(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:f=!0,closeDelay:u,id:m,...h}=t,b=xn(!0),g=xf(s)??b;if(!g)throw new Error(je(82));let x=at(m),y=g.useState("isTriggerActive",x),R=g.useState("isOpenedByTrigger",x),w=g.useState("floatingRootContext"),_=Zm.useRef(null),C=u??0,{registerTrigger:k,isMountedByThisTrigger:T}=nf(x,_,g,{payload:l,closeOnClick:f,closeDelay:C}),I=v6(),{activeIdRef:O,delayRef:N,isInstantPhase:U,hasProvider:M}=Jx(w,{open:R}),L=Xa(w);g.useSyncedValue("isInstantPhase",U);let A=g.useState("disabled"),D=d??A,X=Je(D),B=g.useState("trackCursorAxis"),F=g.useState("disableHoverablePopup"),H=Zm.useRef(!1),Y=nt(),$=Zm.useRef(void 0);function Q(){return M&&O.current!=null?0:p??I??600}function V(ce){let xe=_.current;if(!xe||!ce)return!1;let ee=Dn(ce,`[${_6}]`);return ee!==null&&ee!==xe&&de(xe,ee)}function W(ce){let xe=V(ce);return H.current=xe,xe&&(L.openChangeTimeout.clear(),L.restTimeout.clear(),L.restTimeoutPending=!1,Y.clear()),xe}let Z=Oy(w,{enabled:!D,mouseOnly:!0,move:!1,handleClose:!F&&B!=="both"?Vy():null,restMs:Q,delay(){return u==null&&M?{close:Fn(N.current,"close")}:{close:C}},triggerElementRef:_,isActiveTrigger:y,isClosing:()=>g.select("transitionStatus")==="ending",shouldOpen(){return!H.current}}),K=Iy(w,{enabled:!D}).reference,me=ce=>{let xe=H.current,ee=S6(ce),ge=W(ee),ae=_.current,Re=ae&&ee&&de(ae,ee);if(ge&&g.select("open")&&g.select("lastOpenChangeReason")===te.triggerHover){g.setOpen(!1,ue(te.triggerHover,ce));return}if(xe&&!ge&&Re&&!X.current&&!g.select("open")&&ae&&$o($.current)){let Xe=()=>{!H.current&&!X.current&&!g.select("open")&&g.setOpen(!0,ue(te.triggerHover,ce,ae))},le=Q();le===0?(Y.clear(),Xe()):Y.start(le,Xe)}},oe=g.useState("appliedTriggerProps",T||B!=="none");return se("button",t,{state:{open:R},ref:[o,k,_],props:[Z,K,oe,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){V(S6(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){H.current=!1,Y.clear(),$.current=void 0},onPointerEnter(ce){$.current=ce.pointerType},onPointerDown(ce){$.current=ce.pointerType,g.set("closeOnClick",f),f&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},onClick(ce){f&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},id:x,[Ll]:D?"":void 0,[_6]:D?void 0:""},h],stateAttributesMapping:Da})})});function k6(){let e=Jm.useContext(Fv);if(e===void 0)throw new Error(je(70));return e}var Jm,Fv,Vv=a(()=>{"use strict";"use client";Ht();Jm=c(P(),1),Fv=Jm.createContext(void 0)});var E6,Hv,T6,P6=a(()=>{"use strict";"use client";E6=c(P(),1);Bi();Vv();lN();Hv=c(S(),1),T6=E6.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return xn().useState("mounted")||n?(0,Hv.jsx)(Fv.Provider,{value:n,children:(0,Hv.jsx)(cN,{ref:o,...r})}):null})});function xc(){let e=Qm.useContext(Bv);if(e===void 0)throw new Error(je(71));return e}var Qm,Bv,Cd=a(()=>{"use strict";"use client";Ht();Qm=c(P(),1),Bv=Qm.createContext(void 0)});var eg,I6,N6,A6=a(()=>{"use strict";"use client";eg=c(P(),1);Bi();Cd();kw();Vv();Ps();Ew();I6=c(S(),1),N6=eg.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:m=5,arrowPadding:h=5,sticky:b=!1,disableAnchorTracking:v=!1,collisionAvoidance:g=vE,style:x,...y}=t,R=xn(),w=k6(),_=R.useState("open"),C=R.useState("mounted"),k=R.useState("trackCursorAxis"),T=R.useState("disableHoverablePopup"),I=R.useState("floatingRootContext"),O=R.useState("instantType"),N=R.useState("transitionStatus"),U=R.useState("adaptiveOrigin"),M=sm({anchor:i,positionMethod:s,floatingRootContext:I,mounted:C,side:l,sideOffset:p,align:d,alignOffset:f,collisionBoundary:u,collisionPadding:m,sticky:b,arrowPadding:h,disableAnchorTracking:v,keepMounted:w,collisionAvoidance:g,adaptiveOrigin:U}),L=eg.useMemo(()=>({open:_,side:M.side,align:M.align,anchorHidden:M.anchorHidden,instant:k!=="none"?"tracking-cursor":O}),[_,M.side,M.align,M.anchorHidden,k,O]),A=cm(t,L,{styles:M.positionerStyles,transitionStatus:N,props:y,refs:[o,R.useStateSetter("positionerElement")],hidden:!C,inert:!_||k==="both"||T});return(0,I6.jsx)(Bv.Provider,{value:M,children:A})})});var M6,O6,D6=a(()=>{"use strict";"use client";M6=c(P(),1);Bi();Cd();fe();_i();Me();am();qo();un();O6=M6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=xn(),{side:d,align:p}=xc(),f=l.useState("open"),u=l.useState("instantType"),m=l.useState("transitionStatus"),h=l.useState("popupProps"),b=l.useState("floatingRootContext"),v=l.useState("disabled"),g=l.useState("closeDelay");Io({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}}),My(b,{enabled:!v,closeDelay:g});let x=l.useStateSetter("popupElement");return se("div",t,{state:{open:f,side:d,align:p,instant:u,transitionStatus:m},ref:[o,l.context.popupRef,x],props:[Wa,h,ic(m),s],stateAttributesMapping:La})})});var L6,F6,V6=a(()=>{"use strict";"use client";L6=c(P(),1);Cd();fe();Me();Bi();F6=L6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=xn(),{arrowRef:d,side:p,align:f,arrowUncentered:u,arrowStyles:m}=xc(),h=l.useState("open"),b=l.useState("instantType");return se("div",t,{state:{open:h,side:p,align:f,uncentered:u,instant:b},ref:[o,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:Ln})})});var H6,jv,B6,j6=a(()=>{"use strict";"use client";H6=c(P(),1);qo();Lv();jv=c(S(),1),B6=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=H6.useMemo(()=>({open:o,close:n}),[o,n]);return(0,jv.jsx)(Dv.Provider,{value:o,children:(0,jv.jsx)(Zx,{delay:i,timeoutMs:r,children:t.children})})}});var z6,U6,W6=a(()=>{"use strict";"use client";z6=c(P(),1);Bi();Cd();Me();XP();U6=z6.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=xn(),p=xc(),f=d.useState("instantType"),{children:u,state:m}=KP({store:d,side:p.side,children:s}),h={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:f};return se("div",t,{state:h,ref:o,props:[l,{children:u}],stateAttributesMapping:YP})})});function $6(){return new kd}var kd,G6=a(()=>{"use strict";Ov();Qu();kd=class extends Ua{constructor(){super(h6(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Rt={};wt(Rt,{Arrow:()=>F6,Handle:()=>kd,Popup:()=>O6,Portal:()=>T6,Positioner:()=>N6,Provider:()=>B6,Root:()=>y6,Trigger:()=>R6,Viewport:()=>U6,createHandle:()=>$6});var q6=a(()=>{"use strict";w6();C6();P6();A6();D6();V6();j6();W6();G6()});var Y6=a(()=>{"use strict"});var nEe,rEe,iEe,sEe,aEe,K6=a(()=>{"use strict";fe();nEe=E.open,rEe=E.closed,iEe=E.anchorHidden,sEe=E.side,aEe=E.align});var lEe,dEe,pEe,uEe,fEe,mEe,X6=a(()=>{"use strict";fe();lEe=E.open,dEe=E.closed,pEe=E.startingStyle,uEe=E.endingStyle,fEe=E.side,mEe=E.align});var hEe,bEe,xEe,yEe,Z6=a(()=>{"use strict";fe();hEe=E.open,bEe=E.closed,xEe=E.side,yEe=E.align});var J6=a(()=>{"use strict"});var Q6=a(()=>{"use strict"});var jn=a(()=>{"use strict";q6();Ou();Y6();K6();X6();Z6();J6();Q6()});function ho(e){return se(e.defaultTagName??"div",e,e)}var e9=a(()=>{"use strict";Me()});var t9=a(()=>{"use strict";e9()});var br=a(()=>{"use strict";Ck();X2();eP();ZC();Dw();dP();gP();yP();TP();bI();wI();Fi();wm();MI();gn();c4();l4();Im();mI();v4();wi();S4();D4();W4();Y4();iN();yN();kN();AN();hv();$N();go();mM();_M();Av();jM();t6();n6();i6();f6();jn();t9();});var Kr=Ze((m5e,o9)=>{"use strict";o9.exports=window.wp.compose});function Uv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&IK(document)),e.__wpStyleRuntime}function PK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${zv}]`))if(o.getAttribute(zv)===t)return!0;return!1}function n9(e,t,o){if(!e.head)return;let n=Uv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(PK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(zv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function IK(e){let t=Uv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)n9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function NK(e,t){let o=Uv();o.styles.set(e,t);for(let n of o.documents.keys())n9(n,e,t)}var zv,Wv,r9=a(()=>{"use strict";zv="data-wp-hash";typeof process>"u",NK("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");Wv={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var i9,$v,Gv,s9=a(()=>{"use strict";we();i9=c(ye(),1);r9();$v=c(S(),1),Gv=(0,i9.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,$v.jsx)("svg",{className:G(Wv.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,$v.jsx)("path",{className:Wv.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var qv=a(()=>{"use strict";s9()});function Kv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&MK(document)),e.__wpStyleRuntime}function AK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Yv}]`))if(o.getAttribute(Yv)===t)return!0;return!1}function a9(e,t,o){if(!e.head)return;let n=Kv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(AK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Yv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function MK(e){let t=Kv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)a9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function OK(e,t){let o=Kv();o.styles.set(e,t);for(let n of o.documents.keys())a9(n,e,t)}var Yv,Lo,tg=a(()=>{"use strict";Yv="data-wp-hash";typeof process>"u",OK("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Lo={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function Zv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&LK(document)),e.__wpStyleRuntime}function DK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Xv}]`))if(o.getAttribute(Xv)===t)return!0;return!1}function c9(e,t,o){if(!e.head)return;let n=Zv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(DK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Xv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function LK(e){let t=Zv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)c9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function FK(e,t){let o=Zv();o.styles.set(e,t);for(let n of o.documents.keys())c9(n,e,t)}var Xv,ji,Ed=a(()=>{"use strict";Xv="data-wp-hash";typeof process>"u",FK("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");ji={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as VK}from"@wordpress/a11y";var og,l9,ng,d9,p9=a(()=>{"use strict";Dw();we();og=c(ye(),1),l9=c($e(),1);qv();tg();Fr();Ed();nr();ng=c(S(),1),d9=(0,og.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,l9.__)("Loading"),children:p,...f},u){let m=G(Bt.button,lo["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Lo.button,Lo[`is-${t}`],Lo[`is-${o}`],Lo[`is-${n}`],l&&Lo["is-loading"],r);return(0,og.useEffect)(()=>{l&&d&&VK(d)},[l,d]),(0,ng.jsxs)(Ow,{ref:u,className:m,focusableWhenDisabled:i,disabled:s??l,...f,children:[p,l&&o!=="unstyled"&&(0,ng.jsx)(Gv,{className:Lo.spinner})]})})});var ne=Ze((A5e,u9)=>{"use strict";u9.exports=window.wp.primitives});var f9,m9,g9,qe,h9=a(()=>{"use strict";f9=c(ye(),1),m9=c(ne(),1),g9=c(S(),1),qe=(0,f9.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,g9.jsx)(m9.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var zi=a(()=>{"use strict";h9()});var b9,x9,Td,Jv=a(()=>{"use strict";we();b9=c(ye(),1);zi();tg();x9=c(S(),1),Td=(0,b9.forwardRef)(function({className:t,icon:o,...n},r){return(0,x9.jsx)(qe,{ref:r,icon:o,className:G(Lo.icon,t),size:24,...n})})});var bo,Qv=a(()=>{"use strict";p9();Jv();Td.displayName="Button.Icon";bo=Object.assign(d9,{Icon:Td})});var rg,e0,Pd,y9=a(()=>{"use strict";rg=c(ne(),1),e0=c(S(),1),Pd=(0,e0.jsx)(rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e0.jsx)(rg.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var ig,t0,yc,w9=a(()=>{"use strict";ig=c(ne(),1),t0=c(S(),1),yc=(0,t0.jsx)(ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t0.jsx)(ig.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var sg,o0,Id,v9=a(()=>{"use strict";sg=c(ne(),1),o0=c(S(),1),Id=(0,o0.jsx)(sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o0.jsx)(sg.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var ag,n0,r0,_9=a(()=>{"use strict";ag=c(ne(),1),n0=c(S(),1),r0=(0,n0.jsx)(ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n0.jsx)(ag.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var cg,i0,wc,S9=a(()=>{"use strict";cg=c(ne(),1),i0=c(S(),1),wc=(0,i0.jsx)(cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i0.jsx)(cg.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var lg,s0,a0,R9=a(()=>{"use strict";lg=c(ne(),1),s0=c(S(),1),a0=(0,s0.jsx)(lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s0.jsx)(lg.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Nd,Ad,Md,C9=a(()=>{"use strict";Nd=c(ne(),1),Ad=c(S(),1),Md=(0,Ad.jsxs)(Nd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ad.jsx)(Nd.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Ad.jsx)(Nd.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var dg,c0,l0,k9=a(()=>{"use strict";dg=c(ne(),1),c0=c(S(),1),l0=(0,c0.jsx)(dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c0.jsx)(dg.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var pg,d0,Ui,E9=a(()=>{"use strict";pg=c(ne(),1),d0=c(S(),1),Ui=(0,d0.jsx)(pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d0.jsx)(pg.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Od,Dd,p0,T9=a(()=>{"use strict";Od=c(ne(),1),Dd=c(S(),1),p0=(0,Dd.jsxs)(Od.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Dd.jsx)(Od.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Dd.jsx)(Od.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var Us,Ws,ug,P9=a(()=>{"use strict";Us=c(ne(),1),Ws=c(S(),1),ug=(0,Ws.jsxs)(Us.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ws.jsx)(Us.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,Ws.jsx)(Us.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,Ws.jsx)(Us.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,Ws.jsx)(Us.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var fg,u0,f0,I9=a(()=>{"use strict";fg=c(ne(),1),u0=c(S(),1),f0=(0,u0.jsx)(fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u0.jsx)(fg.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var mg,m0,Wi,N9=a(()=>{"use strict";mg=c(ne(),1),m0=c(S(),1),Wi=(0,m0.jsx)(mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m0.jsx)(mg.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var gg,g0,Ld,A9=a(()=>{"use strict";gg=c(ne(),1),g0=c(S(),1),Ld=(0,g0.jsx)(gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g0.jsx)(gg.Path,{d:"M7 12L10 15L17 8"})})});var hg,h0,b0,M9=a(()=>{"use strict";hg=c(ne(),1),h0=c(S(),1),b0=(0,h0.jsx)(hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h0.jsx)(hg.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var bg,x0,$s,O9=a(()=>{"use strict";bg=c(ne(),1),x0=c(S(),1),$s=(0,x0.jsx)(bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x0.jsx)(bg.Path,{d:"M7 11L12 15L17 11"})})});var xg,y0,w0,D9=a(()=>{"use strict";xg=c(ne(),1),y0=c(S(),1),w0=(0,y0.jsx)(xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y0.jsx)(xg.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var yg,v0,Gs,L9=a(()=>{"use strict";yg=c(ne(),1),v0=c(S(),1),Gs=(0,v0.jsx)(yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v0.jsx)(yg.Path,{d:"M14 6.5L9 12L14 17.5"})})});var wg,_0,S0,F9=a(()=>{"use strict";wg=c(ne(),1),_0=c(S(),1),S0=(0,_0.jsx)(wg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_0.jsx)(wg.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var vg,R0,Fd,V9=a(()=>{"use strict";vg=c(ne(),1),R0=c(S(),1),Fd=(0,R0.jsx)(vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R0.jsx)(vg.Path,{d:"M10 6.5L15 12L10 17.5"})})});var _g,C0,k0,H9=a(()=>{"use strict";_g=c(ne(),1),C0=c(S(),1),k0=(0,C0.jsx)(_g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C0.jsx)(_g.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var Sg,E0,T0,B9=a(()=>{"use strict";Sg=c(ne(),1),E0=c(S(),1),T0=(0,E0.jsx)(Sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E0.jsx)(Sg.Path,{d:"M5 19L19 5M19 19L5 5"})})});var Rg,P0,I0,j9=a(()=>{"use strict";Rg=c(ne(),1),P0=c(S(),1),I0=(0,P0.jsx)(Rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,P0.jsx)(Rg.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var Cg,N0,kg,z9=a(()=>{"use strict";Cg=c(ne(),1),N0=c(S(),1),kg=(0,N0.jsx)(Cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,N0.jsx)(Cg.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var vc,_c,A0,U9=a(()=>{"use strict";vc=c(ne(),1),_c=c(S(),1),A0=(0,_c.jsxs)(vc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,_c.jsx)(vc.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,_c.jsx)(vc.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,_c.jsx)(vc.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var Eg,M0,Xr,W9=a(()=>{"use strict";Eg=c(ne(),1),M0=c(S(),1),Xr=(0,M0.jsx)(Eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,M0.jsx)(Eg.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Vd,Hd,Bd,$9=a(()=>{"use strict";Vd=c(ne(),1),Hd=c(S(),1),Bd=(0,Hd.jsxs)(Vd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hd.jsx)(Vd.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Hd.jsx)(Vd.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var Tg,O0,Pg,G9=a(()=>{"use strict";Tg=c(ne(),1),O0=c(S(),1),Pg=(0,O0.jsx)(Tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,O0.jsx)(Tg.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Ig,D0,L0,q9=a(()=>{"use strict";Ig=c(ne(),1),D0=c(S(),1),L0=(0,D0.jsx)(Ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,D0.jsx)(Ig.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Ng,F0,V0,Y9=a(()=>{"use strict";Ng=c(ne(),1),F0=c(S(),1),V0=(0,F0.jsx)(Ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,F0.jsx)(Ng.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var jd,zd,Ag,K9=a(()=>{"use strict";jd=c(ne(),1),zd=c(S(),1),Ag=(0,zd.jsxs)(jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zd.jsx)(jd.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,zd.jsx)(jd.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Mg,H0,B0,X9=a(()=>{"use strict";Mg=c(ne(),1),H0=c(S(),1),B0=(0,H0.jsx)(Mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,H0.jsx)(Mg.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Og,j0,Zr,Z9=a(()=>{"use strict";Og=c(ne(),1),j0=c(S(),1),Zr=(0,j0.jsx)(Og.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,j0.jsx)(Og.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Dg,z0,Sc,J9=a(()=>{"use strict";Dg=c(ne(),1),z0=c(S(),1),Sc=(0,z0.jsx)(Dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,z0.jsx)(Dg.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Ud,Wd,U0,Q9=a(()=>{"use strict";Ud=c(ne(),1),Wd=c(S(),1),U0=(0,Wd.jsxs)(Ud.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Wd.jsx)(Ud.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Wd.jsx)(Ud.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var $d,Gd,qd,e8=a(()=>{"use strict";$d=c(ne(),1),Gd=c(S(),1),qd=(0,Gd.jsxs)($d.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Gd.jsx)($d.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Gd.jsx)($d.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Lg,W0,Rc,t8=a(()=>{"use strict";Lg=c(ne(),1),W0=c(S(),1),Rc=(0,W0.jsx)(Lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,W0.jsx)(Lg.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Fg,$0,qs,o8=a(()=>{"use strict";Fg=c(ne(),1),$0=c(S(),1),qs=(0,$0.jsx)(Fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$0.jsx)(Fg.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Vg,G0,q0,n8=a(()=>{"use strict";Vg=c(ne(),1),G0=c(S(),1),q0=(0,G0.jsx)(Vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,G0.jsx)(Vg.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Hg,Y0,K0,r8=a(()=>{"use strict";Hg=c(ne(),1),Y0=c(S(),1),K0=(0,Y0.jsx)(Hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Y0.jsx)(Hg.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Bg,X0,Z0,i8=a(()=>{"use strict";Bg=c(ne(),1),X0=c(S(),1),Z0=(0,X0.jsx)(Bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,X0.jsx)(Bg.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var jg,J0,zg,s8=a(()=>{"use strict";jg=c(ne(),1),J0=c(S(),1),zg=(0,J0.jsx)(jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,J0.jsx)(jg.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Ug,Q0,e1,a8=a(()=>{"use strict";Ug=c(ne(),1),Q0=c(S(),1),e1=(0,Q0.jsx)(Ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q0.jsx)(Ug.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Yd,Kd,Wg,c8=a(()=>{"use strict";Yd=c(ne(),1),Kd=c(S(),1),Wg=(0,Kd.jsxs)(Yd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kd.jsx)(Yd.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Kd.jsx)(Yd.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var $g,t1,o1,l8=a(()=>{"use strict";$g=c(ne(),1),t1=c(S(),1),o1=(0,t1.jsx)($g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t1.jsx)($g.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Gg,n1,qg,d8=a(()=>{"use strict";Gg=c(ne(),1),n1=c(S(),1),qg=(0,n1.jsx)(Gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n1.jsx)(Gg.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Xd,Zd,Yg,p8=a(()=>{"use strict";Xd=c(ne(),1),Zd=c(S(),1),Yg=(0,Zd.jsxs)(Xd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zd.jsx)(Xd.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Zd.jsx)(Xd.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Kg,r1,Cc,u8=a(()=>{"use strict";Kg=c(ne(),1),r1=c(S(),1),Cc=(0,r1.jsx)(Kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r1.jsx)(Kg.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Jd,Qd,Xg,f8=a(()=>{"use strict";Jd=c(ne(),1),Qd=c(S(),1),Xg=(0,Qd.jsxs)(Jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qd.jsx)(Jd.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,Qd.jsx)(Jd.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var ep,tp,kc,m8=a(()=>{"use strict";ep=c(ne(),1),tp=c(S(),1),kc=(0,tp.jsxs)(ep.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tp.jsx)(ep.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,tp.jsx)(ep.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Zg,i1,$i,g8=a(()=>{"use strict";Zg=c(ne(),1),i1=c(S(),1),$i=(0,i1.jsx)(Zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i1.jsx)(Zg.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Jg,s1,a1,h8=a(()=>{"use strict";Jg=c(ne(),1),s1=c(S(),1),a1=(0,s1.jsx)(Jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s1.jsx)(Jg.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Qg,c1,l1,b8=a(()=>{"use strict";Qg=c(ne(),1),c1=c(S(),1),l1=(0,c1.jsx)(Qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c1.jsx)(Qg.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var eh,d1,Ec,x8=a(()=>{"use strict";eh=c(ne(),1),d1=c(S(),1),Ec=(0,d1.jsx)(eh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d1.jsx)(eh.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var op,np,p1,y8=a(()=>{"use strict";op=c(ne(),1),np=c(S(),1),p1=(0,np.jsxs)(op.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,np.jsx)(op.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,np.jsx)(op.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var th,u1,f1,w8=a(()=>{"use strict";th=c(ne(),1),u1=c(S(),1),f1=(0,u1.jsx)(th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u1.jsx)(th.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var oh,m1,nh,v8=a(()=>{"use strict";oh=c(ne(),1),m1=c(S(),1),nh=(0,m1.jsx)(oh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m1.jsx)(oh.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var rh,g1,Tc,_8=a(()=>{"use strict";rh=c(ne(),1),g1=c(S(),1),Tc=(0,g1.jsx)(rh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g1.jsx)(rh.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var ih,h1,sh,S8=a(()=>{"use strict";ih=c(ne(),1),h1=c(S(),1),sh=(0,h1.jsx)(ih.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h1.jsx)(ih.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var ah,b1,Ys,R8=a(()=>{"use strict";ah=c(ne(),1),b1=c(S(),1),Ys=(0,b1.jsx)(ah.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b1.jsx)(ah.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var ch,x1,Jr,C8=a(()=>{"use strict";ch=c(ne(),1),x1=c(S(),1),Jr=(0,x1.jsx)(ch.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x1.jsx)(ch.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var lh,y1,Pc,k8=a(()=>{"use strict";lh=c(ne(),1),y1=c(S(),1),Pc=(0,y1.jsx)(lh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y1.jsx)(lh.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var dh,w1,ph,E8=a(()=>{"use strict";dh=c(ne(),1),w1=c(S(),1),ph=(0,w1.jsx)(dh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w1.jsx)(dh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var uh,v1,_1,T8=a(()=>{"use strict";uh=c(ne(),1),v1=c(S(),1),_1=(0,v1.jsx)(uh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v1.jsx)(uh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var fh,S1,Ks,P8=a(()=>{"use strict";fh=c(ne(),1),S1=c(S(),1),Ks=(0,S1.jsx)(fh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S1.jsx)(fh.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var rp,ip,Ic,I8=a(()=>{"use strict";rp=c(ne(),1),ip=c(S(),1),Ic=(0,ip.jsxs)(rp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ip.jsx)(rp.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,ip.jsx)(rp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var sp,ap,mh,N8=a(()=>{"use strict";sp=c(ne(),1),ap=c(S(),1),mh=(0,ap.jsxs)(sp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ap.jsx)(sp.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,ap.jsx)(sp.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var gh,R1,cp,A8=a(()=>{"use strict";gh=c(ne(),1),R1=c(S(),1),cp=(0,R1.jsx)(gh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R1.jsx)(gh.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var lp,dp,C1,M8=a(()=>{"use strict";lp=c(ne(),1),dp=c(S(),1),C1=(0,dp.jsxs)(lp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,dp.jsx)(lp.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,dp.jsx)(lp.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var pp,up,hh,O8=a(()=>{"use strict";pp=c(ne(),1),up=c(S(),1),hh=(0,up.jsxs)(pp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,up.jsx)(pp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,up.jsx)(pp.Path,{d:"M15 15L11.75 12.25V8"})]})});var bh,k1,Gi,D8=a(()=>{"use strict";bh=c(ne(),1),k1=c(S(),1),Gi=(0,k1.jsx)(bh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,k1.jsx)(bh.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var xh,E1,T1,L8=a(()=>{"use strict";xh=c(ne(),1),E1=c(S(),1),T1=(0,E1.jsx)(xh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E1.jsx)(xh.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var fp,mp,P1,F8=a(()=>{"use strict";fp=c(ne(),1),mp=c(S(),1),P1=(0,mp.jsxs)(fp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,mp.jsx)(fp.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,mp.jsx)(fp.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var yh,I1,N1,V8=a(()=>{"use strict";yh=c(ne(),1),I1=c(S(),1),N1=(0,I1.jsx)(yh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,I1.jsx)(yh.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Nc,Ac,Mc,H8=a(()=>{"use strict";Nc=c(ne(),1),Ac=c(S(),1),Mc=(0,Ac.jsxs)(Nc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ac.jsx)(Nc.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Ac.jsx)(Nc.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Ac.jsx)(Nc.Path,{d:"M5 19.25H12"})]})});var wh,A1,gp,B8=a(()=>{"use strict";wh=c(ne(),1),A1=c(S(),1),gp=(0,A1.jsx)(wh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,A1.jsx)(wh.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var j8=a(()=>{"use strict";y9();w9();v9();_9();S9();R9();C9();k9();E9();T9();P9();I9();N9();A9();M9();O9();D9();L9();F9();V9();H9();B9();j9();z9();U9();W9();$9();G9();q9();Y9();K9();X9();Z9();J9();Q9();e8();t8();o8();n8();r8();i8();s8();a8();c8();l8();d8();p8();u8();f8();m8();g8();h8();b8();x8();y8();w8();v8();_8();S8();R8();C8();k8();E8();T8();P8();I8();N8();A8();M8();O8();D8();L8();F8();V8();H8();B8()});var et=a(()=>{"use strict";j8()});function O1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&BK(document)),e.__wpStyleRuntime}function HK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${M1}]`))if(o.getAttribute(M1)===t)return!0;return!1}function z8(e,t,o){if(!e.head)return;let n=O1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(HK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(M1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function BK(e){let t=O1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)z8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function jK(e,t){let o=O1();o.styles.set(e,t);for(let n of o.documents.keys())z8(n,e,t)}var M1,U8,W8=a(()=>{"use strict";M1="data-wp-hash";typeof process>"u",jK("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");U8={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var $8,Xs,G8=a(()=>{"use strict";br();$8=c(ye(),1);W8();Xs=(0,$8.forwardRef)(function({render:t,...o},n){return ho({render:t,ref:n,props:ot({className:U8["visually-hidden"]},o,{"data-visually-hidden":""})})})});var hp=a(()=>{"use strict";G8()});function q8({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,bp.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var bp,_h,vh,Y8,K8,X8=a(()=>{"use strict";bp=c(ye(),1),_h=c($e(),1);hp();vh=c(S(),1);Y8=(0,bp.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,vh.jsx)(Xs,{id:t,"aria-hidden":"true",render:(0,vh.jsx)("span",{ref:n}),children:(0,_h.sprintf)((0,_h.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),K8=(0,bp.forwardRef)(function({className:t,shortcut:o},n){return(0,vh.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function Z8(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=Zo.Children.toArray(e),s=(0,Zo.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,Zo.isValidElement)(d)&&d.type===o);if(zK&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function D1(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,Zo.useId)(),s=(0,Zo.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=Z8(e,t),f=d?p??i:void 0,u=l.map((x,y)=>x??`${s}-${y}`),m=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),h=0,{Label:b,Description:v,descriptionValidationToken:g}=t;return{contentChildren:Zo.Children.map(e,x=>{if(!(0,Zo.isValidElement)(x))return x;if(x.type===b)return x.props.id===f?x:(0,Zo.cloneElement)(x,{id:f});if(x.type!==v)return x;let y=u[h++];return!g&&x.props.id===y?x:(0,Zo.cloneElement)(x,{id:y,...g&&{validationToken:g}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:f)}}}var Zo,zK,J8=a(()=>{"use strict";Zo=c(ye(),1),zK=!1});var Q8=a(()=>{"use strict";J8()});function F1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&WK(document)),e.__wpStyleRuntime}function UK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${L1}]`))if(o.getAttribute(L1)===t)return!0;return!1}function eO(e,t,o){if(!e.head)return;let n=F1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(UK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(L1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function WK(e){let t=F1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)eO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function $K(e,t){let o=F1();o.styles.set(e,t);for(let n of o.documents.keys())eO(n,e,t)}var L1,V1,tO=a(()=>{"use strict";L1="data-wp-hash";typeof process>"u",$K("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');V1={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var oO,Qr,nO=a(()=>{"use strict";br();we();oO=c(ye(),1);tO();nr();Qr=(0,oO.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return ho({render:o,defaultTagName:"span",ref:i,props:ot(r,{className:G(V1.text,Bt.heading,Bt.p,V1[t],n)})})})});var Oc=a(()=>{"use strict";nO()});function Dc(e,t,o){return(0,rO.cloneElement)(e??t,{children:o})}var rO,H1=a(()=>{"use strict";rO=c(ye(),1)});function j1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&qK(document)),e.__wpStyleRuntime}function GK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${B1}]`))if(o.getAttribute(B1)===t)return!0;return!1}function iO(e,t,o){if(!e.head)return;let n=j1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(GK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function qK(e){let t=j1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)iO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function YK(e,t){let o=j1();o.styles.set(e,t);for(let n of o.documents.keys())iO(n,e,t)}var B1,rt,xr=a(()=>{"use strict";B1="data-wp-hash";typeof process>"u",YK("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');rt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function sO(e="anchor"){switch(e){case"available":return rt["is-width-available"];case"content":return rt["is-width-content"];case"lg":return rt["is-width-lg"];case"md":return rt["is-width-md"];case"sm":return rt["is-width-sm"];case"anchor":return rt["is-width-anchor"];default:return!1}}var aO=a(()=>{"use strict";xr()});function U1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&XK(document)),e.__wpStyleRuntime}function KK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${z1}]`))if(o.getAttribute(z1)===t)return!0;return!1}function cO(e,t,o){if(!e.head)return;let n=U1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(KK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(z1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function XK(e){let t=U1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)cO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function ZK(e,t){let o=U1();o.styles.set(e,t);for(let n of o.documents.keys())cO(n,e,t)}var z1,W1,lO=a(()=>{"use strict";z1="data-wp-hash";typeof process>"u",ZK("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");W1={slot:"_9e7887c25dedb459__slot"}});function JK(){return typeof document>"u"?null:document}function QK(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function $1(e){return e.setAttribute("aria-hidden","false"),e}function eX(e){let t=e.createElement("div");return t.setAttribute(dO,""),W1.slot&&t.classList.add(W1.slot),e.body.appendChild(t),t}function Sh(){if(typeof window>"u"||!QK()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=JK();if(!e||!e.body)return;if(yr&&yr.ownerDocument===e&&yr.isConnected)return $1(yr);let t=e.querySelector(`[${dO}]`);return t instanceof HTMLDivElement?(yr=$1(t),yr):(yr?.isConnected&&yr.remove(),yr=$1(eX(e)),yr)}var dO,yr,G1=a(()=>{"use strict";lO();dO="data-wp-compat-overlay-slot";yr=null});var pO,uO=a(()=>{"use strict";pO={align:"start",sideOffset:8,collisionPadding:12}});function Rh({children:e}){return(0,mO.jsx)(ym,{direction:(0,fO.isRTL)()?"rtl":"ltr",children:e})}var fO,mO,q1=a(()=>{"use strict";wm();fO=c($e(),1),mO=c(S(),1)});function gO({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,Lc.useRef)(null),i=e??r,[s,l]=(0,Lc.useState)(t??!1),d=n??s;return(0,Lc.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,f){o?.(p,f),f.isCanceled||l(p)}}}var Lc,hO=a(()=>{"use strict";Lc=c(ye(),1)});var bO,xO,yO,wO=a(()=>{"use strict";jn();bO=c(ye(),1);G1();xO=c(S(),1),yO=(0,bO.forwardRef)(function({container:t,...o},n){return(0,xO.jsx)(Rt.Portal,{container:t===void 0?Sh():t,...o,ref:n})})});function K1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&oX(document)),e.__wpStyleRuntime}function tX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Y1}]`))if(o.getAttribute(Y1)===t)return!0;return!1}function vO(e,t,o){if(!e.head)return;let n=K1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(tX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Y1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function oX(e){let t=K1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)vO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function nX(e,t){let o=K1();o.styles.set(e,t);for(let n of o.documents.keys())vO(n,e,t)}var Y1,Ch,X1=a(()=>{"use strict";Y1="data-wp-hash";typeof process>"u",nX("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');Ch={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var _O,SO,RO,CO=a(()=>{"use strict";we();jn();_O=c(ye(),1);Fr();X1();SO=c(S(),1),RO=(0,_O.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,SO.jsx)(Rt.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:G(lo["box-sizing"],Ch.positioner,o)})})});var kO,kh,Z1,EO=a(()=>{"use strict";we();jn();kO=c(ye(),1);wO();CO();H1();X1();kh=c(S(),1),Z1=(0,kO.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,kh.jsx)(Rt.Popup,{ref:s,className:G(Ch.popup,r),...i,children:n}),d=Dc(o,(0,kh.jsx)(RO,{}),l);return Dc(t,(0,kh.jsx)(yO,{}),d)})});var TO,PO,J1,IO=a(()=>{"use strict";jn();TO=c(ye(),1),PO=c(S(),1),J1=(0,TO.forwardRef)(function(t,o){return(0,PO.jsx)(Rt.Trigger,{ref:o,...t})})});function e_(e){return(0,Q1.jsx)(Rh,{children:(0,Q1.jsx)(Rt.Root,{...e})})}var Q1,NO=a(()=>{"use strict";jn();q1();Q1=c(S(),1)});var AO=a(()=>{"use strict";EO();IO();NO()});function o_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&sX(document)),e.__wpStyleRuntime}function iX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${t_}]`))if(o.getAttribute(t_)===t)return!0;return!1}function MO(e,t,o){if(!e.head)return;let n=o_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(iX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(t_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function sX(e){let t=o_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)MO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function aX(e,t){let o=o_();o.styles.set(e,t);for(let n of o.documents.keys())MO(n,e,t)}var t_,Zs,OO=a(()=>{"use strict";t_="data-wp-hash";typeof process>"u",aX("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Zs={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var DO,LO,Js,xp,FO=a(()=>{"use strict";br();we();DO=c(ye(),1),LO=c($e(),1);Fr();Ed();OO();nr();Js=c(S(),1),xp=(0,DO.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let f=r||/^_blank$/i.test(i??"");return ho({render:s,defaultTagName:"a",ref:p,props:ot(d,{className:G(Bt.a,lo["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Zs.link,o!=="unstyled"&&f&&Zs["link-with-icon"],o!=="unstyled"&&Zs[`is-${n}`],o==="unstyled"&&Zs["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,Js.jsxs)(Js.Fragment,{children:[f&&o!=="unstyled"?(0,Js.jsx)("span",{className:Zs["link-contents"],children:t}):t,f&&(0,Js.jsx)("span",{className:Zs["link-icon"],role:"img","aria-label":(0,LO.__)("(opens in a new tab)")})]})})})})});var n_=a(()=>{"use strict";FO()});function i_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&lX(document)),e.__wpStyleRuntime}function cX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${r_}]`))if(o.getAttribute(r_)===t)return!0;return!1}function VO(e,t,o){if(!e.head)return;let n=i_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(cX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(r_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function lX(e){let t=i_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)VO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function dX(e,t){let o=i_();o.styles.set(e,t);for(let n of o.documents.keys())VO(n,e,t)}var r_,HO,BO=a(()=>{"use strict";r_="data-wp-hash";typeof process>"u",dX("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");HO={stack:"_8e8e79c1a2eec43b__stack"}});var jO,pX,yn,zO=a(()=>{"use strict";br();jO=c(ye(),1);BO();pX={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},yn=(0,jO.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&pX[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return ho({render:s,ref:d,props:ot(l,{style:p,className:HO.stack})})})});var Eh=a(()=>{"use strict";zO()});function a_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fX(document)),e.__wpStyleRuntime}function uX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${s_}]`))if(o.getAttribute(s_)===t)return!0;return!1}function UO(e,t,o){if(!e.head)return;let n=a_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(uX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(s_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function fX(e){let t=a_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)UO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function mX(e,t){let o=a_();o.styles.set(e,t);for(let n of o.documents.keys())UO(n,e,t)}var s_,c_,WO=a(()=>{"use strict";s_="data-wp-hash";typeof process>"u",mX("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");c_={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var $O,wn,Ue,GO=a(()=>{"use strict";we();$O=c(ye(),1);Qv();zi();AO();X8();WO();wn=c(S(),1),Ue=(0,$O.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":f,"aria-keyshortcuts":u,...m},h){let b=G(c_["icon-button"],o),{descriptionId:v,targetProps:g}=q8({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:d});return(0,wn.jsxs)(e_,{children:[(0,wn.jsxs)(J1,{ref:h,...g,disabled:r&&!i,render:(0,wn.jsx)(bo,{...m,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,wn.jsx)(qe,{icon:s,size:24,className:c_.icon}),d&&v&&(0,wn.jsx)(Y8,{descriptionId:v,shortcut:d})]}),(0,wn.jsxs)(Z1,{positioner:p,children:[t,d&&(0,wn.jsxs)(wn.Fragment,{children:[" ",(0,wn.jsx)(K8,{shortcut:d})]})]})]})})});var l_=a(()=>{"use strict";GO()});function p_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hX(document)),e.__wpStyleRuntime}function gX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${d_}]`))if(o.getAttribute(d_)===t)return!0;return!1}function qO(e,t,o){if(!e.head)return;let n=p_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(gX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(d_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function hX(e){let t=p_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)qO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function bX(e,t){let o=p_();o.styles.set(e,t);for(let n of o.documents.keys())qO(n,e,t)}var d_,YO,KO=a(()=>{"use strict";d_="data-wp-hash";typeof process>"u",bX("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");YO={"button-link":"_536f317cc24e88ad__button-link"}});var XO,ZO,JO,QO=a(()=>{"use strict";we();XO=c(ye(),1);n_();tg();KO();ZO=c(S(),1),JO=(0,XO.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,ZO.jsx)(xp,{ref:l,variant:"unstyled",className:G(YO["button-link"],o!=="unstyled"&&Lo.button,Lo[`is-${t}`],Lo[`is-${o}`],Lo[`is-${n}`],r),...s,children:i})})});var e7,t7,u_,o7=a(()=>{"use strict";e7=c(ye(),1);Jv();t7=c(S(),1),u_=(0,e7.forwardRef)(function(t,o){return(0,t7.jsx)(Td,{ref:o,...t})})});var b4e,n7=a(()=>{"use strict";QO();o7();u_.displayName="ButtonLink.Icon";b4e=Object.assign(JO,{Icon:u_})});function m_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yX(document)),e.__wpStyleRuntime}function xX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${f_}]`))if(o.getAttribute(f_)===t)return!0;return!1}function r7(e,t,o){if(!e.head)return;let n=m_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(xX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(f_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function yX(e){let t=m_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)r7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function wX(e,t){let o=m_();o.styles.set(e,t);for(let n of o.documents.keys())r7(n,e,t)}var f_,Fc,i7=a(()=>{"use strict";f_="data-wp-hash";typeof process>"u",wX("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Fc={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var s7,Qs,g_,a7=a(()=>{"use strict";we();s7=c(ye(),1);et();i7();Oc();zi();nr();Qs=c(S(),1),g_=(0,s7.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,Qs.jsxs)(Qr,{ref:l,className:G(Fc.badge,Fc[`is-${t}-intent`],o),...s,render:r?(0,Qs.jsx)(r.popover.Trigger,{className:G(Fc["infotip-trigger"],Bt.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,Qs.jsx)("span",{className:Fc.label,children:n}),r&&(0,Qs.jsx)(qe,{icon:qd,size:16,"aria-hidden":"true",className:Fc["infotip-icon"]})]});return r?(0,Qs.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var c7=a(()=>{"use strict";a7()});var l7=a(()=>{"use strict"});function b_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_X(document)),e.__wpStyleRuntime}function vX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${h_}]`))if(o.getAttribute(h_)===t)return!0;return!1}function d7(e,t,o){if(!e.head)return;let n=b_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(vX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(h_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function _X(e){let t=b_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)d7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function SX(e,t){let o=b_();o.styles.set(e,t);for(let n of o.documents.keys())d7(n,e,t)}var h_,x_,p7=a(()=>{"use strict";h_="data-wp-hash";typeof process>"u",SX("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");x_={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function w_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&CX(document)),e.__wpStyleRuntime}function RX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${y_}]`))if(o.getAttribute(y_)===t)return!0;return!1}function u7(e,t,o){if(!e.head)return;let n=w_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(RX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(y_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function CX(e){let t=w_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)u7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function kX(e,t){let o=w_();o.styles.set(e,t);for(let n of o.documents.keys())u7(n,e,t)}var y_,wr,v_=a(()=>{"use strict";y_="data-wp-hash";typeof process>"u",kX("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');wr={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var yp,wp,f7,m7=a(()=>{"use strict";we();yp=c(ye(),1);nr();Fr();v_();wp=c(S(),1),f7=(0,yp.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,wp.jsxs)("div",{ref:p,className:G(Bt.div,lo["box-sizing"],wr["input-layout"],wr[`is-size-${r}`],n&&wr["is-disabled"],i&&wr["is-borderless"],t),...d,children:[yp.Children.count(s)>0&&(0,wp.jsx)("div",{className:wr["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,yp.Children.count(l)>0&&(0,wp.jsx)("div",{className:wr["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var g7,h7,__,b7=a(()=>{"use strict";we();g7=c(ye(),1);v_();h7=c(S(),1),__=(0,g7.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,h7.jsx)("div",{ref:r,className:G(wr["input-layout-slot"],wr[`is-padding-${t}`],o),...n})});__.displayName="InputLayout.Slot"});var zn,Vc=a(()=>{"use strict";m7();b7();zn=Object.assign(f7,{Slot:__})});function x7(e){return e==null?"":String(e)}function y7(e){let{type:t,value:o,defaultValue:n,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,l=s&&o===void 0,d=(0,Hc.useRef)(null),[p,f]=(0,Hc.useState)(()=>x7(n));(0,Hc.useEffect)(()=>{let h=d.current;if(!l||!h)return;f(h.value);let b=g=>{g.target===h.form&&setTimeout(()=>f(h.value))},{ownerDocument:v}=h;return v.addEventListener("reset",b),()=>v.removeEventListener("reset",b)},[l]);let u=(h,b)=>{l&&f(h),i?.(h,b)},m=l?p:x7(o);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:u}}var Hc,w7=a(()=>{"use strict";Hc=c(ye(),1)});var v7,_7,S_,qi,S7=a(()=>{"use strict";Im();we();v7=c(Kr(),1),_7=c(ye(),1);nr();Ed();p7();Vc();w7();S_=c(S(),1),qi=(0,_7.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,"aria-valuetext":s,onValueChange:l,...d},p){let{ref:f,...u}=y7({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:l}),m=(0,v7.useMergeRefs)([p,f]);return(0,S_.jsx)(zn,{className:G(x_.layout,ji["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:d.disabled,prefix:n,suffix:r,children:(0,S_.jsx)(xd,{ref:m,className:G(Bt.input,x_.input),...u,...d})})})});var Th=a(()=>{"use strict";S7()});function C_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&TX(document)),e.__wpStyleRuntime}function EX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${R_}]`))if(o.getAttribute(R_)===t)return!0;return!1}function R7(e,t,o){if(!e.head)return;let n=C_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(EX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(R_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function TX(e){let t=C_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)R7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function PX(e,t){let o=C_();o.styles.set(e,t);for(let n of o.documents.keys())R7(n,e,t)}var R_,C7,k7=a(()=>{"use strict";R_="data-wp-hash";typeof process>"u",PX("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");C7={"search-icon":"c77daded24059704__search-icon"}});function E_(){return(0,k_.jsx)(zn.Slot,{padding:"minimal",children:(0,k_.jsx)(qe,{icon:Ys,className:C7["search-icon"]})})}var k_,E7=a(()=>{"use strict";et();zi();Vc();k7();k_=c(S(),1)});var T7=a(()=>{"use strict";E7()});function P_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&NX(document)),e.__wpStyleRuntime}function IX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${T_}]`))if(o.getAttribute(T_)===t)return!0;return!1}function P7(e,t,o){if(!e.head)return;let n=P_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(IX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(T_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function NX(e){let t=P_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)P7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function AX(e,t){let o=P_();o.styles.set(e,t);for(let n of o.documents.keys())P7(n,e,t)}var T_,ea,I7=a(()=>{"use strict";T_="data-wp-hash";typeof process>"u",AX("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");ea={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var N7,I_,MX,A7,M7=a(()=>{"use strict";we();gn();N7=c(ye(),1);Fr();Eh();I_=c(S(),1),MX=e=>(0,I_.jsx)(yn,{...e,direction:"column",gap:"sm"}),A7=(0,N7.forwardRef)(function({className:t,render:o=MX,...n},r){return(0,I_.jsx)(St.Root,{ref:r,className:G(lo["box-sizing"],t),render:o,...n})})});var O7,D7,L7,F7=a(()=>{"use strict";gn();O7=c(ye(),1),D7=c(S(),1),L7=(0,O7.forwardRef)(function(t,o){return(0,D7.jsx)(St.Item,{ref:o,...t})})});function A_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&DX(document)),e.__wpStyleRuntime}function OX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${N_}]`))if(o.getAttribute(N_)===t)return!0;return!1}function V7(e,t,o){if(!e.head)return;let n=A_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(OX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function DX(e){let t=A_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)V7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function LX(e,t){let o=A_();o.styles.set(e,t);for(let n of o.documents.keys())V7(n,e,t)}var N_,vr,vp=a(()=>{"use strict";N_="data-wp-hash";typeof process>"u",LX("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');vr={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var H7,M_,B7,j7=a(()=>{"use strict";we();gn();H7=c(ye(),1);vp();hp();M_=c(S(),1),B7=(0,H7.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,M_.jsx)(St.Label,{ref:i,className:G(vr.label,n&&vr[`is-${n}`],t),...r});return o?(0,M_.jsx)(Xs,{render:s}):s})});var z7,U7,W7,$7=a(()=>{"use strict";we();gn();z7=c(ye(),1);nr();vp();U7=c(S(),1),W7=(0,z7.forwardRef)(function({className:t,...o},n){return(0,U7.jsx)(St.Description,{ref:n,className:G(Bt.p,vr.description,t),...o})})});var G7,q7,Yi,Y7,K7=a(()=>{"use strict";we();gn();G7=c(ye(),1),q7=c($e(),1);vp();hp();Yi=c(S(),1),Y7=(0,G7.forwardRef)(function({className:t,...o},n){return(0,Yi.jsxs)(Yi.Fragment,{children:[(0,Yi.jsx)(Xs,{render:(0,Yi.jsx)(St.Description,{}),children:(0,q7.__)("More details follow the field.")}),(0,Yi.jsx)("div",{ref:n,className:G(vr.description,t),...o})]})})});var X7,Z7,J7,Q7=a(()=>{"use strict";gn();X7=c(ye(),1),Z7=c(S(),1),J7=(0,X7.forwardRef)(function(t,o){return(0,Z7.jsx)(St.Control,{ref:o,...t})})});var eD,O_,tD=a(()=>{"use strict";br();we();eD=c(ye(),1);vp();O_=(0,eD.forwardRef)(function({className:t,render:o,variant:n,...r},i){return ho({defaultTagName:"span",render:o,ref:i,props:ot(r,{className:G(vr.label,n&&vr[`is-${n}`],t)})})});O_.displayName="Field.VisualLabel"});var Ct={};wt(Ct,{Control:()=>J7,Description:()=>W7,Details:()=>Y7,Item:()=>L7,Label:()=>B7,Root:()=>A7,VisualLabel:()=>O_});var oD=a(()=>{"use strict";M7();F7();j7();$7();K7();Q7();tD()});var nD,rD,_p,D_=a(()=>{"use strict";go();we();nD=c(ye(),1);xr();rD=c(S(),1),_p=(0,nD.forwardRef)(function({className:t,children:o,...n},r){return(0,rD.jsx)(ze.Group,{className:G(rt.group,t),ref:r,...n,children:o})})});var iD,L_,Sp,F_=a(()=>{"use strict";go();we();iD=c(ye(),1);Oc();xr();L_=c(S(),1),Sp=(0,iD.forwardRef)(function({className:t,children:o,...n},r){return(0,L_.jsx)(Qr,{variant:"heading-sm",className:G(rt["group-label"],t),render:(0,L_.jsx)(ze.GroupLabel,{ref:r,...n}),children:o})})});var sD,aD,cD,ta,Ph=a(()=>{"use strict";we();sD=c(ye(),1);Oc();xr();aD=c(S(),1),cD=Symbol(),ta=(0,sD.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,aD.jsx)(Qr,{ref:o,variant:"body-sm",className:G(rt["item-description"],n),...i})})});var lD,V_,oa,Ih=a(()=>{"use strict";go();we();lD=c(ye(),1);Oc();xr();V_=c(S(),1),oa=(0,lD.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,V_.jsx)(Qr,{ref:i,variant:"body-md",render:(0,V_.jsx)(ze.ItemText,{render:n}),className:G(rt["item-label"],o),...r,children:t})})});var dD,Bc,FX,pD,uD=a(()=>{"use strict";go();we();dD=c(ye(),1);et();Q8();nr();xr();Fr();zi();Ph();Ih();Bc=c(S(),1),FX={Label:oa,Description:ta,descriptionValidationToken:cD,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},pD=(0,dD.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:f,itemAriaProps:u}=D1(r,FX,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,Bc.jsxs)(ze.Item,{className:G(Bt.div,lo["box-sizing"],rt.item,n==="small"&&rt["is-size-small"],t),value:o,ref:p,...u,...d,children:[(0,Bc.jsx)("span",{className:rt["item-icon"],children:(0,Bc.jsx)(qe,{icon:Ld,className:rt["item-indicator-icon"],size:20})}),(0,Bc.jsx)("div",{className:rt["item-text"],children:f})]})})});var fD,mD,Nh,H_=a(()=>{"use strict";go();fD=c(ye(),1);G1();mD=c(S(),1),Nh=(0,fD.forwardRef)(function({container:t,...o},n){return(0,mD.jsx)(ze.Portal,{container:t===void 0?Sh():t,...o,ref:n})})});function j_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&HX(document)),e.__wpStyleRuntime}function VX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${B_}]`))if(o.getAttribute(B_)===t)return!0;return!1}function gD(e,t,o){if(!e.head)return;let n=j_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(VX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function HX(e){let t=j_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)gD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function BX(e,t){let o=j_();o.styles.set(e,t);for(let n of o.documents.keys())gD(n,e,t)}var B_,Ah,z_=a(()=>{"use strict";B_="data-wp-hash";typeof process>"u",BX("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Ah={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var hD,bD,Mh,U_=a(()=>{"use strict";we();go();hD=c(ye(),1);Fr();xr();z_();uO();bD=c(S(),1),Mh=(0,hD.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,bD.jsx)(ze.Positioner,{...pO,...n,alignItemWithTrigger:o,ref:r,className:G(lo["box-sizing"],Ah.positioner,o&&rt["is-align-item-with-trigger"],t)})})});var xD,Rp,yD,wD=a(()=>{"use strict";go();we();xD=c(ye(),1);H_();U_();H1();xr();aO();z_();Rp=c(S(),1),yD=(0,xD.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,Rp.jsx)(ze.Popup,{ref:l,className:G(rt.popup,sO(r),t),...s,children:(0,Rp.jsx)(ze.List,{className:G(rt["list-chrome"],rt["list-scroller"],Ah.list),children:i})}),p=Dc(n,(0,Rp.jsx)(Mh,{}),d);return Dc(o,(0,Rp.jsx)(Nh,{}),p)})});function vD(e){let t=gO(e);return(0,W_.jsx)(Rh,{children:(0,W_.jsx)(ze.Root,{...e,...t})})}var W_,_D=a(()=>{"use strict";go();q1();hO();W_=c(S(),1)});var SD,RD,Oh,$_=a(()=>{"use strict";go();we();SD=c(ye(),1);xr();RD=c(S(),1),Oh=(0,SD.forwardRef)(function({className:t,orientation:o,...n},r){return(0,RD.jsx)(ze.Separator,{ref:r,className:G(rt.separator,t),...n})})});var CD,kD,jc,ED,TD=a(()=>{"use strict";go();we();CD=c(ye(),1);et();kD=c($e(),1);Ed();I7();Vc();zi();jc=c(S(),1),ED=(0,CD.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,kD.__)("Select"),...s},l){return(0,jc.jsx)(zn,{className:G(ji["outset-ring--focus-within-except-active"],ea["trigger-wrapper"],n==="minimal"&&ea["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,jc.jsxs)(ze.Trigger,{...s,className:G(ea.trigger,n==="minimal"&&ea["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,jc.jsx)(ze.Value,{placeholder:i,className:ea["trigger-value"],children:r}),(0,jc.jsx)(qe,{className:ea["trigger-caret"],icon:$s,size:18})]})})})});var Un={};wt(Un,{Group:()=>_p,GroupLabel:()=>Sp,Item:()=>pD,ItemDescription:()=>ta,ItemLabel:()=>oa,Popup:()=>yD,Portal:()=>Nh,Positioner:()=>Mh,Root:()=>vD,Separator:()=>Oh,Trigger:()=>ED});var PD=a(()=>{"use strict";D_();F_();uD();Ph();Ih();wD();H_();U_();_D();$_();TD()});function q_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&zX(document)),e.__wpStyleRuntime}function jX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${G_}]`))if(o.getAttribute(G_)===t)return!0;return!1}function ID(e,t,o){if(!e.head)return;let n=q_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(jX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function zX(e){let t=q_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)ID(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function UX(e,t){let o=q_();o.styles.set(e,t);for(let n of o.documents.keys())ID(n,e,t)}var G_,Y_,ND=a(()=>{"use strict";G_="data-wp-hash";typeof process>"u",UX("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");Y_={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function WX(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Lh,zc,Dh,Cp,Fh,AD=a(()=>{"use strict";we();Lh=c(Kr(),1),zc=c(ye(),1),Dh=c($e(),1);et();l_();Th();Vc();T7();ND();Cp=c(S(),1);Fh=(0,zc.forwardRef)(function({className:t,"aria-label":o,placeholder:n=(0,Dh.__)("Search"),autoComplete:r="off",...i},s){let l=(0,zc.useRef)(null),d=(0,Lh.useMergeRefs)([l,s]),[p,f]=(0,zc.useState)(!1);(0,Lh.useIsomorphicLayoutEffect)(()=>{f(!!l.current?.labels?.length)});let u=()=>{let m=l.current;m&&(m.focus(),WX(m))};return(0,Cp.jsx)(qi,{ref:d,type:"search",className:G(Y_["search-input"],t),"aria-label":o??(p?void 0:(0,Dh.__)("Search")),placeholder:n,autoComplete:r,prefix:(0,Cp.jsx)(E_,{}),suffix:(0,Cp.jsx)(zn.Slot,{padding:"minimal",className:Y_["clear-slot"],children:(0,Cp.jsx)(Ue,{icon:k0,label:(0,Dh.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var MD=a(()=>{"use strict";AD()});function X_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&GX(document)),e.__wpStyleRuntime}function $X(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${K_}]`))if(o.getAttribute(K_)===t)return!0;return!1}function OD(e,t,o){if(!e.head)return;let n=X_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if($X(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(K_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function GX(e){let t=X_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)OD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function qX(e,t){let o=X_();o.styles.set(e,t);for(let n of o.documents.keys())OD(n,e,t)}var K_,Ki,DD=a(()=>{"use strict";K_="data-wp-hash";typeof process>"u",qX("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');Ki={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var LD,na,ei,YX,KX,Vh,FD=a(()=>{"use strict";Av();we();LD=c(ye(),1),na=c(ne(),1);Fr();DD();ei=c(S(),1),YX=(0,ei.jsx)(na.SVG,{className:G(Ki.label,Ki["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,ei.jsx)(na.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),KX=(0,ei.jsx)(na.SVG,{className:G(Ki.label,Ki["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,ei.jsx)(na.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Vh=(0,LD.forwardRef)(function({className:t,...o},n){return(0,ei.jsxs)(Sd.Root,{ref:n,className:G(lo["box-sizing"],Ki.root,t),...o,children:[(0,ei.jsxs)("span",{className:Ki.labels,children:[YX,KX]}),(0,ei.jsx)(Sd.Thumb,{className:Ki.thumb})]})})});var VD=a(()=>{"use strict";FD()});function J_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ZX(document)),e.__wpStyleRuntime}function XX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Z_}]`))if(o.getAttribute(Z_)===t)return!0;return!1}function HD(e,t,o){if(!e.head)return;let n=J_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(XX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Z_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function ZX(e){let t=J_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)HD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function JX(e,t){let o=J_();o.styles.set(e,t);for(let n of o.documents.keys())HD(n,e,t)}var Z_,Q_,BD=a(()=>{"use strict";Z_="data-wp-hash";typeof process>"u",JX("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");Q_={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var tS,eS,QX,Hh,jD=a(()=>{"use strict";br();we();tS=c(ye(),1);BD();Th();nr();eS=c(S(),1),QX=(0,tS.forwardRef)(function({render:t,...o},n){return ho({render:t,defaultTagName:"textarea",ref:n,props:o})}),Hh=(0,tS.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,eS.jsx)(qi,{ref:f,className:G(Q_.wrapper,t),style:l,render:(0,eS.jsx)(QX,{className:G(Bt.textarea,Q_.textarea),rows:s,...p,render:i}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var zD=a(()=>{"use strict";jD()});var Xi=a(()=>{"use strict";oD();Th();Vc();PD();MD();VD();zD()});var UD=a(()=>{"use strict"});function nS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&tZ(document)),e.__wpStyleRuntime}function eZ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${oS}]`))if(o.getAttribute(oS)===t)return!0;return!1}function WD(e,t,o){if(!e.head)return;let n=nS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(eZ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(oS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function tZ(e){let t=nS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)WD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function oZ(e,t){let o=nS();o.styles.set(e,t);for(let n of o.documents.keys())WD(n,e,t)}var oS,$D,GD=a(()=>{"use strict";oS="data-wp-hash";typeof process>"u",oZ("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");$D={root:"df5861c8fb684609__root"}});var qD,ra,kp,YD=a(()=>{"use strict";we();qD=c(ye(),1);Xi();GD();ra=c(S(),1),kp=(0,qD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ra.jsxs)(Ct.Root,{className:G($D.root,t),children:[(0,ra.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,ra.jsx)(qi,{ref:l,...s}),n&&(0,ra.jsx)(Ct.Description,{children:n}),r&&(0,ra.jsx)(Ct.Details,{children:r})]})})});var KD=a(()=>{"use strict";YD()});var XD=a(()=>{"use strict"});var ZD,JD,Ep,rS=a(()=>{"use strict";ZD=c(ye(),1);Xi();JD=c(S(),1),Ep=(0,ZD.forwardRef)(function(t,o){return(0,JD.jsx)(Un.Item,{ref:o,...t})})});var QD,eL,Tp,iS=a(()=>{"use strict";QD=c(ye(),1);Xi();eL=c(S(),1),Tp=(0,QD.forwardRef)(function(t,o){return(0,eL.jsx)(Un.Trigger,{ref:o,...t})})});var tL,vn,nZ,oL,nL=a(()=>{"use strict";br();tL=c(ye(),1);Xi();rS();iS();vn=c(S(),1),nZ=(0,vn.jsx)(Tp,{}),oL=(0,tL.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:f="default",trigger:u,...m},h){let b=ho({render:u??nZ,ref:h,props:{placeholder:d,size:f}});return(0,vn.jsxs)(Ct.Root,{className:t,children:[(0,vn.jsx)(Ct.Label,{hideFromVision:l,children:r}),(0,vn.jsxs)(Un.Root,{items:n,...m,children:[b,(0,vn.jsx)(Un.Popup,{width:p,children:o!==void 0?o:n?.map(v=>(0,vn.jsxs)(Ep,{value:v,label:v.label,disabled:v.disabled,children:[(0,vn.jsx)(Un.ItemLabel,{children:v.label}),v.description?(0,vn.jsx)(Un.ItemDescription,{children:v.description}):null]},v.value??"null"))})]}),i&&(0,vn.jsx)(Ct.Description,{children:i}),s&&(0,vn.jsx)(Ct.Details,{children:s})]})})});var rL,iL=a(()=>{"use strict";nL();D_();F_();Ph();Ih();$_();rS();iS();Tp.displayName="SelectControl.Trigger";_p.displayName="SelectControl.Group";Sp.displayName="SelectControl.GroupLabel";Ep.displayName="SelectControl.Item";oa.displayName="SelectControl.ItemLabel";ta.displayName="SelectControl.ItemDescription";rL=Object.assign(oL,{Trigger:Tp,Group:_p,GroupLabel:Sp,Item:Ep,ItemLabel:oa,ItemDescription:ta,Separator:Oh})});function aS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&iZ(document)),e.__wpStyleRuntime}function rZ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${sS}]`))if(o.getAttribute(sS)===t)return!0;return!1}function sL(e,t,o){if(!e.head)return;let n=aS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(rZ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(sS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function iZ(e){let t=aS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)sL(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function sZ(e,t){let o=aS();o.styles.set(e,t);for(let n of o.documents.keys())sL(n,e,t)}var sS,Pp,aL=a(()=>{"use strict";sS="data-wp-hash";typeof process>"u",sZ("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Pp={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Bh,_n,aZ,cZ,cS,cL=a(()=>{"use strict";we();Bh=c(ye(),1);Xi();Eh();aL();_n=c(S(),1),aZ=(0,_n.jsx)(yn,{gap:"sm",align:"start"}),cZ=({isStack:e,...t})=>e?(0,_n.jsx)(yn,{direction:"column",gap:"xs",...t}):(0,_n.jsx)(Bh.Fragment,{...t}),cS=(0,Bh.forwardRef)(function({label:t,description:o,details:n,hideLabelFromVision:r,className:i,name:s,...l},d){let p=!!o||!!n;return(0,_n.jsxs)(Ct.Root,{name:s,className:G(Pp.root,i),render:aZ,children:[(0,_n.jsx)("div",{className:Pp["switch-wrapper"],children:(0,_n.jsx)(Vh,{ref:d,className:Pp.switch,...l})}),(0,_n.jsxs)(cZ,{isStack:p,children:[(0,_n.jsx)(Ct.Label,{variant:"plain",hideFromVision:r,className:Pp.label,children:t}),o&&(0,_n.jsx)(Ct.Description,{children:o}),n&&(0,_n.jsx)(Ct.Details,{children:n})]})]})})});var lL=a(()=>{"use strict";cL()});var dL,ia,lS,pL=a(()=>{"use strict";dL=c(ye(),1);Xi();ia=c(S(),1),lS=(0,dL.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ia.jsxs)(Ct.Root,{className:t,children:[(0,ia.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,ia.jsx)(Hh,{ref:l,...s}),n&&(0,ia.jsx)(Ct.Description,{children:n}),r&&(0,ia.jsx)(Ct.Details,{children:r})]})})});var uL=a(()=>{"use strict";pL()});var fL=a(()=>{"use strict"});var mL=a(()=>{"use strict"});var gL=a(()=>{"use strict";fL();mL()});var hL=a(()=>{"use strict";Xi();UD();KD();XD();iL();lL();uL();gL()});var bL=a(()=>{"use strict"});var vt=a(()=>{"use strict";c7();Qv();n7();l7();hL();zi();l_();n_();bL();qv();Eh();Oc();hp()});var At=Ze((a9e,xL)=>{"use strict";xL.exports=window.wp.components});var jh=Ze((c9e,yL)=>{"use strict";yL.exports=window.wp.commands});var Uc=Ze((l9e,wL)=>{"use strict";wL.exports=window.wp.notices});var dS=Ze((d9e,vL)=>{"use strict";vL.exports=window.wp.plugins});var _L,Wc,zh=a(()=>{"use strict";_L=c(P(),1),Wc=(0,_L.createContext)({})});function RL({title:e,...t}){let o=(0,SL.useMemo)(()=>({title:e}),[e]);return(0,pS.jsx)(mo.Root,{...t,children:(0,pS.jsx)(Wc.Provider,{value:o,children:t.children})})}var SL,pS,CL=a(()=>{"use strict";Fi();SL=c(P(),1);zh();pS=c(S(),1)});var kL,TL,EL,PL=a(()=>{"use strict";kL=c(P(),1);Fi();TL=c(S(),1),EL=(0,kL.forwardRef)(function(t,o){return(0,TL.jsx)(mo.Trigger,{ref:o,...t})})});var _r,Ip=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}_r={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Uh,Np,IL,NL=a(()=>{"use strict";Uh=c(P(),1);we();Fi();Ip();zh();Np=c(S(),1),IL=(0,Uh.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,Uh.useContext)(Wc);return(0,Np.jsxs)(mo.Portal,{children:[(0,Np.jsx)(mo.Backdrop,{className:_r.backdrop}),(0,Np.jsx)(mo.Popup,{ref:i,className:G(_r.popup,t,o&&_r[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var AL,OL,ML,DL=a(()=>{"use strict";AL=c(P(),1);we();Ip();OL=c(S(),1),ML=(0,AL.forwardRef)(function({className:t,...o},n){return(0,OL.jsx)("div",{ref:n,className:G(_r.header,t),...o})})});var Wh,FL,LL,VL=a(()=>{"use strict";Wh=c(P(),1);Fi();Ip();zh();FL=c(S(),1),LL=(0,Wh.forwardRef)(function(t,o){let{title:n}=(0,Wh.useContext)(Wc);return(0,FL.jsx)(mo.Title,{ref:o,className:_r.heading,...t,children:n})})});var HL,BL,uS,jL,zL=a(()=>{"use strict";HL=c(P(),1);Fi();et();BL=c($e(),1);vt();uS=c(S(),1),jL=(0,HL.forwardRef)(function(t,o){return(0,uS.jsx)(mo.Close,{ref:o,render:(0,uS.jsx)(Ue,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:T0,label:(0,BL.__)("Close","wpds")})})})});var UL,fS,WL,$L=a(()=>{"use strict";UL=c(P(),1);Fi();vt();fS=c(S(),1),WL=(0,UL.forwardRef)(function({render:t,...o},n){return(0,fS.jsx)(mo.Close,{ref:n,render:(0,fS.jsx)(bo,{render:t}),...o})})});var GL,YL,qL,KL=a(()=>{"use strict";GL=c(P(),1);we();Ip();YL=c(S(),1),qL=(0,GL.forwardRef)(function({className:t,children:o,...n},r){return(0,YL.jsx)("div",{ref:r,className:G(_r.footer,t),...n,children:o})})});var ti={};wt(ti,{Action:()=>WL,CloseIcon:()=>jL,Footer:()=>qL,Header:()=>ML,Heading:()=>LL,Popup:()=>IL,Root:()=>RL,Trigger:()=>EL});var XL=a(()=>{"use strict";CL();PL();NL();DL();VL();zL();$L();KL()});var ZL=a(()=>{"use strict"});var Sr,$c=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Sr={"box-sizing":"kgxacW-box-sizing"}});var $h,mS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}$h={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var JL=a(()=>{"use strict"});var oi,gS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}oi={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var QL,e3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}QL={input:"d-Zr1W-input"}});var ni,hS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ni={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function o3(){return(0,Gh.useContext)(t3)}function bS({type:e,children:t}){return t==null?null:(0,n3.jsx)(t3.Provider,{value:e,children:t})}var Gh,n3,t3,xS=a(()=>{"use strict";Gh=c(P(),1),n3=c(S(),1),t3=(0,Gh.createContext)(null)});var r3,Ap,i3,s3=a(()=>{"use strict";we();r3=c(P(),1);$c();hS();xS();Ap=c(S(),1),i3=(0,r3.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Ap.jsxs)("div",{ref:p,className:G(Sr["box-sizing"],ni["input-layout"],ni[`is-size-${r}`],n&&ni["is-disabled"],i&&ni["is-borderless"],t),...d,children:[(0,Ap.jsx)(bS,{type:"prefix",children:s}),o,(0,Ap.jsx)(bS,{type:"suffix",children:l})]})})});var a3,c3,yS,l3=a(()=>{"use strict";we();a3=c(P(),1);hS();xS();c3=c(S(),1),yS=(0,a3.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=o3(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,c3.jsx)("div",{ref:i,className:G(ni["input-layout-slot"],ni[`is-${l}`],o!=="default"&&ni[`is-padding-${o}`],n),...r})});yS.displayName="InputLayout.Slot"});var qh,Yh=a(()=>{"use strict";s3();l3();qh=Object.assign(i3,{Slot:yS})});var d3,wS,vS,p3=a(()=>{"use strict";Im();we();d3=c(P(),1);mS();e3();Yh();wS=c(S(),1),vS=(0,d3.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,wS.jsx)(qh,{className:G($h["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,wS.jsx)(xd,{ref:l,className:QL.input,...s})})})});var _S=a(()=>{"use strict";p3()});var u3,f3=a(()=>{"use strict";u3=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var Zi,m3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Zi={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var g3=a(()=>{"use strict"});var Kh,h3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Kh={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var b3,pZ,Co,x3=a(()=>{"use strict";b3=c(P(),1);br();we();h3();pZ=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,Co=(0,b3.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=G(Kh.stack,Kh[`is-direction-${t}`],Kh[`is-${i}`]),f={"--wp-ui-stack-gap":pZ(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return ho({render:s,ref:d,props:ot({style:f,className:p},l)})})});var SS=a(()=>{"use strict";x3()});var y3,RS,uZ,w3,v3=a(()=>{"use strict";we();gn();y3=c(P(),1);$c();SS();RS=c(S(),1),uZ=e=>(0,RS.jsx)(Co,{...e,direction:"column",gap:2}),w3=(0,y3.forwardRef)(function({className:t,render:o=uZ,...n},r){return(0,RS.jsx)(St.Root,{ref:r,className:G(Sr["box-sizing"],t),render:o,...n})})});var Mp,CS=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Mp={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var _3,R3,S3,C3=a(()=>{"use strict";we();gn();_3=c(P(),1);CS();R3=c(S(),1),S3=(0,_3.forwardRef)(function({className:t,variant:o,...n},r){return(0,R3.jsx)(St.Label,{ref:r,className:G(Mp.label,o&&Mp[`is-${o}`],t),...n})})});var k3,T3,E3,P3=a(()=>{"use strict";we();gn();k3=c(P(),1);CS();T3=c(S(),1),E3=(0,k3.forwardRef)(function({className:t,...o},n){return(0,T3.jsx)(St.Description,{ref:n,className:G(Mp.description,t),...o})})});var I3=a(()=>{"use strict"});var N3=a(()=>{"use strict"});var A3=a(()=>{"use strict"});var M3,O3,G8e,D3=a(()=>{"use strict";hv();M3=c(P(),1),O3=c(S(),1),G8e=(0,M3.forwardRef)(function(t,o){return(0,O3.jsx)(gv,{ref:o,...t})})});var L3,Op,F3,V3=a(()=>{"use strict";go();we();L3=c(P(),1);et();vt();gS();$c();Op=c(S(),1),F3=(0,L3.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,Op.jsxs)(ze.Item,{className:G(Sr["box-sizing"],oi.item,oi["is-default"],oi[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,Op.jsx)(qe,{icon:Ld,className:G(oi["item-indicator-icon"]),size:n==="small"?20:24}),(0,Op.jsx)(ze.ItemText,{children:r})]})})});var H3,B3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}H3={positioner:"wLaC4W-positioner"}});var j3,z3,sa,U3,W3=a(()=>{"use strict";go();we();j3=c(P(),1),z3=c(ka(),1);gS();$c();B3();f3();sa=c(S(),1),U3=(0,j3.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,sa.jsx)(ze.Portal,{children:(0,sa.jsx)(ze.Positioner,{...u3,alignItemWithTrigger:!1,style:n,className:G(Sr["box-sizing"],H3.positioner,t),children:(0,sa.jsx)(z3.ThemeProvider,{children:(0,sa.jsx)(ze.Popup,{ref:i,className:oi.popup,...r,children:(0,sa.jsx)(ze.List,{className:oi.list,children:(0,sa.jsx)("div",{className:oi["list-scrollable-container"],children:o})})})})})})})});function $3(e){return(0,G3.jsx)(ze.Root,{...e})}var G3,q3=a(()=>{"use strict";go();G3=c(S(),1)});var Y3,Gc,K3,X3=a(()=>{"use strict";go();we();Y3=c(P(),1);et();vt();mS();m3();Yh();Gc=c(S(),1),K3=(0,Y3.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,Gc.jsx)(qh,{className:G($h["outset-ring--focus-within-except-active"],Zi["trigger-wrapper"],n==="minimal"&&Zi["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Gc.jsxs)(ze.Trigger,{...i,className:G(Zi.trigger,n==="minimal"&&Zi["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,Gc.jsx)(ze.Value,{className:l=>G(Zi["trigger-value"],l.value===""&&Zi["is-placeholder"]),children:r}),(0,Gc.jsx)(qe,{className:Zi["trigger-caret"],icon:$s,size:18})]})})})});var Ji={};wt(Ji,{Item:()=>F3,Popup:()=>U3,Root:()=>$3,Trigger:()=>K3});var Z3=a(()=>{"use strict";V3();W3();q3();X3()});var kS,J3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}kS={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Xh,ES,gZ,TOe,Q3=a(()=>{"use strict";we();Xh=c(P(),1);br();J3();_S();ES=c(S(),1),gZ=(e,t)=>function(n){return typeof e=="function"?e(ot(n,t)):(0,Xh.cloneElement)(e,ot(n,t))},TOe=(0,Xh.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,ES.jsx)(vS,{className:G(kS.wrapper,t),style:l,render:gZ(i||(u=>(0,ES.jsx)("textarea",{...u})),{className:kS.textarea,ref:f,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var Zh=a(()=>{"use strict";JL();g3();I3();N3();_S();Yh();A3();D3();Z3();Q3()});var eF=a(()=>{"use strict"});function tF({className:e,label:t,description:o,children:n}){return(0,Dp.jsxs)(w3,{className:e,children:[(0,Dp.jsx)(S3,{children:t}),n,o&&(0,Dp.jsx)(E3,{children:o})]})}var Dp,oF=a(()=>{"use strict";v3();C3();P3();Dp=c(S(),1)});var nF=a(()=>{"use strict"});var rF=a(()=>{"use strict"});var Jh,TS,iF,PS=a(()=>{"use strict";Jh=c(P(),1),TS=(0,Jh.createContext)(void 0),iF=()=>(0,Jh.useContext)(TS)});var sF,aF,Lp,IS=a(()=>{"use strict";sF=c(P(),1);Zh();PS();aF=c(S(),1),Lp=(0,sF.forwardRef)(function({size:t,...o},n){let r=iF(),i=t??r;return(0,aF.jsx)(Ji.Item,{size:i,ref:n,...o})})});var cF,Qi,lF,dF=a(()=>{"use strict";cF=c(P(),1);Zh();oF();PS();IS();Qi=c(S(),1),lF=(0,cF.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,Qi.jsx)(tF,{className:t,label:r,description:i,children:(0,Qi.jsxs)(Ji.Root,{items:n,inputRef:p,...d,children:[(0,Qi.jsx)(Ji.Trigger,{size:s,children:l}),(0,Qi.jsx)(Ji.Popup,{children:(0,Qi.jsx)(TS.Provider,{value:s,children:o||n?.map(f=>(0,Qi.jsx)(Lp,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var t7e,pF=a(()=>{"use strict";dF();IS();Lp.displayName="SelectControl.Item";t7e=Object.assign(lF,{Item:Lp})});var uF=a(()=>{"use strict"});var fF=a(()=>{"use strict";Zh();eF();nF();rF();pF();uF()});var mF=a(()=>{"use strict"});var NS,gF=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}NS={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var hF,bF,Fp,xF,yF=a(()=>{"use strict";hF=c(P(),1);we();jn();bF=c(ka(),1);$c();gF();Fp=c(S(),1),xF=(0,hF.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,Fp.jsx)(Rt.Portal,{children:(0,Fp.jsx)(Rt.Positioner,{align:t,side:o,sideOffset:n,style:s,className:G(Sr["box-sizing"],i,NS.positioner),children:(0,Fp.jsx)(bF.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Fp.jsx)(Rt.Popup,{ref:d,className:NS.popup,...l,children:r})})})})})});var wF,_F,vF,SF=a(()=>{"use strict";wF=c(P(),1);jn();_F=c(S(),1),vF=(0,wF.forwardRef)(function({children:t,...o},n){return(0,_F.jsx)(Rt.Trigger,{ref:n,...o,children:t})})});function RF(e){return(0,CF.jsx)(Rt.Root,{...e})}var CF,kF=a(()=>{"use strict";jn();CF=c(S(),1)});function EF({children:e,...t}){return(0,TF.jsx)(Rt.Provider,{...t,children:e})}var TF,PF=a(()=>{"use strict";jn();TF=c(S(),1)});var aa={};wt(aa,{Popup:()=>xF,Provider:()=>EF,Root:()=>RF,Trigger:()=>vF});var IF=a(()=>{"use strict";yF();SF();kF();PF()});var es=a(()=>{"use strict";XL();ZL();fF();SS();mF();IF()});function bZ(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function xZ(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function yZ(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function wZ(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function vZ(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function _Z(e=NF,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...NF,...t.context}}return e}function SZ(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function RZ(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function CZ(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var AF,NF,MF,OF=a(()=>{"use strict";AF=c(Be(),1);NF={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};MF=(0,AF.combineReducers)({routes:bZ,menuItems:xZ,metaMenuItems:yZ,dashboardWidgetTypes:wZ,dashboardDefaultLayout:vZ,dashboardContext:_Z,nudges:SZ,dashboardNotices:RZ,modals:CZ})});var AS={};wt(AS,{registerDashboardNotice:()=>LZ,registerMenuItem:()=>TZ,registerModal:()=>BZ,registerRoute:()=>kZ,registerSiteHubHelpMenuItem:()=>PZ,setDashboardContext:()=>OZ,setDashboardDefaultLayout:()=>HZ,setDashboardWidgetTypes:()=>MZ,setNudges:()=>DZ,unregisterDashboardNotice:()=>FZ,unregisterMenuItem:()=>NZ,unregisterModal:()=>jZ,unregisterRoute:()=>EZ,unregisterSiteHubHelpMenuItem:()=>IZ,updateDashboardNotice:()=>VZ,updateMenuItem:()=>AZ});function kZ(e){return{type:"REGISTER_ROUTE",route:e}}function EZ(e){return{type:"UNREGISTER_ROUTE",path:e}}function TZ(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function PZ(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function IZ(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function NZ(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function AZ(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function MZ(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function OZ(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function DZ(e){return{type:"SET_NUDGES",nudges:e}}function LZ(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function FZ(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function VZ(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function HZ(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function BZ(e){return{type:"REGISTER_MODAL",modal:e}}function jZ(e){return{type:"UNREGISTER_MODAL",id:e}}var DF=a(()=>{"use strict"});function LF(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var FF=a(()=>{"use strict"});var MS={};wt(MS,{getCurrentNudge:()=>YZ,getDashboardContext:()=>$Z,getDashboardDefaultLayout:()=>GZ,getDashboardNotices:()=>QZ,getDashboardWidgetTypes:()=>WZ,getMenuItems:()=>UZ,getMetaMenuItems:()=>ZZ,getModals:()=>eJ,getNudgeByType:()=>KZ,getNudges:()=>qZ,getRoutes:()=>zZ,getSettingsRoute:()=>JZ});function zZ(e){return e.routes}function UZ(e){return e.menuItems}function WZ(e){return e.dashboardWidgetTypes}function $Z(e){return e.dashboardContext}function GZ(e){return e.dashboardDefaultLayout}function qZ(e){return e.nudges}function YZ(e){return e.nudges[0]??null}function KZ(e,t){return e.nudges?.find(n=>n.type===t)??null}function JZ(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function QZ(e){return e.dashboardNotices}function eJ(e){return e.modals}var VF,XZ,ZZ,HF=a(()=>{"use strict";VF=c(Be(),1);FF();XZ=[],ZZ=(0,VF.createSelector)((e,t)=>LF(e.metaMenuItems).find(({id:r})=>r===t)?.children??XZ,e=>[e.metaMenuItems])});var Qh,tJ,oJ,ke,Jo=a(()=>{"use strict";Qh=c(Be(),1);OF();DF();HF();tJ="spacepress-admin",oJ={reducer:MF,actions:AS,selectors:MS},ke=(0,Qh.createReduxStore)(tJ,oJ);(0,Qh.register)(ke)});var lV=Ze((PDe,cV)=>{"use strict";cV.exports=window.wp.htmlEntities});var pV=Ze((IDe,dV)=>{"use strict";dV.exports=window.wp.keycodes});function BS(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(uV);for(let n of Object.values(uV)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function jS(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function fV(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function ii(e,t,o=4.5){let n=fV(jS(e,t)),r=fV(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function mV(e){let t=BS();if(!t){e();return}let o=!1;for(let u of["primary","destructive"]){let m=t[u+"-fg"],h=t[u];((h[3]??1)<1||!ii(m,h)||!ii(m,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(o=!0))}let n=o?BS():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=u=>["field","muted","muted-hover"].filter(m=>r.some(h=>{let b=jS(u[m],h);return!ii(u.fg,b)||!ii(u["muted-fg"],b)})),s=i(n),l=u=>r.every(m=>ii(u["muted-fg"],m)),d=r.every(u=>(u[3]??1)===1&&ii(n.fg,u)&&ii(n.ring,u,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let u=BS();d=!!u&&l(u)&&!i(u).length}let p=u=>r.every(m=>{let h=n[u+"-text"];return ii(h,m)&&ii(h,jS(n[u+"-soft"],m))}),f=!p("destructive");f&&e("destructive-text","destructive-soft"),(!d||!p("warning")||f&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var uV,gV=a(()=>{"use strict";uV={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as bJ,setHostThemeColorSettings as xJ}from"@spacepress-admin/admin-toolkit";function Wn(){return ns}function Xc(e){return`${e.pathname}${e.search}${e.hash}`}function bV(e){return e==="light"||e==="dark"?e:void 0}function wJ(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function xV(e,t){US=e,xJ(e?bJ[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;zS.delete(i)&&o.style.removeProperty(i)};for(let r of hV){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;wJ(s)?(o.style.setProperty(i,s),zS.add(i)):n(r)}zS.size&&mV((...r)=>{for(let i of r.length?r:hV)n(i)})}function WS(){let e=new URLSearchParams;return ns&&(e.set("embed","1"),US&&e.set("theme",US)),e}function wV(e){if(!ns)return e;let t=new URL(e,window.location.origin);for(let[o,n]of WS())t.searchParams.set(o,n);return Xc(t)}function $S(e){let t=new URL(e,window.location.origin);for(let o of yJ)t.searchParams.delete(o);return Xc(t)}function GS(e){window.parent!==window&&window.parent.postMessage(e,"*")}function vV(e){ns&&(GS({type:yV?"spacepress:route":"spacepress:ready",route:e}),yV=!0)}function _V(e){ns&&GS({type:"spacepress:title",title:e})}function SV(e){ns&&GS({type:"spacepress:dirty",dirty:e})}function RV(e){ns=e.embed===!0,ns&&(document.documentElement.classList.add("is-embedded"),xV(bV(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=bV(n);i&&xV(i,r)}))}var yJ,hV,ns,US,zS,yV,si=a(()=>{"use strict";gV();yJ=["embed","theme"],hV=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],ns=!1,zS=new Set;yV=!1});function kV(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function vJ(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function EV(e){let t=kV();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=vJ(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}CV=t}function Bp(){return CV??kV()}var CV,jp=a(()=>{"use strict"});function YS(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function IV(e){try{return decodeURIComponent(e)}catch{return e}}function RJ(e,t){let o=YS(IV(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function CJ(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=Bp();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function NV(e){return CJ().some(t=>RJ(e,t))}function KS(e){return e&&typeof e=="object"?e:{}}function zp(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>_J||!t.startsWith("/")||t.startsWith("//")||TV.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(SJ.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return PV.test(o)||PV.test(n)||TV.test(n)||NV(YS(n))?null:t}function kJ(e){let t=new URLSearchParams(e),o=zp(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return zp(r.searchParams.get("return"))}catch{return null}return null}function EJ(){return zp(KS(window.history.state)[qS])}function ab(e,t=Zc){return t?{...KS(e),[qS]:t}:e}function TJ(e=Zc){if(e)try{let t=window.history.state;if(KS(t)[qS]===e)return;window.history.replaceState(ab(t,e),"")}catch{}}function AV(e={}){if(Wn()){Zc=null;return}let t=zp(e.return_path)??kJ(window.location.search);if(t){Zc=t,TJ(t);return}Zc=EJ()}function la(){return Zc}function XS(e,t){let o=e??"/",n=zp(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=YS(IV(i.pathname));return NV(s)?o:i.href}catch{return o}}function ZS(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Xc(t)):e}var qS,_J,TV,SJ,PV,Zc,Up=a(()=>{"use strict";si();jp();qS="spAdminReturnPath",_J=1024,TV=/[\\\x00-\x20\x7f]/,SJ=/%(?![0-9a-fA-F]{2})/,PV=/(?:^|\/)\.\.(?:\/|$)/,Zc=null});function JJ(e){return iR.add(e),()=>iR.delete(e)}function mb(){return(0,JV.useSyncExternalStore)(JJ,()=>as)}function $p(e){as&&window.parent.postMessage({type:"spacepress:navigate",action:e},as.origin)}function sR(e){as&&window.parent.postMessage({type:"spacepress:editor",active:e},as.origin)}function QV(e){if(!Wn()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){as={origin:o.origin,compact:n.compact};for(let r of iR)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&as?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),as=void 0}}var JV,as,iR,aR=a(()=>{"use strict";JV=c(P(),1);si();iR=new Set});var Gp=Ze((ULe,iH)=>{"use strict";iH.exports=window.wp.hooks});var li=Ze((XLe,cH)=>{"use strict";cH.exports=window.wp.editor});var dH=Ze((ZLe,lH)=>{"use strict";lH.exports=window.wp.mediaUtils});var pH=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as bQ,viewToQuery as xQ}from"@spacepress-admin/admin-toolkit";function yQ(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function SQ({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,xb.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,Qo.useState)(e),f=(0,yb.useRegistry)(),{record:u,hasResolved:m}=(0,ga.useEntityRecord)("root","postType",t),h=(0,yb.useSelect)(O=>O(ga.store).canUser("create",{kind:"postType",name:t}),[t]),[b,v]=(0,Qo.useState)();(0,Qo.useEffect)(()=>{if(m&&!b){let O=u?.default_view??uH;v({...O,type:"pickerGrid",layout:{}})}},[u?.default_view,m,b]);let g=(0,Qo.useMemo)(()=>b?xQ(b,t):{},[t,b]),x=(0,Qo.useMemo)(()=>({...g,...o}),[g,o]),{isLoading:y,fields:R}=s({postType:t}),{records:w,totalItems:_,totalPages:C,hasResolved:k}=vQ("postType",t,x,{enabled:m&&!!b}),T=(0,Qo.useMemo)(()=>[{id:"select",label:(0,xb.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let O={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},U=await f.resolveSelect(ga.store).getEntityRecords("postType",t,O),M=r?U:U?.[0];M&&n(M)},supportsBulk:!!r}],[r,n,f,d,t,o]),I=(0,Qo.useCallback)(O=>{m&&v(O)},[v,m]);return(0,cs.jsxs)(cs.Fragment,{children:[h&&u&&"import_handler"in u&&(0,cs.jsx)(fH.DropZone,{onFilesDrop:O=>{let N=O,U=o?.media_type;if(U){let M=Array.isArray(U)?U:U.split(",");N=O.filter(L=>M.some(A=>L.type===A||L.type.startsWith(A.replace("*",""))))}N.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(M=>{yQ(M)&&M.default(f,N)}).catch(M=>{console.error("Error loading import handler:",M)})},label:(0,xb.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,cs.jsx)(l,{data:w??[],fields:R,view:b??uH,actions:T,defaultLayouts:{pickerGrid:{}},onChangeView:I,isLoading:!m||!k||y,paginationInfo:{totalItems:_??0,totalPages:C??0},selection:d,onChangeSelection:p,getItemId:_Q,itemListLabel:i})]})}var Qo,ga,xb,fH,yb,cs,wQ,vQ,_Q,uH,RQ,mH,gH=a(()=>{"use strict";Qo=c(P(),1),ga=c(Qt(),1),xb=c($e(),1),fH=c(At(),1),yb=c(Be(),1);pH();cs=c(S(),1);wQ=bQ(ga.privateApis),vQ=wQ.useEntityRecordsWithPermissions,_Q=e=>e.id.toString(),uH={type:"pickerGrid",page:1,search:""};RQ=(0,Qo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,cs.jsx)(SQ,{...n,usePostFields:e,DataViewsPicker:t})}}}),mH=RQ});var hH=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function bR({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,wb.useState)(!1),l=(0,vH.useRegistry)(),d=(0,wb.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,kr.jsxs)(kr.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,kr.jsx)(ol.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,qp.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,kr.jsx)(ol.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let f=p.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(l,u)).catch(m=>{let h=m instanceof Error&&m.message?m.message:(0,qp.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(_H.store).createErrorNotice(h,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,kr.jsx)(ol.Button,{icon:N1,onClick:p,children:(0,qp.__)("Upload","spacepress-admin")})}),children:(0,kr.jsx)(xH.Suspense,{fallback:null,children:(0,kr.jsx)(mH,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map(bH):bH(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,qp.__)("Media list","spacepress-admin")})})})]})}var xH,yH,ol,wb,wH,qp,vH,_H,kr,CQ,bH,vb=a(()=>{"use strict";xH=c(P(),1),yH=c(Gp(),1),ol=c(At(),1),wb=c(ye(),1),wH=c(dH(),1),qp=c($e(),1);et();vH=c(Be(),1),_H=c(Uc(),1);gH();hH();kr=c(S(),1),CQ=e=>({...(0,wH.transformAttachment)(e),type:e.media_type}),bH=e=>CQ(e);(0,yH.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>bR,10)});import{useEntityValidity as kQ}from"@spacepress-admin/admin-toolkit";import{useParams as SH}from"@wordpress/route";function EQ(){let e=SH({from:"/collections/$collection/$slug",shouldThrow:!1}),t=SH({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,nl.useSelect)(i=>{let s=i(Yp.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,ha.jsx)(Er.Suspense,{fallback:null,children:(0,ha.jsx)(PQ,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function TQ({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:f,collectionSpec:u,defaults:m,fromNative:h,toNative:b,useLoad:v,object:g,map:x}=r,[y]=(0,Er.useState)(()=>new i),{setIsEntityValid:R}=kQ(),{lockPostSaving:w,unlockPostSaving:_,lockPostAutosaving:C,unlockPostAutosaving:k}=(0,nl.useDispatch)(Yp.store),T=v(()=>u(e),[e]),{base:I,edited:O,pending:N}=(0,nl.useSelect)(B=>{let F=B(xR.store);return{base:F.getEntityRecord("postType",t,o),edited:F.getEditedEntityRecord("postType",t,o),pending:F.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:U}=(0,nl.useDispatch)(xR.store),{record:M,values:L,omit:A}=(0,Er.useMemo)(()=>{let B=I&&O&&{...O,meta:{...x(g(I).meta??{}),...x(g(O).meta??{})}},F=T.kind==="ready"&&B?h(T.value,B):void 0;if(!n&&T.kind==="ready"&&F){let{role:Y}=f(),$=m(T.value.columns,V=>p(V.create,Y)),Q=h(T.value,N??{});for(let[V,W]of Object.entries($))F[V]==null&&!(V in Q)&&(F[V]=W)}let H=T.kind==="ready"?[T.value.primaryKey,T.value.title??"",T.value.content??"",T.value.slug??"","status","publishedAt"]:[];return{record:B,values:F,omit:H}},[T,I,O,N,n,p,f,m,h,x,g]),D=l(T.kind==="ready"&&L?{fields:T.value.columns,values:L,objects:y,omit:A,editing:n}:void 0),X=D.valid;return(0,Er.useEffect)(()=>{let B=`spacepress-fields:${e}/${o}`;return R(X),X||(w(B),C(B)),()=>{_(B),k(B),R(!0)}},[X,e,o,R,w,_,C,k]),M?(0,ha.jsx)(Yp.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:T.kind!=="ready"?(0,ha.jsx)(d,{state:T}):(0,ha.jsx)(s,{fields:T.value.columns,editing:n,values:L??{},objects:y,jsonDrafts:D,omit:A,onChange:(B,F)=>{let H=b(T.value,{[B]:F});U("postType",t,o,{...H,...H.meta?{meta:{...x(g(N??{}).meta??{}),...g(H.meta??{})}}:{}})}})}):null}var Er,RH,Yp,nl,xR,ha,PQ,CH=a(()=>{"use strict";Er=c(P(),1),RH=c(dS(),1),Yp=c(li(),1),nl=c(Be(),1),xR=c(Qt(),1),ha=c(S(),1);PQ=(0,Er.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,ha.jsx)(TQ,{...o,collection:n,schemaMod:e})}}});(0,RH.registerPlugin)("spacepress-admin-content-fields",{render:EQ})});import{unlock as IQ}from"@spacepress-admin/admin-toolkit";var kH,EH=a(()=>{"use strict";kH=c(Gp(),1);(0,kH.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=IQ(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});import{unlock as PH}from"@spacepress-admin/admin-toolkit";function MH({postId:e,current:t}){let o=(0,rl.useSelect)(r=>{let i=r(_b.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:n}=PH((0,rl.useDispatch)(_b.store));return(0,ko.jsx)(Fo.DropdownMenu,{icon:I0,label:(0,Yt.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,ko.jsx)(Fo.MenuGroup,{label:(0,Yt.sprintf)((0,Yt.__)("Current build %s","spacepress-admin"),t),children:(0,ko.jsx)(LH,{path:NQ(e),infoOf:AH,isDisabled:()=>o,onChoose:({id:i})=>{r(),n(i)}})})})}function OH(){return(0,rl.useSelect)(t=>{let{getCurrentRevision:o}=PH(t(_b.store));return o()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,ko.jsx)(Fo.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,Yt.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function DH({id:e,name:t}){let{createInfoNotice:o}=(0,rl.useDispatch)(NH.store),n=i=>!TH(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(TH(i))),o((0,Yt.sprintf)((0,Yt.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,ko.jsx)(Fo.DropdownMenu,{icon:a0,label:(0,Yt.sprintf)((0,Yt.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,ko.jsx)(Fo.MenuGroup,{label:(0,Yt.__)("Bring back text from","spacepress-admin"),children:(0,ko.jsx)(LH,{path:AQ(e),isDisabled:n,infoOf:s=>s.textGone?(0,Yt.__)("Its text is no longer stored","spacepress-admin"):n(s)?(0,Yt.__)("Made for earlier code","spacepress-admin"):s.versionId?AH(s):void 0,onChoose:s=>{i(),r(s)}})})})}function LH({path:e,infoOf:t,isDisabled:o,onChoose:n}){let[r,i]=(0,Kp.useState)(null),[s,l]=(0,Kp.useState)(!1);return(0,Kp.useEffect)(()=>{let d=new AbortController;return(0,IH.default)({path:e,signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?i(p):l(!0))}).catch(()=>{d.signal.aborted||l(!0)}),()=>d.abort()},[e]),s?(0,ko.jsx)(Fo.MenuItem,{disabled:!0,children:(0,Yt.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,ko.jsx)(ko.Fragment,{children:r.map(d=>(0,ko.jsx)(Fo.MenuItem,{disabled:o(d),info:t(d),onClick:()=>n(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,ko.jsx)(Fo.MenuItem,{disabled:!0,children:(0,Yt.__)("No saved revisions yet.","spacepress-admin")}):(0,ko.jsx)(Fo.Spinner,{})}var Kp,IH,Fo,rl,_b,Yt,NH,ko,AH,NQ,AQ,TH,Sb=a(()=>{"use strict";Kp=c(P(),1),IH=c(_l(),1),Fo=c(At(),1),rl=c(Be(),1),_b=c(li(),1),Yt=c($e(),1);et();NH=c(Uc(),1),ko=c(S(),1),AH=({versionId:e})=>e?(0,Yt.sprintf)((0,Yt.__)("Build %s","spacepress-admin"),e):(0,Yt.__)("Build unknown","spacepress-admin"),NQ=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",AQ=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",TH=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var Tr=a(()=>{"use strict"});var OQ,y3e,w3e,ls=a(()=>{"use strict";Tr();OQ=new Map([["published","publish"],["scheduled","future"]]),y3e=new Map([...OQ].map(([e,t])=>[t,e])),w3e=16*1024*1024});var HH,DQ,di=a(()=>{"use strict";HH=c(S(),1),DQ=c(P(),1)});var BH,ba,C3e,k3e,ds=a(()=>{"use strict";BH=c(S(),1),ba=c(P(),1);ls();di();C3e=(0,ba.createContext)(null),k3e=(0,ba.createContext)(null)});function Ft(e,t="default",o){return{...LQ[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",o].filter(Boolean).join(" ")}}var LQ,Cn=a(()=>{"use strict";LQ={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var jH,zH,I3e,wR=a(()=>{"use strict";jH=c(S(),1),zH=c(P(),1);Cn();I3e=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var UH,WH,vR=a(()=>{"use strict";UH=c(P(),1),WH=(0,UH.createContext)(null)});var SR,Eb,$H=a(()=>{"use strict";SR=c(S(),1),Eb=c(P(),1);Cn();ls();Tr();ds();vR();di()});var GH,xa,CR=a(()=>{"use strict";GH=c(S(),1),xa=c(P(),1);Cn();Tr();ds();wR();vR();$H();di()});function kR(e,t){return t?t.kind==="text"?pi(e).trim()?[pi(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(o=>kR(o,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([o,n])=>kR(e[o],n)):[]:[]}function qH(e,t,o,n){let r=e.map(s=>({title:s.some(l=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[l]?.label??"")),text:s.flatMap(l=>kR(o[l],t[l])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r[0];return{title:i?.text??`Section ${n+1}`,summary:r.find(s=>s!==i)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function zQ({path:e,field:t,value:o,...n}){let{onChange:r,createItem:i,activePath:s}=n,l=Array.isArray(o)?o:[],d=t.item??{kind:"text"},p=u=>{let m=l.slice();u(m),r(e,m)},f=(u,m)=>p(h=>h.splice(m,0,...h.splice(u,1)));return(0,he.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,he.jsx)("legend",{children:t.label}),l.map((u,m)=>{let h=`${e}.${m}`,b=`${t.label??"Item"} ${m+1}`,v=s===h||s?.startsWith(h+".");return(0,he.jsxs)("div",{className:"sp-ui-content-item","data-active":v||void 0,children:[(0,he.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,he.jsx)("span",{children:m+1}),(0,he.jsx)(Ue,{...Ft("ghost","compact"),icon:wc,label:`Move ${b} up`,disabled:m===0,onClick:()=>f(m,m-1)}),(0,he.jsx)(Ue,{...Ft("ghost","compact"),icon:yc,label:`Move ${b} down`,disabled:m===l.length-1,onClick:()=>f(m,m+1)}),(0,he.jsx)(Ue,{...Ft("ghost","compact"),icon:Bd,label:`Duplicate ${b}`,onClick:()=>p(g=>g.splice(m+1,0,structuredClone(u)))}),(0,he.jsx)(Ue,{...Ft("ghost","compact"),icon:T1,label:`Remove ${b}`,disabled:l.length<=(t.minItems??0),onClick:()=>p(g=>g.splice(m,1))})]}),(0,he.jsx)(ER,{...n,path:h,field:{...d,label:d.label||b},value:u,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,he.jsxs)(bo,{...Ft("secondary","compact"),onClick:()=>p(u=>u.push(i(d))),children:[(0,he.jsx)(bo.Icon,{icon:f1})," Add"]})]})}function ER({path:e,field:t,value:o,required:n,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:l,activePath:d}=i,p=t.label||e,f={label:p,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,he.jsx)(zQ,{...i,path:e,field:t,value:o});case"object":return(0,he.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":p,children:Object.entries(t.fields??{}).map(([u,m])=>(0,he.jsx)(ER,{...i,path:`${e}.${u}`,field:{...m,label:m.label||u},value:o?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,he.jsx)(cS,{label:p,checked:!!o,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(b=>({label:b,value:b})),m=n?u:[{label:"Not set",value:null},...u],h=pi(o)||(n?t.options?.[0]:null)||null;return(0,he.jsx)(rL,{...f,items:m,value:m.find(b=>b.value===h)??null,onValueChange:b=>s(e,b?.value??void 0)})}case"media":return(0,he.jsxs)("div",{className:"sp-ui-content-media",children:[l({value:pi(o),label:p,onSelect:u=>s(e,u)}),(0,he.jsx)(kp,{...f,label:`${p} address`,value:pi(o),onValueChange:u=>s(e,u)})]});case"number":return(0,he.jsx)(kp,{...f,type:"number",value:pi(o),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,he.jsx)(kp,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:pi(o),onValueChange:u=>s(e,u)});default:return(0,he.jsx)(lS,{...f,rows:1,value:pi(o),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function UQ({keys:e,label:t,values:o,onChange:n,activePath:r}){let i=(0,Eo.useId)();return(0,he.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,he.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,he.jsx)(zn,{role:"group","aria-labelledby":i,children:(0,he.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,l)=>(0,he.jsx)("textarea",{rows:1,value:pi(o[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${l+1} of ${e.length}`,onChange:d=>n(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function WQ({keys:e,fields:t,values:o,required:n,...r}){let i=e.filter(l=>t[l]?.kind==="text"&&!/ alt$/i.test(t[l]?.label??"")),s=i.length>1;return(0,he.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,he.jsx)(UQ,{...r,keys:i,values:o,label:t[i[0]]?.label??"Text"}),e.filter(l=>t[l]&&!(s&&i.includes(l))).map(l=>(0,he.jsx)(ER,{...r,path:l,field:t[l],value:o[l],required:n?.includes(l)},l))]})}function $Q(e,t){let o=[];for(let n of e){let r=!1;for(let i of n){let s=t[i]?.shared,l=o.at(-1);l&&l.shared?.id===s?.id&&l.shared?.name===s?.name?r?l.lines.at(-1).push(i):l.lines.push([i]):o.push({shared:s,lines:[[i]]}),r=!0}}return o}function GQ({shared:e,actions:t,children:o}){let n=(0,Eo.useId)(),{where:r,pages:i}=e.all??e;return(0,he.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":n,children:[(0,he.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,he.jsx)(qe,{icon:mh,size:20}),(0,he.jsx)("h3",{id:n,children:e.name}),t,i.length>1?(0,he.jsxs)("details",{children:[(0,he.jsx)("summary",{children:r}),(0,he.jsx)("ul",{children:i.map(s=>(0,he.jsx)("li",{children:s},s))})]}):(0,he.jsx)("p",{children:r})]}),o]})}function YH({fields:e,sections:t,required:o,values:n,held:r,active:i,onChange:s,onReveal:l,createItem:d,renderMedia:p,renderShared:f}){let u=(0,Eo.useMemo)(()=>{let I=(t??[]).map(U=>U.map(M=>M.filter(L=>e[L])).filter(M=>M.length)).filter(U=>U.length),O=new Set(I.flat(2)),N=Object.keys(e).filter(U=>!O.has(U)).map(U=>[U]);return N.length?[...I,N]:I},[e,t]),[m,h]=(0,Eo.useState)(null),[b,v]=(0,Eo.useState)(""),g=(0,Eo.useRef)(null),x=(0,Eo.useRef)(null),y=u.length<2,R=y?0:m;(0,Eo.useEffect)(()=>{i?.path===null&&h(null);let I=i?.path;if(!I)return;let O=u.findIndex(N=>N.flat().includes(jQ(I)));O>=0&&h(O)},[i,u]),(0,Eo.useEffect)(()=>{i&&g.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,R]),(0,Eo.useEffect)(()=>{x.current&&(g.current?.querySelector(x.current)?.focus(),x.current=null)},[R]);let w=r?.map(I=>(0,he.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",I," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},I));if(!u.length)return w?.length?(0,he.jsx)("div",{className:"sp-ui-content",children:w}):null;let _={onChange:s,createItem:d,renderMedia:p,activePath:i?.path??void 0},C=(0,he.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function k(I){h(I),l?.(u[I].flat())}if(R===null||!u[R]){let I=b.trim().toLowerCase(),O=u.map((N,U)=>({index:U,shared:N.flat().every(M=>e[M]?.shared)&&N.flat().some(M=>!e[M].shared.alone),...qH(N,e,n,U)})).filter(N=>N.search.includes(I));return(0,he.jsxs)("div",{ref:g,className:"sp-ui-content",children:[w,C,u.length>8&&(0,he.jsx)(Fh,{"aria-label":"Search page content",placeholder:"Search",value:b,onValueChange:v}),(0,he.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:O.map(N=>(0,he.jsx)("li",{children:(0,he.jsxs)("button",{type:"button","data-section":N.index,onClick:()=>{x.current="h2",k(N.index)},children:[(0,he.jsx)("span",{children:N.title}),N.shared&&(0,he.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,he.jsx)(qe,{icon:mh,size:20})}),N.summary&&(0,he.jsx)("small",{children:N.summary})]})},N.index))}),!O.length&&(0,he.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let T=u[R];return(0,he.jsxs)("div",{ref:g,className:"sp-ui-content",children:[w,C,!y&&(0,he.jsxs)("div",{className:"sp-ui-content-head",children:[(0,he.jsx)(Ue,{...Ft("ghost","compact"),icon:Gs,label:"All sections",onClick:()=>{x.current=`[data-section="${R}"]`,h(null)}}),(0,he.jsx)("h2",{tabIndex:-1,children:qH(T,e,n,R).title}),(0,he.jsx)(Ue,{...Ft("ghost","compact"),icon:wc,label:"Previous section",disabled:R===0,onClick:()=>k(R-1)}),(0,he.jsx)(Ue,{...Ft("ghost","compact"),icon:yc,label:"Next section",disabled:R===u.length-1,onClick:()=>k(R+1)})]}),(0,he.jsx)("div",{className:"sp-ui-content-fields",children:$Q(T,e).map(I=>{let O=I.lines.map(N=>(0,he.jsx)(WQ,{..._,keys:N,fields:e,values:n,required:o},N[0]));return I.shared?(0,he.jsx)(GQ,{shared:I.shared,actions:f?.(I.shared),children:O},I.lines[0][0]):O})},R)]})}var he,Eo,jQ,pi,KH=a(()=>{"use strict";he=c(S(),1);vt();et();Eo=c(P(),1);Cn();jQ=e=>e.split(".")[0],pi=e=>typeof e=="string"||typeof e=="number"?String(e):""});var TR,Jp,Tb=a(()=>{"use strict";TR=c(S(),1),Jp=c(P(),1);Cn();ls();Tr();wR();CR();ds();di()});var PR=a(()=>{"use strict";Tr()});var IR,Qp,ZH,OFe,DFe,JH=a(()=>{"use strict";IR=c(S(),1),Qp=c(P(),1);Cn();PR();ls();Tr();ds();di();ZH={year:"numeric",month:"short",day:"numeric"},OFe=new Intl.DateTimeFormat(void 0,ZH),DFe=new Intl.DateTimeFormat(void 0,{...ZH,timeZone:"UTC"})});var NR,nee,AR=a(()=>{"use strict";NR=c(S(),1),nee=c(P(),1);ls();Tr();Tb();Cn();PR();ds();di()});var MR,OR,QH=a(()=>{"use strict";MR=c(S(),1),OR=c(P(),1);Cn();ls();Tr();Tb();AR();ds();di()});var eB,tB=a(()=>{"use strict";eB=c(S(),1);Cn();di()});var oB,nB=a(()=>{"use strict";oB=c(S(),1);Cn()});var rB=a(()=>{"use strict";Tr();ls();ds();Cn();CR();KH();Tb();JH();QH();AR();tB();nB()});var ya=Ze((CVe,iB)=>{"use strict";iB.exports=window.wp.blockEditor});var Ib,DR,Pb,sB,aB,qn,ree,iee,cB=a(()=>{"use strict";rB();Ib=c(ya(),1),DR=c(Gp(),1),Pb=c($e(),1),sB=c(Be(),1),aB=c(li(),1);vt();Sb();qn=c(S(),1),ree=({value:e,onSelect:t})=>(0,qn.jsxs)(qn.Fragment,{children:[e&&(0,qn.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,qn.jsx)(Ib.MediaUploadCheck,{children:(0,qn.jsx)(Ib.MediaUpload,{allowedTypes:["image"],onSelect:o=>t(o.url),render:({open:o})=>(0,qn.jsx)(bo,{...Ft("secondary","compact"),onClick:o,children:e?(0,Pb.__)("Replace image","spacepress-admin"):(0,Pb.__)("Choose image","spacepress-admin")})})})]}),iee=({id:e,name:t})=>e?(0,qn.jsx)(DH,{id:e,name:t},e):null;(0,DR.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,sB.select)(aB.store).getCurrentPostType()==="sp_tsx_page"?(0,Pb.__)("Content","spacepress-admin"):e);(0,DR.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,qn.jsx)(YH,{...t,renderMedia:ree,renderShared:iee}))});function lB(e,t){for(let o of["fill","stroke"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n==="none"?"none":"currentColor")}for(let o of["stroke-width","stroke-linecap","stroke-linejoin"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n)}}function see(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill","currentColor"),lB(t,n);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),lB(r,i),n.append(i)}return n}function Nb(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function fB(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return see(e,o);if(!uB.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=Nb(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=fB(e,s);l&&r.append(l)}return r}function mB(e){return Array.from(e.attributes).filter(({name:t})=>aee.test(t))}function dB(e,t,o=!0){let n=new Set,r=new Map;for(let d of t)for(let{name:p,value:f}of mB(d))p==="class"?d.classList.forEach(u=>n.add(u)):p.startsWith("data-")&&!e.hasAttribute(p)&&r.set(p,f);let i=Array.from(n).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,p)=>e.setAttribute(p,d)),o&&(e.dataset.spNested="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((d,p)=>e.removeAttribute(p)),delete e.dataset.spNested}}function LR(e,t){let o=[];for(let n=e.parentElement;n&&n!==t;n=n.parentElement)o.unshift(n);return o}function pB(e,t,o){let n=null,r;function i(){if(n&&e.contains(n))return;let l=e.querySelector(t);l&&(r?.(),n=l,r=o(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function FR(e,t,o){let n=e.ownerDocument,r=e.contains(n.activeElement)?n.activeElement:null,i=n.getSelection(),{anchorNode:s,anchorOffset:l=0,focusNode:d,focusOffset:p=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,o):t.insertBefore(e,o),r&&n.hasFocus()&&n.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,l,d,p)}function cee(e,t){let{removeChild:o,insertBefore:n}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):o.call(this,r)},e.insertBefore=function(r,i){return n.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function lee(e,t,o){let n=e.createElement("template");n.innerHTML=t;let r=n.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),l=new Set;for(let p=r[0].parentElement;p;p=p.parentElement)l.add(p);function d(p,f){for(let u of Array.from(p.childNodes))if(u===r[0])f.append(s);else if(l.has(u)){let m=u,h=e.createElement(uB.has(m.localName)?m.localName:"div");for(let{name:b,value:v}of mB(m))h.setAttribute(b,v);f.append(h),d(m,h)}else if(!o){let m=fB(e,u);m&&f.append(m)}}return d(n.content,i),{root:i,page:s}}function dee(e,t,o,n){let r=e.ownerDocument,i=lee(r,t,o);if(!i)return;let{root:s,page:l}=i,d=[l],p=s.querySelectorAll("h1[data-sp-title]"),f=p.length===1?p[0]:null,u=r.createElement("div");u.hidden=!0,f?f.replaceWith(u):l.before(u),d.push(u);let m=LR(u,s),h=LR(l,s),b=[];if(n)for(let w of s.querySelectorAll("[data-sp-image-field]")){let _=w.dataset.spImageField;if(!_||!Object.hasOwn(n.fields,_))continue;let C=r.createElement("span");C.style.display="contents",w.replaceWith(C),b.push({target:C,field:_,kind:n.fields[_],original:{src:w.getAttribute("src"),alt:w.getAttribute("alt")??"",className:w.className}}),d.push(C)}let v=new Set([s]);for(let w of d){v.add(w);for(let _ of LR(w,s))v.add(_)}for(let w of v)if(!d.includes(w))for(let _ of Array.from(w.children))v.has(_)||_.setAttribute("inert",""),_!==l&&_.setAttribute(_.contains(l)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let g=new Map,x=cee(e,g);function y(w,_,C){return pB(e,w,k=>{let T=r.createComment("");k.before(T),g.set(k,T),_===l?FR(k,l,null):FR(k,_.parentNode,_);let I=dB(k,C.slice(-1));return()=>{I(),g.delete(k),e.contains(k)&&FR(k,e,T),T.remove()}})}let R=[y(".is-root-container",l,h),y(".editor-visual-editor__post-title-wrapper",u,m)];return f&&R.push(pB(e,".editor-visual-editor__post-title-wrapper > h1",w=>dB(w,[f],!1))),n&&n.mount(b),()=>{R.forEach(w=>w()),x(),s.remove()}}function uee(e){let{documentElement:t,body:o,defaultView:n}=e,r=i=>{let s=n?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(o)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function mee(e){let t=[];for(let{sheet:o}of e.querySelectorAll(fee))!o||o.disabled||(o.disabled=!0,t.push(o));return()=>{for(let o of t)o.disabled=!1}}function Ab(e,t,o,n=!1,r){let i=VR(e,o);return i?.render(t,n,r),i?.dispose}function VR(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(x,y=!1,R){i=()=>{n?.();let w=x?dee(e,x,y,R):void 0,_=uee(o);n=()=>{_(),w?.()}},d()}let l=!1;function d(){r||l||(i?.(),i=void 0)}function p(){r--,d()}function f(x){l=x.type==="compositionstart",l||setTimeout(d)}o.addEventListener("compositionstart",f),o.addEventListener("compositionend",f);let u=o.createElement("style");u.textContent=pee+`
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
	`,t.length>0&&(u.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),o.head.append(u);let m,h=t.map(x=>{let y=o.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=()=>{m??=mee(o),p()},y.onerror=p,o.head.append(y),y}),b=t.length>0&&!e.classList.contains("spacepress-app");b&&e.classList.add("spacepress-app");function v(){o.removeEventListener("compositionstart",f),o.removeEventListener("compositionend",f),i=void 0,n?.(),u.remove(),m?.(),b&&e.classList.remove("spacepress-app");for(let x of h)x.onload=x.onerror=null,x.remove()}function g(x,y){return x===e&&y.length===t.length&&y.every((R,w)=>R===t[w])}return{matches:g,render:s,dispose:v}}function Mb(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var uB,aee,pee,fee,Ob=a(()=>{"use strict";uB=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));aee=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;pee=`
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
`;fee=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function BR(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function eu(e){return BR(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function gee(e){return BR(e)?eu({...eu(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function hB({postType:e,postId:t,slot:o,interact:n}){let r=(0,Vb.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:f,writable:u,loaded:m}=(0,Vb.useSelect)(g=>{let x=g(Db.store),y=x.getEntityRecord("postType",e,t),R=x.getEntityRecordEdits("postType",e,t)?.meta,w=y&&"meta"in y&&BR(y.meta)?y.meta:void 0,_=R&&Object.hasOwn(R,i)?R[i]:w?.[i],C=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!w,value:_,attachment:C,writable:!!w&&Object.hasOwn(w,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),h=m?s==="media"?gee(f):eu(p):eu(d),b=Nb(h.src),v=b&&(0,Fb.jsx)("img",{className:d.className,src:b,alt:h.alt??"",width:h.width,height:h.height});return!u||n?(0,HR.createPortal)(v,l):(0,Fb.jsx)(bR,{allowedTypes:["image"],render:({open:g})=>(0,HR.createPortal)((0,Fb.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:g,"aria-label":b?(0,Lb.__)("Replace image","spacepress-admin"):(0,Lb.__)("Add image","spacepress-admin"),children:v||(0,Lb.__)("Add image","spacepress-admin")}),l),onSelect:g=>{let x=Array.isArray(g)?g[0]:g;if(!x||x.media_type!=="image"||!Nb(x.url))return;let y=r.select(gB.store),R=r.select(Db.store);if(!l.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||R.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let w=R.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:C}=eu(x.media_details),k=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof C=="number"&&{height:C}};r.dispatch(Db.store).editEntityRecord("postType",e,t,{meta:{...w,[i]:k}})}})}var HR,Vb,Db,gB,Lb,Fb,bB=a(()=>{"use strict";HR=c(ye(),1),Vb=c(Be(),1),Db=c(Qt(),1),gB=c(li(),1),Lb=c($e(),1);vb();Ob();Fb=c(S(),1)});import{speak as wB}from"@wordpress/a11y";function jR(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function xB(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!jR(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function hee({target:e,source:t,position:o,finish:n}){let r=(0,kn.useSelect)(Pr.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,kn.useDispatch)(Pr.store),{setIsInserterOpened:p}=(0,kn.useDispatch)(Hb.store),f=(0,kn.useSelect)(v=>xB(v(Pr.store),e,t,o),[e,t,o]);if(!f)return null;function u(){let v=xB(r,e,t,o);v&&(n(),t?(l([t],r.getBlockRootClientId(t),v.root,v.index),d(t),wB((0,Kt.__)("Block moved.","spacepress-admin"))):p({rootClientId:v.root,insertionIndex:v.index}))}let m=()=>void s(f.root,f.marker),h=()=>void i(),b={before:t?(0,Kt.__)("Move before","spacepress-admin"):(0,Kt.__)("Insert before","spacepress-admin"),inside:t?(0,Kt.__)("Move inside","spacepress-admin"):(0,Kt.__)("Insert inside","spacepress-admin"),after:t?(0,Kt.__)("Move after","spacepress-admin"):(0,Kt.__)("Insert after","spacepress-admin")};return(0,ro.jsx)(Yn.MenuItem,{icon:{before:wc,inside:U0,after:yc}[o],onFocus:m,onBlur:h,onMouseEnter:m,onMouseLeave:h,onClick:u,children:b[o]})}function yB({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,kn.useDispatch)(Pr.store),i=(0,kn.useSelect)(d=>d(Pr.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,sl.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,ro.jsxs)(Yn.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Kt.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,ro.jsx)(Pr.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function vB(){let[e,t]=(0,sl.useState)(null),[o,n]=(0,sl.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,kn.useDispatch)(Pr.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,kn.useDispatch)(Hb.store),d=(0,kn.useSelect)(x=>x(Hb.store).isInserterOpened(),[]),{target:p,parent:f,children:u,canMove:m,validSource:h}=(0,kn.useSelect)(x=>{let y=x(Pr.store),R=y.getSelectedBlockClientId(),w=C=>y.getBlockEditingMode(C)!=="disabled",_=R&&w(R)?R:null;return{target:_,parent:_&&y.getBlockParents(_,!0).find(w),children:_&&o&&!y.areInnerBlocksControlled(_)?y.getBlockOrder(_):null,canMove:o&&_&&jR(y,_),validSource:!e||jR(y,e)}},[e,o]);(0,sl.useEffect)(()=>{h?e&&p&&p!==e&&n(!0):t(null)},[e,p,h]);function b(){i(),n(!1)}function v(){t(null),b()}function g(x){b(),r(x)}return(0,ro.jsx)(Yn.DropdownMenu,{label:e?(0,Kt.__)("Place block","spacepress-admin"):(0,Kt.__)("Block placement","spacepress-admin"),text:e?(0,Kt.__)("Place","spacepress-admin"):void 0,icon:qg,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:x=>{if(!x)return b();d&&l(!1),n(!0)},children:()=>(0,ro.jsxs)(ro.Fragment,{children:[p&&p!==e&&(0,ro.jsxs)(Yn.MenuGroup,{children:[["before","inside","after"].map(x=>(0,ro.jsx)(hee,{target:p,source:e,position:x,finish:v},x)),!e&&m&&(0,ro.jsx)(Yn.MenuItem,{icon:qg,info:(0,Kt.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),wB((0,Kt.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Kt.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,ro.jsx)(Yn.MenuItem,{onClick:()=>{v(),r(e)},children:(0,Kt.__)("Cancel move","spacepress-admin")}),(0,ro.jsxs)(Yn.MenuGroup,{label:(0,Kt.__)("Select","spacepress-admin"),children:[f&&(0,ro.jsx)(yB,{id:f,choose:g}),u?.map((x,y)=>(0,ro.jsx)(yB,{id:x,index:y,choose:g},x)),(0,ro.jsx)(Yn.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Kt.__)("Open List View","spacepress-admin")})]})]})})}var sl,Pr,Yn,kn,Hb,Kt,ro,_B=a(()=>{"use strict";sl=c(P(),1),Pr=c(ya(),1),Yn=c(At(),1),kn=c(Be(),1),Hb=c(li(),1),Kt=c($e(),1);et();ro=c(S(),1)});var Bb=Ze((LVe,SB)=>{"use strict";SB.exports=window.wp.blocks});function bee(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function RB({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,al.useState)(null),[s,l]=(0,al.useState)(null),d=(0,cl.useSelect)(jb.store),{selectBlock:p,duplicateBlocks:f,mergeBlocks:u}=(0,cl.useDispatch)(jb.store),{setIsListViewOpened:m}=(0,cl.useDispatch)(zR.store),{order:h,current:b,multiple:v,canDuplicate:g,listOpen:x}=(0,cl.useSelect)(w=>{let _=w(jb.store),C=_.getBlockOrder(),k=_.getSelectedBlockClientId(),I=[k&&_.getBlockHierarchyRootClientId(k),s,C[o??0],C[0]].find(N=>N!=null&&C.includes(N)),O=I&&_.getBlockName(I);return{order:C,current:I,multiple:_.hasMultiSelection(),canDuplicate:O&&_.getBlockEditingMode(I)==="default"&&(0,zb.hasBlockSupport)(O,"multiple",!0)&&_.canInsertBlockType(O,""),listOpen:w(zR.store).isListViewOpened()}},[s,o]),y=(r??t)&&!v;if((0,al.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,al.useLayoutEffect)(()=>{if(!y||!b)return;let w=e.ownerDocument,_=w.createElement("style"),C='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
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
			`),w.head.append(_),e.dataset.spFocus=t?"deck":"section";let k=T=>{if(T.defaultPrevented||T.isComposing||T.key!=="Backspace"&&T.key!=="Delete")return;let I=T.key==="Backspace",O=I?-1:1;if(!d.getAdjacentBlockClientId(b,O))return;let N=bee(w,I);if(!N||N!==b&&d.getBlockRootClientId(N)!==b)return;let U=N!==b&&d.getAdjacentBlockClientId(N,O);if(U&&I)return;T.preventDefault();let M=d.getBlockName(N);U&&M&&d.canRemoveBlock(N)&&d.canRemoveBlock(U)&&(0,zb.getBlockType)(M)?.merge&&u(N,U)};return e.addEventListener("keydown",k,!0),w.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",k,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+C)?.scrollIntoView({block:"center"})}},[e,b,y,t,d,u]),!b||h.length<2&&!y&&!t)return null;let R=h.indexOf(b);return(0,En.jsxs)("div",{className:"spacepress-section-focus",children:[(0,En.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:B0,label:t?(0,Ir.__)("Focus slide","spacepress-admin"):(0,Ir.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:v,onClick:()=>i(!y)}),y&&(0,En.jsxs)(En.Fragment,{children:[(0,En.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Gs,label:t?(0,Ir.__)("Previous slide","spacepress-admin"):(0,Ir.__)("Previous section","spacepress-admin"),disabled:R===0,onClick:()=>void p(h[R-1],null)}),(0,En.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,Ir.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,En.jsxs)("span",{"aria-live":"polite",children:[R+1," / ",h.length]})}),(0,En.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Fd,label:t?(0,Ir.__)("Next slide","spacepress-admin"):(0,Ir.__)("Next section","spacepress-admin"),disabled:R===h.length-1,onClick:()=>void p(h[R+1],null)}),n&&g&&(0,En.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:p1,label:t?(0,Ir.__)("Duplicate slide","spacepress-admin"):(0,Ir.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([b])})]})]})}var al,jb,zb,cl,zR,Ir,En,CB=a(()=>{"use strict";al=c(P(),1),jb=c(ya(),1),zb=c(Bb(),1),cl=c(Be(),1),zR=c(li(),1),Ir=c($e(),1);et();vt();En=c(S(),1)});var Ub=Ze((BVe,kB)=>{"use strict";kB.exports=window.wp.preferences});function Gb(e){return(0,$b.useSelect)(t=>!!t(UR.store).get(dl,e),[e])}function PB(e,t,o,n){let[r,i]=(0,fi.useState)("design"),[s,l]=(0,fi.useState)(!1);(0,fi.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=t==="sp_tsx_page",p=d?"content":s?"interact":r;function f(m){m!=="interact"&&i(m),l(m==="interact")}(0,fi.useLayoutEffect)(()=>{if(!e||n)return;e.dataset.spEditorMode=p;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,n,p,d]),(0,fi.useLayoutEffect)(()=>{if(!e||n)return;let m=e.ownerDocument.createElement("style");return m.textContent=xee,e.ownerDocument.head.append(m),()=>m.remove()},[e,n]);let u=Gb("markFields");return(0,fi.useLayoutEffect)(()=>{e&&!n&&e.toggleAttribute("data-sp-mark-fields",u&&p==="content")},[e,n,u,p]),{mode:p,fixed:d,choose:f,exit:()=>l(!1)}}function IB({mode:e,choose:t}){let o={content:{icon:P1,title:(0,ui.__)("Content","spacepress-admin"),info:(0,ui.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Ui,title:(0,ui.__)("Design","spacepress-admin"),info:(0,ui.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:l1,title:(0,ui.__)("Interact","spacepress-admin"),info:(0,ui.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,ll.jsx)(ps.DropdownMenu,{label:(0,ui.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:$s,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,ll.jsx)(ps.MenuGroup,{children:["content","design","interact"].map(r=>(0,ll.jsx)(ps.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function NB({body:e,exit:t}){return(0,fi.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,ll.jsx)("div",{className:"spacepress-interact-exit",children:(0,ll.jsx)(ps.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ui.__)("Back to editing","spacepress-admin")})})}var fi,ps,ui,$b,UR,ll,dl,wa,EB,TB,Wb,xee,WR=a(()=>{"use strict";fi=c(P(),1),ps=c(At(),1),ui=c($e(),1);et();$b=c(Be(),1),UR=c(Ub(),1),ll=c(S(),1),dl="spacepress-admin";(0,$b.dispatch)(UR.store).setDefaults(dl,{markFields:!0,pageStyles:!0});wa=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",EB="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",TB="[data-sp-shared][data-sp-shared]",Wb=":not(:focus-visible, :hover, [data-sp-revealed])",xee=`
	${wa} [data-sp-edit] { cursor: text }
	${wa} :is([data-sp-edit], [data-sp-edit-media], ${EB}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${wa} :is([data-sp-edit], [data-sp-edit-media])${Wb},
	body[data-sp-mark-fields] ${wa} ${EB}${Wb} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${wa} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${Wb} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${wa} ${TB}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${wa} ${TB}${Wb} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function $R(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function DB(e,t){return t.isValid&&$R(e,t.clientId)&&(0,Vo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>DB(e,o))}function AB(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>$R(e,i)))return{};let n=new Set(t.filter(i=>(0,Vo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,Vo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&DB(e,s)&&e.getBlockParents(i).every(l=>$R(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function MB(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,Vo.createBlock)(e,n)}function LB(e){let[t,o]=(0,va.useState)(!1),[n]=(0,va.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,$t.jsxs)($t.Fragment,{children:[(0,$t.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Sc,label:(0,mi.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,$t.jsx)(yee,{names:n,...e,close:()=>o(!1)})]}):null}function yee({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,va.useState)(""),[s,l]=(0,va.useState)(),d=(0,tu.useSelect)(pl.store),{insertBlocks:p}=(0,tu.useDispatch)(pl.store),f=(0,tu.useSelect)(g=>AB(g(pl.store),e),[e]),u=Object.entries(f).flatMap(([g,x])=>{let y=(0,Vo.getBlockType)(g);if(!y)return[];let R=x&&(Vo.getBlockLabel??Vo.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),w=y.title;return[w,R].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:g,title:w,label:R,block:x}]:[]}),m=u.find(g=>g.name===s)??u[0],h=(0,va.useMemo)(()=>m&&MB(m.name,m.block),[m?.name,m?.block]),b=(0,OB.useRefEffect)(g=>Mb(g,".block-editor-block-preview__content iframe",x=>Ab(x,t,o,!0)),[t,o]);function v(){let g=AB(d,e);if(!m||!Object.hasOwn(g,m.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),R=MB(m.name,g[m.name]);n(),p([(0,Vo.cloneSanitizedBlock)(R)],x,y,!0,null)}return(0,$t.jsx)(ul.Modal,{title:(0,mi.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,$t.jsxs)("div",{className:"spacepress-components",children:[(0,$t.jsxs)("div",{className:"spacepress-components__browse",children:[(0,$t.jsx)(ul.SearchControl,{label:(0,mi.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,$t.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:g,title:x,label:y})=>(0,$t.jsxs)("button",{type:"button","aria-pressed":m.name===g,onClick:()=>l(g),children:[x,y&&y!==x&&(0,$t.jsx)("span",{children:y})]},g))})]}),h?(0,$t.jsxs)("div",{className:"spacepress-components__detail",children:[(0,$t.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,$t.jsx)(pl.BlockPreview,{blocks:h},m.name)}),(0,$t.jsx)(ul.Button,{variant:"primary",onClick:v,children:(0,mi.sprintf)((0,mi.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,$t.jsx)("p",{role:"status",children:r?(0,mi.__)("No matching components.","spacepress-admin"):(0,mi.__)("No components can be inserted here.","spacepress-admin")})]})})}var va,pl,Vo,OB,ul,tu,mi,$t,FB=a(()=>{"use strict";va=c(P(),1),pl=c(ya(),1),Vo=c(Bb(),1),OB=c(Kr(),1);Ob();ul=c(At(),1),tu=c(Be(),1),mi=c($e(),1);et();vt();$t=c(S(),1)});import{errorMessage as wee}from"@spacepress-admin/admin-toolkit";function HB({postId:e,postType:t}){let[o,n]=(0,_a.useState)(!1);return t!=="page"?null:(0,Xt.jsxs)(Xt.Fragment,{children:[(0,Xt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Bd,label:(0,Tn.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Xt.jsx)(vee,{postId:e,close:()=>n(!1)},e)]})}function vee({postId:e,close:t}){let[o,n]=(0,_a.useState)(""),[r,i]=(0,_a.useState)(""),[s,l]=(0,_a.useState)(!1),[d,p]=(0,_a.useState)(""),[f,u]=(0,_a.useState)("");async function m(){if(!(s||!o.trim())){l(!0),p("");try{let h=await(0,VB.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});u(h.edit)}catch(h){p(wee(h,(0,Tn.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Xt.jsx)(Nr.Modal,{title:f?(0,Tn.__)("Draft created","spacepress-admin"):(0,Tn.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,Xt.jsxs)(Xt.Fragment,{children:[(0,Xt.jsx)("p",{children:(0,Tn.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Xt.jsx)(Nr.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Tn.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Xt.jsxs)("form",{onSubmit:h=>{h.preventDefault(),m()},children:[(0,Xt.jsx)("p",{children:(0,Tn.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Xt.jsx)(Nr.Notice,{status:"error",isDismissible:!1,children:d}),(0,Xt.jsx)(Nr.TextControl,{label:(0,Tn.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Xt.jsx)(Nr.TextControl,{label:(0,Tn.__)("Slug","spacepress-admin"),disabled:s,help:(0,Tn.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Xt.jsx)(Nr.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,Tn.__)("Create draft","spacepress-admin")})]})})}var _a,VB,Nr,Tn,Xt,BB=a(()=>{"use strict";_a=c(P(),1),VB=c(_l(),1),Nr=c(At(),1);et();Tn=c($e(),1);vt();Xt=c(S(),1)});import{unlock as WB}from"@spacepress-admin/admin-toolkit";function qB(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function zB(e,t){return qB(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function YB(e,t,o){let n=(0,Ar.useSelect)(A=>A(ke).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,Zt.useState)(null),[l,d]=(0,Zt.useState)(null),p=Gb("pageStyles"),[f,u]=(0,Zt.useState)(null),m=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:h,slug:b}=(0,Ar.useSelect)(A=>{let D=m&&A($B.store).getEntityRecord("postType",e,t);return{status:D&&"status"in D?D.status:void 0,slug:D&&"slug"in D?D.slug:void 0}},[m,e,t]),v=m&&f?.postId===t&&f.postType===e?f:null,g=(0,Zt.useMemo)(()=>v?.styles.length?v.styles:r?.styles??Ree,[v,r]);(0,Zt.useEffect)(()=>{if(!m)return;let A=new AbortController;return(0,UB.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:A.signal}).then(D=>{A.signal.aborted||u(D)}).catch(()=>{A.signal.aborted||u({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>A.abort()},[t,e,m,h,b]);let x=(0,Zt.useRef)(null),y=(0,Ar.useSelect)(A=>{if(r?.block==null||x.current===r)return null;let D=A(Kn.store);return D.getCurrentPostType()!==e||String(D.getCurrentPostId())!==t?null:A(qb.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:R}=(0,Ar.useDispatch)(qb.store),w=(0,Ar.useSelect)(A=>{let D=A(qb.store);return!o&&e==="sp_tsx_page"&&!D.hasSelectedBlock()?D.getBlockOrder()[0]??null:null},[o,e]),{enableComplementaryArea:_}=(0,Ar.useDispatch)(_ee),C=(0,Zt.useRef)(null);(0,Zt.useEffect)(()=>{!w||C.current===t||(C.current=t,R(w,null),window.matchMedia("(min-width: 782px)").matches&&_("core","edit-post/block"))},[w,t,R,_]);let[k,T]=(0,Zt.useState)([]),I=(0,Zt.useRef)(void 0);(0,Zt.useLayoutEffect)(()=>{if(T([]),!i||!p||!v&&!r){I.current?.dispose(),I.current=void 0;return}I.current?.matches(i,g)||(I.current?.dispose(),I.current=VR(i,g)),I.current?.render(v?.layout,!1,v?.imageFields?{fields:v.imageFields,mount:T}:void 0)},[i,r,v,p,g]);let O=(0,Zt.useRef)(null),N=(0,Zt.useRef)(null),U=(0,ml.useRefEffect)(A=>()=>{I.current?.dispose(),I.current=void 0;let X=Array.from(A.querySelectorAll(".is-root-container > [data-block]")).findIndex(B=>B.matches(".is-selected, .has-child-selected"));N.current=X<0?null:X},[]),M=(0,ml.useRefEffect)(A=>{if(!(!v&&!r))return Mb(A,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',D=>{let X=p?Ab(D,v?.layout,g):void 0,B=N.current??r?.block??null;O.current=B;let F=B===null?void 0:zB(D,B);return()=>{F?.(),X?.()}})},[p,r,v,g]),L=(0,ml.useRefEffect)(A=>{let D=O.current;if(D!=null)return O.current=null,zB(A,D);if(r?.block==null||x.current===r)return;let X=()=>{x.current=r};return qB(A,()=>v&&y?A.querySelector('[data-block="'+y+'"]'):null,B=>{B.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),X(),y&&R(y,null)},X)},[r,v,y,R]);return{page:r,site:v,pageStyles:g,images:k,body:i,setBody:s,deck:l===r,styleRef:U,focusRef:L,revisionsRef:M}}function KB({page:e,site:t,pageStyles:o,body:n,deck:r,canvas:i,children:s}){function l(){if(Wn()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(la()??"/")}}let d=(0,ml.useViewportMatch)("medium"),p=(0,Ar.useSelect)(h=>WB(h(Kn.store)).isRevisionsMode(),[]),f=Gb("pageStyles"),{toggle:u}=(0,Ar.useDispatch)(GB.store),m=!!t?.layout||o.length>0;return(0,Et.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,fl.__)("Page editing","spacepress-admin"),children:[e?(0,Et.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Id,label:(0,fl.__)("Back to page","spacepress-admin"),onClick:l}):s,n&&!i.fixed&&(0,Et.jsx)(IB,{...i}),!d&&!p&&(0,Et.jsxs)(Et.Fragment,{children:[(0,Et.jsx)(Kn.EditorHistoryUndo,{size:"compact"}),(0,Et.jsx)(Kn.EditorHistoryRedo,{size:"compact"})]}),(0,Et.jsxs)(See,{children:[i.mode==="content"&&(0,Et.jsx)(jB,{scope:dl,name:"markFields",label:(0,fl.__)("Mark editable text","spacepress-admin")}),m&&(0,Et.jsx)(jB,{scope:dl,name:"pageStyles",label:(0,fl.__)("Use page styles","spacepress-admin")})]}),p&&m&&(0,Et.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ic,label:(0,fl.__)("Use page styles","spacepress-admin"),"aria-pressed":f,onClick:()=>void u(dl,"pageStyles")}),e&&n&&!i.fixed&&(0,Et.jsx)(RB,{body:n,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Et.jsxs)(Et.Fragment,{children:[n&&(0,Et.jsx)(LB,{layout:t?.layout,styles:o}),(0,Et.jsx)(vB,{})]}),t?.canCopyPage&&(0,Et.jsx)(HB,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Et.jsx)(MH,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Et.jsx)(Kn.PostLastRevision,{})]})}var Zt,UB,Kn,qb,Ar,$B,ml,fl,GB,Et,_ee,jB,See,Ree,XB=a(()=>{"use strict";Zt=c(P(),1),UB=c(_l(),1);Ob();_B();CB();WR();FB();Sb();BB();vt();et();Kn=c(li(),1),qb=c(ya(),1),Ar=c(Be(),1),$B=c(Qt(),1),ml=c(Kr(),1),fl=c($e(),1),GB=c(Ub(),1);Jo();si();Up();Et=c(S(),1),{interfaceStore:_ee,MoreMenuPreferenceItem:jB,ViewMoreMenuGroup:See}=WB(Kn.privateApis);Ree=[]});var ZB=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e571f0ef6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e571f0ef6"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as Cee,privateApis as kee}from"@wordpress/route";import{unlock as Eee,useRouter as Tee}from"@spacepress-admin/admin-toolkit";function JB(e,t,o){let n=Cee(),r=Tee(),i=Pee(),s=(0,us.useRef)(t?null:e??null);(0,us.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,us.useCallback)(f=>{n({to:o(f.postType,f.postId)})},[n,o]),d=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,us.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var us,Pee,QB=a(()=>{"use strict";us=c(P(),1),{useCanGoBack:Pee}=Eee(kee)});function Iee(){let e=(0,tj.useSelect)(t=>t(oj.store).get("core","showIconLabels"),[]);(0,ej.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var ej,tj,oj,nj,rj=a(()=>{"use strict";ej=c(P(),1),tj=c(Be(),1),oj=c(Ub(),1);nj=Iee});import{useNavigate as Nee}from"@wordpress/route";function aj(e,t,o){let n=Nee(),r=(0,Yb.useRef)(null),i=(0,ij.useSelect)(s=>{let l=s(sj.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,Yb.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var Yb,ij,sj,cj=a(()=>{"use strict";Yb=c(P(),1),ij=c(Be(),1),sj=c(Qt(),1)});function pj(e,t){let o=(0,Kb.useSelect)(r=>{let i=r(dj.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!Aee.includes(i.code))return null;let s=r(GR.store).getNotices().find(l=>l.id==="editor-save"&&l.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:n}=(0,Kb.useDispatch)(GR.store);(0,lj.useEffect)(()=>{o&&n(o,{id:"editor-save"})},[o,n])}var lj,Kb,dj,GR,Aee,uj=a(()=>{"use strict";lj=c(P(),1),Kb=c(Be(),1),dj=c(Qt(),1),GR=c(Uc(),1),Aee=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as Mee,useLinkProps as Oee}from"@wordpress/route";import{unlock as Dee,SiteIconBackButton as Lee}from"@spacepress-admin/admin-toolkit";function fj(){let{permalink:e,label:t}=(0,ou.useSelect)(n=>{let r=n(gi.store),i=r.getCurrentPostType(),s=i?n(mj.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,xt.jsx)(gi.PluginMoreMenuItem,{icon:V0,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,gl.__)("View post","spacepress-admin")}):null}function jee({to:e}){let t=mb(),o=(0,fs.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Pn.useEffect)(()=>{if(t)return sR(!0),()=>sR(!1)},[t]),t?.compact?(0,xt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,gl.__)("Dashboard","spacepress-admin"),children:[(0,xt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Id,label:(0,gl.__)("Go back","spacepress-admin"),onClick:()=>$p("admin")}),(0,xt.jsx)(gi.PluginMoreMenuItem,{icon:Ys,onClick:()=>$p("palette"),children:(0,gl.__)("Search","spacepress-admin")}),o&&(0,xt.jsx)(fj,{})]}):(0,xt.jsxs)(xt.Fragment,{children:[!t&&(0,xt.jsx)(Lee,{to:e}),o&&(0,xt.jsx)(fj,{})]})}function zee(e,t,o){return e==="sp_tsx_page"?"/":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function Uee({settings:e,postType:t,postId:o,isPreview:n=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,o);nj(),aj(t,o,i),pj(t,o);let l=Mee(),d=(0,Pn.useRef)(),p=(0,fs.useRefEffect)(M=>{M.inert=!0;function L(){r!==null&&l({to:s})}return M.parentElement?.addEventListener("click",L),()=>{M.parentElement?.removeEventListener("click",L),M.inert=!1}},[l,s,r]),{page:f,site:u,pageStyles:m,images:h,body:b,setBody:v,deck:g,styleRef:x,focusRef:y,revisionsRef:R}=YB(t,o,n),w=PB(b,t,o,n),_=(0,fs.useMergeRefs)([x,y,n?p:null,d,v]),C=(0,Pn.useRef)(null),k=Oee({to:s}),T=(0,fs.usePrevious)(n)??n;(0,Pn.useEffect)(()=>{n!==T&&(n?C.current?.focus():d.current?.focus())},[n,T]);let I=JB({postType:t,postId:o},n,i),O=(0,ou.useSelect)(M=>M(gi.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:N}=(0,ou.useDispatch)(gi.store);(0,Pn.useLayoutEffect)(()=>{O&&N("post-only")},[O,N]);let U=(0,Pn.useMemo)(()=>({...e,...I,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:w.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:w.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:w.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:n||w.mode==="interact"}),[e,n,I,w.mode]);return!t||!o?null:(0,xt.jsxs)("div",{ref:R,className:"spacepress-admin-site-editor","data-fixed-page":w.fixed||void 0,"data-editor-mode":w.mode,children:[(0,xt.jsxs)(Fee,{postType:t,postId:o,settings:U,styles:e.styles,forceDisableBlockTools:n,contentRef:_,iframeProps:{tabIndex:n?-1:0},children:[!n&&(0,xt.jsx)(Hee,{children:(0,xt.jsx)(KB,{canvas:w,page:f,site:u,pageStyles:m,body:b,deck:g,children:(0,xt.jsx)(jee,{to:zee(t,o,s)})})}),u&&h.map((M,L)=>(0,xt.jsx)(hB,{postId:o,postType:t,slot:M,interact:w.mode==="interact"},o+":"+L)),(0,xt.jsx)(Bee,{})]}),w.fixed&&(0,xt.jsx)(OH,{}),w.mode==="interact"&&(0,xt.jsx)(NB,{body:b,exit:w.exit}),(0,xt.jsx)(Vee,{isActive:!n}),n&&r!==null&&(0,xt.jsx)("a",{...k,className:G("spacepress-admin-site-editor__hyperlink",k.className),"aria-label":(0,gl.__)("Edit","spacepress-admin"),ref:C})]})}var Pn,mj,ou,gi,gl,fs,xt,Fee,Vee,Hee,Bee,Wee,gj,hj=a(()=>{"use strict";we();vt();et();aR();Pn=c(P(),1),mj=c(Qt(),1),ou=c(Be(),1),gi=c(li(),1),gl=c($e(),1),fs=c(Kr(),1);vb();CH();EH();Sb();cB();bB();XB();WR();ZB();QB();rj();cj();uj();xt=c(S(),1),{Editor:Fee,FullscreenMode:Vee,BackButton:Hee,PreferencesModal:Bee}=Dee(gi.privateApis);Wee=(0,Pn.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,xt.jsx)(Uee,{...r,entityEditorPath:o})}return{default:t(e(n))}}),gj=Wee});function nu({children:e}){return(0,bj.jsx)(Co,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var bj,qR=a(()=>{"use strict";es();bj=c(S(),1)});import{unlock as $ee}from"@spacepress-admin/admin-toolkit";function qee({settings:e,template:t,postType:o,postId:n}){let r=(0,Xb.useRef)(null);return(0,hi.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,hi.jsx)(Mr.BlockContextProvider,{value:{postId:n,postType:o},children:(0,hi.jsx)(Gee,{value:t,settings:e,children:(0,hi.jsx)(Mr.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,hi.jsxs)(xj.Disabled,{children:[(0,hi.jsx)(Mr.__unstableEditorStyles,{styles:e.styles}),(0,hi.jsx)(Mr.BlockList,{renderAppender:!1})]})})})})})}var Xb,xj,Mr,hi,Gee,Yee,yj,wj=a(()=>{"use strict";Xb=c(P(),1),xj=c(At(),1),Mr=c(ya(),1);vb();hi=c(S(),1),{ExperimentalBlockEditorProvider:Gee}=$ee(Mr.privateApis);Yee=(0,Xb.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(qee))}}),yj=Yee});function YR({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,_j.jsx)("iframe",{src:t.toString(),title:(0,vj.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var vj,_j,Sj=a(()=>{"use strict";vj=c($e(),1),_j=c(S(),1)});var Cj=Ze((WHe,Rj)=>{"use strict";Rj.exports=window.wp.blockSerializationDefaultParser});function Kee(e){let t=(0,bi.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,bi.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,bi.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,bi.createBlock)("core/html",{content:e})]}function kj(e,t,o){if(!su(e))return;let n=(0,Zb.select)(KR.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,bi.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?Kee(s.originalContent):[s]);(0,Zb.dispatch)(KR.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var bi,KR,Zb,Ej=a(()=>{"use strict";bi=c(Bb(),1),KR=c(Qt(),1),Zb=c(Be(),1);sx()});import{unlock as Xee}from"@spacepress-admin/admin-toolkit";function*Pj(e){for(let t of e)yield t,t.innerBlocks&&(yield*Pj(t.innerBlocks))}function XR(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function Tj(e){return e?Ij((0,ZR.parse)(e)):void 0}async function Ij(e){let t=[];for(let o of Pj(e))if(o.blockName==="core/navigation"){t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>Tj(XR(r)))):t.push(Xee((0,Ho.resolveSelect)(Bo.store)).getNavigationFallbackId().then(r=>(0,Ho.resolveSelect)(Bo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>Tj(XR(i)))))}else o.blockName==="core/page-list"&&t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function Zee(e){if(e)return Promise.allSettled([(0,Ho.resolveSelect)(Bo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Ho.resolveSelect)(Bo.store).getEntityRecord("root","globalStyles",e)])}async function ru(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:o}=e;try{let{editorPost:n,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(n(t,o))}catch(n){throw new hl("Could not load editor assets",{cause:n})}await Promise.allSettled([(0,Ho.resolveSelect)(Bo.store).getEntityRecord("postType",t,o).then(n=>{let r=XR(n),i=r?(0,ZR.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&kj(t,o,r),Ij(i)}),(0,Ho.resolveSelect)(Bo.store).canUser("update",{kind:"root",name:"site"}),(0,Ho.resolveSelect)(Bo.store).__experimentalGetCurrentGlobalStylesId().then(Zee),(0,Ho.resolveSelect)(Bo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Ho,Bo,ZR,hl,JR=a(()=>{"use strict";Ho=c(Be(),1),Bo=c(Qt(),1),ZR=c(Cj(),1);Ej();hl=class extends Error{}});var Mj={};wt(Mj,{default:()=>Aj});import{privateApis as Jee}from"@wordpress/route";import{unlock as Qee}from"@spacepress-admin/admin-toolkit";function tte(e){return"url"in e?(0,Sa.jsx)(YR,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,Sa.jsx)(yj,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,Sa.jsx)(gj,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function Aj({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=ete({from:e})??{},[n,r]=(0,iu.useState)(),[i,s]=(0,iu.useState)({isLoaded:!1,template:[]});if((0,iu.useEffect)(()=>{let p=!1;return t&&ote(t,o).then(f=>{p||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof hl){p||r(f);return}p||s({isLoaded:!0,template:void 0})}),()=>{p=!0}},[t,o]),n)throw n;if(!t)return null;let{component:l=tte,...d}=t;return i.isLoaded?(0,Sa.jsx)(l,{...d,template:i.template??[]}):(0,Sa.jsx)(nu,{children:(0,Sa.jsx)(Nj.ProgressBar,{})})}var iu,Nj,Sa,ete,ote,Oj=a(()=>{"use strict";iu=c(ye(),1),Nj=c(At(),1);hj();qR();wj();Sj();JR();Sa=c(S(),1),{useLoaderData:ete}=Qee(Jee);ote=async(e,t)=>{try{await(t??ru(e))}catch(n){if(!t||!(n instanceof hl))throw n;await ru(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var Qj=c(dC(),1),ez=c(_l(),1);var gC=c(Qt(),1),hC=c(Be(),1),bC=c(ix(),1);sx();var xC=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,hC.select)(gC.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&su(p));return t(l?{...e,path:(0,bC.addQueryArgs)(o,{_embed:"author"})}:e)};var tx=c(P(),1),tn=c(Be(),1),jBe=c(ka(),1);import{privateApis as Nte}from"@wordpress/route";import{unlock as Ate}from"@spacepress-admin/admin-toolkit";var sC=c(P(),1),Wj=c(ka(),1);we();var $j=c($e(),1),nC=c(Be(),1),rC=c(Qt(),1);import{privateApis as hte}from"@wordpress/route";import{Page as bte,useColorPreference as xte,unlock as yte}from"@spacepress-admin/admin-toolkit";we();var Tt=c(P(),1);vt();var Jb=c(ka(),1);et();var Or=c(At(),1),Lj=c(Qt(),1),bl=c($e(),1),Qb=c(Kr(),1),Fj=c(jh(),1),Xn=c(Be(),1),ex=c(Uc(),1),Vj=c(dS(),1);import{NavigableRegion as nte,useColorPreference as rte,Page as ite,unlock as ste,EntityValidityProvider as ate,formatDocumentTitle as Dj,useRouterState as eC,useSiteName as cte}from"@spacepress-admin/admin-toolkit";import{speak as lte}from"@wordpress/a11y";import{privateApis as dte}from"@wordpress/route";var pa=c(P(),1);es();var ss=c($e(),1),nR=c(Be(),1);et();Jo();we();vt();var XF=c(At(),1);et();var BF=c(P(),1),jF=c(At(),1),zF=c(S(),1);import{privateApis as nJ}from"@wordpress/route";import{unlock as rJ}from"@spacepress-admin/admin-toolkit";var{createLink:iJ}=rJ(nJ);function sJ(e,t){return(0,zF.jsx)(jF.__experimentalItem,{as:"a",ref:t,...e})}var aJ=(0,BF.forwardRef)(sJ),cJ=iJ(aJ),eb=cJ;var qF=c(P(),1);vt();es();var ob=c(At(),1),YF=c($e(),1);et();vt();var UF=c(S(),1);function OS({badge:e}){return e==null||e===""?null:(0,UF.jsx)(g_,{children:String(e)})}var KF=c(ne(),1);et();var tb={home:Rc,dashboard:Rc,page:Cc,pages:Cc,post:Mc,verse:Mc,book:Tc,docs:Tc,postContent:Tc,postList:sh,list:sh,listView:zg,table:cp,database:cp,grid:Sc,image:qs,media:qs,brush:Ui,calendar:p0,design:Ui,settings:Jr,cog:Jr,gear:Jr,clock:hh,location:Wg,star:ph,person:nh,mail:Pg,people:$i,pin:a1,users:$i,plugins:Ec,postAuthor:nh,comment:Xr,comments:Xr,commentContent:Xr,envelope:Pg,store:Ks,commerce:Ks,cart:Ks,products:Ks,globe:Zr,globals:Zr,shield:Pc,starEmpty:ph,identity:Pc,lock:e1,mapMarker:Wg,key:K0,tool:Gi,tools:Gi,chartBar:Wi,analytics:Wi,layout:Z0,box:l0,archive:Pd,bell:Md,tag:C1,time:hh,category:ug,code:kg,file:Ag,wordpress:gp,styles:Ic,navigation:Yg,payment:kc,paragraph:Xg,"admin-home":Rc,"admin-page":Cc,"admin-post":Mc,"admin-media":qs,"admin-comments":Xr,"admin-appearance":Ui,"admin-plugins":Ec,"admin-users":$i,"admin-tools":Gi,"admin-settings":Jr,"admin-generic":Jr,"admin-site":Zr,"admin-site-alt3":Zr,"admin-network":Zr,"admin-customizer":Ic,"admin-links":Yg,"book-alt":Tc,"chart-bar":Wi,"chart-area":Wi,"chart-line":Wi,"chart-pie":Wi,"editor-code":kg,"editor-table":cp,"grid-view":Sc,"list-view":zg,"media-document":Ag,"media-archive":Pd,"shield-alt":Pc,"wordpress-alt":gp,groups:$i,networking:Zr,"products-alt":Ks,money:kc,"money-alt":kc,art:Ui,category_icon:ug};function WF(e){let t=e.trim();if(t){if(Object.hasOwn(tb,t))return tb[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(tb,o))return tb[o]}}}var lJ={dashboard:Rc,settings:Jr,"settings-general":Jr,"settings-users":$i,"settings-reading":Xg,"settings-discussion":Xr,"settings-plugins":Ec,"settings-tools":Gi,"settings-deployments":Pd,"settings-experiments":Gi,page:Cc,post:Mc,plugins:Ec,attachment:qs,media:qs,comment:Xr,comments:Xr,globals:Zr,tools:Gi,users:$i,"users-identity":Pc,classic:gp,finance:kc};function $F(e){for(let[t,o]of Object.entries(lJ))e(t,{icon:o})}var Rr=c(S(),1);function GF(e){return(0,qF.isValidElement)(e)&&(e.type===KF.SVG||e.type==="svg")}function DS(e){if(GF(e))return(0,Rr.jsx)(qe,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,Rr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=WF(e);if(GF(t))return(0,Rr.jsx)(qe,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,Rr.jsx)(ob.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function nb(){return(0,Rr.jsx)(qe,{icon:(0,YF.isRTL)()?w0:S0})}function ts({icon:e,badge:t,trailing:o,children:n}){return(0,Rr.jsxs)(Co,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[DS(e),(0,Rr.jsx)(ob.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,Rr.jsx)(OS,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var qc=c(S(),1);function Vp({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,qc.jsx)(ts,{icon:t,badge:n,children:o});return s?(0,qc.jsxs)(XF.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:G("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,qc.jsx)(qe,{icon:r0,size:20})]}):(0,qc.jsx)(eb,{to:r,className:G("spacepress-admin-sidebar-navigation-item",e),children:l})}we();var ZF=c(At(),1);var rb=c(S(),1);function LS({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,rb.jsx)(ZF.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,rb.jsx)(ts,{icon:o,badge:r,trailing:(0,rb.jsx)(nb,{}),children:n})})}we();var JF=c(P(),1);vt();var Yc=c(At(),1);et();var QF=c(Kr(),1),eV=c(Be(),1);Jo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var ri=c(S(),1),dJ=.2;function FS({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,eV.useSelect)(f=>f(ke).getMenuItems(),[]),d=(0,JF.useMemo)(()=>l.filter(f=>f.parent===t),[l,t]),p=(0,QF.useReducedMotion)();return(0,ri.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,ri.jsx)(Yc.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,ri.jsx)(ts,{icon:o,badge:r,trailing:(0,ri.jsx)(qe,{icon:b0,className:G("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,ri.jsx)(Yc.__unstableAnimatePresence,{initial:!1,children:i&&(0,ri.jsx)(Yc.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:dJ,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((f,u)=>(0,ri.jsx)(Vp,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var ib=c(S(),1);function VS({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,ib.jsx)(eb,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,ib.jsx)(ts,{icon:o,badge:r,trailing:(0,ib.jsx)(nb,{}),children:n})})}vt();es();var Kc=c(At(),1),sb=c($e(),1);et();var oV=c(Kr(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var os=c(S(),1);import{useNavigate as pJ}from"@wordpress/route";var uJ=.3,tV=e=>({x:e==="forward"?100:-100,opacity:0}),fJ={initial:tV,animate:{x:0,opacity:1},exit:tV};function HS({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:l}){let d=(0,sb.isRTL)()?Fd:Gs,p=(0,oV.useReducedMotion)(),f=pJ(),u=async m=>{m.preventDefault(),await f({to:r?.to??""}),l({id:i,direction:"backward"})};return(0,os.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,os.jsx)(Kc.__unstableAnimatePresence,{initial:!1,children:(0,os.jsxs)(Kc.__unstableMotion.div,{custom:n,variants:fJ,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:p?0:uJ,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,os.jsxs)(Co,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,os.jsx)(Ue,{icon:d,onClick:u,label:(0,sb.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,os.jsx)(Kc.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},s)})})}vt();es();var nV=c(At(),1);et();var Hp=c($e(),1),rV=c(ye(),1),iV=c(Be(),1),sV=c(Qt(),1);Jo();import{Link as mJ}from"@wordpress/route";import{unlock as gJ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var qt=c(S(),1),{Menu:ca}=gJ(nV.privateApis);function hJ(){let{currentUser:e,logoutUrl:t}=(0,iV.useSelect)(i=>{let{getCurrentUser:s}=i(sV.store),{getDashboardContext:l}=i(ke);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,rV.useState)();return(0,qt.jsx)(aa.Provider,{delay:0,children:(0,qt.jsxs)(aa.Root,{children:[(0,qt.jsxs)(ca,{onOpenChange:()=>{},children:[(0,qt.jsx)(ca.TriggerButton,{render:(0,qt.jsx)(aa.Trigger,{"aria-label":(0,Hp.__)("Account","spacepress-admin"),render:(0,qt.jsx)(bo,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,qt.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,qt.jsx)(qe,{size:22,icon:A0})})}),(0,qt.jsxs)(ca.Popover,{children:[(0,qt.jsx)(ca.Item,{render:(0,qt.jsx)(mJ,{to:"/profile"}),children:(0,qt.jsx)(ca.ItemLabel,{children:(0,Hp.__)("Profile","spacepress-admin")})}),(0,qt.jsx)(ca.Item,{render:(0,qt.jsx)("a",{href:t}),children:(0,qt.jsx)(ca.ItemLabel,{children:(0,Hp.__)("Log out","spacepress-admin")})})]})]}),(0,qt.jsx)(aa.Popup,{children:(0,Hp.__)("Account","spacepress-admin")})]})})}var aV=hJ;we();vt();var cb=c(Be(),1),rs=c($e(),1),MV=c(Qt(),1),OV=c(lV(),1);et();var Jc=c(pV(),1),DV=c(jh(),1),JS=c(ix(),1);Up();import{SiteIconLink as PJ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var Cr=c(S(),1),IJ={displayShortcut:Jc.displayShortcut.primary("k"),ariaKeyShortcut:Jc.rawShortcut.primary("k"),label:Jc.shortcutAriaLabel.primary("k")};function NJ(){let{homeUrl:e,siteTitle:t}=(0,cb.useSelect)(l=>{let{getEntityRecord:d}=l(MV.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,JS.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,cb.useDispatch)(DV.store),n=(0,rs.__)("Open command palette","spacepress-admin"),r=la(),i,s;return r?r==="/"?(i={href:XS(e,r),"aria-label":(0,rs.__)("Back to site","spacepress-admin")},s=(0,rs.__)("\u2190 Back to site","spacepress-admin")):(i={href:XS(e,r),"aria-label":(0,rs.sprintf)((0,rs.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,JS.filterURLForDisplay)(e):"/"),(0,Cr.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,Cr.jsx)(PJ,{to:"/","aria-label":(0,rs.__)("Go to the Dashboard","spacepress-admin")}),(0,Cr.jsx)(xp,{...i,className:G("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,Cr.jsxs)("span",{children:[(0,Cr.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,OV.decodeEntities)(t)}),(0,Cr.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,Cr.jsx)(yn,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,Cr.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ys,onClick:()=>o(),size:"compact",label:n,shortcut:IJ})})]})}var LV=NJ;var Wp=c(P(),1),HV=c(Be(),1);Jo();import{useMatches as MJ}from"@spacepress-admin/admin-toolkit";var FV=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},AJ=(e,t,o)=>{if(!o||o===e)return!1;let n=FV(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},lb=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=FV(e),r=null,i=0;for(let s of t)s.to&&AJ(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Qc=(e,t)=>e?t.find(o=>o.id===e):void 0,QS=(e,t)=>{let o=Qc(Qc(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:QS(o.id,t)},VV=(e,t)=>{let o=Qc(Qc(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},eR=(e,t)=>{let o=Qc(e,t);if(o)return o.parent_type==="submenu"?o.id:eR(Qc(o.parent,t)?.id,t)};var OJ=(e,t)=>{if(e)return e.parent_type==="drilldown"?QS(e.id,t):eR(e.id,t)},tR=(e,t)=>{let o=lb(e,t);return[OJ(o,t),VV(o?.id,t)]};function BV(){let e=MJ(),t=(0,HV.useSelect)(l=>l(ke).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,Wp.useState)(()=>tR(o,t)[0]),[i,s]=(0,Wp.useState)(()=>tR(o,t)[1]);return(0,Wp.useEffect)(()=>{let[l,d]=tR(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}vt();var zV=c(At(),1);et();var is=c($e(),1);import{Link as DJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var $n=c(S(),1),LJ={info:q0,warning:f0,star:_1,bell:Md},jV={primary:"solid",secondary:"outline",link:"minimal"},FJ={info:(0,is.__)("Information","spacepress-admin"),warning:(0,is.__)("Warning","spacepress-admin"),urgent:(0,is.__)("Urgent","spacepress-admin"),error:(0,is.__)("Error","spacepress-admin")},VJ={info:"info",warning:"warning",urgent:"error",error:"error"};function UV({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?LJ[e.icon]:void 0,o=e.action?.style&&jV[e.action.style]?jV[e.action.style]:"outline";return(0,$n.jsx)(zV.Notice,{status:VJ[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,$n.jsxs)(yn,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,$n.jsx)(qe,{icon:t,size:24,"aria-label":(0,is.sprintf)((0,is.__)("%s notification","spacepress-admin"),FJ[e.severity]||e.severity)}),(0,$n.jsxs)(yn,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,$n.jsxs)(yn,{direction:"column",children:[(0,$n.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,$n.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,$n.jsx)(bo,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,$n.jsx)(DJ,{to:e.action.url}),children:e.action.text})]})]})})}var WV=c(P(),1);es();var db=c($e(),1),pb=c(At(),1),da=c(S(),1);import{Page as HJ}from"@spacepress-admin/admin-toolkit";var ai=class extends WV.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,da.jsx)(HJ,{title:(0,db.__)("Something went wrong","spacepress-admin"),children:(0,da.jsxs)(Co,{direction:"column",gap:4,align:"flex-start",children:[(0,da.jsx)("div",{style:{width:"100%"},children:(0,da.jsx)(pb.Notice,{status:"error",isDismissible:!1,children:(0,db.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,da.jsx)(pb.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,db.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var ub=c(P(),1);vt();var $V=c(Be(),1),fb=c($e(),1),GV=c(At(),1);Jo();var Lt=c(S(),1);import{Link as BJ,useNavigate as jJ}from"@wordpress/route";import{unlock as zJ}from"@spacepress-admin/admin-toolkit";var{Menu:Sn}=zJ(GV.privateApis);function qV(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function YV(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!qV(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function UJ(e){if(!(e.callback||!e.to))return qV(e)?(0,Lt.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,Lt.jsx)(BJ,{to:e.to})}function WJ(e,t){return(0,Lt.jsx)(Sn.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:YV(e,t),children:e.label?(0,Lt.jsx)(Sn.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function $J(e,t){return(0,Lt.jsxs)(ub.default.Fragment,{children:[(0,Lt.jsx)(Sn.Separator,{}),(0,Lt.jsxs)(Sn.Group,{children:[e.label&&(0,Lt.jsx)(Sn.GroupLabel,{children:e.label}),oR(e.children,t)]})]},`group-${e.id}`)}function GJ(e,t){return(0,Lt.jsxs)(Sn,{children:[(0,Lt.jsx)(Sn.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,Lt.jsx)(Sn.ItemLabel,{children:e.label})}),(0,Lt.jsx)(Sn.Popover,{children:oR(e.children,t)})]},`submenu-${e.id}`)}function oR(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?$J({...o,children:n},t):GJ({...o,children:n},t):WJ(o,t)})}function qJ({icon:e,item:t}){let[o,n]=(0,ub.useState)(!1),r=YV(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,fb.sprintf)((0,fb.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:UJ(t)})}function YJ({parent:e,icon:t,label:o}){let n=(0,$V.useSelect)(s=>s(ke).getMetaMenuItems(e),[e]),r=n.length,i=jJ();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,Lt.jsx)(qJ,{icon:t,item:n[0]}):(0,Lt.jsxs)(Sn,{children:[(0,Lt.jsx)(Sn.TriggerButton,{render:(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,Lt.jsx)(Sn.Popover,{className:"spacepress-admin-site-hub_help-menu",children:oR(n,i)})]})}var KV=YJ;var kt=c(S(),1),XV=["home","content","commerce","data","site","extensions"],ZV={content:(0,ss.__)("Content","spacepress-admin"),commerce:(0,ss.__)("Commerce","spacepress-admin"),data:(0,ss.__)("Data","spacepress-admin"),site:(0,ss.__)("Manage","spacepress-admin"),extensions:(0,ss.__)("Extensions","spacepress-admin"),system:(0,ss.__)("System","spacepress-admin")};function KJ(e,t){return t||(e in ZV?ZV[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function XJ(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:KJ(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!XV.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...XV,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function ZJ(){let e=(0,nR.useSelect)(g=>g(ke).getCurrentNudge(),[]),[t,o]=(0,pa.useState)(),[n,r,i,s]=BV(),l=(0,nR.useSelect)(g=>g(ke).getMenuItems(),[]),d=(0,pa.useMemo)(()=>l.find(g=>g.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",f=({id:g,direction:x})=>{o(x),r(g)},u=g=>{s(i===g?void 0:g)},m=(0,pa.useMemo)(()=>l.filter(g=>g.parent===n),[l,n]),h=(0,pa.useMemo)(()=>d?.parent!==void 0?l.find(({id:g})=>g===d.parent):l[0],[d,l]),b=g=>g.parent_type==="dropdown"?(0,kt.jsx)(FS,{id:g.id,className:"spacepress-admin-sidebar-navigation-item",icon:g.icon,badge:g.badge,isExpanded:i===g.id,onToggle:()=>u(g.id),children:g.label},g.id):g.parent_type==="drilldown"?(0,kt.jsx)(LS,{id:g.id,icon:g.icon,badge:g.badge,onNavigate:f,children:g.label},g.id):g.parent_type==="submenu"?(0,kt.jsx)(VS,{id:g.id,to:g.to,icon:g.icon,badge:g.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:g.label},g.id):(0,kt.jsx)(Vp,{to:g.to,icon:g.icon,badge:g.badge,children:g.label},g.id),v=(0,pa.useMemo)(()=>d?null:XJ(m),[d,m]);return(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,kt.jsx)(LV,{}),(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,kt.jsx)(HS,{isRoot:!d,title:d?d.label:"",backMenuItem:h,backLevelId:d?.parent&&h?.id,animationDirection:t,navigationKey:p,onNavigate:f,content:v?(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:v.map(g=>(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":g.key,children:[g.label&&(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:g.label}),(0,kt.jsx)("div",{role:"list",children:g.items.map(b)})]},g.key))}):(0,kt.jsx)("div",{role:"list",children:m.map(b)})})}),e&&(0,kt.jsx)(ai,{children:(0,kt.jsx)(UV,{nudge:e})}),(0,kt.jsx)(Co,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,kt.jsxs)(Co,{direction:"row",align:"center",justify:"space-between",children:[(0,kt.jsx)(aV,{}),(0,kt.jsx)(Co,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,kt.jsx)(KV,{parent:"wp-logo",icon:qd,label:(0,ss.__)("Help","spacepress-admin")})})]})})]})}var rR=ZJ;var ua=c(jh(),1),fa=c(ye(),1),el=c($e(),1);aR();var gb=c(Be(),1);import{useNavigate as QJ}from"@wordpress/route";Jo();function eQ(){let e=QJ(),t=(0,gb.useSelect)(n=>n(ke).getMenuItems(),[]);return{commands:(0,fa.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,el._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,el.sprintf)((0,el.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:DS(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,f=p?p.to:l.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),d()}}))},[t,e])}}function eH(){return(0,ua.useCommandLoader)({name:"spacepress-admin/navigate",hook:eQ}),null}function tH(){let e=(0,gb.useRegistry)(),t=mb(),o=(0,fa.useRef)(!1);(0,fa.useLayoutEffect)(()=>QV(()=>{o.current=!0,e.dispatch(ua.store).open()}),[e]),(0,fa.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(ua.store).isOpen()?o.current||(e.dispatch(ua.store).close(),$p("palette")):o.current=!1},ua.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='88a46b5a50']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","88a46b5a50"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
`)),document.head.appendChild(e)}var hb=c(Be(),1),oH="core",cR=!1;async function lR(){if(!cR){cR=!0;try{await(0,hb.resolveSelect)(oH).getPostTypes({per_page:-1})}catch{cR=!1}}}function tQ(){try{let t=(0,hb.select)(oH)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var oQ=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function nQ(e,t){let o=t.filter(n=>n.slug!=="product");return oQ.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function rQ(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function iQ(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=rQ(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function dR(e,t){try{let o=tQ(),n=e.flatMap(i=>nQ(i.path,o));return{menuItems:iQ(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Jo();var pR=c(ye(),1);si();var nH=c(Be(),1),rH=c(Qt(),1);import{useEntityValidity as sQ}from"@spacepress-admin/admin-toolkit";function bb(){let{isEntityValid:e,documentChanges:t}=sQ(),o=(0,nH.useSelect)(i=>i(rH.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function uR(){let{isDirty:e}=bb();return(0,pR.useEffect)(()=>{SV(e)},[e]),(0,pR.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var tl=c(P(),1);import{unlock as aQ}from"@spacepress-admin/admin-toolkit";import{privateApis as cQ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var fR=c(S(),1),{useRouterState:lQ}=aQ(cQ),dQ=150;function mR(){let{isLoading:e,isTransitioning:t}=lQ({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,tl.useState)(0),[r,i]=(0,tl.useState)(!1);return(0,tl.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},dQ);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,tl.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,fR.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,fR.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}si();vt();es();var gR=c(Qt(),1),ma=c(Be(),1),sH=c(Gp(),1),Gn=c($e(),1);et();var aH=c(Uc(),1),ci=c(P(),1);import{errorMessage as pQ,getNoticeFromSettledResults as uQ,saveDirtyEntitiesSettled as fQ,useBlocker as mQ,useRouter as gQ}from"@spacepress-admin/admin-toolkit";var Rn=c(S(),1),hQ={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function hR(){let e=gQ(),t=(0,ma.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=bb(),{clearEntityRecordEdits:s}=(0,ma.useDispatch)(gR.store),{createErrorNotice:l}=(0,ma.useDispatch)(aH.store),d=(0,ma.useSelect)(k=>i.some(T=>k(gR.store).isSavingEntityRecord(T.kind,T.name,T.key)),[i]),[p,f]=(0,ci.useState)(!1),u=(0,ci.useRef)(!1),m=(0,ci.useRef)(!1),h=(0,ci.useRef)(i),b=(0,ci.useRef)(n);b.current=n;let v=p||d||!!r?.saving,g=mQ({shouldBlockFn:({current:k,next:T})=>b.current&&k.pathname!==T.pathname,withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,ci.useEffect)(()=>e.subscribe("onResolved",()=>{if(m.current){for(let k of h.current)k.key!==void 0&&s(k.kind,k.name,k.key);m.current=!1,h.current=[]}}),[s,e]);let x=o?(0,Gn.__)("Save changes before leaving?","spacepress-admin"):(0,Gn.__)("Fix errors before leaving?","spacepress-admin"),y=o?(0,Gn.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,Gn.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),R=(0,Gn.__)("Discard changes","spacepress-admin"),w=o?(0,Gn.__)("Save changes","spacepress-admin"):(0,Gn.__)("Continue editing","spacepress-admin"),_=k=>void l(k,{...hQ,icon:(0,Rn.jsx)(qe,{icon:L0})}),C=()=>{m.current=!1,h.current=[],g.reset?.()};return g.status==="blocked"?(0,Rn.jsx)(ti.Root,{open:!0,title:x,onOpenChange:k=>{k||C()},children:(0,Rn.jsxs)(ti.Popup,{children:[(0,Rn.jsxs)(ti.Header,{children:[(0,Rn.jsx)(ti.Heading,{}),(0,Rn.jsx)(ti.CloseIcon,{})]}),(0,Rn.jsx)("p",{children:y}),(0,Rn.jsxs)(ti.Footer,{children:[(0,Rn.jsx)(bo,{variant:"minimal",tone:"neutral",disabled:v,onClick:()=>{m.current=!0,h.current=[...i],(0,sH.doAction)("spAdmin.unsavedChangesDiscarded"),g.proceed()},children:R}),(0,Rn.jsx)(bo,{loading:o&&v,disabled:v,loadingAnnouncement:(0,Gn.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){C();return}if(!u.current){u.current=!0,f(!0),m.current=!1,h.current=[];try{let k=await fQ({registry:t,dirtyEntityRecords:i});if(r?.dirty&&k.push(...await Promise.allSettled([r.save()])),k.every(I=>I.status==="fulfilled")){g.proceed();return}let T=uQ({results:k,messages:{error:(0,Gn.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});T.kind==="error"&&_(T.message)}catch(k){_(pQ(k,(0,Gn.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:w})]})]})}):null}var De=c(S(),1),pte=(0,Tt.lazy)(()=>import("@spacepress-admin/ai-agent")),ute=(0,Tt.lazy)(()=>Promise.resolve().then(()=>(Oj(),Mj))),{Outlet:QR,useLoaderData:Hj}=ste(dte),fte=.2,xl=(0,Tt.createContext)("");function mte(e){let t=(0,Tt.useRef)(!1),o=eC({select:m=>m.location.pathname}),n=Hj({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=cte(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,Xn.useSelect)(m=>({labels:!l&&i?m(Lj.store).getPostType(i)?.labels:void 0,menuItems:m(ke).getMenuItems()}),[l,i]),{fullTitle:f,leafTitle:u}=(0,Tt.useMemo)(()=>{let m=l;!m&&i&&(m=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let h=lb(o,p);if(m){let v=h?.label&&h.to!=="/"&&h.label!==m?h.label:void 0;return{fullTitle:Dj(m,v,s),leafTitle:m}}if(!h?.label)return{fullTitle:void 0,leafTitle:void 0};let b=h.parent?p.find(v=>v.id===h.parent)?.label:void 0;return{fullTitle:Dj(h.label,b,s),leafTitle:h.label}},[o,l,i,d,p,s]);(0,Tt.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,Tt.useEffect)(()=>{u&&_V(u)},[u]),(0,Tt.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&lte(u,"assertive")},[u])}function gte(){let e=(0,Xn.useSelect)(g=>g(ke).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=rte(),o=(0,Qb.useViewportMatch)("medium","<"),[n,r]=(0,Tt.useState)(!1),i=(0,Or.__unstableUseNavigateRegions)(),s=(0,Qb.useReducedMotion)(),l=eC({select:g=>String(g.matches.at(-1)?.routeId??"")}),d=eC({select:g=>g.location.pathname});mte(l),eH(),tH();let{createErrorNotice:p}=(0,Xn.useDispatch)(ex.store);function f(g){p((0,bl.sprintf)((0,bl.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),g))}let{canvas:u}=Hj({from:l})??{};(0,Tt.useEffect)(()=>{r(!1)},[d,o]);let m=Wn(),h=u?.isPreview&&o&&!m;(0,Tt.useEffect)(()=>{vV(d)},[d]),(0,Tt.useEffect)(()=>{if(!e)return;let g=!0,x;return lR(),import("@spacepress-admin/ai-agent").then(({store:y})=>{g&&(x=y,(0,Xn.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>dR((0,Xn.select)(ke).getRoutes(),(0,Xn.select)(ke).getMenuItems())}))}).catch(()=>{}),()=>{g=!1,x&&(0,Xn.dispatch)(x).removeContextEntry("sitemap")}},[e]);let b=(0,De.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:o1,onClick:()=>r(!0),label:(0,bl.__)("Open sidebar","spacepress-admin"),size:"compact"}),v={type:"tween",duration:s?0:fte,ease:"easeOut"};return(0,De.jsx)(Or.SlotFillProvider,{children:(0,De.jsxs)(ate,{children:[(0,De.jsxs)(Jb.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,De.jsx)(mR,{}),(0,De.jsxs)(Jb.ThemeProvider,{color:t.sidebar,children:[o&&!m&&(0,De.jsx)(ite.SidebarToggleFill,{children:b}),(0,De.jsx)(uR,{}),(0,De.jsx)(hR,{}),(0,De.jsx)(Fj.CommandMenu,{}),(0,De.jsx)(ex.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,De.jsx)("div",{...i,ref:i.ref,className:G("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,De.jsx)(Or.__unstableAnimatePresence,{children:o&&n&&(0,De.jsx)(Or.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:v,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:g=>{g.key==="Escape"&&r(!1)}})}),(0,De.jsx)(Or.__unstableAnimatePresence,{children:o&&n&&!m&&(0,De.jsx)(Or.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:v,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,De.jsx)(rR,{})})}),!o&&!m&&(0,De.jsx)(nte,{ariaLabel:(0,bl.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,De.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,De.jsx)(rR,{})})}),(0,De.jsx)(xl.Provider,{value:"base",children:(0,De.jsx)(QR,{})}),(0,De.jsx)(xl.Provider,{value:"stage",children:(0,De.jsx)(QR,{})}),(0,De.jsx)(xl.Provider,{value:"inspector",children:(0,De.jsx)(QR,{})}),u&&(0,De.jsx)(Jb.ThemeProvider,{color:t.app,children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[h&&(0,De.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,De.jsx)("div",{className:G("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":h}),children:(0,De.jsx)(ai,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)(ute,{currentRouteId:l})})})})]})})]})})]})]}),(0,De.jsx)(Vj.PluginArea,{onError:f}),e&&(0,De.jsx)(ai,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)(pte,{})})})]})})}var tC=gte;qR();JR();function Bj(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}jp();si();Up();var en=c(S(),1),{createRootRoute:wte,createRoute:jj,createRouter:vte,createLazyRoute:_te,createBrowserHistory:Gj,useLoaderData:Ste,parseHref:qj}=yte(hte),yl=e=>import(e);function iC({children:e,wrapperClassname:t}){let{themeColorSettings:o}=xte();return(0,en.jsx)(Wj.ThemeProvider,{color:o.app,children:(0,en.jsx)("div",{className:G("spacepress-admin-layout__surface",t),children:(0,en.jsx)(ai,{children:e})})})}function Rte(){let e=(0,sC.useContext)(xl);if(!e)return(0,en.jsx)(tC,{});if(e==="stage")return(0,en.jsx)(iC,{wrapperClassname:"is-stage",children:(0,en.jsx)(bte,{children:(0,en.jsx)(nu,{children:(0,en.jsx)("h1",{children:(0,$j.__)("Route not found","spacepress-admin")})})})})}var oC=wte({component:tC,loader:async()=>{await Promise.all([(0,nC.resolveSelect)(rC.store).getEntityRecord("root","__unstableBase"),(0,nC.resolveSelect)(rC.store).getCurrentUser()])}});function zj(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=ru(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function Cte(e,t){return function(){let{inspector:n}=Ste({from:e})??{};switch((0,sC.useContext)(xl)){case"inspector":return t.inspector&&n?(0,en.jsx)(iC,{wrapperClassname:"is-inspector",children:(0,en.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,en.jsx)(iC,{wrapperClassname:"is-stage",children:(0,en.jsx)(t.stage,{})}):null}return null}}var Uj=({search:e})=>({search:e});function kte(e,t,o){return o?e.lazy(()=>yl(o).then(n=>_te(t)({component:Cte(t,n)}))):e}var Ete=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?jj({getParentRoute:()=>oC,loaderDeps:Uj,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await yl(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await yl(n);if(s)return zj({...o,...s})(i)}}):jj({getParentRoute:()=>oC,loaderDeps:Uj,path:o.path,loader:zj(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return kte(r,o.path,o.content_module)});return oC.addChildren(t)};function Yj(e){let t=la();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),Xc(o)}function Tte(e){return Gj({parseLocation:()=>{let t=new URL(window.location.href),o=ZS($S(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return qj(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of WS())n.set(r,i);return Yj(`${window.location.pathname}?${n}`)}})}function Pte(){let e=Wn();return Gj({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=ZS(e?$S(t):t);return qj(o,window.history.state)},createHref:e?wV:Yj})}function Ite(e){if(!la())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,ab(i),s),e.replace=(r,i,s)=>n(r,ab(i),s),e}var Kj=(e=[])=>{let t=Ete(e),{mountPath:o}=Bp(),n=Bj(window.location.pathname,o)==="browser"?Pte():Tte(o),r=Ite(n);return vte({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:Rte,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};jp();si();Up();Jo();var Xj=c(Be(),1);Jo();var Jj=c(S(),1);function Zj(){let t=(0,Xj.useSelect)(r=>r(ke).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,Jj.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var wl=c(S(),1),{RouterProvider:Mte}=Ate(Nte);ez.default.use(xC);function Ote(){let e=(0,tn.useSelect)(o=>o(ke).getRoutes(),[]),t=(0,tx.useMemo)(()=>Kj(e),[e]);return(0,wl.jsx)(Mte,{router:t})}async function Dte(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};EV(l),RV(l),AV(l),e=await Promise.all(e.map(async p=>{if(p.route_module&&p.before_load){let{route:f}=await yl(p.route_module);return{...p,...f}}return p})),e.forEach((0,tn.dispatch)(ke).registerRoute),t.forEach(p=>{(0,tn.dispatch)(ke).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,tn.dispatch)(ke).registerSiteHubHelpMenuItem(p.id,p)}),$F((0,tn.dispatch)(ke).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let f=await yl(p);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${p}:`,f)}})),r?.dashboard_widget_types&&(0,tn.dispatch)(ke).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,tn.dispatch)(ke).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,tn.dispatch)(ke).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,Qj.createRoot)(s);return d.render((0,wl.jsxs)(tx.StrictMode,{children:[(0,wl.jsx)(Ote,{}),(0,wl.jsx)(Zj,{})]})),()=>{d.unmount();for(let p of e)(0,tn.dispatch)(ke).unregisterRoute(p.path);for(let p of t)(0,tn.dispatch)(ke).unregisterMenuItem(p.id);for(let p of o)(0,tn.dispatch)(ke).unregisterSiteHubHelpMenuItem(p.id)}}var Lte=Dte;var Dr=c(Be(),1);Jo();function Fte(e,t){(0,Dr.dispatch)(ke).updateMenuItem(e,t)}function Vte(e){(0,Dr.dispatch)(ke).unregisterSiteHubHelpMenuItem(e)}function Hte(e){(0,Dr.dispatch)(ke).setNudges(e)}function Bte(e){(0,Dr.dispatch)(ke).registerDashboardNotice(e)}function jte(e){(0,Dr.dispatch)(ke).unregisterDashboardNotice(e)}function zte(e,t){(0,Dr.dispatch)(ke).updateDashboardNotice(e,t)}function Ute(e){(0,Dr.dispatch)(ke).registerModal(e)}function Wte(e){(0,Dr.dispatch)(ke).unregisterModal(e)}function $te(e){(0,Dr.dispatch)(ke).setDashboardContext(e)}Jo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}jp();si();export{dR as buildSitemapData,Lte as init,Wn as isEmbedded,lR as preloadSitemapData,Bte as registerDashboardNotice,Ute as registerModal,$te as setDashboardContext,Hte as setNudges,Bp as siteConfig,ke as store,jte as unregisterDashboardNotice,Wte as unregisterModal,Vte as unregisterSiteHubHelpMenuItem,zte as updateDashboardNotice,Fte as updateMenuItem};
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
